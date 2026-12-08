import React from 'react';

/**
 * Moldura padrão flat-design circular (sem rosto, com meia-sombra vertical na metade direita)
 * compartilhada por todos os pictogramas de Mestre-Sala e Porta-Bandeira.
 */
function AvatarFrame({ uid, keyName, label, bgColor, children }) {
  const safeId = uid || keyName;
  const clipId = `avatarClip_${safeId}`;

  return (
    <svg
      className="generic-logo-svg prof-avatar-svg prof-pictogram-svg"
      viewBox="0 0 80 80"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Avatar pictograma de ${label}`}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="40" cy="40" r="36" />
        </clipPath>
      </defs>

      <circle cx="40" cy="40" r="36" fill={bgColor} />

      <g clipPath={`url(#${clipId})`}>
        {children}
        {/* Meia-sombra vertical clássica do estilo flat-design */}
        <rect x="40" y="0" width="40" height="80" fill="#0f172a" opacity="0.075" />
      </g>

      <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(15, 23, 42, 0.16)" strokeWidth="1.5" />
    </svg>
  );
}

/* 1. Claudinho e Selminha Sorriso (Beija-Flor de Nilópolis) */
function ClaudinhoESelminhaSorrisoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="claudinho_selminha" label="Claudinho e Selminha Sorriso" bgColor="#c4ddf0">
      {/* === ESQUERDA: Claudinho (pele parda, buzz cut bem curto c/ leve grisalho nas têmporas, sem barba, terno azul-marinho Beija-Flor) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#1e3a8a" />
        <polygon points="19,56 29,56 24,67" fill="#ffffff" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#8d5637" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#955d3c" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#955d3c" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#9e6442" />
        {/* Buzz cut curto c/ leve grisalho lateral */}
        <path d="M 13.8 30.8 C 13.4 22.5, 17.4 18, 23.8 18 C 30.2 18, 34.2 22.5, 33.8 30.8 L 32.4 31 C 32 25.8, 30 22.8, 27.4 22.2 C 25.2 21.6, 22.4 21.6, 20.2 22.2 C 17.6 22.8, 15.6 25.8, 15.2 31 Z" fill="#1a1513" />
        <path d="M 13.8 27.5 L 15.2 27.5 L 15 31 L 13.8 30.8 Z" fill="#9ca3af" opacity="0.7" />
        <path d="M 33.8 27.5 L 32.4 27.5 L 32.6 31 L 33.8 30.8 Z" fill="#9ca3af" opacity="0.7" />
      </g>

      {/* === DIREITA: Selminha Sorriso (pele marrom média-escura, cabelo ondulado escuro com mechas caramelo até os ombros, brincos prateados, vestido branco e azul royal Beija-Flor) === */}
      <g>
        <path d="M 43 32 C 42 20.5, 48 15.8, 56 15.8 C 64 15.8, 70 20.5, 69 32 C 70.5 44, 68.5 58, 65 66 L 47 66 C 43.5 58, 41.5 44, 43 32 Z" fill="#261b16" />
        <path d="M 44.5 39 C 43.8 47, 45.2 55, 47.2 61 M 67.5 39 C 68.2 47, 66.8 55, 64.8 61" fill="none" stroke="#9e6b3b" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#ffffff" />
        <path d="M 45 58 L 56 68 L 67 58 L 69 80 L 43 80 Z" fill="#1d4ed8" opacity="0.9" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#6f402a" />
        <path d="M 43 44 C 42.5 52, 44 58, 46.5 63 L 49.5 62 C 47.8 56.5, 47.2 50, 47 44 Z" fill="#261b16" />
        <path d="M 69 44 C 69.5 52, 68 58, 65.5 63 L 62.5 62 C 64.2 56.5, 64.8 50, 65 44 Z" fill="#261b16" />
        <ellipse cx="46.2" cy="39.5" rx="1" ry="2" fill="#e2e8f0" />
        <ellipse cx="65.8" cy="39.5" rx="1" ry="2" fill="#e2e8f0" />
        <path d="M 47 34 C 47 24, 50.8 20, 56 20 C 61.2 20, 65 24, 65 34 C 65 42.2, 60.8 48.4, 56 48.4 C 51.2 48.4, 47 42.2, 47 34 Z" fill="#7e4a32" />
        <path d="M 45.2 33 C 45 22, 49.5 16.5, 56 16.5 C 62.5 16.5, 67 22, 66.8 33 C 65.2 27.2, 62.5 22.8, 57.5 21.8 C 55.2 21.4, 53.6 20.4, 52.8 19.6 C 51.6 21.5, 49 23.2, 47 26.5 Z" fill="#261b16" />
      </g>
    </AvatarFrame>
  );
}

