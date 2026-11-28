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
  draggedCard,
  cascadingSynergyActive = true
}) {
  // Calcula os bônus de sinergia de cada carta posicionada no deck
  const stats = useMemo(() => {
    return calculateDeckStats(deck, slotsConfig, cascadingSynergyActive);
  }, [deck, slotsConfig, cascadingSynergyActive]);

  return (
    <section className="deck-board">
      {/* Barra Superior Limpa (Máscara de Carnaval à esquerda + Botões à direita, sem mostradores numéricos) */}
      <div className="deck-top-bar">
        <div className="deck-mascot-wrap">
          <svg
            className="carnival-mask-svg"
            viewBox="0 0 140 85"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Adorno superior dourado da máscara */}
            <path
              d="M35 35 Q48 8 62 28 Q70 5 78 28 Q92 8 105 35"
              fill="none"
              stroke="#b48a3e"
              strokeWidth="1.5"
            />
            {/* Corpo da Máscara Veneziana */}
            <path
              d="M18 32 C32 22, 55 26, 70 38 C85 26, 108 22, 122 32 C125 54, 104 68, 86 64 C78 62, 73 54, 70 54 C67 54, 62 62, 54 64 C36 68, 15 54, 18 32 Z"
              fill="#111827"
              stroke="#d4af37"
              strokeWidth="2"
            />
            {/* Detalhe prateado superior na máscara */}
            <path
              d="M22 33 C34 26, 54 29, 70 40 C86 29, 106 26, 118 33 C112 40, 92 38, 70 44 C48 38, 28 40, 22 33 Z"
              fill="#e5e7eb"
              opacity="0.85"
            />
            {/* Olho Esquerdo */}
            <ellipse
              cx="45"
              cy="47"
              rx="12"
              ry="7"
              transform="rotate(8 45 47)"
              fill="#f5df9d"
              stroke="#d4af37"
              strokeWidth="1.5"
            />
            {/* Olho Direito */}
            <ellipse
              cx="95"
              cy="47"
              rx="12"
              ry="7"
              transform="rotate(-8 95 47)"
              fill="#f5df9d"
              stroke="#d4af37"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        <div className="deck-actions">
          {!cascadingSynergyActive && (
            <span
              className="synergy-locked-pill"
              title="Você retirou uma carta do deck nesta rodada. Todas as sinergias de escola agora valem apenas +1 até o próximo sorteio."
            >
              🔒 Sinergias em +1 (carta retirada)
            </span>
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

      {/* Grade 3x3 dos 9 Espaços do Deck */}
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
