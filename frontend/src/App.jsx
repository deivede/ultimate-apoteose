import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import InventoryPanel from './components/InventoryPanel';
import DeckBoard from './components/DeckBoard';
import ApuracaoModal from './components/ApuracaoModal';
import LoginScreen from './components/LoginScreen';
import DepositoScreen from './components/DepositoScreen';
import TrocasDmeScreen from './components/TrocasDmeScreen';
import ToastNotification from './components/ToastNotification';
import GameGuideModal from './components/GameGuideModal';
import CardGalleriesModal from './components/CardGalleriesModal';
import ProfessionalsGalleryPage, { GALLERIES_CONFIG } from './components/ProfessionalsGalleryPage';
import { calculateDeckStats, isEspecialCard } from './utils/synergy';
import { shuffleArray } from './utils/sorteioMaquina';
import { useIsMobileDevice, resolveMobileSwipeTab } from './utils/mobileDevice';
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

const createEmptyDeck = () =>
  Object.fromEntries(DEFAULT_SLOTS.map((s) => [s.tipo, null]));

const sortearInventarioLocal = (catalogo, slots) =>
  slots.flatMap((slot) => {
    const lista = Array.isArray(catalogo?.[slot.tipo]) ? catalogo[slot.tipo] : [];
    return shuffleArray(lista).slice(0, Math.min(5, lista.length));
  });

const getInitialGalleryFromUrl = () => {
  if (typeof window === 'undefined') return null;
  const { search, hash } = window.location;
  return (
    Object.keys(GALLERIES_CONFIG).find(
      (key) => search.includes(`galeria=${key}`) || hash === `#${key}`
    ) || null
  );
};

async function postJson(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {})
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, data };
}

