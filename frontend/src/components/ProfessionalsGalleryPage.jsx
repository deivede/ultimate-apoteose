import React, { useMemo } from 'react';
import CardItem from './CardItem';
import { hasCustomAvatarPictogram } from './ProfessionalAvatarPictogram';
import { hasSchoolCrest } from './SchoolLogoCSS';
import catalogoFallback from '../data/catalogoFallback.json';

export const GALLERIES_CONFIG = {
  escolas: {
    key: 'escolas',
    catalogTipo: 'escola',
    title: '🏛️ Galeria Provisória — Escolas',
    pluralLabel: 'escolas',
    buttonLabel: '🏛️ Galeria Escolas',
    buttonClass: 'btn-gallery-escolas',
    buttonTitle: 'Abrir página provisória com todas as cartas de Escolas',
    visualKind: 'crest'
  },
  enredos: {
    key: 'enredos',
    catalogTipo: 'enredo',
    title: '📖 Galeria Provisória — Enredos',
    pluralLabel: 'enredos',
    buttonLabel: '📖 Galeria Enredos',
    buttonClass: 'btn-gallery-enredos',
    buttonTitle: 'Abrir página provisória com todas as cartas de Enredos',
    visualKind: 'crest'
  },
  sambas: {
    key: 'sambas',
    catalogTipo: 'samba',
    title: '🎵 Galeria Provisória — Samba-Enredo',
    pluralLabel: 'samba-enredo',
    buttonLabel: '🎵 Galeria Samba-Enredo',
    buttonClass: 'btn-gallery-sambas',
    buttonTitle: 'Abrir página provisória com todas as cartas de Samba-Enredo',
    visualKind: 'crest'
  },
  carnavalescos: {
    key: 'carnavalescos',
    catalogTipo: 'carnavalesco',
    title: '🎨 Galeria Provisória — Carnavalescos',
    pluralLabel: 'carnavalescos',
    buttonLabel: '🎨 Galeria Carnavalescos',
    buttonClass: 'btn-gallery-carnavalescos',
    buttonTitle: 'Abrir página provisória com todas as cartas de Carnavalescos',
    legacyProp: 'onOpenCarnavalescosGallery'
  },
  coreografos: {
    key: 'coreografos',
    catalogTipo: 'coreografo',
    title: '🎭 Galeria Provisória — Coreógrafos',
    pluralLabel: 'coreógrafos',
    buttonLabel: '🎭 Galeria Coreógrafos',
    buttonClass: 'btn-gallery-coreografos',
    buttonTitle: 'Abrir página provisória com todas as cartas de Coreógrafos',
    legacyProp: 'onOpenCoreografosGallery'
  },
  interpretes: {
    key: 'interpretes',
    catalogTipo: 'interprete',
    title: '🎤 Galeria Provisória — Intérpretes',
    pluralLabel: 'intérpretes',
    buttonLabel: '🎤 Galeria Intérpretes',
    buttonClass: 'btn-gallery-interpretes',
    buttonTitle: 'Abrir página provisória com todas as cartas de Intérpretes',
    legacyProp: 'onOpenInterpretesGallery'
  },
  mestres_bateria: {
    key: 'mestres_bateria',
    catalogTipo: 'mestre_bateria',
    title: '🥁 Galeria Provisória — Mestres de Bateria',
    pluralLabel: 'mestres de bateria',
    buttonLabel: '🥁 Galeria Bateria',
    buttonClass: 'btn-gallery-mestres-bateria',
    buttonTitle: 'Abrir página provisória com todas as cartas de Mestres de Bateria',
    legacyProp: 'onOpenMestresBateriaGallery'
  },
  casais_mspb: {
    key: 'casais_mspb',
    catalogTipo: 'casal_mspb',
    title: '💃🕺 Galeria Provisória — Mestre-Sala e Porta-Bandeira',
    pluralLabel: 'mestre-sala e porta-bandeira',
    buttonLabel: '💃🕺 Galeria MS e PB',
    buttonClass: 'btn-gallery-casais-mspb',
    buttonTitle: 'Abrir página provisória com todas as cartas de Mestre-Sala e Porta-Bandeira',
    legacyProp: 'onOpenCasaisMspbGallery'
  },
  diretores_carnaval: {
    key: 'diretores_carnaval',
    catalogTipo: 'diretor_carnaval',
    title: '📋 Galeria Provisória — Diretores de Carnaval',
    pluralLabel: 'diretores de carnaval',
    buttonLabel: '📋 Galeria Diretores',
    buttonClass: 'btn-gallery-diretores-carnaval',
    buttonTitle: 'Abrir página provisória com todas as cartas de Diretores de Carnaval',
    legacyProp: 'onOpenDiretoresCarnavalGallery'
  }
};

export const GALLERIES_LIST = Object.values(GALLERIES_CONFIG);

/**
 * Página provisória genérica para inspecionar lado a lado todas as cartas de uma categoria
 * (profissionais com avatares pictogramas ou escolas/enredos/sambas com escudos).
 */
export default function ProfessionalsGalleryPage({ galleryKey, catalogo, onBack }) {
  const config = GALLERIES_CONFIG[galleryKey] || GALLERIES_CONFIG.carnavalescos;
  const isCrestGallery = config.visualKind === 'crest';

  const { items, comVisual } = useMemo(() => {
    const fromCatalog = catalogo?.[config.catalogTipo];
    const list =
      Array.isArray(fromCatalog) && fromCatalog.length > 0
        ? fromCatalog
        : catalogoFallback[config.catalogTipo] || [];

    const mapped = list.map((card) => ({
      card,
      hasVisual: isCrestGallery
        ? hasSchoolCrest(card.tipo === 'escola' ? card.nome : card.escola || card.nome)
        : hasCustomAvatarPictogram(card.nome)
    }));

    return {
      items: mapped,
      comVisual: mapped.filter((entry) => entry.hasVisual).length
    };
  }, [catalogo, config.catalogTipo, isCrestGallery]);

  const total = items.length;
  const visualNounPlural = isCrestGallery ? 'escudos' : 'avatares';
  const visualSubtitleDetail = isCrestGallery
    ? 'escudo personalizado'
    : 'avatar pictograma personalizado';
  const readyLabel = isCrestGallery ? '✅ Escudo' : '✅ Avatar';

  return (
    <div className="carnavalescos-gallery-page">
      <header className="gallery-header">
        <div className="gallery-header-left">
          <button type="button" className="btn-gallery-back" onClick={onBack}>
            ← Voltar ao Jogo
          </button>
          <div>
            <h1 className="gallery-title">{config.title}</h1>
            <p className="gallery-subtitle">
              Exibindo todas as {total} cartas de {config.pluralLabel} ({comVisual}/{total} com{' '}
              {visualSubtitleDetail})
            </p>
          </div>
        </div>
        <div className="gallery-progress-badge">
          {comVisual} / {total} {visualNounPlural} prontos
        </div>
      </header>

      <div className="gallery-cards-grid">
        {items.map(({ card, hasVisual }, idx) => (
          <div key={card.uid || idx} className="gallery-card-tile">
            <div className="gallery-card-zoom">
              <CardItem card={card} isEquipped={false} />
            </div>
            <div className="gallery-card-meta">
              <span className="gallery-card-index">#{idx + 1}</span>
              <span className="gallery-card-fullname">{card.nome}</span>
              {isCrestGallery && card.escola && (
                <span className="gallery-card-school">{card.escola}</span>
              )}
              <span
                className={`gallery-avatar-status ${
                  hasVisual ? 'status-ready' : 'status-pending'
                }`}
              >
                {hasVisual ? readyLabel : '⏳ Genérico'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
