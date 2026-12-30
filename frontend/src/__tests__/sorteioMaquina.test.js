import { describe, it, expect } from 'bun:test';
import {
  shuffleArray,
  sortearDecksMaquina,
  ESCOLAS_FALLBACK_NOMES
} from '../utils/sorteioMaquina';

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

describe('sorteioMaquina.js - Sorteio das 11 Escolas da Máquina', () => {
  it('shuffleArray mantém os mesmos elementos sem mutar o array original', () => {
    const original = [1, 2, 3, 4, 5, 6];
    const copia = [...original];
    const embaralhado = shuffleArray(original);

    expect(original).toEqual(copia);
    expect(embaralhado).toHaveLength(original.length);
    expect([...embaralhado].sort()).toEqual(original);
  });

  it('sortearDecksMaquina gera 11 escolas únicas e exclui a escola do jogador', () => {
    const escolaJogador = ESCOLAS_FALLBACK_NOMES[0].nome;
    const deckJogador = {
      escola: { uid: 'escola_1', tipo: 'escola', nome: escolaJogador }
    };

    const decksMaquina = sortearDecksMaquina(deckJogador, null, SLOTS_CONFIG);
    expect(decksMaquina).toHaveLength(11);

    const nomes = decksMaquina.map((d) => d.escolaNome);
    expect(nomes).not.toContain(escolaJogador);
    expect(new Set(nomes).size).toBe(11);

    decksMaquina.forEach((participante, idx) => {
      expect(participante.idParticipante).toBe(`cpu_${idx + 1}`);
      expect(participante.isPlayer).toBe(false);
      expect(participante.deck).toBeDefined();
      SLOTS_CONFIG.forEach((slot) => {
        expect(participante.deck[slot.tipo]).toBeTruthy();
      });
    });
  });

  it('respeita o limite de no máximo 1 carta especial por deck da máquina', () => {
    const catalogoComEspeciais = {
      escola: ESCOLAS_FALLBACK_NOMES.map((e, i) => ({
        ...e,
        uid: `escola_${e.id}`,
        tipo: 'escola',
        tipoLabel: 'Escola',
        icone: '🏛️',
        isProfissional: false,
        raridade: i % 2 === 0 ? 'especial' : 'ouro'
      }))
    };

    const outrosTipos = SLOTS_CONFIG.map((s) => s.tipo).filter((t) => t !== 'escola');
    outrosTipos.forEach((tipo) => {
      catalogoComEspeciais[tipo] = [
        { uid: `${tipo}_esp1`, tipo, nome: `${tipo} Especial 1`, geral: 92, raridade: 'especial', escolas: [] },
        { uid: `${tipo}_esp2`, tipo, nome: `${tipo} Especial 2`, geral: 91, raridade: 'especial', escolas: [] },
        { uid: `${tipo}_com1`, tipo, nome: `${tipo} Comum 1`, geral: 80, raridade: 'ouro', escolas: [] },
        { uid: `${tipo}_com2`, tipo, nome: `${tipo} Comum 2`, geral: 79, raridade: 'prata', escolas: [] },
        { uid: `${tipo}_com3`, tipo, nome: `${tipo} Comum 3`, geral: 78, raridade: 'bronze', escolas: [] }
      ];
    });

    const decksMaquina = sortearDecksMaquina(
      { escola: { nome: ESCOLAS_FALLBACK_NOMES[0].nome } },
      catalogoComEspeciais,
      SLOTS_CONFIG
    );

    expect(decksMaquina).toHaveLength(11);
    decksMaquina.forEach((participante) => {
      const qtdEspeciais = Object.values(participante.deck).filter(
        (c) => c && (c.raridade || '').toLowerCase() === 'especial'
      ).length;
      expect(qtdEspeciais).toBeLessThanOrEqual(1);
    });
  });

  it('diferencia Grupo de Acesso e Grupo Especial na geração de decks da máquina', () => {
    const deckJogador = {
      escola: { uid: 'escola_1', tipo: 'escola', nome: ESCOLAS_FALLBACK_NOMES[0].nome }
    };

    const decksAcesso = sortearDecksMaquina(deckJogador, null, SLOTS_CONFIG, 'grupo_acesso');
    expect(decksAcesso).toHaveLength(11);
    decksAcesso.forEach((p) => {
      expect(p.comandoLabel).toBe('🤖 Máquina (Acesso)');
    });

    const decksEspecial = sortearDecksMaquina(deckJogador, null, SLOTS_CONFIG, 'grupo_especial');
    expect(decksEspecial).toHaveLength(11);
    decksEspecial.forEach((p) => {
      expect(p.comandoLabel).toBe('👑 Máquina (Especial)');
      const qtdEspeciais = Object.values(p.deck).filter(
        (c) => c && (c.raridade || '').toLowerCase() === 'especial'
      ).length;
      expect(qtdEspeciais).toBeLessThanOrEqual(1);
    });
  });
});
