import React, { useEffect } from 'react';
import { calculateNumericStylePoints } from '../utils/synergy';

const STYLE_VALUES = [-2, -1, 0, 1, 2];
const STYLE_LABELS = {
  '-2': '-2',
  '-1': '-1',
  '0': '0',
  '1': '+1',
  '2': '+2'
};

const ENERGY_EXAMPLES = [
  { val: -2, desc: 'Polo Esq. forte (-2)' },
  { val: -1, desc: 'Polo Esq. (-1)' },
  { val: 0, desc: 'Equilibrado (0)' },
  { val: 1, desc: 'Polo Dir. (+1)' },
  { val: 2, desc: 'Polo Dir. forte (+2)' }
];

const REWARD_TIERS = [
  { label: '1º Lugar (Campeã)', cards: 15, detail: '4B • 4P • 6O • ✨1 Esp.', pct: 100, cls: 'tier-gold' },
  { label: '2º – 3º (Pódio)', cards: 13, detail: '4B • 4P • 5O', pct: 87, cls: 'tier-silver' },
  { label: '4º – 6º (Campeãs)', cards: 11, detail: '3B • 3P • 5O', pct: 73, cls: 'tier-bronze' },
  { label: '7º – 10º (Especial)', cards: 10, detail: '4B • 4P • 2O', pct: 67, cls: 'tier-blue' },
  { label: '11º – 12º (Acesso)', cards: 10, detail: '5B • 5P', pct: 67, cls: 'tier-muted' }
];

function MiniEnergyBar({ value }) {
  return (
    <div className="style-energy-bar guide-energy-bar" aria-hidden="true">
      {STYLE_VALUES.map((seg) => {
        const isLit =
          value === 0
            ? seg === 0
            : value > 0
            ? seg >= 0 && seg <= value
            : seg <= 0 && seg >= value;
        return (
          <span
            key={seg}
            className={`style-energy-seg ${isLit ? 'seg-lit' : 'seg-off'}`}
          />
        );
      })}
    </div>
  );
}

/**
 * Modal ilustrado "Explicando o Jogo" acessível a partir da página do Depósito.
 */
