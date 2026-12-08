import React, { useState } from 'react';
import SchoolLogoCSS from './SchoolLogoCSS';

const ROLE_ICONS = {
  escola: '🏛️',
  carnavalesco: '🎨',
  enredo: '📜',
  samba: '🎵',
  interprete: '🎤',
  coreografo: '🎭',
  mestre_bateria: '🥁',
  diretor_carnaval: '📋',
  casal_mspb: '💃🕺'
};

const FEMALE_FIRST_NAMES = new Set([
  'annik', 'beth', 'priscilla', 'kelly', 'karina', 'claudia', 'cláudia',
  'jessica', 'jéssica', 'selminha', 'taciana', 'rafaela', 'giovanna',
  'squel', 'cintya', 'marcella', 'cristiane', 'lucinha', 'dandara', 'brisa',
  'rosa', 'maria', 'marcia', 'márcia', 'ana', 'juliana', 'camila', 'amanda',
  'beatriz', 'carolina', 'fernanda', 'gabriela', 'helena', 'isabela', 'larissa',
  'leticia', 'letícia', 'mariana', 'natalia', 'natália', 'patricia', 'patrícia',
  'paula', 'renata', 'roberta', 'sandra', 'simone', 'tatiana', 'vanessa', 'viviane'
]);

function isFemaleFirstName(namePart) {
  const firstWord = (namePart || '').trim().split(/\s+/)[0]?.toLowerCase() || '';
  return FEMALE_FIRST_NAMES.has(firstWord);
}

/**
 * Identifica se o profissional é mulher, casal/dupla mista ou homem
 * para exibir a silhueta correspondente no medalhão da carta.
 */
function getPersonAvatarVariant(card) {
  if (!card) return 'male';
  if (card.tipo === 'casal_mspb') return 'couple';
  const parts = (card.nome || '').split(/\s+e\s+|\s*&\s*|\s*\/\s*/i).filter(Boolean);
  if (parts.length <= 1) {
    return isFemaleFirstName(parts[0]) ? 'female' : 'male';
  }
  return parts.some(isFemaleFirstName) ? 'couple' : 'male';
}

function ProfessionalAvatar({ card }) {
  const variant = getPersonAvatarVariant(card);
  const gradId = `profGrad_${card.uid}`;

  return (
    <div className="prof-avatar-composite">
      <svg
        className="generic-logo-svg prof-avatar-svg"
        viewBox="0 0 80 80"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={gradId} cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#d1d5db" />
            <stop offset="100%" stopColor="#9ca3af" />
          </radialGradient>
        </defs>
        <circle cx="40" cy="40" r="35" fill={`url(#${gradId})`} stroke="#6b7280" strokeWidth="2" />
        {variant === 'female' ? (
          <>
            <path
              d="M27 32 C26 20, 32 16, 40 16 C48 16, 54 20, 53 32 L56 46 C53 47, 50 45, 49 41 L31 41 C30 45, 27 47, 24 46 Z"
              fill="#0f172a"
            />
            <circle cx="40" cy="29" r="8.2" fill="#0f172a" />
            <path d="M24 58 C25 46, 33 43, 40 43 C47 43, 55 46, 56 58 Z" fill="#0f172a" />
          </>
        ) : variant === 'couple' ? (
          <>
            <circle cx="29" cy="30" r="6.8" fill="#0f172a" />
            <path d="M16 56 C16 45, 42 45, 42 56 Z" fill="#0f172a" />
            <path
              d="M42 32 C41 22, 46 19, 52 19 C58 19, 62 23, 61 32 L63 44 C61 45, 59 43, 58 40 L45 40 C44 43, 42 45, 40 44 Z"
              fill="#0f172a"
            />
            <circle cx="52" cy="30" r="6.4" fill="#0f172a" />
            <path d="M40 56 C41 45, 63 45, 64 56 Z" fill="#0f172a" />
          </>
        ) : (
          <>
            <circle cx="40" cy="31" r="9.5" fill="#0f172a" />
            <path d="M23 56 C23 45, 57 45, 57 56 Z" fill="#0f172a" />
          </>
        )}
      </svg>
      <span
        className="prof-role-badge"
        title={card.tipoLabel || card.tipo}
        aria-label={card.tipoLabel || card.tipo}
      >
        {card.icone || ROLE_ICONS[card.tipo] || '🎭'}
      </span>
    </div>
  );
}

