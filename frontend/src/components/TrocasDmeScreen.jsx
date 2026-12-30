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

const DME_LOCAL_RULES = {
  dme_fernando_pinto: {
    escolas: ['mocidade', 'imperio serrano'],
    escolaCheckId: 'todas_mocidade_ou_imperio',
    escolaLabel: 'Todas as 6 cartas trabalharam na Mocidade ou no Império Serrano',
    sinergiaMin: 24,
    sinergiaCheckId: 'sinergia_min_24',
    sinergiaLabel: 'Sinergia geral de pelo menos 24 pontos'
  },
  dme_quinho: {
    escolas: ['salgueiro', 'grande rio'],
    escolaCheckId: 'todas_salgueiro_ou_grande_rio',
    escolaLabel: 'Todas as 6 cartas trabalharam no Salgueiro ou na Grande Rio',
    sinergiaMin: 24,
    sinergiaCheckId: 'sinergia_min_24',
    sinergiaLabel: 'Sinergia geral de pelo menos 24 pontos'
  },
  dme_odilon: {
    escolas: ['salgueiro', 'grande rio'],
    escolaCheckId: 'todas_salgueiro_ou_grande_rio',
    escolaLabel: 'Todas as 6 cartas trabalharam no Salgueiro ou na Grande Rio',
    sinergiaMin: 24,
    sinergiaCheckId: 'sinergia_min_24',
    sinergiaLabel: 'Sinergia geral de pelo menos 24 pontos'
  },
  dme_neide_delegado: {
    escolas: ['mangueira'],
    escolaCheckId: 'todas_mangueira',
    escolaLabel: 'Todas as 6 cartas trabalharam na Mangueira',
    sinergiaMin: 20,
    sinergiaCheckId: 'sinergia_min_20',
    sinergiaLabel: 'Sinergia total de pelo menos 20 pontos'
  }
};

const normStr = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

const cardHasAnySchool = (card, terms) => {
  const escolas = Array.isArray(card?.escolas) ? card.escolas.map(normStr) : [];
  return terms.some((t) => escolas.some((e) => e.includes(normStr(t))));
};

/**
 * Avalia em tempo real os requisitos de uma troca DME com base nas cartas escaladas.
 */
function evaluateDmeLocal(troca, selectedCards) {
  const filled = selectedCards.filter(Boolean);
  const qtd = filled.length;
  const slotsCount = troca?.slotsCount || 6;

  const pseudoDeck = Object.fromEntries(filled.map((c, idx) => [`slot_${idx}`, c]));
  let sinergiaTotal = 0;
  const bonusByUid = {};
  filled.forEach((c) => {
    const info = calculateCardBonuses(c, pseudoDeck);
    bonusByUid[c.uid] = info;
    sinergiaTotal += info.bonusTotal || 0;
  });

  let checks = [];
  if (troca?.id === 'dme_upgrade_ouro' || troca?.modo === 'raridade') {
    const qtdBronze = filled.filter((c) => normStr(c.raridade) === 'bronze').length;
    const qtdPrata = filled.filter((c) => normStr(c.raridade) === 'prata').length;
    checks = [
      { id: 'cinco_bronze', label: `5 cartas de raridade Bronze (${qtdBronze}/5)`, ok: qtdBronze === 5 },
      { id: 'cinco_prata', label: `5 cartas de raridade Prata (${qtdPrata}/5)`, ok: qtdPrata === 5 },
      { id: 'total_10_cartas', label: `Total de 10 cartas selecionadas (${qtd}/10)`, ok: qtd === slotsCount }
    ];
  } else if (DME_LOCAL_RULES[troca?.id]) {
    const rule = DME_LOCAL_RULES[troca.id];
    const tiposPresentes = new Set(filled.map((c) => c.tipo).filter((t) => TIPOS_PROFISSIONAIS.has(t)));
    checks = [
      {
        id: 'seis_tipos_profissionais',
        label: `6 cartas de Profissionais — 1 de cada tipo (${tiposPresentes.size}/6 tipos)`,
        ok: qtd === slotsCount && tiposPresentes.size === 6
      },
      {
        id: rule.escolaCheckId,
        label: rule.escolaLabel,
        ok: qtd === slotsCount && filled.every((c) => cardHasAnySchool(c, rule.escolas))
      },
      {
        id: rule.sinergiaCheckId,
        label: `${rule.sinergiaLabel} (atual: ${sinergiaTotal} pts)`,
        ok: qtd === slotsCount && sinergiaTotal >= rule.sinergiaMin
      }
    ];
  }

  return {
    valida: checks.length > 0 && checks.every((ch) => ch.ok),
    sinergiaTotal,
    bonusByUid,
    checks
  };
}

