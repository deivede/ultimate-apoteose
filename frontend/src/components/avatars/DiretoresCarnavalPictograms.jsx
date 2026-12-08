import React from 'react';

/**
 * Moldura padrão flat-design circular (sem rosto, com meia-sombra vertical na metade direita)
 * compartilhada por todos os pictogramas dos diretores de carnaval.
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

/** Pescoço e base de torso padrão para avatares solo */
function TorsoBase({ shirtColor, neckColor, shadowColor }) {
  return (
    <>
      <path
        d="M 10 80 L 13 64 C 14.5 58, 23 55.5, 31.5 54.5 L 48.5 54.5 C 57 55.5, 65.5 58, 67 64 L 70 80 Z"
        fill={shirtColor}
      />
      <path d="M 33 48.5 L 47 48.5 L 48 58 C 44.5 63, 35.5 63, 32 58 Z" fill={neckColor} />
      <path
        d="M 33.5 50.5 C 36.8 54, 43.2 54, 46.5 50.5 L 47 54.8 C 43.2 57.5, 36.8 57.5, 33 54.8 Z"
        fill={shadowColor}
        opacity="0.72"
      />
    </>
  );
}

/* 1. Marquinho Marino (SOLO) */
function MarquinhoMarinoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="marquinho_marino" label="Marquinho Marino" bgColor="#c8dcf0">
      <TorsoBase shirtColor="#ffffff" neckColor="#965d3c" shadowColor="#7d4a2d" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#1d4ed8" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#9e6442" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#9e6442" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53.2, 40 53.2 C 31.5 53.2, 25 45.5, 25 34.5 Z" fill="#a66b49" />
      {/* Cabelo bem curto raspado com testa alta e entradas */}
      <path d="M 25 31.2 C 24.6 20.5, 30.2 14.6, 40 14.6 C 49.8 14.6, 55.4 20.5, 55 31.2 L 53.8 31.5 C 53.4 26.2, 51.4 22.8, 48 22 C 44.5 21.2, 42.5 23.4, 40 23.4 C 37.5 23.4, 35.5 21.2, 32 22 C 28.6 22.8, 26.6 26.2, 26.2 31.5 Z" fill="#1a1513" />
      {/* Barba desenhada no maxilar/queixo e bigode */}
      <path d="M 25.4 39.2 C 26.2 48.2, 32.4 53.6, 40 53.6 C 47.6 53.6, 53.8 48.2, 54.6 39.2 C 52.8 43, 50.8 46.2, 47.8 47.8 C 45.2 49.2, 42.6 49.6, 40 49.6 C 37.4 49.6, 34.8 49.2, 32.2 47.8 C 29.2 46.2, 27.2 43, 25.4 39.2 Z" fill="#1a1513" />
      <path d="M 32.4 44.2 C 34 41.4, 37.2 40.6, 40 41.4 C 42.8 40.6, 46 41.4, 47.6 44.2 C 45 44.6, 42.4 44.2, 40 43.4 C 37.6 44.2, 35 44.6, 32.4 44.2 Z" fill="#1a1513" />
      {/* Headset de comunicação preto na lateral esquerda */}
      <path d="M 23.8 32 C 23.8 20, 30.5 13.5, 40 13.5" fill="none" stroke="#18181b" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="21" y="32.5" width="3.8" height="6.8" rx="1.6" fill="#18181b" />
      <path d="M 22.8 39.2 Q 25.5 45.5 34.5 46.8" fill="none" stroke="#18181b" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="35" cy="46.8" r="1.4" fill="#18181b" />
    </AvatarFrame>
  );
}

/* 2. Thiago Monteiro (SOLO — Acadêmicos do Grande Rio) */
function ThiagoMonteiroPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="thiago_monteiro" label="Thiago Monteiro" bgColor="#c9dec9">
      <TorsoBase shirtColor="#18181b" neckColor="#9c6241" shadowColor="#804c30" />
      {/* Cordão/crachá verde e vermelho Grande Rio */}
      <path d="M 32.5 55 L 40 69 L 47.5 55" fill="none" stroke="#dc2626" strokeWidth="1.8" />
      <path d="M 34 55 L 40 66 L 46 55" fill="none" stroke="#16a34a" strokeWidth="1.2" />
      <rect x="37" y="68" width="6" height="8" rx="1" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.6" />
      <ellipse cx="23.6" cy="36.8" rx="3" ry="4.6" fill="#a46947" />
      <ellipse cx="56.4" cy="36.8" rx="3" ry="4.6" fill="#a46947" />
      {/* Rosto mais cheio arredondado sem barba */}
      <path d="M 24.4 34.8 C 24.4 21, 30.8 15.5, 40 15.5 C 49.2 15.5, 55.6 21, 55.6 34.8 C 55.6 46, 49 53.4, 40 53.4 C 31 53.4, 24.4 46, 24.4 34.8 Z" fill="#ad7350" />
      {/* Buzz cut curto c/ testa alta */}
      <path d="M 24.8 31.2 C 24.4 20.5, 30 14.6, 40 14.6 C 50 14.6, 55.6 20.5, 55.2 31.2 L 53.8 31.5 C 53.4 26.2, 51.4 22.8, 48 22 C 44.5 21.2, 42.5 23.4, 40 23.4 C 37.5 23.4, 35.5 21.2, 32 22 C 28.6 22.8, 26.6 26.2, 26.2 31.5 Z" fill="#1a1513" />
      {/* Óculos retangulares finos de armação escura */}
      <line x1="24.2" y1="33.4" x2="27.2" y2="33.6" stroke="#1e293b" strokeWidth="1.5" />
      <line x1="55.8" y1="33.4" x2="52.8" y2="33.6" stroke="#1e293b" strokeWidth="1.5" />
      <rect x="27.2" y="31.2" width="10.8" height="6.4" rx="1.5" fill="#ffffff" fillOpacity="0.24" stroke="#1e293b" strokeWidth="1.5" />
      <rect x="42" y="31.2" width="10.8" height="6.4" rx="1.5" fill="#ffffff" fillOpacity="0.24" stroke="#1e293b" strokeWidth="1.5" />
      <line x1="38" y1="33.6" x2="42" y2="33.6" stroke="#1e293b" strokeWidth="1.5" />
    </AvatarFrame>
  );
}