/* 2. Daniel Werneck e Taciana Couto (Acadêmicos do Grande Rio) */
function DanielWerneckETacianaCoutoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="daniel_taciana" label="Daniel Werneck e Taciana Couto" bgColor="#c9dec9">
      {/* === ESQUERDA: Daniel Werneck (pele parda, tranças nagô no topo, sem barba, brinco discreto, colete branco sobre camisa rosa Grande Rio) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#ffffff" />
        <polygon points="19,56 29,56 24,68" fill="#ec4899" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#9f6543" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#a86d4b" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#a86d4b" />
        <circle cx="13" cy="37.8" r="1" fill="#f8fafc" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#b27753" />
        {/* Tranças nagô no topo com laterais raspadas */}
        <path d="M 14 30.8 C 14 21.5, 17.8 16.8, 23.8 16.8 C 29.8 16.8, 33.6 21.5, 33.6 30.8 L 32.2 31 C 31.8 25.5, 29.8 22.2, 23.8 22.2 C 17.8 22.2, 15.8 25.5, 15.4 31 Z" fill="#181412" />
        <line x1="20" y1="17.6" x2="19.6" y2="22.4" stroke="#382e2a" strokeWidth="0.9" strokeLinecap="round" />
        <line x1="23.8" y1="17" x2="23.8" y2="22.2" stroke="#382e2a" strokeWidth="0.9" strokeLinecap="round" />
        <line x1="27.6" y1="17.6" x2="28" y2="22.4" stroke="#382e2a" strokeWidth="0.9" strokeLinecap="round" />
      </g>

      {/* === DIREITA: Taciana Couto (pele parda, cachos loiro-dourados com raiz escura até os ombros, brincos pendentes, vestido branco com detalhe rosa) === */}
      <g>
        <path d="M 43 32 C 42 20.5, 48 15.8, 56 15.8 C 64 15.8, 70 20.5, 69 32 C 71 44, 69 57, 65.5 65 L 46.5 65 C 43 57, 41 44, 43 32 Z" fill="#d4ac54" />
        <circle cx="44" cy="49" r="3" fill="#d4ac54" />
        <circle cx="68" cy="49" r="3" fill="#d4ac54" />
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#ffffff" />
        <circle cx="51" cy="59" r="2.2" fill="#ec4899" />
        <circle cx="61" cy="59" r="2.2" fill="#ec4899" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#965d3c" />
        <path d="M 43 44 C 42.5 52, 44 58, 46.5 63 L 49.5 62 C 47.8 56.5, 47.2 50, 47 44 Z" fill="#d4ac54" />
        <path d="M 69 44 C 69.5 52, 68 58, 65.5 63 L 62.5 62 C 64.2 56.5, 64.8 50, 65 44 Z" fill="#d4ac54" />
        <ellipse cx="46.2" cy="39.5" rx="1" ry="1.9" fill="#f8fafc" />
        <ellipse cx="65.8" cy="39.5" rx="1" ry="1.9" fill="#f8fafc" />
        <path d="M 47 34 C 47 24, 50.8 20, 56 20 C 61.2 20, 65 24, 65 34 C 65 42.2, 60.8 48.4, 56 48.4 C 51.2 48.4, 47 42.2, 47 34 Z" fill="#a66b49" />
        {/* Raiz escura no topo transitando para cachos dourados */}
        <path d="M 45.2 33 C 45 22, 49.5 16.5, 56 16.5 C 62.5 16.5, 67 22, 66.8 33 C 65.2 27.2, 62.5 22.8, 57.5 21.8 C 55.2 21.4, 53.6 20.4, 52.8 19.6 C 51.6 21.5, 49 23.2, 47 26.5 Z" fill="#3b2618" />
      </g>
    </AvatarFrame>
  );
}

/* 3. Marlon Lamar e Squel Jorgea (Estação Primeira de Mangueira / Portela) */
function MarlonLamarESquelJorgeaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="marlon_squel" label="Marlon Lamar e Squel Jorgea" bgColor="#d4dceb">
      {/* === ESQUERDA: Marlon Lamar (cabelo preto penteado para trás com fade, bigode/cavanhaque curto, colete e gravata borboleta dourados) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#d4a017" />
        <polygon points="19,56 29,56 24,66" fill="#ffffff" />
        <polygon points="19.5,57.2 23.8,59.2 19.5,61.2" fill="#b45309" />
        <polygon points="28.1,57.2 23.8,59.2 28.1,61.2" fill="#b45309" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#af7450" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#b87d58" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#b87d58" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#c28660" />
        {/* Cabelo preto liso penteado para trás com testa alta */}
        <path d="M 13.6 31.5 C 13.2 22.2, 17 16.8, 23.8 16.8 C 30.6 16.8, 34.4 22.2, 34 31.5 L 32.5 31.8 C 32.2 26, 30.8 22.6, 28 21.8 C 25.4 21, 22.2 21, 19.6 21.8 C 16.8 22.6, 15.4 26, 15.1 31.8 Z" fill="#1c1715" />
        {/* Bigode + cavanhaque curto */}
        <path d="M 19.2 42.2 Q 23.8 40.4 28.4 42.2 Q 23.8 41.8 19.2 42.2 Z" fill="#1c1715" />
        <path d="M 19.4 45.8 C 20.4 48.6, 22.1 49.4, 23.8 49.4 C 25.5 49.4, 27.2 48.6, 28.2 45.8 C 26.6 46.8, 25.1 47.1, 23.8 47.1 C 22.5 47.1, 21 46.8, 19.4 45.8 Z" fill="#1c1715" />
      </g>

      {/* === DIREITA: Squel Jorgea (pele preta, coque alto com cachos longos caindo atrás/sobre os ombros, brincos/colar dourados, vestido dourado bordado) === */}
      <g>
        <path d="M 43 32 C 42 20.5, 48 15.8, 56 15.8 C 64 15.8, 70 20.5, 69 32 C 71 44, 69 57, 65.5 65 L 46.5 65 C 43 57, 41 44, 43 32 Z" fill="#171412" />
        {/* Coque alto cacheado no topo */}
        <circle cx="56" cy="14.2" r="5" fill="#171412" />
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#eab308" />
        <path d="M 52 56 Q 56 61.5 60 56" fill="none" stroke="#fef08a" strokeWidth="1" />
        <circle cx="56" cy="59.4" r="1.1" fill="#fef08a" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#5c3420" />
        <path d="M 43 44 C 42.5 52, 44 58, 46.5 63 L 49.5 62 C 47.8 56.5, 47.2 50, 47 44 Z" fill="#171412" />
        <path d="M 69 44 C 69.5 52, 68 58, 65.5 63 L 62.5 62 C 64.2 56.5, 64.8 50, 65 44 Z" fill="#171412" />
        <circle cx="46.4" cy="38.2" r="1.2" fill="#facc15" />
        <circle cx="65.6" cy="38.2" r="1.2" fill="#facc15" />
        <path d="M 47 34 C 47 24, 50.8 19.8, 56 19.8 C 61.2 19.8, 65 24, 65 34 C 65 42.4, 60.8 48.6, 56 48.6 C 51.2 48.6, 47 42.4, 47 34 Z" fill="#6b3e28" />
        <path d="M 46.6 31.2 C 46.2 22, 50.2 17.5, 56 17.5 C 61.8 17.5, 65.8 22, 65.4 31.2 L 64 31.2 C 63.4 25.5, 60.5 22.2, 56 22.2 C 51.5 22.2, 48.6 25.5, 48 31.2 Z" fill="#171412" />
      </g>
    </AvatarFrame>
  );
}

