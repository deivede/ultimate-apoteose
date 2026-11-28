import React, { useState, useEffect, useCallback } from 'react';
import InventoryPanel from './components/InventoryPanel';
import DeckBoard from './components/DeckBoard';
import ApuracaoModal from './components/ApuracaoModal';
import catalogoFallback from './data/catalogoFallback.json';
import './App.css';

// Sorteia localmente 5 cartas aleatórias de cada um dos 9 tipos a partir do catálogo
function sortearInventarioLocal(catalogo, slots) {
  const resultado = [];
  slots.forEach((slot) => {
    const lista = Array.isArray(catalogo?.[slot.tipo]) ? [...catalogo[slot.tipo]] : [];
    // Embaralha (Fisher-Yates)
    for (let i = lista.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = lista[i];
      lista[i] = lista[j];
      lista[j] = tmp;
    }
    const escolhidas = lista.slice(0, Math.min(5, lista.length));
    resultado.push(...escolhidas);
  });
  return resultado;
}

const DEFAULT_SLOTS = [
  { tipo: 'escola', tipoLabel: 'Escola', icone: '🏛️', ordem: 1, isProfissional: false, descricao: 'A agremiação que desfilará na Marquês de Sapucaí' },
  { tipo: 'carnavalesco', tipoLabel: 'Carnavalesco', icone: '🎨', ordem: 2, isProfissional: true, descricao: 'Responsável pela concepção artística, alegorias e fantasias' },
  { tipo: 'enredo', tipoLabel: 'Enredo', icone: '📜', ordem: 3, isProfissional: false, descricao: 'Tema e narrativa desenvolvidos no desfile' },
  { tipo: 'samba', tipoLabel: 'Samba-Enredo', icone: '🎵', ordem: 4, isProfissional: false, descricao: 'A trilha sonora cantada pela agremiação' },
  { tipo: 'interprete', tipoLabel: 'Intérprete', icone: '🎤', ordem: 5, isProfissional: true, descricao: 'A voz oficial que conduz a comunidade na avenida' },
  { tipo: 'coreografo', tipoLabel: 'Coreógrafo', icone: '🎭', ordem: 6, isProfissional: true, descricao: 'Responsável pela comissão de frente' },
  { tipo: 'mestre_bateria', tipoLabel: 'Mestre de Bateria', icone: '🥁', ordem: 7, isProfissional: true, descricao: 'Comanda o ritmo e as bossas da bateria' },
  { tipo: 'diretor_carnaval', tipoLabel: 'Diretor de Carnaval', icone: '📋', ordem: 8, isProfissional: true, descricao: 'Coordena a logística, harmonia e cronograma do desfile' },
  { tipo: 'casal_mspb', tipoLabel: 'Mestre-Sala e Porta-Bandeira', icone: '💃🕺', ordem: 9, isProfissional: true, descricao: 'Defensores do pavilhão oficial da escola' }
];

