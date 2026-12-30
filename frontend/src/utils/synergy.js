/**
 * ULTIMATE APOTEOSE - MOTOR DE CÁLCULO DE SINERGIAS E BÔNUS DE GERAL
 *
 * Regras:
 * 1. Cartas com Geral (Profissionais):
 *    - Para cada OUTRA carta no deck que possui uma escola em comum com esta carta,
 *      adiciona +1 ponto no Geral (+2 se a carta parceira for de raridade 'especial').
 *    - Samba só bonifica Intérprete; Enredo só bonifica Carnavalesco.
 * 2. Carta Carnavalesco:
 *    - Harmonia/Conflito com a Escola (Estilo Visual e Porte Estético): +1 (+2 se especial) ou -1 pt cada.
 *    - Congruência/Conflito com o Enredo (Estilo e Enfoque Temático): +1 (+2 se especial) ou -1 pt cada.
 * 3. Carta Intérprete:
 *    - Harmonia/Conflito com o Samba-Enredo: +1 (+2 se especial) ou -1 pt.
 * 4. Teto máximo de Geral final por carta: 100.
 */

const MAX_GERAL = 100;
const normalizeCache = new Map();

function normalize(str) {
  if (!str) return '';
  const key = String(str);
  const cached = normalizeCache.get(key);
  if (cached !== undefined) return cached;

  const result = key
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  if (normalizeCache.size > 1000) normalizeCache.clear();
  normalizeCache.set(key, result);
  return result;
}

export const STYLE_AXES = {
  classico_moderno: ['Moderno', 'Clássico'],
  pomposo_irreverente: ['Irreverente', 'Pomposo'],
  fantasioso_objetivo: ['Objetivo', 'Fantasioso'],
  lirico_obaoba: ['Oba-oba', 'Lírico']
};

export const CARD_STYLE_FIELDS = {
  escola: [
    { field: 'estilo', axis: 'classico_moderno' },
    { field: 'estilo2', axis: 'pomposo_irreverente' }
  ],
  carnavalesco: [
    { field: 'estilo', axis: 'classico_moderno' },
    { field: 'estilo2', axis: 'pomposo_irreverente' },
    { field: 'estilo3', axis: 'fantasioso_objetivo' }
  ],
  enredo: [
    { field: 'estilo', axis: 'classico_moderno' },
    { field: 'estilo2', axis: 'fantasioso_objetivo' }
  ],
  samba: [{ field: 'estilo', axis: 'lirico_obaoba' }],
  interprete: [{ field: 'estilo', axis: 'lirico_obaoba' }]
};

const isNumericStyle = (val) => typeof val === 'number' && Number.isFinite(val);

export function formatStyleValue(val, axis = null) {
  if (val === null || val === undefined || val === '') return '';
  if (!isNumericStyle(val)) {
    const str = String(val).trim();
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
  }
  if (val === 0) return 'Equilibrado (0)';
  const poles = axis ? STYLE_AXES[axis] : null;
  const sinal = val > 0 ? `+${val}` : `${val}`;
  if (poles) {
    const label = val > 0 ? poles[1] : poles[0];
    return `${label} (${sinal})`;
  }
  return sinal;
}

export function getCardStyleEntries(card) {
  if (!card) return [];
  const schema = CARD_STYLE_FIELDS[card.tipo] || [
    { field: 'estilo', axis: null },
    { field: 'estilo2', axis: null },
    { field: 'estilo3', axis: null }
  ];
  const entries = [];
  for (const { field, axis } of schema) {
    const val = card[field];
    if (val === null || val === undefined || val === '') continue;
    entries.push({
      field,
      axis,
      value: val,
      label: formatStyleValue(val, axis)
    });
  }
  return entries;
}

