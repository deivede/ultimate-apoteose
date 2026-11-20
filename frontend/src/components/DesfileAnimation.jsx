import React, { useState, useEffect, useMemo, useRef } from 'react';
import { getSchoolSlug } from './SchoolLogoCSS';

/**
 * Paleta de cores oficial (primária, secundária e destaque) de cada escola para colorir
 * os carros alegóricos, bandeira e alas do desfile 2D.
 */
const SCHOOL_PALETTES = {
  portela: { primary: '#0284c7', secondary: '#ffffff', accent: '#facc15' },
  mangueira: { primary: '#16a34a', secondary: '#ec4899', accent: '#facc15' },
  'beija-flor': { primary: '#1d4ed8', secondary: '#ffffff', accent: '#60a5fa' },
  salgueiro: { primary: '#dc2626', secondary: '#ffffff', accent: '#facc15' },
  mocidade: { primary: '#16a34a', secondary: '#ffffff', accent: '#facc15' },
  imperatriz: { primary: '#15803d', secondary: '#ffffff', accent: '#eab308' },
  tijuca: { primary: '#1e3a8a', secondary: '#facc15', accent: '#38bdf8' },
  'vila-isabel': { primary: '#0284c7', secondary: '#ffffff', accent: '#facc15' },
  'grande-rio': { primary: '#16a34a', secondary: '#dc2626', accent: '#ffffff' },
  viradouro: { primary: '#dc2626', secondary: '#ffffff', accent: '#facc15' },
  tuiuti: { primary: '#1e3a8a', secondary: '#facc15', accent: '#ffffff' },
  'porto-da-pedra': { primary: '#dc2626', secondary: '#ffffff', accent: '#f59e0b' },
  'uniao-da-ilha': { primary: '#1d4ed8', secondary: '#dc2626', accent: '#ffffff' },
  'uniao-de-marica': { primary: '#dc2626', secondary: '#ffffff', accent: '#facc15' },
  'default-escola': { primary: '#0284c7', secondary: '#facc15', accent: '#ffffff' }
};

/**
 * Gera os comentários narrados passo a passo de forma enigmática e com clima de suspense,
 * sem escancarar o quesito nem dar certeza absoluta do que o jurado anotou.
 */