/* 3. André Bonatte e Thiago Santos (DUO — Imperatriz Leopoldinense) */
function AndreBonatteEThiagoSantosPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="andre_thiago" label="André Bonatte e Thiago Santos" bgColor="#d2e4ce">
      {/* === ESQUERDA: André Bonatte (pele clara, topete castanho-escuro com laterais em fade, cavanhaque e bigode com bochechas limpas, camisa Imperatriz verde e branca) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#15803d" />
        <polygon points="19,56 29,56 24,65" fill="#ffffff" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#dfa887" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#e5b090" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#e5b090" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#efb999" />
        {/* Cabelo castanho-escuro fade lateral + topete */}
        <path d="M 13.8 31.2 C 13.4 22.2, 17 16.5, 23.8 16.5 C 30.6 16.5, 34.2 22.2, 33.8 31.2 L 32.4 31.4 C 32 25.8, 30.2 22.2, 27.4 21.4 C 25 20.6, 22.6 20.6, 20.2 21.4 C 17.4 22.2, 15.6 25.8, 15.2 31.4 Z" fill="#2c201b" />
        {/* Bigode e cavanhaque bem feitos no queixo */}
        <path d="M 19.2 42.2 Q 23.8 40.4 28.4 42.2 Q 23.8 41.8 19.2 42.2 Z" fill="#2c201b" />
        <path d="M 19.4 45.8 C 20.4 48.6, 22.1 49.4, 23.8 49.4 C 25.5 49.4, 27.2 48.6, 28.2 45.8 C 26.6 46.8, 25.1 47.1, 23.8 47.1 C 22.5 47.1, 21 46.8, 19.4 45.8 Z" fill="#2c201b" />
      </g>

      {/* === DIREITA: Thiago Santos (pele parda, buzz cut com entradas, barba curta sal-e-pimenta, camisa branca/verde e cordão escuro) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#ffffff" />
        <path d="M 48 56 L 56 64 L 64 56" fill="none" stroke="#15803d" strokeWidth="2" />
        <path d="M 51 56 Q 56 61.5 61 56" fill="none" stroke="#18181b" strokeWidth="1" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#985e3c" />
        <ellipse cx="45.6" cy="34.5" rx="1.8" ry="3.2" fill="#a06644" />
        <ellipse cx="66.8" cy="34.5" rx="1.8" ry="3.2" fill="#a06644" />
        <path d="M 46.2 33.8 C 46.2 23.2, 50.2 19.2, 56.2 19.2 C 62.2 19.2, 66.2 23.2, 66.2 33.8 C 66.2 42.5, 61.8 48.8, 56.2 48.8 C 50.6 48.8, 46.2 42.5, 46.2 33.8 Z" fill="#a86e4c" />
        <path d="M 46.2 30.8 C 45.8 22.5, 49.6 18, 56.2 18 C 62.8 18, 66.6 22.5, 66.2 30.8 L 64.8 31 C 64.4 25.8, 62.6 22.8, 60 22.2 C 57.6 21.6, 56.8 23.4, 56.2 23.4 C 55.6 23.4, 54.8 21.6, 52.4 22.2 C 49.8 22.8, 48 25.8, 47.6 31 Z" fill="#1a1513" />
        {/* Barba curta sal-e-pimenta */}
        <path d="M 46.6 38 C 47.2 45, 51.2 49.2, 56.2 49.2 C 61.2 49.2, 65.2 45, 65.8 38 C 64.2 41, 62 43.2, 59.2 44 C 57.4 44.5, 55 44.5, 53.2 44 C 50.4 43.2, 48.2 41, 46.6 38 Z" fill="#1f1a18" />
        <path d="M 52.5 46 C 54.2 48.8, 58.2 48.8, 59.9 46 C 58 47.2, 54.4 47.2, 52.5 46 Z" fill="#cbd5e1" opacity="0.82" />
        <path d="M 51.2 42.2 Q 56.2 40 61.2 42.2 Q 56.2 41.8 51.2 42.2 Z" fill="#1f1a18" />
      </g>
    </AvatarFrame>
  );
}

/* 4. Alex Fab (SOLO — Viradouro / Portela) */
function AlexFabPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="alex_fab" label="Alex Fab" bgColor="#f2d2cc">
      <TorsoBase shirtColor="#1f2429" neckColor="#965d3c" shadowColor="#7d4a2d" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#dc2626" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 33.2 55.2 Q 40 62 46.8 55.2" fill="none" stroke="#0f172a" strokeWidth="1.2" />
      <ellipse cx="23.8" cy="37.5" rx="3" ry="4.6" fill="#9e6442" />
      <ellipse cx="56.2" cy="37.5" rx="3" ry="4.6" fill="#9e6442" />
      <path d="M 25 35.5 C 25 22.8, 31 17.5, 40 17.5 C 49 17.5, 55 22.8, 55 35.5 C 55 46, 48.5 53.4, 40 53.4 C 31.5 53.4, 25 46, 25 35.5 Z" fill="#a86e4c" />
      {/* Barba rala sal-e-pimenta no queixo e bigode */}
      <path d="M 32.4 44.6 C 34 41.8, 37.2 41, 40 41.8 C 42.8 41, 46 41.8, 47.6 44.6 C 45 45, 42.4 44.6, 40 43.8 C 37.6 44.6, 35 45, 32.4 44.6 Z" fill="#9ca3af" />
      <path d="M 32.5 47.2 C 34.5 51.6, 37.2 53.4, 40 53.4 C 42.8 53.4, 45.5 51.6, 47.5 47.2 C 45.2 48.4, 42.6 49, 40 49 C 37.4 49, 34.8 48.4, 32.5 47.2 Z" fill="#9ca3af" opacity="0.85" />
      {/* Óculos retangulares espessos marcantes */}
      <line x1="24.2" y1="34.2" x2="26.8" y2="34.4" stroke="#334155" strokeWidth="1.9" />
      <line x1="55.8" y1="34.2" x2="53.2" y2="34.4" stroke="#334155" strokeWidth="1.9" />
      <rect x="26.8" y="31.8" width="11.2" height="7" rx="1.6" fill="#ffffff" fillOpacity="0.24" stroke="#334155" strokeWidth="2" />
      <rect x="42" y="31.8" width="11.2" height="7" rx="1.6" fill="#ffffff" fillOpacity="0.24" stroke="#334155" strokeWidth="2" />
      <line x1="38" y1="34.4" x2="42" y2="34.4" stroke="#334155" strokeWidth="2" />
      {/* Boné preto Viradouro com detalhe dourado */}
      <path d="M 22 28.5 C 21.5 16.8, 29.2 10.8, 40 10.8 C 50.8 10.8, 58.5 16.8, 58 28.5 Z" fill="#18181b" />
      <circle cx="40" cy="18.2" r="2.2" fill="#eab308" />
      <path d="M 21.2 28.8 C 26 22.4, 33 19.8, 40 19.8 C 47 19.8, 54 22.4, 58.8 28.8 C 54.5 26.2, 47.5 24.8, 40 24.8 C 32.5 24.8, 25.5 26.2, 21.2 28.8 Z" fill="#27272a" />
    </AvatarFrame>
  );
}

