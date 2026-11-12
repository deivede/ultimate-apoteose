import React, { useState } from 'react';

/**
 * Visual color schemes and gradients for each card category (Light Theme)
 */
const TIPO_THEMES = {
  escola: {
    border: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.25)',
    badgeBg: '#fef3c7',
    badgeColor: '#92400e',
    gradient: 'linear-gradient(135deg, #ffffff 65%, #fffbeb 100%)'
  },
  carnavalesco: {
    border: '#ec4899',
    glow: 'rgba(236, 72, 153, 0.25)',
    badgeBg: '#fce7f3',
    badgeColor: '#9d174d',
    gradient: 'linear-gradient(135deg, #ffffff 65%, #fdf2f8 100%)'
  },
  enredo: {
    border: '#8b5cf6',
    glow: 'rgba(139, 92, 246, 0.25)',
    badgeBg: '#ede9fe',
    badgeColor: '#5b21b6',
    gradient: 'linear-gradient(135deg, #ffffff 65%, #f5f3ff 100%)'
  },
  samba: {
    border: '#0284c7',
    glow: 'rgba(2, 132, 199, 0.25)',
    badgeBg: '#e0f2fe',
    badgeColor: '#0369a1',
    gradient: 'linear-gradient(135deg, #ffffff 65%, #f0f9ff 100%)'
  },
  interprete: {
    border: '#10b981',
    glow: 'rgba(16, 185, 129, 0.25)',
    badgeBg: '#dcfce7',
    badgeColor: '#166534',
    gradient: 'linear-gradient(135deg, #ffffff 65%, #f0fdf4 100%)'
  },
  coreografo: {
    border: '#6366f1',
    glow: 'rgba(99, 102, 241, 0.25)',
    badgeBg: '#e0e7ff',
    badgeColor: '#3730a3',
    gradient: 'linear-gradient(135deg, #ffffff 65%, #eef2ff 100%)'
  },
  mestre_bateria: {
    border: '#ef4444',
    glow: 'rgba(239, 68, 68, 0.25)',
    badgeBg: '#fee2e2',
    badgeColor: '#991b1b',
    gradient: 'linear-gradient(135deg, #ffffff 65%, #fef2f2 100%)'
  },
  diretor_carnaval: {
    border: '#3b82f6',
    glow: 'rgba(59, 130, 246, 0.25)',
    badgeBg: '#dbeafe',
    badgeColor: '#1e40af',
    gradient: 'linear-gradient(135deg, #ffffff 65%, #eff6ff 100%)'
  },
  casal_mspb: {
    border: '#eab308',
    glow: 'rgba(234, 179, 8, 0.25)',
    badgeBg: '#fef9c3',
    badgeColor: '#854d0e',
    gradient: 'linear-gradient(135deg, #ffffff 65%, #fefce8 100%)'
  }
};

