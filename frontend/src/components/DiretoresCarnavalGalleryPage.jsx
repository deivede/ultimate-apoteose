import React from 'react';
import CardItem from './CardItem';
import { hasCustomAvatarPictogram } from './ProfessionalAvatarPictogram';
import catalogoFallback from '../data/catalogoFallback.json';

/**
 * Página provisória para inspecionar lado a lado todas as cartas de Diretores de Carnaval
 * e acompanhar os avatares pictogramas flat-design.
 */
export default function DiretoresCarnavalGalleryPage({ catalogo, onBack }) {
  const diretores =
    catalogo?.diretor_carnaval && catalogo.diretor_carnaval.length > 0
      ? catalogo.diretor_carnaval
      : catalogoFallback.diretor_carnaval || [];

  const total = diretores.length;
  const comAvatar = diretores.filter((c) => hasCustomAvatarPictogram(c.nome)).length;

  return (
    <div className="carnavalescos-gallery-page">
      <header className="gallery-header">
        <div className="gallery-header-left">
          <button type="button" className="btn-gallery-back" onClick={onBack}>
            ← Voltar ao Jogo
          </button>
          <div>
            <h1 className="gallery-title">📋 Galeria Provisória — Diretores de Carnaval</h1>
            <p className="gallery-subtitle">
              Exibindo todas as {total} cartas de diretores de carnaval ({comAvatar}/{total} com
              avatar pictograma personalizado)
            </p>
          </div>
        </div>
        <div className="gallery-progress-badge">
          {comAvatar} / {total} avatares prontos
        </div>
      </header>

      <div className="gallery-cards-grid">
        {diretores.map((card, idx) => {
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