/* 5. Júnior Escafura (SOLO — Portela / Imperatriz) */
function JuniorEscafuraPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="junior_escafura" label="Júnior Escafura" bgColor="#c9dbee">
      <TorsoBase shirtColor="#1d4ed8" neckColor="#d99d79" shadowColor="#bd815e" />
      {/* Polo listrada azul e branca Portela */}
      <line x1="19" y1="59" x2="19" y2="80" stroke="#ffffff" strokeWidth="2.6" />
      <line x1="27" y1="56" x2="27" y2="80" stroke="#ffffff" strokeWidth="2.6" />
      <line x1="53" y1="56" x2="53" y2="80" stroke="#ffffff" strokeWidth="2.6" />
      <line x1="61" y1="59" x2="61" y2="80" stroke="#ffffff" strokeWidth="2.6" />
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#ffffff" stroke="#1e40af" strokeWidth="0.8" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#ffffff" stroke="#1e40af" strokeWidth="0.8" />
      <ellipse cx="23.8" cy="38.2" rx="3" ry="4.5" fill="#dfaa88" />
      <ellipse cx="56.2" cy="38.2" rx="3" ry="4.5" fill="#dfaa88" />
      <path d="M 25 36.2 C 25 23.5, 31 18.2, 40 18.2 C 49 18.2, 55 23.5, 55 36.2 C 55 46.8, 48.5 53.8, 40 53.8 C 31.5 53.8, 25 46.8, 25 36.2 Z" fill="#e8ae8b" />
      {/* Sobrancelhas arqueadas escuras */}
      <path d="M 29.4 31.2 Q 33.2 29.4 36.6 31" fill="none" stroke="#27211e" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 50.6 31.2 Q 46.8 29.4 43.4 31" fill="none" stroke="#27211e" strokeWidth="1.5" strokeLinecap="round" />
      {/* Icônico chapéu Panamá branco com fita preta */}
      <g>
        <path d="M 24.5 25 C 25.5 14.5, 29.8 10.5, 36.5 10.8 L 40 12.2 L 43.5 10.8 C 50.2 10.5, 54.5 14.5, 55.5 25 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.7" />
        <path d="M 24.4 22.8 Q 40 21.4 55.6 22.8 L 56 26 Q 40 24.6 24 26 Z" fill="#18181b" />
        <path
          d="M 14 26.8 C 21 24.5, 30.5 23.8, 40 23.8 C 49.5 23.8, 59 24.5, 66 26.8 C 60 28.8, 50.5 27.6, 40 27.6 C 29.5 27.6, 20 28.8, 14 26.8 Z"
          fill="#f1f5f9"
          stroke="#cbd5e1"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </g>
    </AvatarFrame>
  );
}

/* 6. Dudu Azevedo (SOLO) */
function DuduAzevedoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="dudu_azevedo" label="Dudu Azevedo" bgColor="#e8cbe0">
      <TorsoBase shirtColor="#db2777" neckColor="#d59975" shadowColor="#bd7f5b" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="23.8" cy="36.8" rx="3.1" ry="4.7" fill="#dc9f7b" />
      <ellipse cx="56.2" cy="36.8" rx="3.1" ry="4.7" fill="#dc9f7b" />
      {/* Cabeça completamente careca/raspada */}
      <path d="M 24.8 34.5 C 24.8 20.5, 30.8 14.5, 40 14.5 C 49.2 14.5, 55.2 20.5, 55.2 34.5 C 55.2 45.8, 48.8 53.2, 40 53.2 C 31.2 53.2, 24.8 45.8, 24.8 34.5 Z" fill="#e4a985" />
      <ellipse cx="35.5" cy="20.2" rx="5.8" ry="2.3" transform="rotate(-14 35.5 20.2)" fill="#f3c5a6" opacity="0.7" />
      <path d="M 29.4 29.6 Q 33.2 27.8 36.6 29.4" fill="none" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M 50.6 29.6 Q 46.8 27.8 43.4 29.4" fill="none" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />
      {/* Cavanhaque e bigode curtos sal-e-pimenta (bochechas limpas) */}
      <path d="M 32.2 44.2 C 33.8 41.2, 37.2 40.4, 40 41.2 C 42.8 40.4, 46.2 41.2, 47.8 44.2 C 45.2 44.6, 42.6 44.2, 40 43.4 C 37.4 44.2, 34.8 44.6, 32.2 44.2 Z" fill="#64748b" />
      <path d="M 32.5 46.8 C 34 51.2, 36.8 53.4, 40 53.4 C 43.2 53.4, 46 51.2, 47.5 46.8 C 45.2 48, 42.6 48.6, 40 48.6 C 37.4 48.6, 34.8 48, 32.5 46.8 Z" fill="#cbd5e1" />
    </AvatarFrame>
  );
}