/* 4. Matheus Olivério e Cintya Santos (Estação Primeira de Mangueira) */
function MatheusOliverioECintyaSantosPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="matheus_cintya" label="Matheus Olivério e Cintya Santos" bgColor="#e8cbe0">
      {/* === ESQUERDA: Matheus Olivério (cabelo bem curto descolorido platinado c/ raiz escura, bigodinho e cavanhaque, camisa rosa floral Mangueira) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#ec4899" />
        <circle cx="14" cy="69" r="2.1" fill="#16a34a" opacity="0.7" />
        <circle cx="29" cy="72" r="2.1" fill="#ffffff" opacity="0.7" />
        <path d="M 19 55.5 L 24 63.5 L 29 55.5 Z" fill="#f9a8d4" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#965d3c" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#9e6442" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#9e6442" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#a86e4c" />
        {/* Buzz cut descolorido platinado com raiz escura nas têmporas */}
        <path d="M 13.8 30.8 C 13.4 22.5, 17.4 18, 23.8 18 C 30.2 18, 34.2 22.5, 33.8 30.8 L 32.4 31 C 32 25.8, 30 22.8, 27.4 22.2 C 25.2 21.6, 22.4 21.6, 20.2 22.2 C 17.6 22.8, 15.6 25.8, 15.2 31 Z" fill="#221b18" />
        <path d="M 16.5 22.5 C 18 18.8, 29.6 18.8, 31.1 22.5 C 28 21.4, 19.6 21.4, 16.5 22.5 Z" fill="#f5e6b3" />
        {/* Bigodinho fino e cavanhaque curto */}
        <path d="M 19.6 42.2 Q 23.8 40.6 28 42.2 Q 23.8 41.8 19.6 42.2 Z" fill="#1c1715" />
        <path d="M 21 46.2 C 22 48.4, 25.6 48.4, 26.6 46.2 Z" fill="#1c1715" />
      </g>

      {/* === DIREITA: Cintya Santos (pele preta retinta, coque alto trançado no topo da cabeça, argolas e colar dourados, top rosa e verde Mangueira) === */}
      <g>
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#db2777" />
        <path d="M 48 56 L 56 64 L 64 56" fill="none" stroke="#16a34a" strokeWidth="2.2" />
        {/* Colar gargantilha dourada */}
        <path d="M 50.5 55.8 Q 56 60.5 61.5 55.8" fill="none" stroke="#facc15" strokeWidth="1.8" strokeDasharray="1.8 1" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#57311e" />
        {/* Coque alto trançado no alto da cabeça */}
        <circle cx="56" cy="13.8" r="5.2" fill="#171412" />
        <path d="M 52.5 13.8 Q 56 11.2 59.5 13.8" fill="none" stroke="#382e2a" strokeWidth="0.9" />
        <circle cx="46.2" cy="37.8" r="1.6" fill="none" stroke="#facc15" strokeWidth="0.9" />
        <circle cx="65.8" cy="37.8" r="1.6" fill="none" stroke="#facc15" strokeWidth="0.9" />
        <path d="M 47 34 C 47 24, 50.8 19.5, 56 19.5 C 61.2 19.5, 65 24, 65 34 C 65 42.5, 60.8 48.5, 56 48.5 C 51.2 48.5, 47 42.5, 47 34 Z" fill="#663b26" />
        <path d="M 46.6 31.2 C 46.2 22, 50.2 17.5, 56 17.5 C 61.8 17.5, 65.8 22, 65.4 31.2 L 64 31.2 C 63.4 25.5, 60.5 22.2, 56 22.2 C 51.5 22.2, 48.6 25.5, 48 31.2 Z" fill="#171412" />
      </g>
    </AvatarFrame>
  );
}

/* 5. Marcinho Siqueira e Cristiane Caldas (Unidos de Vila Isabel / Tijuca / UPM) */
function MarcinhoSiqueiraECristianeCaldasPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="marcinho_cristiane" label="Marcinho Siqueira e Cristiane Caldas" bgColor="#c8dcf0">
      {/* === ESQUERDA: Marcinho Siqueira (careca limpo, barba cheia bem aparada escura, terno branco com gravata azul royal Vila Isabel) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#ffffff" />
        <polygon points="22.3,57 25.3,57 26.2,78 21.4,78" fill="#1d4ed8" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#945b3a" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#9c6241" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#9c6241" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 18.8, 23.8 18.8 C 29.6 18.8, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#a66b49" />
        <ellipse cx="21" cy="23.2" rx="3.8" ry="1.5" transform="rotate(-14 21 23.2)" fill="#c48a66" opacity="0.6" />
        {/* Barba cheia curta escura */}
        <path d="M 14 37.8 C 14.6 45, 18.8 49.2, 23.8 49.2 C 28.8 49.2, 33 45, 33.6 37.8 C 32 41, 29.8 43.2, 26.8 44 C 25 44.5, 22.6 44.5, 20.8 44 C 17.8 43.2, 15.6 41, 14 37.8 Z" fill="#1a1513" />
        <path d="M 18.8 42.2 Q 23.8 40 28.8 42.2 Q 23.8 41.8 18.8 42.2 Z" fill="#1a1513" />
      </g>

      {/* === DIREITA: Cristiane Caldas (pele parda, cabelo longo liso castanho-escuro solto, brincos gota dourados, vestido azul royal ombro-a-ombro) === */}
      <g>
        <path d="M 43 32 C 42 20.5, 48 15.8, 56 15.8 C 64 15.8, 70 20.5, 69 32 C 70.5 44, 68.5 58, 65 66 L 47 66 C 43.5 58, 41.5 44, 43 32 Z" fill="#211915" />
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#aa6f4d" />
        <path d="M 39 80 L 40.5 64 C 45 61.5, 67 61.5, 74.5 64 L 77 80 Z" fill="#2563eb" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#985f3e" />
        <path d="M 43 44 C 42.5 52, 44 58, 46.5 63 L 49.5 62 C 47.8 56.5, 47.2 50, 47 44 Z" fill="#211915" />
        <path d="M 69 44 C 69.5 52, 68 58, 65.5 63 L 62.5 62 C 64.2 56.5, 64.8 50, 65 44 Z" fill="#211915" />
        <ellipse cx="46.2" cy="39.5" rx="1" ry="1.9" fill="#facc15" />
        <ellipse cx="65.8" cy="39.5" rx="1" ry="1.9" fill="#facc15" />
        <path d="M 47 34 C 47 24, 50.8 20, 56 20 C 61.2 20, 65 24, 65 34 C 65 42.2, 60.8 48.4, 56 48.4 C 51.2 48.4, 47 42.2, 47 34 Z" fill="#aa6f4d" />
        <path d="M 45.2 33 C 45 22, 49.5 16.5, 56 16.5 C 62.5 16.5, 67 22, 66.8 33 C 65.2 27.2, 62.5 22.8, 57.5 21.8 C 55.2 21.4, 53.6 20.4, 52.8 19.6 C 51.6 21.5, 49 23.2, 47 26.5 Z" fill="#211915" />
      </g>
    </AvatarFrame>
  );
}

