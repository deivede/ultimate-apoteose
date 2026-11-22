/**
 * ESTANDARTE TCG - MOTOR DE CÁLCULO DE SINERGIAS E BÔNUS DE GERAL
 *
 * Regras:
 * 1. Cartas com Geral (Profissionais):
 *    - Para cada OUTRA carta no deck que possui uma escola em comum com esta carta,
 *      adiciona +1 ponto no Geral (+2 se for a escola minoritária entre múltiplas escolas em sinergia).
 *    - Samba só bonifica Intérprete; Enredo só bonifica Carnavalesco.
 * 2. Carta Carnavalesco:
 *    - Harmonia/Conflito com a Escola (Estilo Visual e Porte Estético): +1 ou -1 pt cada.
 *    - Congruência/Conflito com o Enredo (Estilo e Enfoque Temático): +1 ou -1 pt cada.
 * 3. Carta Intérprete:
 *    - Harmonia/Conflito com o Samba-Enredo: +1 ou -1 pt.
 */

function normalize(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function matchEstilo(estiloAlvo, estiloRequerido) {
  if (!estiloAlvo || !estiloRequerido) return false;
  const alvo = normalize(estiloAlvo);
  const req = normalize(estiloRequerido);
  return alvo === req || alvo.includes(req);
}

/**
 * Retorna as escolas associadas a qualquer carta.
 */
export function getCardSchools(card) {
  if (!card) return [];
  if (card.tipo === 'escola') return [card.nome];
  if ((card.tipo === 'enredo' || card.tipo === 'samba') && card.escola) return [card.escola];
  return Array.isArray(card.escolas) ? card.escolas : [];
}

/**
 * Retorna pares { otherCard, commonSchool } elegíveis para sinergia de escola com `card`.
 */
function findSchoolPartners(card, deck) {
  const mySchools = getCardSchools(card);
  if (mySchools.length === 0) return [];

  const partners = [];
  Object.values(deck).forEach((otherCard) => {
    if (!otherCard || otherCard.uid === card.uid) return;
    if (otherCard.tipo === 'samba' && card.tipo !== 'interprete') return;
    if (otherCard.tipo === 'enredo' && card.tipo !== 'carnavalesco') return;

    const otherSchools = getCardSchools(otherCard);
    const commonSchool = mySchools.find((ms) =>
      otherSchools.some((os) => normalize(os) === normalize(ms))
    );
    if (commonSchool) {
      partners.push({ otherCard, commonSchool });
    }
  });

  return partners;
}

/**
 * Identifica se há mais de uma escola provocando sinergia no deck e retorna o nome normalizado
 * da escola com menor número de integrantes em sinergia (recebe +2 em vez de +1).
 */
export function getMinoritySynergySchool(deck) {
  if (!deck || typeof deck !== 'object') return null;

  const schoolMembersMap = {};

  Object.values(deck).forEach((cardA) => {
    if (!cardA || cardA.geral === null || cardA.geral === undefined) return;
    findSchoolPartners(cardA, deck).forEach(({ otherCard: cardB, commonSchool }) => {
      const normSchool = normalize(commonSchool);
      if (!schoolMembersMap[normSchool]) {
        schoolMembersMap[normSchool] = new Set();
      }
      schoolMembersMap[normSchool].add(cardA.uid || cardA.nome);
      schoolMembersMap[normSchool].add(cardB.uid || cardB.nome);
    });
  });

  const entries = Object.entries(schoolMembersMap);
  if (entries.length <= 1) return null;

  let minSchool = entries[0][0];
  let minCount = entries[0][1].size;
  entries.forEach(([normSchool, members]) => {
    if (members.size < minCount) {
      minCount = members.size;
      minSchool = normSchool;
    }
  });

  return minSchool;
}

/**
 * Avalia um par de estilo (carta vs alvo) e retorna o item de bônus (+1) ou conflito (-1).
 */
function evaluateStylePair({ cardVal, targetVal, okType, errType, dimension, okDesc, errDesc }) {
  if (!cardVal || !targetVal) return null;
  const isMatch = matchEstilo(targetVal, cardVal);
  const item = {
    points: isMatch ? 1 : -1,
    type: isMatch ? okType : errType,
    value: cardVal,
    description: isMatch ? okDesc : errDesc
  };
  if (dimension) item.dimension = dimension;
  return item;
}

const sumPoints = (list) => list.reduce((acc, item) => acc + (item.points ?? 1), 0);

/**
 * Calcula o bônus de uma carta específica dentro de um deck.
 */
export function calculateCardBonuses(card, deck, minoritySchoolOverride = undefined) {
  if (!card || card.geral === null || card.geral === undefined) {
    return {
      hasGeral: false,
      baseGeral: null,
      bonusTotal: 0,
      bonusPoints: 0,
      bonusEscolas: 0,
      bonusHarmoniaEscola: 0,
      bonusCongruenciasEnredo: 0,
      bonusEstilo: 0,
      finalGeral: null,
      schoolBonuses: [],
      styleBonuses: [],
      harmoniaEscola: [],
      congruenciasEnredo: [],
      breakdown: []
    };
  }

  const baseGeral = Number(card.geral);
  const minoritySynergySchool =
    minoritySchoolOverride !== undefined ? minoritySchoolOverride : getMinoritySynergySchool(deck);

  // 1. SINERGIA DE ESCOLA
  const schoolBonuses = findSchoolPartners(card, deck).map(({ otherCard, commonSchool }) => {
    const isMinorityBoost =
      minoritySynergySchool !== null && normalize(commonSchool) === minoritySynergySchool;
    const isEnredoOrSamba =
      (otherCard.tipo === 'enredo' || otherCard.tipo === 'samba') && otherCard.escola;
    const partnerDesc = isEnredoOrSamba
      ? `${otherCard.tipoLabel} "${otherCard.nome}" (da ${otherCard.escola})`
      : `${otherCard.tipoLabel} "${otherCard.nome}"`;

    return {
      points: isMinorityBoost ? 2 : 1,
      type: 'escola',
      school: commonSchool,
      isMinorityBoost,
      partnerTipo: otherCard.tipoLabel,
      partnerName: otherCard.nome,
      description: isMinorityBoost
        ? `Mesma escola (${commonSchool}) com ${partnerDesc} (+2 por ser a escola com menos integrantes em sinergia)`
        : `Mesma escola (${commonSchool}) com ${partnerDesc}`
    };
  });

  // 2. SINERGIAS / CONFLITOS DE ESTILO
  const styleBonuses = [];
  const harmoniaEscola = [];
  const congruenciasEnredo = [];

  if (card.tipo === 'carnavalesco') {
    const { estilo: c1, estilo2: c2, estilo3: c3 } = card;
    const escola = deck.escola;
    const enredo = deck.enredo;

    if (escola) {
      [
        evaluateStylePair({
          cardVal: c1,
          targetVal: escola.estilo,
          okType: 'estilo_escola',
          errType: 'conflito_estilo_escola',
          dimension: 'Estilo Visual',
          okDesc: `Harmonia de Estilo com a Escola (${escola.nome}): "${c1}" compatível com "${escola.estilo}"`,
          errDesc: `Conflito de Estilo com a Escola (${escola.nome}): "${c1}" diferente de "${escola.estilo}"`
        }),
        evaluateStylePair({
          cardVal: c2,
          targetVal: escola.estilo2,
          okType: 'estilo_escola',
          errType: 'conflito_estilo_escola',
          dimension: 'Porte Estético',
          okDesc: `Harmonia Estética com a Escola (${escola.nome}): "${c2}" compatível com "${escola.estilo2}"`,
          errDesc: `Conflito Estético com a Escola (${escola.nome}): "${c2}" diferente de "${escola.estilo2}"`
        })
      ]
        .filter(Boolean)
        .forEach((item) => {
          harmoniaEscola.push(item);
          styleBonuses.push(item);
        });
    }

    if (enredo) {
      [
        evaluateStylePair({
          cardVal: c1,
          targetVal: enredo.estilo,
          okType: 'congruencia_enredo',
          errType: 'conflito_estilo_enredo',
          dimension: 'Estilo',
          okDesc: `Congruência de Estilo com Enredo ("${enredo.nome}"): ambos são "${c1}"`,
          errDesc: `Conflito de Estilo com Enredo ("${enredo.nome}"): "${c1}" diferente de "${enredo.estilo}"`
        }),
        evaluateStylePair({
          cardVal: c3,
          targetVal: enredo.estilo2,
          okType: 'congruencia_enredo',
          errType: 'conflito_estilo_enredo',
          dimension: 'Enfoque Temático',
          okDesc: `Congruência Temática com Enredo ("${enredo.nome}"): ambos são "${c3}"`,
          errDesc: `Conflito Temático com Enredo ("${enredo.nome}"): "${c3}" diferente de "${enredo.estilo2}"`
        })
      ]
        .filter(Boolean)
        .forEach((item) => {
          congruenciasEnredo.push(item);
          styleBonuses.push(item);
        });
    }
  } else if (card.tipo === 'interprete' && card.estilo && deck.samba?.estilo) {
    const item = evaluateStylePair({
      cardVal: card.estilo,
      targetVal: deck.samba.estilo,
      okType: 'estilo_samba',
      errType: 'conflito_estilo_samba',
      okDesc: `Harmonia de Estilo com o Samba-Enredo ("${deck.samba.nome}"): ambos são "${card.estilo}"`,
      errDesc: `Conflito de Estilo com o Samba-Enredo ("${deck.samba.nome}"): "${card.estilo}" diferente de "${deck.samba.estilo}"`
    });
    if (item) styleBonuses.push(item);
  }

  const bonusEscolas = sumPoints(schoolBonuses);
  const bonusHarmoniaEscola = sumPoints(harmoniaEscola);
  const bonusCongruenciasEnredo = sumPoints(congruenciasEnredo);
  const bonusEstilo = sumPoints(styleBonuses);
  const bonusTotal = bonusEscolas + bonusEstilo;

  return {
    hasGeral: true,
    baseGeral,
    bonusTotal,
    bonusPoints: bonusTotal,
    bonusEscolas,
    bonusHarmoniaEscola,
    bonusCongruenciasEnredo,
    bonusEstilo,
    finalGeral: baseGeral + bonusTotal,
    schoolBonuses,
    styleBonuses,
    harmoniaEscola,
    congruenciasEnredo,
    breakdown: [...schoolBonuses, ...styleBonuses]
  };
}

/**
 * Calcula os bônus e estatísticas para todas as cartas no deck atual.
 */
export function calculateDeckStats(deck, slotsConfig) {
  let filledCount = 0;
  let geralBaseSum = 0;
  let geralFinalSum = 0;
  let geralCount = 0;
  let totalSynergyPoints = 0;

  const cardBonusesMap = {};
  const minoritySchool = getMinoritySynergySchool(deck);

  slotsConfig.forEach((slot) => {
    const card = deck[slot.tipo];
    if (!card) return;

    filledCount += 1;
    const bonusInfo = calculateCardBonuses(card, deck, minoritySchool);
    cardBonusesMap[card.uid] = bonusInfo;

    if (bonusInfo.hasGeral) {
      geralBaseSum += bonusInfo.baseGeral;
      geralFinalSum += bonusInfo.finalGeral;
      geralCount += 1;
      totalSynergyPoints += bonusInfo.bonusTotal;
    }
  });

  const averageBaseGeral = geralCount > 0 ? (geralBaseSum / geralCount).toFixed(1) : null;
  const averageFinalGeral = geralCount > 0 ? (geralFinalSum / geralCount).toFixed(1) : null;
  const averageBonusGain = geralCount > 0 ? (averageFinalGeral - averageBaseGeral).toFixed(1) : null;

  return {
    filledCount,
    totalSlots: slotsConfig.length,
    isComplete: filledCount === slotsConfig.length,
    geralCount,
    averageBaseGeral,
    averageFinalGeral,
    averageBonusGain,
    totalSynergyPoints,
    cardBonusesMap
  };
}
