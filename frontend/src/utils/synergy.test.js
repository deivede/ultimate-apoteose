import { describe, expect, test } from 'bun:test';
import { calculateCardBonuses, calculateDeckStats } from './synergy';

describe('Teto máximo de Geral (100)', () => {
  test('para de somar ao atingir 100 de Geral mesmo com múltiplas sinergias', () => {
    const deck = {
      escola: {
        uid: 'escola_1',
        tipo: 'escola',
        tipoLabel: 'Escola',
        nome: 'Mangueira',
        estilo: 'moderno',
        estilo2: 'pomposo'
      },
      enredo: {
        uid: 'enredo_1',
        tipo: 'enredo',
        tipoLabel: 'Enredo',
        nome: 'Enredo Especial',
        escola: 'Mangueira',
        estilo: 'moderno',
        estilo2: 'fantasioso',
        raridade: 'especial'
      },
      carnavalesco: {
        uid: 'carn_97',
        tipo: 'carnavalesco',
        tipoLabel: 'Carnavalesco',
        nome: 'Carnavalesco Topo',
        geral: 97,
        estilo: 'moderno',
        estilo2: 'pomposo',
        estilo3: 'fantasioso',
        escolas: ['Mangueira']
      },
      coreografo: {
        uid: 'cor_1',
        tipo: 'coreografo',
        tipoLabel: 'Coreógrafo',
        nome: 'Coreógrafo Especial',
        geral: 80,
        escolas: ['Mangueira'],
        raridade: 'especial'
      }
    };

    const res = calculateCardBonuses(deck.carnavalesco, deck);
    expect(res.baseGeral).toBe(97);
    expect(res.finalGeral).toBe(100);
    expect(res.bonusTotal).toBe(3);

    const stats = calculateDeckStats(deck, [
      { tipo: 'escola' },
      { tipo: 'enredo' },
      { tipo: 'carnavalesco' },
      { tipo: 'coreografo' }
    ]);
    expect(stats.cardBonusesMap.carn_97.finalGeral).toBe(100);
  });
});