/* 6. Raphael Rodrigues e Dandara Ventapane (Unidos de Vila Isabel / União da Ilha) */
function RaphaelRodriguesEDandaraVentapanePictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="raphael_dandara" label="Raphael Rodrigues e Dandara Ventapane" bgColor="#d9d4eb">
      {/* === ESQUERDA: Raphael Rodrigues (pele preta retinta, cabeça raspada careca, rosto liso, terno branco sobre camisa azul Vila Isabel) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#ffffff" />
        <polygon points="19,56 29,56 24,67" fill="#1d4ed8" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#5c3521" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#633a25" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#633a25" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 18.8, 23.8 18.8 C 29.6 18.8, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#6b3e28" />
        <ellipse cx="21" cy="23.2" rx="3.8" ry="1.5" transform="rotate(-14 21 23.2)" fill="#8a563c" opacity="0.58" />
      </g>

      {/* === DIREITA: Dandara Ventapane (cabelo afro crespo cacheado volumoso nos ombros com reflexos castanhos, argolas douradas, vestido listrado azul e branco Vila Isabel) === */}
      <g>
        {/* Volume afro-cacheado natural */}
        <circle cx="46" cy="24" r="5.5" fill="#231915" />
        <circle cx="51" cy="18.5" r="5.8" fill="#231915" />
        <circle cx="56.5" cy="17.5" r="6" fill="#231915" />
        <circle cx="62" cy="19" r="5.8" fill="#231915" />
        <circle cx="66" cy="24.5" r="5.5" fill="#231915" />
        <circle cx="44" cy="33" r="5.2" fill="#231915" />
        <circle cx="68" cy="33" r="5.2" fill="#231915" />
        <circle cx="44.5" cy="42" r="5" fill="#231915" />
        <circle cx="67.5" cy="42" r="5" fill="#231915" />
        <circle cx="45.5" cy="49.5" r="4.5" fill="#6b4428" opacity="0.7" />
        <circle cx="66.5" cy="49.5" r="4.5" fill="#6b4428" opacity="0.7" />
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#1d4ed8" />
        <line x1="48" y1="58" x2="48" y2="80" stroke="#ffffff" strokeWidth="2" />
        <line x1="56" y1="56" x2="56" y2="80" stroke="#ffffff" strokeWidth="2" />
        <line x1="64" y1="58" x2="64" y2="80" stroke="#ffffff" strokeWidth="2" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#945b3a" />
        <circle cx="46.2" cy="37.8" r="1.7" fill="none" stroke="#facc15" strokeWidth="0.95" />
        <circle cx="65.8" cy="37.8" r="1.7" fill="none" stroke="#facc15" strokeWidth="0.95" />
        <path d="M 47 34 C 47 24, 50.8 20, 56 20 C 61.2 20, 65 24, 65 34 C 65 42.2, 60.8 48.4, 56 48.4 C 51.2 48.4, 47 42.2, 47 34 Z" fill="#a46a49" />
        <path d="M 47 30.5 C 48 24, 51.5 21.5, 56 22 C 60.5 21.5, 64 24, 65 30.5 C 63 26.8, 59.5 24.8, 56 25.2 C 52.5 24.8, 49 26.8, 47 30.5 Z" fill="#231915" />
      </g>
    </AvatarFrame>
  );
}

/* 7. Julinho Nascimento e Rute Alves (Unidos do Viradouro / Vila Isabel) */
function JulinhoNascimentoERuteAlvesPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="julinho_rute" label="Julinho Nascimento e Rute Alves" bgColor="#f2d0c8">
      {/* === ESQUERDA: Julinho Nascimento (careca limpo, cavanhaque/barba curta sal-e-pimenta grisalha, polo vermelha e branca Viradouro) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#dc2626" />
        <path d="M 19 55.5 L 23.8 62.5 L 15.8 60 Z" fill="#ffffff" stroke="#b91c1c" strokeWidth="0.6" />
        <path d="M 28.6 55.5 L 23.8 62.5 L 31.8 60 Z" fill="#ffffff" stroke="#b91c1c" strokeWidth="0.6" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#6f402a" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#77442d" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#77442d" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 18.8, 23.8 18.8 C 29.6 18.8, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#7e4a32" />
        <ellipse cx="21" cy="23.2" rx="3.8" ry="1.5" transform="rotate(-14 21 23.2)" fill="#9b6349" opacity="0.58" />
        {/* Cavanhaque/barba grisalha sal-e-pimenta */}
        <path d="M 14.4 39 C 15.2 45.4, 19.2 49.2, 23.8 49.2 C 28.4 49.2, 32.4 45.4, 33.2 39 C 31.6 42, 29.4 43.8, 26.8 44.5 C 25 45, 22.6 45, 20.8 44.5 C 18.2 43.8, 16 42, 14.4 39 Z" fill="#9ca3af" opacity="0.88" />
        <path d="M 18.8 42.2 Q 23.8 40.2 28.8 42.2 Q 23.8 41.8 18.8 42.2 Z" fill="#475569" />
      </g>

      {/* === DIREITA: Rute Alves (pele parda, tranças longas loiro-mel com raiz escura puxadas meio-preso para trás, argolas douradas, camisa vermelha e branca Viradouro) === */}
      <g>
        {/* Tranças loiro-mel caindo atrás/sobre os ombros */}
        <rect x="42.5" y="34" width="2.8" height="29" rx="1.4" fill="#d4a953" stroke="#a17b32" strokeWidth="0.4" />
        <rect x="45" y="37" width="2.8" height="27" rx="1.4" fill="#c79a44" stroke="#a17b32" strokeWidth="0.4" />
        <rect x="66.5" y="34" width="2.8" height="29" rx="1.4" fill="#d4a953" stroke="#a17b32" strokeWidth="0.4" />
        <rect x="64" y="37" width="2.8" height="27" rx="1.4" fill="#c79a44" stroke="#a17b32" strokeWidth="0.4" />
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#dc2626" />
        <path d="M 48 56 L 56 64 L 64 56" fill="none" stroke="#ffffff" strokeWidth="1.6" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#945b3a" />
        <rect x="44.2" y="42" width="2.4" height="21" rx="1.2" fill="#d4a953" />
        <rect x="65.2" y="42" width="2.4" height="21" rx="1.2" fill="#d4a953" />
        <circle cx="46.2" cy="37.8" r="1.4" fill="none" stroke="#facc15" strokeWidth="0.85" />
        <circle cx="65.8" cy="37.8" r="1.4" fill="none" stroke="#facc15" strokeWidth="0.85" />
        <path d="M 47 34 C 47 24, 50.8 20, 56 20 C 61.2 20, 65 24, 65 34 C 65 42.2, 60.8 48.4, 56 48.4 C 51.2 48.4, 47 42.2, 47 34 Z" fill="#a46a49" />
        {/* Raiz escura puxada para trás */}
        <path d="M 46.6 31.2 C 46.2 22, 50.2 17.5, 56 17.5 C 61.8 17.5, 65.8 22, 65.4 31.2 L 64 31.2 C 63.4 25.5, 60.5 22.2, 56 22.2 C 51.5 22.2, 48.6 25.5, 48 31.2 Z" fill="#261c18" />
      </g>
    </AvatarFrame>
  );
}

