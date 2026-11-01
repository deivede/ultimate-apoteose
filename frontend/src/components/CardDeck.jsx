import React, { useState } from 'react';

export default function CardDeck({
  cards,
  equippedCardIds,
  selectedCardId,
  onSelectCard,
  onDragStartCard,
  onTouchStartCard,
  onTouchMoveCard,
  onTouchEndCard
}) {
  const [filterRole, setFilterRole] = useState('all');

  const filterButtons = [
    { id: 'all', label: 'Todas as Cartas' },
    { id: 'carnavalesco', label: 'Carnavalescos' },
    { id: 'interprete', label: 'Intérpretes' },
    { id: 'diretor_harmonia', label: 'Harmonia' },
    { id: 'coreografo', label: 'Coreógrafos' },
    { id: 'mestre_bateria', label: 'Bateria' },
    { id: 'casal_ms_pb', label: 'Casal MS/PB' }
  ];

  const filteredCards = cards.filter((card) => {
    if (filterRole === 'all') return true;
    return card.role === filterRole;
  });

  return (
    <div className="card-deck-section">
      <div className="deck-header">
        <div className="deck-title-group">
          <span className="deck-icon">🃏</span>
          <span className="deck-title">Banco de Cartas & Elenco Disponível</span>
          <span className="deck-count">({filteredCards.length} disponíveis)</span>
        </div>

        {/* Filtros de Posição */}
        <div className="deck-filters">
          {filterButtons.map((btn) => (
            <button
              key={btn.id}
              type="button"
              className={`filter-btn ${filterRole === btn.id ? 'active' : ''}`}
              onClick={() => setFilterRole(btn.id)}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Carrossel / Lista Horizontal de Cartas Arrastáveis */}
      <div className="deck-cards-scroll">
        {filteredCards.map((card) => {
          const isEquipped = equippedCardIds.includes(card.id);
          const isSelected = selectedCardId === card.id;

          return (
            <div
              key={card.id}
              className={`deck-card-item ${isEquipped ? 'is-equipped' : ''} ${
                isSelected ? 'is-selected' : ''
              }`}
              draggable={!isEquipped}
              onDragStart={(e) => onDragStartCard(e, card)}
              onTouchStart={(e) => onTouchStartCard(e, card)}
              onTouchMove={(e) => onTouchMoveCard(e)}
              onTouchEnd={(e) => onTouchEndCard(e, card)}
              onClick={() => onSelectCard(card)}
            >
              {/* Topo do Mini-Card */}
              <div className="deck-card-top">
                <span className="deck-card-role-chip">{formatRoleShort(card.role)}</span>
                <span className="deck-card-score">{card.notaGeral.toFixed(1)}</span>
              </div>

              {/* Centro do Mini-Card */}
              <div className="deck-card-center">
                <div className="deck-card-avatar">{getCardEmoji(card.role)}</div>
                <strong className="deck-card-name">{card.name}</strong>
                <span className="deck-card-title">{card.title}</span>
              </div>

              {/* Rodapé do Mini-Card */}
              <div className="deck-card-footer">
                <span className="deck-card-cost">R$ {(card.cost / 1000).toFixed(0)}k</span>
                {isEquipped ? (
                  <span className="equipped-badge">Escalado</span>
                ) : (
                  <span className="drag-action-hint">Arraste ➔</span>
                )}
              </div>

              {/* Indicador de Risco / Raridade */}
              <div className={`rarity-stripe rarity-${card.rarity.toLowerCase()}`} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function formatRoleShort(role) {
  const map = {
    carnavalesco: 'Carnavalesco',
    interprete: 'Intérprete',
    diretor_harmonia: 'Harmonia',
    coreografo: 'Coreógrafo',
    mestre_bateria: 'Bateria',
    casal_ms_pb: 'Casal MS/PB'
  };
  return map[role] || role;
}

function getCardEmoji(role) {
  const map = {
    carnavalesco: '🎨',
    interprete: '🎤',
    diretor_harmonia: '⏱️',
    coreografo: '✨',
    mestre_bateria: '🥁',
    casal_ms_pb: '🚩'
  };
  return map[role] || '🎭';
}
