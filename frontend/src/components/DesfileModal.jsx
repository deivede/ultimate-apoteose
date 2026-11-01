import React, { useState } from 'react';

export default function DesfileModal({
  isOpen,
  onClose,
  school,
  equippedSlots,
  slotsConfig
}) {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState(null);

  if (!isOpen) return null;

  const missingSlots = slotsConfig.filter((s) => !equippedSlots[s.id]);
  const isComplete = missingSlots.length === 0;

  const handleSimular = () => {
    setIsSimulating(true);

    setTimeout(() => {
      // Calcula notas de cada quesito com base nos membros escalados
      const notas = [];
      const quesitos = [
        { name: 'Enredo', baseRole: 'carnavalesco' },
        { name: 'Alegorias & Adereços', baseRole: 'carnavalesco' },
        { name: 'Fantasias', baseRole: 'carnavalesco' },
        { name: 'Samba-Enredo', baseRole: 'interprete' },
        { name: 'Harmonia', baseRole: 'diretor_harmonia' },
        { name: 'Evolução', baseRole: 'diretor_harmonia' },
        { name: 'Comissão de Frente', baseRole: 'coreografo' },
        { name: 'Bateria', baseRole: 'mestre_bateria' },
        { name: 'Mestre-Sala e Porta-Bandeira', baseRole: 'casal_ms_pb' }
      ];

      let somaGeral = 0;

      quesitos.forEach((q) => {
        const card = equippedSlots[q.baseRole];
        let notaBase = card ? card.notaGeral : 8.5; // penalidade se vaga estiver desocupada
        // Leve variação realista de apuração (entre -0.1 e +0.1)
        const jitter = (Math.random() * 0.2 - 0.1);
        let finalQuesito = Math.min(10.0, Math.max(9.0, Number((notaBase + jitter).toFixed(1))));
        if (!card) finalQuesito = 8.8; // falta grave

        // 4 cabines de jurados
        const jurados = [
          Math.min(10.0, Math.max(9.0, Number((finalQuesito + (Math.random() * 0.2 - 0.1)).toFixed(1)))),
          Math.min(10.0, Math.max(9.0, Number((finalQuesito + (Math.random() * 0.2 - 0.1)).toFixed(1)))),
          Math.min(10.0, Math.max(9.0, Number((finalQuesito + (Math.random() * 0.2 - 0.1)).toFixed(1)))),
          Math.min(10.0, Math.max(9.0, Number((finalQuesito + (Math.random() * 0.2 - 0.1)).toFixed(1))))
        ];

        // Descarta a menor nota (regra clássica da LIESA)
        const minNota = Math.min(...jurados);
        const validas = [...jurados];
        const minIdx = validas.indexOf(minNota);
        validas.splice(minIdx, 1);
        const subtotal = validas.reduce((acc, n) => acc + n, 0);

        somaGeral += subtotal;

        notas.push({
          quesito: q.name,
          responsavel: card ? card.name : 'SEM RESPONSÁVEL (VAGO)',
          jurados,
          descartada: minNota,
          subtotal: Number(subtotal.toFixed(1))
        });
      });

      setSimulationResult({
        totalScore: Number(somaGeral.toFixed(1)),
        notas
      });
      setIsSimulating(false);
    }, 1500);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-dialog">
        <div className="modal-header">
          <div className="modal-title-wrap">
            <span className="modal-icon">🎆</span>
            <div>
              <h3>Desfile Oficial na Marquês de Sapucaí</h3>
              <p>{school.nome} - Apuração dos Jurados</p>
            </div>
          </div>
          <button type="button" className="btn-close-modal" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          {!isComplete && !simulationResult && (
            <div className="alert-warning">
              <strong>Atenção:</strong> Sua escola ainda possui{' '}
              {missingSlots.length} local(is) vago(s):{' '}
              {missingSlots.map((s) => s.name).join(', ')}. Desfilar com vagas abertas causará penalidades severas na apuração!
            </div>
          )}

          {!simulationResult && (
            <div className="simulation-prep">
              <div className="prep-summary">
                <h4>Status da Montagem:</h4>
                <div className="prep-slots-grid">
                  {slotsConfig.map((s) => {
                    const card = equippedSlots[s.id];
                    return (
                      <div key={s.id} className={`prep-item ${card ? 'ok' : 'missing'}`}>
                        <span className="prep-role">{s.name}:</span>
                        <strong className="prep-name">
                          {card ? card.name : 'VAGO'}
                        </strong>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="simulation-action">
                <button
                  type="button"
                  className="btn-simular"
                  disabled={isSimulating}
                  onClick={handleSimular}
                >
                  {isSimulating ? '🎺 A Escola está Cruzando a Avenida...' : '🚀 Iniciar Desfile & Apuração'}
                </button>
              </div>
            </div>
          )}

          {simulationResult && (
            <div className="simulation-results">
              <div className="result-hero">
                <span className="result-caption">PONTUAÇÃO TOTAL DA APURAÇÃO</span>
                <div className="result-total-score">
                  {simulationResult.totalScore}
                  <span className="result-max"> / 270.0</span>
                </div>
                <div className="trophy-badge">
                  {simulationResult.totalScore >= 269.0 ? '🏆 CAMPEÃ DO CARNAVAL!' : '🎖️ DESFILE CONCLUÍDO COM SUCESSO!'}
                </div>
              </div>

              <div className="apuracao-table-wrap">
                <table className="apuracao-table">
                  <thead>
                    <tr>
                      <th>Quesito</th>
                      <th>Líder Escalado</th>
                      <th>Jurados (1º ao 4º)</th>
                      <th>Menor (Descarte)</th>
                      <th>Válida</th>
                    </tr>
                  </thead>
                  <tbody>
                    {simulationResult.notas.map((n) => (
                      <tr key={n.quesito}>
                        <td className="quesito-td">{n.quesito}</td>
                        <td className="resp-td">{n.responsavel}</td>
                        <td className="jurados-td">
                          {n.jurados.map((nota, i) => (
                            <span key={i} className="jurado-badge">
                              {nota.toFixed(1)}
                            </span>
                          ))}
                        </td>
                        <td className="descarte-td">{n.descartada.toFixed(1)}</td>
                        <td className="subtotal-td">
                          <strong>{n.subtotal.toFixed(1)}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="modal-actions-after">
                <button
                  type="button"
                  className="btn-action-replay"
                  onClick={() => setSimulationResult(null)}
                >
                  ↺ Fazer Nova Montagem
                </button>
                <button type="button" className="btn-action-close" onClick={onClose}>
                  Fechar Apuração
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
