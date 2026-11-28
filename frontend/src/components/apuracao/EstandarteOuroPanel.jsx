import React from 'react';

const RARIDADE_LABEL = {
  ouro: { label: 'Ouro', icon: '🥇', cls: 'rar-ouro' },
  prata: { label: 'Prata', icon: '🥈', cls: 'rar-prata' },
  bronze: { label: 'Bronze', icon: '🥉', cls: 'rar-bronze' },
  comum: { label: 'Padrão', icon: '🎴', cls: 'rar-comum' }
};

/**
 * Painel de Premiação do Estandarte de Ouro exibido ao término da apuração.
 */
export default function EstandarteOuroPanel({ estandarteDeOuro, apuracaoConcluida }) {
  if (!apuracaoConcluida) {
    return (
      <div className="estandarte-locked-box">
        <span className="estandarte-locked-icon">🏅</span>
        <h3>Prêmio Estandarte de Ouro</h3>
        <p>
          Os vencedores das 7 categorias (Escola, Samba-Enredo, Enredo, Comissão de Frente,
          Mestre-Sala e Porta-Bandeira, Bateria e Intérprete) serão revelados assim que a
          apuração dos 10 quesitos terminar!
        </p>
      </div>
    );
  }

  const premios = estandarteDeOuro?.premios || [];
  const playerWins = premios.filter((p) => p.vencedor?.isPlayer).length;

  return (
    <div className="estandarte-panel">
      <div className="estandarte-banner">
        <div className="estandarte-banner-left">
          <span className="estandarte-trophy">🏅</span>
          <div>
            <h3 className="estandarte-title">PRÊMIO ESTANDARTE DE OURO</h3>
            <p className="estandarte-subtitle">
              Definido pela classificação das notas na apuração + raridade da carta (cartas{' '}
              <strong>Especiais</strong> não concorrem).
            </p>
          </div>
        </div>
        <div className="estandarte-player-score">
          <span className="estandarte-count-num">{playerWins}</span>
          <span className="estandarte-count-label">
            {playerWins === 1 ? 'Estandarte conquistado' : 'Estandartes conquistados'} por você
          </span>
        </div>
      </div>

      <div className="estandarte-cards-grid">
        {premios.map((premio) => {
          const v = premio.vencedor;
          const rarInfo = RARIDADE_LABEL[v?.raridadeNorm] || RARIDADE_LABEL.comum;

          return (
            <div
              key={premio.id}
              className={`estandarte-award-card ${v?.isPlayer ? 'award-player-won' : ''}`}
            >
              <div className="award-card-header">
                <span className="award-cat-icon">{premio.icone}</span>
                <span className="award-cat-name">{premio.nome}</span>
              </div>

              {v ? (
                <div className="award-card-body">
                  <div className="award-winner-school">
                    <strong>{v.escolaNome}</strong>
                    {v.isPlayer && <span className="award-you-tag">🎮 VOCÊ</span>}
                  </div>
                  <div className="award-winner-card-name">{v.cartaNome}</div>
                  <div className="award-meta-row">
                    <span className={`award-raridade-pill ${rarInfo.cls}`}>
                      {rarInfo.icon} {rarInfo.label}
                    </span>
                    <span className="award-rank-pill" title={`Quesito referência: ${premio.quesitoLabel}`}>
                      {v.posicaoNoQuesito}º em {premio.quesitoLabel} ({v.notaQuesito.toFixed(1)})
                    </span>
                  </div>
                </div>
              ) : (
                <div className="award-card-empty">
                  Nenhuma carta elegível nesta categoria (todas eram Especiais).
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
