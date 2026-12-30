import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'bun:test';
import EstandarteOuroPanel from '../components/apuracao/EstandarteOuroPanel';
import StandingsTable from '../components/apuracao/StandingsTable';
import TvQuesitoBoard from '../components/apuracao/TvQuesitoBoard';
import DesfileAnimation from '../components/DesfileAnimation';
import SchoolLogoCSS, { getSchoolSlug } from '../components/SchoolLogoCSS';
import CardItem from '../components/CardItem';
import SlotRoleIcon from '../components/SlotRoleIcon';
import ProfessionalsGalleryPage from '../components/ProfessionalsGalleryPage';
import { QUESITOS_CONFIG } from '../utils/apuracao';
import catalogoFallback from '../data/catalogoFallback.json';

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

describe('Novos Componentes de Apuração, Desfile, Logos e Galeria Genérica', () => {
  it('EstandarteOuroPanel renderiza estado bloqueado e estado concluído com vencedores e categoria vazia', () => {
    const lockedHtml = renderToStaticMarkup(
      <EstandarteOuroPanel estandarteDeOuro={null} apuracaoConcluida={false} />
    );
    expect(lockedHtml).toContain('estandarte-locked-box');
    expect(lockedHtml).toContain('Prêmio Estandarte de Ouro');

    const estandarteMock = {
      premios: [
        {
          id: 'escola',
          nome: 'Melhor Escola',
          icone: '🏛️',
          quesitoLabel: 'Classificação Geral',
          vencedor: {
            idParticipante: 'player',
            escolaNome: 'Mangueira',
            isPlayer: true,
            cartaNome: 'Mangueira',
            raridadeNorm: 'ouro',
            posicaoNoQuesito: 1,
            notaQuesito: 399.5
          }
        },
        {
          id: 'bateria',
          nome: 'Bateria',
          icone: '🥁',
          quesitoLabel: 'Bateria',
          vencedor: null
        }
      ],
      contagemPorEscola: { player: 1 }
    };

    const doneHtml = renderToStaticMarkup(
      <EstandarteOuroPanel estandarteDeOuro={estandarteMock} apuracaoConcluida={true} />
    );
    expect(doneHtml).toContain('PRÊMIO ESTANDARTE DE OURO');
    expect(doneHtml).toContain('1</span><span class="estandarte-count-label">Estandarte conquistado por você');
    expect(doneHtml).toContain('Mangueira');
    expect(doneHtml).toContain('Ouro');
    expect(doneHtml).toContain('399.5');
    expect(doneHtml).toContain('Nenhuma carta elegível nesta categoria');
  });

  it('StandingsTable renderiza classificação, badges de Estandarte e expansão de deck', () => {
    const rankingParcial = [
      {
        idParticipante: 'player',
        isPlayer: true,
        escolaNome: 'Estação Primeira de Mangueira',
        totalAcumulado: 399.2,
        subtotaisPorQuesito: QUESITOS_CONFIG.map((q) => ({
          id: q.id,
          subtotal: 39.9,
          lidas: 4
        })),
        deck: {
          escola: { uid: 'e1', nome: 'Estação Primeira de Mangueira' },
          carnavalesco: { uid: 'c1', nome: 'Leandro Vieira', geral: 84 }
        },
        deckStats: {
          cardBonusesMap: { c1: { finalGeral: 87 } }
        }
      }
    ];

    const html = renderToStaticMarkup(
      <StandingsTable
        rankingParcial={rankingParcial}
        slotsConfig={SLOTS_CONFIG}
        escolaDeckExpandidaId="player"
        onToggleExpandDeck={() => {}}
        estandarteContagem={{ player: 3 }}
      />
    );
    expect(html).toContain('Estação Primeira de Mangueira');
    expect(html).toContain('SUA ESCOLA');
    expect(html).toContain('🏅 3');
    expect(html).toContain('399.2');
    expect(html).toContain('expanded-deck-row');
    expect(html).toContain('Leandro Vieira');
    expect(html).toContain('87');
  });

  it('TvQuesitoBoard renderiza cabeçalho da TV, notas formatadas (10 e decimais) e total acumulado', () => {
    const html = renderToStaticMarkup(
      <TvQuesitoBoard
        viewedQuesitoIdx={2}
        activeJuradoIdxForHeader={1}
        quesitoConfigAtual={QUESITOS_CONFIG[2]}
        nomeJuradoHeader="Jurado Carlos Alberto"
        linhasQuadroTV={[
          {
            idParticipante: 'player',
            isPlayer: true,
            nomeTV: 'MANGUEIRA',
            notasQuesito: [10.0, 9.8, null, null],
            totalAcumulado: 99.8,
            isReadingThisRowNow: true,
            readingJuradoCol: 2
          }
        ]}
      />
    );
    expect(html).toContain('3º QUESITO DE 10');
    expect(html).toContain('2º JURADO DE 4');
    expect(html).toContain('BATERIA');
    expect(html).toContain('Jurado Carlos Alberto');
    expect(html).toContain('MANGUEIRA');
    expect(html).toContain('★ VOCÊ');
    expect(html).toContain('>10<');
    expect(html).toContain('>9.8<');
    expect(html).toContain('99.8');
  });

  it('DesfileAnimation renderiza transmissão ao vivo, controles de velocidade e painel de comentários', () => {
    const html = renderToStaticMarkup(
      <DesfileAnimation
        playerResult={{ escolaNome: 'Portela', posicaoFinal: 2, quesitos: [] }}
        onFinishToApuracao={() => {}}
        onClose={() => {}}
      />
    );
    expect(html).toContain('AO VIVO NA SAPUCAÍ');
    expect(html).toContain('Portela');
    expect(html).toContain('2.5x');
    expect(html).toContain('Finalizar Desfile');
    expect(html).toContain('Comentários da Avenida');
  });

  it('SchoolLogoCSS e getSchoolSlug resolvem slugs com acento, imagem oficial e escudo CSS fallback', () => {
    expect(getSchoolSlug('Estação Primeira de Mangueira')).toBe('mangueira');
    expect(getSchoolSlug('União de Maricá')).toBe('uniao-de-marica');
    expect(getSchoolSlug('Beija Flor de Nilópolis')).toBe('beija-flor');
    expect(getSchoolSlug('Mocidade Independente de Padre Miguel')).toBe('mocidade');
    expect(getSchoolSlug('Unidos de Padre Miguel')).toBe('unidos-de-padre-miguel');
    expect(getSchoolSlug('Império Serrano')).toBe('imperio-serrano');
    expect(getSchoolSlug('São Clemente')).toBe('sao-clemente');
    expect(getSchoolSlug('Estácio de Sá')).toBe('estacio');
    expect(getSchoolSlug('Caprichosos de Pilares')).toBe('caprichosos');
    expect(getSchoolSlug('Escola Desconhecida')).toBe('default-escola');

    const imgHtml = renderToStaticMarkup(<SchoolLogoCSS schoolName="Imperatriz Leopoldinense" />);
    expect(imgHtml).toContain('css-school-crest-image');
    expect(imgHtml).toContain('/images/escolas/imperatriz.png');

    const cssHtml = renderToStaticMarkup(<SchoolLogoCSS schoolName="Portela" />);
    expect(cssHtml).toContain('crest-portela');
    expect(cssHtml).toContain('art-portela');

    const novasEscolasCss = [
      { nome: 'Império Serrano', slug: 'imperio-serrano' },
      { nome: 'São Clemente', slug: 'sao-clemente' },
      { nome: 'Estácio de Sá', slug: 'estacio' },
      { nome: 'Unidos de Padre Miguel', slug: 'unidos-de-padre-miguel' },
      { nome: 'Caprichosos de Pilares', slug: 'caprichosos' }
    ];
    novasEscolasCss.forEach(({ nome, slug }) => {
      const html = renderToStaticMarkup(<SchoolLogoCSS schoolName={nome} />);
      expect(html).toContain(`crest-${slug}`);
      expect(html).toContain(`art-${slug}`);
      expect(html).not.toContain('art-default-crest');
    });

    // Varredura completa: nenhuma carta de escola, enredo ou samba pode cair no escudo genérico
    ['escola', 'enredo', 'samba'].forEach((tipo) => {
      (catalogoFallback[tipo] || []).forEach((card) => {
        const html = renderToStaticMarkup(<CardItem card={card} />);
        expect(html).not.toContain('art-default-crest');
        if (tipo === 'enredo') {
          expect(html).toContain('📖');
        }
        if (tipo === 'samba') {
          expect(html).toContain('🎵');
        }
      });
    });

    // Confirma enredos e sambas específicos das novas escolas com escudo CSS + badge
    const enredoSC = catalogoFallback.enredo.find((c) => c.escola === 'São Clemente');
    expect(renderToStaticMarkup(<CardItem card={enredoSC} />)).toContain('art-sao-clemente');
    const enredoEst = catalogoFallback.enredo.find((c) => c.escola === 'Estácio de Sá');
    expect(renderToStaticMarkup(<CardItem card={enredoEst} />)).toContain('art-estacio');
    const sambaImp = catalogoFallback.samba.find((c) => c.escola === 'Império Serrano');
    expect(renderToStaticMarkup(<CardItem card={sambaImp} />)).toContain('art-imperio-serrano');
    const sambaEst = catalogoFallback.samba.find((c) => c.escola === 'Estácio de Sá');
    expect(renderToStaticMarkup(<CardItem card={sambaEst} />)).toContain('art-estacio');

    const defaultHtml = renderToStaticMarkup(<SchoolLogoCSS schoolName="Agremiação Nova" />);
    expect(defaultHtml).toContain('art-default-crest');
  });

  it('SlotRoleIcon renderiza SVG dourado para todos os 9 tipos de slot e fallback padrão', () => {
    const tipos = [...SLOTS_CONFIG.map((s) => s.tipo), 'desconhecido'];
    tipos.forEach((tipo) => {
      const svg = renderToStaticMarkup(<SlotRoleIcon tipo={tipo} />);
      expect(svg).toContain('<svg');
      expect(svg).toContain('slot-empty-role-icon');
    });
  });

  it('ProfessionalsGalleryPage renderiza galeria genérica por galleryKey e fallback para chave desconhecida', () => {
    const html = renderToStaticMarkup(
      <ProfessionalsGalleryPage
        galleryKey="mestres_bateria"
        catalogo={catalogoFallback}
        onBack={() => {}}
      />
    );
    expect(html).toContain('Galeria Provisória — Mestres de Bateria');
    expect(html).toContain('15 / 15 avatares prontos');

    const escolasHtml = renderToStaticMarkup(
      <ProfessionalsGalleryPage galleryKey="escolas" catalogo={catalogoFallback} onBack={() => {}} />
    );
    expect(escolasHtml).toContain('Galeria Provisória — Escolas');
    expect(escolasHtml).toContain('19 / 19 escudos prontos');
    expect(escolasHtml).toContain('Unidos de Padre Miguel');

    const enredosHtml = renderToStaticMarkup(
      <ProfessionalsGalleryPage galleryKey="enredos" catalogo={catalogoFallback} onBack={() => {}} />
    );
    expect(enredosHtml).toContain('Galeria Provisória — Enredos');
    expect(enredosHtml).toContain('31 / 31 escudos prontos');
    expect(enredosHtml).toContain('📖');

    const sambasHtml = renderToStaticMarkup(
      <ProfessionalsGalleryPage galleryKey="sambas" catalogo={catalogoFallback} onBack={() => {}} />
    );
    expect(sambasHtml).toContain('Galeria Provisória — Samba-Enredo');
    expect(sambasHtml).toContain('29 / 29 escudos prontos');
    expect(sambasHtml).toContain('🎵');

    const fallbackHtml = renderToStaticMarkup(
      <ProfessionalsGalleryPage galleryKey="inexistente" catalogo={null} onBack={() => {}} />
    );
    expect(fallbackHtml).toContain('Galeria Provisória — Carnavalescos');
  });
});
