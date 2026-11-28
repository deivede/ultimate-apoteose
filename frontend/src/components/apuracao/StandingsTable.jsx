import React from 'react';
import { QUESITOS_CONFIG } from '../../utils/apuracao';

/**
 * Tabela de Classificação Geral com subtotais por quesito e expansão do deck de cada escola.
 */
export default function StandingsTable({
  rankingParcial,
  slotsConfig,
  escolaDeckExpandidaId,
  onToggleExpandDeck,
  estandarteContagem = null
}) {
  return (
    <div className="tv-standings-wrapper">
      <table className="apuracao-standings-table">
        <thead>
          <tr>
            <th>Pos.</th>
            <th>Escola de Samba</th>
            {QUESITOS_CONFIG.map((q) => (
              <th key={q.id} title={q.nome}>
                {q.sigla}
              </th>
            ))}
            <th>Total Lido</th>
            <th>Deck</th>
          </tr>
        </thead>
        <tbody>
          {rankingParcial.map((esc, idx) => {
            const isDeckExpanded = escolaDeckExpandidaId === esc.idParticipante;

            return (
              <React.Fragment key={esc.idParticipante}>
                <tr className={`standing-row ${esc.isPlayer ? 'player-row' : ''}`}>
                  <td className="pos-cell">
                    <span className={`pos-badge pos-${idx + 1}`}>{idx + 1}º</span>
                  </td>
                  <td className="school-info-cell">
                    <strong>{esc.escolaNome || esc.nomeEscola}</strong>
                    {esc.isPlayer && (
                      <span className="origin-badge player">🎮 SUA ESCOLA</span>
                    )}
                    {estandarteContagem && estandarteContagem[esc.idParticipante] > 0 && (
                      <span
                        className="estandarte-mini-badge"
                        title={`Conquistou ${estandarteContagem[esc.idParticipante]} Estandarte(s) de Ouro`}
                      >
                        🏅 {estandarteContagem[esc.idParticipante]}
                      </span>
                    )}
                  </td>
                  {esc.subtotaisPorQuesito.map((sq) => (
                    <td key={sq.id} className="q-sub-cell">
                      {sq.lidas > 0 ? sq.subtotal.toFixed(1) : '—'}
                    </td>
                  ))}
                  <td className="total-final-cell">
                    <span className="final-score-box">
                      {esc.totalAcumulado !== null
                        ? esc.totalAcumulado.toFixed(1)
                        : '0.0'}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-inspect-action"
                      onClick={() => onToggleExpandDeck(esc.idParticipante)}
                    >
                      🃏 {isDeckExpanded ? 'Ocultar' : 'Ver Deck'}
                    </button>
                  </td>
                </tr>

                {isDeckExpanded && (
                  <tr className="expanded-deck-row">
                    <td colSpan={14}>
                      <div className="expanded-deck-preview">
                        <div className="deck-preview-cards-grid">
                          {slotsConfig.map((slot) => {
                            const c = esc.deck?.[slot.tipo];
                            const bInfo = c
                              ? (esc.deckStats || esc.stats)?.cardBonusesMap?.[c.uid]
                              : null;
                            return (
                              <div key={slot.tipo} className="mini-deck-card-box">
                                <div className="mini-card-slot-title">
                                  {slot.icone} {slot.tipoLabel}
                                </div>
                                {c ? (
                                  <>
                                    <div className="mini-card-name">{c.nome}</div>
                                    {c.geral !== undefined && c.geral !== null && (
                                      <div className="mini-card-rating-line">
                                        <span className="mini-final-geral">
                                          Geral:{' '}
                                          <strong>
                                            {bInfo ? bInfo.finalGeral : c.geral}
                                          </strong>
                                        </span>
                                      </div>
                                    )}
                                  </>
                                ) : (
                                  <div className="mini-card-empty">Vazio</div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