function DmeRewardPreview({ troca, variant = 'list' }) {
  if (troca.recompensaCarta) {
    return variant === 'list' ? (
      <>
        <div className="dme-reward-card-preview">
          <CardItem card={troca.recompensaCarta} isEquipped={false} />
        </div>
        <span className="dme-reward-label">✨ PRÊMIO ESPECIAL</span>
      </>
    ) : (
      <div className="dme-reward-showcase">
        <span className="dme-reward-label">PRÊMIO DA TROCA</span>
        <CardItem card={troca.recompensaCarta} isEquipped={false} />
      </div>
    );
  }
  if (troca.recompensaPacote) {
    const packBox = (
      <div className="dme-pack-preview-box">
        <span className="dme-pack-icon">{troca.recompensaPacote.icone || '🥇'}</span>
        <strong>{troca.recompensaPacote.quantidade}x OURO</strong>
        <small>{variant === 'list' ? 'Aleatórias' : 'Cartas Aleatórias'}</small>
      </div>
    );
    return variant === 'list' ? (
      <>
        {packBox}
        <span className="dme-reward-label">🥇 PACOTE OURO</span>
      </>
    ) : (
      <div className="dme-reward-showcase">
        <span className="dme-reward-label">PRÊMIO DA TROCA</span>
        {packBox}
      </div>
    );
  }
  return null;
}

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
    return selectedTroca.slotTipos?.length > 0
      ? selectedTroca.slotTipos
      : SLOTS_PROFISSIONAIS_DEFAULT.slice(0, selectedTroca.slotsCount || 6);
  }, [selectedTroca]);

  const usedUids = useMemo(() => new Set(dmeSlots.filter(Boolean).map((c) => c.uid)), [dmeSlots]);

  const availableCards = useMemo(() => {
    const q = normStr(searchTerm);
    return (cartasDeposito || []).filter((c) => {
      if (usedUids.has(c.uid)) return false;
      const rar = normStr(c.raridade);
      if (isRarityMode) {
        if (rar !== 'bronze' && rar !== 'prata') return false;
        if (roleFilter !== 'todos' && rar !== roleFilter) return false;
      } else {
        if (!TIPOS_PROFISSIONAIS.has(c.tipo)) return false;
        if (roleFilter !== 'todos' && c.tipo !== roleFilter) return false;
      }
      if (!q) return true;
      return (
        normStr(c.nome).includes(q) ||
        normStr(c.tipoLabel).includes(q) ||
        (c.escolas || []).some((e) => normStr(e).includes(q))
      );
    });
  }, [cartasDeposito, usedUids, roleFilter, searchTerm, isRarityMode]);

  const evalResult = useMemo(
    () => (selectedTroca ? evaluateDmeLocal(selectedTroca, dmeSlots) : null),
    [selectedTroca, dmeSlots]
  );

  const handleSelectTroca = (troca) => {
    setSelectedTrocaId(troca.id);
    setDmeSlots(new Array(troca.slotsCount || 6).fill(null));
    setSearchTerm('');
    setRoleFilter('todos');
    setWonRewardCards([]);
  };

  const handleAddCardToMatchingSlot = (card) => {
    if (!card || usedUids.has(card.uid)) return;
    setDmeSlots((prev) => {
      const targetIdx = isRarityMode
        ? slotDefs.findIndex((s, idx) => s.raridade === normStr(card.raridade) && !prev[idx])
        : slotDefs.findIndex((s) => s.tipo === card.tipo);
      if (targetIdx === -1) return prev;
      const next = [...prev];
      next[targetIdx] = card;
      return next;
    });
  };

  const handleRemoveFromSlot = (slotIdx) => {
    setDmeSlots((prev) => prev.map((c, i) => (i === slotIdx ? null : c)));
  };

  const handleDropOnSlot = (e, slotIdx) => {
    e.preventDefault();
    try {
      const raw = e.dataTransfer.getData('application/json');
      if (!raw) return;
      const card = JSON.parse(raw);
      const slotDef = slotDefs[slotIdx];
      const compatible = isRarityMode
        ? !slotDef?.raridade || normStr(card.raridade) === slotDef.raridade
        : !slotDef?.tipo || card.tipo === slotDef.tipo;
      if (!compatible || usedUids.has(card.uid)) return;
      setDmeSlots((prev) => prev.map((c, i) => (i === slotIdx ? card : c)));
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

  const qtdDeposito = (cartasDeposito || []).length;

  return (
    <div className="deposito-shell">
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
          <button type="button" className="btn-action btn-back-deposito" onClick={onBackToDeposito}>
            📦 Meu Depósito ({qtdDeposito})
          </button>
          {qtdDeposito > 0 && (
            <button type="button" className="btn-nav-apuracao" onClick={onStartPlaying}>
              🎭 Jogar com Minhas Cartas
            </button>
          )}
          <button type="button" className="btn-action btn-clear-deck" onClick={onLogout}>
            🚪 Sair
          </button>
        </div>
      </header>

      {!selectedTroca ? (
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
                    <DmeRewardPreview troca={troca} variant="list" />
                  </div>

                  <div className="dme-option-body">
                    <div className="dme-option-top-row">
                      <span className="dme-pill-tag">DME • {troca.slotsCount} CARTAS</span>
                      {troca.concluida && (
                        <span className="dme-done-badge">✅ Concluída {troca.vezesConcluida}x</span>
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
      ) : (
        <main className="dme-builder-layout">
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
                <div className="dme-empty-box">Nenhuma carta disponível com este filtro.</div>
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

              <DmeRewardPreview troca={selectedTroca} variant="builder" />
            </div>

            <div className={`dme-slots-grid ${isRarityMode ? 'dme-slots-grid-10' : ''}`}>
              {slotDefs.map((slotDef, idx) => {
                const card = dmeSlots[idx] || null;
                const bonusInfo = !isRarityMode && card ? evalResult?.bonusByUid?.[card.uid] : null;
                const filterTarget = isRarityMode ? slotDef.raridade : slotDef.tipo;
                return (
                  <div
                    key={slotDef.slotKey || slotDef.tipo || idx}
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
                        {bonusInfo?.bonusTotal > 0 && (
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