export default function App() {
  const [inventory, setInventory] = useState([]);
  const [slotsConfig, setSlotsConfig] = useState(DEFAULT_SLOTS);
  const [deck, setDeck] = useState({
    escola: null,
    carnavalesco: null,
    enredo: null,
    samba: null,
    interprete: null,
    coreografo: null,
    mestre_bateria: null,
    diretor_carnaval: null,
    casal_mspb: null
  });
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [draggedCard, setDraggedCard] = useState(null);
  const [isApuracaoOpen, setIsApuracaoOpen] = useState(false);
  const [catalogoCompleto, setCatalogoCompleto] = useState(catalogoFallback);
  const [cascadingSynergyActive, setCascadingSynergyActive] = useState(true);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  }, []);

  // Fetch 5 random cards for each of the 9 types from the Flask API (with local fallback)
  const fetchSorteio = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/sorteio?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setInventory(data.inventory || []);
        if (data.slots && data.slots.length > 0) {
          setSlotsConfig(data.slots);
        }
      } else {
        // Fallback local caso o backend retorne erro
        const localCards = sortearInventarioLocal(catalogoFallback, DEFAULT_SLOTS);
        setInventory(localCards);
      }
    } catch {
      // Fallback local caso o servidor Flask esteja desligado/reiniciando
      const localCards = sortearInventarioLocal(catalogoFallback, DEFAULT_SLOTS);
      setInventory(localCards);
    } finally {
      // Reset deck when performing a new drawing
      setDeck({
        escola: null,
        carnavalesco: null,
        enredo: null,
        samba: null,
        interprete: null,
        coreografo: null,
        mestre_bateria: null,
        diretor_carnaval: null,
        casal_mspb: null
      });
      setCascadingSynergyActive(true);
      setLoading(false);
      showToast('🎲 45 cartas sorteadas com sucesso! (5 de cada tipo)', 'success');
    }
  }, [showToast]);

  useEffect(() => {
    fetchSorteio();
    // Carrega o catálogo completo para sortear os decks das 11 escolas da máquina
    fetch('/api/catalogo')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.catalogo) {
          setCatalogoCompleto(data.catalogo);
        }
      })
      .catch(() => {});
  }, [fetchSorteio]);

  // Global drag listeners to know when a drag is active
  useEffect(() => {
    const handleGlobalDragStart = (e) => {
      try {
        const raw = e.dataTransfer.getData('application/json');
        if (raw) setDraggedCard(JSON.parse(raw));
      } catch {
        // ignore
      }
    };
    const handleGlobalDragEnd = () => {
      setDraggedCard(null);
    };

    window.addEventListener('dragstart', handleGlobalDragStart);
    window.addEventListener('dragend', handleGlobalDragEnd);
    return () => {
      window.removeEventListener('dragstart', handleGlobalDragStart);
      window.removeEventListener('dragend', handleGlobalDragEnd);
    };
  }, []);

  // Equip a card into its designated slot
  const handleEquipCard = (card) => {
    if (!card || !card.tipo) return;

    setDeck((prev) => {
      const currentInSlot = prev[card.tipo];

      // If clicked the card that's already in the slot, toggle it off (unequip)
      if (currentInSlot && currentInSlot.uid === card.uid) {
        setCascadingSynergyActive(false);
        showToast(
          `Carta "${card.nome}" retirada do deck! Sinergias de escola agora valem apenas +1 nesta rodada.`,
          'info'
        );
        return { ...prev, [card.tipo]: null };
      }

      // Equip / replace
      showToast(
        currentInSlot
          ? `Substituído "${currentInSlot.nome}" por "${card.nome}" no espaço de ${card.tipoLabel}!`
          : `"${card.nome}" equipada no espaço de ${card.tipoLabel}!`,
        'success'
      );

      return { ...prev, [card.tipo]: card };
    });
  };

  // Unequip a card by card object
  const handleUnequipCard = (card) => {
    if (!card || !card.tipo) return;
    setDeck((prev) => {
      if (prev[card.tipo]?.uid === card.uid) {
        setCascadingSynergyActive(false);
        showToast(
          `Carta "${card.nome}" retirada do deck! Sinergias de escola agora valem apenas +1 nesta rodada.`,
          'info'
        );
        return { ...prev, [card.tipo]: null };
      }
      return prev;
    });
  };

  // Unequip by slot type
  const handleUnequipSlot = (slotTipo) => {
    setDeck((prev) => {
      const current = prev[slotTipo];
      if (current) {
        setCascadingSynergyActive(false);
        showToast(
          `Carta "${current.nome}" retirada do deck! Sinergias de escola agora valem apenas +1 nesta rodada.`,
          'info'
        );
      }
      return { ...prev, [slotTipo]: null };
    });
  };

  // Drop handler for a slot
  const handleDropCard = (card, targetTipo) => {
    if (card.tipo !== targetTipo) {
      showToast(`Apenas cartas do tipo "${targetTipo}" são aceitas neste espaço!`, 'error');
      return;
    }
    handleEquipCard(card);
  };

  // Clear all slots in the deck
  const handleClearDeck = () => {
    setDeck({
      escola: null,
      carnavalesco: null,
      enredo: null,
      samba: null,
      interprete: null,
      coreografo: null,
      mestre_bateria: null,
      diretor_carnaval: null,
      casal_mspb: null
    });
    setCascadingSynergyActive(false);
    showToast(
      'Deck esvaziado. Como cartas foram retiradas, todas as sinergias valem apenas +1 nesta rodada.',
      'info'
    );
  };

  // When clicking an empty slot, filter inventory to that category so user sees the 3 options
  const handleSlotClick = (tipo) => {
    setSelectedCategory(tipo);
  };

  // Auto-fill empty deck slots with random cards from the current inventory
  const handleAutoFillDeck = () => {
    setDeck((prev) => {
      const next = { ...prev };
      slotsConfig.forEach((slot) => {
        if (!next[slot.tipo]) {
          const candidates = inventory.filter((c) => c.tipo === slot.tipo);
          if (candidates.length > 0) {
            const pick = candidates[Math.floor(Math.random() * candidates.length)];
            next[slot.tipo] = pick;
          }
        }
      });
      return next;
    });
    showToast('⚡ Espaços vazios do deck preenchidos automaticamente!', 'success');
  };

  return (
    <div className="game-container">
      {/* Top Navbar */}
      <header className="game-navbar">
        <div className="nav-brand">
          <span className="brand-logo">🎭</span>
          <div className="brand-titles">
            <h1 className="brand-name">ESTANDARTE TCG</h1>
            <span className="brand-tagline">Dinâmica de Montagem do Desfile</span>
          </div>
        </div>

        <div className="nav-controls">
          <button
            type="button"
            className="btn-nav-apuracao"
            onClick={() => setIsApuracaoOpen(true)}
          >
            🏆 Executar Apuração
          </button>
          <button
            type="button"
            className="btn-nav-action"
            onClick={fetchSorteio}
            disabled={loading}
          >
            {loading ? '⏳ Sorteando...' : '🎲 Novo Sorteio (5 por tipo)'}
          </button>
        </div>
      </header>

      {/* Main Split Layout: Left Inventory, Right Deck */}
      <main className="game-main-layout">
        {/* Left Side: Inventory Panel */}
        <InventoryPanel
          inventory={inventory}
          deck={deck}
          slotsConfig={slotsConfig}
          onEquipCard={handleEquipCard}
          onUnequipCard={handleUnequipCard}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onNovoSorteio={fetchSorteio}
          loading={loading}
        />

        {/* Right Side: 9-Slot Deck Board */}
        <DeckBoard
          slotsConfig={slotsConfig}
          deck={deck}
          onDropCard={handleDropCard}
          onUnequipSlot={handleUnequipSlot}
          onSlotClick={handleSlotClick}
          onClearDeck={handleClearDeck}
          onOpenApuracao={() => setIsApuracaoOpen(true)}
          onAutoFillDeck={handleAutoFillDeck}
          draggedCard={draggedCard}
          cascadingSynergyActive={cascadingSynergyActive}
        />
      </main>

      {/* Janela Modal de Apuração dos 10 Quesitos */}
      <ApuracaoModal
        isOpen={isApuracaoOpen}
        onClose={() => setIsApuracaoOpen(false)}
        deck={deck}
        slotsConfig={slotsConfig}
        catalogo={catalogoCompleto}
        cascadingSynergyActive={cascadingSynergyActive}
      />

      {/* Interactive Toast Alerts */}
      {toast && (
        <div className={`toast-notification toast-${toast.type}`}>
          <span className="toast-icon">
            {toast.type === 'success' && '✅'}
            {toast.type === 'error' && '🚫'}
            {toast.type === 'info' && 'ℹ️'}
          </span>
          <span className="toast-text">{toast.message}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => setToast(null)}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
