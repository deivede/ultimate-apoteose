import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'bun:test';
import LoginScreen from '../components/LoginScreen';
import DepositoScreen from '../components/DepositoScreen';
import GameGuideModal from '../components/GameGuideModal';
import CardGalleriesModal from '../components/CardGalleriesModal';
import TrocasDmeScreen from '../components/TrocasDmeScreen';
import InventoryPanel from '../components/InventoryPanel';
import CardItem from '../components/CardItem';
import SchoolLogoCSS, { hasSchoolCrest } from '../components/SchoolLogoCSS';
import { detectMobileDevice, resolveMobileSwipeTab } from '../utils/mobileDevice';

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

describe('Novas Telas (Login, Depósito, Trocas DME), Barra de Energia e Novos Brasões', () => {
  it('LoginScreen renderiza formulário de acesso, abas, conta de teste e link de modo teste', () => {
    const html = renderToStaticMarkup(
      <LoginScreen onAuthSuccess={() => {}} onEnterTestMode={() => {}} />
    );
    expect(html).toContain('ULTIMATE APOTEOSE');
    expect(html).toContain('Entrar');
    expect(html).toContain('Nova Inscrição');
    expect(html).not.toContain('value="jogador"');
    expect(html).not.toContain('value="1234"');
    expect(html).toContain('Entrar no Depósito de Cartas');
    expect(html).toContain('Abrir Modo Teste (Sorteio Livre)');
    expect(html).not.toContain('login-test-hint');
    expect(html).not.toContain('Conta de teste');
  });

  it('DepositoScreen renderiza depósito vazio com Pacote Inicial pendente no Grupo de Acesso', () => {
    const depositoVazio = {
      jogador: { id: 1, username: 'novato', nomeExibicao: 'Mestre Novato' },
      cartas: [],
      pacotes: [
        {
          id: 10,
          tipoPacote: 'inicial',
          titulo: 'Pacote Inicial do Carnavalesco',
          descricao: '19 cartas sortidas para começar.',
          aberto: false
        }
      ],
      conquistas: [],
      resumoConquistas: {
        totalDesfiles: 0,
        titulos: 0,
        melhorPosicao: null,
        totalEstandartesOuro: 0,
        divisao: 'grupo_acesso'
      }
    };

    const html = renderToStaticMarkup(
      <DepositoScreen
        depositoData={depositoVazio}
        slotsConfig={SLOTS_CONFIG}
        onOpenPack={() => {}}
        onStartPlaying={() => {}}
        onOpenTrocas={() => {}}
        onResetAccount={() => {}}
        onLogout={() => {}}
        openingPackId={null}
      />
    );

    expect(html).toContain('Mestre Novato');
    expect(html).toContain('Grupo de Acesso');
    expect(html).toContain('PACOTE INICIAL NO DEPÓSITO');
    expect(html).toContain('Como Jogar');
    expect(html).toContain('Resetar');
    expect(html).toContain('Abrir Pacote Inicial do Carnavalesco');
    expect(html).toContain('7 Bronzes');
    expect(html).toContain('7 Pratas');
    expect(html).toContain('5 Ouros');
    expect(html).toContain('Seu depósito está vazio');
    expect(html).not.toContain('🎭 Jogar');
  });

  it('DepositoScreen renderiza coleção no Grupo Especial, pacotes de premiação e histórico de conquistas', () => {
    const depositoCheio = {
      jogador: { id: 2, username: 'campea', nomeExibicao: 'Rainha da Sapucaí' },
      cartas: [
        {
          uid: 'escola_1_inst_1',
          tipo: 'escola',
          tipoLabel: 'Escola',
          icone: '🏛️',
          nome: 'Estação Primeira de Mangueira',
          raridade: 'ouro',
          usosRestantes: 2,
          usosMaximos: 2
        },
        {
          uid: 'carnavalesco_22_inst_2',
          tipo: 'carnavalesco',
          tipoLabel: 'Carnavalesco',
          icone: '🎨',
          nome: 'Fernando Pinto',
          geral: 89,
          raridade: 'especial',
          usosRestantes: 1,
          usosMaximos: 1
        }
      ],
      pacotes: [
        {
          id: 21,
          tipoPacote: 'premio_1',
          titulo: 'Pacote Campeã (1º Lugar)',
          descricao: '15 cartas aleatórias.',
          aberto: false
        },
        {
          id: 22,
          tipoPacote: 'premio_estandarte',
          titulo: 'Pacote Estandarte de Ouro',
          descricao: '1 carta especial.',
          aberto: false
        }
      ],
      conquistas: [
        {
          id: 100,
          escolaNome: 'Estação Primeira de Mangueira',
          posicao: 1,
          pontuacaoTotal: 399.8,
          estandartesOuro: 3,
          divisao: 'grupo_especial'
        }
      ],
      resumoConquistas: {
        totalDesfiles: 1,
        titulos: 1,
        melhorPosicao: 1,
        totalEstandartesOuro: 3,
        divisao: 'grupo_especial'
      }
    };

    const html = renderToStaticMarkup(
      <DepositoScreen
        depositoData={depositoCheio}
        slotsConfig={SLOTS_CONFIG}
        onOpenPack={() => {}}
        onStartPlaying={() => {}}
        onOpenTrocas={() => {}}
        onLogout={() => {}}
        openingPackId={null}
      />
    );

    expect(html).toContain('Rainha da Sapucaí');
    expect(html).toContain('Grupo Especial');
    expect(html).toContain('Trocas (DME)');
    expect(html).toContain('🎭 Jogar');
    expect(html).toContain('PREMIAÇÃO DE DESFILE DISPONÍVEL');
    expect(html).toContain('PRÊMIO ESTANDARTE DE OURO');
    expect(html).toContain('Especial: 1');
    expect(html).toContain('Ouro: 1');
    expect(html).toContain('Histórico de Conquistas');
    expect(html).toContain('399.8 pts');
  });

  it('TrocasDmeScreen renderiza estado de carregamento e lista de desafios DME', () => {
    const loadingHtml = renderToStaticMarkup(
      <TrocasDmeScreen
        jogador={{ nomeExibicao: 'Mestre' }}
        cartasDeposito={[]}
        trocas={[]}
        loadingTrocas={true}
        submittingTroca={false}
        onExecuteTroca={() => {}}
        onBackToDeposito={() => {}}
        onStartPlaying={() => {}}
        onLogout={() => {}}
      />
    );
    expect(loadingHtml).toContain('TROCAS DE CARTAS (DME)');
    expect(loadingHtml).toContain('Carregando desafios de troca...');

    const trocasMock = [
      {
        id: 'dme_fernando_pinto',
        titulo: 'Fernando Pinto Especial',
        subtitulo: 'O gênio visionário de Mocidade e Império Serrano',
        descricao: 'Monte 6 profissionais.',
        slotsCount: 6,
        requisitosTexto: ['6 cartas de Profissionais', 'Sinergia geral de pelo menos 24 pontos'],
        recompensaCarta: {
          uid: 'carnavalesco_22',
          tipo: 'carnavalesco',
          tipoLabel: 'Carnavalesco',
          nome: 'Fernando Pinto',
          geral: 89,
          raridade: 'especial'
        },
        concluida: true,
        vezesConcluida: 1
      },
      {
        id: 'dme_upgrade_ouro',
        titulo: 'Upgrade Ouro (3 Cartas Ouro)',
        subtitulo: 'Transforme 5 Bronze e 5 Prata em 3 Ouro',
        descricao: 'Escale 10 cartas.',
        modo: 'raridade',
        slotsCount: 10,
        requisitosTexto: ['5 cartas de raridade Bronze', '5 cartas de raridade Prata'],
        recompensaCarta: null,
        recompensaPacote: { titulo: '3 Cartas Ouro Aleatórias', raridade: 'ouro', quantidade: 3, icone: '🥇' },
        concluida: false,
        vezesConcluida: 0
      }
    ];

    const listHtml = renderToStaticMarkup(
      <TrocasDmeScreen
        jogador={{ nomeExibicao: 'Mestre' }}
        cartasDeposito={[]}
        trocas={trocasMock}
        loadingTrocas={false}
        submittingTroca={false}
        onExecuteTroca={() => {}}
        onBackToDeposito={() => {}}
        onStartPlaying={() => {}}
        onLogout={() => {}}
      />
    );
    expect(listHtml).toContain('Fernando Pinto Especial');
    expect(listHtml).toContain('Upgrade Ouro (3 Cartas Ouro)');
    expect(listHtml).toContain('3x OURO');
    expect(listHtml).toContain('PACOTE OURO');
    expect(listHtml).toContain('Sinergia geral de pelo menos 24 pontos');
  });

  it('CardItem renderiza barra de energia de 5 segmentos (-2 a +2) e contador de usos no verso', () => {
    const card = {
      uid: 'carn_energy',
      tipo: 'carnavalesco',
      tipoLabel: 'Carnavalesco',
      icone: '🎨',
      nome: 'Leandro Vieira',
      geral: 84,
      estilo: 2,      // Clássico (+2): segmentos 0, 1, 2 acesos
      estilo2: 0,     // Equilibrado (0): apenas segmento 0 aceso
      estilo3: -1,    // Fantasioso (-1): segmentos -1, 0 acesos
      escolas: ['Estação Primeira de Mangueira'],
      usosRestantes: 1,
      usosMaximos: 2
    };

    const html = renderToStaticMarkup(<CardItem card={card} isEquipped={false} />);
    expect(html).toContain('style-energy-bar');
    expect(html).toContain('data-value="2"');
    expect(html).toContain('data-value="0"');
    expect(html).toContain('data-value="-1"');
    expect(html).toContain('card-back-uses-bar uses-last');
    expect(html).toContain('Usos: 1/2');
  });

  it('SchoolLogoCSS e hasSchoolCrest suportam os novos brasões em CSS puro', () => {
    const novasEscolas = [
      { nome: 'Império Serrano', artClass: 'art-imperio-serrano' },
      { nome: 'São Clemente', artClass: 'art-sao-clemente' },
      { nome: 'Estácio de Sá', artClass: 'art-estacio' },
      { nome: 'Unidos de Padre Miguel', artClass: 'art-unidos-de-padre-miguel' },
      { nome: 'Caprichosos de Pilares', artClass: 'art-caprichosos' }
    ];

    novasEscolas.forEach(({ nome, artClass }) => {
      expect(hasSchoolCrest(nome)).toBe(true);
      const html = renderToStaticMarkup(<SchoolLogoCSS schoolName={nome} />);
      expect(html).toContain(artClass);
    });

    expect(hasSchoolCrest('Escola Inventada XYZ')).toBe(false);
  });

  it('GameGuideModal fechado retorna vazio e aberto exibe explicação e gráficos do jogo', () => {
    const closedHtml = renderToStaticMarkup(<GameGuideModal isOpen={false} onClose={() => {}} />);
    expect(closedHtml).toBe('');

    const openHtml = renderToStaticMarkup(<GameGuideModal isOpen={true} onClose={() => {}} />);
    expect(openHtml).toContain('Como Jogar — Ultimate Apoteose');
    expect(openHtml).toContain('guide-flow-svg');
    expect(openHtml).toContain('guide-energy-bar');
    expect(openHtml).toContain('guide-synergy-matrix');
    expect(openHtml).toContain('guide-bar-chart');
    expect(openHtml).toContain('+3');
    expect(openHtml).toContain('-3');
  });

  it('CardGalleriesModal fechado retorna vazio e aberto exibe todas as 9 categorias em janela rolável', () => {
    const closedHtml = renderToStaticMarkup(
      <CardGalleriesModal isOpen={false} onClose={() => {}} />
    );
    expect(closedHtml).toBe('');

    const openHtml = renderToStaticMarkup(
      <CardGalleriesModal isOpen={true} onClose={() => {}} />
    );
    expect(openHtml).toContain('Galerias de Cartas');
    expect(openHtml).toContain('data-gallery-section="escolas"');
    expect(openHtml).toContain('data-gallery-section="enredos"');
    expect(openHtml).toContain('data-gallery-section="sambas"');
    expect(openHtml).toContain('data-gallery-section="carnavalescos"');
    expect(openHtml).toContain('data-gallery-section="coreografos"');
    expect(openHtml).toContain('data-gallery-section="interpretes"');
    expect(openHtml).toContain('data-gallery-section="mestres_bateria"');
    expect(openHtml).toContain('data-gallery-section="casais_mspb"');
    expect(openHtml).toContain('data-gallery-section="diretores_carnaval"');
  });

  it('detectMobileDevice e componentes mobile adaptam interação para toque em celulares', () => {
    expect(
      detectMobileDevice({
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)',
        innerWidth: 1024
      })
    ).toBe(true);
    expect(
      detectMobileDevice({
        userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8)',
        innerWidth: 1200
      })
    ).toBe(true);
    expect(detectMobileDevice({ userAgent: 'Desktop', innerWidth: 390 })).toBe(true);
    expect(
      detectMobileDevice({
        userAgent: 'Desktop',
        innerWidth: 820,
        coarsePointer: true
      })
    ).toBe(true);
    expect(
      detectMobileDevice({
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        innerWidth: 1440,
        coarsePointer: false,
        maxTouchPoints: 0
      })
    ).toBe(false);

    const sampleCard = {
      uid: 'escola_1',
      tipo: 'escola',
      tipoLabel: 'Escola',
      icone: '🏛️',
      nome: 'Portela',
      estilo: 1
    };

    const mobileCardHtml = renderToStaticMarkup(
      <CardItem card={sampleCard} isMobile={true} />
    );
    expect(mobileCardHtml).toContain('draggable="false"');
    expect(mobileCardHtml).toContain('Toque para colocar');

    const mobileInvHtml = renderToStaticMarkup(
      <InventoryPanel
        inventory={[sampleCard]}
        deck={{}}
        slotsConfig={SLOTS_CONFIG}
        selectedCategory="todas"
        onSelectCategory={() => {}}
        isMobile={true}
      />
    );
    expect(mobileInvHtml).toContain('mobile-tap-hint');

    const mobileDepositoHtml = renderToStaticMarkup(
      <DepositoScreen
        depositoData={{
          jogador: { id: 1, username: 'mob', nomeExibicao: 'Mobile User' },
          cartas: [sampleCard],
          pacotes: [],
          conquistas: [
            {
              id: 1,
              escolaNome: 'Portela',
              posicao: 1,
              pontuacaoTotal: 399.5,
              estandartesOuro: 2,
              divisao: 'grupo_acesso'
            }
          ],
          resumoConquistas: {
            totalDesfiles: 1,
            titulos: 1,
            melhorPosicao: 1,
            totalEstandartesOuro: 2,
            divisao: 'grupo_especial'
          }
        }}
        slotsConfig={SLOTS_CONFIG}
        onOpenPack={() => {}}
        onStartPlaying={() => {}}
        onLogout={() => {}}
        isMobile={true}
      />
    );
    expect(mobileDepositoHtml).not.toContain('deposito-stats-strip');
    expect(mobileDepositoHtml).toContain('deposito-mobile-summary-card');
    expect(mobileDepositoHtml).toContain('mobile-compact-stats-grid');
    expect(mobileDepositoHtml).toContain('Resumo &amp; Histórico de Conquistas');
    expect(mobileDepositoHtml).toContain('Portela');

    // Gesto de deslize horizontal entre deck e cartas no celular
    expect(resolveMobileSwipeTab({ currentTab: 'deck', deltaX: -80 })).toBe('cartas');
    expect(resolveMobileSwipeTab({ currentTab: 'deck', deltaX: -20 })).toBe('deck');
    expect(resolveMobileSwipeTab({ currentTab: 'deck', deltaX: 80 })).toBe('deck');
    expect(resolveMobileSwipeTab({ currentTab: 'cartas', deltaX: 80 })).toBe('deck');
    expect(resolveMobileSwipeTab({ currentTab: 'cartas', deltaX: 20 })).toBe('cartas');
    expect(resolveMobileSwipeTab({ currentTab: 'cartas', deltaX: -80 })).toBe('cartas');
  });
});
