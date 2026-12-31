import React, { useEffect, useMemo, useRef } from 'react';
import CardItem from './CardItem';
import { GALLERIES_LIST } from './ProfessionalsGalleryPage';
import { hasCustomAvatarPictogram } from './ProfessionalAvatarPictogram';
import { hasSchoolCrest } from './SchoolLogoCSS';
import catalogoFallback from '../data/catalogoFallback.json';

/**
 * Janela modal com rolagem exibindo todas as galerias de cartas separadas por categoria,
 * com barra de atalho no topo para pular diretamente para qualquer tipo de carta.
 */
export default function CardGalleriesModal({ isOpen, onClose, catalogo }) {
  const sectionRefs = useRef({});

  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const sections = useMemo(() => {
    return GALLERIES_LIST.map((config) => {
      const isCrestGallery = config.visualKind === 'crest';
      const fromCatalog = catalogo?.[config.catalogTipo];
      const list =
        Array.isArray(fromCatalog) && fromCatalog.length > 0
          ? fromCatalog
          : catalogoFallback[config.catalogTipo] || [];

      const items = list.map((card) => ({
        card,
        hasVisual: isCrestGallery
          ? hasSchoolCrest(card.tipo === 'escola' ? card.nome : card.escola || card.nome)
          : hasCustomAvatarPictogram(card.nome)
      }));

      const comVisual = items.filter((entry) => entry.hasVisual).length;

      return {
        config,
        isCrestGallery,
        items,
        comVisual,
        total: items.length
      };
    });
  }, [catalogo]);

  if (!isOpen) return null;

  const totalGeralCartas = sections.reduce((acc, sec) => acc + sec.total, 0);

  const handleJumpToSection = (key) => {
    const el = sectionRefs.current[key];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="galleries-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="galleries-modal-title"
      onClick={onClose}
    >
      <div className="galleries-modal-card" onClick={(e) => e.stopPropagation()}>
        <header className="galleries-modal-header">
          <div>
            <h2 id="galleries-modal-title" className="galleries-modal-title">
              🗂️ Galerias de Cartas ({totalGeralCartas} cartas)
            </h2>
            <p className="galleries-modal-subtitle">
              Role para explorar todas as categorias ou clique em um tipo abaixo para ir direto à seção.
            </p>
          </div>
          <button
            type="button"
            className="btn-guide-close"
            onClick={onClose}
            aria-label="Fechar galerias de cartas"
          >
            ✕
          </button>
        </header>

        <nav className="galleries-modal-nav" aria-label="Atalhos das categorias de cartas">
          {sections.map(({ config, total }) => (
            <button
              key={config.key}
              type="button"
              className={`btn-action galleries-nav-pill ${config.buttonClass}`}
              onClick={() => handleJumpToSection(config.key)}
            >
              {config.buttonLabel.replace('Galeria ', '')} ({total})
            </button>
          ))}
        </nav>

        <div className="galleries-modal-body">
          {sections.map(({ config, isCrestGallery, items, comVisual, total }) => {
            const visualNounPlural = isCrestGallery ? 'escudos' : 'avatares';
            const readyLabel = isCrestGallery ? '✅ Escudo' : '✅ Avatar';

            return (
              <section
                key={config.key}
                ref={(node) => {
                  sectionRefs.current[config.key] = node;
                }}
                className="galleries-modal-section"
                data-gallery-section={config.key}
              >
                <div className="galleries-section-header">
                  <h3 className="galleries-section-title">{config.title.replace('Provisória — ', '')}</h3>
                  <span className="gallery-progress-badge">
                    {comVisual} / {total} {visualNounPlural} prontos
                  </span>
                </div>

                <div className="galleries-modal-grid">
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
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