export default function GameGuideModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="guide-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      onClick={onClose}
    >
      <div className="guide-modal-card" onClick={(e) => e.stopPropagation()}>
        <header className="guide-modal-header">
          <div>
            <h2 id="guide-modal-title" className="guide-modal-title">
              📘 Como Jogar — Ultimate Apoteose
            </h2>
            <p className="guide-modal-subtitle">
              Entenda como montar seu desfile, combinar sinergias, vencer a apuração e subir para o Grupo Especial.
            </p>
          </div>
          <button
            type="button"
            className="btn-guide-close"
            onClick={onClose}
            aria-label="Fechar explicação do jogo"
          >
            ✕
          </button>
        </header>

        <div className="guide-modal-body">
          {/* 1. Fluxo Geral do Jogo (Gráfico SVG) */}
          <section className="guide-section">
            <h3 className="guide-section-title">1. Como funciona o ciclo do jogo</h3>
            <p className="guide-text">
              Você começa no <strong>Grupo de Acesso</strong> com um Pacote Inicial de 19 cartas.
              Monte um deck de <strong>9 cartas</strong> na Marquês de Sapucaí, enfrente 11 escolas
              rivais na apuração dos 40 jurados e use as premiações e Trocas (DME) para montar uma
              super escola campeã.
            </p>

            <div className="guide-diagram-box">
              <svg
                className="guide-flow-svg"
                viewBox="0 0 680 116"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Fluxo do jogo em 4 etapas: Abrir Pacotes, Montar Deck, Desfile e Apuração, Prêmios e Trocas"
              >
                <defs>
                  <marker
                    id="guideArrow"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#b4831f" />
                  </marker>
                </defs>

                {/* Etapa 1 */}
                <rect x="6" y="14" width="146" height="88" rx="12" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
                <text x="79" y="42" textAnchor="middle" fontSize="20">📦</text>
                <text x="79" y="64" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#78350f">1. Abra Pacotes</text>
                <text x="79" y="81" textAnchor="middle" fontSize="9.5" fill="#64748b">Monte sua coleção</text>
                <text x="79" y="93" textAnchor="middle" fontSize="9.5" fill="#64748b">no Depósito</text>

                <line x1="154" y1="58" x2="176" y2="58" stroke="#b4831f" strokeWidth="2.5" markerEnd="url(#guideArrow)" />

                {/* Etapa 2 */}
                <rect x="180" y="14" width="146" height="88" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
                <text x="253" y="42" textAnchor="middle" fontSize="20">🎭</text>
                <text x="253" y="64" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e3a8a">2. Monte o Deck</text>
                <text x="253" y="81" textAnchor="middle" fontSize="9.5" fill="#64748b">9 espaços + sinergias</text>
                <text x="253" y="93" textAnchor="middle" fontSize="9.5" fill="#64748b">de escola e estilo</text>

                <line x1="328" y1="58" x2="350" y2="58" stroke="#b4831f" strokeWidth="2.5" markerEnd="url(#guideArrow)" />

                {/* Etapa 3 */}
                <rect x="354" y="14" width="146" height="88" rx="12" fill="#ecfdf5" stroke="#16a34a" strokeWidth="2" />
                <text x="427" y="42" textAnchor="middle" fontSize="20">🏆</text>
                <text x="427" y="64" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#14532d">3. Desfile &amp; Notas</text>
                <text x="427" y="81" textAnchor="middle" fontSize="9.5" fill="#64748b">10 quesitos × 4 jurados</text>
                <text x="427" y="93" textAnchor="middle" fontSize="9.5" fill="#64748b">(40 notas ao vivo)</text>

                <line x1="502" y1="58" x2="524" y2="58" stroke="#b4831f" strokeWidth="2.5" markerEnd="url(#guideArrow)" />

                {/* Etapa 4 */}
                <rect x="528" y="14" width="146" height="88" rx="12" fill="#faf5ff" stroke="#9333ea" strokeWidth="2" />
                <text x="601" y="42" textAnchor="middle" fontSize="20">✨</text>
                <text x="601" y="64" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#6b21a8">4. Prêmios &amp; DME</text>
                <text x="601" y="81" textAnchor="middle" fontSize="9.5" fill="#64748b">Novos pacotes, trocas</text>
                <text x="601" y="93" textAnchor="middle" fontSize="9.5" fill="#64748b">e Estandarte de Ouro</text>
              </svg>
            </div>
          </section>

          {/* 2. Raridades, Usos e Regra da Carta Especial */}
          <section className="guide-section">
            <h3 className="guide-section-title">2. Cartas, raridades e limite de usos</h3>
            <p className="guide-text">
              Cada carta tem um contador de <strong>Usos</strong> no verso (clique em <strong>↻</strong> na carta
              para virar). Ao iniciar um desfile, as 9 cartas do deck consomem 1 uso:
            </p>
            <div className="guide-rarity-grid">
              <div className="guide-rarity-pill rar-bronze">
                <strong>🥉 Bronze / 🥈 Prata / 🥇 Ouro</strong>
                <span>Podem desfilar até <strong>2 vezes</strong> (2/2 usos)</span>
              </div>
              <div className="guide-rarity-pill rar-especial">
                <strong>✨ Especial (Lendárias)</strong>
                <span>
                  <strong>1 uso único</strong> • máx. <strong>1 por deck</strong> • concede{' '}
                  <strong>+1 bônus extra</strong> em cada sinergia positiva!
                </span>
              </div>
            </div>
          </section>

          {/* 3. Sinergias de Escola e Barra de Energia de Estilo */}
          <section className="guide-section">
            <h3 className="guide-section-title">3. Sinergias de escola e barra de estilos</h3>
            <p className="guide-text">
              O <strong>Geral</strong> de cada profissional (máximo <strong>100</strong>) sobe ou desce conforme a
              combinação do seu deck:
            </p>
            <ul className="guide-bullets">
              <li>
                <strong>Sinergia de Escola:</strong> cada outra carta no deck com uma escola em comum dá{' '}
                <strong>+1 no Geral</strong> (ou <strong>+2</strong> se a parceira for ✨ Especial).{' '}
                <em>Samba só bonifica o Intérprete; Enredo só bonifica o Carnavalesco.</em>
              </li>
              <li>
                <strong>Sinergia de Estilo:</strong> Carnavalesco combina estilos com <strong>Escola</strong> e{' '}
                <strong>Enredo</strong>; Intérprete combina estilo com <strong>Samba-Enredo</strong>.
              </li>
            </ul>

            <div className="guide-two-col">
              {/* Legenda visual das barras de 5 segmentos */}
              <div className="guide-subcard">
                <h4 className="guide-subcard-title">Como ler a barra de energia</h4>
                <div className="guide-energy-legend">
                  {ENERGY_EXAMPLES.map(({ val, desc }) => (
                    <div key={val} className="guide-energy-item">
                      <MiniEnergyBar value={val} />
                      <span className="guide-energy-caption">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Matriz 5x5 de Pontos */}
              <div className="guide-subcard">
                <h4 className="guide-subcard-title">Matriz de bônus / conflito (5×5)</h4>
                <table className="guide-synergy-matrix" aria-label="Matriz 5 por 5 de sinergia de estilo">
                  <thead>
                    <tr>
                      <th>A \ B</th>
                      {STYLE_VALUES.map((v) => (
                        <th key={v}>{STYLE_LABELS[String(v)]}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {STYLE_VALUES.map((rowVal) => (
                      <tr key={rowVal}>
                        <th>{STYLE_LABELS[String(rowVal)]}</th>
                        {STYLE_VALUES.map((colVal) => {
                          const pts = calculateNumericStylePoints(rowVal, colVal);
                          const cls =
                            pts >= 3
                              ? 'mat-pos-3'
                              : pts === 2
                              ? 'mat-pos-2'
                              : pts === 1
                              ? 'mat-pos-1'
                              : pts === -1
                              ? 'mat-neg-1'
                              : pts === -2
                              ? 'mat-neg-2'
                              : 'mat-neg-3';
                          return (
                            <td key={colVal} className={cls}>
                              {pts > 0 ? `+${pts}` : pts}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="guide-matrix-note">
                  Cartas <strong>Equilibradas (0)</strong> sempre somam <strong>+2</strong> com qualquer estilo!
                </p>
              </div>
            </div>
          </section>

          {/* 4. Apuração, Divisões e Premiação */}
          <section className="guide-section">
            <h3 className="guide-section-title">4. Divisões, apuração e premiação por colocação</h3>
            <div className="guide-two-col">
              {/* Gráfico de barras de premiação */}
              <div className="guide-subcard">
                <h4 className="guide-subcard-title">Cartas ganhas por colocação</h4>
                <div className="guide-bar-chart">
                  {REWARD_TIERS.map((tier) => (
                    <div key={tier.label} className="guide-bar-row">
                      <div className="guide-bar-meta">
                        <span className="guide-bar-label">{tier.label}</span>
                        <span className="guide-bar-detail">{tier.detail}</span>
                      </div>
                      <div className="guide-bar-track">
                        <div
                          className={`guide-bar-fill ${tier.cls}`}
                          style={{ width: `${tier.pct}%` }}
                        >
                          {tier.cards} cartas
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Acesso, Rebaixamento e Estandarte */}
              <div className="guide-subcard">
                <h4 className="guide-subcard-title">Acesso, Rebaixamento &amp; Estandarte</h4>
                <div className="guide-division-cards">
                  <div className="guide-div-box div-up">
                    <strong>⬆️ Acesso ao Grupo Especial</strong>
                    <p>Termine em <strong>1º lugar</strong> no Grupo de Acesso para subir de divisão.</p>
                  </div>
                  <div className="guide-div-box div-down">
                    <strong>⬇️ Rebaixamento</strong>
                    <p>No Grupo Especial, <strong>11º e 12º lugares</strong> caem de volta para o Grupo de Acesso.</p>
                  </div>
                  <div className="guide-div-box div-estandarte">
                    <strong>🏅 Estandarte de Ouro</strong>
                    <p>
                      Ao fim da apuração são sorteados 7 prêmios. Cada Estandarte vencido rende{' '}
                      <strong>+1 Pacote Especial</strong>!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <footer className="guide-modal-footer">
          <button type="button" className="btn-nav-apuracao" onClick={onClose}>
            ✅ Entendi, fechar
          </button>
        </footer>
      </div>
    </div>
  );
}
