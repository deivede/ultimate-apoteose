import React, { useState, useMemo } from 'react';
import CardItem from './CardItem';
import {
  isEspecialCard,
  calculateDeckStats,
  getCardTraitPills,
  getCardStyleEntries
} from '../utils/synergy';

function GhostCard({ card, bonusInfo, onUnequip }) {
  const traitPills = getCardTraitPills(card, bonusInfo);
  const hasGeral = Boolean(bonusInfo?.hasGeral);
  const bonusTotal = bonusInfo?.bonusTotal || 0;
  const bonusClass =
    bonusTotal > 0 ? 'ghost-pill-bonus' : bonusTotal < 0 ? 'ghost-pill-penalty' : '';

  return (
    <div
      className="ghost-card"
      role="button"
      tabIndex={0}
      onClick={() => onUnequip?.(card)}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onUnequip) {
          e.preventDefault();
          onUnequip(card);
        }
      }}
      title={`"${card.nome}" está no deck (Clique para devolver ao depósito)`}
    >
      <div className="ghost-card-header">
        <span className="ghost-card-badge">NO DECK</span>
        {hasGeral && (
          <span className={`ghost-card-geral-pill ${bonusClass}`}>
            {bonusInfo.finalGeral}
            {bonusTotal !== 0 && (
              <small> ({bonusTotal > 0 ? `+${bonusTotal}` : bonusTotal})</small>
            )}
          </span>
        )}
      </div>

      <div className="ghost-card-name" title={card.nome}>
        {card.nome}
      </div>

      <div className="ghost-card-synergies">
        {traitPills.length > 0 ? (
          traitPills.map((pill, idx) => (
            <div key={idx} className="ghost-trait-pill">
              <span className="ghost-trait-label">{pill.label}</span>
              {pill.bonus !== 0 && (
                <span className={pill.bonus > 0 ? 'ghost-pill-bonus' : 'ghost-pill-penalty'}>
                  {pill.bonus > 0 ? `+${pill.bonus}` : pill.bonus}
                </span>
              )}
            </div>
          ))
        ) : (
          <span className="ghost-empty-note">Equipada no deck</span>
        )}
      </div>
    </div>
  );
}

export default function InventoryPanel({
  inventory,
  deck,
  deckStats: externalDeckStats = null,
  slotsConfig,
  onEquipCard,
  onUnequipCard,
  onBlockedEquip,
  selectedCategory,
  onSelectCategory
}) {
  const [searchTerm, setSearchTerm] = useState('');

  // Mapa de cartas equipadas no deck e eventual carta Especial ativa
  const { equippedUidMap, equippedEspecialUid } = useMemo(() => {
    const map = new Set();
    let especialUid = null;
    Object.values(deck).forEach((card) => {
      if (!card?.uid) return;
      map.add(card.uid);
      if (isEspecialCard(card)) especialUid = card.uid;
    });
    return { equippedUidMap: map, equippedEspecialUid: especialUid };
  }, [deck]);

  // Reaproveita deckStats vindo do App.jsx ou calcula localmente se montado isoladamente
  const localDeckStats = useMemo(
    () => (externalDeckStats ? null : calculateDeckStats(deck, slotsConfig)),
    [externalDeckStats, deck, slotsConfig]
  );
  const deckStats = externalDeckStats || localDeckStats;

  // Contagem por tipo calculada uma única vez quando o inventário muda (evita N filtros por render)
  const countsByTipo = useMemo(() => {
    const counts = {};
    for (const card of inventory) {
      counts[card.tipo] = (counts[card.tipo] || 0) + 1;
    }
    return counts;
  }, [inventory]);

  const filteredCards = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return inventory.filter((card) => {
      if (selectedCategory === 'no_deck') {
        if (!equippedUidMap.has(card.uid)) return false;
      } else if (selectedCategory !== 'todas' && card.tipo !== selectedCategory) {
        return false;
      }
      if (!query) return true;
      return (
        card.nome?.toLowerCase().includes(query) ||
        card.tipoLabel?.toLowerCase().includes(query) ||
        getCardStyleEntries(card).some((entry) => entry.label.toLowerCase().includes(query))
      );
    });
  }, [inventory, equippedUidMap, selectedCategory, searchTerm]);

  return (
    <aside className="inventory-panel">
      <div className="inventory-top-controls">
        <div className="inventory-search">
          <input
            type="text"
            className="search-input"
            placeholder="Buscar por profissional, escola ou estilo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button type="button" className="btn-clear-search" onClick={() => setSearchTerm('')}>
              ✕
            </button>
          )}
        </div>

        <div className="category-scroll-container">
          <div className="category-tabs">
            <button
              type="button"
              className={`cat-tab ${selectedCategory === 'todas' ? 'cat-tab-active' : ''}`}
              onClick={() => onSelectCategory('todas')}
            >
              <span>✨ Todas ( {inventory.length})</span>
            </button>

            <button
              type="button"
              className={`cat-tab cat-tab-no-deck ${
                selectedCategory === 'no_deck' ? 'cat-tab-active' : ''
              }`}
              onClick={() => onSelectCategory('no_deck')}
            >
              <span>🃏 No Deck</span>
              <span className="tab-count">{equippedUidMap.size}</span>
            </button>

            {slotsConfig.map((slot) => (
              <button
                key={slot.tipo}
                type="button"
                className={`cat-tab ${selectedCategory === slot.tipo ? 'cat-tab-active' : ''}`}
                onClick={() => onSelectCategory(slot.tipo)}
              >
                <span>{slot.tipoLabel}</span>
                <span className="tab-count">{countsByTipo[slot.tipo] || 0}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="cards-scroll-area">
        {filteredCards.length === 0 ? (
          <div className="empty-inventory-state">
            <p className="empty-title">
              {selectedCategory === 'no_deck'
                ? 'Nenhuma carta colocada no deck ainda'
                : 'Nenhuma carta disponível nesta visão'}
            </p>
          </div>
        ) : (
          <div className="playing-cards-grid">
            {filteredCards.map((card) => {
              if (equippedUidMap.has(card.uid)) {
                return (
                  <GhostCard
                    key={card.uid}
                    card={card}
                    bonusInfo={deckStats.cardBonusesMap[card.uid] || null}
                    onUnequip={onUnequipCard}
                  />
                );
              }

              const isInactiveEspecial =
                isEspecialCard(card) &&
                Boolean(equippedEspecialUid) &&
                equippedEspecialUid !== card.uid;

              return (
                <CardItem
                  key={card.uid}
                  card={card}
                  isEquipped={false}
                  isDisabled={isInactiveEspecial}
                  onEquip={onEquipCard}
                  onUnequip={onUnequipCard}
                  onDisabledClick={onBlockedEquip}
                />
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}
