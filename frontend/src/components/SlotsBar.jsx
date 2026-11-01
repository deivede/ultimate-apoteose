import React from 'react';

export default function SlotsBar({
  slotsConfig,
  equippedSlots,
  selectedSlotId,
  dragOverSlotId,
  onSelectSlot,
  onDropOnSlot,
  onDragOverSlot,
  onDragLeaveSlot,
  onUnequipSlot
}) {
  return (
    <div className="slots-bar-container">
      <div className="slots-bar-header">
        <div className="section-badge">FORMAÇÃO OFICIAL DA ESCOLA (6 VAGAS)</div>
        <span className="slots-helper-text">
          Arraste o profissional com o mouse ou o dedo até o local vago correspondente
        </span>
      </div>

      <div className="slots-grid">
        {slotsConfig.map((slot, index) => {
          const equippedCard = equippedSlots[slot.id];
          const isSelected = selectedSlotId === slot.id;
          const isDragOver = dragOverSlotId === slot.id;

          return (
            <div
              key={slot.id}
              data-slot-id={slot.id}
              className={`slot-card ${equippedCard ? 'filled' : 'vacant'} ${
                isSelected ? 'active-selection' : ''
              } ${isDragOver ? 'drag-target-hover' : ''}`}
              style={{
                '--slot-accent': slot.accentColor,
                '--slot-badge': slot.badgeColor
              }}
              onClick={() => onSelectSlot(slot.id, equippedCard)}
              onDragOver={(e) => onDragOverSlot(e, slot.id)}
              onDragLeave={() => onDragLeaveSlot(slot.id)}
              onDrop={(e) => onDropOnSlot(e, slot.id)}
            >
              {/* Ordem numérica e categoria */}
              <div className="slot-card-header">
                <span className="slot-order">#{index + 1}</span>
                <span className="slot-category-chip">{slot.name}</span>
                {equippedCard && (
                  <button
                    type="button"
                    className="btn-remove-slot"
                    title="Remover carta deste slot"
                    onClick={(e) => {
                      e.stopPropagation();
                      onUnequipSlot(slot.id);
                    }}
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Corpo do Slot */}
              {equippedCard ? (
                <div className="slot-card-content">
                  <div className="equipped-avatar-wrap">
                    <span className="equipped-avatar-icon">
                      {getRoleIcon(slot.id)}
                    </span>
                    <span className="equipped-score-tag">
                      {equippedCard.notaGeral.toFixed(1)}
                    </span>
                  </div>
                  
                  <div className="equipped-card-info">
                    <strong className="equipped-card-name" title={equippedCard.name}>
                      {equippedCard.name}
                    </strong>
                    <span className="equipped-card-title">{equippedCard.title}</span>
                  </div>

                  <div className="equipped-quesitos-preview">
                    {slot.quesitos.slice(0, 2).map((q) => (
                      <span key={q} className="mini-quesito-chip">
                        {q}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="slot-empty-content">
                  <div className="slot-target-icon">{getRoleIcon(slot.id)}</div>
                  <strong className="empty-slot-label">Local Vago</strong>
                  <span className="empty-slot-instruction">
                    Solte aqui o {slot.name}
                  </span>
                </div>
              )}

              {/* Indicador de Seleção / Efeito de Borda */}
              <div className="slot-selection-indicator" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getRoleIcon(roleId) {
  switch (roleId) {
    case 'carnavalesco':
      return '🎨';
    case 'interprete':
      return '🎤';
    case 'diretor_harmonia':
      return '⏱️';
    case 'coreografo':
      return '✨';
    case 'mestre_bateria':
      return '🥁';
    case 'casal_ms_pb':
      return '🚩';
    default:
      return '🎭';
  }
}
