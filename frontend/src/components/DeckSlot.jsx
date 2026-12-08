import React, { useState } from 'react';
import CardItem from './CardItem';
import { isEspecialCard } from '../utils/synergy';
import SlotRoleIcon from './SlotRoleIcon';

export default function DeckSlot({
  slotConfig,
  equippedCard,
  bonusInfo = null,
  onDropCard,
  onUnequip,
  onSlotClick,
  draggedCard,
  equippedEspecialUid = null
}) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [justSnapped, setJustSnapped] = useState(false);

  const { tipo, tipoLabel } = slotConfig;
  const isEspecialBlocked =
    draggedCard &&
    isEspecialCard(draggedCard) &&
    Boolean(equippedEspecialUid) &&
    equippedEspecialUid !== draggedCard.uid;
  const isCompatible = draggedCard
    ? draggedCard.tipo === tipo && !isEspecialBlocked
    : true;

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copyMove';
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
      // ignore
    }

    if (!droppedData && draggedCard) {
      droppedData = draggedCard;
    }

    if (!droppedData || droppedData.tipo !== tipo) {
      return;
    }

    setJustSnapped(true);
    setTimeout(() => setJustSnapped(false), 350);
    onDropCard(droppedData, tipo);
  };

  const hasGeral =
    equippedCard && equippedCard.geral !== null && equippedCard.geral !== undefined;
  const displayGeral = hasGeral
    ? bonusInfo && bonusInfo.finalGeral !== null
      ? bonusInfo.finalGeral
      : equippedCard.geral
    : null;

  return (
    <div
      className={`deck-slot ${equippedCard ? 'slot-filled' : 'slot-empty'} ${
        isDragOver ? (isCompatible ? 'slot-drag-accept' : 'slot-drag-reject') : ''
      } ${justSnapped ? 'slot-snapped' : ''}`}
      data-slot-tipo={tipo}
      title={tipoLabel}
      aria-label={tipoLabel}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !equippedCard && onSlotClick && onSlotClick(tipo)}
    >
      {/* Área Central do Espaço: Apenas a Carta (Geral exibido no círculo superior esquerdo) */}
      <div className="slot-stage">
        {equippedCard ? (
          <div className="slot-filled-layout">
            {/* Centro: A Carta Encaixada no Formato de Baralho */}
            <div className="slot-card-frame filled-frame">
              <CardItem
                card={equippedCard}
                isEquipped={true}
                displayGeral={displayGeral}
                bonusTotal={bonusInfo?.bonusTotal || 0}
                onUnequip={() => onUnequip && onUnequip(tipo)}
              />
            </div>
          </div>
        ) : (
          /* Estado Vazio: Formato da Carta de Baralho com Ícone Dourado e Cargo Dentro */
          <div className="slot-empty-layout">
            <div className="slot-card-frame empty-card-outline">
              <SlotRoleIcon tipo={tipo} />
              <span className="slot-name empty-slot-label">{tipoLabel.toUpperCase()}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
