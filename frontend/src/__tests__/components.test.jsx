import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'bun:test';
import CardItem from '../components/CardItem';
import DeckSlot from '../components/DeckSlot';
import DeckBoard from '../components/DeckBoard';
import InventoryPanel from '../components/InventoryPanel';
import ApuracaoModal from '../components/ApuracaoModal';
import CarnavalescosGalleryPage from '../components/CarnavalescosGalleryPage';
import CoreografosGalleryPage from '../components/CoreografosGalleryPage';
import InterpretesGalleryPage from '../components/InterpretesGalleryPage';
import MestresBateriaGalleryPage from '../components/MestresBateriaGalleryPage';
import CasaisMspbGalleryPage from '../components/CasaisMspbGalleryPage';
import DiretoresCarnavalGalleryPage from '../components/DiretoresCarnavalGalleryPage';
import { hasCustomAvatarPictogram } from '../components/ProfessionalAvatarPictogram';
import catalogoFallback from '../data/catalogoFallback.json';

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
    expect(htmlBase).toContain('card-front-geral-circle');
    expect(htmlBase).toContain('prof-role-badge');
    expect(htmlBase).toContain('🎨');
    expect(htmlBase).toContain('card-back-geral-bar');
    expect(htmlBase).toContain('GERAL');
    expect(htmlBase).toContain('84');
    expect(htmlBase).toContain('card-tier-ouro');
    expect(htmlBase).toContain('Leandro Vieira');

    const usosHtml = renderToStaticMarkup(
      <CardItem card={{ ...card, uid: 'u1', usosRestantes: 2, usosMaximos: 2 }} isEquipped={false} />
    );
    expect(usosHtml).not.toContain('card-uses-badge');
    expect(usosHtml).toContain('card-back-uses-bar');
    expect(usosHtml).toContain('Usos: 2/2');
    expect(usosHtml).not.toContain('⚡');

    // Barra de energia de 5 segmentos (-2, -1, 0, +1, +2) no verso da carta
    const checkLitSegments = (value, expectedLit) => {
      const styleCard = {
        uid: `style_test_${value}`,
        tipo: 'samba',
        tipoLabel: 'Samba-Enredo',
        icone: '🎵',
        nome: 'Samba Teste',
        escola: 'Portela',
        estilo: value
      };
      const html = renderToStaticMarkup(<CardItem card={styleCard} isEquipped={false} />);
      expect(html).toContain('style-energy-bar');
      expect(html).toContain('Oba-oba');
      expect(html).toContain('Lírico');
      for (const seg of [-2, -1, 0, 1, 2]) {
        const isExpectedLit = expectedLit.includes(seg);
        expect(html).toContain(`data-seg="${seg}" data-lit="${isExpectedLit ? 'true' : 'false'}"`);
      }
    };

    checkLitSegments(0, [0]);
    checkLitSegments(1, [0, 1]);
    checkLitSegments(2, [0, 1, 2]);
    checkLitSegments(-1, [-1, 0]);
    checkLitSegments(-2, [-2, -1, 0]);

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

    const renatoHtml = renderToStaticMarkup(
      <CardItem card={{ ...card, uid: 'carnavalesco_8', nome: 'Renato Lage', geral: 80 }} />
    );
    expect(renatoHtml).toContain('prof-pictogram-svg');
    expect(renatoHtml).toContain('Avatar pictograma de Renato Lage');

    const annikHtml = renderToStaticMarkup(
      <CardItem card={{ ...card, uid: 'carnavalesco_16', nome: 'Annik Salmon', geral: 77 }} />
    );
    expect(annikHtml).toContain('prof-pictogram-svg');
    expect(annikHtml).toContain('Avatar pictograma de Annik Salmon');

    const jorgeHtml = renderToStaticMarkup(
      <CardItem card={{ ...card, uid: 'carnavalesco_11', nome: 'Jorge Silveira', geral: 79 }} />
    );
    expect(jorgeHtml).toContain('prof-pictogram-svg');
    expect(jorgeHtml).toContain('Avatar pictograma de Jorge Silveira');

    const sidneiHtml = renderToStaticMarkup(
      <CardItem card={{ ...card, uid: 'carnavalesco_12', nome: 'Sidnei França', geral: 78 }} />
    );
    expect(sidneiHtml).toContain('prof-pictogram-svg');
    expect(sidneiHtml).toContain('Avatar pictograma de Sidnei França');

    const andreHtml = renderToStaticMarkup(
      <CardItem card={{ ...card, uid: 'carnavalesco_14', nome: 'André Rodrigues', geral: 75 }} />
    );
    expect(andreHtml).toContain('prof-pictogram-svg');
    expect(andreHtml).toContain('Avatar pictograma de André Rodrigues');

    // Todos os 22 carnavalescos do catálogo devem possuir avatar pictograma próprio
    catalogoFallback.carnavalesco.forEach((carnavalescoCard) => {
      expect(hasCustomAvatarPictogram(carnavalescoCard.nome)).toBe(true);
      const rendered = renderToStaticMarkup(<CardItem card={carnavalescoCard} isEquipped={false} />);
      expect(rendered).toContain('prof-pictogram-svg');
    });

    // Todos os 16 coreógrafos do catálogo devem possuir avatar pictograma próprio
    catalogoFallback.coreografo.forEach((coreografoCard) => {
      expect(hasCustomAvatarPictogram(coreografoCard.nome)).toBe(true);
      const rendered = renderToStaticMarkup(<CardItem card={coreografoCard} isEquipped={false} />);
      expect(rendered).toContain('prof-pictogram-svg');
    });

    // Todos os 21 intérpretes do catálogo devem possuir avatar pictograma próprio
    catalogoFallback.interprete.forEach((interpreteCard) => {
      expect(hasCustomAvatarPictogram(interpreteCard.nome)).toBe(true);
      const rendered = renderToStaticMarkup(<CardItem card={interpreteCard} isEquipped={false} />);
      expect(rendered).toContain('prof-pictogram-svg');
    });

    // Todos os 15 mestres de bateria do catálogo devem possuir avatar pictograma próprio
    catalogoFallback.mestre_bateria.forEach((mestreCard) => {
      expect(hasCustomAvatarPictogram(mestreCard.nome)).toBe(true);
      const rendered = renderToStaticMarkup(<CardItem card={mestreCard} isEquipped={false} />);
      expect(rendered).toContain('prof-pictogram-svg');
    });

    // Todos os 14 casais de mestre-sala e porta-bandeira do catálogo devem possuir avatar pictograma próprio e ícone de pavilhão
    catalogoFallback.casal_mspb.forEach((casalCard) => {
      expect(hasCustomAvatarPictogram(casalCard.nome)).toBe(true);
      const rendered = renderToStaticMarkup(<CardItem card={casalCard} isEquipped={false} />);
      expect(rendered).toContain('prof-pictogram-svg');
      expect(rendered).toContain('pavilhao-role-icon-svg');
      expect(rendered).not.toContain('💃🕺');
    });

    // Todos os 16 diretores de carnaval do catálogo devem possuir avatar pictograma próprio
    catalogoFallback.diretor_carnaval.forEach((diretorCard) => {
      expect(hasCustomAvatarPictogram(diretorCard.nome)).toBe(true);
      const rendered = renderToStaticMarkup(<CardItem card={diretorCard} isEquipped={false} />);
      expect(rendered).toContain('prof-pictogram-svg');
    });

    // Cartas das escolas com escudos oficiais configurados usam as imagens respectivas (com fallback CSS no onError)
    const escolasComImagem = [
      { nome: 'Acadêmicos do Salgueiro', src: '/images/escolas/salgueiro.png' },
      { nome: 'Mocidade Independente de Padre Miguel', src: '/images/escolas/mocidade.png' },
      { nome: 'Unidos do Viradouro', src: '/images/escolas/viradouro.png' },
      { nome: 'Acadêmicos do Grande Rio', src: '/images/escolas/grande-rio.png' },
      { nome: 'Unidos da Tijuca', src: '/images/escolas/tijuca.jpg' },
      { nome: 'Unidos de Vila Isabel', src: '/images/escolas/vila-isabel.png' },
      { nome: 'Beija-Flor de Nilópolis', src: '/images/escolas/beija-flor.png' }
    ];

    escolasComImagem.forEach(({ nome, src }, idx) => {
      const escolaHtml = renderToStaticMarkup(
        <CardItem
          card={{
            uid: `escola_custom_${idx}`,
            tipo: 'escola',
            tipoLabel: 'Escola',
            icone: '🏛️',
            nome
          }}
          isEquipped={false}
        />
      );
      expect(escolaHtml).toContain('css-school-crest-image');
      expect(escolaHtml).toContain(src);
      expect(escolaHtml).not.toContain('prof-role-badge');
    });

    // Cartas de enredo exibem ícone de livro (📖) e cartas de samba exibem nota musical (🎵) no canto inferior direito
    const enredoHtml = renderToStaticMarkup(
      <CardItem
        card={{
          uid: 'enredo_teste',
          tipo: 'enredo',
          tipoLabel: 'Enredo',
          icone: '📜',
          nome: 'Tupinicópolis',
          escola: 'Mocidade Independente de Padre Miguel'
        }}
        isEquipped={false}
      />
    );
    expect(enredoHtml).toContain('school-logo-composite');
    expect(enredoHtml).toContain('prof-role-badge');
    expect(enredoHtml).toContain('📖');

    const sambaHtml = renderToStaticMarkup(
      <CardItem
        card={{
          uid: 'samba_teste',
          tipo: 'samba',
          tipoLabel: 'Samba-Enredo',
          icone: '🎵',
          nome: 'Os Olhos da Noite',
          escola: 'Portela'
        }}
        isEquipped={false}
      />
    );
    expect(sambaHtml).toContain('school-logo-composite');
    expect(sambaHtml).toContain('prof-role-badge');
    expect(sambaHtml).toContain('🎵');
  });

  it('CarnavalescosGalleryPage exibe todas as 22 cartas de carnavalescos com status 22 / 22', () => {
    const galleryHtml = renderToStaticMarkup(
      <CarnavalescosGalleryPage catalogo={catalogoFallback} onBack={() => {}} />
    );
    expect(galleryHtml).toContain('Galeria Provisória — Carnavalescos');
    expect(galleryHtml).toContain('22 / 22 avatares prontos');
    catalogoFallback.carnavalesco.forEach((c) => {
      expect(galleryHtml).toContain(c.nome);
    });
  });

  it('CoreografosGalleryPage exibe todas as 16 cartas de coreógrafos com status 16 / 16', () => {
    const galleryHtml = renderToStaticMarkup(
      <CoreografosGalleryPage catalogo={catalogoFallback} onBack={() => {}} />
    );
    expect(galleryHtml).toContain('Galeria Provisória — Coreógrafos');
    expect(galleryHtml).toContain('16 / 16 avatares prontos');
    catalogoFallback.coreografo.forEach((c) => {
      expect(galleryHtml).toContain(c.nome);
    });
  });

  it('InterpretesGalleryPage exibe todas as 21 cartas de intérpretes com status 21 / 21', () => {
    const galleryHtml = renderToStaticMarkup(
      <InterpretesGalleryPage catalogo={catalogoFallback} onBack={() => {}} />
    );
    expect(galleryHtml).toContain('Galeria Provisória — Intérpretes');
    expect(galleryHtml).toContain('21 / 21 avatares prontos');
    catalogoFallback.interprete.forEach((c) => {
      expect(galleryHtml).toContain(c.nome);
    });
  });

  it('MestresBateriaGalleryPage exibe todas as 15 cartas de mestres de bateria com status 15 / 15', () => {
    const galleryHtml = renderToStaticMarkup(
      <MestresBateriaGalleryPage catalogo={catalogoFallback} onBack={() => {}} />
    );
    expect(galleryHtml).toContain('Galeria Provisória — Mestres de Bateria');
    expect(galleryHtml).toContain('15 / 15 avatares prontos');
    catalogoFallback.mestre_bateria.forEach((c) => {
      expect(galleryHtml).toContain(c.nome);
    });
  });

  it('CasaisMspbGalleryPage exibe todas as 14 cartas de mestre-sala e porta-bandeira com status 14 / 14', () => {
    const galleryHtml = renderToStaticMarkup(
      <CasaisMspbGalleryPage catalogo={catalogoFallback} onBack={() => {}} />
    );
    expect(galleryHtml).toContain('Galeria Provisória — Mestre-Sala e Porta-Bandeira');
    expect(galleryHtml).toContain('14 / 14 avatares prontos');
    catalogoFallback.casal_mspb.forEach((c) => {
      expect(galleryHtml).toContain(c.nome);
    });
  });

  it('DiretoresCarnavalGalleryPage exibe todas as 16 cartas de diretores de carnaval com status 16 / 16', () => {
    const galleryHtml = renderToStaticMarkup(
      <DiretoresCarnavalGalleryPage catalogo={catalogoFallback} onBack={() => {}} />
    );
    expect(galleryHtml).toContain('Galeria Provisória — Diretores de Carnaval');
    expect(galleryHtml).toContain('16 / 16 avatares prontos');
    catalogoFallback.diretor_carnaval.forEach((c) => {
      expect(galleryHtml).toContain(c.nome);
    });
  });

  it('DeckSlot renderiza moldura vazia com ícone dourado e estado preenchido com Geral destacado na carta sem escudo lateral', () => {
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
    expect(filledHtml).toContain('card-front-geral-circle');
    expect(filledHtml).toContain('geral-boosted');
    expect(filledHtml).toContain('82');
    expect(filledHtml).not.toContain('slot-geral-shield');
    expect(filledHtml).not.toContain('deck-trait-pill');
    expect(filledHtml).not.toContain('Clique na carta para remover do deck');
    expect(filledHtml).not.toContain('#2');

    const penalizedHtml = renderToStaticMarkup(
      <DeckSlot
        slotConfig={slotConfig}
        bonusInfo={{ ...bonusInfo, bonusTotal: -1, finalGeral: 80 }}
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
    expect(penalizedHtml).toContain('geral-penalized');
    expect(penalizedHtml).toContain('80');
  });

  it('DeckBoard renderiza botões e os 9 slots no mapa do Sambódromo sem máscara nem pill de jogador', () => {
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
    expect(html).not.toContain('carnival-mask-svg');
    expect(html).not.toContain('deck-player-pill');
    expect(html).toContain('Portela');
    expect(html).toContain('Edson Pereira');
    expect(html).toContain('82'); // 81 + 1 de harmonia de estilo moderno com Portela
    expect(html).not.toContain('deck-trait-pill');
  });

  it('InventoryPanel renderiza busca, abas de categorias (incluindo No Deck), cartas disponíveis e carta fantasma com sinergias', () => {
    const escolaCard = {
      uid: 'escola_1',
      tipo: 'escola',
      tipoLabel: 'Escola',
      icone: '🏛️',
      nome: 'Portela',
      estilo: 'moderno'
    };
    const carnavalescoCard = {
      uid: 'carnavalesco_1',
      tipo: 'carnavalesco',
      tipoLabel: 'Carnavalesco',
      icone: '🎨',
      nome: 'Edson Pereira',
      geral: 81,
      estilo: 'moderno'
    };
    const interpreteCard = {
      uid: 'interprete_1',
      tipo: 'interprete',
      tipoLabel: 'Intérprete',
      icone: '🎤',
      nome: 'Gilsinho',
      geral: 85,
      escolas: ['Portela']
    };
    const inventory = [escolaCard, carnavalescoCard, interpreteCard];
    const deck = {
      escola: escolaCard,
      carnavalesco: carnavalescoCard
    };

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
    expect(html).not.toContain('inventory-search');
    expect(html).toContain('No Deck');
    expect(html).toContain('ghost-card');
    expect(html).toContain('NO DECK');
    expect(html).toContain('Edson Pereira');
    expect(html).toContain('82');
    expect(html).toContain('Moderno');
    expect(html).toContain('+1');
    expect(html).toContain('Gilsinho');

    const noDeckHtml = renderToStaticMarkup(
      <InventoryPanel
        inventory={inventory}
        deck={deck}
        slotsConfig={SLOTS_CONFIG}
        selectedCategory="no_deck"
        onSelectCategory={() => {}}
      />
    );
    expect(noDeckHtml).toContain('Edson Pereira');
    expect(noDeckHtml).toContain('Portela');
    expect(noDeckHtml).not.toContain('Gilsinho');
  });

  it('ApuracaoModal fechado retorna vazio', () => {
    const htmlClosed = renderToStaticMarkup(
      <ApuracaoModal isOpen={false} deck={{}} slotsConfig={SLOTS_CONFIG} />
    );
    expect(htmlClosed).toBe('');
  });
});
