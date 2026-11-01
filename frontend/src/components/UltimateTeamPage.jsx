import React, { useState } from 'react';
import UltimateCard from './UltimateCard';
import { FUT_CARDS, SQUAD_POSITIONS } from '../data/futCardsData';

export default function UltimateTeamPage({ onBackToAssembly }) {
  const [activeTab, setActiveTab] = useState('squad'); // 'squad', 'gallery', 'packs'
  const [filterType, setFilterType] = useState('all');
  const [selectedCard, setSelectedCard] = useState(FUT_CARDS[0]);
  const [isPackOpening, setIsPackOpening] = useState(false);
  const [openedCard, setOpenedCard] = useState(null);

  // Escalação tática do Ultimate Squad: mapeia cada posição para uma carta
  const [squadLineup, setSquadLineup] = useState({
    carnavalesco: FUT_CARDS.find((c) => c.id === 'fut_carn_1'),
    coreografo: FUT_CARDS.find((c) => c.id === 'fut_core_1'),
    casal_ms_pb: FUT_CARDS.find((c) => c.id === 'fut_casal_1'),
    diretor_harmonia: FUT_CARDS.find((c) => c.id === 'fut_harm_1'),
    interprete: FUT_CARDS.find((c) => c.id === 'fut_int_1'),
    mestre_bateria: FUT_CARDS.find((c) => c.id === 'fut_bat_1')
  });

  // Cálculo da classificação do esquadrão
  const lineupArray = Object.values(squadLineup).filter(Boolean);
  const squadRating = Math.round(
    lineupArray.reduce((acc, c) => acc + c.rating, 0) / (lineupArray.length || 1)
  );
  const squadChemistry = lineupArray.reduce((acc, c) => acc + c.chemistry, 0);
  const maxChemistry = 33; // estilo EA FC 33 pontos

  const filteredCards = FUT_CARDS.filter((card) => {
    if (filterType === 'all') return true;
    return card.cardType === filterType;
  });

  const handleOpenPack = () => {
    setIsPackOpening(true);
    setOpenedCard(null);

    setTimeout(() => {
      // Sorteia uma carta
      const randomIndex = Math.floor(Math.random() * FUT_CARDS.length);
      const chosen = FUT_CARDS[randomIndex];
      setOpenedCard(chosen);
      setIsPackOpening(false);
    }, 2200);
  };

  return (
    <div className="ea-fut-page">
      {/* Top Bar EA FC Header */}
      <header className="ea-fut-header">
        <div className="ea-brand-group">
          <div className="ea-logo-badge">
            <span className="ea-sports">EA SPORTS</span>
            <span className="ea-title">CARNAVAL FC</span>
            <span className="ea-sub">ULTIMATE TEAM</span>
          </div>

          <div className="ea-squad-stats-bar">
            {/* OVR do Esquadrão */}
            <div className="ea-squad-stat">
              <span className="ea-stat-number">{squadRating}</span>
              <span className="ea-stat-tag">CLASSIFICAÇÃO</span>
            </div>

            {/* Química */}
            <div className="ea-squad-stat chem">
              <div className="chem-diamonds-row">
                <span className="ea-stat-number">{Math.min(maxChemistry, squadChemistry * 2)}</span>
                <span className="chem-icon">◆◆◆</span>
              </div>
              <span className="ea-stat-tag">QUÍMICA 33/33</span>
            </div>

            {/* Moedas */}
            <div className="ea-coins-pill">
              <span className="coin-symbol">🪙</span>
              <span className="coin-amount">1.850.000</span>
            </div>
          </div>
        </div>

        {/* Navegação entre Abas do Modo EA FC e Retorno */}
        <div className="ea-nav-controls">
          <nav className="ea-tabs">
            <button
              type="button"
              className={`ea-tab-btn ${activeTab === 'squad' ? 'active' : ''}`}
              onClick={() => setActiveTab('squad')}
            >
              ⚽ Formação Tática
            </button>
            <button
              type="button"
              className={`ea-tab-btn ${activeTab === 'gallery' ? 'active' : ''}`}
              onClick={() => setActiveTab('gallery')}
            >
              🃏 Galeria de Cartas
            </button>
            <button
              type="button"
              className={`ea-tab-btn ${activeTab === 'packs' ? 'active' : ''}`}
              onClick={() => setActiveTab('packs')}
            >
              🎁 Abrir Pacotes
            </button>
          </nav>

          <button
            type="button"
            className="ea-btn-back"
            onClick={onBackToAssembly}
            title="Voltar à tela de montagem do jogo"
          >
            ← Voltar para a Montagem
          </button>
        </div>
      </header>

      {/* Conteúdo Principal conforme a Aba */}
      <main className="ea-fut-main">
        {/* ================= ABA 1: FORMAÇÃO TÁTICA (PITCH VIEW) ================= */}
        {activeTab === 'squad' && (
          <div className="ea-squad-view">
            <div className="ea-pitch-container">
              {/* Linhas de marcação da Passarela / Campo */}
              <div className="ea-pitch-turf">
                <div className="pitch-center-circle"></div>
                <div className="pitch-half-line"></div>
                <div className="pitch-penalty-box top"></div>
                <div className="pitch-penalty-box bottom"></div>

                {/* Linhas de Química Verde Fluorescente entre as Posições */}
                <svg className="ea-chem-lines-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <line x1="20" y1="35" x2="20" y2="70" stroke="#10b981" strokeWidth="1" strokeDasharray="2 1" />
                  <line x1="20" y1="35" x2="50" y2="25" stroke="#10b981" strokeWidth="1.2" />
                  <line x1="50" y1="25" x2="80" y2="35" stroke="#10b981" strokeWidth="1.2" />
                  <line x1="20" y1="70" x2="50" y2="75" stroke="#10b981" strokeWidth="1.2" />
                  <line x1="50" y1="75" x2="80" y2="70" stroke="#10b981" strokeWidth="1.2" />
                  <line x1="80" y1="35" x2="80" y2="70" stroke="#10b981" strokeWidth="1.5" />
                  <line x1="50" y1="25" x2="50" y2="75" stroke="#10b981" strokeWidth="1" strokeDasharray="3 2" />
                </svg>

                {/* Cartas Posicionadas na Passarela Tática */}
                {SQUAD_POSITIONS.map((pos) => {
                  const card = squadLineup[pos.id];

                  return (
                    <div
                      key={pos.id}
                      className="pitch-card-slot"
                      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    >
                      {card ? (
                        <div className="pitch-card-wrap">
                          <UltimateCard
                            card={card}
                            size="small"
                            onClick={() => setSelectedCard(card)}
                          />
                          <span className="pitch-card-pos-tag">{pos.position}</span>
                        </div>
                      ) : (
                        <div className="pitch-empty-slot">
                          <span className="slot-pos-badge">{pos.position}</span>
                          <span className="slot-pos-name">{pos.label}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Painel Lateral: Detalhes do Jogador Selecionado no Campo */}
            {selectedCard && (
              <div className="ea-squad-sidebar">
                <div className="sidebar-card-preview">
                  <UltimateCard card={selectedCard} size="medium" />
                </div>

                <div className="sidebar-card-details">
                  <div className="sidebar-header">
                    <span className="sidebar-badge">{selectedCard.rarityLabel}</span>
                    <h3>{selectedCard.fullName}</h3>
                    <p className="sidebar-school">
                      {selectedCard.schoolName} • {selectedCard.nation}
                    </p>
                  </div>

                  <div className="sidebar-playstyle-box">
                    <div className="ps-title">
                      <span>★</span> {selectedCard.playStyle}
                    </div>
                    <p className="ps-desc">{selectedCard.playStyleDesc}</p>
                  </div>

                  <div className="sidebar-stats-full">
                    <h4>Atributos Oficiais de Carnaval</h4>
                    <div className="sidebar-stats-bars">
                      {selectedCard.stats.map((s) => (
                        <div key={s.label} className="stat-bar-row">
                          <div className="stat-bar-header">
                            <span>{s.name} ({s.label})</span>
                            <strong>{s.val}</strong>
                          </div>
                          <div className="stat-bar-track">
                            <div
                              className="stat-bar-fill"
                              style={{ width: `${s.val}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="sidebar-bio">
                    <p>"{selectedCard.bio}"</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= ABA 2: GALERIA DE CARTAS ULTIMATE TEAM ================= */}
        {activeTab === 'gallery' && (
          <div className="ea-gallery-view">
            <div className="gallery-toolbar">
              <div className="gallery-title-group">
                <h2>Galeria Oficial de Cartas</h2>
                <p>Coleção de lendas, destaques da Sapucaí e estrelas das agremiações</p>
              </div>

              {/* Filtros por Estilo de Cartão FUT */}
              <div className="gallery-filter-pills">
                <button
                  type="button"
                  className={`ea-pill ${filterType === 'all' ? 'active' : ''}`}
                  onClick={() => setFilterType('all')}
                >
                  Todas ({FUT_CARDS.length})
                </button>
                <button
                  type="button"
                  className={`ea-pill icon ${filterType === 'icon' ? 'active' : ''}`}
                  onClick={() => setFilterType('icon')}
                >
                  👑 Ícones Prime
                </button>
                <button
                  type="button"
                  className={`ea-pill totw ${filterType === 'totw' ? 'active' : ''}`}
                  onClick={() => setFilterType('totw')}
                >
                  ⚡ Destaque Sapucaí
                </button>
                <button
                  type="button"
                  className={`ea-pill hero ${filterType === 'hero' ? 'active' : ''}`}
                  onClick={() => setFilterType('hero')}
                >
                  🛡️ Heróis do Samba
                </button>
                <button
                  type="button"
                  className={`ea-pill gold ${filterType === 'gold_rare' ? 'active' : ''}`}
                  onClick={() => setFilterType('gold_rare')}
                >
                  ✨ Ouro Raro
                </button>
              </div>
            </div>

            {/* Grid 3D de Cartas */}
            <div className="ea-cards-grid">
              {filteredCards.map((card) => (
                <div key={card.id} className="grid-card-cell">
                  <UltimateCard
                    card={card}
                    size="medium"
                    onClick={() => setSelectedCard(card)}
                  />
                  <div className="grid-card-meta">
                    <span className="grid-market-price">
                      🪙 {(card.cost / 1000).toFixed(0)}k Moedas
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= ABA 3: ABRIR PACOTES (PACK OPENING) ================= */}
        {activeTab === 'packs' && (
          <div className="ea-packs-view">
            <div className="pack-stage">
              {!openedCard && !isPackOpening && (
                <div className="pack-intro">
                  <div className="gold-pack-3d">
                    <div className="pack-glow"></div>
                    <div className="pack-foil">
                      <div className="pack-header-stamp">
                        <span>LIESA OFFICIAL</span>
                        <strong>PACOTE OURO RARO</strong>
                      </div>
                      <div className="pack-crest-art">⚜️</div>
                      <div className="pack-tag-guaranteed">
                        GARANTE 1 PROFISSIONAL 88+ OVR
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="ea-btn-open-pack"
                    onClick={handleOpenPack}
                  >
                    🎉 Abrir Pacote Ouro Especial (100k Moedas)
                  </button>
                </div>
              )}

              {isPackOpening && (
                <div className="pack-opening-animation">
                  <div className="pyro-flare"></div>
                  <div className="spotlight-beams"></div>
                  <div className="pack-exploding">
                    <span className="opening-label">RASGANDO O PACOTE...</span>
                    <h2 className="walkout-flare">💥 WALKOUT! LIESA ESPECIAL! 💥</h2>
                  </div>
                </div>
              )}

              {openedCard && !isPackOpening && (
                <div className="pack-reveal">
                  <div className="reveal-banner">
                    <span className="celebration-confetti">🎊</span>
                    <h2>CONTRATAÇÃO CONFIRMADA!</h2>
                    <span className="celebration-confetti">🎊</span>
                  </div>

                  <div className="reveal-card-highlight">
                    <UltimateCard card={openedCard} size="large" />
                  </div>

                  <div className="reveal-actions">
                    <button
                      type="button"
                      className="ea-btn-claim"
                      onClick={() => {
                        // Coloca no esquadrão se a posição coincidir
                        setSquadLineup((prev) => ({
                          ...prev,
                          [openedCard.role]: openedCard
                        }));
                        setActiveTab('squad');
                      }}
                    >
                      ✓ Enviar para o Esquadrão Titular
                    </button>
                    <button
                      type="button"
                      className="ea-btn-replay-pack"
                      onClick={() => setOpenedCard(null)}
                    >
                      ↺ Abrir Outro Pacote
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
