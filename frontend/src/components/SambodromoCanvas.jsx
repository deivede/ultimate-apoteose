import React, { useMemo } from 'react';

function generateCrowdDots(count, seedOffset) {
  const colors = ['#eab308', '#0284c7', '#ec4899', '#16a34a', '#dc2626', '#f97316', '#9333ea'];
  return Array.from({ length: count }, (_, i) => ({
    x: 22 + ((i * 37 + seedOffset * 13) % 696),
    y: 8 + ((i * 19 + seedOffset * 7) % 52),
    color: colors[(i + seedOffset) % colors.length]
  }));
}

function AlaGroup({ x, y, label, palette, invertPattern = false }) {
  return (
    <g transform={`translate(${x}, ${y.toFixed(1)})`}>
      {[0, 1, 2, 3].map((col) =>
        [0, 1, 2, 3].map((row) => {
          const offset = col % 2 === 0 ? (invertPattern ? -4 : 4) : (invertPattern ? 4 : -4);
          const usePrimary = invertPattern ? col % 2 !== 0 : row % 2 === 0;
          return (
            <circle
              key={`${label}_${col}_${row}`}
              cx={col * 19}
              cy={row * 28 + offset}
              r="7"
              fill={usePrimary ? palette.primary : palette.secondary}
              stroke={palette.accent}
              strokeWidth="1.5"
            />
          );
        })
      )}
      <text
        x="28"
        y="124"
        fill="#0f172a"
        stroke="#ffffff"
        strokeWidth="2.5"
        paintOrder="stroke"
        fontSize="8.5"
        fontWeight="900"
        textAnchor="middle"
      >
        {label}
      </text>
    </g>
  );
}

/**
 * Representação 2D top-down da Marquês de Sapucaí (iluminação clara de desfile)
 * com carros alegóricos esculpidos e cortejo em movimento.
 */