/**
 * Determina o tier visual da carta (ouro, prata, bronze ou especial).
 */
function getCardTier(card) {
  if (!card) return 'ouro';
  const r = card.raridade ? String(card.raridade).trim().toLowerCase() : '';
  if (r === 'especial' || r === 'ouro' || r === 'prata' || r === 'bronze') {
    return r;
  }
  if (card.geral !== null && card.geral !== undefined) {
    if (card.geral >= 80) return 'ouro';
    if (card.geral >= 77) return 'prata';
    return 'bronze';
  }
  return 'ouro';
}

/**
 * Componente de Carta em Proporção de Baralho (5:7) com Animação 3D de Flip.
 */
export default function CardItem({
  card,
  isEquipped = false,
  isDisabled = false,
  onUnequip,
  onDisabledClick
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  if (!card) return null;

  const isProfissional = card.geral !== null && card.geral !== undefined;
  const tier = getCardTier(card);
  const escolasList = Array.isArray(card.escolas)
    ? card.escolas
    : card.escola
    ? [card.escola]
    : [];
  const estilosList = [card.estilo, card.estilo2, card.estilo3].filter(Boolean);

  const handleDragStart = (e) => {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('application/json', JSON.stringify(card));
    e.dataTransfer.setData('text/plain', card.tipo);
    e.dataTransfer.effectAllowed = 'copyMove';
  };

  const handleCardClick = () => {
    if (isDisabled) {
      if (onDisabledClick) onDisabledClick(card);
      return;
    }
    if (isEquipped && onUnequip) onUnequip(card);
  };

  const handleFlipClick = (e) => {
    e.stopPropagation();
    setIsFlipped((prev) => !prev);
  };

  return (
    <div
      className={`playing-card-scene card-tier-${tier} ${
        isEquipped ? 'playing-card-equipped' : ''
      } ${isDisabled ? 'playing-card-disabled' : ''} ${isFlipped ? 'is-flipped' : ''}`}
      draggable={!isDisabled}
      aria-disabled={isDisabled}
      onDragStart={handleDragStart}
      onClick={handleCardClick}
      title={
        isDisabled
          ? `${card.nome} (Inativa: apenas 1 carta Especial permitida no deck)`
          : isEquipped
          ? `${card.nome} (Clique na carta para remover do deck)`
          : `Arraste "${card.nome}" para o espaço de ${card.tipoLabel}`
      }
    >
      <div className={`playing-card-inner ${isFlipped ? 'flipped' : ''}`}>
        {/* FRENTE DA CARTA */}
        <div className="playing-card playing-card-face playing-card-front">
          {isDisabled && (
            <span className="especial-locked-badge" title="Apenas 1 carta Especial por deck">
              🔒 Inativa
            </span>
          )}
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

          <div className="playing-card-logo-wrap">
            {isProfissional ? (
              <ProfessionalAvatar card={card} />
            ) : (
              <SchoolLogoCSS
                schoolName={card.tipo === 'escola' ? card.nome : card.escola || card.nome}
              />
            )}
          </div>

          <div className="playing-card-name-wrap">
            <span className="playing-card-name">{card.nome}</span>
          </div>
        </div>

        {/* VERSO DA CARTA */}
        <div className="playing-card playing-card-face playing-card-back">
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

          {isProfissional && (
            <div className="card-back-geral-bar" title={`Geral base: ${card.geral}`}>
              <span className="card-back-geral-label">GERAL</span>
              <span className="card-back-geral-value">{card.geral}</span>
            </div>
          )}

          <div className="card-back-content">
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
