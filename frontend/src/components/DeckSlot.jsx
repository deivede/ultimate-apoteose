import React, { useState } from 'react';
import CardItem from './CardItem';

/**
 * Monta a lista de características exibidas ao lado direito da carta no deck,
 * incluindo o indicador de bônus (+1, +2) quando ativo.
 */
function getCardTraitPills(card, bonusInfo) {
  if (!card) return [];
  const pills = [];
  const styleBonuses = bonusInfo?.styleBonuses || [];
  const schoolBonuses = bonusInfo?.schoolBonuses || [];

  const capitalize = (str) =>
    str ? str.charAt(0).toUpperCase() + str.slice(1) : '';

  const rawTraits = [card.estilo, card.estilo2, card.estilo3].filter(Boolean);

  rawTraits.forEach((trait) => {
    const normTrait = trait.toLowerCase().trim();
    let pts = 0;
    styleBonuses.forEach((b) => {
      if (b.value && b.value.toLowerCase().trim() === normTrait) {
        pts += b.points !== undefined ? b.points : 1;
      } else if (
        (b.type === 'estilo_samba' || b.type === 'conflito_estilo_samba') &&
        normTrait === (card.estilo || '').toLowerCase().trim()
      ) {
        pts += b.points !== undefined ? b.points : 1;
      }
    });
    pills.push({
      label: capitalize(trait),
      bonus: pts
    });
  });

  if (schoolBonuses.length > 0) {
    const bySchool = {};
    schoolBonuses.forEach((sb) => {
      const sName = sb.school || 'Escola';
      bySchool[sName] = (bySchool[sName] || 0) + (sb.points || 1);
    });
    Object.entries(bySchool).forEach(([schoolName, pts]) => {
      pills.push({
        label: schoolName,
        bonus: pts
      });
    });
  } else if ((card.tipo === 'enredo' || card.tipo === 'samba') && card.escola) {
    pills.push({
      label: card.escola,
      bonus: 0
    });
  }

  return pills;
}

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
  const [justSnapped, setJustSnapped] = useState(false);

  const { tipo, tipoLabel, ordem } = slotConfig;
  const isCompatible = draggedCard ? draggedCard.tipo === tipo : true;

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

  const traitPills = getCardTraitPills(equippedCard, bonusInfo);

  return (
    <div
      className={`deck-slot ${equippedCard ? 'slot-filled' : 'slot-empty'} ${
        isDragOver ? (isCompatible ? 'slot-drag-accept' : 'slot-drag-reject') : ''
      } ${justSnapped ? 'slot-snapped' : ''}`}
      data-slot-tipo={tipo}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !equippedCard && onSlotClick && onSlotClick(tipo)}
    >
      {/* Topo Minimalista do Espaço */}
      <div className="slot-header">
        <span className="slot-order">#{ordem}</span>
        <span className="slot-name">{tipoLabel.toUpperCase()}</span>
      </div>

      {/* Área Central do Espaço: Moldura da Carta + Geral à Esquerda + Características à Direita */}
      <div className="slot-stage">
        {equippedCard ? (
          <div className="slot-filled-layout">
            {/* Lado Esquerdo: Mostrador do Geral da Carta */}
            <div className="slot-side-left">
              {displayGeral !== null && (
                <span
                  className={`slot-geral-number ${
                    bonusInfo && bonusInfo.bonusTotal < 0 ? 'slot-geral-penalty' : ''
                  }`}
                  title={
                    bonusInfo && bonusInfo.bonusTotal !== 0
                      ? `Base: ${bonusInfo.baseGeral} | Ajuste: ${
                          bonusInfo.bonusTotal > 0 ? `+${bonusInfo.bonusTotal}` : bonusInfo.bonusTotal
                        }`
                      : `Geral: ${displayGeral}`
                  }
                >
                  {displayGeral}
                </span>
              )}
            </div>

            {/* Centro: A Carta Encaixada no Formato de Baralho */}
            <div className="slot-card-frame filled-frame">
              <CardItem
                card={equippedCard}
                isEquipped={true}
                onUnequip={() => onUnequip && onUnequip(tipo)}
              />
            </div>

            {/* Lado Direito: Características / Estilos da Carta */}
            <div className="slot-side-right">
              {traitPills.map((pill, idx) => (
                <div key={idx} className="deck-trait-pill">
                  <span className="trait-label">{pill.label}</span>
                  {pill.bonus !== 0 && (
                    <span className={pill.bonus > 0 ? 'trait-bonus' : 'trait-penalty'}>
                      {pill.bonus > 0 ? `+${pill.bonus}` : pill.bonus}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Estado Vazio: Apenas o Formato da Carta de Baralho Vazio Esperando a Carta */
          <div className="slot-empty-layout">
            <div className="slot-card-frame empty-card-outline" />
          </div>
        )}
      </div>
    </div>
  );
}
