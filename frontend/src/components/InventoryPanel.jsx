import React, { useState, useMemo } from 'react';
import CardItem from './CardItem';
import { isEspecialCard } from '../utils/synergy';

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

  // Mapa de cartas atualmente posicionadas no deck e eventual carta Especial já equipada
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

  // Filtra cartas disponíveis na bandeja esquerda (remove as que já estão encaixadas no deck)
  const filteredCards = useMemo(() => {
    return inventory.filter((card) => {
      if (equippedUidMap.has(card.uid)) {
        return false;
      }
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
  }, [inventory, equippedUidMap, selectedCategory, searchTerm]);

  const totalCards = inventory.length;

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
            <p className="empty-title">Nenhuma carta disponível nesta visão</p>
          </div>
        ) : (
          <div className="playing-cards-grid">
            {filteredCards.map((card) => {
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
