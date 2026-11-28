import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'bun:test';
import CardItem from '../components/CardItem';
import DeckSlot from '../components/DeckSlot';
import DeckBoard from '../components/DeckBoard';
import InventoryPanel from '../components/InventoryPanel';
import ApuracaoModal from '../components/ApuracaoModal';

const SLOTS_CONFIG = [
  { tipo: 'escola', tipoLabel: 'Escola', icone: '🏛️', ordem: 1, isProfissional: false, descricao: 'Agremiação' },
  { tipo: 'carnavalesco', tipoLabel: 'Carnavalesco', icone: '🎨', ordem: 2, isProfissional: true, descricao: 'Concepção artística' },
  { tipo: 'enredo', tipoLabel: 'Enredo', icone: '📜', ordem: 3, isProfissional: false, descricao: 'Tema' },
  { tipo: 'samba', tipoLabel: 'Samba-Enredo', icone: '🎵', ordem: 4, isProfissional: false, descricao: 'Trilha sonora' },
  { tipo: 'interprete', tipoLabel: 'Intérprete', icone: '🎤', ordem: 5, isProfissional: true, descricao: 'Voz oficial' },
  { tipo: 'coreografo', tipoLabel: 'Coreógrafo', icone: '🎭', ordem: 6, isProfissional: true, descricao: 'Comissão de frente' },
  { tipo: 'mestre_bateria', tipoLabel: 'Mestre de Bateria', icone: '🥁', ordem: 7, isProfissional: true, descricao: 'Bateria' },
  { tipo: 'diretor_carnaval', tipoLabel: 'Diretor de Carnaval', icone: '📋', ordem: 8, isProfissional: true, descricao: 'Harmonia' },
  { tipo: 'casal_mspb', tipoLabel: 'Mestre-Sala e Porta-Bandeira', icone: '💃🕺', ordem: 9, isProfissional: true, descricao: 'Pavilhão' }
];

describe('Componentes React Principais (Layout Carta de Baralho)', () => {
  it('CardItem renderiza carta em formato de baralho com logo genérico e nome embaixo', () => {
    const card = {
      uid: 'carnavalesco_1',
      tipo: 'carnavalesco',
      tipoLabel: 'Carnavalesco',
      icone: '🎨',
      nome: 'Leandro Vieira',
      geral: 84,
      estilo: 'clássico',
      estilo2: 'pomposo',
      estilo3: 'fantasioso',
      escolas: ['Estação Primeira de Mangueira']
    };

    const htmlBase = renderToStaticMarkup(<CardItem card={card} isEquipped={false} />);
    expect(htmlBase).toContain('playing-card');
    expect(htmlBase).toContain('generic-logo-svg');
    expect(htmlBase).toContain('prof-role-badge');
    expect(htmlBase).toContain('🎨');
    expect(htmlBase).toContain('card-back-geral-bar');
    expect(htmlBase).toContain('GERAL');
    expect(htmlBase).toContain('84');
    expect(htmlBase).toContain('card-tier-ouro');
    expect(htmlBase).toContain('Leandro Vieira');

    const prataHtml = renderToStaticMarkup(
      <CardItem card={{ ...card, uid: 'p1', raridade: 'prata', geral: 78 }} />
    );
    const bronzeHtml = renderToStaticMarkup(
      <CardItem card={{ ...card, uid: 'b1', raridade: 'bronze', geral: 75 }} />
    );
    const especialHtml = renderToStaticMarkup(
      <CardItem card={{ ...card, uid: 'e1', raridade: 'especial', geral: 89 }} />
    );
    expect(prataHtml).toContain('card-tier-prata');
    expect(bronzeHtml).toContain('card-tier-bronze');
    expect(especialHtml).toContain('card-tier-especial');
  });

  it('DeckSlot renderiza moldura vazia com ícone dourado e estado preenchido com escudo de Geral sem numeração #', () => {
    const slotConfig = SLOTS_CONFIG[1]; // Carnavalesco
    const emptyHtml = renderToStaticMarkup(
      <DeckSlot slotConfig={slotConfig} equippedCard={null} />
    );
    expect(emptyHtml).toContain('CARNAVALESCO');
    expect(emptyHtml).toContain('empty-card-outline');
    expect(emptyHtml).toContain('slot-empty-role-icon');
    expect(emptyHtml).not.toContain('#2');

    const bonusInfo = {
      hasGeral: true,
      baseGeral: 81,
      bonusTotal: 1,
      finalGeral: 82,
      styleBonuses: [{ points: 1, type: 'estilo_escola', value: 'moderno' }],
      schoolBonuses: []
    };

    const filledHtml = renderToStaticMarkup(
      <DeckSlot
        slotConfig={slotConfig}
        bonusInfo={bonusInfo}
        equippedCard={{
          uid: 'carnavalesco_1',
          tipo: 'carnavalesco',
          tipoLabel: 'Carnavalesco',
          icone: '🎨',
          nome: 'Edson Pereira',
          geral: 81,
          estilo: 'moderno'
        }}
      />
    );
    expect(filledHtml).toContain('Edson Pereira');
    expect(filledHtml).toContain('slot-geral-shield');
    expect(filledHtml).toContain('82');
    expect(filledHtml).toContain('Moderno');
    expect(filledHtml).toContain('+1');
    expect(filledHtml).not.toContain('#2');
  });

  it('DeckBoard renderiza máscara de carnaval, botões e os 9 slots com sinergias laterais', () => {
    const deck = {
      escola: { uid: 'escola_1', tipo: 'escola', tipoLabel: 'Escola', icone: '🏛️', nome: 'Portela', estilo: 'moderno' },
      carnavalesco: {
        uid: 'carnavalesco_1',
        tipo: 'carnavalesco',
        tipoLabel: 'Carnavalesco',
        icone: '🎨',
        nome: 'Edson Pereira',
        geral: 81,
        estilo: 'moderno'
      }
    };

    const html = renderToStaticMarkup(
      <DeckBoard slotsConfig={SLOTS_CONFIG} deck={deck} onAutoFillDeck={() => {}} />
    );
    expect(html).toContain('carnival-mask-svg');
    expect(html).toContain('Portela');
    expect(html).toContain('Edson Pereira');
    expect(html).toContain('82'); // 81 + 1 de harmonia de estilo moderno com Portela
    expect(html).toContain('Moderno');
    expect(html).toContain('+1');
  });

  it('InventoryPanel renderiza busca, abas de categorias e grade de cartas disponíveis', () => {
    const inventory = [
      {
        uid: 'escola_1',
        tipo: 'escola',
        tipoLabel: 'Escola',
        icone: '🏛️',
        nome: 'Portela'
      },
      {
        uid: 'interprete_1',
        tipo: 'interprete',
        tipoLabel: 'Intérprete',
        icone: '🎤',
        nome: 'Gilsinho',
        geral: 85,
        escolas: ['Portela']
      }
    ];
    const deck = { escola: null };

    const html = renderToStaticMarkup(
      <InventoryPanel
        inventory={inventory}
        deck={deck}
        slotsConfig={SLOTS_CONFIG}
        selectedCategory="todas"
        onSelectCategory={() => {}}
      />
    );
    expect(html).toContain('playing-cards-grid');
    expect(html).toContain('Portela');
    expect(html).toContain('Gilsinho');
  });

  it('ApuracaoModal fechado retorna vazio', () => {
    const htmlClosed = renderToStaticMarkup(
      <ApuracaoModal isOpen={false} deck={{}} slotsConfig={SLOTS_CONFIG} />
    );
    expect(htmlClosed).toBe('');
  });
});
