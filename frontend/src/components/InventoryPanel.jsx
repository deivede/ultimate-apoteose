import React, { useState, useMemo } from 'react';
import CardItem from './CardItem';
import { isEspecialCard, calculateDeckStats, getCardTraitPills } from '../utils/synergy';

export default function InventoryPanel({
  inventory,
  deck,
  slotsConfig,
  onEquipCard,
  onUnequipCard,
  onBlockedEquip,
  selectedCategory,
  onSelectCategory
}) {
  const [searchTerm, setSearchTerm] = useState('');

  // Mapa de cartas atualmente posicionadas no deck, eventual carta Especial e sinergias ativas
  const { equippedUidMap, equippedEspecialUid } = useMemo(() => {
    const map = new Set();
    let especialUid = null;
    Object.values(deck).forEach((card) => {
      if (card && card.uid) {
        map.add(card.uid);
        if (isEspecialCard(card)) {
          especialUid = card.uid;
        }
      }
    });
    return { equippedUidMap: map, equippedEspecialUid: especialUid };
  }, [deck]);

  const deckStats = useMemo(() => {
    return calculateDeckStats(deck, slotsConfig);
  }, [deck, slotsConfig]);

  // Filtra cartas do depósito por categoria/busca (mantendo cartas equipadas como cartas fantasma no seu lugar)
  const filteredCards = useMemo(() => {
    return inventory.filter((card) => {
      if (selectedCategory === 'no_deck') {
        if (!equippedUidMap.has(card.uid)) {
          return false;
        }
      } else if (selectedCategory !== 'todas' && card.tipo !== selectedCategory) {
        return false;
      }
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchName = card.nome?.toLowerCase().includes(query);
        const matchTipo = card.tipoLabel?.toLowerCase().includes(query);
        const matchEstilo = card.estilo?.toLowerCase().includes(query);
        return matchName || matchTipo || matchEstilo;
      }
      return true;
    });
  }, [inventory, equippedUidMap, selectedCategory, searchTerm]);

  const totalCards = inventory.length;
  const equippedCount = equippedUidMap.size;

  return (
    <aside className="inventory-panel">
      {/* Topo Branco: Busca e Abas de Categoria (sem mostradores numéricos extras) */}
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
            <button
              type="button"
              className="btn-clear-search"
              onClick={() => setSearchTerm('')}
            >
              ✕
            </button>
          )}
        </div>

        {/* Abas de Filtro por Tipo */}
        <div className="category-scroll-container">
          <div className="category-tabs">
            <button
              type="button"
              className={`cat-tab ${selectedCategory === 'todas' ? 'cat-tab-active' : ''}`}
              onClick={() => onSelectCategory('todas')}
            >
              <span>✨ Todas ( {totalCards})</span>
            </button>

            <button
              type="button"
              className={`cat-tab cat-tab-no-deck ${
                selectedCategory === 'no_deck' ? 'cat-tab-active' : ''
              }`}
              onClick={() => onSelectCategory('no_deck')}
            >
              <span>🃏 No Deck</span>
              <span className="tab-count">{equippedCount}</span>
            </button>

            {slotsConfig.map((slot) => {
              const countForType = inventory.filter((c) => c.tipo === slot.tipo).length;

              return (
                <button
                  key={slot.tipo}
                  type="button"
                  className={`cat-tab ${selectedCategory === slot.tipo ? 'cat-tab-active' : ''}`}
                  onClick={() => onSelectCategory(slot.tipo)}
                >
                  <span>{slot.tipoLabel}</span>
                  <span className="tab-count">{countForType}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grade de Cartas em Proporção de Baralho */}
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
              const isEquippedHere = equippedUidMap.has(card.uid);

              if (isEquippedHere) {
                const bonusInfo = deckStats.cardBonusesMap[card.uid] || null;
                const traitPills = getCardTraitPills(card, bonusInfo);
                const hasGeral = Boolean(bonusInfo?.hasGeral);
                const bonusTotal = bonusInfo?.bonusTotal || 0;

                return (
                  <div
                    key={card.uid}
                    className="ghost-card"
                    role="button"
                    tabIndex={0}
                    onClick={() => onUnequipCard && onUnequipCard(card)}
                    onKeyDown={(e) => {
                      if ((e.key === 'Enter' || e.key === ' ') && onUnequipCard) {
                        e.preventDefault();
                        onUnequipCard(card);
                      }
                    }}
                    title={`"${card.nome}" está no deck (Clique para devolver ao depósito)`}
                  >
                    <div className="ghost-card-header">
                      <span className="ghost-card-badge">NO DECK</span>
                      {hasGeral && (
                        <span
                          className={`ghost-card-geral-pill ${
                            bonusTotal > 0
                              ? 'ghost-pill-bonus'
                              : bonusTotal < 0
                              ? 'ghost-pill-penalty'
                              : ''
                          }`}
                        >
                          {bonusInfo.finalGeral}
                          {bonusTotal !== 0 && (
                            <small>
                              {' '}
                              ({bonusTotal > 0 ? `+${bonusTotal}` : bonusTotal})
                            </small>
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
                              <span
                                className={
                                  pill.bonus > 0 ? 'ghost-pill-bonus' : 'ghost-pill-penalty'
                                }
                              >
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