/* 7. Moisés Carvalho (SOLO — Vila Isabel / Portela / Porto da Pedra) */
function MoisesCarvalhoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="moises_carvalho" label="Moisés Carvalho" bgColor="#cbd8eb">
      <TorsoBase shirtColor="#1d4ed8" neckColor="#c88d67" shadowColor="#ad7350" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
      {/* Fone over-ear preto apoiado no pescoço */}
      <path d="M 30.5 55 Q 40 65.5 49.5 55" fill="none" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="27" y="57.5" width="4.5" height="7" rx="1.8" fill="#18181b" />
      <rect x="48.5" y="57.5" width="4.5" height="7" rx="1.8" fill="#18181b" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#d0956f" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#d0956f" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#d89d77" />
      {/* Cabelo curto branco-prateado na frente/topo com laterais grisalhas mais escuras */}
      <path d="M 24.6 32.5 C 24 21, 28.8 14, 40 14 C 51.2 14, 56 21, 55.4 32.5 L 53.8 32.8 C 53.4 26.2, 51.4 21.8, 47.6 20.8 C 44 20, 42.2 21.8, 40 21.8 C 37.8 21.8, 36 20, 32.4 20.8 C 28.6 21.8, 26.6 26.2, 26.2 32.8 Z" fill="#cbd5e1" />
      <path d="M 25 27.5 L 26.8 27.5 L 26.4 32.8 L 24.8 32.4 Z" fill="#64748b" />
      <path d="M 55 27.5 L 53.2 27.5 L 53.6 32.8 L 55.2 32.4 Z" fill="#64748b" />
      {/* Barba curta e bigode grisalho sal-e-pimenta */}
      <path d="M 25.4 39.2 C 26.2 47.8, 32.4 53.4, 40 53.4 C 47.6 53.4, 53.8 47.8, 54.6 39.2 C 53 42.5, 50.8 45.2, 48 46.8 C 45.4 48.2, 42.6 48.8, 40 48.8 C 37.4 48.8, 34.6 48.2, 32 46.8 C 29.2 45.2, 27 42.5, 25.4 39.2 Z" fill="#94a3b8" opacity="0.82" />
      <path d="M 32.4 44.2 C 34 41.4, 37.2 40.6, 40 41.4 C 42.8 40.6, 46 41.4, 47.6 44.2 C 45 44.6, 42.4 44.2, 40 43.4 C 37.6 44.2, 35 44.6, 32.4 44.2 Z" fill="#cbd5e1" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#c98e6a" />
    </AvatarFrame>
  );
}

/* 8. Fernando Costa (SOLO — Unidos da Tijuca / Salgueiro) */
function FernandoCostaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="fernando_costa" label="Fernando Costa" bgColor="#f2e5b6">
      <TorsoBase shirtColor="#eab308" neckColor="#c68b67" shadowColor="#ab714d" />
      {/* Camisa amarela Unidos da Tijuca com gola azul */}
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#1d4ed8" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#ce936e" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#ce936e" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#d69b75" />
      {/* Cabelo raspado bem curto branco/prateado */}
      <path d="M 25 31.2 C 24.6 20.5, 30.2 14.6, 40 14.6 C 49.8 14.6, 55.4 20.5, 55 31.2 L 53.8 31.5 C 53.4 26, 51.4 22.4, 48 21.4 C 44.5 20.6, 35.5 20.6, 32 21.4 C 28.6 22.4, 26.6 26, 26.2 31.5 Z" fill="#e2e8f0" />
      <path d="M 25 27.5 L 26.8 27.5 L 26.4 31.5 L 24.8 31.2 Z" fill="#94a3b8" />
      <path d="M 55 27.5 L 53.2 27.5 L 53.6 31.5 L 55.2 31.2 Z" fill="#94a3b8" />
      {/* Óculos retangulares pretos */}
      <line x1="24.2" y1="33.2" x2="27" y2="33.4" stroke="#18181b" strokeWidth="1.8" />
      <line x1="55.8" y1="33.2" x2="53" y2="33.4" stroke="#18181b" strokeWidth="1.8" />
      <rect x="27" y="31" width="11" height="6.8" rx="1.6" fill="#ffffff" fillOpacity="0.24" stroke="#18181b" strokeWidth="1.8" />
      <rect x="42" y="31" width="11" height="6.8" rx="1.6" fill="#ffffff" fillOpacity="0.24" stroke="#18181b" strokeWidth="1.8" />
      <line x1="38" y1="33.4" x2="42" y2="33.4" stroke="#18181b" strokeWidth="1.8" />
    </AvatarFrame>
  );
}

/* 9. André Gonçalves e Gabriel Mello (DUO — Unidos da Tijuca / Paraíso do Tuiuti) */
function AndreGoncalvesEGabrielMelloPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="andre_gabriel" label="André Gonçalves e Gabriel Mello" bgColor="#dce6f2">
      {/* === ESQUERDA: André Gonçalves (rosto redondo, cabelo curto escuro c/ têmporas grisalhas, camisa amarela Tijuca) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#eab308" />
        <path d="M 19 56 Q 24 61 29 56" fill="none" stroke="#1d4ed8" strokeWidth="1.8" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#c68b67" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#ce936e" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#ce936e" />
        <path d="M 13.6 33.8 C 13.6 23.2, 17.8 19.2, 23.8 19.2 C 29.8 19.2, 34 23.2, 34 33.8 C 34 42.5, 29.6 48.8, 23.8 48.8 C 18 48.8, 13.6 42.5, 13.6 33.8 Z" fill="#d89d77" />
        <path d="M 13.8 31.2 C 13.4 22.5, 17.4 18, 23.8 18 C 30.2 18, 34.2 22.5, 33.8 31.2 L 32.4 31.5 C 32 25.8, 30 22.8, 27.4 22.2 C 25.2 21.6, 22.4 21.6, 20.2 22.2 C 17.6 22.8, 15.6 25.8, 15.2 31.5 Z" fill="#27211e" />
        <path d="M 13.8 27.5 L 15.2 27.5 L 15 31.2 L 13.8 31 Z" fill="#9ca3af" />
        <path d="M 33.8 27.5 L 32.4 27.5 L 32.6 31.2 L 33.8 31 Z" fill="#9ca3af" />
      </g>

      {/* === DIREITA: Gabriel Mello (pele clara, cabelo curto-médio castanho-escuro com volume no topo e fade, barba cheia castanho-escura, correntinha prateada) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#1d4ed8" />
        <path d="M 51 56 Q 56 61.5 61 56" fill="none" stroke="#eab308" strokeWidth="1.6" />
        <path d="M 51.5 56 Q 56 63 60.5 56" fill="none" stroke="#e2e8f0" strokeWidth="0.9" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#d9a17f" />
        <ellipse cx="45.6" cy="34.5" rx="1.8" ry="3.2" fill="#e2aa88" />
        <ellipse cx="66.8" cy="34.5" rx="1.8" ry="3.2" fill="#e2aa88" />
        <path d="M 46.2 33.8 C 46.2 23.2, 50.2 19.2, 56.2 19.2 C 62.2 19.2, 66.2 23.2, 66.2 33.8 C 66.2 42.5, 61.8 48.8, 56.2 48.8 C 50.6 48.8, 46.2 42.5, 46.2 33.8 Z" fill="#ebb594" />
        <path d="M 46 31.5 C 45.6 22, 49.4 16.5, 56.2 16.5 C 63 16.5, 66.8 22, 66.4 31.5 L 64.8 31.8 C 64.5 25.8, 63 22.4, 60 21.4 C 57.5 20.6, 54.9 20.6, 52.4 21.4 C 49.4 22.4, 47.9 25.8, 47.6 31.8 Z" fill="#2c201b" />
        {/* Barba cheia curta castanho-escura */}
        <path d="M 46.4 37.8 C 47 45, 51.2 49.2, 56.2 49.2 C 61.2 49.2, 65.4 45, 66 37.8 C 64.4 41, 62.2 43.2, 59.2 44 C 57.4 44.5, 55 44.5, 53.2 44 C 50.2 43.2, 48 41, 46.4 37.8 Z" fill="#2c201b" />
        <path d="M 51.2 42.2 Q 56.2 40 61.2 42.2 Q 56.2 41.8 51.2 42.2 Z" fill="#2c201b" />
      </g>
    </AvatarFrame>
  );
}

