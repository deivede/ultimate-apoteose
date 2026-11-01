import React, { useState, useRef } from 'react';
import './App.css';

import { SLOTS_CONFIG, INITIAL_CARDS, INITIAL_SCHOOL } from './data/carnavalData';
import TopNavigation from './components/TopNavigation';
import CardVisualizer from './components/CardVisualizer';
import CardDetails from './components/CardDetails';
import SlotsBar from './components/SlotsBar';
import CardDeck from './components/CardDeck';
import DesfileModal from './components/DesfileModal';
import RulesModal from './components/RulesModal';
import UltimateTeamPage from './components/UltimateTeamPage';

export default function App() {
  // Modo de Visualização: 'assembly' (Montagem de Pista) ou 'ultimate' (EA FC Ultimate Team)
  const [viewMode, setViewMode] = useState('assembly');

  // Estado da Escola
  const [school] = useState(INITIAL_SCHOOL);
  const [cards] = useState(INITIAL_CARDS);

  // Slots equipados: { carnavalesco: Card | null, interprete: Card | null, ... }
  const [equippedSlots, setEquippedSlots] = useState({
    carnavalesco: null,
    interprete: null,
    diretor_harmonia: null,
    coreografo: null,
    mestre_bateria: null,
    casal_ms_pb: null
  });

  // Estado de Seleção (superior esquerdo e direito)
  const [selectedSlotId, setSelectedSlotId] = useState('carnavalesco');
  const [selectedCard, setSelectedCard] = useState(null);

  // Drag and Drop (Mouse e Touch)
  const [draggingCard, setDraggingCard] = useState(null);
  const [dragOverSlotId, setDragOverSlotId] = useState(null);

  // Touch Drag flutuante para mobile
  const [touchGhostPos, setTouchGhostPos] = useState(null);
  const touchGhostRef = useRef(null);

  // Modais
  const [isDesfileModalOpen, setIsDesfileModalOpen] = useState(false);
  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);

  // Feedback toast de notificação
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Cálculos de Orçamento e Pontuação
  const equippedList = Object.values(equippedSlots).filter(Boolean);
  const totalSalaries = equippedList.reduce((acc, card) => acc + card.cost, 0);
  const remainingBudget = school.orcamentoTotal - totalSalaries;
  const totalScore = equippedList.reduce((acc, card) => acc + card.notaGeral, 0);
  const equippedCount = equippedList.length;

  // Obter slot ativo para o visualizador
  const selectedSlotConfig = SLOTS_CONFIG.find((s) => s.id === selectedSlotId);

  // Determina qual carta exibir na parte superior:
  // Se houver uma selectedCard explícita, usa ela;
  // Senão, se o slot selecionado estiver ocupado, exibe a carta daquele slot.
  const activeDisplayCard = selectedCard || (selectedSlotId ? equippedSlots[selectedSlotId] : null);

  // Se a carta exibida atualmente está equipada
  const isSlotEquipped = activeDisplayCard
    ? Object.values(equippedSlots).some((c) => c?.id === activeDisplayCard.id)
    : false;

  // Handlers de Seleção
  const handleSelectSlot = (slotId, cardInSlot) => {
    setSelectedSlotId(slotId);
    setSelectedCard(cardInSlot || null);
  };

  const handleSelectCard = (card) => {
    setSelectedCard(card);
    setSelectedSlotId(card.role);
  };

  // Equipar Carta
  const handleEquipCard = (cardToEquip, targetSlotId = null) => {
    const slotId = targetSlotId || cardToEquip.role;

    // Checa compatibilidade da função
    if (cardToEquip.role !== slotId) {
      showToast(`⚠️ Esta carta é para a vaga de ${getRoleLabel(cardToEquip.role)}!`);
      return false;
    }

    // Checa orçamento
    const currentCardInSlot = equippedSlots[slotId];
    const costDiff = cardToEquip.cost - (currentCardInSlot ? currentCardInSlot.cost : 0);

    if (remainingBudget - costDiff < 0) {
      showToast('⚠️ Orçamento insuficiente para contratar este profissional!');
      return false;
    }

    setEquippedSlots((prev) => ({
      ...prev,
      [slotId]: cardToEquip
    }));

    setSelectedSlotId(slotId);
    setSelectedCard(cardToEquip);
    showToast(`✓ ${cardToEquip.name} escalado(a) como ${getRoleLabel(slotId)}!`);
    return true;
  };

  // Desequipar
  const handleUnequipCard = (slotId) => {
    const card = equippedSlots[slotId];
    if (!card) return;

    setEquippedSlots((prev) => ({
      ...prev,
      [slotId]: null
    }));

    if (selectedCard?.id === card.id) {
      setSelectedCard(null);
    }
    showToast(`✕ ${card.name} desescalado(a). Local vago!`);
  };

  // Resetar formação completa
  const handleResetFormation = () => {
    if (window.confirm('Deseja limpar todos os 6 postos da escola?')) {
      setEquippedSlots({
        carnavalesco: null,
        interprete: null,
        diretor_harmonia: null,
        coreografo: null,
        mestre_bateria: null,
        casal_ms_pb: null
      });
      setSelectedCard(null);
      showToast('Formação reiniciada.');
    }
  };

  // ===================== MOUSE DRAG & DROP =====================
  const handleDragStartCard = (e, card) => {
    setDraggingCard(card);
    e.dataTransfer.setData('text/plain', card.id);
    e.dataTransfer.effectAllowed = 'copyMove';
  };

  const handleDragOverSlot = (e, slotId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    if (dragOverSlotId !== slotId) {
      setDragOverSlotId(slotId);
    }
  };

  const handleDragLeaveSlot = (slotId) => {
    if (dragOverSlotId === slotId) {
      setDragOverSlotId(null);
    }
  };

  const handleDropOnSlot = (e, targetSlotId) => {
    e.preventDefault();
    setDragOverSlotId(null);

    const cardToDrop = draggingCard;
    if (!cardToDrop) return;

    handleEquipCard(cardToDrop, targetSlotId);
    setDraggingCard(null);
  };

  // ===================== TOUCH DRAG & DROP (MOBILE) =====================
  const handleTouchStartCard = (e, card) => {
    const touch = e.touches[0];
    setDraggingCard(card);
    setTouchGhostPos({ x: touch.clientX, y: touch.clientY });
  };

  const handleTouchMoveCard = (e) => {
    if (!draggingCard) return;
    const touch = e.touches[0];
    setTouchGhostPos({ x: touch.clientX, y: touch.clientY });

    // Detecção do slot sob o dedo do jogador no celular
    const elemUnderTouch = document.elementFromPoint(touch.clientX, touch.clientY);
    const slotElement = elemUnderTouch?.closest('[data-slot-id]');
    if (slotElement) {
      const slotId = slotElement.getAttribute('data-slot-id');
      setDragOverSlotId(slotId);
    } else {
      setDragOverSlotId(null);
    }
  };

  const handleTouchEndCard = (e, card) => {
    if (dragOverSlotId && draggingCard) {
      handleEquipCard(draggingCard, dragOverSlotId);
    }
    setDraggingCard(null);
    setDragOverSlotId(null);
    setTouchGhostPos(null);
  };

  return (
    <div className="game-app">
      {viewMode === 'ultimate' ? (
        <UltimateTeamPage onBackToAssembly={() => setViewMode('assembly')} />
      ) : (
        <>
          {/* 1. ABA SUPERIOR PEQUENA DE NAVEGAÇÃO GERAL */}
          <TopNavigation
            school={school}
            remainingBudget={remainingBudget}
            totalScore={totalScore}
            equippedCount={equippedCount}
            totalSlots={SLOTS_CONFIG.length}
            onOpenRules={() => setIsRulesModalOpen(true)}
            onStartDesfile={() => setIsDesfileModalOpen(true)}
            onResetFormation={handleResetFormation}
            onOpenUltimateTeam={() => setViewMode('ultimate')}
          />

      {/* ÁREA PRINCIPAL DO JOGO: TELA DE MONTAGEM */}
      <main className="assembly-arena">
        <div className="arena-split-stage">
          {/* 2. PARTE SUPERIOR ESQUERDA: ELEMENTO GRÁFICO SELECIONADO */}
          <section className="stage-panel stage-left" aria-label="Visualizador do Elemento Selecionado">
            <div className="panel-tab-title">
              <span className="dot-indicator" /> Elemento Visual em Destaque
            </div>
            <CardVisualizer
              selectedCard={activeDisplayCard}
              selectedSlotConfig={selectedSlotConfig}
              isOverview={!activeDisplayCard && !selectedSlotConfig}
            />
          </section>

          {/* 3. PARTE SUPERIOR DIREITA: ATRIBUTOS DETALHADOS DO SELECIONADO */}
          <section className="stage-panel stage-right" aria-label="Atributos e Ficha Técnica">
            <div className="panel-tab-title">
              <span className="dot-indicator green" /> Detalhes & Atributos Oficiais
            </div>
            <CardDetails
              selectedCard={activeDisplayCard}
              selectedSlotConfig={selectedSlotConfig}
              isSlotEquipped={isSlotEquipped}
              onEquipCard={handleEquipCard}
              onUnequipCard={handleUnequipCard}
            />
          </section>
        </div>

        {/* 4. ABA INFERIOR: LOCAIS VAGOS / SLOTS DE MONTAGEM + GAVETA DE CARTAS */}
        <footer className="assembly-bottom-dock">
          {/* Linha dos 6 Slots de Montagem da Escola */}
          <SlotsBar
            slotsConfig={SLOTS_CONFIG}
            equippedSlots={equippedSlots}
            selectedSlotId={selectedSlotId}
            dragOverSlotId={dragOverSlotId}
            onSelectSlot={handleSelectSlot}
            onDropOnSlot={handleDropOnSlot}
            onDragOverSlot={handleDragOverSlot}
            onDragLeaveSlot={handleDragLeaveSlot}
            onUnequipSlot={handleUnequipCard}
          />

          {/* Banco / Gaveta de Cartas para Arrastar com Mouse ou Touch */}
          <CardDeck
            cards={cards}
            equippedCardIds={equippedList.map((c) => c.id)}
            selectedCardId={selectedCard?.id}
            onSelectCard={handleSelectCard}
            onDragStartCard={handleDragStartCard}
            onTouchStartCard={handleTouchStartCard}
            onTouchMoveCard={handleTouchMoveCard}
            onTouchEndCard={handleTouchEndCard}
          />
        </footer>
      </main>

      {/* GHOST FLUTUANTE PARA O TOUCH DRAG EM DISPOSITIVOS MÓVEIS */}
      {touchGhostPos && draggingCard && (
        <div
          ref={touchGhostRef}
          className="touch-drag-ghost"
          style={{
            transform: `translate3d(${touchGhostPos.x - 45}px, ${touchGhostPos.y - 45}px, 0)`
          }}
        >
          <div className="ghost-icon">{getRoleIcon(draggingCard.role)}</div>
          <span className="ghost-name">{draggingCard.name}</span>
        </div>
      )}

      {/* TOAST FLUTUANTE DE FEEDBACK */}
      {toastMessage && <div className="game-toast">{toastMessage}</div>}

      {/* MODAL DE DESFILE & APURAÇÃO */}
      <DesfileModal
        isOpen={isDesfileModalOpen}
        onClose={() => setIsDesfileModalOpen(false)}
        school={school}
        equippedSlots={equippedSlots}
        slotsConfig={SLOTS_CONFIG}
      />

      {/* MODAL DE REGRAS E AJUDA */}
      <RulesModal
        isOpen={isRulesModalOpen}
        onClose={() => setIsRulesModalOpen(false)}
      />
        </>
      )}
    </div>
  );
}

function getRoleLabel(role) {
  const map = {
    carnavalesco: 'Carnavalesco',
    interprete: 'Intérprete',
    diretor_harmonia: 'Diretor de Harmonia',
    coreografo: 'Coreógrafo',
    mestre_bateria: 'Mestre de Bateria',
    casal_ms_pb: 'Casal de Mestre-Sala e Porta-Bandeira'
  };
  return map[role] || role;
}

function getRoleIcon(role) {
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
