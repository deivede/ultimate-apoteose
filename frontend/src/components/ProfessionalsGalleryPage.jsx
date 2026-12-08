import React, { useMemo } from 'react';
import CardItem from './CardItem';
import { hasCustomAvatarPictogram } from './ProfessionalAvatarPictogram';
import catalogoFallback from '../data/catalogoFallback.json';

export const GALLERIES_CONFIG = {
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
 * profissional e acompanhar os avatares pictogramas flat-design.
 */
export default function ProfessionalsGalleryPage({ galleryKey, catalogo, onBack }) {
  const config = GALLERIES_CONFIG[galleryKey] || GALLERIES_CONFIG.carnavalescos;

  const { items, comAvatar } = useMemo(() => {
    const fromCatalog = catalogo?.[config.catalogTipo];
    const list =
      Array.isArray(fromCatalog) && fromCatalog.length > 0
        ? fromCatalog
        : catalogoFallback[config.catalogTipo] || [];

    const mapped = list.map((card) => ({
      card,
      hasAvatar: hasCustomAvatarPictogram(card.nome)
    }));

    return {
      items: mapped,
      comAvatar: mapped.filter((entry) => entry.hasAvatar).length
    };
  }, [catalogo, config.catalogTipo]);

  const total = items.length;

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
              Exibindo todas as {total} cartas de {config.pluralLabel} ({comAvatar}/{total} com
              avatar pictograma personalizado)
            </p>
          </div>
        </div>
        <div className="gallery-progress-badge">
          {comAvatar} / {total} avatares prontos
        </div>
      </header>

      <div className="gallery-cards-grid">
        {items.map(({ card, hasAvatar }, idx) => (
          <div key={card.uid || idx} className="gallery-card-tile">
            <div className="gallery-card-zoom">
              <CardItem card={card} isEquipped={false} />
            </div>
            <div className="gallery-card-meta">
              <span className="gallery-card-index">#{idx + 1}</span>
              <span className="gallery-card-fullname">{card.nome}</span>
              <span
                className={`gallery-avatar-status ${
                  hasAvatar ? 'status-ready' : 'status-pending'
                }`}
              >
                {hasAvatar ? '✅ Avatar' : '⏳ Genérico'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