/* 10. Mauro Amorim (SOLO — Mocidade / Imperatriz / Viradouro / Maricá) */
function MauroAmorimPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="mauro_amorim" label="Mauro Amorim" bgColor="#cce4d4">
      <TorsoBase shirtColor="#ffffff" neckColor="#c88c67" shadowColor="#ad7350" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" />
      {/* Headset preto no pescoço + apito dourado com cordão verde */}
      <path d="M 30.5 55 Q 40 65.5 49.5 55" fill="none" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
      <path d="M 33.5 55.2 Q 40 69 46.5 55.2" fill="none" stroke="#15803d" strokeWidth="1.3" />
      <rect x="38.2" y="62.2" width="3.6" height="4.8" rx="1.2" fill="#eab308" stroke="#a16207" strokeWidth="0.5" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#d19470" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#d19470" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#da9e78" />
      {/* Cabelo curto castanho-escuro/preto com volume suave no topo */}
      <path d="M 24.6 32.5 C 24 21, 28.5 13.5, 40 13.5 C 51.5 13.5, 56 21, 55.4 32.5 L 53.8 32.8 C 53.4 26, 51.4 21, 47.6 19.6 C 43.8 18.4, 36.2 18.4, 32.4 19.6 C 28.6 21, 26.6 26, 26.2 32.8 Z" fill="#221b18" />
      <path d="M 29.4 29.6 Q 33.2 28 36.6 29.6" fill="none" stroke="#221b18" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 50.6 29.6 Q 46.8 28 43.4 29.6" fill="none" stroke="#221b18" strokeWidth="1.5" strokeLinecap="round" />
    </AvatarFrame>
  );
}

/* 11. Wilsinho Alves (SOLO — Salgueiro / Vila Isabel / Viradouro / Maricá) */
function WilsinhoAlvesPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="wilsinho_alves" label="Wilsinho Alves" bgColor="#f2cecc">
      <TorsoBase shirtColor="#dc2626" neckColor="#c68a65" shadowColor="#ab704d" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#eab308" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#cf936e" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#cf936e" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#d89c76" />
      {/* Cabelo curto preto com entradas leves */}
      <path d="M 24.8 31.5 C 24.4 20.5, 30 14.4, 40 14.4 C 50 14.4, 55.6 20.5, 55.2 31.5 L 53.8 31.8 C 53.4 26, 51.4 22.4, 48 21.4 C 44.5 20.6, 42.5 22.8, 40 22.8 C 37.5 22.8, 35.5 20.6, 32 21.4 C 28.6 22.4, 26.6 26, 26.2 31.8 Z" fill="#1c1715" />
      {/* Cavanhaque e bigode pretos bem aparados */}
      <path d="M 32.2 44.2 C 33.8 41.2, 37.2 40.4, 40 41.2 C 42.8 40.4, 46.2 41.2, 47.8 44.2 C 45.2 44.6, 42.6 44.2, 40 43.4 C 37.4 44.2, 34.8 44.6, 32.2 44.2 Z" fill="#1c1715" />
      <path d="M 32.5 46.8 C 34 51.2, 36.8 53.4, 40 53.4 C 43.2 53.4, 46 51.2, 47.5 46.8 C 45.2 48, 42.6 48.6, 40 48.6 C 37.4 48.6, 34.8 48, 32.5 46.8 Z" fill="#1c1715" />
      {/* Óculos retangulares pretos espessos */}
      <line x1="24.2" y1="33.4" x2="26.8" y2="33.6" stroke="#18181b" strokeWidth="1.9" />
      <line x1="55.8" y1="33.4" x2="53.2" y2="33.6" stroke="#18181b" strokeWidth="1.9" />
      <rect x="26.8" y="31.2" width="11.2" height="6.8" rx="1.6" fill="#ffffff" fillOpacity="0.24" stroke="#18181b" strokeWidth="1.9" />
      <rect x="42" y="31.2" width="11.2" height="6.8" rx="1.6" fill="#ffffff" fillOpacity="0.24" stroke="#18181b" strokeWidth="1.9" />
      <line x1="38" y1="33.6" x2="42" y2="33.6" stroke="#18181b" strokeWidth="1.9" />
      {/* Headset de transmissão preto no lado direito */}
      <path d="M 40 13.5 C 49.5 13.5, 56.2 20, 56.2 32" fill="none" stroke="#18181b" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="55.2" y="32.5" width="3.8" height="6.8" rx="1.6" fill="#18181b" />
      <path d="M 57.2 39.2 Q 54.5 45.5 45.5 46.8" fill="none" stroke="#18181b" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="45" cy="46.8" r="1.4" fill="#18181b" />
    </AvatarFrame>
  );
}

