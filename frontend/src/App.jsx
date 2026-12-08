import React, { useState, useEffect, useCallback } from 'react';
import InventoryPanel from './components/InventoryPanel';
import DeckBoard from './components/DeckBoard';
import ApuracaoModal from './components/ApuracaoModal';
import CarnavalescosGalleryPage from './components/CarnavalescosGalleryPage';
import CoreografosGalleryPage from './components/CoreografosGalleryPage';
import InterpretesGalleryPage from './components/InterpretesGalleryPage';
import MestresBateriaGalleryPage from './components/MestresBateriaGalleryPage';
import CasaisMspbGalleryPage from './components/CasaisMspbGalleryPage';
import DiretoresCarnavalGalleryPage from './components/DiretoresCarnavalGalleryPage';
import { isEspecialCard } from './utils/synergy';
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
  const [activeGallery, setActiveGallery] = useState(() => {
    if (typeof window === 'undefined') return null;
    if (
      window.location.search.includes('galeria=diretores_carnaval') ||
      window.location.hash === '#diretores_carnaval'
    ) {
      return 'diretores_carnaval';
    }
    if (
      window.location.search.includes('galeria=casais_mspb') ||
      window.location.hash === '#casais_mspb'
    ) {
      return 'casais_mspb';
    }
    if (
      window.location.search.includes('galeria=mestres_bateria') ||
      window.location.hash === '#mestres_bateria'
    ) {
      return 'mestres_bateria';
    }
    if (
      window.location.search.includes('galeria=interpretes') ||
      window.location.hash === '#interpretes'
    ) {
      return 'interpretes';
    }
    if (
      window.location.search.includes('galeria=coreografos') ||
      window.location.hash === '#coreografos'
    ) {
      return 'coreografos';
    }
    if (
      window.location.search.includes('galeria=carnavalescos') ||
      window.location.hash === '#carnavalescos'
    ) {
      return 'carnavalescos';
    }
    return null;
  });

  const openCarnavalescosGallery = useCallback(() => {
    setActiveGallery('carnavalescos');
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', '?galeria=carnavalescos');
    }
  }, []);

  const openCoreografosGallery = useCallback(() => {
    setActiveGallery('coreografos');
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', '?galeria=coreografos');
    }
  }, []);

  const openInterpretesGallery = useCallback(() => {
    setActiveGallery('interpretes');
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', '?galeria=interpretes');
    }
  }, []);

  const openMestresBateriaGallery = useCallback(() => {
    setActiveGallery('mestres_bateria');
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', '?galeria=mestres_bateria');
    }
  }, []);

  const openCasaisMspbGallery = useCallback(() => {
    setActiveGallery('casais_mspb');
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', '?galeria=casais_mspb');
    }
  }, []);

  const openDiretoresCarnavalGallery = useCallback(() => {
    setActiveGallery('diretores_carnaval');
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', '?galeria=diretores_carnaval');
    }
  }, []);

  const closeGallery = useCallback(() => {
    setActiveGallery(null);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', window.location.pathname || '/');
    }
  }, []);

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
        showToast(`Carta "${card.nome}" desequipada do espaço ${card.tipoLabel}.`, 'info');
        return { ...prev, [card.tipo]: null };
      }

      // Regra: Apenas 1 carta Especial pode ser colocada no deck
      const existingEspecial = Object.values(prev).find((c) => isEspecialCard(c));
      if (isEspecialCard(card) && existingEspecial && existingEspecial.uid !== card.uid) {
        showToast(
          `Apenas 1 carta Especial pode ser colocada no deck! Remova "${existingEspecial.nome}" primeiro.`,
          'error'
        );
        return prev;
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
        showToast(`Carta "${card.nome}" removida do deck.`, 'info');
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
        showToast(`Carta "${current.nome}" removida do espaço.`, 'info');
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
    showToast('Deck esvaziado. Todas as cartas voltaram ao inventário.', 'info');
  };

  // When clicking an empty slot, filter inventory to that category so user sees the 3 options
  const handleSlotClick = (tipo) => {
    setSelectedCategory(tipo);
  };

  // Auto-fill empty deck slots with random cards from the current inventory
  const handleAutoFillDeck = () => {
    setDeck((prev) => {
      const next = { ...prev };
      let hasEspecialInDeck = Object.values(next).some((c) => isEspecialCard(c));

      slotsConfig.forEach((slot) => {
        if (!next[slot.tipo]) {
          let candidates = inventory.filter((c) => c.tipo === slot.tipo);
          if (hasEspecialInDeck) {
            const nonEspecial = candidates.filter((c) => !isEspecialCard(c));
            if (nonEspecial.length > 0) {
              candidates = nonEspecial;
            } else {
              return;
            }
          }
          if (candidates.length > 0) {
            const pick = candidates[Math.floor(Math.random() * candidates.length)];
            next[slot.tipo] = pick;
            if (isEspecialCard(pick)) {
              hasEspecialInDeck = true;
            }
          }
        }
      });
      return next;
    });
    showToast('⚡ Espaços vazios do deck preenchidos automaticamente!', 'success');
  };

  if (activeGallery === 'carnavalescos') {
    return (
      <CarnavalescosGalleryPage
        catalogo={catalogoCompleto}
        onBack={closeGallery}
      />
    );
  }

  if (activeGallery === 'coreografos') {
    return (
      <CoreografosGalleryPage
        catalogo={catalogoCompleto}
        onBack={closeGallery}
      />
    );
  }

  if (activeGallery === 'interpretes') {
    return (
      <InterpretesGalleryPage
        catalogo={catalogoCompleto}
        onBack={closeGallery}
      />
    );
  }

  if (activeGallery === 'mestres_bateria') {
    return (
      <MestresBateriaGalleryPage
        catalogo={catalogoCompleto}
        onBack={closeGallery}
      />
    );
  }

  if (activeGallery === 'casais_mspb') {
    return (
      <CasaisMspbGalleryPage
        catalogo={catalogoCompleto}
        onBack={closeGallery}
      />
    );
  }

  if (activeGallery === 'diretores_carnaval') {
    return (
      <DiretoresCarnavalGalleryPage
        catalogo={catalogoCompleto}
        onBack={closeGallery}
      />
    );
  }

  return (
    <div className="game-container">
      {/* Main Split Layout: Left Inventory, Right Deck */}
      <main className="game-main-layout">
        {/* Left Side: Inventory Panel */}
        <InventoryPanel
          inventory={inventory}
          deck={deck}
          slotsConfig={slotsConfig}
          onEquipCard={handleEquipCard}
          onUnequipCard={handleUnequipCard}
          onBlockedEquip={(blockedCard) =>
            showToast(
              `"${blockedCard.nome}" está inativa: apenas 1 carta Especial pode ser colocada no deck!`,
              'error'
            )
          }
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
          onNovoSorteio={fetchSorteio}
          onOpenCarnavalescosGallery={openCarnavalescosGallery}
          onOpenCoreografosGallery={openCoreografosGallery}
          onOpenInterpretesGallery={openInterpretesGallery}
          onOpenMestresBateriaGallery={openMestresBateriaGallery}
          onOpenCasaisMspbGallery={openCasaisMspbGallery}
          onOpenDiretoresCarnavalGallery={openDiretoresCarnavalGallery}
          loading={loading}
          draggedCard={draggedCard}
        />
      </main>

      {/* Janela Modal de Apuração dos 10 Quesitos */}
      <ApuracaoModal
        isOpen={isApuracaoOpen}
        onClose={() => setIsApuracaoOpen(false)}
        deck={deck}
        slotsConfig={slotsConfig}
        catalogo={catalogoCompleto}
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
