/**
 * ESTANDARTE TCG - MOTOR DE CÁLCULO DE SINERGIAS E BÔNUS DE GERAL
 * 
 * Regras:
 * 1. Cartas com Geral (Profissionais):
 *    - Para cada OUTRA carta no deck que possui uma escola em comum com esta carta,
 *      adiciona +1 ponto no Geral desta carta (incluindo a CartaEscola se o nome da escola coincidir).
 *    - Cartas de Escola não ganham pontos porque não possuem Geral.
 * 
 * 2. Carta Carnavalesco:
 *    - Harmonias com a Escola:
 *        a) Estilo Visual (moderno / clássico): Se a Escola tiver o mesmo estilo (ou for híbrida como "moderno e clássico") -> +1 pt
 *        b) Porte / Estética (pomposo / irreverente): Se a Escola tiver a mesma estética (ou for híbrida como "irreverente e pomposo") -> +1 pt
 *    - Congruências com o Enredo: Ganha +1 ponto para CADA congruência com a carta Enredo do deck:
 *        a) Congruência de Estilo Visual (estilo: "moderno" / "clássico") -> +1 pt
 *        b) Congruência de Enfoque Temático (estilo3 do Carnavalesco vs estilo2 do Enredo: "fantasioso" / "objetivo") -> +1 pt
 * 
 * 3. Carta Intérprete:
 *    - Ganha +1 ponto se seu estilo for correspondente ao Samba-Enredo presente no deck ("oba-oba" / "lírico").
 */

/**
 * Normaliza strings para comparação segura
 */