/* 12. Júnior Schall (SOLO) */
function JuniorSchallPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="junior_schall" label="Júnior Schall" bgColor="#d8d2eb">
      <TorsoBase shirtColor="#1d4ed8" neckColor="#c88d67" shadowColor="#ad7350" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#d0956f" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#d0956f" />
      {/* Cabeça raspada / careca com leve faixa sal-e-pimenta nas laterais */}
      <path d="M 24.8 34.5 C 24.8 20.5, 30.8 14.5, 40 14.5 C 49.2 14.5, 55.2 20.5, 55.2 34.5 C 55.2 45.8, 48.8 53.2, 40 53.2 C 31.2 53.2, 24.8 45.8, 24.8 34.5 Z" fill="#d99d77" />
      <ellipse cx="35.5" cy="20.2" rx="5.8" ry="2.2" transform="rotate(-14 35.5 20.2)" fill="#ebb898" opacity="0.62" />
      <path d="M 24.8 28.5 L 26.6 28.2 L 26.2 34.8 L 24.8 34.4 Z" fill="#64748b" />
      <path d="M 55.2 28.5 L 53.4 28.2 L 53.8 34.8 L 55.2 34.4 Z" fill="#64748b" />
      {/* Barba cheia bem aparada sal-e-pimenta com destaque grisalho no queixo */}
      <path d="M 25.2 38.8 C 26 48, 32.4 53.6, 40 53.6 C 47.6 53.6, 54 48, 54.8 38.8 C 52.8 42.4, 50.8 45, 48 46.5 C 45.4 47.8, 42.6 48.4, 40 48.4 C 37.4 48.4, 34.6 47.8, 32 46.5 C 29.2 45, 27.2 42.4, 25.2 38.8 Z" fill="#27211e" />
      <path d="M 33.5 48.2 C 35.5 52.4, 44.5 52.4, 46.5 48.2 C 44.2 50, 35.8 50, 33.5 48.2 Z" fill="#cbd5e1" opacity="0.88" />
      <path d="M 32.4 44.2 C 34 41.4, 37.2 40.6, 40 41.4 C 42.8 40.6, 46 41.4, 47.6 44.2 C 45 44.6, 42.4 44.2, 40 43.4 C 37.6 44.2, 35 44.6, 32.4 44.2 Z" fill="#3f3a36" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#cf936e" />
    </AvatarFrame>
  );
}

/* 13. Alexandre Couto (SOLO — Acadêmicos do Salgueiro) */
function AlexandreCoutoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="alexandre_couto" label="Alexandre Couto" bgColor="#f0d8c8">
      <TorsoBase shirtColor="#dc2626" neckColor="#c68b67" shadowColor="#ab714d" />
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#ffffff" stroke="#b91c1c" strokeWidth="0.8" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#ffffff" stroke="#b91c1c" strokeWidth="0.8" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#ce936e" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#ce936e" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#d69b75" />
      {/* Cabelo curto grisalho sal-e-pimenta com entradas naturais */}
      <path d="M 24.8 32 C 24.4 20.8, 29.4 14.2, 40 14.2 C 50.6 14.2, 55.6 20.8, 55.2 32 L 53.8 32.2 C 53.4 26, 51.4 22.4, 48 21.4 C 44.5 20.6, 42.5 22.6, 40 22.6 C 37.5 22.6, 35.5 20.6, 32 21.4 C 28.6 22.4, 26.6 26, 26.2 32.2 Z" fill="#94a3b8" />
      <path d="M 29.5 17.2 C 34 15.2, 46 15.2, 50.5 17.2" fill="none" stroke="#cbd5e1" strokeWidth="1.4" strokeLinecap="round" />
      {/* Barba curta sal-e-pimenta */}
      <path d="M 25.4 39.2 C 26.2 47.8, 32.4 53.4, 40 53.4 C 47.6 53.4, 53.8 47.8, 54.6 39.2 C 53 42.5, 50.8 45.2, 48 46.8 C 45.4 48.2, 42.6 48.8, 40 48.8 C 37.4 48.8, 34.6 48.2, 32 46.8 C 29.2 45.2, 27 42.5, 25.4 39.2 Z" fill="#64748b" opacity="0.82" />
      <path d="M 32.4 44.2 C 34 41.4, 37.2 40.6, 40 41.4 C 42.8 40.6, 46 41.4, 47.6 44.2 C 45 44.6, 42.4 44.2, 40 43.4 C 37.6 44.2, 35 44.6, 32.4 44.2 Z" fill="#94a3b8" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#c98e6a" />
    </AvatarFrame>
  );
}

/* 14. Marcelo Plácido (SOLO — Mocidade Independente de Padre Miguel) */
function MarceloPlacidoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="marcelo_placido" label="Marcelo Plácido" bgColor="#cde4d0">
      <TorsoBase shirtColor="#15803d" neckColor="#9a6040" shadowColor="#7e4a2d" />
      {/* Camisa listrada verde e branca Mocidade */}
      <line x1="20" y1="58" x2="20" y2="80" stroke="#ffffff" strokeWidth="2.8" />
      <line x1="29" y1="55.5" x2="29" y2="80" stroke="#ffffff" strokeWidth="2.8" />
      <line x1="51" y1="55.5" x2="51" y2="80" stroke="#ffffff" strokeWidth="2.8" />
      <line x1="60" y1="58" x2="60" y2="80" stroke="#ffffff" strokeWidth="2.8" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#a26846" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#a26846" />
      {/* Cabeça completamente careca, pele parda */}
      <path d="M 24.8 34.5 C 24.8 20.5, 30.8 14.5, 40 14.5 C 49.2 14.5, 55.2 20.5, 55.2 34.5 C 55.2 45.8, 48.8 53.2, 40 53.2 C 31.2 53.2, 24.8 45.8, 24.8 34.5 Z" fill="#aa6f4d" />
      <ellipse cx="35.5" cy="20.2" rx="5.6" ry="2.2" transform="rotate(-14 35.5 20.2)" fill="#c88d6a" opacity="0.62" />
      {/* Barba cheia bem aparada sal-e-pimenta (preta com fios grisalhos) */}
      <path d="M 25 38.8 C 25.8 48.2, 32.2 53.8, 40 53.8 C 47.8 53.8, 54.2 48.2, 55 38.8 C 53 42.4, 51 45, 48 46.5 C 45.4 47.8, 42.6 48.4, 40 48.4 C 37.4 48.4, 34.6 47.8, 32 46.5 C 29 45, 27 42.4, 25 38.8 Z" fill="#1f1a18" />
      <path d="M 33.8 48.4 C 35.8 52.4, 44.2 52.4, 46.2 48.4 C 44.2 50, 35.8 50, 33.8 48.4 Z" fill="#cbd5e1" opacity="0.82" />
      <path d="M 32.4 44.2 C 34 41.4, 37.2 40.6, 40 41.4 C 42.8 40.6, 46 41.4, 47.6 44.2 C 45 44.6, 42.4 44.2, 40 43.4 C 37.6 44.2, 35 44.6, 32.4 44.2 Z" fill="#1f1a18" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#9f6443" />
    </AvatarFrame>
  );
}

