import React, { useState, useEffect, useMemo } from 'react';
import { gerarApuracaoCompleta, QUESITOS_CONFIG } from '../utils/apuracao';
import DesfileAnimation from './DesfileAnimation';
import TvQuesitoBoard from './apuracao/TvQuesitoBoard';
import StandingsTable from './apuracao/StandingsTable';
import EstandarteOuroPanel from './apuracao/EstandarteOuroPanel';

const JURADOS_NOMES_POR_QUESITO = {
  alegoria: ['Madson Oliveira', 'Soter Bentes', 'Walber Ângelo', 'Teresa Piva'],
  fantasia: ['Paulo Paradela', 'Regina Oliva', 'Wagner Louza', 'Sérgio Henrique'],
  bateria: ['Luis Perez', 'Ary Cohen', 'Philipe Galdino', 'Mila Schiavo'],
  enredo: ['Johny Soares', 'Artur Nunes', 'Carolina Vieira', 'Marcelo Figueira'],
  harmonia: ['Jardel Maia', 'Rodrigo Lima', 'Bruno Marques', 'Miriam Chagas'],
  evolucao: ['Verônica Torres', 'Mateus Dutra', 'Lucila Novaes', 'Gerson Martins'],
  samba_enredo: ['Célia Souto', 'Alfredo Del-Penho', 'Felipe Trotta', 'Alice Serrano'],
  comissao_frente: ['Rafaela Ribeiro', 'Roni Silva', 'Paola Novaes', 'Gustavo Passo'],
  casal_mspb: ['Beatriz Badejo', 'Mônica Barbosa', 'João Wlamir', 'Áurea Hämmerli'],
  conjunto: ['Sulamita Trzcina', 'Wilson Martinez', 'Helena Theodoro', 'Ricardo Ottoboni']
};

const SPEED_OPTIONS = [
  { id: 'slow', label: '🐢 Lento (Padrão)', ms: 550, quesitoPauseMs: 3000 },
  { id: 'medium', label: '▶️ Médio', ms: 180, quesitoPauseMs: 2500 },
  { id: 'fast', label: '⏩ Rápido', ms: 55, quesitoPauseMs: 1800 },
  { id: 'turbo', label: '⚡ Quase Automático', ms: 12, quesitoPauseMs: 800 }
];

const STANDINGS_INTERMISSION_MS = 5000;

const SCHOOL_TV_NAMES = {
  'Estação Primeira de Mangueira': 'Mangueira',
  'Beija-Flor de Nilópolis': 'Beija-Flor',
  'Acadêmicos do Salgueiro': 'Salgueiro',
  'Mocidade Independente de Padre Miguel': 'Mocidade',
  'Imperatriz Leopoldinense': 'Imperatriz',
  'Unidos da Tijuca': 'Unidos da Tijuca',
  'Unidos de Vila Isabel': 'Vila Isabel',
  'Acadêmicos do Grande Rio': 'Grande Rio',
  'Unidos do Viradouro': 'Viradouro',
  'Paraíso do Tuiuti': 'Paraíso do Tuiuti',
  'Unidos do Porto da Pedra': 'Porto da Pedra',
  'União da Ilha do Governador': 'União da Ilha',
  'União de Maricá': 'União de Maricá',
  Portela: 'Portela'
};

