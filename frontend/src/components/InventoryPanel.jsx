import React, { useState, useMemo } from 'react';
import CardItem from './CardItem';
import { calculateCardBonuses } from '../utils/synergy';

export default function InventoryPanel({
  inventory,
  deck,
  slotsConfig,
  onEquipCard,
  onUnequipCard,
  selectedCategory,
  onSelectCategory,
  onNovoSorteio,
  loading
}) {
  const [searchTerm, setSearchTerm] = useState('');

  // Map equipped UIDs for fast lookup
  const equippedUidMap = useMemo(() => {
    const map = new Set();
    Object.values(deck).forEach((card) => {
      if (card && card.uid) {
        map.add(card.uid);
      }
    });
    return map;
  }, [deck]);

  // Filter cards by category and search term
  const filteredCards = useMemo(() => {
    return inventory.filter((card) => {
      if (selectedCategory !== 'todas' && card.tipo !== selectedCategory) {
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
  }, [inventory, selectedCategory, searchTerm]);

  // Count available and equipped
  const totalEquipped = equippedUidMap.size;
  const totalCards = inventory.length;

  return (
    <aside className="inventory-panel">
      {/* Panel Header */}
      <div className="panel-header">
        <div className="panel-title-area">
          <div className="panel-badge">
            <span className="badge-icon">🎒</span>
            <span className="badge-title">INVENTÁRIO</span>
          </div>
          <h2 className="panel-heading">Cartas Disponíveis</h2>
          <p className="panel-sub">
            3 cartas sorteadas de cada um dos 9 tipos ({totalCards} cartas no total)
          </p>
        </div>

        <button
          type="button"
          className="btn-action btn-sorteio"
          onClick={onNovoSorteio}
          disabled={loading}
          title="Sortear 3 novas cartas aleatórias para cada um dos 9 tipos"
        >
          {loading ? '⏳ Sorteando...' : '🎲 Novo Sorteio'}
        </button>
      </div>

      {/* Stats Counter */}
      <div className="inventory-stats-bar">
        <div className="inv-stat-item">
          <span className="inv-stat-num">{totalCards}</span>
          <span className="inv-stat-label">Total de Cartas</span>
        </div>
        <div className="inv-stat-item highlight">
          <span className="inv-stat-num">{totalEquipped} / 9</span>
          <span className="inv-stat-label">No Deck</span>
        </div>
        <div className="inv-stat-item">
          <span className="inv-stat-num">{totalCards - totalEquipped}</span>
          <span className="inv-stat-label">Em Reserva</span>
        </div>
      </div>

      {/* Search Input */}
      <div className="inventory-search">
        <span className="search-icon">🔍</span>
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

      {/* Category Filter Tabs */}
      <div className="category-scroll-container">
        <div className="category-tabs">
          <button
            type="button"
            className={`cat-tab ${selectedCategory === 'todas' ? 'cat-tab-active' : ''}`}
            onClick={() => onSelectCategory('todas')}
          >
            ✨ Todas ({totalCards})
          </button>

          {slotsConfig.map((slot) => {
            const countForType = inventory.filter((c) => c.tipo === slot.tipo).length;
            const isSlotEquipped = deck[slot.tipo] !== null;

            return (
              <button
                key={slot.tipo}
                type="button"
                className={`cat-tab ${selectedCategory === slot.tipo ? 'cat-tab-active' : ''}`}
                onClick={() => onSelectCategory(slot.tipo)}
              >
                <span>{slot.icone}</span>
                <span>{slot.tipoLabel}</span>
                <span className={`tab-count ${isSlotEquipped ? 'has-equipped' : ''}`}>
                  {countForType}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards List */}
      <div className="cards-scroll-area">
        {filteredCards.length === 0 ? (
          <div className="empty-inventory-state">
            <span className="empty-icon">📭</span>
            <p className="empty-title">Nenhuma carta encontrada</p>
            <p className="empty-desc">
              Tente mudar o filtro de categoria ou a busca por texto.
            </p>
          </div>
        ) : (
          <div className="cards-grid-list">
            {filteredCards.map((card) => {
              const isEquipped = equippedUidMap.has(card.uid);
              const bonusInfo = isEquipped ? calculateCardBonuses(card, deck) : null;
              const potentialBonus = !isEquipped
                ? calculateCardBonuses(card, { ...deck, [card.tipo]: card })
                : null;

              return (
                <CardItem
                  key={card.uid}
                  card={card}
                  bonusInfo={bonusInfo}
                  potentialBonus={potentialBonus}
                  isEquipped={isEquipped}
                  onEquip={onEquipCard}
                  onUnequip={onUnequipCard}
                  showEquipAction={true}
                />
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}