/* 15. Dudu Falcão, Elisa Fernandes e Camarão Netto (TRIO — Portela) */
function DuduFalcaoElisaFernandesECamaraoNettoPictogram({ uid }) {
  return (
    <AvatarFrame
      uid={uid}
      keyName="trio_portela"
      label="Dudu Falcão, Elisa Fernandes e Camarão Netto"
      bgColor="#c6ddf2"
    >
      {/* === ESQUERDA (x=19): Dudu Falcão (pele preta, buzz cut sal-e-pimenta, sem barba, fone, camisa branca aberta sobre azul Portela) === */}
      <g>
        <path d="M 4 80 L 5 64 C 6 59, 12 57, 19 57 C 26 57, 30 59, 31 64 L 31 80 Z" fill="#ffffff" />
        <polygon points="15.5,57 22.5,57 19,69" fill="#1d4ed8" />
        <rect x="15.5" y="49.5" width="7" height="8" rx="2.5" fill="#5b3421" />
        <path d="M 11.4 36.2 C 11.4 27, 14.6 23, 19 23 C 23.4 23, 26.6 27, 26.6 36.2 C 26.6 43.8, 23.2 49, 19 49 C 14.8 49, 11.4 43.8, 11.4 36.2 Z" fill="#6a3e28" />
        {/* Buzz cut grisalho sal-e-pimenta */}
        <path d="M 11.4 33 C 11.2 25.8, 14.4 22.2, 19 22.2 C 23.6 22.2, 26.8 25.8, 26.6 33 L 25.5 33.2 C 25.2 28.2, 23.2 25.8, 19 25.8 C 14.8 25.8, 12.8 28.2, 12.5 33.2 Z" fill="#94a3b8" />
        {/* Fone de ouvido preto */}
        <circle cx="11.5" cy="37.2" r="1.4" fill="#18181b" />
        <path d="M 11.5 38.6 Q 12 48 16 57" fill="none" stroke="#18181b" strokeWidth="0.9" />
      </g>

      {/* === DIREITA (x=61): Camarão Netto (pele oliva, cabelo médio-curto ondulado preto para trás, barba cheia curta bem aparada preta, camisa branca Portela) === */}
      <g>
        <path d="M 49 80 L 49 64 C 50 59, 54 57, 61 57 C 68 57, 74 59, 75 64 L 76 80 Z" fill="#ffffff" />
        <polygon points="57.5,57 64.5,57 61,67" fill="#e2e8f0" />
        <rect x="57.5" y="49.5" width="7" height="8" rx="2.5" fill="#c88d69" />
        <path d="M 53.4 36.2 C 53.4 27, 56.6 23, 61 23 C 65.4 23, 68.6 27, 68.6 36.2 C 68.6 43.8, 65.2 49, 61 49 C 56.8 49, 53.4 43.8, 53.4 36.2 Z" fill="#d99e79" />
        {/* Cabelo médio-curto ondulado preto penteado para trás */}
        <path d="M 53.2 33.5 C 52.8 25.2, 55.8 20.8, 61 20.8 C 66.2 20.8, 69.2 25.2, 68.8 33.5 L 67.4 33.6 C 67 28, 65.4 25.2, 61 25.2 C 56.6 25.2, 55 28, 54.6 33.6 Z" fill="#1c1715" />
        {/* Barba cheia curta preta */}
        <path d="M 53.8 39.2 C 54.2 45.4, 57.2 49.2, 61 49.2 C 64.8 49.2, 67.8 45.4, 68.2 39.2 C 66.8 42.2, 65 44.2, 63 45 C 61.8 45.4, 60.2 45.4, 59 45 C 57 44.2, 55.2 42.2, 53.8 39.2 Z" fill="#1c1715" />
        <path d="M 57.5 43.2 Q 61 41.2 64.5 43.2 Q 61 42.8 57.5 43.2 Z" fill="#1c1715" />
      </g>

      {/* === CENTRO EM PRIMEIRO PLANO (x=40): Elisa Fernandes (cabelo cacheado médio-curto volumoso escuro na altura do queixo, óculos escuros arredondados, camisa azul royal Portela) === */}
      <g>
        {/* Volume cacheado na altura do queixo */}
        <circle cx="30" cy="30" r="4.4" fill="#211915" />
        <circle cx="33" cy="23.5" r="4.8" fill="#211915" />
        <circle cx="40" cy="21.5" r="5" fill="#211915" />
        <circle cx="47" cy="23.5" r="4.8" fill="#211915" />
        <circle cx="50" cy="30" r="4.4" fill="#211915" />
        <circle cx="29.5" cy="37.5" r="4.2" fill="#211915" />
        <circle cx="50.5" cy="37.5" r="4.2" fill="#211915" />
        <circle cx="31" cy="44" r="3.6" fill="#211915" />
        <circle cx="49" cy="44" r="3.6" fill="#211915" />
        {/* Camisa azul royal Portela no centro */}
        <path d="M 27 80 L 28.5 63.5 C 29.5 58.5, 34 56, 40 56 C 46 56, 50.5 58.5, 51.5 63.5 L 53 80 Z" fill="#1d4ed8" />
        <path d="M 35 56 L 40 63 L 45 56" fill="none" stroke="#ffffff" strokeWidth="1.4" />
        <rect x="36.5" y="49" width="7" height="8" rx="2.5" fill="#b87e5a" />
        {/* Rosto central */}
        <path d="M 32.2 35.8 C 32.2 26.8, 35.4 23, 40 23 C 44.6 23, 47.8 26.8, 47.8 35.8 C 47.8 43.4, 44.4 49, 40 49 C 35.6 49, 32.2 43.4, 32.2 35.8 Z" fill="#c88e68" />
        <path d="M 32.4 31.8 C 33.2 26.2, 36.2 24, 40 24.4 C 43.8 24, 46.8 26.2, 47.6 31.8 C 46 28.6, 43.2 26.8, 40 27.2 C 36.8 26.8, 34 28.6, 32.4 31.8 Z" fill="#211915" />
        {/* Óculos escuros arredondados/quadrados de Elisa */}
        <rect x="32.8" y="33.2" width="6.2" height="5" rx="2" fill="#ffffff" fillOpacity="0.26" stroke="#18181b" strokeWidth="1.35" />
        <rect x="41" y="33.2" width="6.2" height="5" rx="2" fill="#ffffff" fillOpacity="0.26" stroke="#18181b" strokeWidth="1.35" />
        <line x1="39" y1="35.2" x2="41" y2="35.2" stroke="#18181b" strokeWidth="1.35" />
      </g>
    </AvatarFrame>
  );
}

