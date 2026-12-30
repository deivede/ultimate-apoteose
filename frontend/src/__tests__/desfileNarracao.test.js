import { describe, it, expect } from 'bun:test';
import { SCHOOL_PALETTES, buildCommentaryTimeline } from '../utils/desfileNarracao';

describe('desfileNarracao.js - Paletas e Linha do Tempo de Narração do Desfile', () => {
  it('SCHOOL_PALETTES contém as escolas principais e o fallback padrão', () => {
    expect(SCHOOL_PALETTES['default-escola']).toBeDefined();
    expect(SCHOOL_PALETTES.mangueira.primary).toBe('#16a34a');
    expect(SCHOOL_PALETTES.mangueira.secondary).toBe('#ec4899');
    expect(SCHOOL_PALETTES.portela.primary).toBe('#0284c7');
    expect(SCHOOL_PALETTES['imperio-serrano']).toBeDefined();
    expect(SCHOOL_PALETTES['sao-clemente']).toBeDefined();
    expect(SCHOOL_PALETTES.estacio).toBeDefined();
    expect(SCHOOL_PALETTES['unidos-de-padre-miguel']).toBeDefined();
    expect(SCHOOL_PALETTES.caprichosos).toBeDefined();
  });

  it('buildCommentaryTimeline retorna lista vazia quando playerResult é nulo', () => {
    expect(buildCommentaryTimeline(null)).toEqual([]);
    expect(buildCommentaryTimeline(undefined)).toEqual([]);
  });

  it('gera 9 eventos em ordem cronológica refletindo desempenho alto (tier 0) e pódio (Top 3)', () => {
    const highResult = {
      escolaNome: 'Estação Primeira de Mangueira',
      posicaoFinal: 1,
      quesitos: [
        { id: 'comissao_frente', totalQuesito: 40.0 },
        { id: 'casal_mspb', totalQuesito: 39.9 },
        { id: 'alegoria', totalQuesito: 40.0 },
        { id: 'fantasia', totalQuesito: 39.8 },
        { id: 'enredo', totalQuesito: 39.9 },
        { id: 'bateria', totalQuesito: 40.0 },
        { id: 'samba_enredo', totalQuesito: 40.0 },
        { id: 'harmonia', totalQuesito: 39.8 },
        { id: 'evolucao', totalQuesito: 39.9 }
      ]
    };

    const events = buildCommentaryTimeline(highResult);
    expect(events).toHaveLength(9);
    expect(events.map((e) => e.at)).toEqual([2, 14, 27, 40, 53, 66, 78, 89, 98]);
    expect(events[0].text).toContain('Estação Primeira de Mangueira');
    expect(events[1].text).toContain('surpreendeu quem estava nas frisas');
    expect(events[5].text).toContain('paradinha');
    expect(events[8].text).toContain('moral lá em cima');
  });

  it('gera comentários de tensão (tier 2) para notas baixas e posições fora do G9, suportando IDs alternativos', () => {
    const lowResult = {
      escolaNome: 'Portela',
      posicao: 11,
      quesitos: [
        { id: 'comissao', subtotal: 38.8 },
        { id: 'casal', subtotal: 39.0 },
        { id: 'alegoria', subtotal: 39.1 },
        { id: 'fantasia', subtotal: 39.0 },
        { id: 'enredo', subtotal: 39.1 },
        { id: 'bateria', subtotal: 38.9 },
        { id: 'samba', subtotal: 39.0 },
        { id: 'harmonia', subtotal: 39.0 },
        { id: 'evolucao', subtotal: 39.0 }
      ]
    };

    const events = buildCommentaryTimeline(lowResult);
    expect(events).toHaveLength(9);
    expect(events[1].text).toContain('escorregando');
    expect(events[2].text).toContain('Vento traiçoeiro');
    expect(events[3].text).toContain('iluminação falhou');
    expect(events[6].text).toContain('caída de volume');
    expect(events[7].text).toContain('pequeno claro');
    expect(events[8].text).toContain('momentos de tensão na pista');
  });

  it('usa faixas intermediárias corretamente para notas médias e posições 5º e 8º', () => {
    const midResultG6 = {
      escolaNome: 'Salgueiro',
      posicaoFinal: 5,
      quesitos: [] // Sem quesitos -> fallback 39.5 em todos os estágios (faixa mid)
    };

    const eventsG6 = buildCommentaryTimeline(midResultG6);
    expect(eventsG6[1].text).toContain('limpa e organizada');
    expect(eventsG6[8].text).toContain('Bons aplausos na dispersão');

    const eventsMid = buildCommentaryTimeline({ ...midResultG6, posicaoFinal: 8 });
    expect(eventsMid[8].text).toContain('clima é de suspense total');
  });
});
