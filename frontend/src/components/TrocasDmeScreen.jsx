import React, { useState, useMemo } from 'react';
import CardItem from './CardItem';
import { calculateCardBonuses } from '../utils/synergy';

const SLOTS_PROFISSIONAIS_DEFAULT = [
  { tipo: 'carnavalesco', label: 'Carnavalesco', icone: '🎨' },
  { tipo: 'interprete', label: 'Intérprete', icone: '🎤' },
  { tipo: 'coreografo', label: 'Coreógrafo', icone: '🎭' },
  { tipo: 'mestre_bateria', label: 'Mestre de Bateria', icone: '🥁' },
  { tipo: 'diretor_carnaval', label: 'Diretor de Carnaval', icone: '📋' },
  { tipo: 'casal_mspb', label: 'Casal MS e PB', icone: '💃🕺' }
];

const TIPOS_PROFISSIONAIS = new Set(SLOTS_PROFISSIONAIS_DEFAULT.map((s) => s.tipo));

const ROLE_FILTERS = [
  { key: 'todos', label: 'Todos Profissionais' },
  { key: 'carnavalesco', label: '🎨 Carnavalesco' },
  { key: 'interprete', label: '🎤 Intérprete' },
  { key: 'coreografo', label: '🎭 Coreógrafo' },
  { key: 'mestre_bateria', label: '🥁 Mestre de Bateria' },
  { key: 'diretor_carnaval', label: '📋 Diretor' },
  { key: 'casal_mspb', label: '💃🕺 Casal MS/PB' }
];

const RARITY_FILTERS = [
  { key: 'todos', label: 'Todas (Bronze e Prata)' },
  { key: 'bronze', label: '🥉 Bronze' },
  { key: 'prata', label: '🥈 Prata' }
];

