import React, { useMemo } from 'react';
import DeckSlot from './DeckSlot';
import { calculateDeckStats } from '../utils/synergy';

export default function DeckBoard({
  slotsConfig,
  deck,
  onDropCard,
  onUnequipSlot,
  onSlotClick,
  onClearDeck,
  onOpenApuracao,
  onAutoFillDeck,
  draggedCard
}) {
  // Calculate dynamic stats and synergy bonuses
  const stats = useMemo(() => {
    return calculateDeckStats(deck, slotsConfig);
  }, [deck, slotsConfig]);

  return (
    <section className="deck-board">
      {/* Deck Header */}
      <div className="deck-header">
        <div className="deck-title-area">
          <div className="deck-badge">
            <span className="deck-badge-icon">🎪</span>
            <span className="deck-badge-text">ESCALAÇÃO OFICIAL</span>
          </div>
          <h2 className="deck-heading">Deck do Carnaval (9 Espaços)</h2>
          <p className="deck-sub">
            De Escola a Mestre-Sala e Porta-Bandeira — cartas no deck ativam bônus de escola e harmonia de estilo.
          </p>
        </div>

        {/* Action buttons */}
        <div className="deck-actions">
          {!stats.isComplete && onAutoFillDeck && (
            <button
              type="button"
              className="btn-action btn-autofill-deck"
              onClick={onAutoFillDeck}
              title="Preencher rapidamente os espaços vazios com cartas do inventário"
            >
              ⚡ Completar Deck
            </button>
          )}
          <button
            type="button"
            className="btn-action btn-open-apuracao"
            onClick={onOpenApuracao}
            title="Abrir a janela de Apuração dos 10 Quesitos com base no Geral das cartas do deck"
          >
            🏆 Executar Apuração (10 Quesitos)
          </button>
          {stats.filledCount > 0 && (
            <button
              type="button"
              className="btn-action btn-clear-deck"
              onClick={onClearDeck}
              title="Remover todas as cartas do deck e devolver ao inventário"
            >
              🧹 Limpar Deck
            </button>
          )}
        </div>
      </div>

      {/* Summary Scoreboard Bar */}
      <div className="deck-scoreboard">
        <div className="score-item">
          <span className="score-label">Espaços Preenchidos</span>
          <div className="score-value-row">
            <span className="score-main-value">
              {stats.filledCount} / {stats.totalSlots}
            </span>
            <div className="mini-progress-bar">
              <div
                className="mini-progress-fill"
                style={{ width: `${(stats.filledCount / stats.totalSlots) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="score-item highlight-score">
          <span className="score-label">Média Geral dos Profissionais</span>
          <div className="score-value-row">
            {stats.averageFinalGeral ? (
              <span className="score-main-value rating-gold">
                ⭐ {stats.averageFinalGeral} <small className="score-unit">pts ({stats.geralCount}/6)</small>
                {stats.averageBonusGain > 0 && (
                  <span className="avg-bonus-tag" title="Ganho médio decorrente dos bônus ativos">
                    (+{stats.averageBonusGain} bônus)
                  </span>
                )}
              </span>
            ) : (
              <span className="score-main-value score-dim">
                — <small className="score-unit">(0 profissionais)</small>
              </span>
            )}
          </div>
        </div>

        <div className="score-item">
          <span className="score-label">Sinergias Ativas no Deck</span>
          <div className="score-value-row">
            {stats.totalSynergyPoints > 0 ? (
              <span className="synergy-active-badge">
                🔥 <strong>+{stats.totalSynergyPoints} pts</strong> extras no total
              </span>
            ) : (
              <span className="score-dim">
                Nenhum bônus ativo ainda
              </span>
            )}
          </div>
        </div>

        <div className="score-item">
          <span className="score-label">Status do Desfile</span>
          <div className="score-value-row">
            {stats.isComplete ? (
              <span className="status-pill-badge complete">
                🎉 Desfile Pronto para a Sapucaí!
              </span>
            ) : (
              <span className="status-pill-badge in-progress">
                ⏳ Em Montagem ({stats.totalSlots - stats.filledCount} restantes)
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 9 Dedicated Deck Slots Grid */}
      <div className="deck-slots-grid">
        {slotsConfig.map((slot) => {
          const equippedCard = deck[slot.tipo] || null;
          const bonusInfo = equippedCard ? stats.cardBonusesMap[equippedCard.uid] : null;

          return (
            <DeckSlot
              key={slot.tipo}
              slotConfig={slot}
              equippedCard={equippedCard}
              bonusInfo={bonusInfo}
              onDropCard={onDropCard}
              onUnequip={onUnequipSlot}
              onSlotClick={onSlotClick}
              draggedCard={draggedCard}
            />
          );
        })}
      </div>
    </section>
  );
}
