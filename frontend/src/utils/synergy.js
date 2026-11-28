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
 * Calcula a pontuação de cada escola em sinergia no deck em ordem decrescente:
 * Se houver N escolas fazendo sinergia, a 1ª a gerar sinergia concede +N pontos,
 * a 2ª concede +(N-1), ..., e a última concede +1.
 * Caso `enableCascading` seja false (ex: jogador retirou carta do deck), todas valem +1.
 */
export function getSchoolSynergyPointsMap(deck, enableCascading = true) {
  if (!deck || typeof deck !== 'object') return {};

  const orderedSchools = [];
  const seen = new Set();

  Object.values(deck).forEach((cardA) => {
    if (!cardA || cardA.geral === null || cardA.geral === undefined) return;
    findSchoolPartners(cardA, deck).forEach(({ commonSchool }) => {
      const normSchool = normalize(commonSchool);
      if (normSchool && !seen.has(normSchool)) {
        seen.add(normSchool);
        orderedSchools.push(normSchool);
      }
    });
  });

  const totalSchools = orderedSchools.length;
  const pointsMap = {};
  orderedSchools.forEach((normSchool, idx) => {
    pointsMap[normSchool] = enableCascading ? totalSchools - idx : 1;
  });

  return pointsMap;
}

const isEspecialCard = (c) => Boolean(c && normalize(c.raridade) === 'especial');

/**
 * Avalia um par de estilo (carta vs alvo) e retorna o item de bônus (+1 ou +2 se alvo especial) ou conflito (-1).
 */
function evaluateStylePair({
  cardVal,
  targetVal,
  okType,
  errType,
  dimension,
  okDesc,
  errDesc,
  multiplier = 1
}) {
  if (!cardVal || !targetVal) return null;
  const isMatch = matchEstilo(targetVal, cardVal);
  const item = {
    points: isMatch ? 1 * multiplier : -1,
    type: isMatch ? okType : errType,
    value: cardVal,
    description: isMatch
      ? multiplier > 1
        ? `${okDesc} (${multiplier}x carta especial)`
        : okDesc
      : errDesc
  };
  if (dimension) item.dimension = dimension;
  return item;
}

const sumPoints = (list) => list.reduce((acc, item) => acc + (item.points ?? 1), 0);

/**
 * Calcula o bônus de uma carta específica dentro de um deck.
 */
export function calculateCardBonuses(
  card,
  deck,
  schoolPointsMapOverride = undefined,
  enableCascading = true
) {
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
  const schoolPointsMap =
    schoolPointsMapOverride !== undefined
      ? schoolPointsMapOverride
      : getSchoolSynergyPointsMap(deck, enableCascading);

  // 1. SINERGIA DE ESCOLA
  const schoolBonuses = findSchoolPartners(card, deck).map(({ otherCard, commonSchool }) => {
    const normSchool = normalize(commonSchool);
    const basePts = schoolPointsMap[normSchool] ?? 1;
    const partnerIsEspecial = isEspecialCard(otherCard);
    const pts = partnerIsEspecial ? basePts * 2 : basePts;
    const isEnredoOrSamba =
      (otherCard.tipo === 'enredo' || otherCard.tipo === 'samba') && otherCard.escola;
    const partnerDesc = isEnredoOrSamba
      ? `${otherCard.tipoLabel} "${otherCard.nome}" (da ${otherCard.escola})`
      : `${otherCard.tipoLabel} "${otherCard.nome}"`;

    return {
      points: pts,
      type: 'escola',
      school: commonSchool,
      isPriorityBoost: pts > 1,
      isEspecialBoost: partnerIsEspecial,
      partnerTipo: otherCard.tipoLabel,
      partnerName: otherCard.nome,
      description: partnerIsEspecial
        ? `Mesma escola (${commonSchool}) com ${partnerDesc} (+${pts} — dobro por carta especial)`
        : pts > 1
        ? `Mesma escola (${commonSchool}) com ${partnerDesc} (+${pts} pela escala de escolas em sinergia)`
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
      const escMult = isEspecialCard(escola) ? 2 : 1;
      [
        evaluateStylePair({
          cardVal: c1,
          targetVal: escola.estilo,
          okType: 'estilo_escola',
          errType: 'conflito_estilo_escola',
          dimension: 'Estilo Visual',
          multiplier: escMult,
          okDesc: `Harmonia de Estilo com a Escola (${escola.nome}): "${c1}" compatível com "${escola.estilo}"`,
          errDesc: `Conflito de Estilo com a Escola (${escola.nome}): "${c1}" diferente de "${escola.estilo}"`
        }),
        evaluateStylePair({
          cardVal: c2,
          targetVal: escola.estilo2,
          okType: 'estilo_escola',
          errType: 'conflito_estilo_escola',
          dimension: 'Porte Estético',
          multiplier: escMult,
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
      const enrMult = isEspecialCard(enredo) ? 2 : 1;
      [
        evaluateStylePair({
          cardVal: c1,
          targetVal: enredo.estilo,
          okType: 'congruencia_enredo',
          errType: 'conflito_estilo_enredo',
          dimension: 'Estilo',
          multiplier: enrMult,
          okDesc: `Congruência de Estilo com Enredo ("${enredo.nome}"): ambos são "${c1}"`,
          errDesc: `Conflito de Estilo com Enredo ("${enredo.nome}"): "${c1}" diferente de "${enredo.estilo}"`
        }),
        evaluateStylePair({
          cardVal: c3,
          targetVal: enredo.estilo2,
          okType: 'congruencia_enredo',
          errType: 'conflito_estilo_enredo',
          dimension: 'Enfoque Temático',
          multiplier: enrMult,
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
      multiplier: isEspecialCard(deck.samba) ? 2 : 1,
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
export function calculateDeckStats(deck, slotsConfig, enableCascading = true) {
  let filledCount = 0;
  let geralBaseSum = 0;
  let geralFinalSum = 0;
  let geralCount = 0;
  let totalSynergyPoints = 0;

  const cardBonusesMap = {};
  const schoolPointsMap = getSchoolSynergyPointsMap(deck, enableCascading);

  slotsConfig.forEach((slot) => {
    const card = deck[slot.tipo];
    if (!card) return;

    filledCount += 1;
    const bonusInfo = calculateCardBonuses(card, deck, schoolPointsMap, enableCascading);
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
