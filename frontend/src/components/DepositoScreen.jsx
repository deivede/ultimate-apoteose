import React, { useState, useMemo } from 'react';
import CardItem from './CardItem';
import GameGuideModal from './GameGuideModal';

const RARIDADE_ORDER = ['especial', 'ouro', 'prata', 'bronze'];
const RARIDADE_META = {
  especial: { label: 'Especial', icon: '✨', cls: 'rar-especial' },
  ouro: { label: 'Ouro', icon: '🥇', cls: 'rar-ouro' },
  prata: { label: 'Prata', icon: '🥈', cls: 'rar-prata' },
  bronze: { label: 'Bronze', icon: '🥉', cls: 'rar-bronze' }
};

const PACOTE_CHIPS = {
  inicial: ['Pelo menos 2 de cada categoria', '🥉 7 Bronzes', '🥈 7 Pratas', '🥇 5 Ouros'],
  premio_1: ['15 cartas aleatórias', '🥉 4 Bronzes', '🥈 4 Pratas', '🥇 6 Ouros', '✨ 1 Especial'],
  premio_2_3: ['13 cartas aleatórias', '🥉 4 Bronzes', '🥈 4 Pratas', '🥇 5 Ouros'],
  premio_4_6: ['11 cartas aleatórias', '🥉 3 Bronzes', '🥈 3 Pratas', '🥇 5 Ouros'],
  premio_7_10: ['10 cartas aleatórias', '🥉 4 Bronzes', '🥈 4 Pratas', '🥇 2 Ouros'],
  premio_11_12: ['10 cartas aleatórias', '🥉 5 Bronzes', '🥈 5 Pratas'],
  premio_estandarte: ['1 carta aleatória', '✨ 1 Especial']
};

/**
 * Tela do Depósito de Cartas do jogador logado.
 * - Exibe todos os pacotes fechados (Pacote Inicial e Pacotes de Premiação por colocação).
 * - Após abrir os pacotes, exibe toda a coleção do jogador, resumo de raridades,
 *   conquistas e o botão para entrar no jogo usando apenas suas cartas.
 */
