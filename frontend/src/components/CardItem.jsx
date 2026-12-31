import React, { useState } from 'react';
import SchoolLogoCSS from './SchoolLogoCSS';
import ProfessionalAvatarPictogram, {
  hasCustomAvatarPictogram
} from './ProfessionalAvatarPictogram';
import { getCardStyleEntries, STYLE_AXES } from '../utils/synergy';

const STYLE_SEGMENTS = [-2, -1, 0, 1, 2];

/**
 * Barra de energia de 5 segmentos (-2, -1, 0, +1, +2) para o verso das cartas.
 * - 0 (Equilibrado): apenas o segmento central aceso
 * - +1: centro + direita acesos (+2: centro + 2 da direita)
 * - -1: centro + esquerda acesos (-2: centro + 2 da esquerda)
 */
function StyleEnergyBar({ axis, value, label }) {
  const poles = STYLE_AXES[axis] || ['', ''];
  const clamped = Math.max(-2, Math.min(2, Math.round(value)));

  return (
    <div
      className="style-energy-row"
      data-axis={axis}
      data-value={clamped}
      title={label}
      aria-label={label}
    >
      <div className="style-energy-poles">
        <span className={`style-energy-pole pole-left ${clamped < 0 ? 'pole-active' : ''}`}>
          {poles[0]}
        </span>
        <span className={`style-energy-pole pole-right ${clamped > 0 ? 'pole-active' : ''}`}>
          {poles[1]}
        </span>
      </div>
      <div className="style-energy-bar" role="img" aria-label={label}>
        {STYLE_SEGMENTS.map((seg) => {
          const isLit =
            clamped === 0
              ? seg === 0
              : clamped > 0
              ? seg >= 0 && seg <= clamped
              : seg <= 0 && seg >= clamped;
          return (
            <span
              key={seg}
              className={`style-energy-seg ${isLit ? 'seg-lit' : 'seg-off'}${
                seg === 0 ? ' seg-center' : ''
              }`}
              data-seg={seg}
              data-lit={isLit ? 'true' : 'false'}
            />
          );
        })}
      </div>
    </div>
  );
}

const ROLE_ICONS = {
  escola: '🏛️',
  carnavalesco: '🎨',
  enredo: '📜',
  samba: '🎵',
  interprete: '🎤',
  coreografo: '🎭',
  mestre_bateria: '🥁',
  diretor_carnaval: '📋',
  casal_mspb: '🚩'
};

/**
 * Ícone SVG de Pavilhão de Carnaval (bandeira com raios saindo do centro)
 * exibido no badge da carta de Mestre-Sala e Porta-Bandeira.
 */