/* 16. Ronnan Marins e Júlio César Garcia (DUO — Paraíso do Tuiuti) */
function RonnanMarinsEJulioCesarGarciaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="ronnan_julio" label="Ronnan Marins e Júlio César Garcia" bgColor="#f2e4b8">
      {/* === ESQUERDA: Ronnan Marins (pele parda, buzz cut preto com fade, barba cheia bem aparada preta, camisa azul Tuiuti com friso amarelo) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#1d4ed8" />
        <path d="M 19 56 Q 24 61 29 56" fill="none" stroke="#eab308" strokeWidth="1.8" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#965d3c" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#9e6442" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#9e6442" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#a86e4c" />
        <path d="M 14 30.8 C 13.6 22.5, 17.4 18, 23.8 18 C 30.2 18, 34 22.5, 33.6 30.8 L 32.2 31 C 31.8 25.8, 29.8 22.8, 27.4 22.2 C 25.2 21.6, 22.4 21.6, 20.2 22.2 C 17.8 22.8, 15.8 25.8, 15.4 31 Z" fill="#181412" />
        <path d="M 14.2 37.8 C 14.8 44.8, 18.8 49, 23.8 49 C 28.8 49, 32.8 44.8, 33.4 37.8 C 31.8 41, 29.6 43.2, 26.8 44 C 25 44.5, 22.6 44.5, 20.8 44 C 18 43.2, 15.8 41, 14.2 37.8 Z" fill="#181412" />
        <path d="M 18.8 42.2 Q 23.8 40 28.8 42.2 Q 23.8 41.8 18.8 42.2 Z" fill="#181412" />
      </g>

      {/* === DIREITA: Júlio César Garcia (pele preta, careca raspado limpo, barba cheia preta fechada, camisa azul marinho e amarela Tuiuti) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#1e3a8a" />
        <path d="M 51 56 Q 56 61 61 56" fill="none" stroke="#eab308" strokeWidth="1.8" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#5c3521" />
        <ellipse cx="45.6" cy="34.5" rx="1.8" ry="3.2" fill="#633a25" />
        <ellipse cx="66.8" cy="34.5" rx="1.8" ry="3.2" fill="#633a25" />
        <path d="M 46.2 33.8 C 46.2 23.2, 50.2 18.8, 56.2 18.8 C 62.2 18.8, 66.2 23.2, 66.2 33.8 C 66.2 42.5, 61.8 48.8, 56.2 48.8 C 50.6 48.8, 46.2 42.5, 46.2 33.8 Z" fill="#6b3e28" />
        <ellipse cx="53.5" cy="23.2" rx="3.8" ry="1.5" transform="rotate(-14 53.5 23.2)" fill="#8a563c" opacity="0.58" />
        <path d="M 46.4 37.8 C 47 45.4, 51.2 49.6, 56.2 49.6 C 61.2 49.6, 65.4 45.4, 66 37.8 C 64.4 41.2, 62.2 43.4, 59.2 44.2 C 57.4 44.8, 55 44.8, 53.2 44.2 C 50.2 43.4, 48 41.2, 46.4 37.8 Z" fill="#171412" />
        <path d="M 51.2 42.4 Q 56.2 40 61.2 42.4 Q 56.2 42 51.2 42.4 Z" fill="#171412" />
      </g>
    </AvatarFrame>
  );
}

export const DIRETORES_CARNAVAL_PICTOGRAMS = {
  'marquinho marino': MarquinhoMarinoPictogram,
  'thiago monteiro': ThiagoMonteiroPictogram,
  'andre bonatte e thiago santos': AndreBonatteEThiagoSantosPictogram,
  'alex fab': AlexFabPictogram,
  'junior escafura': JuniorEscafuraPictogram,
  'dudu azevedo': DuduAzevedoPictogram,
  'moises carvalho': MoisesCarvalhoPictogram,
  'fernando costa': FernandoCostaPictogram,
  'andre goncalves e gabriel mello': AndreGoncalvesEGabrielMelloPictogram,
  'mauro amorim': MauroAmorimPictogram,
  'wilsinho alves': WilsinhoAlvesPictogram,
  'junior schall': JuniorSchallPictogram,
  'alexandre couto': AlexandreCoutoPictogram,
  'marcelo placido': MarceloPlacidoPictogram,
  'dudu falcao, elisa fernandes e camarao netto': DuduFalcaoElisaFernandesECamaraoNettoPictogram,
  'ronnan marins e julio cesar garcia': RonnanMarinsEJulioCesarGarciaPictogram
};
