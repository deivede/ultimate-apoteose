import { describe, it, expect } from 'bun:test';
import {
  QUESITOS_CONFIG,
  ESTANDARTE_OURO_CATEGORIAS,
  TOTAL_ESCOLAS_DESFILE,
  TOTAL_JURADOS_APURACAO,
  sortearCotasDezDos40Jurados,
  calcularFatorQualidade,
  calcularMediasQuesitosDoDeck,
  gerarApuracaoCompleta,
  sortearEstandarteDeOuro
} from '../utils/apuracao';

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

describe('apuracao.js - Motor de Apuração dos 10 Quesitos e 40 Jurados', () => {
  it('possui 10 quesitos configurados corretamente', () => {
    expect(QUESITOS_CONFIG).toHaveLength(10);
    expect(TOTAL_ESCOLAS_DESFILE).toBe(12);
    expect(TOTAL_JURADOS_APURACAO).toBe(40);
  });

  it('sortearCotasDezDos40Jurados respeita exatamente a média selecionada', () => {
    const cotasZero = sortearCotasDezDos40Jurados(0);
    expect(cotasZero).toHaveLength(40);
    expect(cotasZero.every((c) => c === 0)).toBe(true);

    for (const media of [1, 4, 7, 9]) {
      const cotas = sortearCotasDezDos40Jurados(media);
      expect(cotas).toHaveLength(40);
      const soma = cotas.reduce((acc, v) => acc + v, 0);
      expect(soma / 40).toBe(media);
      cotas.forEach((c) => {
        expect(c).toBeGreaterThanOrEqual(Math.max(0, media - 3));
        expect(c).toBeLessThanOrEqual(Math.min(12, media + 3));
      });
    }
  });

  it('calcularFatorQualidade limita valores dentro de [0.03, 0.98]', () => {
    expect(calcularFatorQualidade(65)).toBe(0.03);
    expect(calcularFatorQualidade(95)).toBe(0.98);
    const mid = calcularFatorQualidade(81.25);
    expect(mid).toBeGreaterThan(0.4);
    expect(mid).toBeLessThan(0.6);
  });

  it('calcularMediasQuesitosDoDeck aplica pesos corretamente e usa fallback para slots vazios', () => {
    const emptyMedias = calcularMediasQuesitosDoDeck({}, SLOTS_CONFIG);
    expect(emptyMedias.mediasPorQuesito.alegoria).toBe(72);
    expect(emptyMedias.mediasPorQuesito.conjunto).toBe(72);

    const deck = {
      carnavalesco: { uid: 'c1', tipo: 'carnavalesco', nome: 'Carnavalesco', geral: 84, escolas: [] },
      diretor_carnaval: { uid: 'd1', tipo: 'diretor_carnaval', nome: 'Diretor', geral: 78, escolas: [] }
    };
    const res = calcularMediasQuesitosDoDeck(deck, SLOTS_CONFIG);
    // Alegoria = (84 * 2 + 78 * 1) / 3 = 246 / 3 = 82
    expect(res.mediasPorQuesito.alegoria).toBe(82);
    expect(res.mediasPorQuesito.enredo).toBe(84);
    // Evolução = (Diretor 78 * 2 + Intérprete vazio 72 * 1) / 3 = 228 / 3 = 76
    expect(res.mediasPorQuesito.evolucao).toBe(76);
    // Comissão de Frente = (Coreógrafo vazio 72 * 2 + Carnavalesco 84 * 1) / 3 = 228 / 3 = 76
    expect(res.mediasPorQuesito.comissao_frente).toBe(76);
  });

  it('gerarApuracaoCompleta avalia as 12 escolas nos 40 jurados e ordena a classificação final', () => {
    const deckJogador = {
      escola: { uid: 'e1', tipo: 'escola', nome: 'Estação Primeira de Mangueira' },
      carnavalesco: { uid: 'c1', tipo: 'carnavalesco', nome: 'Leandro Vieira', geral: 85, escolas: ['Estação Primeira de Mangueira'] }
    };

    const resultado = gerarApuracaoCompleta(deckJogador, SLOTS_CONFIG, 4);
    expect(resultado.classificacaoFinal).toHaveLength(12);
    expect(resultado.decksMaquina).toHaveLength(11);
    expect(resultado.mediaRealCotasJurados).toBe(4);
    expect(resultado.quesitos).toHaveLength(10);

    // Verifica ordenação decrescente do 1º ao 12º lugar
    for (let i = 0; i < resultado.classificacaoFinal.length; i++) {
      const esc = resultado.classificacaoFinal[i];
      expect(esc.posicaoFinal).toBe(i + 1);
      expect(esc.totalGeral).toBeGreaterThanOrEqual(360.0);
      expect(esc.totalGeral).toBeLessThanOrEqual(400.0);
      if (i > 0) {
        expect(resultado.classificacaoFinal[i - 1].totalGeral).toBeGreaterThanOrEqual(esc.totalGeral);
      }
    }

    // Com rigor máximo (média de 0 notas 10), nenhuma escola recebe nota 10.0
    const resultadoRigorMaximo = gerarApuracaoCompleta(
      deckJogador,
      SLOTS_CONFIG,
      0,
      resultado.decksMaquina
    );
    expect(resultadoRigorMaximo.totalNotasDez).toBe(0);
    resultadoRigorMaximo.classificacaoFinal.forEach((esc) => {
      expect(esc.totalNotasDez).toBe(0);
    });

    // Verifica presença do Estandarte de Ouro no resultado da apuração
    expect(resultado.estandarteDeOuro).toBeDefined();
    expect(resultado.estandarteDeOuro.premios).toHaveLength(7);
  });

  it('sortearEstandarteDeOuro sorteia 7 categorias e exclui cartas de raridade especial', () => {
    expect(ESTANDARTE_OURO_CATEGORIAS).toHaveLength(7);
    expect(sortearEstandarteDeOuro([])).toEqual({ premios: [], contagemPorEscola: {} });

    const makeQuesitos = (base) =>
      QUESITOS_CONFIG.map((q) => ({ id: q.id, totalQuesito: base, qtdDezQuesito: 4 }));

    const classificacaoMock = [
      {
        idParticipante: 'player',
        isPlayer: true,
        escolaNome: 'Mangueira',
        posicaoFinal: 1,
        totalGeral: 400.0,
        totalNotasDez: 40,
        quesitos: makeQuesitos(40.0),
        deck: {
          escola: { nome: 'Mangueira', raridade: 'especial' },
          samba: { nome: 'Samba Especial', raridade: 'especial' },
          enredo: { nome: 'Enredo Ouro', raridade: 'ouro' },
          coreografo: { nome: 'Coreógrafo Ouro', raridade: 'ouro' },
          casal_mspb: { nome: 'Casal Prata', raridade: 'prata' },
          mestre_bateria: { nome: 'Mestre Especial', raridade: 'especial' },
          interprete: { nome: 'Intérprete Bronze', raridade: 'bronze' }
        }
      },
      {
        idParticipante: 'cpu_1',
        isPlayer: false,
        escolaNome: 'Portela',
        posicaoFinal: 2,
        totalGeral: 398.0,
        totalNotasDez: 35,
        quesitos: makeQuesitos(39.8),
        deck: {
          escola: { nome: 'Portela', raridade: 'especial' }, // Todas especiais nesta categoria
          samba: { nome: 'Samba Portela', raridade: 'ouro' },
          enredo: { nome: 'Enredo Portela', raridade: 'especial' },
          coreografo: { nome: 'Coreógrafo Portela', raridade: 'especial' },
          casal_mspb: { nome: 'Casal Portela', raridade: 'especial' },
          mestre_bateria: { nome: 'Mestre Portela', raridade: 'prata' },
          interprete: { nome: 'Intérprete Portela', raridade: 'especial' }
        }
      }
    ];

    const { premios, contagemPorEscola } = sortearEstandarteDeOuro(classificacaoMock);
    expect(premios).toHaveLength(7);

    const byId = Object.fromEntries(premios.map((p) => [p.id, p]));
    // Em 'escola', ambas são especiais -> nenhum vencedor
    expect(byId.escola.vencedor).toBeNull();
    expect(byId.escola.totalElegiveis).toBe(0);

    // Em 'samba', só Portela não é especial -> Portela vence obrigatoriamente
    expect(byId.samba.vencedor.idParticipante).toBe('cpu_1');
    expect(byId.samba.vencedor.raridadeNorm).toBe('ouro');

    // Em 'bateria', só Portela não é especial -> Portela vence
    expect(byId.bateria.vencedor.idParticipante).toBe('cpu_1');

    // Em 'enredo', 'comissao_frente', 'casal_mspb', 'interprete', só o jogador não é especial
    expect(byId.enredo.vencedor.idParticipante).toBe('player');
    expect(byId.comissao_frente.vencedor.idParticipante).toBe('player');
    expect(byId.casal_mspb.vencedor.idParticipante).toBe('player');
    expect(byId.interprete.vencedor.idParticipante).toBe('player');

    expect(contagemPorEscola.player).toBe(4);
    expect(contagemPorEscola.cpu_1).toBe(2);
  });
});