function PavilhaoRoleIcon() {
  return (
    <svg
      className="pavilhao-role-icon-svg"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="pavilhaoFlagClip">
          <path d="M 5.6 5.2 Q 13 3.9 20.6 5.4 L 20.6 15.6 Q 13 14.1 5.6 15.4 Z" />
        </clipPath>
      </defs>
      {/* Mastro dourado com ponteira */}
      <line x1="4.4" y1="3.4" x2="4.4" y2="21.2" stroke="#92400e" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="4.4" cy="3" r="1.25" fill="#eab308" stroke="#92400e" strokeWidth="0.6" />
      {/* Base branca do pavilhão + raios convergindo no centro */}
      <g clipPath="url(#pavilhaoFlagClip)">
        <rect x="5" y="3.5" width="16" height="13" fill="#ffffff" />
        {/* 8 raios alternados saindo do centro (13.1, 10) */}
        <polygon points="13.1,10 5,3.5 10.2,3.5" fill="#1d4ed8" />
        <polygon points="13.1,10 16,3.5 21.2,3.5" fill="#1d4ed8" />
        <polygon points="13.1,10 21.2,7.4 21.2,12.6" fill="#dc2626" />
        <polygon points="13.1,10 21.2,16.5 16,16.5" fill="#1d4ed8" />
        <polygon points="13.1,10 10.2,16.5 5,16.5" fill="#1d4ed8" />
        <polygon points="13.1,10 5,12.6 5,7.4" fill="#dc2626" />
        {/* Brasão central dourado do pavilhão */}
        <circle cx="13.1" cy="10" r="2.2" fill="#facc15" stroke="#92400e" strokeWidth="0.7" />
      </g>
      {/* Contorno externo da bandeira */}
      <path
        d="M 5.6 5.2 Q 13 3.9 20.6 5.4 L 20.6 15.6 Q 13 14.1 5.6 15.4 Z"
        fill="none"
        stroke="#78350f"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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
  const hasPictogram = hasCustomAvatarPictogram(card?.nome);
  const variant = getPersonAvatarVariant(card);
  const gradId = `profGrad_${card.uid}`;

  return (
    <div className="prof-avatar-composite">
      {hasPictogram ? (
        <ProfessionalAvatarPictogram card={card} />
      ) : (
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
      )}
      <span
        className="prof-role-badge"
        title={card.tipoLabel || card.tipo}
        aria-label={card.tipoLabel || card.tipo}
      >
        {card.tipo === 'casal_mspb' ? (
          <PavilhaoRoleIcon />
        ) : (
          card.icone || ROLE_ICONS[card.tipo] || '🎭'
        )}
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
  isMobile = false,
  displayGeral = null,
  bonusTotal = 0,
  onEquip,
  onUnequip,
  onDisabledClick
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  if (!card) return null;

  const isProfissional = card.geral !== null && card.geral !== undefined;
  const shownGeral = isEquipped && displayGeral !== null ? displayGeral : card.geral;
  const geralDeltaClass = isEquipped
    ? bonusTotal > 0
      ? 'geral-boosted'
      : bonusTotal < 0
      ? 'geral-penalized'
      : ''
    : '';
  const tier = getCardTier(card);
  const escolasList = Array.isArray(card.escolas)
    ? card.escolas
    : card.escola
    ? [card.escola]
    : [];
  const styleEntries = getCardStyleEntries(card);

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
    if (isEquipped && onUnequip) {
      onUnequip(card);
      return;
    }
    if (!isEquipped && isMobile && onEquip) {
      onEquip(card);
    }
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
      draggable={!isDisabled && !isMobile}
      aria-disabled={isDisabled}
      onDragStart={handleDragStart}
      onClick={handleCardClick}
      title={
        isDisabled
          ? `${card.nome} (Inativa: apenas 1 carta Especial permitida no deck)`
          : isEquipped
          ? onUnequip
            ? `${card.nome} (Clique na carta para remover do deck)`
            : card.nome
          : isMobile
          ? `Toque para colocar "${card.nome}" no espaço de ${card.tipoLabel}`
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
          {isProfissional && (
            <span
              className={`card-front-geral-circle ${geralDeltaClass}`}
              title={
                isEquipped && bonusTotal !== 0
                  ? `Geral: ${shownGeral} (Base: ${card.geral} | Ajuste: ${
                      bonusTotal > 0 ? `+${bonusTotal}` : bonusTotal
                    })`
                  : `Geral: ${shownGeral}`
              }
              aria-label={`Geral ${shownGeral}`}
            >
              {shownGeral}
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
            ) : card.tipo === 'enredo' || card.tipo === 'samba' ? (
              <div className="school-logo-composite">
                <SchoolLogoCSS schoolName={card.escola || card.nome} />
                <span
                  className="prof-role-badge"
                  title={card.tipoLabel || card.tipo}
                  aria-label={card.tipoLabel || card.tipo}
                >
                  {card.tipo === 'enredo' ? '📖' : '🎵'}
                </span>
              </div>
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

          {card.usosRestantes !== undefined && card.usosRestantes !== null && (
            <div
              className={`card-back-uses-bar ${
                card.usosRestantes <= 1 ? 'uses-last' : ''
              }`}
            >
              Usos: {card.usosRestantes}/{card.usosMaximos || 2}
            </div>
          )}

          <div className="card-back-content">
            {styleEntries.length > 0 && (
              <div className="card-back-section">
                <span className="card-back-heading">Estilos</span>
                <div className="style-energy-list">
                  {styleEntries.map((entry, i) =>
                    typeof entry.value === 'number' && Number.isFinite(entry.value) && entry.axis ? (
                      <StyleEnergyBar
                        key={entry.field || i}
                        axis={entry.axis}
                        value={entry.value}
                        label={entry.label}
                      />
                    ) : (
                      <span key={entry.field || i} className="card-back-style-pill">
                        {entry.label}
                      </span>
                    )
                  )}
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
