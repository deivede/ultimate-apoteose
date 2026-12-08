import React, { useState } from 'react';
import CardItem from './CardItem';
import { isEspecialCard } from '../utils/synergy';
import SlotRoleIcon from './SlotRoleIcon';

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
      {/* Topo Minimalista do Espaço (sem numeração #1, #2...) */}
      <div className="slot-header">
        <span className="slot-name">{tipoLabel.toUpperCase()}</span>
      </div>

      {/* Área Central do Espaço: Moldura da Carta + Geral à Esquerda + Características à Direita */}
      <div className="slot-stage">
        {equippedCard ? (
          <div className="slot-filled-layout">
            {/* Lado Esquerdo: Mostrador do Geral com Moldura de Arco Côncavo Embaixo */}
            <div className="slot-side-left">
              {displayGeral !== null && (
                <div
                  className="slot-geral-shield"
                  title={
                    bonusInfo && bonusInfo.bonusTotal !== 0
                      ? `Base: ${bonusInfo.baseGeral} | Ajuste: ${
                          bonusInfo.bonusTotal > 0 ? `+${bonusInfo.bonusTotal}` : bonusInfo.bonusTotal
                        }`
                      : `Geral: ${displayGeral}`
                  }
                >
                  <svg
                    className="slot-geral-shield-svg"
                    viewBox="0 0 64 72"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={`geralShieldGrad_${tipo}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#fffbeb" />
                        <stop offset="55%" stopColor="#fde68a" />
                        <stop offset="100%" stopColor="#f59e0b" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M10 3 H54 L61 11 V65 Q32 50 3 65 V11 Z"
                      fill={`url(#geralShieldGrad_${tipo})`}
                      stroke="#b45309"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12.5 7 H51.5 L57 13 V59.5 Q32 46.5 7 59.5 V13 Z"
                      fill="none"
                      stroke="#ffffff"
                      strokeOpacity="0.65"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className={`slot-geral-number ${
                      bonusInfo && bonusInfo.bonusTotal < 0 ? 'slot-geral-penalty' : ''
                    }`}
                  >
                    {displayGeral}
                  </span>
                </div>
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
          /* Estado Vazio: Formato da Carta de Baralho com Ícone da Função em Contorno Dourado */
          <div className="slot-empty-layout">
            <div className="slot-card-frame empty-card-outline">
              <SlotRoleIcon tipo={tipo} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
