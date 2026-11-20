import React, { useState, useEffect, useMemo } from 'react';
import { gerarApuracaoCompleta, QUESITOS_CONFIG } from '../utils/apuracao';
import DesfileAnimation from './DesfileAnimation';

/**
 * Nomes fictícios/tradicionais dos 4 jurados de cada um dos 10 quesitos para o cabeçalho da TV
 */
const JURADOS_NOMES_POR_QUESITO = {
  alegoria: ['Madson Oliveira', 'Soter Bentes', 'Walber Ângelo', 'Teresa Piva'],
  fantasia: ['Paulo Paradela', 'Regina Oliva', 'Wagner Louza', 'Sérgio Henrique'],
  bateria: ['Luis Perez', 'Ary Cohen', 'Philipe Galdino', 'Mila Schiavo'],
  enredo: ['Johny Soares', 'Artur Nunes', 'Carolina Vieira', 'Marcelo Figueira'],
  harmonia: ['Jardel Maia', 'Rodrigo Lima', 'Bruno Marques', 'Miriam Chagas'],
  evolucao: ['Verônica Torres', 'Mateus Dutra', 'Lucila Novaes', 'Gerson Martins'],
  samba: ['Célia Souto', 'Alfredo Del-Penho', 'Felipe Trotta', 'Alice Serrano'],
  comissao: ['Rafaela Ribeiro', 'Roni Silva', 'Paola Novaes', 'Gustavo Passo'],
  casal: ['Beatriz Badejo', 'Mônica Barbosa', 'João Wlamir', ' Áurea Hämmerli'],
  conjunto: ['Sulamita Trzcina', 'Wilson Martinez', 'Helena Theodoro', 'Ricardo Ottoboni']
};

/**
 * Velocidades de leitura nota a nota na transmissão de TV
 */
const SPEED_OPTIONS = [
  { id: 'slow', label: '🐢 Lento (Padrão)', ms: 550 },
  { id: 'medium', label: '▶️ Médio', ms: 180 },
  { id: 'fast', label: '⏩ Rápido', ms: 55 },
  { id: 'turbo', label: '⚡ Quase Automático', ms: 12 }
];

/**
 * Formata nota no padrão da TV Globo (10 sem casa decimal, 9.9 com 1 casa decimal)
 */
function formatNotaTV(val) {
  if (val === null || val === undefined) return '';
  const n = Number(val);
  if (n >= 9.99) return '10';
  return n.toFixed(1);
}

/**
 * Abrevia o nome da escola para caber com elegância no box da TV quando necessário
 */
function formatSchoolNameTV(nome = '') {
  const map = {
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
    'Portela': 'Portela'
  };
  return map[nome] || nome;
}