export default function App() {
  const [screen, setScreen] = useState('login');
  const [depositoData, setDepositoData] = useState(null);
  const [openingPackId, setOpeningPackId] = useState(null);
  const [ultimoPacoteGanho, setUltimoPacoteGanho] = useState(null);
  const [trocasDme, setTrocasDme] = useState([]);
  const [loadingTrocas, setLoadingTrocas] = useState(false);
  const [submittingTroca, setSubmittingTroca] = useState(false);
  const [resettingAccount, setResettingAccount] = useState(false);

  const [inventory, setInventory] = useState([]);
  const [slotsConfig, setSlotsConfig] = useState(DEFAULT_SLOTS);
  const [deck, setDeck] = useState(createEmptyDeck);
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [draggedCard, setDraggedCard] = useState(null);
  const [isApuracaoOpen, setIsApuracaoOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isGalleriesOpen, setIsGalleriesOpen] = useState(false);
  const [mobileViewTab, setMobileViewTab] = useState('deck');
  const [swipeOffsetPx, setSwipeOffsetPx] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const touchSwipeRef = useRef({
    active: false,
    lockedHorizontal: false,
    lockedVertical: false,
    startX: 0,
    startY: 0,
    lastDeltaX: 0
  });
  const isMobile = useIsMobileDevice();

  const handleMobileTouchStart = useCallback(
    (e) => {
      if (!isMobile || !e.touches || e.touches.length !== 1) return;
      const touch = e.touches[0];
      touchSwipeRef.current = {
        active: true,
        lockedHorizontal: false,
        lockedVertical: false,
        startX: touch.clientX,
        startY: touch.clientY,
        lastDeltaX: 0
      };
    },
    [isMobile]
  );

  const handleMobileTouchMove = useCallback(
    (e) => {
      const state = touchSwipeRef.current;
      if (!isMobile || !state.active || !e.touches || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const dx = touch.clientX - state.startX;
      const dy = touch.clientY - state.startY;

      if (!state.lockedHorizontal && !state.lockedVertical) {
        if (Math.abs(dy) > 12 && Math.abs(dy) >= Math.abs(dx)) {
          state.lockedVertical = true;
          return;
        }
        if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          state.lockedHorizontal = true;
          setIsSwiping(true);
        } else {
          return;
        }
      }

      if (!state.lockedHorizontal) return;

      // Limita o deslocamento para não arrastar além das bordas
      const clampedDx =
        mobileViewTab === 'deck'
          ? Math.max(-220, Math.min(24, dx))
          : Math.min(220, Math.max(-24, dx));

      state.lastDeltaX = dx;
      setSwipeOffsetPx(clampedDx);
    },
    [isMobile, mobileViewTab]
  );

  const handleMobileTouchEnd = useCallback(() => {
    const state = touchSwipeRef.current;
    if (!state.active) return;
    if (state.lockedHorizontal) {
      const nextTab = resolveMobileSwipeTab({
        currentTab: mobileViewTab,
        deltaX: state.lastDeltaX
      });
      if (nextTab !== mobileViewTab) {
        setMobileViewTab(nextTab);
      }
    }
    touchSwipeRef.current.active = false;
    touchSwipeRef.current.lockedHorizontal = false;
    touchSwipeRef.current.lockedVertical = false;
    setIsSwiping(false);
    setSwipeOffsetPx(0);
  }, [mobileViewTab]);
  const [catalogoCompleto, setCatalogoCompleto] = useState(catalogoFallback);
  const [activeGallery, setActiveGallery] = useState(getInitialGalleryFromUrl);

  const deckStats = useMemo(() => calculateDeckStats(deck, slotsConfig), [deck, slotsConfig]);
  const jogadorId = depositoData?.jogador?.id;

  const updateUrl = (path) => {
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', path);
    }
  };

  const openGallery = useCallback((galleryKey) => {
    setActiveGallery(galleryKey);
    updateUrl(`?galeria=${galleryKey}`);
  }, []);

  const closeGallery = useCallback(() => {
    setActiveGallery(null);
    updateUrl(typeof window !== 'undefined' ? window.location.pathname || '/' : '/');
  }, []);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast((prev) => (prev?.message === message ? null : prev)), 3500);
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
    fetch('/api/catalogo')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.catalogo) setCatalogoCompleto(data.catalogo);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onDragStart = (e) => {
      try {
        const raw = e.dataTransfer.getData('application/json');
        if (raw) setDraggedCard(JSON.parse(raw));
      } catch {
        // ignore
      }
    };
    const onDragEnd = () => setDraggedCard(null);

    window.addEventListener('dragstart', onDragStart);
    window.addEventListener('dragend', onDragEnd);
    return () => {
      window.removeEventListener('dragstart', onDragStart);
      window.removeEventListener('dragend', onDragEnd);
    };
  }, []);

  const handleAuthSuccess = useCallback(
    (data) => {
      setDepositoData(data);
      if (data.slots?.length > 0) setSlotsConfig(data.slots);
      setInventory(data.cartas || []);
      setDeck(createEmptyDeck());
      setScreen('deposito');
      showToast(`Bem-vindo, ${data.jogador?.nomeExibicao || data.jogador?.username}!`, 'success');
    },
    [showToast]
  );

  const handleOpenPack = useCallback(
    async (pacote) => {
      if (!jogadorId || !pacote?.id) return null;
      setOpeningPackId(pacote.id);
      try {
        const { ok, data } = await postJson(`/api/jogador/${jogadorId}/pacotes/${pacote.id}/abrir`);
        if (!ok) {
          showToast(data.error || 'Erro ao abrir o pacote.', 'error');
          return null;
        }
        setDepositoData(data);
        setInventory(data.cartas || []);
        const abertas = data.cartasAbertas || [];
        showToast(`🎁 ${pacote.titulo} aberto! +${abertas.length} cartas adicionadas ao seu depósito!`, 'success');
        return abertas;
      } catch {
        showToast('Erro de conexão ao abrir o pacote.', 'error');
        return null;
      } finally {
        setOpeningPackId(null);
      }
    },
    [jogadorId, showToast]
  );

  const handleStartPlaying = useCallback(() => {
    const minhasCartas = depositoData?.cartas || [];
    if (minhasCartas.length === 0) {
      showToast('Abra seu Pacote Inicial no depósito antes de jogar!', 'error');
      return;
    }
    setInventory(minhasCartas);
    setDeck(createEmptyDeck());
    setSelectedCategory('todas');
    setScreen('play');
  }, [depositoData, showToast]);

  const handleOpenTrocas = useCallback(async () => {
    if (!jogadorId) return;
    setScreen('trocas');
    setLoadingTrocas(true);
    try {
      const res = await fetch(`/api/jogador/${jogadorId}/trocas`);
      if (res.ok) setTrocasDme((await res.json()).trocas || []);
    } catch {
      showToast('Erro ao carregar desafios de troca (DME).', 'error');
    } finally {
      setLoadingTrocas(false);
    }
  }, [jogadorId, showToast]);

  const handleExecuteTroca = useCallback(
    async (trocaId, instanciaIds) => {
      if (!jogadorId) return null;
      setSubmittingTroca(true);
      try {
        const { ok, data } = await postJson(`/api/jogador/${jogadorId}/trocas/${trocaId}/executar`, {
          instanciaIds
        });
        if (!ok) {
          showToast(data.error || 'Não foi possível concluir a troca.', 'error');
          return null;
        }
        setDepositoData(data);
        setInventory(data.cartas || []);
        if (Array.isArray(data.trocas)) setTrocasDme(data.trocas);
        setDeck(createEmptyDeck());

        const premios = data.cartasPremio?.length ? data.cartasPremio : data.cartaPremio ? [data.cartaPremio] : [];
        showToast(
          premios.length > 1
            ? `🎉 Troca concluída! Você recebeu ${premios.length} cartas Ouro aleatórias!`
            : `🎉 Troca concluída! Você recebeu ${data.cartaPremio?.nome} (Especial)!`,
          'success'
        );
        return premios;
      } catch {
        showToast('Erro de conexão ao executar a troca.', 'error');
        return null;
      } finally {
        setSubmittingTroca(false);
      }
    },
    [jogadorId, showToast]
  );

  const handleEnterTestMode = useCallback(() => {
    setScreen('test');
    fetchSorteio();
  }, [fetchSorteio]);

  const handleLogout = useCallback(() => {
    setDepositoData(null);
    setInventory([]);
    setDeck(createEmptyDeck());
    setIsApuracaoOpen(false);
    setScreen('login');
  }, []);

  const handleResetAccount = useCallback(async () => {
    if (!jogadorId) return false;
    setResettingAccount(true);
    try {
      const { ok, data } = await postJson(`/api/jogador/${jogadorId}/reset`);
      if (!ok) {
        showToast(data.error || 'Não foi possível resetar suas cartas e histórico.', 'error');
        return false;
      }
      setDepositoData(data);
      setInventory(data.cartas || []);
      setDeck(createEmptyDeck());
      setTrocasDme([]);
      setUltimoPacoteGanho(null);
      setIsApuracaoOpen(false);
      showToast('♻️ Cartas e histórico resetados! Abra seu novo Pacote Inicial.', 'success');
      return true;
    } catch {
      showToast('Erro de conexão ao resetar suas cartas e histórico.', 'error');
      return false;
    } finally {
      setResettingAccount(false);
    }
  }, [jogadorId, showToast]);

  const handleDesfileStarted = useCallback(
    async (deckUsado) => {
      if (screen !== 'play' || !jogadorId || !deckUsado) return;
      const instanciaIds = Object.values(deckUsado)
        .filter((c) => c?.instanciaId != null)
        .map((c) => c.instanciaId);
      if (instanciaIds.length === 0) return;

      try {
        const { ok, data: updated } = await postJson(`/api/jogador/${jogadorId}/desfile/consumir`, {
          instanciaIds
        });
        if (!ok) return;

        setDepositoData(updated);
        const novasCartas = updated.cartas || [];
        setInventory(novasCartas);

        const mapaPorInstancia = new Map(novasCartas.map((c) => [c.instanciaId, c]));
        setDeck((prevDeck) =>
          Object.fromEntries(
            Object.entries(prevDeck).map(([slotTipo, carta]) => [
              slotTipo,
              carta?.instanciaId != null ? mapaPorInstancia.get(carta.instanciaId) || null : carta
            ])
          )
        );

        const qtdRemovidas = (updated.cartasRemovidas || []).length;
        if (qtdRemovidas > 0) {
          showToast(
            `⚡ Desfile iniciado! ${qtdRemovidas} carta(s) atingiram 2 usos e foram removidas do depósito.`,
            'info'
          );
        }
      } catch {
        // não interrompe o desfile em andamento
      }
    },
    [jogadorId, screen, showToast]
  );

  const handleApuracaoFinished = useCallback(
    async (resultado) => {
      if (screen !== 'play' || !jogadorId || !resultado) return;
      const playerRow = resultado.classificacaoFinal?.find((e) => e.isPlayer);
      if (!playerRow) return;

      const posicaoFinal = playerRow.posicaoFinal || resultado.posicaoJogador || 12;
      const estandartesGanhos = resultado.estandarteDeOuro?.contagemPorEscola?.player || 0;

      try {
        const { ok, data: updated } = await postJson(`/api/jogador/${jogadorId}/conquistas`, {
          escolaNome: playerRow.escolaNome || resultado.escola,
          posicao: posicaoFinal,
          pontuacaoTotal: playerRow.totalGeral || resultado.totalGeral || 0,
          estandartesOuro: estandartesGanhos
        });
        if (!ok) return;

        setDepositoData(updated);
        const pacotesEstandarte = updated.pacotesEstandarteGanhos || [];
        const subiuGrupoEspecial = Boolean(updated.subiuGrupoEspecial);
        const rebaixadoAcesso = Boolean(updated.rebaixadoAcesso);
        setUltimoPacoteGanho({
          posicao: posicaoFinal,
          pacote: updated.pacoteGanho || null,
          pacotesEstandarte,
          subiuGrupoEspecial,
          rebaixadoAcesso
        });

        if (subiuGrupoEspecial) {
          showToast('👑 CAMPEÃ! Você subiu do Grupo de Acesso para o GRUPO ESPECIAL! Adversárias mais fortes nos próximos desfiles!', 'success');
        } else if (rebaixadoAcesso) {
          showToast(`⬇️ ${posicaoFinal}º Lugar no Grupo Especial! Sua escola foi rebaixada para o Grupo de Acesso.`, 'error');
        } else if (updated.pacoteGanho && pacotesEstandarte.length > 0) {
          showToast(`🎁 ${posicaoFinal}º Lugar! Você ganhou ${updated.pacoteGanho.titulo} + ${pacotesEstandarte.length} Pacote(s) Estandarte de Ouro!`, 'success');
        } else if (updated.pacoteGanho) {
          showToast(`🎁 ${posicaoFinal}º Lugar! Você ganhou: ${updated.pacoteGanho.titulo}!`, 'success');
        } else if (pacotesEstandarte.length > 0) {
          showToast(`🏅 Você ganhou ${pacotesEstandarte.length} Pacote(s) Estandarte de Ouro (1 Carta Especial cada)!`, 'success');
        }
      } catch {
        // não bloqueia a visualização da apuração
      }
    },
    [jogadorId, screen, showToast]
  );

  const handleEquipCard = useCallback(
    (card) => {
      if (!card?.tipo) return;
      setDeck((prev) => {
        const currentInSlot = prev[card.tipo];
        if (currentInSlot?.uid === card.uid) {
          showToast(`Carta "${card.nome}" desequipada do espaço ${card.tipoLabel}.`, 'info');
          return { ...prev, [card.tipo]: null };
        }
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
        if (prev[slotTipo]) showToast(`Carta "${prev[slotTipo].nome}" removida do espaço.`, 'info');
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
        if (hasEspecialInDeck) candidates = candidates.filter((c) => !isEspecialCard(c));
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

  if (screen === 'login') {
    return <LoginScreen onAuthSuccess={handleAuthSuccess} onEnterTestMode={handleEnterTestMode} />;
  }

  const isPlayMode = screen === 'play';

  return (
    <>
      {screen === 'deposito' && depositoData ? (
        <DepositoScreen
          depositoData={depositoData}
          slotsConfig={slotsConfig}
          onOpenPack={handleOpenPack}
          onStartPlaying={handleStartPlaying}
          onOpenTrocas={handleOpenTrocas}
          onOpenGuide={() => setIsGuideOpen(true)}
          onResetAccount={handleResetAccount}
          resettingAccount={resettingAccount}
          onLogout={handleLogout}
          openingPackId={openingPackId}
          isMobile={isMobile}
        />
      ) : screen === 'trocas' && depositoData ? (
        <TrocasDmeScreen
          jogador={depositoData.jogador}
          cartasDeposito={depositoData.cartas || []}
          trocas={trocasDme}
          loadingTrocas={loadingTrocas}
          submittingTroca={submittingTroca}
          onExecuteTroca={handleExecuteTroca}
          onBackToDeposito={() => setScreen('deposito')}
          onStartPlaying={handleStartPlaying}
          onLogout={handleLogout}
        />
      ) : (
        <div
          className={`game-container ${
            isMobile ? `mobile-game-container mobile-tab-${mobileViewTab}` : ''
          }`}
          onTouchStart={isMobile ? handleMobileTouchStart : undefined}
          onTouchMove={isMobile ? handleMobileTouchMove : undefined}
          onTouchEnd={isMobile ? handleMobileTouchEnd : undefined}
          onTouchCancel={isMobile ? handleMobileTouchEnd : undefined}
        >
          {isMobile && (
            <nav className="mobile-view-switcher" aria-label="Alternar entre Deck e Cartas">
              <button
                type="button"
                className={`mobile-switch-btn ${mobileViewTab === 'deck' ? 'active' : ''}`}
                onClick={() => setMobileViewTab('deck')}
              >
                🗺️ Meu Deck ({deckStats.filledCount}/{slotsConfig.length})
              </button>
              <button
                type="button"
                className={`mobile-switch-btn ${mobileViewTab === 'cartas' ? 'active' : ''}`}
                onClick={() => setMobileViewTab('cartas')}
              >
                🃏 Minhas Cartas ({inventory.length})
              </button>
            </nav>
          )}
          <main
            className={`game-main-layout ${isMobile ? 'mobile-swipe-track' : ''} ${
              isSwiping ? 'is-swiping' : ''
            }`}
            style={
              isMobile
                ? {
                    transform: `translate3d(calc(${
                      mobileViewTab === 'cartas' ? '-50%' : '0%'
                    } + ${swipeOffsetPx}px), 0, 0)`
                  }
                : undefined
            }
          >
            <InventoryPanel
              inventory={inventory}
              deck={deck}
              deckStats={deckStats}
              slotsConfig={slotsConfig}
              onEquipCard={(card) => {
                handleEquipCard(card);
                if (isMobile && selectedCategory !== 'todas') {
                  setMobileViewTab('deck');
                }
              }}
              onUnequipCard={handleUnequipCard}
              onBlockedEquip={(blockedCard) =>
                showToast(
                  `"${blockedCard.nome}" está inativa: apenas 1 carta Especial pode ser colocada no deck!`,
                  'error'
                )
              }
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              isMobile={isMobile}
            />

            <DeckBoard
              slotsConfig={slotsConfig}
              deck={deck}
              stats={deckStats}
              onDropCard={handleDropCard}
              onUnequipSlot={handleUnequipSlot}
              onSlotClick={(tipo) => {
                setSelectedCategory(tipo);
                if (isMobile) setMobileViewTab('cartas');
              }}
              onClearDeck={handleClearDeck}
              onOpenApuracao={() => {
                setUltimoPacoteGanho(null);
                setIsApuracaoOpen(true);
              }}
              onAutoFillDeck={handleAutoFillDeck}
              onNovoSorteio={screen === 'test' ? fetchSorteio : null}
              onBackToDeposito={isPlayMode ? () => setScreen('deposito') : null}
              onOpenTrocas={isPlayMode ? handleOpenTrocas : null}
              onOpenGuide={() => setIsGuideOpen(true)}
              onBackToLogin={screen === 'test' ? handleLogout : null}
              onOpenGalleries={() => setIsGalleriesOpen(true)}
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
            divisao={
              isPlayMode
                ? depositoData?.resumoConquistas?.divisao || 'grupo_acesso'
                : 'grupo_acesso'
            }
            onDesfileStarted={isPlayMode ? handleDesfileStarted : null}
            onApuracaoFinished={isPlayMode ? handleApuracaoFinished : null}
            premiacaoResultado={isPlayMode ? ultimoPacoteGanho : null}
            onGoToDeposito={
              isPlayMode
                ? () => {
                    setIsApuracaoOpen(false);
                    setScreen('deposito');
                  }
                : null
            }
          />
        </div>
      )}

      <GameGuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
      <CardGalleriesModal
        isOpen={isGalleriesOpen}
        onClose={() => setIsGalleriesOpen(false)}
        catalogo={catalogoCompleto}
      />
      <ToastNotification toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