export default function SambodromoCanvas({ palette, progress }) {
  const crowdNorth = useMemo(() => generateCrowdDots(110, 1), []);
  const crowdSouth = useMemo(() => generateCrowdDots(110, 2), []);

  const paradeOffsetX = -860 + (progress / 100) * 1580;
  const swayY = Math.sin(progress * 0.9) * 2.2;

  return (
    <svg className="sambodromo-svg" viewBox="0 0 740 440" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pistaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="50%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <filter id="floatShadow" x="-12%" y="-12%" width="128%" height="128%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.28" />
        </filter>
        <clipPath id="avenueClip">
          <rect x="0" y="96" width="740" height="248" />
        </clipPath>
      </defs>

      {/* Fundo externo claro da Passarela */}
      <rect width="740" height="440" fill="#f1f5f9" />

      {/* ARQUIBANCADA NORTE */}
      <g id="Arquibancada_Norte">
        <rect x="10" y="10" width="720" height="72" rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
        {[28, 46, 64].map((y) => (
          <line key={y} x1="14" y1={y} x2="726" y2={y} stroke="#cbd5e1" strokeWidth="2" />
        ))}
        {crowdNorth.map((d, idx) => (
          <circle key={idx} cx={d.x} cy={12 + d.y} r="2.8" fill={d.color} opacity="0.92" />
        ))}
        <rect x="330" y="66" width="84" height="18" rx="3" fill="#eab308" stroke="#ca8a04" strokeWidth="1.5" />
        <text x="372" y="79" fill="#0f172a" fontSize="9" fontWeight="900" textAnchor="middle">
          CABINE JURADOS
        </text>
        <text x="24" y="23" fill="#334155" fontSize="9" fontWeight="800" letterSpacing="1">
          ARQUIBANCADA NORTE · CAMAROTES
        </text>
      </g>

      {/* PISTA DA MARQUÊS DE SAPUCAÍ */}
      <g id="Pista_Sapucai">
        <rect x="0" y="96" width="740" height="248" fill="url(#pistaGrad)" />
        <rect x="0" y="96" width="740" height="6" fill="#ffffff" />
        <rect x="0" y="338" width="740" height="6" fill="#ffffff" />
        <line
          x1="0" y1="220" x2="740" y2="220"
          stroke="#ffffff" strokeWidth="2.5" strokeDasharray="16 14" opacity="0.85"
        />
        <rect x="28" y="102" width="6" height="236" fill="#eab308" opacity="0.85" />
        <text
          x="18" y="220" fill="#78350f" fontSize="10" fontWeight="900"
          textAnchor="middle" transform="rotate(-90 18 220)" letterSpacing="1.5"
        >
          CONCENTRAÇÃO
        </text>
        <rect
          x="410" y="302" width="105" height="36" rx="4"
          fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.92"
        />
        <text x="462" y="324" fill="#78350f" fontSize="8.5" fontWeight="900" textAnchor="middle">
          RECUO DA BATERIA
        </text>
        <rect x="692" y="102" width="10" height="236" fill="#ffffff" opacity="0.95" />
        <rect x="684" y="102" width="4" height="236" fill="#eab308" />
        <text
          x="722" y="220" fill="#334155" fontSize="10" fontWeight="900"
          textAnchor="middle" transform="rotate(90 722 220)" letterSpacing="1.8"
        >
          APOTEOSE
        </text>
      </g>

      {/* CORTEJO EM MOVIMENTO */}
      <g clipPath="url(#avenueClip)">
        <g transform={`translate(${paradeOffsetX.toFixed(1)}, 0)`}>
          <AlaGroup x={10} y={165 + swayY} label="ALA 3" palette={palette} />

          {/* CARRO 3 — Alegoria em formato de Leque/Pavão com cauda em pétalas e proa arredondada */}
          <g transform="translate(106, 156)" filter="url(#floatShadow)">
            {/* Plumas/pétalas laterais e traseiras em leque */}
            <path
              d="M16,64 C4,34 18,10 46,16 C64,4 94,10 112,28 C126,42 132,54 132,64 C132,74 126,86 112,100 C94,118 64,124 46,112 C18,118 4,94 16,64 Z"
              fill={palette.primary}
              stroke="#eab308"
              strokeWidth="3"
            />
            {/* Contorno interno ondulado da plataforma */}
            <path
              d="M28,64 C22,42 36,24 62,28 C84,22 108,36 118,64 C108,92 84,106 62,100 C36,104 22,86 28,64 Z"
              fill={palette.secondary}
              stroke="#facc15"
              strokeWidth="2"
              opacity="0.95"
            />
            {/* Queijos (pedestais de destaques) laterais */}
            <circle cx="44" cy="40" r="10" fill={palette.primary} stroke="#facc15" strokeWidth="2" />
            <circle cx="44" cy="88" r="10" fill={palette.primary} stroke="#facc15" strokeWidth="2" />
            <circle cx="102" cy="64" r="11" fill={palette.primary} stroke="#facc15" strokeWidth="2" />
            {/* Escultura central elevada */}
            <circle cx="68" cy="64" r="20" fill={palette.primary} stroke="#facc15" strokeWidth="2.8" />
            <polygon
              points="68,48 73,59 84,64 73,69 68,80 63,69 52,64 63,59"
              fill="#facc15"
              stroke="#ffffff"
              strokeWidth="1"
            />
            {/* Pontos de luz de carnaval */}
            {[[30, 26], [30, 102], [86, 22], [86, 106], [122, 64]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="3.5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
            ))}
            <text
              x="68"
              y="136"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="2.5"
              paintOrder="stroke"
              fontSize="8.5"
              fontWeight="900"
              textAnchor="middle"
            >
              CARRO 3
            </text>
          </g>

          <AlaGroup x={256} y={165 - swayY} label="ALA 2" palette={palette} invertPattern />

          {/* BATERIA */}
          <g transform={`translate(354, ${(162 + swayY * 0.6).toFixed(1)})`}>
            <rect
              x="-6" y="-4" width="96" height="122" rx="10"
              fill="rgba(250, 204, 21, 0.24)" stroke="#ca8a04" strokeWidth="1.5" strokeDasharray="4 3"
            />
            {[0, 1, 2, 3, 4].map((col) =>
              [0, 1, 2, 3, 4].map((row) => (
                <g key={`bat_${col}_${row}`} transform={`translate(${col * 18 + 6}, ${row * 23 + 10})`}>
                  <circle r="6" fill={palette.primary} stroke="#ca8a04" strokeWidth="1.8" />
                  <circle cx="4" cy="0" r="3" fill="#fef08a" />
                </g>
              ))
            )}
            <text
              x="42"
              y="131"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="2.5"
              paintOrder="stroke"
              fontSize="8.5"
              fontWeight="900"
              textAnchor="middle"
            >
              BATERIA
            </text>
          </g>

          {/* CARRO 2 — Alegoria Barroca acinturada com asas laterais e 3 plataformas circulares */}
          <g transform="translate(466, 154)" filter="url(#floatShadow)">
            {/* Asas/plumas ornamentais superiores e inferiores */}
            <path
              d="M24,18 Q68,-2 110,18 Q90,34 66,30 Q42,34 24,18 Z"
              fill={palette.primary}
              stroke="#eab308"
              strokeWidth="2"
            />
            <path
              d="M24,114 Q68,134 110,114 Q90,98 66,102 Q42,98 24,114 Z"
              fill={palette.primary}
              stroke="#eab308"
              strokeWidth="2"
            />
            {/* Chassi acinturado com proa curva */}
            <path
              d="M12,42 C12,24 30,18 52,24 C66,28 74,28 88,22 C110,14 134,34 138,66 C134,98 110,118 88,110 C74,104 66,104 52,108 C30,114 12,108 12,90 C20,76 20,56 12,42 Z"
              fill={palette.secondary}
              stroke="#eab308"
              strokeWidth="3.2"
            />
            {/* Passarela ornamental interna */}
            <path
              d="M26,46 C34,34 54,34 68,40 C84,32 112,38 122,66 C112,94 84,100 68,92 C54,98 34,98 26,86 C32,74 32,58 26,46 Z"
              fill={palette.primary}
              stroke="#facc15"
              strokeWidth="2"
            />
            {/* 3 queijos (destaques) em triângulo */}
            <circle cx="44" cy="48" r="10" fill={palette.secondary} stroke="#facc15" strokeWidth="2" />
            <circle cx="44" cy="84" r="10" fill={palette.secondary} stroke="#facc15" strokeWidth="2" />
            <circle cx="96" cy="66" r="14" fill="#facc15" stroke="#ffffff" strokeWidth="2" />
            <circle cx="96" cy="66" r="6" fill={palette.primary} />
            {/* Pedestal central com brilho */}
            <circle cx="68" cy="66" r="11" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
            <text
              x="72"
              y="142"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="2.5"
              paintOrder="stroke"
              fontSize="8.5"
              fontWeight="900"
              textAnchor="middle"
            >
              CARRO 2
            </text>
          </g>

          <AlaGroup x={622} y={165 + swayY} label="ALA 1" palette={palette} />

          {/* ABRE-ALAS — Nave/Caravela Imperial com proa esculpida, asas emplumadas e coroa */}
          <g transform="translate(716, 150)" filter="url(#floatShadow)">
            {/* Asas/penachos laterais abertos */}
            <path
              d="M20,26 C38,0 74,-2 104,18 L86,36 C64,24 40,26 20,26 Z"
              fill={palette.secondary}
              stroke="#eab308"
              strokeWidth="2.2"
            />
            <path
              d="M20,114 C38,140 74,142 104,122 L86,104 C64,116 40,114 20,114 Z"
              fill={palette.secondary}
              stroke="#eab308"
              strokeWidth="2.2"
            />
            {/* Casco alongado de caravela/nave de Abre-Alas com proa pontiaguda curva */}
            <path
              d="M6,44 C6,22 24,14 48,18 L92,22 C116,24 136,44 150,70 C136,96 116,116 92,118 L48,122 C24,126 6,118 6,96 C14,82 14,58 6,44 Z"
              fill={palette.primary}
              stroke="#eab308"
              strokeWidth="3.5"
            />
            {/* Convés interno esculpido */}
            <path
              d="M20,46 C24,30 42,28 62,32 L92,34 C110,36 124,52 134,70 C124,88 110,104 92,106 L62,108 C42,112 24,110 20,94 Z"
              fill={palette.secondary}
              stroke="#facc15"
              strokeWidth="2"
              opacity="0.95"
            />
            {/* Queijo principal central com estrela */}
            <circle cx="70" cy="70" r="24" fill={palette.primary} stroke="#facc15" strokeWidth="3" />
            <polygon
              points="70,50 75,63 89,63 78,71 82,84 70,76 58,84 62,71 51,63 65,63"
              fill="#facc15"
              stroke="#ffffff"
              strokeWidth="1"
            />
            {/* Queijos da popa e proa */}
            <circle cx="34" cy="48" r="8" fill="#facc15" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="34" cy="92" r="8" fill="#facc15" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="114" cy="70" r="9" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
            <text
              x="76"
              y="148"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="2.5"
              paintOrder="stroke"
              fontSize="9"
              fontWeight="900"
              textAnchor="middle"
            >
              ABRE-ALAS
            </text>
          </g>

          {/* CASAL DE MESTRE-SALA E PORTA-BANDEIRA */}
          <g transform={`translate(888, ${(206 + swayY * 1.4).toFixed(1)})`}>
            <path d="M16,12 Q32,-2 48,10 L44,24 Q28,14 14,22 Z" fill={palette.primary} stroke="#eab308" strokeWidth="1.5" />
            <circle cx="14" cy="18" r="13" fill={palette.secondary} stroke="#eab308" strokeWidth="2.5" />
            <circle cx="14" cy="18" r="5" fill={palette.primary} />
            <circle cx="34" cy="28" r="8" fill={palette.primary} stroke="#ffffff" strokeWidth="2" />
            <text
              x="22"
              y="50"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="2.5"
              paintOrder="stroke"
              fontSize="8.5"
              fontWeight="900"
              textAnchor="middle"
            >
              CASAL
            </text>
          </g>

          {/* COMISSÃO DE FRENTE */}
          <g transform={`translate(956, ${(178 - swayY * 1.2).toFixed(1)})`}>
            <circle cx="52" cy="42" r="8" fill="#eab308" stroke="#ffffff" strokeWidth="2" />
            <circle cx="34" cy="22" r="7.5" fill={palette.primary} stroke="#facc15" strokeWidth="2" />
            <circle cx="34" cy="62" r="7.5" fill={palette.primary} stroke="#facc15" strokeWidth="2" />
            <circle cx="14" cy="8" r="7.5" fill={palette.secondary} stroke="#eab308" strokeWidth="2" />
            <circle cx="14" cy="42" r="7.5" fill={palette.secondary} stroke="#eab308" strokeWidth="2" />
            <circle cx="14" cy="76" r="7.5" fill={palette.secondary} stroke="#eab308" strokeWidth="2" />
            <text
              x="32"
              y="102"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="2.5"
              paintOrder="stroke"
              fontSize="8.5"
              fontWeight="900"
              textAnchor="middle"
            >
              COMISSÃO
            </text>
          </g>
        </g>
      </g>

      {/* ARQUIBANCADA SUL */}
      <g id="Arquibancada_Sul">
        <rect x="10" y="358" width="720" height="72" rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
        {[376, 394, 412].map((y) => (
          <line key={y} x1="14" y1={y} x2="726" y2={y} stroke="#cbd5e1" strokeWidth="2" />
        ))}
        {crowdSouth.map((d, idx) => (
          <circle key={idx} cx={d.x} cy={360 + d.y} r="2.8" fill={d.color} opacity="0.92" />
        ))}
        <text x="24" y="424" fill="#334155" fontSize="9" fontWeight="800" letterSpacing="1">
          ARQUIBANCADA SUL · FRISAS
        </text>
      </g>
    </svg>
  );
}
