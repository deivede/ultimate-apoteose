import React, { useState, useEffect, useCallback, useMemo } from 'react';
import InventoryPanel from './components/InventoryPanel';
import DeckBoard from './components/DeckBoard';
import ApuracaoModal from './components/ApuracaoModal';
import ProfessionalsGalleryPage, { GALLERIES_CONFIG } from './components/ProfessionalsGalleryPage';
import { calculateDeckStats, isEspecialCard } from './utils/synergy';
import { shuffleArray } from './utils/sorteioMaquina';
import catalogoFallback from './data/catalogoFallback.json';
import './App.css';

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

const TOAST_ICONS = { success: '✅', error: '🚫', info: 'ℹ️' };

function createEmptyDeck() {
  return {
    escola: null,
    carnavalesco: null,
    enredo: null,
    samba: null,
    interprete: null,
    coreografo: null,
    mestre_bateria: null,
    diretor_carnaval: null,
    casal_mspb: null
  };
}

function sortearInventarioLocal(catalogo, slots) {
  return slots.flatMap((slot) => {
    const lista = Array.isArray(catalogo?.[slot.tipo]) ? catalogo[slot.tipo] : [];
    return shuffleArray(lista).slice(0, Math.min(5, lista.length));
  });
}

function getInitialGalleryFromUrl() {
  if (typeof window === 'undefined') return null;
  const { search, hash } = window.location;
  return (
    Object.keys(GALLERIES_CONFIG).find(
      (key) => search.includes(`galeria=${key}`) || hash === `#${key}`
    ) || null
  );
}

