import React, { useMemo } from 'react';
import DeckSlot from './DeckSlot';
import SambodromoMapSVG from './SambodromoMapSVG';
import { calculateDeckStats, isEspecialCard } from '../utils/synergy';

export default function DeckBoard({
  slotsConfig,
  deck,
  stats: externalStats = null,
  onDropCard,
  onUnequipSlot,
  onSlotClick,
  onClearDeck,
  onOpenApuracao,
  onAutoFillDeck,
  onNovoSorteio,
  onOpenGalleries,
  onBackToDeposito,
  onOpenTrocas,
  onOpenGuide,
  onBackToLogin,
  loading = false,
  draggedCard
}) {
  const localStats = useMemo(
    () => (externalStats ? null : calculateDeckStats(deck, slotsConfig)),
    [externalStats, deck, slotsConfig]
  );
  const stats = externalStats || localStats;

  const equippedEspecialUid = useMemo(() => {
    const found = Object.values(deck).find(isEspecialCard);
    return found ? found.uid : null;
  }, [deck]);

  return (
    <section className="deck-board">
      <div className="deck-top-bar">
        <div className="deck-actions">
          {onOpenGalleries && (
            <button
              type="button"
              className="btn-action btn-open-galleries"
              onClick={onOpenGalleries}
              title="Abrir janela com as galerias de todos os tipos de cartas"
            >
              🗂️ Galerias
            </button>
          )}
          {onOpenGuide && (
            <button
              type="button"
              className="btn-action btn-guide-jogo"
              onClick={onOpenGuide}
              title="Entenda como funcionam as cartas, sinergias, apuração e premiações"
            >
              📘 Como Jogar
            </button>
          )}
          {onBackToDeposito && (
            <button
              type="button"
              className="btn-action btn-back-deposito"
              onClick={onBackToDeposito}
              title="Voltar ao seu Depósito de Cartas e Conquistas"
            >
              📦 Meu Depósito
            </button>
          )}
          {onOpenTrocas && (
            <button
              type="button"
              className="btn-action btn-open-trocas"
              onClick={onOpenTrocas}
              title="Abrir aba de Trocas de Cartas (DME)"
            >
              🔄 Trocas (DME)
            </button>
          )}
          {onBackToLogin && (
            <button
              type="button"
              className="btn-action btn-back-deposito"
              onClick={onBackToLogin}
              title="Voltar à tela inicial de login"
            >
              🔑 Tela Inicial
            </button>
          )}
          {onNovoSorteio && (
            <button
              type="button"
              className="btn-action btn-novo-sorteio"
              onClick={onNovoSorteio}
              disabled={loading}
              title="Sortear novas cartas (5 de cada tipo)"
            >
              {loading ? '⏳ Sorteando...' : '🎲 Novo Sorteio'}
            </button>
          )}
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
            title="Abrir a janela de Apuração dos 10 Quesitos"
          >
            🏆 Executar Apuração (10 Quesitos)
          </button>
          {stats.filledCount > 0 && (
            <button
              type="button"
              className="btn-action btn-clear-deck"
              onClick={onClearDeck}
              title="Remover todas as cartas do deck"
            >
              🧹 Limpar Deck
            </button>
          )}
        </div>
      </div>

      <div className="sambodromo-map-container">
        <SambodromoMapSVG />
        <div className="deck-slots-grid sambodromo-deck-grid">
          {slotsConfig.map((slot) => {
            const equippedCard = deck[slot.tipo] || null;
            const bonusInfo = equippedCard ? stats.cardBonusesMap[equippedCard.uid] : null;

            return (
              <div key={slot.tipo} className={`sambodromo-slot-cell slot-pos-${slot.tipo}`}>
                <DeckSlot
                  slotConfig={slot}
                  equippedCard={equippedCard}
                  bonusInfo={bonusInfo}
                  onDropCard={onDropCard}
                  onUnequip={onUnequipSlot}
                  onSlotClick={onSlotClick}
                  draggedCard={draggedCard}
                  equippedEspecialUid={equippedEspecialUid}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
