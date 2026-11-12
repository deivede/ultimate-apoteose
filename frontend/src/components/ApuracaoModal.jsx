import React, { useState, useEffect, useMemo } from 'react';
import { gerarApuracaoCompleta, QUESITOS_CONFIG } from '../utils/apuracao';

export default function ApuracaoModal({ isOpen, onClose, deck, slotsConfig, catalogo }) {
  const [mediaNotasDez, setMediaNotasDez] = useState(4);
  const [resultado, setResultado] = useState(null);
  // Quantidade de jurados revelados (de 0 a 40: 40 jurados no total, 4 por quesito)
  const [revealedCount, setRevealedCount] = useState(40);
  const [isAutoRevealing, setIsAutoRevealing] = useState(false);
  const [expandedQuesito, setExpandedQuesito] = useState(null);
  // Aba ativa: 'classificacao' (Tabela Final 12 Escolas), 'jurados' (40 Jurados por Quesito), 'decks' (Decks Sorteados das 12 Escolas)
  const [abaAtiva, setAbaAtiva] = useState('classificacao');
  // Escola selecionada para inspeção detalhada dos 40 jurados ou do deck
  const [escolaInspecionadaId, setEscolaInspecionadaId] = useState('player');
  // Linha de escola expandida na tabela de classificação para ver as 9 cartas sorteadas
  const [escolaDeckExpandidaId, setEscolaDeckExpandidaId] = useState(null);

  // Gera uma nova apuração (com sorteio dos 11 decks da máquina) sempre que o modal abre
  useEffect(() => {
    if (isOpen) {
      const novo = gerarApuracaoCompleta(deck, slotsConfig, mediaNotasDez, null, catalogo);
      setResultado(novo);
      setRevealedCount(40);
      setIsAutoRevealing(false);
      setEscolaInspecionadaId('player');
    }
  }, [isOpen, deck, slotsConfig, catalogo]);

  // Controle do timer de revelação automática nota a nota (jurado por jurado)
  useEffect(() => {
    if (!isAutoRevealing) return;
    if (revealedCount >= 40) {
      setIsAutoRevealing(false);
      return;
    }

    const timer = setTimeout(() => {
      setRevealedCount((prev) => Math.min(40, prev + 1));
    }, 280);

    return () => clearTimeout(timer);
  }, [isAutoRevealing, revealedCount]);

  // Calcula a classificação dinâmica das 12 escolas até o número atual de jurados revelados (0 a 40)
  const classificacaoDinamica = useMemo(() => {
    if (!resultado || !resultado.classificacaoFinal) return [];

    const lista = resultado.classificacaoFinal.map((esc) => {
      let somaParcial = 0;
      let dezParciais = 0;
      const subtotaisQuesitos = esc.quesitos.map((q, qIdx) => {
        let subQ = 0;
        let lidasQ = 0;
        q.notas.forEach((n, jIdx) => {
          const globalIdx = qIdx * 4 + jIdx;
          if (globalIdx < revealedCount) {
            somaParcial += n;
            subQ += n;
            lidasQ += 1;
            if (n === 10.0) dezParciais += 1;
          }
        });
        return {
          id: q.id,
          sigla: q.sigla,
          nome: q.nome,
          subtotal: Number(subQ.toFixed(1)),
          lidas: lidasQ,
          mediaQuesito: q.mediaQuesito
        };
      });

      return {
        ...esc,
        placarParcial: Number(somaParcial.toFixed(1)),
        dezParciais,
        subtotaisQuesitos
      };
    });

    // Ordena as 12 escolas pelo placar parcial (ou pela média do deck se 0 notas lidas)
    lista.sort((a, b) => {
      if (b.placarParcial !== a.placarParcial) return b.placarParcial - a.placarParcial;
      if (b.dezParciais !== a.dezParciais) return b.dezParciais - a.dezParciais;
      return b.mediaGeralProfissionais - a.mediaGeralProfissionais;
    });

    const notaLiderAtual = lista[0]?.placarParcial || 0;
    return lista.map((esc, idx) => ({
      ...esc,
      posicaoAtual: idx + 1,
      difLiderAtual: Number((notaLiderAtual - esc.placarParcial).toFixed(1))
    }));
  }, [resultado, revealedCount]);

  if (!isOpen || !resultado) return null;

  // Sorteia novos decks para as 11 escolas da máquina e executa nova apuração
  const handleSortearNovosDecksMaquina = () => {
    const novo = gerarApuracaoCompleta(deck, slotsConfig, mediaNotasDez, null, catalogo);
    setResultado(novo);
    setRevealedCount(40);
    setIsAutoRevealing(false);
  };

  // Mantém os mesmos 11 decks da máquina e reexecuta apenas a avaliação dos 40 jurados
  const handleReapurarMesmosDecks = (novoRigor = mediaNotasDez) => {
    const novo = gerarApuracaoCompleta(
      deck,
      slotsConfig,
      novoRigor,
      resultado.decksMaquina,
      catalogo
    );
    setResultado(novo);
    setRevealedCount(40);
    setIsAutoRevealing(false);
  };

  // Quando o usuário altera o controle de 0 a 9 notas 10 em média por jurado
  const handleChangeRigor = (val) => {
    const num = Math.max(0, Math.min(9, Number(val)));
    setMediaNotasDez(num);
    handleReapurarMesmosDecks(num);
  };

  // Inicia revelação dramática do zero (jurado 1 ao 40)
  const handleIniciarDramatico = () => {
    const novo = gerarApuracaoCompleta(
      deck,
      slotsConfig,
      mediaNotasDez,
      resultado.decksMaquina,
      catalogo
    );
    setResultado(novo);
    setRevealedCount(0);
    setIsAutoRevealing(true);
  };

  const escolaJogadorDinamica =
    classificacaoDinamica.find((e) => e.isPlayer) || classificacaoDinamica[0];

  const escolaInspecionada =
    classificacaoDinamica.find((e) => e.idParticipante === escolaInspecionadaId) ||
    escolaJogadorDinamica;

  const quesitoAtivoIndex = revealedCount < 40 ? Math.floor(revealedCount / 4) : null;
  const juradoAtivoNoQuesito = revealedCount < 40 ? (revealedCount % 4) + 1 : null;

  return (
    <div className="apuracao-modal-overlay" onClick={onClose}>
      <div className="apuracao-modal-window" onClick={(e) => e.stopPropagation()}>
        {/* Top Header da Janela de Apuração */}
        <header className="apuracao-header">
          <div className="apuracao-header-left">
            <span className="apuracao-trophy-icon">🏆</span>
            <div>
              <div className="apuracao-badge-row">
                <span className="apuracao-pill-tag">
                  APURAÇÃO OFICIAL • 12 ESCOLAS (VOCÊ + 11 MÁQUINA) • 40 JURADOS
                </span>
                {!resultado.deckCompleto && (
                  <span className="apuracao-warning-tag">
                    ⚠️ Seu deck está incompleto ({resultado.profissionaisPreenchidos}/6 profissionais)
                  </span>
                )}
              </div>
              <h2 className="apuracao-title">
                {escolaJogadorDinamica.escolaNome}{' '}
                <span className="player-pos-header-badge">
                  {escolaJogadorDinamica.posicaoAtual}º Lugar entre 12 Escolas
                </span>
              </h2>
              <p className="apuracao-subtitle">
                <strong>Enredo:</strong> {resultado.enredo} &nbsp;|&nbsp;{' '}
                <strong>Samba:</strong> {resultado.samba}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="btn-close-apuracao"
            onClick={onClose}
            title="Fechar janela de apuração"
          >
            ✕ Fechar
          </button>
        </header>

        {/* Barra de Configuração dos 40 Jurados e Botões de Sorteio */}
        <div className="apuracao-controls-bar">
          <div className="rigor-control-box">
            <div className="rigor-label-row">
              <span className="rigor-title">
                ⚖️ Média de Notas 10 por Jurado (em 12 Escolas):
              </span>
              <span className="rigor-value-badge">
                Média de {mediaNotasDez} {mediaNotasDez === 1 ? 'nota 10' : 'notas 10'} / jurado
              </span>
            </div>
            <div className="rigor-Buttons-strip">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`btn-rigor-num ${mediaNotasDez === num ? 'active' : ''}`}
                  onClick={() => handleChangeRigor(num)}
                  title={`Definir média de ${num} notas 10 por jurado entre as 12 escolas`}
                >
                  {num}
                </button>
              ))}
            </div>
            <span className="rigor-hint">
              {mediaNotasDez === 0
                ? 'Rigor máximo: Nenhum dos 40 jurados dá nota 10.0 em nenhuma das 12 escolas (máx. 9.9).'
                : `Média exata dos 40 jurados = ${resultado.mediaRealCotasJurados} notas 10/jurado (variando individualmente de ${resultado.minCotaJurado} a ${resultado.maxCotaJurado} notas 10 entre as 12 escolas).`}
            </span>
          </div>

          <div className="apuracao-action-buttons">
            <button
              type="button"
              className="btn-apuracao-action primary-gold"
              onClick={handleSortearNovosDecksMaquina}
              title="Sorteia novos decks para as 11 escolas da máquina e executa uma nova apuração"
            >
              🎲 Sortear Novos Decks (11 Escolas)
            </button>

            <button
              type="button"
              className="btn-apuracao-action secondary-slate"
              onClick={() => handleReapurarMesmosDecks(mediaNotasDez)}
              title="Mantém os decks atuais das 12 escolas e sorteia novas notas dos 40 jurados"
            >
              🔄 Reapurar Mesmos Decks
            </button>

            <button
              type="button"
              className="btn-apuracao-action dramatic-emerald"
              onClick={handleIniciarDramatico}
            >
              ▶️ Ler Nota a Nota
            </button>

            {revealedCount < 40 && (
              <>
                <button
                  type="button"
                  className="btn-apuracao-action secondary-slate"
                  onClick={() => setIsAutoRevealing((prev) => !prev)}
                >
                  {isAutoRevealing ? '⏸️ Pausar' : '▶️ Continuar'}
                </button>
                <button
                  type="button"
                  className="btn-apuracao-action secondary-slate"
                  onClick={() => {
                    setIsAutoRevealing(false);
                    setRevealedCount(40);
                  }}
                >
                  ⏩ Revelar Tudo
                </button>
              </>
            )}
          </div>
        </div>

        {/* Placar Resumido da Escola do Jogador */}
        <div className="apuracao-summary-banner">
          <div className="summary-card-box main-total">
            <span className="summary-box-label">SUA COLOCAÇÃO NO DESFILE</span>
            <div className="summary-box-value-row">
              <span className="summary-big-score">
                {escolaJogadorDinamica.posicaoAtual}º Lugar
              </span>
              <span className="summary-max-score">
                ({escolaJogadorDinamica.placarParcial.toFixed(1)} pts)
              </span>
            </div>
          </div>

          <div className="summary-card-box">
            <span className="summary-box-label">DIFERENÇA PARA A LÍDER</span>
            <div className="summary-box-value-row">
              <span className="summary-lost-points">
                {escolaJogadorDinamica.posicaoAtual === 1
                  ? '🏆 Líder!'
                  : `-${escolaJogadorDinamica.difLiderAtual.toFixed(1)} pts`}
              </span>
              <span className="summary-max-score">
                Líder: {classificacaoDinamica[0]?.escolaNome}
              </span>
            </div>
          </div>

          <div className="summary-card-box">
            <span className="summary-box-label">SUAS NOTAS 10.0</span>
            <div className="summary-box-value-row">
              <span className="summary-ten-count">
                ⭐ {escolaJogadorDinamica.dezParciais}
              </span>
              <span className="summary-max-score">de {revealedCount} jurados lidos</span>
            </div>
          </div>

          <div className="summary-card-box">
            <span className="summary-box-label">SEU DECK vs MÁQUINA</span>
            <div className="summary-box-value-row">
              <span className="summary-approval">
                ⭐ {escolaJogadorDinamica.mediaGeralProfissionais.toFixed(1)}
              </span>
              <span className="summary-max-score">
                (+{escolaJogadorDinamica.totalSynergyPoints} pts de bônus)
              </span>
            </div>
          </div>
        </div>

        {/* Abas de Navegação da Apuração */}
        <div className="apuracao-tabs-bar">
          <div className="apuracao-tabs-left">
            <button
              type="button"
              className={`apuracao-tab-btn ${abaAtiva === 'classificacao' ? 'active' : ''}`}
              onClick={() => setAbaAtiva('classificacao')}
            >
              🏆 Tabela Final das 12 Escolas (Classificação Geral)
            </button>
            <button
              type="button"
              className={`apuracao-tab-btn ${abaAtiva === 'jurados' ? 'active' : ''}`}
              onClick={() => setAbaAtiva('jurados')}
            >
              📋 Notas dos 40 Jurados ({escolaInspecionada.escolaNome})
            </button>
          </div>

          {revealedCount < 40 && quesitoAtivoIndex !== null && (
            <div className="live-reading-indicator">
              🎙️ Lendo agora: <strong>{QUESITOS_CONFIG[quesitoAtivoIndex]?.nome}</strong> —{' '}
              {juradoAtivoNoQuesito}º Jurado ({revealedCount}/40 notas lidas)
            </div>
          )}
        </div>

        {/* CONTEÚDO DA ABA 1: TABELA DE CLASSIFICAÇÃO FINAL DAS 12 ESCOLAS */}
        {abaAtiva === 'classificacao' && (
          <div className="apuracao-table-container">
            <table className="apuracao-table standings-table">
              <thead>
                <tr>
                  <th className="col-pos">Pos.</th>
                  <th className="col-escola-nome">Escola de Samba & Comando</th>
                  <th className="col-deck-rating" title="Média Geral Final dos 6 profissionais do deck + bônus de sinergia">
                    Força do Deck
                  </th>
                  {QUESITOS_CONFIG.map((q) => (
                    <th
                      key={q.id}
                      className="col-quesito-mini"
                      title={`${q.ordem}º Quesito: ${q.nomeCompleto}`}
                    >
                      {q.icone} {q.sigla}
                    </th>
                  ))}
                  <th className="col-dez-count" title="Quantidade de notas 10.0 recebidas dos 40 jurados">
                    Notas 10
                  </th>
                  <th className="col-total-final">Total</th>
                  <th className="col-dif">Dif.</th>
                  <th className="col-acoes">Inspecionar</th>
                </tr>
              </thead>
              <tbody>
                {classificacaoDinamica.map((esc) => {
                  const isDeckExpanded = escolaDeckExpandidaId === esc.idParticipante;
                  const statusZona =
                    esc.posicaoAtual === 1
                      ? 'zona-campea'
                      : esc.posicaoAtual <= 6
                      ? 'zona-campeas'
                      : esc.posicaoAtual === 12
                      ? 'zona-rebaixada'
                      : '';

                  return (
                    <React.Fragment key={esc.idParticipante}>
                      <tr
                        className={`apuracao-row standings-row ${
                          esc.isPlayer ? 'row-player-school' : ''
                        } ${statusZona}`}
                        onClick={() =>
                          setEscolaDeckExpandidaId(
                            isDeckExpanded ? null : esc.idParticipante
                          )
                        }
                        title="Clique para ver as 9 cartas sorteadas no deck desta escola"
                      >
                        <td className="col-pos">
                          <span className={`pos-badge pos-${esc.posicaoAtual}`}>
                            {esc.posicaoAtual === 1 && '🏆 '}
                            {esc.posicaoAtual}º
                          </span>
                        </td>

                        <td className="col-escola-nome">
                          <div className="standings-school-cell">
                            <div className="standings-school-top">
                              <strong className="standings-school-title">
                                {esc.escolaNome}
                              </strong>
                              <span
                                className={`comando-pill ${
                                  esc.isPlayer ? 'player' : 'cpu'
                                }`}
                              >
                                {esc.comandoLabel}
                              </span>
                              {esc.posicaoAtual === 1 && (
                                <span className="zona-tag campea">CAMPEÃ</span>
                              )}
                              {esc.posicaoAtual > 1 && esc.posicaoAtual <= 6 && (
                                <span className="zona-tag g6">DESFILE DAS CAMPEÃS</span>
                              )}
                              {esc.posicaoAtual === 12 && (
                                <span className="zona-tag rebaixada">ACESSO</span>
                              )}
                            </div>
                            <span className="standings-enredo-sub">
                              📜 {esc.enredoNome} • 🎵 {esc.sambaNome}
                            </span>
                          </div>
                        </td>

                        <td className="col-deck-rating">
                          <div className="deck-power-cell">
                            <span className="deck-power-avg">
                              ⭐ {esc.mediaGeralProfissionais.toFixed(1)}
                            </span>
                            {esc.totalSynergyPoints > 0 && (
                              <span className="deck-power-synergy">
                                +{esc.totalSynergyPoints} bônus
                              </span>
                            )}
                          </div>
                        </td>

                        {esc.subtotaisQuesitos.map((sq) => (
                          <td
                            key={sq.id}
                            className="col-quesito-mini"
                            title={`${sq.nome}: ${sq.subtotal.toFixed(1)} / 40.0 (Média do Deck no quesito: ${sq.mediaQuesito.toFixed(1)})`}
                          >
                            {sq.lidas > 0 ? (
                              <span
                                className={`mini-q-score ${
                                  sq.subtotal === 40.0 && sq.lidas === 4
                                    ? 'q-perfect'
                                    : sq.subtotal >= 39.8 && sq.lidas === 4
                                    ? 'q-high'
                                    : ''
                                }`}
                              >
                                {sq.subtotal.toFixed(1)}
                              </span>
                            ) : (
                              <span className="subtotal-dim">—</span>
                            )}
                          </td>
                        ))}

                        <td className="col-dez-count">
                          <span className="dez-count-pill">⭐ {esc.dezParciais}</span>
                        </td>

                        <td className="col-total-final">
                          <span className="standings-total-badge">
                            {esc.placarParcial.toFixed(1)}
                          </span>
                        </td>

                        <td className="col-dif">
                          <span className="standings-dif-text">
                            {esc.difLiderAtual === 0
                              ? '—'
                              : `-${esc.difLiderAtual.toFixed(1)}`}
                          </span>
                        </td>

                        <td
                          className="col-acoes"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="standings-actions-group">
                            <button
                              type="button"
                              className="btn-inspect-school"
                              onClick={() =>
                                setEscolaDeckExpandidaId(
                                  isDeckExpanded ? null : esc.idParticipante
                                )
                              }
                              title="Ver as 9 cartas e bônus do deck desta escola"
                            >
                              🃏 {isDeckExpanded ? 'Ocultar' : 'Deck'}
                            </button>
                            <button
                              type="button"
                              className="btn-inspect-school jurados"
                              onClick={() => {
                                setEscolaInspecionadaId(esc.idParticipante);
                                setAbaAtiva('jurados');
                              }}
                              title="Ver as 40 notas individuais dos jurados para esta escola"
                            >
                              📋 40 Notas
                            </button>
                          </div>
                        </td>
                      </tr>

                      {/* Linha Expansível mostrando o Deck Sorteado (9 Cartas) da Escola */}
                      {isDeckExpanded && (
                        <tr className="apuracao-detail-row">
                          <td colSpan={17}>
                            <div className="school-deck-preview-panel">
                              <div className="deck-preview-header">
                                <span>
                                  🃏 <strong>Deck Escalado de {esc.escolaNome}</strong> (
                                  {esc.comandoLabel}) — Média dos Profissionais:{' '}
                                  <strong>⭐ {esc.mediaGeralProfissionais.toFixed(2)}</strong>{' '}
                                  | Sinergias Ativas:{' '}
                                  <strong>+{esc.totalSynergyPoints} pts</strong>
                                </span>
                              </div>
                              <div className="deck-preview-cards-grid">
                                {slotsConfig.map((slot) => {
                                  const c = esc.deck?.[slot.tipo];
                                  const bInfo =
                                    c && esc.deckStats?.cardBonusesMap
                                      ? esc.deckStats.cardBonusesMap[c.uid]
                                      : null;
                                  return (
                                    <div key={slot.tipo} className="mini-deck-card-box">
                                      <div className="mini-card-slot-title">
                                        {slot.icone} {slot.tipoLabel}
                                      </div>
                                      {c ? (
                                        <>
                                          <div className="mini-card-name">{c.nome}</div>
                                          {slot.isProfissional && (
                                            <div className="mini-card-rating-line">
                                              <span className="mini-final-geral">
                                                Geral: <strong>{bInfo ? bInfo.finalGeral : c.geral}</strong>
                                              </span>
                                              {bInfo && bInfo.bonusPoints > 0 && (
                                                <span className="mini-bonus-badge">
                                                  ({c.geral} +{bInfo.bonusPoints})
                                                </span>
                                              )}
                                            </div>
                                          )}
                                        </>
                                      ) : (
                                        <div className="mini-card-empty">Espaço vazio</div>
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
        )}

        {/* CONTEÚDO DA ABA 2: DETALHAMENTO DAS 40 NOTAS DOS JURADOS POR ESCOLA */}
        {abaAtiva === 'jurados' && (
          <div className="apuracao-table-container">
            {/* Seletor rápido de qual das 12 escolas está sendo visualizada */}
            <div className="school-selector-strip">
              <span className="selector-strip-label">🔍 Visualizando 40 Notas de:</span>
              <div className="selector-pills-wrap">
                {classificacaoDinamica.map((esc) => (
                  <button
                    key={esc.idParticipante}
                    type="button"
                    className={`btn-school-selector-pill ${
                      escolaInspecionada.idParticipante === esc.idParticipante
                        ? 'active'
                        : ''
                    } ${esc.isPlayer ? 'is-player' : ''}`}
                    onClick={() => setEscolaInspecionadaId(esc.idParticipante)}
                  >
                    {esc.posicaoAtual}º {esc.isPlayer ? '🎮 ' : ''}
                    {esc.escolaNome} ({esc.placarParcial.toFixed(1)})
                  </button>
                ))}
              </div>
            </div>

            <table className="apuracao-table">
              <thead>
                <tr>
                  <th className="col-ordem">#</th>
                  <th className="col-quesito">Quesito & Composição</th>
                  <th className="col-media">Média no Quesito</th>
                  <th
                    className="col-chance"
                    title="Probabilidade estimada de ficar no Top K entre as 12 escolas"
                  >
                    Chance de 10
                  </th>
                  <th className="col-jurado">1º Jurado</th>
                  <th className="col-jurado">2º Jurado</th>
                  <th className="col-jurado">3º Jurado</th>
                  <th className="col-jurado">4º Jurado</th>
                  <th className="col-subtotal">Total (40.0)</th>
                </tr>
              </thead>
              <tbody>
                {escolaInspecionada.quesitos.map((q, qIdx) => {
                  const isQuesitoBeingRead = quesitoAtivoIndex === qIdx;
                  const isExpanded = expandedQuesito === q.id;

                  let subtotalVisivel = 0;
                  let notasReveladasNoQuesito = 0;

                  const celulasJurados = q.avaliacoesJurados.map((av, jIdx) => {
                    const globalIdx = qIdx * 4 + jIdx;
                    const isRevealed = globalIdx < revealedCount;
                    if (isRevealed) {
                      subtotalVisivel += av.nota;
                      notasReveladasNoQuesito += 1;
                    }
                    return {
                      ...av,
                      isRevealed,
                      isCurrent: globalIdx === revealedCount - 1
                    };
                  });

                  return (
                    <React.Fragment key={q.id}>
                      <tr
                        className={`apuracao-row ${isQuesitoBeingRead ? 'row-reading' : ''} ${
                          q.qtdDezQuesito === 4 && notasReveladasNoQuesito === 4
                            ? 'row-gabarito'
                            : ''
                        }`}
                        onClick={() => setExpandedQuesito(isExpanded ? null : q.id)}
                        title="Clique para ver o detalhamento dos profissionais e pesos deste quesito"
                      >
                        <td className="col-ordem">
                          <span className="quesito-num-badge">{q.ordem}º</span>
                        </td>

                        <td className="col-quesito">
                          <div className="quesito-main-cell">
                            <span className="quesito-icon">{q.icone}</span>
                            <div className="quesito-text-group">
                              <span className="quesito-name">
                                {q.nome}
                                <span className="quesito-expand-hint">
                                  {isExpanded ? '▴ ocultar fórmula' : '▾ ver cartas'}
                                </span>
                              </span>
                              <span className="quesito-formula-mini">{q.formulaLabel}</span>
                            </div>
                          </div>
                        </td>

                        <td className="col-media">
                          <div className="media-pill-box">
                            <span className="media-val">⭐ {q.mediaQuesito.toFixed(1)}</span>
                          </div>
                        </td>

                        <td className="col-chance">
                          <div className="chance-bar-wrapper">
                            <span className="chance-percent">{q.probDez}%</span>
                            <div className="chance-mini-track">
                              <div
                                className="chance-mini-fill"
                                style={{ width: `${q.probDez}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {celulasJurados.map((cel, jIdx) => (
                          <td
                            key={jIdx}
                            className="col-jurado"
                            title={
                              cel.isRevealed
                                ? `Jurado #${cel.numeroJuradoGlobal}: Este jurado deu ${cel.cotaDezJurado} notas 10 entre as 12 escolas. ${escolaInspecionada.escolaNome} ficou em ${cel.colocacaoNoJurado}º lugar para ele.`
                                : `Jurado #${cel.numeroJuradoGlobal}`
                            }
                          >
                            {cel.isRevealed ? (
                              <div className="jurado-cell-stack">
                                <span
                                  className={`nota-badge ${
                                    cel.nota === 10.0
                                      ? 'nota-dez'
                                      : cel.nota >= 9.8
                                      ? 'nota-alta'
                                      : cel.nota >= 9.5
                                      ? 'nota-media'
                                      : 'nota-baixa'
                                  } ${cel.isCurrent ? 'nota-just-revealed' : ''}`}
                                >
                                  {cel.nota.toFixed(1)}
                                </span>
                                <span className="jurado-rank-sub">
                                  {cel.colocacaoNoJurado}º/12 • deu {cel.cotaDezJurado}x 10
                                </span>
                              </div>
                            ) : (
                              <span className="nota-badge nota-oculta">—</span>
                            )}
                          </td>
                        ))}

                        <td className="col-subtotal">
                          {notasReveladasNoQuesito > 0 ? (
                            <span
                              className={`subtotal-value ${
                                subtotalVisivel === 40.0 ? 'subtotal-perfeito' : ''
                              }`}
                            >
                              {subtotalVisivel.toFixed(1)}
                            </span>
                          ) : (
                            <span className="subtotal-dim">—</span>
                          )}
                        </td>
                      </tr>

                      {isExpanded && (
                        <tr className="apuracao-detail-row">
                          <td colSpan={9}>
                            <div className="quesito-detail-panel">
                              <div className="detail-panel-title">
                                📐 Cartas de <strong>{escolaInspecionada.escolaNome}</strong> em{' '}
                                <strong>{q.nomeCompleto}</strong> ({q.formulaLabel}):
                              </div>
                              <div className="detail-cards-list">
                                {q.detalhesComponentes.map((comp, idx) => (
                                  <div key={idx} className="detail-comp-chip">
                                    <span className="comp-role">{comp.label}:</span>
                                    <strong className="comp-card-name">{comp.nome}</strong>
                                    <span className="comp-geral-tag">
                                      Geral Final: <strong>{comp.finalGeral}</strong>
                                      {comp.bonusPoints > 0 && (
                                        <em className="comp-bonus">
                                          {' '}({comp.baseGeral} +{comp.bonusPoints} bônus)
                                        </em>
                                      )}
                                    </span>
                                    <span className="comp-weight-tag">Peso {comp.peso}</span>
                                  </div>
                                ))}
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
        )}
      </div>
    </div>
  );
}