/* 8. Diogo Jesus e Rafaela Theodoro (Mocidade Independente de Padre Miguel / Imperatriz) */
function DiogoJesusERafaelaTheodoroPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="diogo_rafaela" label="Diogo Jesus e Rafaela Theodoro" bgColor="#cce4d0">
      {/* === ESQUERDA: Diogo Jesus (pele preta, buzz cut bem curto, sem barba, brinco pequeno, terno branco com gravata verde Mocidade) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#ffffff" />
        <polygon points="22.3,57 25.3,57 26.2,78 21.4,78" fill="#15803d" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#59321f" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#613723" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#613723" />
        <circle cx="13" cy="37.8" r="1" fill="#e2e8f0" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#683c26" />
        <path d="M 14 30.8 C 13.6 22.5, 17.4 18, 23.8 18 C 30.2 18, 34 22.5, 33.6 30.8 L 32.2 31 C 31.8 25.8, 29.8 22.8, 27.4 22.2 C 25.2 21.6, 22.4 21.6, 20.2 22.2 C 17.8 22.8, 15.8 25.8, 15.4 31 Z" fill="#171311" />
      </g>

      {/* === DIREITA: Rafaela Theodoro (pele oliva clara, cabelo longo liso escuro repartido ao meio, argolas douradas, roupa verde e branca Mocidade) === */}
      <g>
        <path d="M 43 32 C 42 20.5, 48 15.8, 56 15.8 C 64 15.8, 70 20.5, 69 32 C 70.5 44, 68.5 58, 65 66 L 47 66 C 43.5 58, 41.5 44, 43 32 Z" fill="#1f1815" />
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#16a34a" />
        <polygon points="50.5,56 56,64.5 61.5,56" fill="#ffffff" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#cfa07e" />
        <path d="M 43 44 C 42.5 52, 44 58, 46.5 63 L 49.5 62 C 47.8 56.5, 47.2 50, 47 44 Z" fill="#1f1815" />
        <path d="M 69 44 C 69.5 52, 68 58, 65.5 63 L 62.5 62 C 64.2 56.5, 64.8 50, 65 44 Z" fill="#1f1815" />
        <circle cx="46.2" cy="37.8" r="1.5" fill="none" stroke="#facc15" strokeWidth="0.9" />
        <circle cx="65.8" cy="37.8" r="1.5" fill="none" stroke="#facc15" strokeWidth="0.9" />
        <path d="M 47 34 C 47 24, 50.8 20, 56 20 C 61.2 20, 65 24, 65 34 C 65 42.2, 60.8 48.4, 56 48.4 C 51.2 48.4, 47 42.2, 47 34 Z" fill="#dfb08d" />
        <path d="M 45.2 33 C 45 22, 49.5 16.5, 56 16.5 C 62.5 16.5, 67 22, 66.8 33 C 65.2 27.2, 62.2 22.8, 56.8 21.8 L 56 19.6 L 55.2 21.8 C 49.8 22.8, 46.8 27.2, 45.2 33 Z" fill="#1f1815" />
      </g>
    </AvatarFrame>
  );
}

/* 9. Phelipe Lemos e Marcella Alves (Imperatriz / Salgueiro / Viradouro) */
function PhelipeLemosEMarcellaAlvesPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="phelipe_marcella" label="Phelipe Lemos e Marcella Alves" bgColor="#f0d8c8">
      {/* === ESQUERDA: Phelipe Lemos (pele oliva-parda clara, cabelo escuro curto-médio estilizado no topo com fade, barba cheia curta bem desenhada, terno vermelho Salgueiro) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#b91c1c" />
        <polygon points="19,56 29,56 24,67" fill="#ffffff" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#b47a57" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#bd825f" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#bd825f" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#c68b67" />
        {/* Cabelo curto-médio estilizado para trás */}
        <path d="M 13.6 31.5 C 13.2 21.8, 17 16.5, 23.8 16.5 C 30.6 16.5, 34.4 21.8, 34 31.5 L 32.4 31.8 C 32 25.8, 30.5 22.5, 28 21.6 C 25.2 20.8, 22.4 20.8, 19.6 21.6 C 17.1 22.5, 15.6 25.8, 15.2 31.8 Z" fill="#1d1715" />
        {/* Barba cheia curta bem desenhada */}
        <path d="M 14.2 37.8 C 14.8 44.8, 18.8 49, 23.8 49 C 28.8 49, 32.8 44.8, 33.4 37.8 C 31.8 41, 29.6 43.2, 26.8 44 C 25 44.5, 22.6 44.5, 20.8 44 C 18 43.2, 15.8 41, 14.2 37.8 Z" fill="#1d1715" />
        <path d="M 18.8 42.2 Q 23.8 40 28.8 42.2 Q 23.8 41.8 18.8 42.2 Z" fill="#1d1715" />
      </g>

      {/* === DIREITA: Marcella Alves (pele oliva-bronzeada, cabelo castanho-escuro preso em coque alto elegante, brincos gota e vestido vermelho Salgueiro) === */}
      <g>
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#dc2626" />
        <path d="M 52 56 Q 56 61.5 60 56" fill="none" stroke="#fef08a" strokeWidth="0.9" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#be8460" />
        {/* Coque alto clássico */}
        <circle cx="56" cy="14" r="5" fill="#2b1e19" />
        <ellipse cx="46.2" cy="39.2" rx="1.2" ry="2.2" fill="#facc15" />
        <ellipse cx="65.8" cy="39.2" rx="1.2" ry="2.2" fill="#facc15" />
        <path d="M 47 34 C 47 24, 50.8 19.5, 56 19.5 C 61.2 19.5, 65 24, 65 34 C 65 42.5, 60.8 48.5, 56 48.5 C 51.2 48.5, 47 42.5, 47 34 Z" fill="#cf9570" />
        <path d="M 46.6 31.2 C 46.2 22, 50.2 17.5, 56 17.5 C 61.8 17.5, 65.8 22, 65.4 31.2 L 64 31.2 C 63.4 25.5, 60.5 22.2, 56 22.2 C 51.5 22.2, 48.6 25.5, 48 31.2 Z" fill="#2b1e19" />
      </g>
    </AvatarFrame>
  );
}