function matchEstilo(estiloAlvo, estiloRequerido) {
  if (
    estiloAlvo === null ||
    estiloAlvo === undefined ||
    estiloAlvo === '' ||
    estiloRequerido === null ||
    estiloRequerido === undefined ||
    estiloRequerido === ''
  ) {
    return false;
  }
  if (isNumericStyle(estiloAlvo) && isNumericStyle(estiloRequerido)) {
    if (estiloAlvo === 0 || estiloRequerido === 0) return true;
    return (estiloAlvo > 0 && estiloRequerido > 0) || (estiloAlvo < 0 && estiloRequerido < 0);
  }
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

function getNormalizedSchoolSet(card, schoolsCache) {
  if (schoolsCache && card.uid && schoolsCache.has(card.uid)) {
    return schoolsCache.get(card.uid);
  }
  const set = new Set();
  for (const s of getCardSchools(card)) {
    if (s) set.add(normalize(s));
  }
  return set;
}

/**
 * Retorna pares { otherCard, commonSchool } elegíveis para sinergia de escola com `card`.
 */
function findSchoolPartners(card, deck, schoolsCache) {
  const mySchools = getCardSchools(card);
  if (mySchools.length === 0) return [];

  const partners = [];
  for (const otherCard of Object.values(deck)) {
    if (!otherCard || otherCard.uid === card.uid) continue;
    if (otherCard.tipo === 'samba' && card.tipo !== 'interprete') continue;
    if (otherCard.tipo === 'enredo' && card.tipo !== 'carnavalesco') continue;

    const otherNormSet = getNormalizedSchoolSet(otherCard, schoolsCache);
    const commonSchool = mySchools.find((ms) => ms && otherNormSet.has(normalize(ms)));
    if (commonSchool) {
      partners.push({ otherCard, commonSchool });
    }
  }

  return partners;
}

export const isEspecialCard = (c) => Boolean(c && normalize(c.raridade) === 'especial');

/**
 * Calcula a pontuação base de sinergia/conflito entre dois valores de estilo
 * na escala numérica de 5 posições (-2, -1, 0, +1, +2):
 * - Qualquer carta com 0 (equilibrado): +2
 * - Mesmo sinal: +(|a| + |b| - 1) -> (+1,+1)=+1, (+2,+1)=+2, (+2,+2)=+3 (e equivalente no negativo)
 * - Sinais opostos: -(|a| + |b| - 1) -> (+1,-1)=-1, (+2,-1)=-2, (+2,-2)=-3
 */
export function calculateNumericStylePoints(cardVal, targetVal) {
  if (cardVal === 0 || targetVal === 0) return 2;
  const magnitude = Math.abs(cardVal) + Math.abs(targetVal) - 1;
  if ((cardVal > 0 && targetVal > 0) || (cardVal < 0 && targetVal < 0)) {
    return magnitude;
  }
  return -magnitude;
}

/**
 * Avalia um par de estilo (carta vs alvo) e retorna o item de bônus ou conflito.
 */
function evaluateStylePair({
  cardVal,
  targetVal,
  field,
  okType,
  errType,
  dimension,
  okDesc,
  errDesc,
  extraEspecial = 0
}) {
  if (
    cardVal === null ||
    cardVal === undefined ||
    cardVal === '' ||
    targetVal === null ||
    targetVal === undefined ||
    targetVal === ''
  ) {
    return null;
  }

  let isMatch;
  let points;
  if (isNumericStyle(cardVal) && isNumericStyle(targetVal)) {
    const basePoints = calculateNumericStylePoints(cardVal, targetVal);
    isMatch = basePoints > 0;
    points = isMatch ? basePoints + extraEspecial : basePoints;
  } else {
    isMatch = matchEstilo(targetVal, cardVal);
    points = isMatch ? 1 + extraEspecial : -1;
  }

  const item = {
    points,
    type: isMatch ? okType : errType,
    value: cardVal,
    description: isMatch
      ? extraEspecial > 0
        ? `${okDesc} (+${extraEspecial} bônus por carta especial)`
        : okDesc
      : errDesc
  };
  if (field) item.field = field;
  if (dimension) item.dimension = dimension;
  return item;
}

const sumPoints = (list) => list.reduce((acc, item) => acc + (item.points ?? 1), 0);

/**
 * Calcula o bônus de uma carta específica dentro de um deck.
 */
export function calculateCardBonuses(card, deck, schoolsCache = null) {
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

  // 1. SINERGIA DE ESCOLA (+1 por carta compatível, +2 se a carta parceira for especial)
  const schoolBonuses = findSchoolPartners(card, deck, schoolsCache).map(
    ({ otherCard, commonSchool }) => {
      const partnerIsEspecial = isEspecialCard(otherCard);
      const isEnredoOrSamba =
        (otherCard.tipo === 'enredo' || otherCard.tipo === 'samba') && otherCard.escola;
      const partnerDesc = isEnredoOrSamba
        ? `${otherCard.tipoLabel} "${otherCard.nome}" (da ${otherCard.escola})`
        : `${otherCard.tipoLabel} "${otherCard.nome}"`;

      return {
        points: partnerIsEspecial ? 2 : 1,
        type: 'escola',
        school: commonSchool,
        isPriorityBoost: false,
        isEspecialBoost: partnerIsEspecial,
        partnerTipo: otherCard.tipoLabel,
        partnerName: otherCard.nome,
        description: partnerIsEspecial
          ? `Mesma escola (${commonSchool}) com ${partnerDesc} (+2 — inclui +1 por carta especial)`
          : `Mesma escola (${commonSchool}) com ${partnerDesc}`
      };
    }
  );

  // 2. SINERGIAS / CONFLITOS DE ESTILO
  const styleBonuses = [];
  const harmoniaEscola = [];
  const congruenciasEnredo = [];

  if (card.tipo === 'carnavalesco') {
    const { estilo: c1, estilo2: c2, estilo3: c3 } = card;
    const escola = deck.escola;
    const enredo = deck.enredo;

    if (escola) {
      const escExtra = isEspecialCard(escola) ? 1 : 0;
      const c1Lbl = formatStyleValue(c1, 'classico_moderno');
      const e1Lbl = formatStyleValue(escola.estilo, 'classico_moderno');
      const c2Lbl = formatStyleValue(c2, 'pomposo_irreverente');
      const e2Lbl = formatStyleValue(escola.estilo2, 'pomposo_irreverente');
      [
        evaluateStylePair({
          cardVal: c1,
          targetVal: escola.estilo,
          field: 'estilo',
          okType: 'estilo_escola',
          errType: 'conflito_estilo_escola',
          dimension: 'Estilo Visual',
          extraEspecial: escExtra,
          okDesc: `Harmonia de Estilo com a Escola (${escola.nome}): "${c1Lbl}" compatível com "${e1Lbl}"`,
          errDesc: `Conflito de Estilo com a Escola (${escola.nome}): "${c1Lbl}" diferente de "${e1Lbl}"`
        }),
        evaluateStylePair({
          cardVal: c2,
          targetVal: escola.estilo2,
          field: 'estilo2',
          okType: 'estilo_escola',
          errType: 'conflito_estilo_escola',
          dimension: 'Porte Estético',
          extraEspecial: escExtra,
          okDesc: `Harmonia Estética com a Escola (${escola.nome}): "${c2Lbl}" compatível com "${e2Lbl}"`,
          errDesc: `Conflito Estético com a Escola (${escola.nome}): "${c2Lbl}" diferente de "${e2Lbl}"`
        })
      ]
        .filter(Boolean)
        .forEach((item) => {
          harmoniaEscola.push(item);
          styleBonuses.push(item);
        });
    }

    if (enredo) {
      const enrExtra = isEspecialCard(enredo) ? 1 : 0;
      const c1Lbl = formatStyleValue(c1, 'classico_moderno');
      const en1Lbl = formatStyleValue(enredo.estilo, 'classico_moderno');
      const c3Lbl = formatStyleValue(c3, 'fantasioso_objetivo');
      const en2Lbl = formatStyleValue(enredo.estilo2, 'fantasioso_objetivo');
      [
        evaluateStylePair({
          cardVal: c1,
          targetVal: enredo.estilo,
          field: 'estilo',
          okType: 'congruencia_enredo',
          errType: 'conflito_estilo_enredo',
          dimension: 'Estilo',
          extraEspecial: enrExtra,
          okDesc: `Congruência de Estilo com Enredo ("${enredo.nome}"): "${c1Lbl}"`,
          errDesc: `Conflito de Estilo com Enredo ("${enredo.nome}"): "${c1Lbl}" diferente de "${en1Lbl}"`
        }),
        evaluateStylePair({
          cardVal: c3,
          targetVal: enredo.estilo2,
          field: 'estilo3',
          okType: 'congruencia_enredo',
          errType: 'conflito_estilo_enredo',
          dimension: 'Enfoque Temático',
          extraEspecial: enrExtra,
          okDesc: `Congruência Temática com Enredo ("${enredo.nome}"): "${c3Lbl}"`,
          errDesc: `Conflito Temático com Enredo ("${enredo.nome}"): "${c3Lbl}" diferente de "${en2Lbl}"`
        })
      ]
        .filter(Boolean)
        .forEach((item) => {
          congruenciasEnredo.push(item);
          styleBonuses.push(item);
        });
    }
  } else if (
    card.tipo === 'interprete' &&
    card.estilo !== null &&
    card.estilo !== undefined &&
    card.estilo !== '' &&
    deck.samba &&
    deck.samba.estilo !== null &&
    deck.samba.estilo !== undefined &&
    deck.samba.estilo !== ''
  ) {
    const cLbl = formatStyleValue(card.estilo, 'lirico_obaoba');
    const sLbl = formatStyleValue(deck.samba.estilo, 'lirico_obaoba');
    const item = evaluateStylePair({
      cardVal: card.estilo,
      targetVal: deck.samba.estilo,
      field: 'estilo',
      okType: 'estilo_samba',
      errType: 'conflito_estilo_samba',
      extraEspecial: isEspecialCard(deck.samba) ? 1 : 0,
      okDesc: `Harmonia de Estilo com o Samba-Enredo ("${deck.samba.nome}"): "${cLbl}" com "${sLbl}"`,
      errDesc: `Conflito de Estilo com o Samba-Enredo ("${deck.samba.nome}"): "${cLbl}" diferente de "${sLbl}"`
    });
    if (item) styleBonuses.push(item);
  }

  const bonusEscolas = sumPoints(schoolBonuses);
  const bonusHarmoniaEscola = sumPoints(harmoniaEscola);
  const bonusCongruenciasEnredo = sumPoints(congruenciasEnredo);
  const bonusEstilo = sumPoints(styleBonuses);
  const finalGeral = Math.min(MAX_GERAL, baseGeral + bonusEscolas + bonusEstilo);
  const bonusTotal = finalGeral - baseGeral;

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
    breakdown: [...schoolBonuses, ...styleBonuses]
  };
}