export default function DepositoScreen({
  depositoData,
  slotsConfig,
  onOpenPack,
  onStartPlaying,
  onOpenTrocas,
  onOpenGuide,
  onResetAccount,
  resettingAccount = false,
  onLogout,
  openingPackId,
  isMobile = false
}) {
  const [selectedType, setSelectedType] = useState('todas');
  const [selectedRarity, setSelectedRarity] = useState('todas');
  const [lastOpenedInfo, setLastOpenedInfo] = useState(null);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const jogador = depositoData?.jogador;
  const cartas = depositoData?.cartas || [];
  const pacotes = depositoData?.pacotes || [];
  const conquistas = depositoData?.conquistas || [];
  const resumo = depositoData?.resumoConquistas || {
    totalDesfiles: 0,
    titulos: 0,
    melhorPosicao: null,
    totalEstandartesOuro: 0
  };

  const pacotesPendentes = pacotes.filter((p) => !p.aberto);

  // Contagem por raridade das cartas atualmente no depósito
  const rarityCounts = useMemo(() => {
    const counts = { bronze: 0, prata: 0, ouro: 0, especial: 0 };
    cartas.forEach((c) => {
      const r = String(c.raridade || 'bronze').toLowerCase();
      if (counts[r] !== undefined) counts[r] += 1;
    });
    return counts;
  }, [cartas]);

  const filteredCartas = useMemo(() => {
    return cartas.filter((c) => {
      if (selectedType !== 'todas' && c.tipo !== selectedType) return false;
      const r = String(c.raridade || 'bronze').toLowerCase();
      if (selectedRarity !== 'todas' && r !== selectedRarity) return false;
      return true;
    });
  }, [cartas, selectedType, selectedRarity]);

  const handleOpenPackClick = async (pacote) => {
    const abertas = await onOpenPack(pacote);
    if (Array.isArray(abertas) && abertas.length > 0) {
      setLastOpenedInfo({ titulo: pacote.titulo, cartas: abertas });
    }
  };

  const handleConfirmReset = async () => {
    if (!onResetAccount) return;
    const ok = await onResetAccount();
    if (ok) {
      setLastOpenedInfo(null);
      setSelectedType('todas');
      setSelectedRarity('todas');
      setConfirmingReset(false);
    }
  };

  return (
    <div className="deposito-shell">
      {/* Navbar do Depósito */}
      <header className="game-navbar">
        <div className="nav-brand">
          <span className="brand-logo">🎭</span>
          <div className="brand-titles">
            <h1 className="brand-name">ULTIMATE APOTEOSE</h1>
            <span className="brand-tagline">
              Depósito de Cartas • {jogador?.nomeExibicao || jogador?.username} •{' '}
              <strong
                className={`divisao-inline-tag ${
                  resumo.divisao === 'grupo_especial' ? 'divisao-especial' : 'divisao-acesso'
                }`}
              >
                {resumo.divisao === 'grupo_especial' ? '👑 Grupo Especial' : '🥈 Grupo de Acesso'}
              </strong>
            </span>
          </div>
        </div>

        <div className="nav-controls">
          <button
            type="button"
            className="btn-nav-action btn-guide-jogo"
            onClick={() => (onOpenGuide ? onOpenGuide() : setIsGuideOpen(true))}
            title="Entenda como funcionam as cartas, sinergias, apuração e premiações"
          >
            📘 Como Jogar
          </button>
          {onOpenTrocas && (
            <button
              type="button"
              className="btn-nav-action"
              onClick={onOpenTrocas}
            >
              🔄 Trocas (DME)
            </button>
          )}
          {cartas.length > 0 && (
            <button
              type="button"
              className="btn-nav-apuracao"
              onClick={onStartPlaying}
            >
              🎭 Jogar
            </button>
          )}
          {onResetAccount &&
            (confirmingReset ? (
              <div className="reset-confirm-group" role="group" aria-label="Confirmar reset">
                <span className="reset-confirm-label">Resetar tudo?</span>
                <button
                  type="button"
                  className="btn-action btn-reset-confirm"
                  onClick={handleConfirmReset}
                  disabled={resettingAccount}
                >
                  {resettingAccount ? '⏳ Resetando...' : 'Confirmar'}
                </button>
                <button
                  type="button"
                  className="btn-action btn-reset-cancel"
                  onClick={() => setConfirmingReset(false)}
                  disabled={resettingAccount}
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn-action btn-reset-account"
                onClick={() => setConfirmingReset(true)}
                disabled={resettingAccount}
                title="Resetar todas as cartas e histórico de desfiles"
              >
                ♻️ Resetar
              </button>
            ))}
          <button
            type="button"
            className="btn-action btn-clear-deck"
            onClick={onLogout}
          >
            🚪 Sair
          </button>
        </div>
      </header>

      <main className="deposito-main">
        {/* Painel de Resumo e Conquistas do Jogador (Desktop no topo; no Mobile fica compacto embaixo junto ao histórico) */}
        {!isMobile && (
          <section className="deposito-stats-strip">
            <div className="dep-stat-card">
              <span className="dep-stat-label">Minhas Cartas</span>
              <strong className="dep-stat-val">{cartas.length}</strong>
            </div>
            <div className="dep-stat-card">
              <span className="dep-stat-label">Desfiles Disputados</span>
              <strong className="dep-stat-val">{resumo.totalDesfiles}</strong>
            </div>
            <div className="dep-stat-card">
              <span className="dep-stat-label">Títulos (1º Lugar)</span>
              <strong className="dep-stat-val">🏆 {resumo.titulos}</strong>
            </div>
            <div className="dep-stat-card">
              <span className="dep-stat-label">Melhor Colocação</span>
              <strong className="dep-stat-val">
                {resumo.melhorPosicao ? `${resumo.melhorPosicao}º Lugar` : '—'}
              </strong>
            </div>
            <div className="dep-stat-card">
              <span className="dep-stat-label">Estandartes de Ouro</span>
              <strong className="dep-stat-val">🏅 {resumo.totalEstandartesOuro}</strong>
            </div>
          </section>
        )}

        {/* Seção de Pacotes Disponíveis para Abertura (Inicial e Premiações de Desfile) */}
        {pacotesPendentes.length > 0 && (
          <section className="starter-pack-showcase">
            {pacotesPendentes.map((pacote) => {
              const chips = PACOTE_CHIPS[pacote.tipoPacote] || [];
              const isOpeningThis = openingPackId === pacote.id;
              return (
                <div key={pacote.id} className="starter-pack-card">
                  <div className="starter-pack-glow">
                    {pacote.tipoPacote === 'premio_1'
                      ? '🏆'
                      : pacote.tipoPacote === 'premio_estandarte'
                      ? '🏅'
                      : '🎁'}
                  </div>
                  <div className="starter-pack-info">
                    <span className="starter-pack-badge">
                      {pacote.tipoPacote === 'inicial'
                        ? 'PACOTE INICIAL NO DEPÓSITO'
                        : pacote.tipoPacote === 'premio_estandarte'
                        ? 'PRÊMIO ESTANDARTE DE OURO'
                        : 'PREMIAÇÃO DE DESFILE DISPONÍVEL'}
                    </span>
                    <h2>{pacote.titulo}</h2>
                    <p>{pacote.descricao}</p>
                    {chips.length > 0 && (
                      <div className="starter-pack-breakdown">
                        {chips.map((label, idx) => (
                          <span key={idx} className="sp-chip">
                            {label}
                          </span>
                        ))}
                      </div>
                    )}
                    <button
                      type="button"
                      className="btn-open-starter-pack"
                      onClick={() => handleOpenPackClick(pacote)}
                      disabled={openingPackId !== null}
                    >
                      {isOpeningThis
                        ? '✨ Abrindo Pacote...'
                        : `🎁 Abrir ${pacote.titulo}`}
                    </button>
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* Banner de boas-vindas logo após abrir um pacote */}
        {lastOpenedInfo && (
          <div className="pack-opened-banner">
            <div>
              <strong>🎉 {lastOpenedInfo.titulo} aberto com sucesso!</strong> Você recebeu{' '}
              <strong>{lastOpenedInfo.cartas.length} cartas</strong> no seu depósito!
            </div>
            <button
              type="button"
              className="btn-nav-apuracao"
              onClick={onStartPlaying}
            >
              🎭 Montar Meu Desfile Agora
            </button>
          </div>
        )}

        {/* Coleção de Cartas do Jogador */}
        <section className="deposito-collection-section">
          <div className="deposito-collection-header">
            <div>
              <h2>📦 Meu Depósito de Cartas ({cartas.length})</h2>
              <p>
                {cartas.length === 0
                  ? 'Seu depósito está vazio. Abra o Pacote Inicial acima para receber suas primeiras 19 cartas!'
                  : 'Você joga exclusivamente com as cartas do seu depósito. Futuros pacotes serão conquistados com boas colocações.'}
              </p>
            </div>

            {cartas.length > 0 && (
              <div className="deposito-rarity-summary">
                {RARIDADE_ORDER.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`rarity-filter-pill ${RARIDADE_META[r].cls} ${
                      selectedRarity === r ? 'active' : ''
                    }`}
                    onClick={() =>
                      setSelectedRarity((prev) => (prev === r ? 'todas' : r))
                    }
                  >
                    {RARIDADE_META[r].icon} {RARIDADE_META[r].label}: {rarityCounts[r]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {cartas.length > 0 && (
            <>
              <div className="deposito-type-tabs">
                <button
                  type="button"
                  className={`cat-tab ${selectedType === 'todas' ? 'cat-tab-active' : ''}`}
                  onClick={() => setSelectedType('todas')}
                >
                  ✨ Todas ({cartas.length})
                </button>
                {slotsConfig.map((slot) => {
                  const count = cartas.filter((c) => c.tipo === slot.tipo).length;
                  return (
                    <button
                      key={slot.tipo}
                      type="button"
                      className={`cat-tab ${selectedType === slot.tipo ? 'cat-tab-active' : ''}`}
                      onClick={() => setSelectedType(slot.tipo)}
                    >
                      {slot.icone} {slot.tipoLabel}{' '}
                      <span className="tab-count">{count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="deposito-cards-grid">
                {filteredCartas.map((card) => (
                  <CardItem key={card.uid} card={card} isEquipped={false} />
                ))}
              </div>
            </>
          )}
        </section>

        {/* Histórico de Conquistas (no Mobile, combinado com o painel compacto de resumo embaixo) */}
        {isMobile ? (
          <section className="deposito-history-section deposito-mobile-summary-card">
            <h3>🏆 Resumo &amp; Histórico de Conquistas</h3>
            <div className="mobile-compact-stats-grid">
              <div className="mobile-mini-stat">
                <span className="mobile-mini-stat-label">Cartas</span>
                <strong className="mobile-mini-stat-val">{cartas.length}</strong>
              </div>
              <div className="mobile-mini-stat">
                <span className="mobile-mini-stat-label">Desfiles</span>
                <strong className="mobile-mini-stat-val">{resumo.totalDesfiles}</strong>
              </div>
              <div className="mobile-mini-stat">
                <span className="mobile-mini-stat-label">Títulos</span>
                <strong className="mobile-mini-stat-val">🏆 {resumo.titulos}</strong>
              </div>
              <div className="mobile-mini-stat">
                <span className="mobile-mini-stat-label">Melhor</span>
                <strong className="mobile-mini-stat-val">
                  {resumo.melhorPosicao ? `${resumo.melhorPosicao}º` : '—'}
                </strong>
              </div>
              <div className="mobile-mini-stat">
                <span className="mobile-mini-stat-label">Estandartes</span>
                <strong className="mobile-mini-stat-val">🏅 {resumo.totalEstandartesOuro}</strong>
              </div>
            </div>

            {conquistas.length > 0 ? (
              <div className="deposito-history-list">
                {conquistas.slice(0, 15).map((item) => {
                  const isEsp = item.divisao === 'grupo_especial';
                  return (
                    <div key={item.id} className="history-item-row">
                      <span className={`pos-badge pos-${item.posicao}`}>
                        {item.posicao}º Lugar
                      </span>
                      <span
                        className={`divisao-inline-tag ${
                          isEsp ? 'divisao-especial' : 'divisao-acesso'
                        }`}
                      >
                        {isEsp ? '👑 Especial' : '🥈 Acesso'}
                      </span>
                      <strong>{item.escolaNome}</strong>
                      <span>{Number(item.pontuacaoTotal).toFixed(1)} pts</span>
                      <span>🏅 {item.estandartesOuro} Estandarte(s)</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="mobile-history-empty">
                Nenhum desfile disputado ainda. Monte seu deck e entre na Sapucaí!
              </p>
            )}
          </section>
        ) : (
          conquistas.length > 0 && (
            <section className="deposito-history-section">
              <h3>🏆 Histórico de Conquistas</h3>
              <div className="deposito-history-list">
                {conquistas.slice(0, 15).map((item) => {
                  const isEsp = item.divisao === 'grupo_especial';
                  return (
                    <div key={item.id} className="history-item-row">
                      <span className={`pos-badge pos-${item.posicao}`}>
                        {item.posicao}º Lugar
                      </span>
                      <span
                        className={`divisao-inline-tag ${
                          isEsp ? 'divisao-especial' : 'divisao-acesso'
                        }`}
                      >
                        {isEsp ? '👑 Especial' : '🥈 Acesso'}
                      </span>
                      <strong>{item.escolaNome}</strong>
                      <span>{Number(item.pontuacaoTotal).toFixed(1)} pts</span>
                      <span>🏅 {item.estandartesOuro} Estandarte(s)</span>
                    </div>
                  );
                })}
              </div>
            </section>
          )
        )}
      </main>

      {!onOpenGuide && (
        <GameGuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
      )}
    </div>
  );
}