/* 10. Vinícius Antunes e Rebeca Tito (Paraíso do Tuiuti / UPM) */
function ViniciusAntunesERebecaTitoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="vinicius_rebeca" label="Vinícius Antunes e Rebeca Tito" bgColor="#cbd9eb">
      {/* === ESQUERDA: Vinícius Antunes (pele parda, buzz cut bem curto escuro, barba cheia bem aparada escura, terno branco com gravata dourada Tuiuti) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#ffffff" />
        <polygon points="22.3,57 25.3,57 26.2,78 21.4,78" fill="#eab308" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#945b3a" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#9c6241" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#9c6241" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#a66b49" />
        <path d="M 14 30.8 C 13.6 22.5, 17.4 18, 23.8 18 C 30.2 18, 34 22.5, 33.6 30.8 L 32.2 31 C 31.8 25.8, 29.8 22.8, 27.4 22.2 C 25.2 21.6, 22.4 21.6, 20.2 22.2 C 17.8 22.8, 15.8 25.8, 15.4 31 Z" fill="#1a1513" />
        <path d="M 14.2 37.8 C 14.8 44.8, 18.8 49, 23.8 49 C 28.8 49, 32.8 44.8, 33.4 37.8 C 31.8 41, 29.6 43.2, 26.8 44 C 25 44.5, 22.6 44.5, 20.8 44 C 18 43.2, 15.8 41, 14.2 37.8 Z" fill="#1a1513" />
        <path d="M 18.8 42.2 Q 23.8 40 28.8 42.2 Q 23.8 41.8 18.8 42.2 Z" fill="#1a1513" />
      </g>

      {/* === DIREITA: Rebeca Tito (pele parda, cabelo escuro preso em coque bem alinhado, brincos de pérola/ouro, vestido branco c/ detalhe azul e dourado Tuiuti) === */}
      <g>
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#ffffff" />
        <path d="M 48 56 L 56 64 L 64 56" fill="none" stroke="#1d4ed8" strokeWidth="1.8" />
        <circle cx="56" cy="60.5" r="1.4" fill="#eab308" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#965d3c" />
        <circle cx="56" cy="14" r="5" fill="#1d1614" />
        <ellipse cx="46.2" cy="39.2" rx="1.2" ry="2.2" fill="#f8fafc" stroke="#eab308" strokeWidth="0.5" />
        <ellipse cx="65.8" cy="39.2" rx="1.2" ry="2.2" fill="#f8fafc" stroke="#eab308" strokeWidth="0.5" />
        <path d="M 47 34 C 47 24, 50.8 19.5, 56 19.5 C 61.2 19.5, 65 24, 65 34 C 65 42.5, 60.8 48.5, 56 48.5 C 51.2 48.5, 47 42.5, 47 34 Z" fill="#a86e4c" />
        <path d="M 46.6 31.2 C 46.2 22, 50.2 17.5, 56 17.5 C 61.8 17.5, 65.8 22, 65.4 31.2 L 64 31.2 C 63.4 25.5, 60.5 22.2, 56 22.2 C 51.5 22.2, 48.6 25.5, 48 31.2 Z" fill="#1d1614" />
      </g>
    </AvatarFrame>
  );
}

/* 11. Sidclei Santos e Laryssa Victoria (Acadêmicos do Salgueiro / Imperatriz) */
function SidcleiSantosELaryssaVictoriaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="sidclei_laryssa" label="Sidclei Santos e Laryssa Victoria" bgColor="#f2cccc">
      {/* === ESQUERDA: Sidclei Santos (pele preta retinta, buzz cut bem curto, sem barba, paletó branco Salgueiro sobre decote V com friso vermelho) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#ffffff" />
        <path d="M 19 56 L 24 66 L 29 56" fill="none" stroke="#dc2626" strokeWidth="1.2" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#5c3521" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#633a25" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#633a25" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#6a3e28" />
        <path d="M 14 30.8 C 13.6 22.5, 17.4 18, 23.8 18 C 30.2 18, 34 22.5, 33.6 30.8 L 32.2 31 C 31.8 25.8, 29.8 22.8, 27.4 22.2 C 25.2 21.6, 22.4 21.6, 20.2 22.2 C 17.8 22.8, 15.8 25.8, 15.4 31 Z" fill="#171311" />
      </g>

      {/* === DIREITA: Laryssa Victória (pele oliva-parda, coque alto preso com adorno floral branco, brincos de pérola, vestido branco com detalhes prateados/vermelhos) === */}
      <g>
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#ffffff" />
        <path d="M 48 56 L 56 64 L 64 56" fill="none" stroke="#dc2626" strokeWidth="1.2" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#a46a49" />
        {/* Coque alto + adorno floral branco lateral */}
        <circle cx="56" cy="14" r="5" fill="#1e1714" />
        <circle cx="60.8" cy="15.8" r="2.2" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.6" />
        <circle cx="46.4" cy="37.2" r="1.3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.5" />
        <circle cx="65.6" cy="37.2" r="1.3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.5" />
        <path d="M 47 34 C 47 24, 50.8 19.5, 56 19.5 C 61.2 19.5, 65 24, 65 34 C 65 42.5, 60.8 48.5, 56 48.5 C 51.2 48.5, 47 42.5, 47 34 Z" fill="#b57a56" />
        <path d="M 46.6 31.2 C 46.2 22, 50.2 17.5, 56 17.5 C 61.8 17.5, 65.8 22, 65.4 31.2 L 64 31.2 C 63.4 25.5, 60.5 22.2, 56 22.2 C 51.5 22.2, 48.6 25.5, 48 31.2 Z" fill="#1e1714" />
      </g>
    </AvatarFrame>
  );
}

