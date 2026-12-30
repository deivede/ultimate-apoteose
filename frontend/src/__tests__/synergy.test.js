import { describe, it, expect } from 'bun:test';
import {
  getCardSchools,
  isEspecialCard,
  calculateCardBonuses,
  calculateDeckStats,
  getCardTraitPills
} from '../utils/synergy';

const SLOTS_CONFIG = [
  { tipo: 'escola', tipoLabel: 'Escola', icone: '🏛️', ordem: 1, isProfissional: false },
  { tipo: 'carnavalesco', tipoLabel: 'Carnavalesco', icone: '🎨', ordem: 2, isProfissional: true },
  { tipo: 'enredo', tipoLabel: 'Enredo', icone: '📜', ordem: 3, isProfissional: false },
  { tipo: 'samba', tipoLabel: 'Samba-Enredo', icone: '🎵', ordem: 4, isProfissional: false },
  { tipo: 'interprete', tipoLabel: 'Intérprete', icone: '🎤', ordem: 5, isProfissional: true },
  { tipo: 'coreografo', tipoLabel: 'Coreógrafo', icone: '🎭', ordem: 6, isProfissional: true },
  { tipo: 'mestre_bateria', tipoLabel: 'Mestre de Bateria', icone: '🥁', ordem: 7, isProfissional: true },
  { tipo: 'diretor_carnaval', tipoLabel: 'Diretor de Carnaval', icone: '📋', ordem: 8, isProfissional: true },
  { tipo: 'casal_mspb', tipoLabel: 'Mestre-Sala e Porta-Bandeira', icone: '💃🕺', ordem: 9, isProfissional: true }
];

