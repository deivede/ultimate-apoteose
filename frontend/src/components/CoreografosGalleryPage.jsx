import React from 'react';
import CardItem from './CardItem';
import { hasCustomAvatarPictogram } from './ProfessionalAvatarPictogram';
import catalogoFallback from '../data/catalogoFallback.json';

/**
 * Página provisória para inspecionar lado a lado todas as cartas de Coreógrafos
 * e acompanhar os avatares pictogramas flat-design.
 */
export default function CoreografosGalleryPage({ catalogo, onBack }) {
  const coreografos =
    catalogo?.coreografo && catalogo.coreografo.length > 0
      ? catalogo.coreografo
      : catalogoFallback.coreografo || [];

  const total = coreografos.length;
  const comAvatar = coreografos.filter((c) => hasCustomAvatarPictogram(c.nome)).length;

  return (
    <div className="carnavalescos-gallery-page">
      <header className="gallery-header">
        <div className="gallery-header-left">
          <button type="button" className="btn-gallery-back" onClick={onBack}>
            ← Voltar ao Jogo
          </button>
          <div>
            <h1 className="gallery-title">🎭 Galeria Provisória — Coreógrafos</h1>
            <p className="gallery-subtitle">
              Exibindo todas as {total} cartas de coreógrafos ({comAvatar}/{total} com avatar
              pictograma personalizado)
            </p>
          </div>
        </div>
        <div className="gallery-progress-badge">
          {comAvatar} / {total} avatares prontos
        </div>
      </header>

      <div className="gallery-cards-grid">
        {coreografos.map((card, idx) => {
          const hasAvatar = hasCustomAvatarPictogram(card.nome);
          return (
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
          );
        })}
      </div>
    </div>
  );
}
