import React, { useState } from 'react';
import CardItem from './CardItem';

export default function DeckSlot({
  slotConfig,
  equippedCard,
  bonusInfo = null,
  onDropCard,
  onUnequip,
  onSlotClick,
  draggedCard
}) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [dropError, setDropError] = useState(null);

  const { tipo, tipoLabel, icone, ordem, isProfissional, descricao } = slotConfig;

  const isCompatible = draggedCard ? draggedCard.tipo === tipo : true;

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);

    let droppedData = null;
    try {
      const json = e.dataTransfer.getData('application/json');
      if (json) {
        droppedData = JSON.parse(json);
      }
    } catch {
      // ignore parse error
    }

    if (!droppedData) {
      // fallback to plain text if json wasn't provided
      const rawTipo = e.dataTransfer.getData('text/plain');
      if (rawTipo && draggedCard) {
        droppedData = draggedCard;
      }
    }

    if (!droppedData) return;

    if (droppedData.tipo !== tipo) {
      setDropError(`Apenas cartas do tipo "${tipoLabel}" são permitidas neste espaço!`);
      setTimeout(() => setDropError(null), 3000);
      return;
    }

    setDropError(null);
    onDropCard(droppedData, tipo);
  };

  const hasBonus = bonusInfo && bonusInfo.bonusTotal > 0;

  return (
    <div
      className={`deck-slot ${equippedCard ? 'slot-filled' : 'slot-empty'} ${
        isDragOver ? (isCompatible ? 'slot-drag-accept' : 'slot-drag-reject') : ''
      } ${hasBonus ? 'slot-with-bonus' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Slot Header */}
      <div className="slot-header">
        <div className="slot-badge">
          <span className="slot-order">#{ordem}</span>
          <span className="slot-icon">{icone}</span>
          <span className="slot-name">{tipoLabel}</span>
        </div>

        <div className="slot-header-actions">
          {hasBonus && (
            <span className="slot-bonus-pill" title={`Esta carta ganhou +${bonusInfo.bonusTotal} pts de bônus no Geral!`}>
              ⭐ +{bonusInfo.bonusTotal} bônus
            </span>
          )}

          {equippedCard && (
            <button
              type="button"
              className="btn-slot-remove"
              title="Desequipar deste espaço"
              onClick={() => onUnequip(tipo)}
            >
              ✕ Desequipar
            </button>
          )}
        </div>
      </div>

      {/* Slot Body */}
      <div className="slot-content">
        {equippedCard ? (
          <div className="equipped-card-wrapper">
            <CardItem
              card={equippedCard}
              bonusInfo={bonusInfo}
              isEquipped={true}
              onUnequip={() => onUnequip(tipo)}
              showEquipAction={false}
            />
          </div>
        ) : (
          <div
            className="empty-slot-placeholder"
            onClick={() => onSlotClick && onSlotClick(tipo)}
            title={`Clique para filtrar ${tipoLabel} no inventário`}
          >
            <div className="empty-slot-icon">{icone}</div>
            <div className="empty-slot-prompt">
              <span className="empty-slot-title">Espaço {tipoLabel}</span>
              <span className="empty-slot-hint">
                Arraste ou clique numa carta de <strong>{tipoLabel}</strong> do inventário
              </span>
            </div>
            <span className="btn-select-hint">
              🔍 Escolher {tipoLabel}
            </span>
          </div>
        )}
      </div>

      {/* Error alert if dropped invalid type */}
      {dropError && (
        <div className="slot-error-banner">
          ⚠️ {dropError}
        </div>
      )}
    </div>
  );
}