/* 12. Matheus Miranda e Bruna Santos (Unidos da Tijuca / Mocidade) */
function MatheusMirandaEBrunaSantosPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="matheus_bruna" label="Matheus Miranda e Bruna Santos" bgColor="#d2e4ce">
      {/* === ESQUERDA: Matheus Miranda (pele preta, cabelo curto em fade, sem barba, camisa listrada verde e branca Mocidade) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#15803d" />
        <line x1="12" y1="59" x2="12" y2="80" stroke="#ffffff" strokeWidth="2.2" />
        <line x1="20" y1="56" x2="20" y2="80" stroke="#ffffff" strokeWidth="2.2" />
        <line x1="28" y1="56" x2="28" y2="80" stroke="#ffffff" strokeWidth="2.2" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#5c3521" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#633a25" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#633a25" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#6b3e28" />
        <path d="M 13.8 31.2 C 13.4 22.5, 17 17.5, 23.8 17.5 C 30.6 17.5, 34.2 22.5, 33.8 31.2 L 32.4 31.4 C 32 25.8, 30.2 22.4, 27.6 21.8 C 25.2 21.2, 22.4 21.2, 20 21.8 C 17.4 22.4, 15.6 25.8, 15.2 31.4 Z" fill="#171311" />
      </g>

      {/* === DIREITA: Bruna Santos (pele clara/oliva, cabelo longo liso castanho médio-escuro repartido ao meio, brincos pequenos, blusa listrada verde e branca Mocidade) === */}
      <g>
        <path d="M 43 32 C 42 20.5, 48 15.8, 56 15.8 C 64 15.8, 70 20.5, 69 32 C 70.5 44, 68.5 58, 65 66 L 47 66 C 43.5 58, 41.5 44, 43 32 Z" fill="#4a3022" />
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#16a34a" />
        <line x1="48" y1="58" x2="48" y2="80" stroke="#ffffff" strokeWidth="2.2" />
        <line x1="56" y1="56" x2="56" y2="80" stroke="#ffffff" strokeWidth="2.2" />
        <line x1="64" y1="58" x2="64" y2="80" stroke="#ffffff" strokeWidth="2.2" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#d49e7b" />
        <path d="M 43 44 C 42.5 52, 44 58, 46.5 63 L 49.5 62 C 47.8 56.5, 47.2 50, 47 44 Z" fill="#4a3022" />
        <path d="M 69 44 C 69.5 52, 68 58, 65.5 63 L 62.5 62 C 64.2 56.5, 64.8 50, 65 44 Z" fill="#4a3022" />
        <circle cx="46.4" cy="36.8" r="1.1" fill="#ffffff" />
        <circle cx="65.6" cy="36.8" r="1.1" fill="#ffffff" />
        <path d="M 47 34 C 47 24, 50.8 20, 56 20 C 61.2 20, 65 24, 65 34 C 65 42.2, 60.8 48.4, 56 48.4 C 51.2 48.4, 47 42.2, 47 34 Z" fill="#e4af8d" />
        <path d="M 45.2 33 C 45 22, 49.5 16.5, 56 16.5 C 62.5 16.5, 67 22, 66.8 33 C 65.2 27.2, 62.2 22.8, 56.8 21.8 L 56 19.6 L 55.2 21.8 C 49.8 22.8, 46.8 27.2, 45.2 33 Z" fill="#4a3022" />
      </g>
    </AvatarFrame>
  );
}

/* 13. Neide e Delegado (Especial — Estação Primeira de Mangueira: Dona Neide à esquerda, Mestre Delegado à direita) */
function NeideEDelegadoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="neide_delegado" label="Neide e Delegado" bgColor="#e6cce4">
      {/* === ESQUERDA: Dona Neide (coroa alta bordada rosa e verde Mangueira, brincos dourados e guias, vestido verde e rosa com faixa diagonal) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#ec4899" />
        {/* Faixa verde diagonal e guias */}
        <path d="M 10 58 L 36 80 L 28 80 L 6 62 Z" fill="#16a34a" />
        <path d="M 19 55.8 Q 24 62.5 29 55.8" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="1.4 1" />
        <rect x="20" y="48.5" width="8" height="8" rx="3" fill="#6f402a" />
        <circle cx="14.4" cy="39.5" r="1.4" fill="#facc15" />
        <circle cx="33.6" cy="39.5" r="1.4" fill="#facc15" />
        <path d="M 15 35.5 C 15 26, 18.8 22, 24 22 C 29.2 22, 33 26, 33 35.5 C 33 43.8, 28.8 49.5, 24 49.5 C 19.2 49.5, 15 43.8, 15 35.5 Z" fill="#7e4a32" />
        {/* Cabelo escuro preso sob a coroa */}
        <path d="M 14.8 31.8 C 14.6 24.5, 18.5 21, 24 21 C 29.5 21, 33.4 24.5, 33.2 31.8 L 31.8 32 C 31.2 26.8, 28.2 24.5, 24 24.5 C 19.8 24.5, 16.8 26.8, 16.2 32 Z" fill="#171412" />
        {/* Coroa cilíndrica bordada icônica da Dona Neide */}
        <path d="M 15.5 25 L 17.5 11.5 L 30.5 11.5 L 32.5 25 Z" fill="#ec4899" stroke="#facc15" strokeWidth="0.9" />
        <rect x="15.5" y="21.5" width="17" height="3.8" rx="1" fill="#16a34a" stroke="#facc15" strokeWidth="0.7" />
        <circle cx="20.5" cy="16.5" r="1.2" fill="#ffffff" />
        <circle cx="24" cy="15.5" r="1.4" fill="#facc15" />
        <circle cx="27.5" cy="16.5" r="1.2" fill="#ffffff" />
      </g>

      {/* === DIREITA: Mestre Delegado (pele preta, icônico chapéu Panamá branco com faixa verde Mangueira, têmporas grisalhas, terno branco sobre camisa rosa) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#ffffff" />
        <polygon points="51,56 61,56 56,67" fill="#ec4899" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#57311e" />
        <ellipse cx="45.6" cy="36.2" rx="1.8" ry="3.2" fill="#5e3622" />
        <ellipse cx="66.8" cy="36.2" rx="1.8" ry="3.2" fill="#5e3622" />
        <path d="M 46.2 35.5 C 46.2 25.5, 50.2 21.5, 56.2 21.5 C 62.2 21.5, 66.2 25.5, 66.2 35.5 C 66.2 44, 61.8 49.5, 56.2 49.5 C 50.6 49.5, 46.2 44, 46.2 35.5 Z" fill="#663b26" />
        {/* Cabelo curto branco/grisalho nas têmporas abaixo do chapéu */}
        <path d="M 46.2 29.8 L 47.8 29.2 L 47.4 35 L 46.2 34.5 Z" fill="#e2e8f0" />
        <path d="M 66.2 29.8 L 64.6 29.2 L 65 35 L 66.2 34.5 Z" fill="#e2e8f0" />
        {/* Chapéu Panamá branco com faixa verde da Mangueira */}
        <path d="M 44.8 26.2 C 45.6 17.5, 49 14.5, 56.2 14.5 C 63.4 14.5, 66.8 17.5, 67.6 26.2 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.6" />
        <path d="M 44.6 24.4 Q 56.2 23.2 67.8 24.4 L 68 26.8 Q 56.2 25.6 44.4 26.8 Z" fill="#15803d" />
        <path d="M 38.5 27.6 C 44 25.8, 50 25.2, 56.2 25.2 C 62.4 25.2, 68.4 25.8, 73.9 27.6 C 69 29.2, 62.5 28.2, 56.2 28.2 C 49.9 28.2, 43.4 29.2, 38.5 27.6 Z" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.7" />
      </g>
    </AvatarFrame>
  );
}