function normStr(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function cardHasSchool(card, term) {
  const t = normStr(term);
  const escolas = Array.isArray(card?.escolas) ? card.escolas : [];
  return escolas.some((e) => normStr(e).includes(t));
}

/**
 * Avalia em tempo real os requisitos de uma troca DME com base nas cartas escaladas.
 */
function evaluateDmeLocal(troca, selectedCards) {
  const filled = selectedCards.filter(Boolean);
  const qtd = filled.length;
  const slotsCount = troca?.slotsCount || 6;
  const tiposPresentes = new Set(
    filled.map((c) => c.tipo).filter((t) => TIPOS_PROFISSIONAIS.has(t))
  );

  // Calcula a sinergia entre as cartas escaladas na troca usando o motor oficial do jogo
  const pseudoDeck = {};
  filled.forEach((c, idx) => {
    pseudoDeck[`slot_${idx}`] = c;
  });

  let sinergiaTotal = 0;
  const bonusByUid = {};
  filled.forEach((c) => {
    const info = calculateCardBonuses(c, pseudoDeck);
    bonusByUid[c.uid] = info;
    sinergiaTotal += info.bonusTotal || 0;
  });

  const checks = [];

  if (troca?.id === 'dme_fernando_pinto') {
    const umDeCada = qtd === slotsCount && tiposPresentes.size === 6;
    const todasMocOuImp =
      qtd === slotsCount &&
      filled.every(
        (c) => cardHasSchool(c, 'mocidade') || cardHasSchool(c, 'imperio serrano')
      );

    checks.push(
      {
        id: 'seis_tipos_profissionais',
        label: `6 cartas de Profissionais — 1 de cada tipo (${tiposPresentes.size}/6 tipos)`,
        ok: umDeCada
      },
      {
        id: 'todas_mocidade_ou_imperio',
        label: 'Todas as 6 cartas trabalharam na Mocidade ou no Império Serrano',
        ok: todasMocOuImp
      },
      {
        id: 'sinergia_min_24',
        label: `Sinergia geral de pelo menos 24 pontos (atual: ${sinergiaTotal} pts)`,
        ok: qtd === slotsCount && sinergiaTotal >= 24
      }
    );
  } else if (troca?.id === 'dme_quinho' || troca?.id === 'dme_odilon') {
    const umDeCada = qtd === slotsCount && tiposPresentes.size === 6;
    const todasSalgOuGRio =
      qtd === slotsCount &&
      filled.every(
        (c) => cardHasSchool(c, 'salgueiro') || cardHasSchool(c, 'grande rio')
      );

    checks.push(
      {
        id: 'seis_tipos_profissionais',
        label: `6 cartas de Profissionais — 1 de cada tipo (${tiposPresentes.size}/6 tipos)`,
        ok: umDeCada
      },
      {
        id: 'todas_salgueiro_ou_grande_rio',
        label: 'Todas as 6 cartas trabalharam no Salgueiro ou na Grande Rio',
        ok: todasSalgOuGRio
      },
      {
        id: 'sinergia_min_24',
        label: `Sinergia geral de pelo menos 24 pontos (atual: ${sinergiaTotal} pts)`,
        ok: qtd === slotsCount && sinergiaTotal >= 24
      }
    );
  } else if (troca?.id === 'dme_neide_delegado') {
    const umDeCada = qtd === slotsCount && tiposPresentes.size === 6;
    const todasMangueira =
      qtd === slotsCount &&
      filled.every((c) => cardHasSchool(c, 'mangueira'));

    checks.push(
      {
        id: 'seis_tipos_profissionais',
        label: `6 cartas de Profissionais — 1 de cada tipo (${tiposPresentes.size}/6 tipos)`,
        ok: umDeCada
      },
      {
        id: 'todas_mangueira',
        label: 'Todas as 6 cartas trabalharam na Mangueira',
        ok: todasMangueira
      },
      {
        id: 'sinergia_min_20',
        label: `Sinergia total de pelo menos 20 pontos (atual: ${sinergiaTotal} pts)`,
        ok: qtd === slotsCount && sinergiaTotal >= 20
      }
    );
  } else if (troca?.id === 'dme_upgrade_ouro') {
    const qtdBronze = filled.filter((c) => normStr(c.raridade) === 'bronze').length;
    const qtdPrata = filled.filter((c) => normStr(c.raridade) === 'prata').length;

    checks.push(
      {
        id: 'cinco_bronze',
        label: `5 cartas de raridade Bronze (${qtdBronze}/5)`,
        ok: qtdBronze === 5
      },
      {
        id: 'cinco_prata',
        label: `5 cartas de raridade Prata (${qtdPrata}/5)`,
        ok: qtdPrata === 5
      },
      {
        id: 'total_10_cartas',
        label: `Total de 10 cartas selecionadas (${qtd}/10)`,
        ok: qtd === slotsCount
      }
    );
  }

  return {
    valida: checks.length > 0 && checks.every((ch) => ch.ok),
    sinergiaTotal,
    bonusByUid,
    checks
  };
}

/**
 * Aba de Trocas de Cartas (DME — Desafio de Montagem de Elenco).
 * - Visão 1: Lista de opções de trocas disponíveis.
 * - Visão 2: Tela de montagem dos espaços de profissionais com validação ao vivo e resgate da carta especial.
 */
export default function TrocasDmeScreen({
  jogador,
  cartasDeposito,
  trocas,
  loadingTrocas,
  submittingTroca,
  onExecuteTroca,
  onBackToDeposito,
  onStartPlaying,
  onLogout
}) {
  const [selectedTrocaId, setSelectedTrocaId] = useState(null);
  const [dmeSlots, setDmeSlots] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('todos');
  const [wonRewardCards, setWonRewardCards] = useState([]);

  const selectedTroca = useMemo(
    () => (trocas || []).find((t) => t.id === selectedTrocaId) || null,
    [trocas, selectedTrocaId]
  );

  const isRarityMode = selectedTroca?.modo === 'raridade';

  const slotDefs = useMemo(() => {
    if (!selectedTroca) return [];
    if (Array.isArray(selectedTroca.slotTipos) && selectedTroca.slotTipos.length > 0) {
      return selectedTroca.slotTipos;
    }
    return SLOTS_PROFISSIONAIS_DEFAULT.slice(0, selectedTroca.slotsCount || 6);
  }, [selectedTroca]);

  const elegiveisDeposito = useMemo(() => {
    const todas = cartasDeposito || [];
    if (isRarityMode) {
      return todas.filter((c) => {
        const r = normStr(c.raridade);
        return r === 'bronze' || r === 'prata';
      });
    }
    return todas.filter((c) => TIPOS_PROFISSIONAIS.has(c.tipo));
  }, [cartasDeposito, isRarityMode]);

  const usedUids = useMemo(() => {
    const set = new Set();
    dmeSlots.forEach((c) => {
      if (c?.uid) set.add(c.uid);
    });
    return set;
  }, [dmeSlots]);

  const availableCards = useMemo(() => {
    const q = normStr(searchTerm);
    return elegiveisDeposito.filter((c) => {
      if (usedUids.has(c.uid)) return false;
      if (isRarityMode) {
        if (roleFilter !== 'todos' && normStr(c.raridade) !== roleFilter) return false;
      } else if (roleFilter !== 'todos' && c.tipo !== roleFilter) {
        return false;
      }
      if (q) {
        const matchName = normStr(c.nome).includes(q);
        const matchSchool = (c.escolas || []).some((e) => normStr(e).includes(q));
        const matchTipo = normStr(c.tipoLabel).includes(q);
        return matchName || matchSchool || matchTipo;
      }
      return true;
    });
  }, [elegiveisDeposito, usedUids, roleFilter, searchTerm, isRarityMode]);

  const evalResult = useMemo(() => {
    if (!selectedTroca) return null;
    return evaluateDmeLocal(selectedTroca, dmeSlots);
  }, [selectedTroca, dmeSlots]);

  const handleSelectTroca = (troca) => {
    setSelectedTrocaId(troca.id);
    setDmeSlots(new Array(troca.slotsCount || 6).fill(null));
    setSearchTerm('');
    setRoleFilter('todos');
    setWonRewardCards([]);
  };

  // Coloca a carta no espaço correspondente (por tipo de profissional ou por raridade)
  const handleAddCardToMatchingSlot = (card) => {
    if (!card || usedUids.has(card.uid)) return;
    setDmeSlots((prev) => {
      let targetIdx = -1;
      if (isRarityMode) {
        const cardRar = normStr(card.raridade);
        targetIdx = slotDefs.findIndex((s, idx) => s.raridade === cardRar && !prev[idx]);
      } else {
        targetIdx = slotDefs.findIndex((s) => s.tipo === card.tipo);
      }
      if (targetIdx === -1) return prev;
      const next = [...prev];
      next[targetIdx] = card;
      return next;
    });
  };

  const handleRemoveFromSlot = (slotIdx) => {
    setDmeSlots((prev) => {
      const next = [...prev];
      next[slotIdx] = null;
      return next;
    });
  };

  const handleDropOnSlot = (e, slotIdx) => {
    e.preventDefault();
    try {
      const raw = e.dataTransfer.getData('application/json');
      if (!raw) return;
      const card = JSON.parse(raw);
      const slotDef = slotDefs[slotIdx];
      if (isRarityMode) {
        if (slotDef?.raridade && normStr(card.raridade) !== slotDef.raridade) return;
      } else if (slotDef?.tipo && card.tipo !== slotDef.tipo) {
        return;
      }
      if (usedUids.has(card.uid)) return;
      setDmeSlots((prev) => {
        const next = [...prev];
        next[slotIdx] = card;
        return next;
      });
    } catch {
      // ignore
    }
  };

  const handleConfirmTrade = async () => {
    if (!selectedTroca || !evalResult?.valida || submittingTroca) return;
    const instanciaIds = dmeSlots
      .filter(Boolean)
      .map((c) => c.instanciaId)
      .filter((id) => id !== undefined && id !== null);

    const rewards = await onExecuteTroca(selectedTroca.id, instanciaIds);
    if (Array.isArray(rewards) && rewards.length > 0) {
      setWonRewardCards(rewards);
      setDmeSlots(new Array(selectedTroca.slotsCount || 6).fill(null));
    }
  };

  return (
    <div className="deposito-shell">
      {/* Top Navbar */}
      <header className="game-navbar">
        <div className="nav-brand">
          <span className="brand-logo">🔄</span>
          <div className="brand-titles">
            <h1 className="brand-name">TROCAS DE CARTAS (DME)</h1>
            <span className="brand-tagline">
              Desafios de Montagem de Elenco • {jogador?.nomeExibicao || jogador?.username}
            </span>
          </div>
        </div>

        <div className="nav-controls">
          <button
            type="button"
            className="btn-action btn-back-deposito"
            onClick={onBackToDeposito}
          >
            📦 Meu Depósito ({(cartasDeposito || []).length})
          </button>
          {(cartasDeposito || []).length > 0 && (
            <button
              type="button"
              className="btn-nav-apuracao"
              onClick={onStartPlaying}
            >
              🎭 Jogar com Minhas Cartas
            </button>
          )}
          <button
            type="button"
            className="btn-action btn-clear-deck"
            onClick={onLogout}
          >
            🚪 Sair
          </button>
        </div>
      </header>

      {/* VISÃO 1: LISTA DE OPÇÕES DE TROCAS (DME HUB) */}
      {!selectedTroca && (
        <main className="deposito-main">
          <section className="dme-hub-intro">
            <h2>🔄 Escolha um Desafio de Troca (DME)</h2>
            <p>
              Escale um grupo de cartas do seu depósito que cumpra as condições do desafio. Ao
              concluir a troca, <strong>as cartas entregues saem do seu depósito</strong> e você
              recebe imediatamente a <strong>carta Especial de premiação</strong>!
            </p>
          </section>

          {loadingTrocas ? (
            <div className="dme-empty-box">⏳ Carregando desafios de troca...</div>
          ) : (
            <div className="dme-options-grid">
              {(trocas || []).map((troca) => (
                <div key={troca.id} className="dme-option-card">
                  <div className="dme-option-left">
                    {troca.recompensaCarta ? (
                      <>
                        <div className="dme-reward-card-preview">
                          <CardItem card={troca.recompensaCarta} isEquipped={false} />
                        </div>
                        <span className="dme-reward-label">✨ PRÊMIO ESPECIAL</span>
                      </>
                    ) : troca.recompensaPacote ? (
                      <>
                        <div className="dme-pack-preview-box">
                          <span className="dme-pack-icon">{troca.recompensaPacote.icone || '🥇'}</span>
                          <strong>{troca.recompensaPacote.quantidade}x OURO</strong>
                          <small>Aleatórias</small>
                        </div>
                        <span className="dme-reward-label">🥇 PACOTE OURO</span>
                      </>
                    ) : null}
                  </div>

                  <div className="dme-option-body">
                    <div className="dme-option-top-row">
                      <span className="dme-pill-tag">DME • {troca.slotsCount} CARTAS</span>
                      {troca.concluida && (
                        <span className="dme-done-badge">
                          ✅ Concluída {troca.vezesConcluida}x
                        </span>
                      )}
                    </div>
                    <h3 className="dme-option-title">{troca.titulo}</h3>
                    <p className="dme-option-sub">{troca.subtitulo}</p>
                    <p className="dme-option-desc">{troca.descricao}</p>

                    <ul className="dme-req-preview-list">
                      {(troca.requisitosTexto || []).map((req, idx) => (
                        <li key={idx}>• {req}</li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      className="btn-dme-enter"
                      onClick={() => handleSelectTroca(troca)}
                    >
                      🛠️ Montar Elenco desta Troca
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      )}

      {/* VISÃO 2: TELA DE MONTAGEM DA TROCA SELECIONADA */}
      {selectedTroca && (
        <main className="dme-builder-layout">
          {/* Coluna Esquerda: Cartas do Depósito do Jogador */}
          <aside className="dme-inventory-sidebar">
            <div className="dme-sidebar-header">
              <h3>
                {isRarityMode
                  ? `📦 Cartas Bronze e Prata (${availableCards.length})`
                  : `📦 Seus Profissionais (${availableCards.length})`}
              </h3>
              <p>
                {isRarityMode
                  ? 'Clique ou arraste uma carta Bronze ou Prata para os espaços.'
                  : 'Clique ou arraste uma carta para o espaço da sua função.'}
              </p>
              <input
                type="text"
                className="search-input"
                placeholder={
                  isRarityMode
                    ? 'Buscar por nome, categoria ou escola...'
                    : 'Buscar por nome ou escola (ex: Mocidade, Salgueiro, Mangueira)...'
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="dme-role-filters">
                {(isRarityMode ? RARITY_FILTERS : ROLE_FILTERS).map((rf) => (
                  <button
                    key={rf.key}
                    type="button"
                    className={`cat-tab ${roleFilter === rf.key ? 'cat-tab-active' : ''}`}
                    onClick={() => setRoleFilter(rf.key)}
                  >
                    {rf.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="dme-sidebar-cards">
              {availableCards.length === 0 ? (
                <div className="dme-empty-box">
                  Nenhuma carta disponível com este filtro.
                </div>
              ) : (
                <div className="dme-cards-grid">
                  {availableCards.map((card) => (
                    <div
                      key={card.uid}
                      className="dme-pickable-card-wrap"
                      onClick={() => handleAddCardToMatchingSlot(card)}
                      title={`Clique para escalar "${card.nome}"`}
                    >
                      <CardItem card={card} isEquipped={false} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* Coluna Direita: Montagem dos 6 Espaços + Requisitos + Prêmio */}
          <section className="dme-builder-board">
            <div className="dme-builder-topbar">
              <button
                type="button"
                className="btn-action btn-back-deposito"
                onClick={() => {
                  setSelectedTrocaId(null);
                  setWonRewardCards([]);
                }}
              >
                ← Voltar às Opções de Troca
              </button>
              {dmeSlots.some(Boolean) && (
                <button
                  type="button"
                  className="btn-action btn-clear-deck"
                  onClick={() => setDmeSlots(new Array(selectedTroca.slotsCount || 6).fill(null))}
                >
                  🧹 Limpar Espaços
                </button>
              )}
            </div>

            {wonRewardCards.length > 0 && (
              <div className="dme-success-banner">
                <div className="dme-success-cards-row">
                  {wonRewardCards.map((rc) => (
                    <div key={rc.uid} className="dme-success-card-mini">
                      <CardItem card={rc} isEquipped={false} />
                    </div>
                  ))}
                </div>
                <div className="dme-success-text">
                  <h3>🎉 Troca Concluída com Sucesso!</h3>
                  {wonRewardCards.length > 1 ? (
                    <p>
                      Você conquistou <strong>{wonRewardCards.length} cartas Ouro aleatórias</strong>!
                      Todas foram adicionadas ao seu depósito com <strong>2/2 usos</strong> e as{' '}
                      {selectedTroca.slotsCount} cartas entregues foram removidas.
                    </p>
                  ) : (
                    <p>
                      Você conquistou <strong>{wonRewardCards[0].nome} (Especial)</strong>! A carta já
                      foi adicionada ao seu depósito com{' '}
                      <strong>
                        {wonRewardCards[0].usosRestantes ?? 1}/{wonRewardCards[0].usosMaximos ?? 1} uso único
                      </strong>{' '}
                      e as {selectedTroca.slotsCount} cartas entregues foram removidas.
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="dme-challenge-summary">
              <div className="dme-challenge-info">
                <span className="dme-pill-tag">DESAFIO ATIVO</span>
                <h2>{selectedTroca.titulo}</h2>
                <p>{selectedTroca.descricao}</p>

                {/* Checklist em tempo real */}
                <div className="dme-checklist-box">
                  <h4>📋 Requisitos da Troca</h4>
                  <ul className="dme-checklist">
                    {(evalResult?.checks || []).map((ch) => (
                      <li key={ch.id} className={ch.ok ? 'req-ok' : 'req-pending'}>
                        <span>{ch.ok ? '✅' : '⬜'}</span>
                        <span>{ch.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {selectedTroca.recompensaCarta ? (
                <div className="dme-reward-showcase">
                  <span className="dme-reward-label">PRÊMIO DA TROCA</span>
                  <CardItem card={selectedTroca.recompensaCarta} isEquipped={false} />
                </div>
              ) : selectedTroca.recompensaPacote ? (
                <div className="dme-reward-showcase">
                  <span className="dme-reward-label">PRÊMIO DA TROCA</span>
                  <div className="dme-pack-preview-box">
                    <span className="dme-pack-icon">{selectedTroca.recompensaPacote.icone || '🥇'}</span>
                    <strong>{selectedTroca.recompensaPacote.quantidade}x OURO</strong>
                    <small>Cartas Aleatórias</small>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Espaços da Troca */}
            <div className={`dme-slots-grid ${isRarityMode ? 'dme-slots-grid-10' : ''}`}>
              {slotDefs.map((slotDef, idx) => {
                const card = dmeSlots[idx] || null;
                const bonusInfo = !isRarityMode && card ? evalResult?.bonusByUid?.[card.uid] : null;
                const slotKey = slotDef.slotKey || slotDef.tipo || idx;
                const filterTarget = isRarityMode ? slotDef.raridade : slotDef.tipo;
                return (
                  <div
                    key={slotKey}
                    className={`dme-slot-box ${card ? 'filled' : 'empty'}`}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => handleDropOnSlot(e, idx)}
                    onClick={() => !card && filterTarget && setRoleFilter(filterTarget)}
                  >
                    <div className="dme-slot-header">
                      <span>
                        {slotDef.icone} {slotDef.label}
                      </span>
                      {card && (
                        <button
                          type="button"
                          className="btn-slot-remove"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveFromSlot(idx);
                          }}
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    {card ? (
                      <div className="dme-slot-card-area">
                        <CardItem
                          card={card}
                          isEquipped={true}
                          displayGeral={bonusInfo ? bonusInfo.finalGeral : card.geral}
                          bonusTotal={bonusInfo ? bonusInfo.bonusTotal : 0}
                          onUnequip={() => handleRemoveFromSlot(idx)}
                        />
                        {bonusInfo && bonusInfo.bonusTotal > 0 && (
                          <span className="dme-slot-synergy-tag">
                            🔥 +{bonusInfo.bonusTotal} sinergia
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="dme-slot-empty-hint">
                        <span>{slotDef.icone}</span>
                        <small>Filtrar {slotDef.label}</small>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Rodapé de Entrega da Troca */}
            <div className="dme-submit-footer">
              <span className="dme-warning-note">
                ⚠️ Atenção: ao concluir a troca, as {selectedTroca.slotsCount} cartas escaladas
                acima serão removidas permanentemente do seu depósito.
              </span>
              <button
                type="button"
                className="btn-dme-submit"
                disabled={!evalResult?.valida || submittingTroca}
                onClick={handleConfirmTrade}
              >
                {submittingTroca
                  ? '⏳ Concluindo Troca...'
                  : evalResult?.valida
                  ? `🔄 Concluir Troca e Ganhar ${
                      selectedTroca.recompensaCarta?.nome ||
                      selectedTroca.recompensaPacote?.titulo ||
                      'Prêmio'
                    }`
                  : '🔒 Cumpra todos os requisitos acima'}
              </button>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}