function buildCommentaryTimeline(playerResult) {
  if (!playerResult) return [];

  const getQuesitoScore = (id) => {
    const q = playerResult.quesitos?.find((item) => item.id === id);
    return q ? Number(q.subtotal) : 39.5;
  };

  const nome = playerResult.escolaNome || 'A escola';
  const comissao = getQuesitoScore('comissao');
  const casal = getQuesitoScore('casal');
  const alegoria = getQuesitoScore('alegoria');
  const fantasia = getQuesitoScore('fantasia');
  const enredo = getQuesitoScore('enredo');
  const bateria = getQuesitoScore('bateria');
  const samba = getQuesitoScore('samba');
  const harmonia = getQuesitoScore('harmonia');
  const evolucao = getQuesitoScore('evolucao');

  const events = [];

  // 1. Entrada na avenida
  events.push({
    at: 2,
    text: `${nome} está preparada para entrar na avenida! As luzes se acendem e a sirene anuncia o início do desfile.`
  });

  // 2. Comissão de Frente
  if (comissao >= 39.8) {
    events.push({
      at: 14,
      text: 'A linha de frente surpreendeu quem estava nas frisas! Muitos aplausos na passagem — vamos ver se os jurados tiveram a mesma leitura.'
    });
  } else if (comissao >= 39.3) {
    events.push({
      at: 14,
      text: 'A abertura passou limpa e organizada, sem grandes sustos, mas resta saber se teve o impacto que a cabine espera.'
    });
  } else {
    events.push({
      at: 14,
      text: 'Opa... um integrante acabou escorregando bem ali na frente! Teve o erro, mas daqui de cima não dá para saber se o jurado viu ou se tira ponto.'
    });
  }

  // 3. Casal de Mestre-Sala e Porta-Bandeira
  if (casal >= 39.8) {
    events.push({
      at: 27,
      text: 'Que giro bonito do pavilhão! O público reagiu de imediato — se depender da arquibancada, promete vir coisa boa nos envelopes.'
    });
  } else if (casal >= 39.3) {
    events.push({
      at: 27,
      text: 'O casal fez o bailado com cuidado contra o vento. Passou seguro, mas o olhar do julgador lá em cima é sempre exigente.'
    });
  } else {
    events.push({
      at: 27,
      text: 'Vento traiçoeiro na pista... a bandeira deu uma leve enrolada no giro! A recuperação foi rápida, então não se sabe se vai descontar décimo.'
    });
  }

  // 4. Abre-Alas e Alegorias
  if (alegoria >= 39.8) {
    events.push({
      at: 40,
      text: 'As alegorias estão sendo aplaudidas pelo público! Muito brilho e acabamento chamando atenção desde o Abre-Alas.'
    });
  } else if (alegoria >= 39.3) {
    events.push({
      at: 40,
      text: 'Os carros avançam bem iluminados pela passarela. O conjunto visual agrada, embora alguns detalhes só sejam vistos de perto pela cabine.'
    });
  } else {
    events.push({
      at: 40,
      text: 'Atenção no segundo carro: uma parte da iluminação falhou por alguns segundos. Voltou logo depois, mas fica a dúvida se a cabine anotou.'
    });
  }

  // 5. Fantasias e Enredo
  const mediaVisual = (fantasia + enredo) / 2;
  if (mediaVisual >= 39.75) {
    events.push({
      at: 53,
      text: 'O colorido das alas está impressionando e a história parece fácil de acompanhar. Clima muito positivo nas arquibancadas.'
    });
  } else if (mediaVisual >= 39.25) {
    events.push({
      at: 53,
      text: 'As alas passam bem vestidas e a narrativa segue seu curso, ainda que alguns setores pareçam mais discretos que outros.'
    });
  } else {
    events.push({
      at: 53,
      text: 'Alguns adereços parecem ter sofrido no calor da pista e parte da história ficou um pouco aberta à interpretação. Vamos ver como o júri avalia.'
    });
  }

  // 6. Bateria
  if (bateria >= 39.8) {
    events.push({
      at: 66,
      text: 'A arquibancada levantou na paradinha! O ritmo empolgou a Sapucaí inteira — sinal forte, mas só a apuração vai confirmar.'
    });
  } else if (bateria >= 39.3) {
    events.push({
      at: 66,
      text: 'Os ritmistas mantêm a pulsação firme no meio da avenida, apostando na regularidade sem arriscar demais.'
    });
  } else {
    events.push({
      at: 66,
      text: 'Hum... pareceu haver uma pequena desencontrada na retomada do ritmo ali perto do recuo. Foi coisa de segundos — será que o jurado percebeu?'
    });
  }

  // 7. Samba-Enredo & Harmonia
  const mediaCanto = (samba + harmonia) / 2;
  if (mediaCanto >= 39.75) {
    events.push({
      at: 78,
      text: 'O refrão está ecoando forte pelo Sambódromo! Dá para ouvir o canto vindo das alas e das arquibancadas ao mesmo tempo.'
    });
  } else if (mediaCanto >= 39.25) {
    events.push({
      at: 78,
      text: 'O carro de som sustenta bem o andamento e boa parte da escola acompanha o canto ao longo da pista.'
    });
  } else {
    events.push({
      at: 78,
      text: 'Em alguns trechos o canto deu uma caída de volume. A comunidade tentou puxar de volta, mas não se sabe se isso pesa na caneta.'
    });
  }

  // 8. Evolução
  if (evolucao >= 39.8) {
    events.push({
      at: 89,
      text: 'A escola caminha solta e bem compacta rumo à dispersão, administrando o relógio com tranquilidade.'
    });
  } else if (evolucao >= 39.3) {
    events.push({
      at: 89,
      text: 'Reta final controlada na pista, com os diretores ajustando o passo das últimas alas para fechar no tempo.'
    });
  } else {
    events.push({
      at: 89,
      text: 'Chegou a abrir um pequeno claro entre um carro e a ala de trás... conseguiram fechar rápido, mas fica o mistério se algum jurado viu.'
    });
  }

  // 9. Impressão Final do Público na Apoteose
  const pos = playerResult.posicao || 6;
  if (pos <= 3) {
    events.push({
      at: 98,
      text: 'O público gostou muito! A arquibancada inteira está cantando o samba na Apoteose e a escola sai da avenida com moral lá em cima.'
    });
  } else if (pos <= 6) {
    events.push({
      at: 98,
      text: 'Bons aplausos na dispersão! O público curtiu a apresentação e agora é aguardar os envelopes para ver onde a escola vai chegar.'
    });
  } else if (pos <= 9) {
    events.push({
      at: 98,
      text: 'Fim de desfile! A torcida aplaude o empenho na avenida, mas o clima é de suspense total para saber o peso de cada detalhe.'
    });
  } else {
    events.push({
      at: 98,
      text: 'A escola encerra a passagem sob aplausos de apoio da comunidade. Houve momentos de tensão na pista — só a apuração vai dizer o estrago.'
    });
  }

  return events;
}