export default function App() {
  const [inventory, setInventory] = useState([]);
  const [slotsConfig, setSlotsConfig] = useState(DEFAULT_SLOTS);
  const [deck, setDeck] = useState(createEmptyDeck);
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [draggedCard, setDraggedCard] = useState(null);
  const [isApuracaoOpen, setIsApuracaoOpen] = useState(false);
  const [catalogoCompleto, setCatalogoCompleto] = useState(catalogoFallback);
  const [activeGallery, setActiveGallery] = useState(getInitialGalleryFromUrl);

  // Calcula estatísticas e sinergias do deck uma única vez para compartilhar entre InventoryPanel e DeckBoard
  const deckStats = useMemo(() => calculateDeckStats(deck, slotsConfig), [deck, slotsConfig]);

  const openGallery = useCallback((galleryKey) => {
    setActiveGallery(galleryKey);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', `?galeria=${galleryKey}`);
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

  const fetchSorteio = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/sorteio?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setInventory(data.inventory || []);
        if (data.slots?.length > 0) setSlotsConfig(data.slots);
      } else {
        setInventory(sortearInventarioLocal(catalogoFallback, DEFAULT_SLOTS));
      }
    } catch {
      setInventory(sortearInventarioLocal(catalogoFallback, DEFAULT_SLOTS));
    } finally {
      setDeck(createEmptyDeck());
      setLoading(false);
      showToast('🎲 45 cartas sorteadas com sucesso! (5 de cada tipo)', 'success');
    }
  }, [showToast]);

  useEffect(() => {
    fetchSorteio();
    fetch('/api/catalogo')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.catalogo) setCatalogoCompleto(data.catalogo);
      })
      .catch(() => {});
  }, [fetchSorteio]);

  useEffect(() => {
    const handleGlobalDragStart = (e) => {
      try {
        const raw = e.dataTransfer.getData('application/json');
        if (raw) setDraggedCard(JSON.parse(raw));
      } catch {
        // ignore
      }
    };
    const handleGlobalDragEnd = () => setDraggedCard(null);

    window.addEventListener('dragstart', handleGlobalDragStart);
    window.addEventListener('dragend', handleGlobalDragEnd);
    return () => {
      window.removeEventListener('dragstart', handleGlobalDragStart);
      window.removeEventListener('dragend', handleGlobalDragEnd);
    };
  }, []);

  const handleEquipCard = useCallback(
    (card) => {
      if (!card?.tipo) return;

      setDeck((prev) => {
        const currentInSlot = prev[card.tipo];
        if (currentInSlot?.uid === card.uid) {
          showToast(`Carta "${card.nome}" desequipada do espaço ${card.tipoLabel}.`, 'info');
          return { ...prev, [card.tipo]: null };
        }

        // Regra: Apenas 1 carta Especial pode ser colocada no deck
        const existingEspecial = Object.values(prev).find(isEspecialCard);
        if (isEspecialCard(card) && existingEspecial && existingEspecial.uid !== card.uid) {
          showToast(
            `Apenas 1 carta Especial pode ser colocada no deck! Remova "${existingEspecial.nome}" primeiro.`,
            'error'
          );
          return prev;
        }

        showToast(
          currentInSlot
            ? `Substituído "${currentInSlot.nome}" por "${card.nome}" no espaço de ${card.tipoLabel}!`
            : `"${card.nome}" equipada no espaço de ${card.tipoLabel}!`,
          'success'
        );
        return { ...prev, [card.tipo]: card };
      });
    },
    [showToast]
  );

  const handleUnequipCard = useCallback(
    (card) => {
      if (!card?.tipo) return;
      setDeck((prev) => {
        if (prev[card.tipo]?.uid !== card.uid) return prev;
        showToast(`Carta "${card.nome}" removida do deck.`, 'info');
        return { ...prev, [card.tipo]: null };
      });
    },
    [showToast]
  );

  const handleUnequipSlot = useCallback(
    (slotTipo) => {
      setDeck((prev) => {
        const current = prev[slotTipo];
        if (current) showToast(`Carta "${current.nome}" removida do espaço.`, 'info');
        return { ...prev, [slotTipo]: null };
      });
    },
    [showToast]
  );

  const handleDropCard = useCallback(
    (card, targetTipo) => {
      if (card.tipo !== targetTipo) {
        showToast(`Apenas cartas do tipo "${targetTipo}" são aceitas neste espaço!`, 'error');
        return;
      }
      handleEquipCard(card);
    },
    [handleEquipCard, showToast]
  );

  const handleClearDeck = useCallback(() => {
    setDeck(createEmptyDeck());
    showToast('Deck esvaziado. Todas as cartas voltaram ao inventário.', 'info');
  }, [showToast]);

  const handleAutoFillDeck = useCallback(() => {
    setDeck((prev) => {
      const next = { ...prev };
      let hasEspecialInDeck = Object.values(next).some(isEspecialCard);

      slotsConfig.forEach((slot) => {
        if (next[slot.tipo]) return;
        let candidates = inventory.filter((c) => c.tipo === slot.tipo);
        if (hasEspecialInDeck) {
          candidates = candidates.filter((c) => !isEspecialCard(c));
        }
        if (candidates.length === 0) return;

        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        next[slot.tipo] = pick;
        if (isEspecialCard(pick)) hasEspecialInDeck = true;
      });
      return next;
    });
    showToast('⚡ Espaços vazios do deck preenchidos automaticamente!', 'success');
  }, [inventory, slotsConfig, showToast]);

  if (activeGallery && GALLERIES_CONFIG[activeGallery]) {
    return (
      <ProfessionalsGalleryPage
        galleryKey={activeGallery}
        catalogo={catalogoCompleto}
        onBack={closeGallery}
      />
    );
  }

  return (
    <div className="game-container">
      <main className="game-main-layout">
        <InventoryPanel
          inventory={inventory}
          deck={deck}
          deckStats={deckStats}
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
        />

        <DeckBoard
          slotsConfig={slotsConfig}
          deck={deck}
          stats={deckStats}
          onDropCard={handleDropCard}
          onUnequipSlot={handleUnequipSlot}
          onSlotClick={setSelectedCategory}
          onClearDeck={handleClearDeck}
          onOpenApuracao={() => setIsApuracaoOpen(true)}
          onAutoFillDeck={handleAutoFillDeck}
          onNovoSorteio={fetchSorteio}
          onOpenGallery={openGallery}
          loading={loading}
          draggedCard={draggedCard}
        />
      </main>

      <ApuracaoModal
        isOpen={isApuracaoOpen}
        onClose={() => setIsApuracaoOpen(false)}
        deck={deck}
        slotsConfig={slotsConfig}
        catalogo={catalogoCompleto}
      />

      {toast && (
        <div className={`toast-notification toast-${toast.type}`}>
          <span className="toast-icon">{TOAST_ICONS[toast.type] || ''}</span>
          <span className="toast-text">{toast.message}</span>
          <button type="button" className="toast-close" onClick={() => setToast(null)}>
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