/**
 * Calcula os bônus e estatísticas para todas as cartas no deck atual.
 */
export function calculateDeckStats(deck, slotsConfig) {
  // Pré-computa os conjuntos normalizados de escolas uma única vez por avaliação do deck
  const schoolsCache = new Map();
  for (const card of Object.values(deck)) {
    if (!card || !card.uid) continue;
    const set = new Set();
    for (const s of getCardSchools(card)) {
      if (s) set.add(normalize(s));
    }
    schoolsCache.set(card.uid, set);
  }

  let filledCount = 0;
  let geralBaseSum = 0;
  let geralFinalSum = 0;
  let geralCount = 0;
  let totalSynergyPoints = 0;
  const cardBonusesMap = {};

  for (const slot of slotsConfig) {
    const card = deck[slot.tipo];
    if (!card) continue;

    filledCount += 1;
    const bonusInfo = calculateCardBonuses(card, deck, schoolsCache);
    cardBonusesMap[card.uid] = bonusInfo;

    if (bonusInfo.hasGeral) {
      geralBaseSum += bonusInfo.baseGeral;
      geralFinalSum += bonusInfo.finalGeral;
      geralCount += 1;
      totalSynergyPoints += bonusInfo.bonusTotal;
    }
  }

  const averageBaseGeral = geralCount > 0 ? (geralBaseSum / geralCount).toFixed(1) : null;
  const averageFinalGeral = geralCount > 0 ? (geralFinalSum / geralCount).toFixed(1) : null;
  const averageBonusGain =
    geralCount > 0 ? (averageFinalGeral - averageBaseGeral).toFixed(1) : null;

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

/**
 * Monta a lista de características e efeitos de sinergia de uma carta,
 * incluindo o indicador de bônus/penalidade (+1, +2, -1) quando ativo.
 */
export function getCardTraitPills(card, bonusInfo) {
  if (!card) return [];
  const pills = [];
  const styleBonuses = bonusInfo?.styleBonuses || [];
  const schoolBonuses = bonusInfo?.schoolBonuses || [];

  getCardStyleEntries(card).forEach(({ field, value, label }) => {
    const normTrait = String(value).toLowerCase().trim();
    const pts = styleBonuses.reduce((acc, b) => {
      if (b.field) {
        return b.field === field ? acc + (b.points ?? 1) : acc;
      }
      const matchesValue =
        b.value !== null &&
        b.value !== undefined &&
        String(b.value).toLowerCase().trim() === normTrait;
      const matchesSamba =
        (b.type === 'estilo_samba' || b.type === 'conflito_estilo_samba') &&
        field === 'estilo';
      return matchesValue || matchesSamba ? acc + (b.points ?? 1) : acc;
    }, 0);
    pills.push({ label, bonus: pts });
  });

  if (schoolBonuses.length > 0) {
    const bySchool = {};
    schoolBonuses.forEach((sb) => {
      const sName = sb.school || 'Escola';
      bySchool[sName] = (bySchool[sName] || 0) + (sb.points || 1);
    });
    Object.entries(bySchool).forEach(([label, bonus]) => pills.push({ label, bonus }));
  } else if ((card.tipo === 'enredo' || card.tipo === 'samba') && card.escola) {
    pills.push({ label: card.escola, bonus: 0 });
  }

  return pills;
}