/**
 * Gera os pontinhos coloridos de público nas arquibancadas uma única vez.
 */
function generateCrowdDots(count, seedOffset) {
  const colors = ['#facc15', '#38bdf8', '#f472b6', '#4ade80', '#ffffff', '#fb923c', '#c084fc'];
  const dots = [];
  for (let i = 0; i < count; i++) {
    const x = 22 + ((i * 37 + seedOffset * 13) % 696);
    const y = 8 + ((i * 19 + seedOffset * 7) % 52);
    const color = colors[(i + seedOffset) % colors.length];
    dots.push({ x, y, color });
  }
  return dots;
}

export default function DesfileAnimation({ playerResult, onFinishToApuracao, onClose }) {
  // Progresso do desfile de 0 a 100
  const [progress, setProgress] = useState(0);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const chatEndRef = useRef(null);

  const schoolName = playerResult?.escolaNome || 'Sua Escola';
  const slug = getSchoolSlug(schoolName);
  const palette = SCHOOL_PALETTES[slug] || SCHOOL_PALETTES['default-escola'];

  const commentaryEvents = useMemo(
    () => buildCommentaryTimeline(playerResult),
    [playerResult]
  );

  const crowdNorth = useMemo(() => generateCrowdDots(110, 1), []);
  const crowdSouth = useMemo(() => generateCrowdDots(110, 2), []);

  // Animação suave e cadenciada do desfile (0 -> 100%)
  useEffect(() => {
    if (progress >= 100) return;

    const tickMs = 50;
    // Em 1x leva ~38 segundos para a escola evoluir com calma pela Marquês de Sapucaí
    const increment = (100 / (38000 / tickMs)) * speedMultiplier;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        return next >= 100 ? 100 : next;
      });
    }, tickMs);

    return () => clearInterval(timer);
  }, [progress >= 100, speedMultiplier]);

  // Mensagens visíveis até o momento atual do desfile
  const visibleMessages = useMemo(
    () => commentaryEvents.filter((ev) => progress >= ev.at),
    [commentaryEvents, progress]
  );

  // Auto-scroll para a última mensagem do narrador
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [visibleMessages.length]);

  const isFinished = progress >= 100;

  // Posição X base do cortejo no SVG (viewBox width = 740).
  // O cortejo tem ~880px de comprimento, entrando pela esquerda (-900) e cruzando até a Apoteose (+760)
  const paradeOffsetX = -860 + (progress / 100) * 1580;

  // Leve balanço vertical das alas para simular a ginga dos componentes
  const swayY = Math.sin(progress * 0.9) * 2.2;

  return (
    <div className="desfile-stage-wrapper">
      {/* Topo da Janela de Desfile */}
      <div className="desfile-top-bar">
        <div className="desfile-title-group">
          <span className="desfile-live-dot" />
          <span className="desfile-live-badge">AO VIVO NA SAPUCAÍ</span>
          <h2 className="desfile-school-heading">{schoolName}</h2>
        </div>

        <div className="desfile-top-controls">
          <button
            type="button"
            className={`desfile-speed-btn ${speedMultiplier === 1 ? 'active' : ''}`}
            onClick={() => setSpeedMultiplier(1)}
          >
            1x
          </button>
          <button
            type="button"
            className={`desfile-speed-btn ${speedMultiplier === 2.5 ? 'active' : ''}`}
            onClick={() => setSpeedMultiplier(2.5)}
          >
            2.5x ⚡
          </button>
          {!isFinished && (
            <button
              type="button"
              className="desfile-skip-btn"
              onClick={() => setProgress(100)}
            >
              ⏭ Finalizar Desfile
            </button>
          )}
          <button type="button" className="tv-close-btn" onClick={onClose} title="Fechar">
            ✕
          </button>
        </div>
      </div>

      {/* Corpo Dividido: Esquerda = Sambódromo 2D Top-Down | Direita = Comentários */}
      <div className="desfile-split-body">
        {/* ==================== ESQUERDA: SAMBÓDROMO 2D VISTO DE CIMA ==================== */}
        <div className="desfile-avenue-panel">
          <svg
            className="sambodromo-svg"
            viewBox="0 0 740 440"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="pistaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="50%" stopColor="#475569" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <clipPath id="avenueClip">
                <rect x="0" y="96" width="740" height="248" />
              </clipPath>
            </defs>

            {/* Fundo Externo */}
            <rect width="740" height="440" fill="#1e293b" />

            {/* ==================== ARQUIBANCADA NORTE (TOPO) ==================== */}
            <g id="Arquibancada_Norte">
              <rect x="10" y="10" width="720" height="72" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="2" />
              {/* Degraus da arquibancada */}
              <line x1="14" y1="28" x2="726" y2="28" stroke="#1e293b" strokeWidth="2" />
              <line x1="14" y1="46" x2="726" y2="46" stroke="#1e293b" strokeWidth="2" />
              <line x1="14" y1="64" x2="726" y2="64" stroke="#1e293b" strokeWidth="2" />
              {/* Público colorido */}
              {crowdNorth.map((d, idx) => (
                <circle key={idx} cx={d.x} cy={12 + d.y} r="2.8" fill={d.color} opacity="0.88" />
              ))}
              {/* Cabine de Jurados Norte */}
              <rect x="330" y="66" width="84" height="18" rx="3" fill="#eab308" stroke="#fef08a" strokeWidth="1.5" />
              <text x="372" y="79" fill="#0f172a" fontSize="9" fontWeight="900" textAnchor="middle">
                CABINE JURADOS
              </text>
              <text x="24" y="23" fill="#94a3b8" fontSize="9" fontWeight="800" letterSpacing="1">
                ARQUIBANCADA NORTE · CAMAROTES
              </text>
            </g>

            {/* ==================== PISTA DA MARQUÊS DE SAPUCAÍ ==================== */}
            <g id="Pista_Sapucai">
              <rect x="0" y="96" width="740" height="248" fill="url(#pistaGrad)" />
              {/* Meio-fio branco e amarelo */}
              <rect x="0" y="96" width="740" height="6" fill="#f8fafc" />
              <rect x="0" y="338" width="740" height="6" fill="#f8fafc" />
              {/* Linha central da pista */}
              <line
                x1="0"
                y1="220"
                x2="740"
                y2="220"
                stroke="#e2e8f0"
                strokeWidth="2.5"
                strokeDasharray="16 14"
                opacity="0.55"
              />
              {/* Faixa de Largada (Concentração) */}
              <rect x="28" y="102" width="6" height="236" fill="#facc15" opacity="0.7" />
              <text
                x="18"
                y="220"
                fill="#fef08a"
                fontSize="10"
                fontWeight="800"
                textAnchor="middle"
                transform="rotate(-90 18 220)"
                letterSpacing="1.5"
              >
                CONCENTRAÇÃO
              </text>

              {/* Recuo da Bateria (embaixo na pista) */}
              <rect
                x="410"
                y="302"
                width="105"
                height="36"
                rx="4"
                fill="#1e293b"
                stroke="#facc15"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                opacity="0.85"
              />
              <text x="462" y="324" fill="#fef08a" fontSize="8.5" fontWeight="800" textAnchor="middle">
                RECUO DA BATERIA
              </text>

              {/* Arco da Praça da Apoteose (Direita) */}
              <rect x="692" y="102" width="10" height="236" fill="#f8fafc" opacity="0.9" />
              <rect x="684" y="102" width="4" height="236" fill="#eab308" />
              <text
                x="722"
                y="220"
                fill="#f8fafc"
                fontSize="10"
                fontWeight="900"
                textAnchor="middle"
                transform="rotate(90 722 220)"
                letterSpacing="1.8"
              >
                APOTEOSE
              </text>
            </g>

            {/* ==================== CORTEJO EM MOVIMENTO (VISTA DE CIMA) ==================== */}
            <g clipPath="url(#avenueClip)">
              <g transform={`translate(${paradeOffsetX.toFixed(1)}, 0)`}>
                {/* 9. ALA 3 (ENCERRAMENTO) - Pos X: 0..90 */}
                <g transform={`translate(10, ${(165 + swayY).toFixed(1)})`}>
                  {[0, 1, 2, 3].map((col) =>
                    [0, 1, 2, 3].map((row) => (
                      <circle
                        key={`a3_${col}_${row}`}
                        cx={col * 19}
                        cy={row * 28 + (col % 2 === 0 ? 4 : -4)}
                        r="7"
                        fill={row % 2 === 0 ? palette.primary : palette.secondary}
                        stroke={palette.accent}
                        strokeWidth="1.5"
                      />
                    ))
                  )}
                  <text x="28" y="124" fill="#e2e8f0" fontSize="8" fontWeight="800" textAnchor="middle">
                    ALA 3
                  </text>
                </g>

                {/* 8. CARRO ALEGÓRICO 3 (ENCERRAMENTO) - Pos X: 110..225 */}
                <g transform="translate(115, 162)">
                  <rect
                    x="0"
                    y="0"
                    width="110"
                    height="116"
                    rx="12"
                    fill={palette.primary}
                    stroke="#facc15"
                    strokeWidth="3"
                  />
                  <rect
                    x="10"
                    y="12"
                    width="90"
                    height="92"
                    rx="8"
                    fill={palette.secondary}
                    opacity="0.9"
                  />
                  {/* Esculturas vistas de cima */}
                  <circle cx="55" cy="58" r="24" fill={palette.primary} stroke="#facc15" strokeWidth="2.5" />
                  <circle cx="55" cy="58" r="10" fill="#facc15" />
                  <circle cx="22" cy="24" r="7" fill="#facc15" />
                  <circle cx="88" cy="24" r="7" fill="#facc15" />
                  <circle cx="22" cy="92" r="7" fill="#facc15" />
                  <circle cx="88" cy="92" r="7" fill="#facc15" />
                  <text x="55" y="130" fill="#fef08a" fontSize="8.5" fontWeight="800" textAnchor="middle">
                    CARRO 3
                  </text>
                </g>

                {/* 7. ALA 2 - Pos X: 250..335 */}
                <g transform={`translate(252, ${(165 - swayY).toFixed(1)})`}>
                  {[0, 1, 2, 3].map((col) =>
                    [0, 1, 2, 3].map((row) => (
                      <circle
                        key={`a2_${col}_${row}`}
                        cx={col * 19}
                        cy={row * 28 + (col % 2 === 0 ? -4 : 4)}
                        r="7"
                        fill={col % 2 === 0 ? palette.secondary : palette.primary}
                        stroke={palette.accent}
                        strokeWidth="1.5"
                      />
                    ))
                  )}
                  <text x="28" y="124" fill="#e2e8f0" fontSize="8" fontWeight="800" textAnchor="middle">
                    ALA 2
                  </text>
                </g>

                {/* 6. BATERIA (RITMISTAS + SURDOS DOURADOS) - Pos X: 350..450 */}
                <g transform={`translate(352, ${(162 + swayY * 0.6).toFixed(1)})`}>
                  <rect
                    x="-6"
                    y="-4"
                    width="96"
                    height="122"
                    rx="10"
                    fill="rgba(250, 204, 21, 0.14)"
                    stroke="#facc15"
                    strokeWidth="1.2"
                    strokeDasharray="4 3"
                  />
                  {[0, 1, 2, 3, 4].map((col) =>
                    [0, 1, 2, 3, 4].map((row) => (
                      <g key={`bat_${col}_${row}`} transform={`translate(${col * 18 + 6}, ${row * 23 + 10})`}>
                        <circle r="6" fill={palette.primary} stroke="#facc15" strokeWidth="1.8" />
                        <circle cx="4" cy="0" r="3" fill="#fef08a" />
                      </g>
                    ))
                  )}
                  <text x="42" y="131" fill="#facc15" fontSize="8.5" fontWeight="900" textAnchor="middle">
                    BATERIA
                  </text>
                </g>

                {/* 5. CARRO ALEGÓRICO 2 (CENTRAL) - Pos X: 470..595 */}
                <g transform="translate(470, 158)">
                  <rect
                    x="0"
                    y="0"
                    width="124"
                    height="124"
                    rx="16"
                    fill={palette.secondary}
                    stroke="#facc15"
                    strokeWidth="3.5"
                  />
                  <polygon
                    points="62,12 110,62 62,112 14,62"
                    fill={palette.primary}
                    stroke="#facc15"
                    strokeWidth="2.5"
                  />
                  <circle cx="62" cy="62" r="20" fill="#facc15" stroke="#ffffff" strokeWidth="2" />
                  <circle cx="62" cy="62" r="8" fill={palette.primary} />
                  <text x="62" y="138" fill="#fef08a" fontSize="8.5" fontWeight="800" textAnchor="middle">
                    CARRO 2
                  </text>
                </g>

                {/* 4. ALA 1 - Pos X: 618..700 */}
                <g transform={`translate(620, ${(165 + swayY).toFixed(1)})`}>
                  {[0, 1, 2, 3].map((col) =>
                    [0, 1, 2, 3].map((row) => (
                      <circle
                        key={`a1_${col}_${row}`}
                        cx={col * 19}
                        cy={row * 28 + (col % 2 === 0 ? 4 : -4)}
                        r="7"
                        fill={row % 2 === 0 ? palette.primary : palette.secondary}
                        stroke={palette.accent}
                        strokeWidth="1.5"
                      />
                    ))
                  )}
                  <text x="28" y="124" fill="#e2e8f0" fontSize="8" fontWeight="800" textAnchor="middle">
                    ALA 1
                  </text>
                </g>

                {/* 3. CARRO 1 (ABRE-ALAS) - Pos X: 720..855 */}
                <g transform="translate(718, 154)">
                  {/* Corpo monumental do Abre-Alas com proa apontada para a direita */}
                  <path
                    d="M0,12 Q0,0 14,0 L110,0 L138,66 L110,132 L14,132 Q0,132 0,120 Z"
                    fill={palette.primary}
                    stroke="#facc15"
                    strokeWidth="3.5"
                  />
                  <path
                    d="M14,16 L98,16 L120,66 L98,116 L14,116 Z"
                    fill={palette.secondary}
                    opacity="0.92"
                  />
                  {/* Estrela e cúpula dourada do Abre-Alas */}
                  <circle cx="64" cy="66" r="28" fill={palette.primary} stroke="#facc15" strokeWidth="3" />
                  <polygon
                    points="64,43 70,58 86,58 73,67 78,83 64,73 50,83 55,67 42,58 58,58"
                    fill="#facc15"
                  />
                  <text x="64" y="146" fill="#fef08a" fontSize="9" fontWeight="900" textAnchor="middle">
                    ABRE-ALAS
                  </text>
                </g>

                {/* 2. CASAL DE MESTRE-SALA E PORTA-BANDEIRA - Pos X: 878..925 */}
                <g transform={`translate(882, ${(206 + swayY * 1.4).toFixed(1)})`}>
                  {/* Pavilhão / Bandeira esvoaçante vista de cima */}
                  <path
                    d="M16,12 Q32,-2 48,10 L44,24 Q28,14 14,22 Z"
                    fill={palette.primary}
                    stroke="#facc15"
                    strokeWidth="1.5"
                  />
                  {/* Porta-Bandeira (saia rodada vista de cima) */}
                  <circle cx="14" cy="18" r="13" fill={palette.secondary} stroke="#facc15" strokeWidth="2.5" />
                  <circle cx="14" cy="18" r="5" fill={palette.primary} />
                  {/* Mestre-Sala cortejando */}
                  <circle cx="34" cy="28" r="8" fill={palette.primary} stroke="#ffffff" strokeWidth="2" />
                  <text x="22" y="50" fill="#fef08a" fontSize="8" fontWeight="800" textAnchor="middle">
                    CASAL
                  </text>
                </g>

                {/* 1. COMISSÃO DE FRENTE (VANGUARDA DO DESFILE) - Pos X: 948..1015 */}
                <g transform={`translate(950, ${(178 - swayY * 1.2).toFixed(1)})`}>
                  {/* Formação em V de bailarinos */}
                  <circle cx="52" cy="42" r="8" fill="#facc15" stroke="#ffffff" strokeWidth="2" />
                  <circle cx="34" cy="22" r="7.5" fill={palette.primary} stroke="#facc15" strokeWidth="2" />
                  <circle cx="34" cy="62" r="7.5" fill={palette.primary} stroke="#facc15" strokeWidth="2" />
                  <circle cx="14" cy="8" r="7.5" fill={palette.secondary} stroke="#facc15" strokeWidth="2" />
                  <circle cx="14" cy="42" r="7.5" fill={palette.secondary} stroke="#facc15" strokeWidth="2" />
                  <circle cx="14" cy="76" r="7.5" fill={palette.secondary} stroke="#facc15" strokeWidth="2" />
                  <text x="32" y="102" fill="#fef08a" fontSize="8" fontWeight="900" textAnchor="middle">
                    COMISSÃO
                  </text>
                </g>
              </g>
            </g>

            {/* ==================== ARQUIBANCADA SUL (BASE) ==================== */}
            <g id="Arquibancada_Sul">
              <rect x="10" y="358" width="720" height="72" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="2" />
              <line x1="14" y1="376" x2="726" y2="376" stroke="#1e293b" strokeWidth="2" />
              <line x1="14" y1="394" x2="726" y2="394" stroke="#1e293b" strokeWidth="2" />
              <line x1="14" y1="412" x2="726" y2="412" stroke="#1e293b" strokeWidth="2" />
              {crowdSouth.map((d, idx) => (
                <circle key={idx} cx={d.x} cy={360 + d.y} r="2.8" fill={d.color} opacity="0.88" />
              ))}
              <text x="24" y="424" fill="#94a3b8" fontSize="9" fontWeight="800" letterSpacing="1">
                ARQUIBANCADA SUL · FRISAS
              </text>
            </g>
          </svg>

          {/* Barra de Progresso do Desfile abaixo do Sambódromo */}
          <div className="desfile-progress-footer">
            <span className="desfile-progress-label">
              {isFinished ? '🏁 Desfile Concluído na Apoteose!' : '🥁 Escola evoluindo na avenida...'}
            </span>
            <div className="desfile-progress-track">
              <div
                className="desfile-progress-fill"
                style={{ width: `${Math.min(100, progress)}%` }}
              />
            </div>
            <span className="desfile-progress-pct">{Math.round(progress)}%</span>
          </div>
        </div>

        {/* ==================== DIREITA: CAIXA DE DIÁLOGO / COMENTÁRIOS DO DESFILE ==================== */}
        <aside className="desfile-commentary-panel">
          <div className="commentary-header">
            <span className="commentary-mic-icon">🎙️</span>
            <div>
              <h3>Comentários da Avenida</h3>
              <span>Transmissão direta da Sapucaí</span>
            </div>
          </div>

          <div className="commentary-messages-feed">
            {visibleMessages.map((msg, idx) => (
              <div key={idx} className="commentary-bubble">
                <p className="bubble-text">{msg.text}</p>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Botão para Seguir para a Apuração aparece ao finalizar o desfile */}
          <div className="commentary-footer">
            {isFinished ? (
              <button
                type="button"
                className="btn-go-to-apuracao"
                onClick={onFinishToApuracao}
              >
                🏆 Seguir para a Apuração na TV →
              </button>
            ) : (
              <div className="commentary-waiting-hint">
                Aguarde a escola cruzar a Apoteose para abrir os envelopes...
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
