import React from 'react';

function formatNotaTV(val) {
  if (val === null || val === undefined) return '';
  const n = Number(val);
  return n >= 9.99 ? '10' : n.toFixed(1);
}

/**
 * Quadro padrão de TV (12 Escolas x 4 Jurados + Total Acumulado) para o quesito selecionado.
 */
export default function TvQuesitoBoard({
  viewedQuesitoIdx,
  activeJuradoIdxForHeader,
  quesitoConfigAtual,
  nomeJuradoHeader,
  linhasQuadroTV
}) {
  return (
    <div className="tv-screen-stage">
      {/* Cabeçalho Superior Estilo TV: Nome do Quesito + Nome e Foto do Jurado */}
      <div className="tv-broadcast-header">
        <div className="tv-header-left-info">
          <span className="tv-quesito-counter">
            {viewedQuesitoIdx + 1}º QUESITO DE 10
          </span>
          <span className="tv-jurado-counter">
            {activeJuradoIdxForHeader + 1}º JURADO DE 4
          </span>
        </div>

        <div className="tv-header-right-juror">
          <div className="tv-quesito-and-juror">
            <h2 className="tv-quesito-title">
              {quesitoConfigAtual.nome.toUpperCase()}
            </h2>
            <span className="tv-juror-name">{nomeJuradoHeader}</span>
          </div>

          <div className="tv-juror-photo-frame">
            <svg viewBox="0 0 60 60" className="tv-juror-avatar-svg">
              <defs>
                <linearGradient id="jurorBg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
              </defs>
              <rect width="60" height="60" fill="url(#jurorBg)" />
              <circle cx="30" cy="23" r="11" fill="#e2e8f0" />
              <rect
                x="21" y="20" width="18" height="4" rx="1"
                fill="none" stroke="#1e293b" strokeWidth="1.5"
              />
              <path d="M12 58 C12 41, 48 41, 48 58 Z" fill="#0f172a" />
            </svg>
          </div>
        </div>
      </div>

      {/* Faixa Dourada com o Rótulo TOTAL */}
      <div className="tv-gold-bar">
        <div className="tv-gold-bar-spacer" />
        <div className="tv-gold-bar-labels">
          <span className="tv-col-label total-label">TOTAL</span>
        </div>
      </div>

      {/* Grade Metálica Azul das 12 Escolas */}
      <div className="tv-board-panel">
        <div className="tv-rows-list">
          {linhasQuadroTV.map((row) => (
            <div
              key={row.idParticipante}
              className={`tv-school-row ${row.isPlayer ? 'is-player-school' : ''} ${
                row.isReadingThisRowNow ? 'is-reading-now' : ''
              }`}
            >
              <div className="tv-school-name-cell">
                <span className="tv-school-name-text">
                  {row.nomeTV}
                  {row.isPlayer && <em className="tv-you-tag">★ VOCÊ</em>}
                </span>
              </div>

              {[0, 1, 2, 3].map((jIdx) => {
                const nota = row.notasQuesito[jIdx];
                const isFlashing =
                  row.isReadingThisRowNow && row.readingJuradoCol === jIdx;

                return (
                  <div
                    key={jIdx}
                    className={`tv-note-cell ${nota !== null ? 'revealed' : 'empty'} ${
                      isFlashing ? 'tv-flare-active' : ''
                    }`}
                  >
                    {nota !== null ? (
                      <span className="tv-note-value">{formatNotaTV(nota)}</span>
                    ) : isFlashing ? (
                      <span className="tv-lens-flare" />
                    ) : null}
                  </div>
                );
              })}

              <div
                className={`tv-total-cell ${
                  row.isReadingThisRowNow ? 'tv-total-flare' : ''
                }`}
              >
                {row.isReadingThisRowNow && row.totalAcumulado === null ? (
                  <span className="tv-lens-flare" />
                ) : row.totalAcumulado !== null ? (
                  <span className="tv-total-value">
                    {row.totalAcumulado.toFixed(1)}
                  </span>
                ) : (
                  <span className="tv-lens-flare-dim" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
