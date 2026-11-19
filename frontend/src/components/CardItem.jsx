import React, { useState } from 'react';
import SchoolLogoCSS from './SchoolLogoCSS';

/**
 * Componente de Carta em Proporção de Baralho (5:7) com Animação 3D de Flip.
 * - Frente: Botão Flip no canto superior direito + Logo CSS da Escola (ou avatar de profissional) + Nome embaixo.
 * - Verso: Botão Flip no canto superior direito + Escolas e Estilos da carta.
 */
export default function CardItem({
  card,
  isEquipped = false,
  onEquip,
  onUnequip
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  if (!card) return null;

  const isProfissional = card.geral !== null && card.geral !== undefined;

  // Lista de escolas associadas à carta
  const escolasList = Array.isArray(card.escolas)
    ? card.escolas
    : card.escola
    ? [card.escola]
    : [];

  // Lista de estilos da carta
  const estilosList = [card.estilo, card.estilo2, card.estilo3].filter(Boolean);

  const handleDragStart = (e) => {
    e.dataTransfer.setData('application/json', JSON.stringify(card));
    e.dataTransfer.setData('text/plain', card.tipo);
    e.dataTransfer.effectAllowed = 'copyMove';
  };

  const handleCardClick = () => {
    if (isEquipped && onUnequip) {
      onUnequip(card);
    } else if (!isEquipped && onEquip) {
      onEquip(card);
    }
  };

  const handleFlipClick = (e) => {
    e.stopPropagation();
    setIsFlipped((prev) => !prev);
  };

  return (
    <div
      className={`playing-card-scene ${isEquipped ? 'playing-card-equipped' : ''} ${
        isFlipped ? 'is-flipped' : ''
      }`}
      draggable
      onDragStart={handleDragStart}
      onClick={handleCardClick}
      title={
        isEquipped
          ? `${card.nome} (Clique na carta para remover do deck)`
          : `Arraste "${card.nome}" para o espaço de ${card.tipoLabel}`
      }
    >
      <div className={`playing-card-inner ${isFlipped ? 'flipped' : ''}`}>
        {/* ==================== FRENTE DA CARTA ==================== */}
        <div className="playing-card playing-card-face playing-card-front">
          {/* Botão Flip no Canto Superior Direito */}
          <button
            type="button"
            className="btn-card-flip"
            onClick={handleFlipClick}
            onMouseDown={(e) => e.stopPropagation()}
            title="Virar carta para ver escolas e estilos"
            aria-label="Virar carta"
          >
            ↻
          </button>

          {/* Área Superior/Central: Logo em CSS Puro para Escolas ou Medalhão para Profissionais */}
          <div className="playing-card-logo-wrap">
            {isProfissional ? (
              <svg
                className="generic-logo-svg prof-avatar-svg"
                viewBox="0 0 80 80"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <radialGradient id={`profGrad_${card.uid}`} cx="50%" cy="35%" r="60%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="65%" stopColor="#d1d5db" />
                    <stop offset="100%" stopColor="#9ca3af" />
                  </radialGradient>
                </defs>
                <circle
                  cx="40"
                  cy="40"
                  r="35"
                  fill={`url(#profGrad_${card.uid})`}
                  stroke="#6b7280"
                  strokeWidth="2"
                />
                <circle cx="40" cy="31" r="9.5" fill="#0f172a" />
                <path d="M23 56 C23 45, 57 45, 57 56 Z" fill="#0f172a" />
              </svg>
            ) : (
              <SchoolLogoCSS
                schoolName={card.tipo === 'escola' ? card.nome : card.escola || card.nome}
              />
            )}
          </div>

          {/* Área Inferior: Apenas o Nome em Destaque */}
          <div className="playing-card-name-wrap">
            <span className="playing-card-name">{card.nome}</span>
          </div>
        </div>

        {/* ==================== VERSO DA CARTA ==================== */}
        <div className="playing-card playing-card-face playing-card-back">
          {/* Botão Flip no Canto Superior Direito para voltar à frente */}
          <button
            type="button"
            className="btn-card-flip btn-card-flip-back"
            onClick={handleFlipClick}
            onMouseDown={(e) => e.stopPropagation()}
            title="Voltar para a frente da carta"
            aria-label="Voltar para a frente"
          >
            ↺
          </button>

          <div className="card-back-content">
            {/* Seção de Estilos */}
            {estilosList.length > 0 && (
              <div className="card-back-section">
                <span className="card-back-heading">Estilos</span>
                <div className="card-back-pills">
                  {estilosList.map((est, i) => (
                    <span key={i} className="card-back-style-pill">
                      {est}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Seção de Escolas */}
            {escolasList.length > 0 && (
              <div className="card-back-section card-back-schools-section">
                <span className="card-back-heading">
                  {isProfissional ? 'Escolas' : 'Escola'}
                </span>
                <ul className="card-back-schools-list">
                  {escolasList.map((esc, i) => (
                    <li key={i} className="card-back-school-item">
                      {esc}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
