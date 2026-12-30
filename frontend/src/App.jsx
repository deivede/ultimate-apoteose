import React, { useState, useEffect, useCallback, useMemo } from 'react';
import InventoryPanel from './components/InventoryPanel';
import DeckBoard from './components/DeckBoard';
import ApuracaoModal from './components/ApuracaoModal';
import LoginScreen from './components/LoginScreen';
import DepositoScreen from './components/DepositoScreen';
import TrocasDmeScreen from './components/TrocasDmeScreen';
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
  // Tela ativa: 'login' | 'deposito' | 'trocas' | 'play' | 'test'
  const [screen, setScreen] = useState('login');
  const [depositoData, setDepositoData] = useState(null);
  const [openingPackId, setOpeningPackId] = useState(null);
  const [ultimoPacoteGanho, setUltimoPacoteGanho] = useState(null);
  const [trocasDme, setTrocasDme] = useState([]);
  const [loadingTrocas, setLoadingTrocas] = useState(false);
  const [submittingTroca, setSubmittingTroca] = useState(false);

  const [inventory, setInventory] = useState([]);
  const [slotsConfig, setSlotsConfig] = useState(DEFAULT_SLOTS);
  const [deck, setDeck] = useState(createEmptyDeck);
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [loading, setLoading] = useState(false);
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
    fetch('/api/catalogo')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.catalogo) setCatalogoCompleto(data.catalogo);
      })
      .catch(() => {});
  }, []);

  // Autenticação concluída -> vai para o Depósito de Cartas do jogador
  const handleAuthSuccess = useCallback(
    (data) => {
      setDepositoData(data);
      if (data.slots?.length > 0) setSlotsConfig(data.slots);
      setInventory(data.cartas || []);
      setDeck(createEmptyDeck());
      setScreen('deposito');
      showToast(
        `Bem-vindo, ${data.jogador?.nomeExibicao || data.jogador?.username}!`,
        'success'
      );
    },
    [showToast]
  );

  // Abre qualquer pacote pendente (Inicial ou Premiação por colocação) no backend e atualiza o depósito
  const handleOpenPack = useCallback(
    async (pacote) => {
      const jogadorId = depositoData?.jogador?.id;
      if (!jogadorId || !pacote?.id) return null;
      setOpeningPackId(pacote.id);
      try {
        const res = await fetch(`/api/jogador/${jogadorId}/pacotes/${pacote.id}/abrir`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' }
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          showToast(data.error || 'Erro ao abrir o pacote.', 'error');
          return null;
        }
        setDepositoData(data);
        setInventory(data.cartas || []);
        const qtd = (data.cartasAbertas || []).length;
        showToast(
          `🎁 ${pacote.titulo} aberto! +${qtd} cartas adicionadas ao seu depósito!`,
          'success'
        );
        return data.cartasAbertas || [];
      } catch {
        showToast('Erro de conexão ao abrir o pacote.', 'error');
        return null;
      } finally {
        setOpeningPackId(null);
      }
    },
    [depositoData, showToast]
  );

  // Entra no jogo usando EXCLUSIVAMENTE as cartas do depósito do jogador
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

  // Abre a aba de Trocas (DME) e carrega os desafios disponíveis
  const handleOpenTrocas = useCallback(async () => {
    const jogadorId = depositoData?.jogador?.id;
    if (!jogadorId) return;
    setScreen('trocas');
    setLoadingTrocas(true);
    try {
      const res = await fetch(`/api/jogador/${jogadorId}/trocas`);
      if (res.ok) {
        const data = await res.json();
        setTrocasDme(data.trocas || []);
      }
    } catch {
      showToast('Erro ao carregar desafios de troca (DME).', 'error');
    } finally {
      setLoadingTrocas(false);
    }
  }, [depositoData, showToast]);

  // Executa uma troca DME: envia as 4 instâncias, perde essas 4 cartas e recebe a carta Especial
  const handleExecuteTroca = useCallback(
    async (trocaId, instanciaIds) => {
      const jogadorId = depositoData?.jogador?.id;
      if (!jogadorId) return null;
      setSubmittingTroca(true);
      try {
        const res = await fetch(`/api/jogador/${jogadorId}/trocas/${trocaId}/executar`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ instanciaIds })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          showToast(data.error || 'Não foi possível concluir a troca.', 'error');
          return null;
        }
        setDepositoData(data);
        setInventory(data.cartas || []);
        if (Array.isArray(data.trocas)) setTrocasDme(data.trocas);
        setDeck(createEmptyDeck());
        const premios = Array.isArray(data.cartasPremio) && data.cartasPremio.length > 0
          ? data.cartasPremio
          : data.cartaPremio
          ? [data.cartaPremio]
          : [];
        if (premios.length > 1) {
          showToast(
            `🎉 Troca concluída! Você recebeu ${premios.length} cartas Ouro aleatórias!`,
            'success'
          );
        } else {
          showToast(
            `🎉 Troca concluída! Você recebeu ${data.cartaPremio?.nome} (Especial)!`,
            'success'
          );
        }
        return premios;
      } catch {
        showToast('Erro de conexão ao executar a troca.', 'error');
        return null;
      } finally {
        setSubmittingTroca(false);
      }
    },
    [depositoData, showToast]
  );

  // Entra no modo antigo de sorteio livre (guardado apenas para testes)
  const handleEnterTestMode = useCallback(() => {
    setScreen('test');
    fetchSorteio();
  }, [fetchSorteio]);

  // Sair da conta e voltar para a tela inicial
  const handleLogout = useCallback(() => {
    setDepositoData(null);
    setInventory([]);
    setDeck(createEmptyDeck());
    setIsApuracaoOpen(false);
    setScreen('login');
  }, []);

  // Consome 1 uso de cada carta escalada no deck ao iniciar o desfile (máx 2 usos; ao zerar some do depósito)
  const handleDesfileStarted = useCallback(
    async (deckUsado) => {
      const jogadorId = depositoData?.jogador?.id;
      if (screen !== 'play' || !jogadorId || !deckUsado) return;

      const instanciaIds = Object.values(deckUsado)
        .filter((c) => c && c.instanciaId !== undefined && c.instanciaId !== null)
        .map((c) => c.instanciaId);

      if (instanciaIds.length === 0) return;

      try {
        const res = await fetch(`/api/jogador/${jogadorId}/desfile/consumir`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ instanciaIds })
        });
        if (res.ok) {
          const updated = await res.json();
          setDepositoData(updated);
          const novasCartas = updated.cartas || [];
          setInventory(novasCartas);

          // Atualiza as referências no deck: remove cartas que atingiram 2 usos e atualiza o contador das que ficaram com 1 uso
          const mapaPorInstancia = new Map(
            novasCartas.map((c) => [c.instanciaId, c])
          );
          setDeck((prevDeck) => {
            const nextDeck = { ...prevDeck };
            Object.entries(nextDeck).forEach(([slotTipo, carta]) => {
              if (!carta || carta.instanciaId === undefined || carta.instanciaId === null) return;
              nextDeck[slotTipo] = mapaPorInstancia.get(carta.instanciaId) || null;
            });
            return nextDeck;
          });

          const qtdRemovidas = (updated.cartasRemovidas || []).length;
          if (qtdRemovidas > 0) {
            showToast(
              `⚡ Desfile iniciado! ${qtdRemovidas} carta(s) atingiram 2 usos e foram removidas do depósito.`,
              'info'
            );
          }
        }
      } catch {
        // não interrompe o desfile em andamento
      }
    },
    [depositoData, screen, showToast]
  );

  // Salva conquista do jogador no backend ao término da apuração e recebe eventual pacote de premiação
  const handleApuracaoFinished = useCallback(
    async (resultado) => {
      const jogadorId = depositoData?.jogador?.id;
      if (screen !== 'play' || !jogadorId || !resultado) return;

      const playerRow = resultado.classificacaoFinal?.find((e) => e.isPlayer);
      if (!playerRow) return;

      const posicaoFinal = playerRow.posicaoFinal || resultado.posicaoJogador || 12;
      const estandartesGanhos =
        resultado.estandarteDeOuro?.contagemPorEscola?.player || 0;

      try {
        const res = await fetch(`/api/jogador/${jogadorId}/conquistas`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            escolaNome: playerRow.escolaNome || resultado.escola,
            posicao: posicaoFinal,
            pontuacaoTotal: playerRow.totalGeral || resultado.totalGeral || 0,
            estandartesOuro: estandartesGanhos
          })
        });
        if (res.ok) {
          const updated = await res.json();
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
            showToast(
              `👑 CAMPEÃ! Você subiu do Grupo de Acesso para o GRUPO ESPECIAL! Adversárias mais fortes nos próximos desfiles!`,
              'success'
            );
          } else if (rebaixadoAcesso) {
            showToast(
              `⬇️ ${posicaoFinal}º Lugar no Grupo Especial! Sua escola foi rebaixada para o Grupo de Acesso.`,
              'error'
            );
          } else if (updated.pacoteGanho && pacotesEstandarte.length > 0) {
            showToast(
              `🎁 ${posicaoFinal}º Lugar! Você ganhou ${updated.pacoteGanho.titulo} + ${pacotesEstandarte.length} Pacote(s) Estandarte de Ouro!`,
              'success'
            );
          } else if (updated.pacoteGanho) {
            showToast(
              `🎁 ${posicaoFinal}º Lugar! Você ganhou: ${updated.pacoteGanho.titulo}!`,
              'success'
            );
          } else if (pacotesEstandarte.length > 0) {
            showToast(
              `🏅 Você ganhou ${pacotesEstandarte.length} Pacote(s) Estandarte de Ouro (1 Carta Especial cada)!`,
              'success'
            );
          }
        }
      } catch {
        // não bloqueia a visualização da apuração
      }
    },
    [depositoData, screen, showToast]
  );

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

  if (screen === 'login') {
    return (
      <LoginScreen
        onAuthSuccess={handleAuthSuccess}
        onEnterTestMode={handleEnterTestMode}
      />
    );
  }

  if (screen === 'deposito' && depositoData) {
    return (
      <>
        <DepositoScreen
          depositoData={depositoData}
          slotsConfig={slotsConfig}
          onOpenPack={handleOpenPack}
          onStartPlaying={handleStartPlaying}
          onOpenTrocas={handleOpenTrocas}
          onLogout={handleLogout}
          openingPackId={openingPackId}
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
      </>
    );
  }

  if (screen === 'trocas' && depositoData) {
    return (
      <>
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
        {toast && (
          <div className={`toast-notification toast-${toast.type}`}>
            <span className="toast-icon">{TOAST_ICONS[toast.type] || ''}</span>
            <span className="toast-text">{toast.message}</span>
            <button type="button" className="toast-close" onClick={() => setToast(null)}>
              ✕
            </button>
          </div>
        )}
      </>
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
          onOpenApuracao={() => {
            setUltimoPacoteGanho(null);
            setIsApuracaoOpen(true);
          }}
          onAutoFillDeck={handleAutoFillDeck}
          onNovoSorteio={screen === 'test' ? fetchSorteio : null}
          onBackToDeposito={screen === 'play' ? () => setScreen('deposito') : null}
          onOpenTrocas={screen === 'play' ? handleOpenTrocas : null}
          onBackToLogin={screen === 'test' ? handleLogout : null}
          playerLabel={
            screen === 'play'
              ? depositoData?.jogador?.nomeExibicao || depositoData?.jogador?.username
              : 'Modo Teste'
          }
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
        divisao={
          screen === 'play'
            ? depositoData?.resumoConquistas?.divisao || 'grupo_acesso'
            : 'grupo_acesso'
        }
        onDesfileStarted={screen === 'play' ? handleDesfileStarted : null}
        onApuracaoFinished={screen === 'play' ? handleApuracaoFinished : null}
        premiacaoResultado={screen === 'play' ? ultimoPacoteGanho : null}
        onGoToDeposito={
          screen === 'play'
            ? () => {
                setIsApuracaoOpen(false);
                setScreen('deposito');
              }
            : null
        }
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