function normalize(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Verifica se um estilo corresponde a outro (suporta múltiplos como "moderno e clássico", "irreverente e pomposo")
 */
function matchEstilo(estiloAlvo, estiloRequerido) {
  if (!estiloAlvo || !estiloRequerido) return false;
  const alvo = normalize(estiloAlvo);
  const req = normalize(estiloRequerido);
  return alvo === req || alvo.includes(req);
}

/**
 * Retorna as escolas associadas a qualquer carta:
 * - CartaEscola: seu próprio nome
 * - CartaEnredo / CartaSamba: sua escola correspondente
 * - Profissionais: lista de escolas com passagem/histórico
 */
export function getCardSchools(card) {
  if (!card) return [];
  if (card.tipo === 'escola') {
    return [card.nome];
  }
  if ((card.tipo === 'enredo' || card.tipo === 'samba') && card.escola) {
    return [card.escola];
  }
  if (Array.isArray(card.escolas)) {
    return card.escolas;
  }
  return [];
}

/**
 * Identifica se há mais de uma escola provocando sinergia no deck e,
 * em caso positivo, retorna o nome normalizado da escola com o menor número
 * de integrantes provocando sinergia (para receber +2 em vez de +1).
 */
export function getMinoritySynergySchool(deck) {
  if (!deck || typeof deck !== 'object') return null;

  const schoolMembersMap = {};

  Object.values(deck).forEach((cardA) => {
    if (!cardA || cardA.geral === null || cardA.geral === undefined) return;
    const schoolsA = getCardSchools(cardA);
    if (schoolsA.length === 0) return;

    Object.values(deck).forEach((cardB) => {
      if (!cardB || cardB.uid === cardA.uid) return;
      if (cardB.tipo === 'samba' && cardA.tipo !== 'interprete') return;
      if (cardB.tipo === 'enredo' && cardA.tipo !== 'carnavalesco') return;

      const schoolsB = getCardSchools(cardB);
      const commonSchool = schoolsA.find((ms) =>
        schoolsB.some((os) => normalize(os) === normalize(ms))
      );

      if (commonSchool) {
        const normSchool = normalize(commonSchool);
        if (!schoolMembersMap[normSchool]) {
          schoolMembersMap[normSchool] = new Set();
        }
        schoolMembersMap[normSchool].add(cardA.uid || cardA.nome);
        schoolMembersMap[normSchool].add(cardB.uid || cardB.nome);
      }
    });
  });

  const entries = Object.entries(schoolMembersMap);
  if (entries.length <= 1) return null;

  const counts = entries.map(([normSchool, members]) => ({
    normSchool,
    count: members.size
  }));
  const minCount = Math.min(...counts.map((c) => c.count));
  const minSchools = counts.filter((c) => c.count === minCount);

  // Retorna a escola com menos integrantes; em caso de empate, a primeira a ter gerado sinergia
  return minSchools[0].normSchool;
}

/**
 * Calcula o bônus de uma carta específica dentro de um deck
 */
export function calculateCardBonuses(card, deck) {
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
  const mySchools = getCardSchools(card);
  const schoolBonuses = [];
  const styleBonuses = [];
  const harmoniaEscola = [];
  const congruenciasEnredo = [];

  // 1. SINERGIA DE ESCOLA
  // "pras cartas com geral, pra cada outra carta que também está no deck e que tem uma escola que também tem nessa carta, irá adicionar um ponto no geral de cada carta"
  // "se mais de uma escola estiver provocando sinergia, a escola que tiver menos integrantes provocando sinergia receberá um ponto a mais, +2, enquanto as outras continuarão recebendo mais um pela sinergia da escola"
  const minoritySynergySchool = getMinoritySynergySchool(deck);

  if (mySchools.length > 0) {
    Object.entries(deck).forEach(([slotTipo, otherCard]) => {
      if (!otherCard || otherCard.uid === card.uid) return;

      // Regra: A carta Samba só pode aumentar o bônus do Intérprete
      if (otherCard.tipo === 'samba' && card.tipo !== 'interprete') {
        return;
      }

      // Regra: A carta Enredo só pode aumentar o bônus do Carnavalesco
      if (otherCard.tipo === 'enredo' && card.tipo !== 'carnavalesco') {
        return;
      }

      const otherSchools = getCardSchools(otherCard);
      // Encontra a primeira escola em comum
      const commonSchool = mySchools.find((ms) =>
        otherSchools.some((os) => normalize(os) === normalize(ms))
      );

      if (commonSchool) {
        const isMinorityBoost =
          minoritySynergySchool !== null && normalize(commonSchool) === minoritySynergySchool;
        const pts = isMinorityBoost ? 2 : 1;

        let partnerDesc = `${otherCard.tipoLabel} "${otherCard.nome}"`;
        if ((otherCard.tipo === 'enredo' || otherCard.tipo === 'samba') && otherCard.escola) {
          partnerDesc = `${otherCard.tipoLabel} "${otherCard.nome}" (da ${otherCard.escola})`;
        }
        schoolBonuses.push({
          points: pts,
          type: 'escola',
          school: commonSchool,
          isMinorityBoost,
          partnerTipo: otherCard.tipoLabel,
          partnerName: otherCard.nome,
          description: isMinorityBoost
            ? `Mesma escola (${commonSchool}) com ${partnerDesc} (+2 por ser a escola com menos integrantes em sinergia)`
            : `Mesma escola (${commonSchool}) com ${partnerDesc}`
        });
      }
    });
  }

  // 2. SINERGIAS DO CARNAVALESCO
  if (card.tipo === 'carnavalesco') {
    const cEstilo = card.estilo;
    const cEstilo2 = card.estilo2; // 'pomposo' ou 'irreverente'
    const cEstilo3 = card.estilo3; // 'fantasioso' ou 'objetivo'
    const escolaCard = deck.escola;
    const enredoCard = deck.enredo;

    // A) Harmonias / Conflitos com a Escola (Estilo Visual e Porte/Estética)
    // Se a escola tiver múltiplos estilos (ex: "moderno e clássico" ou "irreverente e pomposo"), ela bonifica ambos!
    // Se tiver estilo diferente do carnavalesco, tira 1 ponto do Geral.
    if (escolaCard) {
      // Dimensão 1: Estilo Visual (moderno / clássico)
      if (cEstilo && escolaCard.estilo) {
        if (matchEstilo(escolaCard.estilo, cEstilo)) {
          const item = {
            points: 1,
            type: 'estilo_escola',
            dimension: 'Estilo Visual',
            value: cEstilo,
            description: `Harmonia de Estilo com a Escola (${escolaCard.nome}): "${cEstilo}" compatível com "${escolaCard.estilo}"`
          };
          harmoniaEscola.push(item);
          styleBonuses.push(item);
        } else {
          const item = {
            points: -1,
            type: 'conflito_estilo_escola',
            dimension: 'Estilo Visual',
            value: cEstilo,
            description: `Conflito de Estilo com a Escola (${escolaCard.nome}): "${cEstilo}" diferente de "${escolaCard.estilo}"`
          };
          harmoniaEscola.push(item);
          styleBonuses.push(item);
        }
      }

      // Dimensão 2: Porte / Estética (pomposo / irreverente)
      if (cEstilo2 && escolaCard.estilo2) {
        if (matchEstilo(escolaCard.estilo2, cEstilo2)) {
          const item = {
            points: 1,
            type: 'estilo_escola',
            dimension: 'Porte Estético',
            value: cEstilo2,
            description: `Harmonia Estética com a Escola (${escolaCard.nome}): "${cEstilo2}" compatível com "${escolaCard.estilo2}"`
          };
          harmoniaEscola.push(item);
          styleBonuses.push(item);
        } else {
          const item = {
            points: -1,
            type: 'conflito_estilo_escola',
            dimension: 'Porte Estético',
            value: cEstilo2,
            description: `Conflito Estético com a Escola (${escolaCard.nome}): "${cEstilo2}" diferente de "${escolaCard.estilo2}"`
          };
          harmoniaEscola.push(item);
          styleBonuses.push(item);
        }
      }
    }

    // B) Congruências / Conflitos com a Carta Enredo do deck: +1 ponto por congruência, -1 ponto se diferente
    if (enredoCard) {
      // Congruência 1: Estilo de Concepção / Visual ("moderno" ou "clássico")
      if (cEstilo && enredoCard.estilo) {
        if (matchEstilo(enredoCard.estilo, cEstilo)) {
          const item = {
            points: 1,
            type: 'congruencia_enredo',
            dimension: 'Estilo',
            value: cEstilo,
            description: `Congruência de Estilo com Enredo ("${enredoCard.nome}"): ambos são "${cEstilo}"`
          };
          congruenciasEnredo.push(item);
          styleBonuses.push(item);
        } else {
          const item = {
            points: -1,
            type: 'conflito_estilo_enredo',
            dimension: 'Estilo',
            value: cEstilo,
            description: `Conflito de Estilo com Enredo ("${enredoCard.nome}"): "${cEstilo}" diferente de "${enredoCard.estilo}"`
          };
          congruenciasEnredo.push(item);
          styleBonuses.push(item);
        }
      }

      // Congruência 2: Enfoque / Abordagem Temática ("fantasioso" ou "objetivo")
      // Carnavalesco estilo3 vs Enredo estilo2
      if (cEstilo3 && enredoCard.estilo2) {
        if (matchEstilo(enredoCard.estilo2, cEstilo3)) {
          const item = {
            points: 1,
            type: 'congruencia_enredo',
            dimension: 'Enfoque Temático',
            value: cEstilo3,
            description: `Congruência Temática com Enredo ("${enredoCard.nome}"): ambos são "${cEstilo3}"`
          };
          congruenciasEnredo.push(item);
          styleBonuses.push(item);
        } else {
          const item = {
            points: -1,
            type: 'conflito_estilo_enredo',
            dimension: 'Enfoque Temático',
            value: cEstilo3,
            description: `Conflito Temático com Enredo ("${enredoCard.nome}"): "${cEstilo3}" diferente de "${enredoCard.estilo2}"`
          };
          congruenciasEnredo.push(item);
          styleBonuses.push(item);
        }
      }
    }
  }

  // 3. SINERGIA / CONFLITO DE ESTILO: INTÉRPRETE
  // "o intéprete ganhará um ponto se seu estilo for correspondente ao samba. Assim se o samba for diferente do estilo do interprete, tirará um ponto do geral desse intéprete."
  if (card.tipo === 'interprete' && card.estilo) {
    const sambaCard = deck.samba;
    if (sambaCard && sambaCard.estilo) {
      if (matchEstilo(sambaCard.estilo, card.estilo)) {
        styleBonuses.push({
          points: 1,
          type: 'estilo_samba',
          value: card.estilo,
          description: `Harmonia de Estilo com o Samba-Enredo ("${sambaCard.nome}"): ambos são "${card.estilo}"`
        });
      } else {
        styleBonuses.push({
          points: -1,
          type: 'conflito_estilo_samba',
          value: card.estilo,
          description: `Conflito de Estilo com o Samba-Enredo ("${sambaCard.nome}"): "${card.estilo}" diferente de "${sambaCard.estilo}"`
        });
      }
    }
  }

  const bonusEscolas = schoolBonuses.reduce((acc, sb) => acc + (sb.points ?? 1), 0);
  const bonusHarmoniaEscola = harmoniaEscola.reduce((acc, sb) => acc + (sb.points ?? 1), 0);
  const bonusCongruenciasEnredo = congruenciasEnredo.reduce((acc, sb) => acc + (sb.points ?? 1), 0);
  const bonusEstilo = styleBonuses.reduce((acc, sb) => acc + (sb.points ?? 1), 0);
  const bonusTotal = bonusEscolas + bonusEstilo;
  const finalGeral = baseGeral + bonusTotal;

  const breakdown = [
    ...schoolBonuses,
    ...styleBonuses
  ];

  return {
    hasGeral: true,
    baseGeral,
    bonusTotal,
    bonusPoints: bonusTotal,
    bonusEscolas,
    bonusHarmoniaEscola,
    bonusCongruenciasEnredo,
    bonusEstilo,
    finalGeral,
    schoolBonuses,
    styleBonuses,
    harmoniaEscola,
    congruenciasEnredo,
    breakdown
  };
}

/**
 * Calcula os bônus e estatísticas para todas as cartas no deck atual
 */
export function calculateDeckStats(deck, slotsConfig) {
  let filledCount = 0;
  let geralBaseSum = 0;
  let geralFinalSum = 0;
  let geralCount = 0;
  let totalSynergyPoints = 0;

  const cardBonusesMap = {};

  // Calcula bônus para cada espaço
  slotsConfig.forEach((slot) => {
    const card = deck[slot.tipo];
    if (card) {
      filledCount += 1;
      const bonusInfo = calculateCardBonuses(card, deck);
      cardBonusesMap[card.uid] = bonusInfo;

      if (bonusInfo.hasGeral) {
        geralBaseSum += bonusInfo.baseGeral;
        geralFinalSum += bonusInfo.finalGeral;
        geralCount += 1;
        totalSynergyPoints += bonusInfo.bonusTotal;
      }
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