export default function ApuracaoModal({ isOpen, onClose, deck, slotsConfig, catalogo }) {
  // Etapa 1: 'setup' (escolha da média de notas 10 antes da apuração) | Etapa 2: 'broadcast' (transmissão nota a nota na TV)
  const [phase, setPhase] = useState('setup');
  const [mediaNotasDez, setMediaNotasDez] = useState(4);
  const [resultado, setResultado] = useState(null);

  // Total de passos de leitura individual: 10 quesitos * 4 jurados * 12 escolas = 480 notas
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedId, setSpeedId] = useState('slow');

  // Quesito exibido no quadro da TV (acompanha automaticamente o quesito sendo lido, mas permite clicar em outro)
  const [viewedQuesitoIdx, setViewedQuesitoIdx] = useState(0);
  const [followLiveQuesito, setFollowLiveQuesito] = useState(true);

  // Aba ativa: 'tv_quesito' (Quadro de TV das 12 Escolas no Quesito - padrão) | 'classificacao' (Ranking Geral)
  const [abaAtiva, setAbaAtiva] = useState('tv_quesito');
  const [escolaDeckExpandidaId, setEscolaDeckExpandidaId] = useState(null);

  // Sempre que o modal abre, vai para a tela pré-apuração (setup) sem revelar o cálculo
  useEffect(() => {
    if (isOpen) {
      setPhase('setup');
      setResultado(null);
      setCurrentStep(0);
      setIsPlaying(false);
      setSpeedId('slow');
      setViewedQuesitoIdx(0);
      setFollowLiveQuesito(true);
      setAbaAtiva('tv_quesito');
    }
  }, [isOpen]);

  // Ordem fixa das 12 escolas no quadro da TV (ordem de desfile: machine_1..machine_11 + player)
  const escolasOrdemDesfile = useMemo(() => {
    if (!resultado || !resultado.classificacaoFinal) return [];
    const copy = [...resultado.classificacaoFinal];
    copy.sort((a, b) => {
      if (a.isPlayer) return 1; // Jogador fecha o quadro na última linha (como na TV!)
      if (b.isPlayer) return -1;
      return a.idParticipante.localeCompare(b.idParticipante, undefined, { numeric: true });
    });
    return copy;
  }, [resultado]);

  const totalSteps = 10 * 4 * (escolasOrdemDesfile.length || 12); // 480 passos

  // Quesito e jurado ativos no passo atual da transmissão
  const numEscolas = escolasOrdemDesfile.length || 12;
  const activeStepIndex = Math.min(currentStep, totalSteps - 1);
  const liveQuesitoIdx = Math.floor(activeStepIndex / (4 * numEscolas));
  const remAfterQuesito = activeStepIndex % (4 * numEscolas);
  const liveJuradoIdx = Math.floor(remAfterQuesito / numEscolas);
  const liveEscolaIdx = remAfterQuesito % numEscolas;

  // Sincroniza o quesito visível com o quesito sendo lido ao vivo
  useEffect(() => {
    if (followLiveQuesito && phase === 'broadcast') {
      setViewedQuesitoIdx(liveQuesitoIdx);
    }
  }, [liveQuesitoIdx, followLiveQuesito, phase]);

  // Timer da leitura nota a nota
  useEffect(() => {
    if (phase !== 'broadcast' || !isPlaying) return;
    if (currentStep >= totalSteps) {
      setIsPlaying(false);
      return;
    }

    const speedObj = SPEED_OPTIONS.find((s) => s.id === speedId) || SPEED_OPTIONS[0];
    const timer = setTimeout(() => {
      setCurrentStep((prev) => Math.min(totalSteps, prev + 1));
    }, speedObj.ms);

    return () => clearTimeout(timer);
  }, [phase, isPlaying, currentStep, totalSteps, speedId]);

  if (!isOpen) return null;

  // 1. Calcula o resultado oficial e inicia a animação 2D do Desfile antes da apuração
  const handleStartDesfile = () => {
    const novo = gerarApuracaoCompleta(deck, slotsConfig, mediaNotasDez, null, catalogo);
    setResultado(novo);
    setPhase('desfile');
    setCurrentStep(0);
    setViewedQuesitoIdx(0);
    setFollowLiveQuesito(true);
    setAbaAtiva('tv_quesito');
    setIsPlaying(false);
  };

  // 2. Após o fim do desfile, segue para a transmissão da apuração na TV usando o mesmo resultado
  const handleProceedToBroadcast = () => {
    setPhase('broadcast');
    setCurrentStep(0);
    setViewedQuesitoIdx(0);
    setFollowLiveQuesito(true);
    setAbaAtiva('tv_quesito');
    setIsPlaying(true);
  };

  const playerResult = resultado?.classificacaoFinal?.find((e) => e.isPlayer) || null;

  // Calcula os dados do quadro da TV para o quesito visualizado e o total acumulado até `currentStep`
  const quesitoConfigAtual = QUESITOS_CONFIG[viewedQuesitoIdx] || QUESITOS_CONFIG[0];
  const juradosNomes = JURADOS_NOMES_POR_QUESITO[quesitoConfigAtual.id] || [
    'Jurado 1',
    'Jurado 2',
    'Jurado 3',
    'Jurado 4'
  ];
  const activeJuradoIdxForHeader =
    viewedQuesitoIdx === liveQuesitoIdx ? liveJuradoIdx : 3;
  const nomeJuradoHeader = juradosNomes[activeJuradoIdxForHeader] || juradosNomes[0];

  // Monta as linhas das 12 escolas para o Quadro de TV
  const linhasQuadroTV = escolasOrdemDesfile.map((esc, eIdx) => {
    // 1. Notas dos 4 jurados no quesito visualizado (`viewedQuesitoIdx`)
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

    // O Descarte (menor nota dos 4 jurados do quesito) aparece assim que as 4 notas da escola neste quesito foram lidas
    const todas4Lidas = notasReveladasNoQuesito.every((n) => n !== null);
    const notaDescarte = todas4Lidas ? Math.min(...notasReveladasNoQuesito) : null;

    // 2. Total acumulado da escola considerando todos os quesitos/jurados já lidos até `currentStep`
    let somaTotalAcumulada = 0;
    let algumaNotaLida = false;

    for (let q = 0; q < 10; q++) {
      const quesitoData = esc.quesitos[q];
      const lidasNesteQ = [];
      for (let j = 0; j < 4; j++) {
        const stepIdx = q * (4 * numEscolas) + j * numEscolas + eIdx;
        if (currentStep > stepIdx) {
          lidasNesteQ.push(quesitoData.notas[j]);
          algumaNotaLida = true;
        }
      }
      if (lidasNesteQ.length === 4) {
        // Com as 4 notas do quesito lidas, soma todas as 4 (ou 3 válidas conforme regra; aqui somamos as notas válidas mantendo consistência com o placar)
        somaTotalAcumulada += lidasNesteQ.reduce((a, b) => a + b, 0);
      } else if (lidasNesteQ.length > 0) {
        somaTotalAcumulada += lidasNesteQ.reduce((a, b) => a + b, 0);
      }
    }

    return {
      ...esc,
      nomeTV: formatSchoolNameTV(esc.escolaNome || esc.nomeEscola),
      notasQuesito: notasReveladasNoQuesito,
      notaDescarte,
      totalAcumulado: algumaNotaLida ? Number(somaTotalAcumulada.toFixed(1)) : null,
      isReadingThisRowNow,
      readingJuradoCol
    };
  });

  // Ranking ordenado pelo total acumulado até o momento (para a aba de Classificação Geral)
  const rankingParcial = [...linhasQuadroTV].sort((a, b) => {
    const ta = a.totalAcumulado || 0;
    const tb = b.totalAcumulado || 0;
    if (tb !== ta) return tb - ta;
    return b.mediaGeralProfissionais - a.mediaGeralProfissionais;
  });

  return (
    <div className="apuracao-modal-overlay" onClick={onClose}>
      <div
        className={`apuracao-modal-window ${
          phase === 'broadcast'
            ? 'tv-broadcast-mode'
            : phase === 'desfile'
            ? 'desfile-modal-mode'
            : 'tv-setup-mode'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ==================== ETAPA 1: SELETOR ANTES DO DESFILE E APURAÇÃO ==================== */}
        {phase === 'setup' && (
          <div className="apuracao-pre-setup">
            <div className="pre-setup-header">
              <span className="pre-setup-icon">🥁</span>
              <h2>Preparação para o Desfile &amp; Apuração</h2>
              <p>
                Defina a média de notas 10 por jurado antes de entrar na Marquês de Sapucaí.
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

        {/* ==================== ETAPA 2: ANIMAÇÃO 2D DO DESFILE + COMENTÁRIOS ==================== */}
        {phase === 'desfile' && resultado && (
          <DesfileAnimation
            playerResult={playerResult}
            onFinishToApuracao={handleProceedToBroadcast}
            onClose={onClose}
          />
        )}

        {/* ==================== ETAPA 3: TRANSMISSÃO DE TV NOTA A NOTA ==================== */}
        {phase === 'broadcast' && resultado && (
          <div className="tv-broadcast-container">
            {/* Barra de Controles da Transmissão (Velocidade, Progresso e Abas) */}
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
              </div>

              {/* Controles de Ritmo de Leitura */}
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
                  {currentStep >= totalSteps
                    ? '↺ Rever'
                    : isPlaying
                    ? '⏸ Pausar'
                    : '▶ Continuar'}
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

            {/* Seletor Rápido dos 10 Quesitos */}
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

            {/* ==================== ABA 1: QUADRO PADRÃO DA TV (12 ESCOLAS x 4 JURADOS) ==================== */}
            {abaAtiva === 'tv_quesito' && (
              <div className="tv-screen-stage">
                {/* Cabeçalho Superior Estilo TV Globo: Nome do Quesito + Nome e Foto do Jurado */}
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

                    {/* Retrato / Avatar Quadrado do Jurado com Moldura Branca da TV */}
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
                          x="21"
                          y="20"
                          width="18"
                          height="4"
                          rx="1"
                          fill="none"
                          stroke="#1e293b"
                          strokeWidth="1.5"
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
                        {/* Nome da Escola no Box Chanfrado da TV */}
                        <div className="tv-school-name-cell">
                          <span className="tv-school-name-text">
                            {row.nomeTV}
                            {row.isPlayer && <em className="tv-you-tag">★ VOCÊ</em>}
                          </span>
                        </div>

                        {/* 4 Colunas das Notas dos 4 Jurados no Quesito */}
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

                        {/* Coluna TOTAL Acumulado */}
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
            )}

            {/* ==================== ABA 2: CLASSIFICAÇÃO GERAL E DECKS ==================== */}
            {abaAtiva === 'classificacao' && (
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
                            </td>
                            {esc.quesitos.map((q, qIdx) => {
                              // Soma lida até o momento neste quesito
                              let sub = 0;
                              let lidas = 0;
                              for (let j = 0; j < 4; j++) {
                                const eOriginalIdx = escolasOrdemDesfile.findIndex(
                                  (x) => x.idParticipante === esc.idParticipante
                                );
                                const st = qIdx * (4 * numEscolas) + j * numEscolas + eOriginalIdx;
                                if (currentStep > st) {
                                  sub += q.notas[j];
                                  lidas++;
                                }
                              }
                              return (
                                <td key={q.id} className="q-sub-cell">
                                  {lidas > 0 ? sub.toFixed(1) : '—'}
                                </td>
                              );
                            })}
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
                                onClick={() =>
                                  setEscolaDeckExpandidaId(
                                    isDeckExpanded ? null : esc.idParticipante
                                  )
                                }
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
                                        ? esc.stats?.cardBonusesMap?.[c.uid]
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
            )}
          </div>
        )}
      </div>
    </div>
  );
}