/* 14. Maria Helena e Chiquinho (Especial — Imperatriz Leopoldinense: Maria Helena à esquerda, Chiquinho à direita) */
function MariaHelenaEChiquinhoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="maria_helena_chiquinho" label="Maria Helena e Chiquinho" bgColor="#cde4d4">
      {/* === ESQUERDA: Maria Helena (cabelo preto/escuro ondulado até os ombros repartido ao meio, brincos dourados, traje verde e ouro Imperatriz) === */}
      <g>
        <path d="M 11 32 C 10 20.5, 16 15.8, 24 15.8 C 32 15.8, 38 20.5, 37 32 C 38.5 44, 36.5 58, 33 66 L 15 66 C 11.5 58, 9.5 44, 11 32 Z" fill="#1d1715" />
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#15803d" />
        <path d="M 17.5 56 Q 24 63.5 30.5 56" fill="none" stroke="#eab308" strokeWidth="1.8" />
        <rect x="20" y="48.5" width="8" height="8" rx="3" fill="#76452e" />
        <path d="M 11.2 44 C 10.8 52, 12.2 58, 14.6 63 L 17.4 62 C 15.8 56.5, 15.2 50, 15 44 Z" fill="#1d1715" />
        <path d="M 36.8 44 C 37.2 52, 35.8 58, 33.4 63 L 30.6 62 C 32.2 56.5, 32.8 50, 33 44 Z" fill="#1d1715" />
        <circle cx="14.4" cy="37.8" r="1.3" fill="#facc15" />
        <circle cx="33.6" cy="37.8" r="1.3" fill="#facc15" />
        <path d="M 14.8 34 C 14.8 24, 18.8 20, 24 20 C 29.2 20, 33.2 24, 33.2 34 C 33.2 42.2, 28.8 48.4, 24 48.4 C 19.2 48.4, 14.8 42.2, 14.8 34 Z" fill="#844f34" />
        <path d="M 13.2 33 C 13 22, 17.5 16.5, 24 16.5 C 30.5 16.5, 35 22, 34.8 33 C 33.2 27.2, 30.2 22.8, 24.8 21.8 L 24 19.6 L 23.2 21.8 C 17.8 22.8, 14.8 27.2, 13.2 33 Z" fill="#1d1715" />
      </g>

      {/* === DIREITA: Chiquinho (pele preta, buzz cut bem curto, bigodinho fino bem aparado, casaca branca e dourada com verde Imperatriz) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#ffffff" />
        <path d="M 50 56 L 56 66 L 62 56" fill="none" stroke="#eab308" strokeWidth="1.6" />
        <polygon points="53,56 59,56 56,64" fill="#15803d" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#59321f" />
        <ellipse cx="45.6" cy="34.5" rx="1.8" ry="3.2" fill="#613723" />
        <ellipse cx="66.8" cy="34.5" rx="1.8" ry="3.2" fill="#613723" />
        <path d="M 46.2 33.8 C 46.2 23.2, 50.2 19.2, 56.2 19.2 C 62.2 19.2, 66.2 23.2, 66.2 33.8 C 66.2 42.5, 61.8 48.8, 56.2 48.8 C 50.6 48.8, 46.2 42.5, 46.2 33.8 Z" fill="#683c26" />
        <path d="M 46.4 30.8 C 46 22.5, 49.8 18, 56.2 18 C 62.6 18, 66.4 22.5, 66 30.8 L 64.6 31 C 64.2 25.8, 62.2 22.8, 59.8 22.2 C 57.6 21.6, 54.8 21.6, 52.6 22.2 C 50.2 22.8, 48.2 25.8, 47.8 31 Z" fill="#171311" />
        {/* Bigode fino característico */}
        <path d="M 51.4 42.4 Q 56.2 40.2 61 42.4 Q 56.2 41.8 51.4 42.4 Z" fill="#171311" />
      </g>
    </AvatarFrame>
  );
}

export const CASAIS_MSPB_PICTOGRAMS = {
  'claudinho e selminha sorriso': ClaudinhoESelminhaSorrisoPictogram,
  'daniel werneck e taciana couto': DanielWerneckETacianaCoutoPictogram,
  'marlon lamar e squel jorgea': MarlonLamarESquelJorgeaPictogram,
  'matheus oliverio e cintya santos': MatheusOliverioECintyaSantosPictogram,
  'marcinho siqueira e cristiane caldas': MarcinhoSiqueiraECristianeCaldasPictogram,
  'raphael rodrigues e dandara ventapane': RaphaelRodriguesEDandaraVentapanePictogram,
  'julinho nascimento e rute alves': JulinhoNascimentoERuteAlvesPictogram,
  'diogo jesus e rafaela theodoro': DiogoJesusERafaelaTheodoroPictogram,
  'phelipe lemos e marcella alves': PhelipeLemosEMarcellaAlvesPictogram,
  'vinicius antunes e rebeca tito': ViniciusAntunesERebecaTitoPictogram,
  'sidclei santos e laryssa victoria': SidcleiSantosELaryssaVictoriaPictogram,
  'matheus miranda e bruna santos': MatheusMirandaEBrunaSantosPictogram,
  'neide e delegado': NeideEDelegadoPictogram,
  'maria helena e chiquinho': MariaHelenaEChiquinhoPictogram
};