describe('synergy.js - Motor de Sinergias do Deck', () => {
  it('getCardSchools retorna corretamente as escolas para cada tipo de carta', () => {
    expect(getCardSchools(null)).toEqual([]);
    expect(getCardSchools({ tipo: 'escola', nome: 'Portela' })).toEqual(['Portela']);
    expect(getCardSchools({ tipo: 'enredo', escola: 'Mangueira' })).toEqual(['Mangueira']);
    expect(getCardSchools({ tipo: 'samba', escola: 'Salgueiro' })).toEqual(['Salgueiro']);
    expect(
      getCardSchools({ tipo: 'carnavalesco', escolas: ['Viradouro', 'Imperatriz'] })
    ).toEqual(['Viradouro', 'Imperatriz']);
  });

  it('calculateCardBonuses retorna hasGeral=false para cartas sem atributo geral', () => {
    const escola = { uid: 'escola_1', tipo: 'escola', nome: 'Mangueira', geral: null };
    const res = calculateCardBonuses(escola, { escola });
    expect(res.hasGeral).toBe(false);
    expect(res.bonusTotal).toBe(0);
    expect(res.finalGeral).toBeNull();
  });

  it('calcula todas as harmonias e congruências do Carnavalesco com Escola e Enredo', () => {
    const deck = {
      escola: {
        uid: 'escola_1',
        tipo: 'escola',
        tipoLabel: 'Escola',
        nome: 'Estação Primeira de Mangueira',
        estilo: 'moderno e clássico',
        estilo2: 'irreverente e pomposo'
      },
      carnavalesco: {
        uid: 'carnavalesco_1',
        tipo: 'carnavalesco',
        tipoLabel: 'Carnavalesco',
        nome: 'Leandro Vieira',
        geral: 84,
        estilo: 'clássico',
        estilo2: 'pomposo',
        estilo3: 'fantasioso',
        escolas: ['Estação Primeira de Mangueira']
      },
      enredo: {
        uid: 'enredo_1',
        tipo: 'enredo',
        tipoLabel: 'Enredo',
        nome: 'História pra Ninar Gente Grande',
        estilo: 'clássico',
        estilo2: 'fantasioso',
        escola: 'Estação Primeira de Mangueira'
      },
      samba: {
        uid: 'samba_1',
        tipo: 'samba',
        tipoLabel: 'Samba-Enredo',
        nome: 'Samba da Mangueira',
        estilo: 'lírico',
        escola: 'Estação Primeira de Mangueira'
      }
    };

    const bonus = calculateCardBonuses(deck.carnavalesco, deck);
    expect(bonus.hasGeral).toBe(true);
    // Escola em comum com CartaEscola (+1) e CartaEnredo (+1). CartaSamba não bonifica Carnavalesco.
    expect(bonus.bonusEscolas).toBe(2);
    // Harmonia visual + estética com a Escola (+2)
    expect(bonus.bonusHarmoniaEscola).toBe(2);
    // Congruência visual + temática com o Enredo (+2)
    expect(bonus.bonusCongruenciasEnredo).toBe(2);
    expect(bonus.bonusTotal).toBe(6);
    expect(bonus.bonusPoints).toBe(6);
    expect(bonus.finalGeral).toBe(90);
  });

  it('respeita restrições de Samba (só Intérprete) e Enredo (só Carnavalesco)', () => {
    const deck = {
      enredo: {
        uid: 'enredo_1',
        tipo: 'enredo',
        tipoLabel: 'Enredo',
        nome: 'Enredo Portela',
        escola: 'Portela'
      },
      samba: {
        uid: 'samba_1',
        tipo: 'samba',
        tipoLabel: 'Samba-Enredo',
        nome: 'Samba Portela',
        estilo: 'oba-oba',
        escola: 'Portela'
      },
      interprete: {
        uid: 'interprete_1',
        tipo: 'interprete',
        tipoLabel: 'Intérprete',
        nome: 'Gilsinho',
        geral: 85,
        estilo: 'oba-oba',
        escolas: ['Portela']
      },
      mestre_bateria: {
        uid: 'mestre_1',
        tipo: 'mestre_bateria',
        tipoLabel: 'Mestre de Bateria',
        nome: 'Mestre Nilo Sérgio',
        geral: 86,
        escolas: ['Portela']
      }
    };

    const bonusInterprete = calculateCardBonuses(deck.interprete, deck);
    // Recebe escola de Samba (+1) e Mestre (+1), mais +1 de estilo com o Samba
    expect(bonusInterprete.bonusEscolas).toBe(2);
    expect(bonusInterprete.bonusEstilo).toBe(1);
    expect(bonusInterprete.bonusTotal).toBe(3);
    expect(bonusInterprete.finalGeral).toBe(88);

    const bonusMestre = calculateCardBonuses(deck.mestre_bateria, deck);
    // Recebe escola apenas do Intérprete (+1); Enredo e Samba são restritos
    expect(bonusMestre.bonusEscolas).toBe(1);
    expect(bonusMestre.bonusTotal).toBe(1);
    expect(bonusMestre.finalGeral).toBe(87);
  });

  it('calculateDeckStats consolida estatísticas do deck completo e parcial', () => {
    const emptyDeck = {};
    const emptyStats = calculateDeckStats(emptyDeck, SLOTS_CONFIG);
    expect(emptyStats.filledCount).toBe(0);
    expect(emptyStats.isComplete).toBe(false);
    expect(emptyStats.averageFinalGeral).toBeNull();

    const fullDeck = {
      escola: { uid: 'e1', tipo: 'escola', nome: 'Portela' },
      carnavalesco: { uid: 'c1', tipo: 'carnavalesco', nome: 'Carn 1', geral: 80, escolas: ['Portela'] },
      enredo: { uid: 'en1', tipo: 'enredo', nome: 'Enredo 1', escola: 'Portela' },
      samba: { uid: 's1', tipo: 'samba', nome: 'Samba 1', estilo: 'lírico', escola: 'Portela' },
      interprete: { uid: 'i1', tipo: 'interprete', nome: 'Int 1', geral: 80, estilo: 'lírico', escolas: ['Portela'] },
      coreografo: { uid: 'co1', tipo: 'coreografo', nome: 'Cor 1', geral: 80, escolas: [] },
      mestre_bateria: { uid: 'm1', tipo: 'mestre_bateria', nome: 'Mes 1', geral: 80, escolas: [] },
      diretor_carnaval: { uid: 'd1', tipo: 'diretor_carnaval', nome: 'Dir 1', geral: 80, escolas: [] },
      casal_mspb: { uid: 'ca1', tipo: 'casal_mspb', nome: 'Cas 1', geral: 80, escolas: [] }
    };

    const fullStats = calculateDeckStats(fullDeck, SLOTS_CONFIG);
    expect(fullStats.filledCount).toBe(9);
    expect(fullStats.isComplete).toBe(true);
    expect(fullStats.geralCount).toBe(6);
    expect(fullStats.totalSynergyPoints).toBeGreaterThan(0);
    expect(Number(fullStats.averageBaseGeral)).toBe(80.0);
    expect(Number(fullStats.averageFinalGeral)).toBeGreaterThan(80.0);
  });

  it('isEspecialCard identifica cartas especiais independente de maiúsculas ou espaços', () => {
    expect(isEspecialCard({ raridade: 'especial' })).toBe(true);
    expect(isEspecialCard({ raridade: ' Especial ' })).toBe(true);
    expect(isEspecialCard({ raridade: 'ouro' })).toBe(false);
    expect(isEspecialCard(null)).toBe(false);
  });

  it('aplica +2 para parceiros especiais e -1 para conflitos de estilo (mesmo com alvo especial)', () => {
    const deckPositivo = {
      escola: {
        uid: 'e_esp',
        tipo: 'escola',
        tipoLabel: 'Escola',
        nome: 'Mangueira',
        estilo: 'clássico',
        estilo2: 'pomposo',
        raridade: 'especial'
      },
      carnavalesco: {
        uid: 'c1',
        tipo: 'carnavalesco',
        tipoLabel: 'Carnavalesco',
        nome: 'Carnavalesco',
        geral: 80,
        estilo: 'clássico',
        estilo2: 'pomposo',
        escolas: ['Mangueira']
      }
    };

    const resPos = calculateCardBonuses(deckPositivo.carnavalesco, deckPositivo);
    // +2 de escola (parceiro especial) + 2 (estilo) + 2 (estética) = +6
    expect(resPos.bonusEscolas).toBe(2);
    expect(resPos.bonusHarmoniaEscola).toBe(4);
    expect(resPos.bonusTotal).toBe(6);
    expect(resPos.finalGeral).toBe(86);

    const deckConflito = {
      escola: {
        uid: 'e_esp',
        tipo: 'escola',
        tipoLabel: 'Escola',
        nome: 'Tijuca',
        estilo: 'moderno',
        estilo2: 'irreverente',
        raridade: 'especial'
      },
      enredo: {
        uid: 'en1',
        tipo: 'enredo',
        tipoLabel: 'Enredo',
        nome: 'Enredo Moderno',
        estilo: 'moderno',
        estilo2: 'objetivo'
      },
      carnavalesco: {
        uid: 'c2',
        tipo: 'carnavalesco',
        tipoLabel: 'Carnavalesco',
        nome: 'Carnavalesco Clássico',
        geral: 84,
        estilo: 'clássico',
        estilo2: 'pomposo',
        estilo3: 'fantasioso',
        escolas: []
      },
      samba: {
        uid: 's_esp',
        tipo: 'samba',
        tipoLabel: 'Samba-Enredo',
        nome: 'Samba Lírico',
        estilo: 'lírico',
        raridade: 'especial'
      },
      interprete: {
        uid: 'i1',
        tipo: 'interprete',
        tipoLabel: 'Intérprete',
        nome: 'Intérprete Oba',
        geral: 82,
        estilo: 'oba-oba',
        escolas: []
      }
    };

    const resConfCarn = calculateCardBonuses(deckConflito.carnavalesco, deckConflito);
    expect(resConfCarn.bonusHarmoniaEscola).toBe(-2);
    expect(resConfCarn.bonusCongruenciasEnredo).toBe(-2);
    expect(resConfCarn.bonusTotal).toBe(-4);
    expect(resConfCarn.finalGeral).toBe(80);

    const resConfInt = calculateCardBonuses(deckConflito.interprete, deckConflito);
    expect(resConfInt.bonusEstilo).toBe(-1);
    expect(resConfInt.finalGeral).toBe(81);
  });

  it('getCardTraitPills monta pills de características, bônus agrupados por escola e fallback de enredo/samba', () => {
    expect(getCardTraitPills(null, null)).toEqual([]);

    const card = {
      tipo: 'carnavalesco',
      estilo: 'clássico',
      estilo2: 'pomposo',
      estilo3: 'fantasioso'
    };
    const bonusInfo = {
      styleBonuses: [
        { value: 'clássico', points: 2, type: 'estilo_escola' },
        { value: 'pomposo', points: -1, type: 'conflito_estilo_escola' }
      ],
      schoolBonuses: [
        { school: 'Mangueira', points: 1 },
        { school: 'Mangueira', points: 2 }
      ]
    };

    const pills = getCardTraitPills(card, bonusInfo);
    expect(pills).toEqual([
      { label: 'Clássico', bonus: 2 },
      { label: 'Pomposo', bonus: -1 },
      { label: 'Fantasioso', bonus: 0 },
      { label: 'Mangueira', bonus: 3 }
    ]);

    const sambaPills = getCardTraitPills(
      { tipo: 'samba', estilo: 'lírico', escola: 'Portela' },
      null
    );
    expect(sambaPills).toEqual([
      { label: 'Lírico', bonus: 0 },
      { label: 'Portela', bonus: 0 }
    ]);

    const numericPills = getCardTraitPills(
      { tipo: 'escola', nome: 'Salgueiro', estilo: 0, estilo2: -1 },
      null
    );
    expect(numericPills).toEqual([
      { label: 'Equilibrado (0)', bonus: 0 },
      { label: 'Irreverente (-1)', bonus: 0 }
    ]);

    const numericSambaPills = getCardTraitPills(
      { tipo: 'samba', estilo: -2, escola: 'Imperatriz Leopoldinense' },
      null
    );
    expect(numericSambaPills).toEqual([
      { label: 'Oba-oba (-2)', bonus: 0 },
      { label: 'Imperatriz Leopoldinense', bonus: 0 }
    ]);
  });

  it('aplica a matriz 5x5 de sinergia entre Intérprete e Samba-Enredo (-2 a +2)', () => {
    const casos = [
      [1, 1, 1],
      [2, 1, 2],
      [1, 2, 2],
      [2, 2, 3],
      [-1, -1, 1],
      [-2, -1, 2],
      [-1, -2, 2],
      [-2, -2, 3],
      [0, -2, 2],
      [0, -1, 2],
      [0, 0, 2],
      [0, 1, 2],
      [0, 2, 2],
      [-2, 0, 2],
      [-1, 0, 2],
      [1, 0, 2],
      [2, 0, 2],
      [1, -1, -1],
      [-1, 1, -1],
      [2, -1, -2],
      [-1, 2, -2],
      [-2, 1, -2],
      [1, -2, -2],
      [2, -2, -3],
      [-2, 2, -3]
    ];

    casos.forEach(([estInt, estSamba, esperado]) => {
      const deck = {
        samba: { uid: 's1', tipo: 'samba', nome: 'Samba', estilo: estSamba },
        interprete: {
          uid: 'i1',
          tipo: 'interprete',
          nome: 'Intérprete',
          geral: 80,
          estilo: estInt,
          escolas: []
        }
      };
      const res = calculateCardBonuses(deck.interprete, deck);
      expect(res.bonusEstilo).toBe(esperado);
      expect(res.finalGeral).toBe(80 + esperado);
    });

    // Samba especial soma +1 extra apenas quando há sinergia positiva
    const deckEspOk = {
      samba: { uid: 's1', tipo: 'samba', nome: 'Samba Esp', estilo: 2, raridade: 'especial' },
      interprete: { uid: 'i1', tipo: 'interprete', nome: 'Int', geral: 80, estilo: 2, escolas: [] }
    };
    expect(calculateCardBonuses(deckEspOk.interprete, deckEspOk).bonusEstilo).toBe(4);

    const deckEspErr = {
      samba: { uid: 's1', tipo: 'samba', nome: 'Samba Esp', estilo: 2, raridade: 'especial' },
      interprete: { uid: 'i1', tipo: 'interprete', nome: 'Int', geral: 80, estilo: -2, escolas: [] }
    };
    expect(calculateCardBonuses(deckEspErr.interprete, deckEspErr).bonusEstilo).toBe(-3);
  });

  it('aplica a mesma lógica 5x5 para Carnavalesco x Escola e Carnavalesco x Enredo', () => {
    const deck = {
      escola: { uid: 'e1', tipo: 'escola', nome: 'Beija-Flor', estilo: 2, estilo2: -2 },
      enredo: { uid: 'en1', tipo: 'enredo', nome: 'Enredo', estilo: 1, estilo2: 0 },
      carnavalesco: {
        uid: 'c1',
        tipo: 'carnavalesco',
        nome: 'Carnavalesco',
        geral: 80,
        estilo: 2,
        estilo2: 1,
        estilo3: -1,
        escolas: []
      }
    };
    // Escola: (2 vs 2 = +3) + (1 vs -2 = -2) = +1
    // Enredo: (2 vs 1 = +2) + (-1 vs 0 = +2) = +4
    const res = calculateCardBonuses(deck.carnavalesco, deck);
    expect(res.bonusHarmoniaEscola).toBe(1);
    expect(res.bonusCongruenciasEnredo).toBe(4);
    expect(res.bonusEstilo).toBe(5);
    expect(res.finalGeral).toBe(85);
  });
});