export default function CardItem({
  card,
  bonusInfo = null,
  potentialBonus = null,
  isEquipped = false,
  onEquip,
  onUnequip,
  compact = false,
  showEquipAction = true
}) {
  const [showBonusDetails, setShowBonusDetails] = useState(false);

  if (!card) return null;

  const theme = TIPO_THEMES[card.tipo] || {
    border: '#d97706',
    glow: 'rgba(217, 119, 6, 0.2)',
    badgeBg: '#fef3c7',
    badgeColor: '#92400e',
    gradient: 'linear-gradient(135deg, #ffffff 65%, #fffbeb 100%)'
  };

  const handleDragStart = (e) => {
    e.dataTransfer.setData('application/json', JSON.stringify(card));
    e.dataTransfer.setData('text/plain', card.tipo);
    e.dataTransfer.effectAllowed = 'copyMove';
  };

  const handleClick = (e) => {
    if (e.target.closest('button')) return; // let specific buttons handle clicks
    if (isEquipped && onUnequip) {
      onUnequip(card);
    } else if (onEquip) {
      onEquip(card);
    }
  };

  const hasGeral = card.geral !== null && card.geral !== undefined;
  const hasBonus = bonusInfo && bonusInfo.bonusTotal > 0;
  const hasPotentialBonus = !isEquipped && potentialBonus && potentialBonus.bonusTotal > 0;

  return (
    <div
      className={`carnaval-card ${compact ? 'card-compact' : ''} ${
        isEquipped ? 'card-equipped' : ''
      } ${hasBonus ? 'card-buffed' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onClick={handleClick}
      style={{
        '--card-theme-border': theme.border,
        '--card-theme-glow': theme.glow,
        '--card-theme-badge-bg': theme.badgeBg,
        '--card-theme-badge-color': theme.badgeColor,
        background: theme.gradient
      }}
      title={`Clique ou arraste para posicionar no espaço de ${card.tipoLabel}`}
    >
      {/* Top Banner: Type & Status */}
      <div className="card-topbar">
        <span className="card-type-pill">
          <span className="type-icon">{card.icone}</span>
          <span className="type-label">{card.tipoLabel}</span>
        </span>

        <div className="card-top-right">
          {isEquipped && (
            <span className="card-status-badge equipped">
              ✓ No Deck
            </span>
          )}

          {hasPotentialBonus && (
            <span className="card-status-badge potential" title="Bônus estimado se colocado no deck atual">
              ⚡ +{potentialBonus.bonusTotal} no deck
            </span>
          )}
        </div>
      </div>

      {/* Main Row: Rating Shield + Name */}
      <div className="card-main-info">
        {hasGeral ? (
          <div
            className={`rating-shield ${hasBonus ? 'shield-buffed' : ''}`}
            title={
              hasBonus
                ? `Geral Base: ${bonusInfo.baseGeral} + Bônus: ${bonusInfo.bonusTotal} = ${bonusInfo.finalGeral}`
                : `Geral do Profissional: ${card.geral}`
            }
          >
            {hasBonus && (
              <span className="shield-bonus-badge">
                +{bonusInfo.bonusTotal}
              </span>
            )}
            <span className="rating-number">
              {hasBonus ? bonusInfo.finalGeral : card.geral}
            </span>
            <span className="rating-label">
              {hasBonus ? (
                <span className="base-calc-sub">({bonusInfo.baseGeral}+{bonusInfo.bonusTotal})</span>
              ) : (
                'GERAL'
              )}
            </span>
          </div>
        ) : (
          <div className="rating-shield non-prof" title={card.tipoLabel}>
            <span className="rating-icon">{card.icone}</span>
            <span className="rating-label">OFICIAL</span>
          </div>
        )}

        <div className="card-text-block">
          <h4 className="card-title" title={card.nome}>
            {card.nome}
          </h4>

          {/* Secondary Details: Estilo / Tags */}
          <div className="card-tags-row">
            {card.escola && (
              <span className="card-chip school-chip" title={`Escola de origem: ${card.escola}`}>
                🏛️ {card.escola}
              </span>
            )}
            {card.estilo && (
              <span className="card-chip chip-estilo">
                {card.estilo}
              </span>
            )}
            {card.estilo2 && (
              <span className="card-chip">
                {card.estilo2}
              </span>
            )}
            {card.estilo3 && (
              <span className="card-chip chip-estilo3">
                {card.estilo3}
              </span>
            )}
            {card.escolas && card.escolas.length > 0 && (
              <span className="card-chip school-chip" title={card.escolas.join(', ')}>
                🏫 {card.escolas.length === 1 ? card.escolas[0] : `${card.escolas.length} escolas`}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Active Bonus Visual Box (When Card has extra points) */}
      {hasBonus && (
        <div className="bonus-visual-box">
          <div
            className="bonus-summary-bar"
            onClick={(e) => {
              e.stopPropagation();
              setShowBonusDetails(!showBonusDetails);
            }}
            title="Clique para alternar o detalhamento dos pontos extras"
          >
            <span className="bonus-main-tag">
              ⭐ <strong>+{bonusInfo.bonusTotal} pts de Bônus</strong>
            </span>

            <div className="bonus-pills-cluster">
              {bonusInfo.bonusEscolas > 0 && (
                <span className="mini-bonus-pill school" title="Bônus por escola compartilhada no deck">
                  🏫 +{bonusInfo.bonusEscolas} Escola
                </span>
              )}
              {bonusInfo.bonusHarmoniaEscola > 0 && (
                <span className="mini-bonus-pill escola-harmonia" title="Harmonia de estilo e estética com a Escola">
                  🏛️ +{bonusInfo.bonusHarmoniaEscola} Escola
                </span>
              )}
              {bonusInfo.bonusCongruenciasEnredo > 0 && (
                <span className="mini-bonus-pill enredo" title="Pontos por congruências com a carta Enredo do deck">
                  📜 +{bonusInfo.bonusCongruenciasEnredo} Enredo
                </span>
              )}
              {card.tipo === 'interprete' && bonusInfo.bonusEstilo > 0 && (
                <span className="mini-bonus-pill style" title="Harmonia de estilo com o Samba-Enredo">
                  🎵 +{bonusInfo.bonusEstilo} Samba
                </span>
              )}
              <span className="toggle-indicator">
                {showBonusDetails ? '▲ ocultar' : '▼ detalhes'}
              </span>
            </div>
          </div>

          {/* Expandable Breakdown List */}
          {showBonusDetails && (
            <div className="bonus-breakdown-tray">
              <div className="tray-header">
                <span>Detalhamento dos Pontos Extras:</span>
              </div>
              <ul className="tray-list">
                {bonusInfo.breakdown.map((item, idx) => {
                  let icon = '⭐';
                  if (item.type === 'escola') icon = '🏫';
                  else if (item.type === 'congruencia_enredo') icon = '📜';
                  else if (item.type === 'estilo_escola') icon = '🏛️';
                  else if (item.type === 'estilo_samba') icon = '🎵';

                  return (
                    <li key={idx} className="tray-item">
                      <span className="item-icon">{icon}</span>
                      <span className="item-text">
                        <strong>+{item.points} pt:</strong> {item.description}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Action Footer */}
      {showEquipAction && (
        <div className="card-footer-actions">
          {isEquipped ? (
            <button
              type="button"
              className="btn-card-action btn-unequip"
              onClick={(e) => {
                e.stopPropagation();
                onUnequip && onUnequip(card);
              }}
            >
              ✕ Remover do Deck
            </button>
          ) : (
            <button
              type="button"
              className="btn-card-action btn-equip"
              onClick={(e) => {
                e.stopPropagation();
                onEquip && onEquip(card);
              }}
            >
              ➕ Equipar no Espaço
            </button>
          )}
        </div>
      )}
    </div>
  );
}