export default function ApuracaoModal({
  isOpen,
  onClose,
  deck,
  slotsConfig,
  catalogo,
  divisao = 'grupo_acesso',
  onDesfileStarted = null,
  onApuracaoFinished = null,
  premiacaoResultado = null,
  onGoToDeposito = null
}) {
  const [phase, setPhase] = useState('setup');
  const [savedConquistaForResult, setSavedConquistaForResult] = useState(null);
  const [mediaNotasDez, setMediaNotasDez] = useState(4);
  const [resultado, setResultado] = useState(null);

  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedId, setSpeedId] = useState('slow');

  const [viewedQuesitoIdx, setViewedQuesitoIdx] = useState(0);
  const [followLiveQuesito, setFollowLiveQuesito] = useState(true);
  const [abaAtiva, setAbaAtiva] = useState('tv_quesito');
  const [showingPartialStandings, setShowingPartialStandings] = useState(false);
  const [escolaDeckExpandidaId, setEscolaDeckExpandidaId] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    setPhase('setup');
    setResultado(null);
    setCurrentStep(0);
    setIsPlaying(false);
    setSpeedId('slow');
    setViewedQuesitoIdx(0);
    setFollowLiveQuesito(true);
    setAbaAtiva('tv_quesito');
    setShowingPartialStandings(false);
  }, [isOpen]);

  // Ordem fixa das 12 escolas no quadro da TV (máquinas + jogador fechando a lista)
  const escolasOrdemDesfile = useMemo(() => {
    if (!resultado?.classificacaoFinal) return [];
    return [...resultado.classificacaoFinal].sort((a, b) => {
      if (a.isPlayer) return 1;
      if (b.isPlayer) return -1;
      return a.idParticipante.localeCompare(b.idParticipante, undefined, { numeric: true });
    });
  }, [resultado]);

  const numEscolas = escolasOrdemDesfile.length || 12;
  const stepsPerQuesito = 4 * numEscolas;
  const totalSteps = 10 * stepsPerQuesito;
  // Quando a última nota de um quesito acaba de ser revelada, mantém o quesito atual na tela
  // por alguns segundos para o jogador conferir a última nota antes de avançar ao próximo quesito.
  const isAtQuesitoBoundary =
    currentStep > 0 && currentStep < totalSteps && currentStep % stepsPerQuesito === 0;
  const activeStepIndex = Math.min(currentStep, totalSteps - 1);
  const liveQuesitoIdx = isAtQuesitoBoundary
    ? currentStep / stepsPerQuesito - 1
    : Math.floor(activeStepIndex / stepsPerQuesito);
  const liveJuradoIdx = isAtQuesitoBoundary
    ? 3
    : Math.floor((activeStepIndex % stepsPerQuesito) / numEscolas);

  useEffect(() => {
    if (followLiveQuesito && phase === 'broadcast') {
      setViewedQuesitoIdx(liveQuesitoIdx);
    }
  }, [liveQuesitoIdx, followLiveQuesito, phase]);

  useEffect(() => {
    if (phase !== 'broadcast' || !isPlaying) return;
    if (currentStep >= totalSteps) {
      setShowingPartialStandings(false);
      setIsPlaying(false);
      return;
    }

    const speedObj = SPEED_OPTIONS.find((s) => s.id === speedId) || SPEED_OPTIONS[0];

    // 1) Ao finalizar todas as notas de um quesito, exibe a última nota por alguns segundos
    //    e depois abre a colocação atual da apuração por 5 segundos antes de ir ao próximo quesito.
    if (isAtQuesitoBoundary && !showingPartialStandings) {
      const timer = setTimeout(() => {
        setShowingPartialStandings(true);
        setAbaAtiva('classificacao');
      }, speedObj.quesitoPauseMs);
      return () => clearTimeout(timer);
    }

    // 2) Durante os 5 segundos de classificação parcial, aguarda e depois volta ao próximo quesito.
    if (isAtQuesitoBoundary && showingPartialStandings) {
      const timer = setTimeout(() => {
        setShowingPartialStandings(false);
        setAbaAtiva('tv_quesito');
        setCurrentStep((prev) => Math.min(totalSteps, prev + 1));
      }, STANDINGS_INTERMISSION_MS);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setCurrentStep((prev) => Math.min(totalSteps, prev + 1));
    }, speedObj.ms);

    return () => clearTimeout(timer);
  }, [phase, isPlaying, currentStep, totalSteps, speedId, isAtQuesitoBoundary, showingPartialStandings]);

  useEffect(() => {
    if (
      phase === 'broadcast' &&
      resultado &&
      currentStep >= totalSteps &&
      onApuracaoFinished &&
      savedConquistaForResult !== resultado
    ) {
      setSavedConquistaForResult(resultado);
      onApuracaoFinished(resultado);
    }
  }, [phase, resultado, currentStep, totalSteps, onApuracaoFinished, savedConquistaForResult]);

  if (!isOpen) return null;

  const resetBroadcastState = (nextPhase, autoPlay) => {
    setPhase(nextPhase);
    setCurrentStep(0);
    setViewedQuesitoIdx(0);
    setFollowLiveQuesito(true);
    setAbaAtiva('tv_quesito');
    setShowingPartialStandings(false);
    setIsPlaying(autoPlay);
  };

  const handleStartDesfile = () => {
    setResultado(
      gerarApuracaoCompleta(
        deck,
        slotsConfig,
        mediaNotasDez,
        null,
        catalogo,
        divisao
      )
    );
    if (onDesfileStarted) {
      onDesfileStarted(deck);
    }
    resetBroadcastState('desfile', false);
  };

  const handleProceedToBroadcast = () => resetBroadcastState('broadcast', true);

  const playerResult = resultado?.classificacaoFinal?.find((e) => e.isPlayer) || null;
  const quesitoConfigAtual = QUESITOS_CONFIG[viewedQuesitoIdx] || QUESITOS_CONFIG[0];
  const juradosNomes = JURADOS_NOMES_POR_QUESITO[quesitoConfigAtual.id] || [
    'Jurado 1', 'Jurado 2', 'Jurado 3', 'Jurado 4'
  ];
  const activeJuradoIdxForHeader = viewedQuesitoIdx === liveQuesitoIdx ? liveJuradoIdx : 3;
  const nomeJuradoHeader = juradosNomes[activeJuradoIdxForHeader] || juradosNomes[0];

  // Monta linhas das 12 escolas com notas reveladas no quesito atual e subtotais por quesito
  const linhasQuadroTV = escolasOrdemDesfile.map((esc, eIdx) => {
    const qObj = esc.quesitos[viewedQuesitoIdx];
    const notasReveladasNoQuesito = [null, null, null, null];
    let isReadingThisRowNow = false;
    let readingJuradoCol = null;

    for (let jIdx = 0; jIdx < 4; jIdx++) {
      const stepOfThisNote = viewedQuesitoIdx * (4 * numEscolas) + jIdx * numEscolas + eIdx;
      if (currentStep > stepOfThisNote) {
        notasReveladasNoQuesito[jIdx] = qObj.notas[jIdx];
      }
      if (currentStep === stepOfThisNote && currentStep < totalSteps) {
        isReadingThisRowNow = true;
        readingJuradoCol = jIdx;
      }
    }

    let somaTotalAcumulada = 0;
    let algumaNotaLida = false;

    const subtotaisPorQuesito = esc.quesitos.map((qData, qIdx) => {
      let sub = 0;
      let lidas = 0;
      for (let j = 0; j < 4; j++) {
        const stepIdx = qIdx * (4 * numEscolas) + j * numEscolas + eIdx;
        if (currentStep > stepIdx) {
          sub += qData.notas[j];
          lidas++;
          algumaNotaLida = true;
        }
      }
      somaTotalAcumulada += sub;
      return { id: qData.id, subtotal: sub, lidas };
    });

    const nomeCompleto = esc.escolaNome || esc.nomeEscola || '';
    return {
      ...esc,
      nomeTV: SCHOOL_TV_NAMES[nomeCompleto] || nomeCompleto,
      notasQuesito: notasReveladasNoQuesito,
      subtotaisPorQuesito,
      totalAcumulado: algumaNotaLida ? Number(somaTotalAcumulada.toFixed(1)) : null,
      isReadingThisRowNow,
      readingJuradoCol
    };
  });

  const rankingParcial = [...linhasQuadroTV].sort((a, b) => {
    const diff = (b.totalAcumulado || 0) - (a.totalAcumulado || 0);
    return diff !== 0 ? diff : b.mediaGeralProfissionais - a.mediaGeralProfissionais;
  });

  const modalModeClass =
    phase === 'broadcast'
      ? 'tv-broadcast-mode'
      : phase === 'desfile'
      ? 'desfile-modal-mode'
      : 'tv-setup-mode';

  return (
    <div className="apuracao-modal-overlay" onClick={onClose}>
      <div className={`apuracao-modal-window ${modalModeClass}`} onClick={(e) => e.stopPropagation()}>
        {phase === 'setup' && (
          <div className="apuracao-pre-setup">
            <div className="pre-setup-header">
              <span className="pre-setup-icon">
                {divisao === 'grupo_especial' ? '👑' : '🥁'}
              </span>
              <span
                className={`divisao-pill ${
                  divisao === 'grupo_especial' ? 'divisao-especial' : 'divisao-acesso'
                }`}
              >
                {divisao === 'grupo_especial'
                  ? '👑 GRUPO ESPECIAL — NÍVEL AVANÇADO'
                  : '🥈 GRUPO DE ACESSO — NÍVEL INICIAL'}
              </span>
              <h2>Preparação para o Desfile &amp; Apuração</h2>
              <p>
                {divisao === 'grupo_especial'
                  ? 'Você compete na elite! As 11 escolas adversárias contam com cartas mais fortes e elencos altamente sinérgicos.'
                  : 'Conquiste o 1º lugar pela primeira vez para subir ao Grupo Especial!'}
              </p>
            </div>

            <div className="pre-setup-selector-box">
              <label className="pre-setup-label">
                ⚖️ Média de Notas 10 por Jurado (entre as 12 Escolas):
                <strong className="pre-setup-highlight">
                  {mediaNotasDez} {mediaNotasDez === 1 ? 'nota 10' : 'notas 10'} / jurado
                </strong>
              </label>

              <div className="rigor-number-buttons pre-setup-buttons">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`btn-rigor-num ${mediaNotasDez === num ? 'active' : ''}`}
                    onClick={() => setMediaNotasDez(num)}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <span className="pre-setup-hint">
                {mediaNotasDez <= 2
                  ? 'Rigor Elevado: poucas notas 10 serão distribuídas na avenida.'
                  : mediaNotasDez <= 5
                  ? 'Equilibrado (Padrão): distribuição clássica de notas 10 entre as cabines.'
                  : 'Generoso: chuva de notas 10 nos envelopes dos jurados.'}
              </span>
            </div>

            <div className="pre-setup-actions">
              <button type="button" className="btn-cancel-setup" onClick={onClose}>
                Voltar ao Deck
              </button>
              <button
                type="button"
                className="btn-start-tv-broadcast"
                onClick={handleStartDesfile}
              >
                🥁 Iniciar Desfile na Sapucaí
              </button>
            </div>
          </div>
        )}

        {phase === 'desfile' && resultado && (
          <DesfileAnimation
            playerResult={playerResult}
            onFinishToApuracao={handleProceedToBroadcast}
            onClose={onClose}
          />
        )}

        {phase === 'broadcast' && resultado && (
          <div className="tv-broadcast-container">
            <div className="tv-control-bar">
              <div className="tv-tabs-group">
                <button
                  type="button"
                  className={`tv-tab-btn ${abaAtiva === 'tv_quesito' ? 'active' : ''}`}
                  onClick={() => setAbaAtiva('tv_quesito')}
                >
                  📺 Quadro do Quesito (TV)
                </button>
                <button
                  type="button"
                  className={`tv-tab-btn ${abaAtiva === 'classificacao' ? 'active' : ''}`}
                  onClick={() => setAbaAtiva('classificacao')}
                >
                  🏆 Classificação Geral ({currentStep}/{totalSteps} notas)
                </button>
                <button
                  type="button"
                  className={`tv-tab-btn ${abaAtiva === 'estandarte' ? 'active' : ''} ${
                    currentStep >= totalSteps ? 'tab-estandarte-ready' : ''
                  }`}
                  onClick={() => setAbaAtiva('estandarte')}
                >
                  🏅 Estandarte de Ouro
                  {currentStep >= totalSteps &&
                    ` (${
                      resultado.estandarteDeOuro?.contagemPorEscola?.player || 0
                    })`}
                </button>
              </div>

              <div className="tv-speed-controls">
                <button
                  type="button"
                  className={`tv-play-btn ${isPlaying ? 'playing' : 'paused'}`}
                  onClick={() => {
                    if (currentStep >= totalSteps) {
                      setCurrentStep(0);
                      setIsPlaying(true);
                    } else {
                      setIsPlaying((p) => !p);
                    }
                  }}
                >
                  {currentStep >= totalSteps ? '↺ Rever' : isPlaying ? '⏸ Pausar' : '▶ Continuar'}
                </button>

                {SPEED_OPTIONS.map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    className={`tv-speed-btn ${speedId === sp.id ? 'active' : ''}`}
                    onClick={() => {
                      setSpeedId(sp.id);
                      if (currentStep < totalSteps) setIsPlaying(true);
                    }}
                  >
                    {sp.label}
                  </button>
                ))}

                {currentStep < totalSteps && (
                  <button
                    type="button"
                    className="tv-skip-btn"
                    onClick={() => {
                      setIsPlaying(false);
                      setShowingPartialStandings(false);
                      setCurrentStep(totalSteps);
                    }}
                    title="Revelar todas as notas restantes imediatamente"
                  >
                    ⏭ Final
                  </button>
                )}

                <button
                  type="button"
                  className="tv-close-btn"
                  onClick={onClose}
                  title="Fechar janela de apuração"
                >
                  ✕
                </button>
              </div>
            </div>

            {currentStep >= totalSteps && premiacaoResultado && (
              <div
                className={`apuracao-reward-banner ${
                  premiacaoResultado.pacote ||
                  (premiacaoResultado.pacotesEstandarte || []).length > 0
                    ? 'reward-won'
                    : 'reward-none'
                }`}
              >
                <div className="reward-banner-text">
                  {premiacaoResultado.pacote ? (
                    <>
                      <strong>
                        🎁 Premiação pelo {premiacaoResultado.posicao}º Lugar:{' '}
                        {premiacaoResultado.pacote.titulo}!
                      </strong>{' '}
                      <span>{premiacaoResultado.pacote.descricao}</span>
                    </>
                  ) : (
                    <>
                      <strong>
                        ⚠️ {premiacaoResultado.posicao}º Lugar — Sem pacote de colocação
                      </strong>{' '}
                      <span>
                        As duas últimas posições (11º e 12º) não recebem pacote de colocação.
                      </span>
                    </>
                  )}
                  {(premiacaoResultado.pacotesEstandarte || []).length > 0 && (
                    <strong>
                      🏅 + {premiacaoResultado.pacotesEstandarte.length} Pacote(s) Estandarte de
                      Ouro (1 Carta Especial cada)!
                    </strong>
                  )}
                  {premiacaoResultado.subiuGrupoEspecial && (
                    <div className="divisao-promocao-alert">
                      👑 <strong>ACESSO CONQUISTADO!</strong> A partir do próximo desfile você
                      competirá no <strong>Grupo Especial</strong> contra escolas com cartas
                      melhores e maiores sinergias!
                    </div>
                  )}
                  {premiacaoResultado.rebaixadoAcesso && (
                    <div className="divisao-rebaixamento-alert">
                      ⬇️ <strong>REBAIXAMENTO!</strong> Com o {premiacaoResultado.posicao}º lugar no
                      Grupo Especial, sua escola volta para o <strong>Grupo de Acesso</strong> no
                      próximo desfile.
                    </div>
                  )}
                </div>
                {(premiacaoResultado.pacote ||
                  (premiacaoResultado.pacotesEstandarte || []).length > 0) &&
                  onGoToDeposito && (
                    <button
                      type="button"
                      className="btn-open-reward-deposito"
                      onClick={onGoToDeposito}
                    >
                      📦 Abrir no Depósito
                    </button>
                  )}
              </div>
            )}

            <div className="tv-quesitos-strip">
              {QUESITOS_CONFIG.map((q, idx) => {
                const isCurrentLive = idx === liveQuesitoIdx && currentStep < totalSteps;
                const isViewed = idx === viewedQuesitoIdx;
                const isCompleted = currentStep >= (idx + 1) * 4 * numEscolas;

                return (
                  <button
                    key={q.id}
                    type="button"
                    className={`tv-quesito-pill ${isViewed ? 'viewed' : ''} ${
                      isCurrentLive ? 'live' : ''
                    } ${isCompleted ? 'done' : ''}`}
                    onClick={() => {
                      setViewedQuesitoIdx(idx);
                      setFollowLiveQuesito(idx === liveQuesitoIdx);
                      setAbaAtiva('tv_quesito');
                    }}
                  >
                    <span className="q-num">{idx + 1}º</span>
                    <span className="q-name">{q.nome}</span>
                  </button>
                );
              })}
            </div>

            {abaAtiva === 'tv_quesito' && (
              <TvQuesitoBoard
                viewedQuesitoIdx={viewedQuesitoIdx}
                activeJuradoIdxForHeader={activeJuradoIdxForHeader}
                quesitoConfigAtual={quesitoConfigAtual}
                nomeJuradoHeader={nomeJuradoHeader}
                linhasQuadroTV={linhasQuadroTV}
              />
            )}

            {abaAtiva === 'classificacao' && (
              <>
                {showingPartialStandings && isAtQuesitoBoundary && (
                  <div className="partial-standings-banner" role="status">
                    <span>
                      📊 <strong>Classificação Parcial</strong> após o{' '}
                      <strong>
                        {liveQuesitoIdx + 1}º Quesito ({QUESITOS_CONFIG[liveQuesitoIdx]?.nome})
                      </strong>{' '}
                      — seguindo para o próximo quesito em 5s...
                    </span>
                    <button
                      type="button"
                      className="btn-skip-partial-standings"
                      onClick={() => {
                        setShowingPartialStandings(false);
                        setAbaAtiva('tv_quesito');
                        setCurrentStep((prev) => Math.min(totalSteps, prev + 1));
                      }}
                    >
                      Próximo Quesito →
                    </button>
                  </div>
                )}
                <StandingsTable
                  rankingParcial={rankingParcial}
                  slotsConfig={slotsConfig}
                  escolaDeckExpandidaId={escolaDeckExpandidaId}
                  onToggleExpandDeck={(id) =>
                    setEscolaDeckExpandidaId((prev) => (prev === id ? null : id))
                  }
                  estandarteContagem={
                    currentStep >= totalSteps
                      ? resultado.estandarteDeOuro?.contagemPorEscola || {}
                      : null
                  }
                />
              </>
            )}

            {abaAtiva === 'estandarte' && (
              <EstandarteOuroPanel
                estandarteDeOuro={resultado.estandarteDeOuro}
                apuracaoConcluida={currentStep >= totalSteps}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
