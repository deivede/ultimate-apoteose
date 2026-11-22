import React, { useMemo } from 'react';

function generateCrowdDots(count, seedOffset) {
  const colors = ['#facc15', '#38bdf8', '#f472b6', '#4ade80', '#ffffff', '#fb923c', '#c084fc'];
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
      <text x="28" y="124" fill="#e2e8f0" fontSize="8" fontWeight="800" textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

/**
 * Representação 2D top-down da Marquês de Sapucaí com o cortejo da escola em movimento.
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
          <stop offset="0%" stopColor="#334155" />
          <stop offset="50%" stopColor="#475569" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <clipPath id="avenueClip">
          <rect x="0" y="96" width="740" height="248" />
        </clipPath>
      </defs>

      <rect width="740" height="440" fill="#1e293b" />

      {/* ARQUIBANCADA NORTE */}
      <g id="Arquibancada_Norte">
        <rect x="10" y="10" width="720" height="72" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="2" />
        {[28, 46, 64].map((y) => (
          <line key={y} x1="14" y1={y} x2="726" y2={y} stroke="#1e293b" strokeWidth="2" />
        ))}
        {crowdNorth.map((d, idx) => (
          <circle key={idx} cx={d.x} cy={12 + d.y} r="2.8" fill={d.color} opacity="0.88" />
        ))}
        <rect x="330" y="66" width="84" height="18" rx="3" fill="#eab308" stroke="#fef08a" strokeWidth="1.5" />
        <text x="372" y="79" fill="#0f172a" fontSize="9" fontWeight="900" textAnchor="middle">
          CABINE JURADOS
        </text>
        <text x="24" y="23" fill="#94a3b8" fontSize="9" fontWeight="800" letterSpacing="1">
          ARQUIBANCADA NORTE · CAMAROTES
        </text>
      </g>

      {/* PISTA DA MARQUÊS DE SAPUCAÍ */}
      <g id="Pista_Sapucai">
        <rect x="0" y="96" width="740" height="248" fill="url(#pistaGrad)" />
        <rect x="0" y="96" width="740" height="6" fill="#f8fafc" />
        <rect x="0" y="338" width="740" height="6" fill="#f8fafc" />
        <line
          x1="0" y1="220" x2="740" y2="220"
          stroke="#e2e8f0" strokeWidth="2.5" strokeDasharray="16 14" opacity="0.55"
        />
        <rect x="28" y="102" width="6" height="236" fill="#facc15" opacity="0.7" />
        <text
          x="18" y="220" fill="#fef08a" fontSize="10" fontWeight="800"
          textAnchor="middle" transform="rotate(-90 18 220)" letterSpacing="1.5"
        >
          CONCENTRAÇÃO
        </text>
        <rect
          x="410" y="302" width="105" height="36" rx="4"
          fill="#1e293b" stroke="#facc15" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.85"
        />
        <text x="462" y="324" fill="#fef08a" fontSize="8.5" fontWeight="800" textAnchor="middle">
          RECUO DA BATERIA
        </text>
        <rect x="692" y="102" width="10" height="236" fill="#f8fafc" opacity="0.9" />
        <rect x="684" y="102" width="4" height="236" fill="#eab308" />
        <text
          x="722" y="220" fill="#f8fafc" fontSize="10" fontWeight="900"
          textAnchor="middle" transform="rotate(90 722 220)" letterSpacing="1.8"
        >
          APOTEOSE
        </text>
      </g>

      {/* CORTEJO EM MOVIMENTO */}
      <g clipPath="url(#avenueClip)">
        <g transform={`translate(${paradeOffsetX.toFixed(1)}, 0)`}>
          <AlaGroup x={10} y={165 + swayY} label="ALA 3" palette={palette} />

          {/* CARRO 3 */}
          <g transform="translate(115, 162)">
            <rect x="0" y="0" width="110" height="116" rx="12" fill={palette.primary} stroke="#facc15" strokeWidth="3" />
            <rect x="10" y="12" width="90" height="92" rx="8" fill={palette.secondary} opacity="0.9" />
            <circle cx="55" cy="58" r="24" fill={palette.primary} stroke="#facc15" strokeWidth="2.5" />
            <circle cx="55" cy="58" r="10" fill="#facc15" />
            {[[22, 24], [88, 24], [22, 92], [88, 92]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="7" fill="#facc15" />
            ))}
            <text x="55" y="130" fill="#fef08a" fontSize="8.5" fontWeight="800" textAnchor="middle">
              CARRO 3
            </text>
          </g>

          <AlaGroup x={252} y={165 - swayY} label="ALA 2" palette={palette} invertPattern />

          {/* BATERIA */}
          <g transform={`translate(352, ${(162 + swayY * 0.6).toFixed(1)})`}>
            <rect
              x="-6" y="-4" width="96" height="122" rx="10"
              fill="rgba(250, 204, 21, 0.14)" stroke="#facc15" strokeWidth="1.2" strokeDasharray="4 3"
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

          {/* CARRO 2 */}
          <g transform="translate(470, 158)">
            <rect x="0" y="0" width="124" height="124" rx="16" fill={palette.secondary} stroke="#facc15" strokeWidth="3.5" />
            <polygon points="62,12 110,62 62,112 14,62" fill={palette.primary} stroke="#facc15" strokeWidth="2.5" />
            <circle cx="62" cy="62" r="20" fill="#facc15" stroke="#ffffff" strokeWidth="2" />
            <circle cx="62" cy="62" r="8" fill={palette.primary} />
            <text x="62" y="138" fill="#fef08a" fontSize="8.5" fontWeight="800" textAnchor="middle">
              CARRO 2
            </text>
          </g>

          <AlaGroup x={620} y={165 + swayY} label="ALA 1" palette={palette} />

          {/* ABRE-ALAS */}
          <g transform="translate(718, 154)">
            <path
              d="M0,12 Q0,0 14,0 L110,0 L138,66 L110,132 L14,132 Q0,132 0,120 Z"
              fill={palette.primary} stroke="#facc15" strokeWidth="3.5"
            />
            <path d="M14,16 L98,16 L120,66 L98,116 L14,116 Z" fill={palette.secondary} opacity="0.92" />
            <circle cx="64" cy="66" r="28" fill={palette.primary} stroke="#facc15" strokeWidth="3" />
            <polygon points="64,43 70,58 86,58 73,67 78,83 64,73 50,83 55,67 42,58 58,58" fill="#facc15" />
            <text x="64" y="146" fill="#fef08a" fontSize="9" fontWeight="900" textAnchor="middle">
              ABRE-ALAS
            </text>
          </g>

          {/* CASAL DE MESTRE-SALA E PORTA-BANDEIRA */}
          <g transform={`translate(882, ${(206 + swayY * 1.4).toFixed(1)})`}>
            <path d="M16,12 Q32,-2 48,10 L44,24 Q28,14 14,22 Z" fill={palette.primary} stroke="#facc15" strokeWidth="1.5" />
            <circle cx="14" cy="18" r="13" fill={palette.secondary} stroke="#facc15" strokeWidth="2.5" />
            <circle cx="14" cy="18" r="5" fill={palette.primary} />
            <circle cx="34" cy="28" r="8" fill={palette.primary} stroke="#ffffff" strokeWidth="2" />
            <text x="22" y="50" fill="#fef08a" fontSize="8" fontWeight="800" textAnchor="middle">
              CASAL
            </text>
          </g>

          {/* COMISSÃO DE FRENTE */}
          <g transform={`translate(950, ${(178 - swayY * 1.2).toFixed(1)})`}>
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

      {/* ARQUIBANCADA SUL */}
      <g id="Arquibancada_Sul">
        <rect x="10" y="358" width="720" height="72" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="2" />
        {[376, 394, 412].map((y) => (
          <line key={y} x1="14" y1={y} x2="726" y2={y} stroke="#1e293b" strokeWidth="2" />
        ))}
        {crowdSouth.map((d, idx) => (
          <circle key={idx} cx={d.x} cy={360 + d.y} r="2.8" fill={d.color} opacity="0.88" />
        ))}
        <text x="24" y="424" fill="#94a3b8" fontSize="9" fontWeight="800" letterSpacing="1">
          ARQUIBANCADA SUL · FRISAS
        </text>
      </g>
    </svg>
  );
}
