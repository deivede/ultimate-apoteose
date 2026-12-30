import React from 'react';

/**
 * Moldura padrão flat-design circular (sem rosto, com meia-sombra vertical na metade direita)
 * compartilhada por todos os pictogramas dos intérpretes.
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

/* 1. Jéssica Martin e Ninno (DUO — Beija-Flor de Nilópolis) */
function JessicaMartinENinnoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="jessica_ninno" label="Jéssica Martin e Ninno" bgColor="#bdd6eb">
      {/* === ESQUERDA: Jéssica Martin (pele preta retinta, cabelo cacheado longo preto puxado para trás, brincos brancos em pétala, vestido branco/azul-claro) === */}
      <g>
        {/* Cachos longos atrás dos ombros */}
        <path d="M 11 32 C 10 20.5, 16 15.8, 24 15.8 C 32 15.8, 38 20.5, 37 32 C 39 44, 37.5 58, 34 67 L 14 67 C 10.5 58, 9 44, 11 32 Z" fill="#171412" />
        <circle cx="11.5" cy="48" r="3.4" fill="#171412" />
        <circle cx="12.2" cy="55" r="3.2" fill="#171412" />
        <circle cx="36.5" cy="48" r="3.4" fill="#171412" />
        <circle cx="35.8" cy="55" r="3.2" fill="#171412" />
        {/* Vestido branco com detalhe azul-claro Beija-Flor */}
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#ffffff" />
        <path d="M 15.5 56.2 Q 24 63.5 32.5 56.2" fill="none" stroke="#38bdf8" strokeWidth="1.8" />
        <rect x="20" y="48.5" width="8" height="8" rx="3" fill="#5b3421" />
        {/* Cachos caindo na frente sobre os ombros */}
        <path d="M 11.4 44 C 11 52, 12.2 58, 14.6 63 L 17.6 62 C 16 56.5, 15.4 50, 15.2 44 Z" fill="#171412" />
        <path d="M 36.6 44 C 37 52, 35.8 58, 33.4 63 L 30.4 62 C 32 56.5, 32.6 50, 32.8 44 Z" fill="#171412" />
        {/* Brincos brancos grandes em gota/pétala */}
        <ellipse cx="14.2" cy="39.8" rx="1.6" ry="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.6" />
        <ellipse cx="33.8" cy="39.8" rx="1.6" ry="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.6" />
        {/* Rosto */}
        <path d="M 14.8 34 C 14.8 24, 18.8 19.8, 24 19.8 C 29.2 19.8, 33.2 24, 33.2 34 C 33.2 42.4, 28.8 48.6, 24 48.6 C 19.2 48.6, 14.8 42.4, 14.8 34 Z" fill="#6b3e28" />
        {/* Cabelo liso/puxado no alto da cabeça */}
        <path d="M 14.4 31.2 C 14 21.8, 18.2 17, 24 17 C 29.8 17, 34 21.8, 33.6 31.2 L 32.2 31.2 C 31.6 25.4, 28.5 22, 24 22 C 19.5 22, 16.4 25.4, 15.8 31.2 Z" fill="#171412" />
      </g>

      {/* === DIREITA: Nino do Milênio (pele preta, tranças nagô no topo com laterais raspadas, bigode e cavanhaque, guias brancas + cruz dourada, paletó branco) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#ffffff" />
        <path d="M 50 55.8 L 56 67 L 62 55.8" fill="none" stroke="#cbd5e1" strokeWidth="0.9" />
        {/* Guias brancas + colar com cruz dourada */}
        <path d="M 50.5 56 Q 56 62.5 61.5 56" fill="none" stroke="#f8fafc" strokeWidth="1.4" strokeDasharray="1.4 1" />
        <path d="M 52 56.2 Q 56 61.2 60 56.2" fill="none" stroke="#eab308" strokeWidth="0.9" />
        <line x1="56" y1="59.8" x2="56" y2="63.4" stroke="#eab308" strokeWidth="1" />
        <line x1="54.6" y1="61" x2="57.4" y2="61" stroke="#eab308" strokeWidth="1" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#6b3d28" />
        <ellipse cx="45.6" cy="34.5" rx="1.8" ry="3.2" fill="#73422b" />
        <ellipse cx="66.8" cy="34.5" rx="1.8" ry="3.2" fill="#73422b" />
        <path d="M 46.2 33.8 C 46.2 23.2, 50.2 19.2, 56.2 19.2 C 62.2 19.2, 66.2 23.2, 66.2 33.8 C 66.2 42.5, 61.8 48.8, 56.2 48.8 C 50.6 48.8, 46.2 42.5, 46.2 33.8 Z" fill="#7d4a31" />
        {/* Tranças nagô no topo + laterais raspadas */}
        <path d="M 46.4 30.8 C 46.4 21.5, 50.2 16.8, 56.2 16.8 C 62.2 16.8, 66 21.5, 66 30.8 L 64.6 31 C 64.2 25.5, 62.2 22.2, 56.2 22.2 C 50.2 22.2, 48.2 25.5, 47.8 31 Z" fill="#171412" />
        <line x1="52.4" y1="17.6" x2="52" y2="22.4" stroke="#382e2a" strokeWidth="0.9" strokeLinecap="round" />
        <line x1="56.2" y1="17" x2="56.2" y2="22.2" stroke="#382e2a" strokeWidth="0.9" strokeLinecap="round" />
        <line x1="60" y1="17.6" x2="60.4" y2="22.4" stroke="#382e2a" strokeWidth="0.9" strokeLinecap="round" />
        {/* Bigode e cavanhaque aparados (bochechas limpas) */}
        <path d="M 51.6 42.2 Q 56.2 40.4 60.8 42.2 Q 56.2 41.8 51.6 42.2 Z" fill="#171412" />
        <path d="M 51.8 45.8 C 52.8 48.6, 54.5 49.4, 56.2 49.4 C 57.9 49.4, 59.6 48.6, 60.6 45.8 C 59 46.8, 57.5 47.1, 56.2 47.1 C 54.9 47.1, 53.4 46.8, 51.8 45.8 Z" fill="#171412" />
      </g>
    </AvatarFrame>
  );
}

/* 2. Evandro Malandro (SOLO) */
function EvandroMalandroPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="evandro_malandro" label="Evandro Malandro" bgColor="#c9dec9">
      <TorsoBase shirtColor="#c92a2a" neckColor="#945b3a" shadowColor="#7a482b" />
      {/* Gola aberta Grande Rio vermelha + guias verde e branca */}
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#dc3838" stroke="#991b1b" strokeWidth="0.8" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#dc3838" stroke="#991b1b" strokeWidth="0.8" />
      <path d="M 31.5 55.8 Q 40 65 48.5 55.8" fill="none" stroke="#16a34a" strokeWidth="2.1" strokeDasharray="2 1.8" strokeLinecap="round" />
      <path d="M 31.5 55.8 Q 40 65 48.5 55.8" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeDasharray="1.8 2" strokeDashoffset="2" strokeLinecap="round" />
      {/* Orelhas + argolas prateadas */}
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#9c6241" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#9c6241" />
      <circle cx="23.4" cy="40.8" r="2" fill="none" stroke="#e2e8f0" strokeWidth="1" />
      <circle cx="56.6" cy="40.8" r="2" fill="none" stroke="#e2e8f0" strokeWidth="1" />
      {/* Rosto pele parda */}
      <path d="M 25 35 C 25 22, 31 16.5, 40 16.5 C 49 16.5, 55 22, 55 35 C 55 45.8, 48.5 53.2, 40 53.2 C 31.5 53.2, 25 45.8, 25 35 Z" fill="#a66b49" />
      {/* Topete crespo alto (high-top fade) com laterais baixas */}
      <path d="M 24.8 32 C 24 22.5, 25.5 14, 28.5 11.5 C 32 9.5, 48 9.5, 51.5 11.5 C 54.5 14, 56 22.5, 55.2 32 L 53.6 32.2 C 53.2 26, 51.8 21.8, 49.2 20.6 C 44.5 19.6, 35.5 19.6, 30.8 20.6 C 28.2 21.8, 26.8 26, 26.4 32.2 Z" fill="#1a1513" />
      <circle cx="32" cy="11.5" r="2.6" fill="#1a1513" />
      <circle cx="37.5" cy="10.4" r="2.8" fill="#1a1513" />
      <circle cx="42.5" cy="10.4" r="2.8" fill="#1a1513" />
      <circle cx="48" cy="11.5" r="2.6" fill="#1a1513" />
      {/* Bigode e cavanhaque aparados */}
      <path d="M 32.2 44.2 C 33.8 41.2, 37.2 40.4, 40 41.2 C 42.8 40.4, 46.2 41.2, 47.8 44.2 C 45.2 44.6, 42.6 44.2, 40 43.4 C 37.4 44.2, 34.8 44.6, 32.2 44.2 Z" fill="#1a1513" />
      <path d="M 32.5 47 C 34 51.2, 36.8 53.4, 40 53.4 C 43.2 53.4, 46 51.2, 47.5 47 C 45.2 48.2, 42.6 48.8, 40 48.8 C 37.4 48.8, 34.8 48.2, 32.5 47 Z" fill="#1a1513" />
    </AvatarFrame>
  );
}

/* 3. Pitty de Menezes (SOLO) */
function PittyDeMenezesPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="pitty_de_menezes" label="Pitty de Menezes" bgColor="#f0e0b2">
      <TorsoBase shirtColor="#16a34a" neckColor="#965d3c" shadowColor="#7d4a2d" />
      {/* Camisa Imperatriz verde e branca */}
      <polygon points="32,54.8 48,54.8 40,66" fill="#ffffff" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="23.8" cy="37.5" rx="3" ry="4.6" fill="#9e6442" />
      <ellipse cx="56.2" cy="37.5" rx="3" ry="4.6" fill="#9e6442" />
      {/* Rosto mais arredondado, pele parda */}
      <path d="M 24.5 35.5 C 24.5 23, 30.8 17.5, 40 17.5 C 49.2 17.5, 55.5 23, 55.5 35.5 C 55.5 46, 49 53.4, 40 53.4 C 31 53.4, 24.5 46, 24.5 35.5 Z" fill="#a86e4c" />
      {/* Laterais raspadas abaixo do boné */}
      <path d="M 24.6 29.5 L 26.8 28.5 L 26.2 35.8 L 24.6 35.2 Z" fill="#181412" />
      <path d="M 55.4 29.5 L 53.2 28.5 L 53.8 35.8 L 55.4 35.2 Z" fill="#181412" />
      {/* Barba cheia aparada e bigode */}
      <path d="M 25 39.2 C 25.8 48, 32.2 53.8, 40 53.8 C 47.8 53.8, 54.2 48, 55 39.2 C 53 42.6, 51 45.2, 48 46.8 C 45.4 48.2, 42.6 48.8, 40 48.8 C 37.4 48.8, 34.6 48.2, 32 46.8 C 29 45.2, 27 42.6, 25 39.2 Z" fill="#181412" />
      <path d="M 32.4 44.6 C 34 41.8, 37.2 41, 40 41.8 C 42.8 41, 46 41.8, 47.6 44.6 C 45 45, 42.4 44.6, 40 43.8 C 37.6 44.6, 35 45, 32.4 44.6 Z" fill="#181412" />
      <path d="M 35.6 45.8 C 37.6 45.2, 42.4 45.2, 44.4 45.8 C 43.6 47.2, 42 47.8, 40 47.8 C 38 47.8, 36.4 47.2, 35.6 45.8 Z" fill="#9a603f" />
      {/* Boné verde Imperatriz Leopoldinense */}
      <path d="M 22 28.5 C 21.5 16.8, 29.2 10.8, 40 10.8 C 50.8 10.8, 58.5 16.8, 58 28.5 Z" fill="#15803d" />
      <circle cx="40" cy="11.2" r="1.6" fill="#facc15" />
      <circle cx="40" cy="18.2" r="2.2" fill="#facc15" opacity="0.88" />
      <path d="M 21.2 28.8 C 26 22.4, 33 19.8, 40 19.8 C 47 19.8, 54 22.4, 58.8 28.8 C 54.5 26.2, 47.5 24.8, 40 24.8 C 32.5 24.8, 25.5 26.2, 21.2 28.8 Z" fill="#14532d" />
    </AvatarFrame>
  );
}

/* 4. Wander Pires (SOLO) */
function WanderPiresPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="wander_pires" label="Wander Pires" bgColor="#ebd1c8">
      <TorsoBase shirtColor="#dc2626" neckColor="#945b3a" shadowColor="#78462a" />
      {/* Blazer vermelho c/ lapela dourada sobre camisa branca + corrente dourada */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#ffffff" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#b91c1c" stroke="#eab308" strokeWidth="1" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#b91c1c" stroke="#eab308" strokeWidth="1" />
      <path d="M 33.2 55.2 Q 40 62.5 46.8 55.2" fill="none" stroke="#eab308" strokeWidth="1.8" strokeLinecap="round" />
      {/* Orelhas + brinco discreto */}
      <ellipse cx="23.6" cy="38.2" rx="3" ry="4.5" fill="#9c6241" />
      <ellipse cx="56.4" cy="38.2" rx="3" ry="4.5" fill="#9c6241" />
      <circle cx="23.4" cy="41.8" r="1.2" fill="#facc15" />
      {/* Rosto mais largo/arredondado */}
      <path d="M 24.5 36.2 C 24.5 23.5, 30.8 18.2, 40 18.2 C 49.2 18.2, 55.5 23.5, 55.5 36.2 C 55.5 46.8, 49 53.8, 40 53.8 C 31 53.8, 24.5 46.8, 24.5 36.2 Z" fill="#a46a49" />
      {/* Icônico topete/black power alto volumoso cacheado com leve grisalho nas têmporas */}
      <path d="M 24.6 33.5 C 24 23, 25 13, 29.5 10 C 34 7.8, 46 7.8, 50.5 10 C 55 13, 56 23, 55.4 33.5 L 53.8 33.5 C 53.4 27, 51.6 22.8, 48.2 21.8 C 44 20.8, 36 20.8, 31.8 21.8 C 28.4 22.8, 26.6 27, 26.2 33.5 Z" fill="#1c1715" />
      <circle cx="31.5" cy="10.2" r="3.2" fill="#1c1715" />
      <circle cx="37" cy="9" r="3.4" fill="#1c1715" />
      <circle cx="43" cy="9" r="3.4" fill="#1c1715" />
      <circle cx="48.5" cy="10.2" r="3.2" fill="#1c1715" />
      {/* Toques grisalhos discretos nas têmporas */}
      <path d="M 25 28 L 26.8 28 L 26.4 33.2 L 24.8 32.8 Z" fill="#9ca3af" opacity="0.7" />
      <path d="M 55 28 L 53.2 28 L 53.6 33.2 L 55.2 32.8 Z" fill="#9ca3af" opacity="0.7" />
    </AvatarFrame>
  );
}

/* 5. Marquinho Art Samba (SOLO) */
function MarquinhoArtSambaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="marquinho_art_samba" label="Marquinho Art Samba" bgColor="#cbe2d0">
      <TorsoBase shirtColor="#db2777" neckColor="#613723" shadowColor="#4b2919" />
      {/* Camisa rosa Mangueira com gola interna verde */}
      <path d="M 31 54.5 L 36.8 64 L 27.8 61 Z" fill="#ec4899" stroke="#16a34a" strokeWidth="1" />
      <path d="M 49 54.5 L 43.2 64 L 52.2 61 Z" fill="#ec4899" stroke="#16a34a" strokeWidth="1" />
      <line x1="40" y1="63.5" x2="40" y2="80" stroke="#9d174d" strokeWidth="1" />
      <ellipse cx="23.6" cy="37.5" rx="3" ry="4.6" fill="#673c27" />
      <ellipse cx="56.4" cy="37.5" rx="3" ry="4.6" fill="#673c27" />
      {/* Rosto largo/arredondado sem barba */}
      <path d="M 24.5 35.5 C 24.5 22.8, 30.8 17.5, 40 17.5 C 49.2 17.5, 55.5 22.8, 55.5 35.5 C 55.5 46.2, 49 53.4, 40 53.4 C 31 53.4, 24.5 46.2, 24.5 35.5 Z" fill="#6f412b" />
      {/* Afro crespo médio no topo com laterais baixas (fade) */}
      <path d="M 24.6 32.8 C 23.8 23.5, 25 14.2, 29.2 11.2 C 33.8 8.8, 46.2 8.8, 50.8 11.2 C 55 14.2, 56.2 23.5, 55.4 32.8 L 53.8 33 C 53.4 26.8, 51.4 22.2, 47.8 21.2 C 43.8 20.2, 36.2 20.2, 32.2 21.2 C 28.6 22.2, 26.6 26.8, 26.2 33 Z" fill="#181412" />
      <circle cx="31.5" cy="11.5" r="2.8" fill="#181412" />
      <circle cx="37" cy="10.2" r="3" fill="#181412" />
      <circle cx="43" cy="10.2" r="3" fill="#181412" />
      <circle cx="48.5" cy="11.5" r="2.8" fill="#181412" />
      {/* Óculos retangulares pretos de armação espessa */}
      <line x1="24" y1="33.8" x2="26.8" y2="34" stroke="#18181b" strokeWidth="1.9" />
      <line x1="56" y1="33.8" x2="53.2" y2="34" stroke="#18181b" strokeWidth="1.9" />
      <rect x="26.8" y="31.5" width="11.2" height="7" rx="1.6" fill="#ffffff" fillOpacity="0.24" stroke="#18181b" strokeWidth="2" />
      <rect x="42" y="31.5" width="11.2" height="7" rx="1.6" fill="#ffffff" fillOpacity="0.24" stroke="#18181b" strokeWidth="2" />
      <line x1="38" y1="34" x2="42" y2="34" stroke="#18181b" strokeWidth="2" />
    </AvatarFrame>
  );
}

/* 6. Dowglas Diniz (SOLO) */
function DowglasDinizPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="dowglas_diniz" label="Dowglas Diniz" bgColor="#e8cbe0">
      <TorsoBase shirtColor="#16a34a" neckColor="#5e3622" shadowColor="#472818" />
      {/* Blazer verde Mangueira sobre camisa branca */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#ffffff" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#15803d" stroke="#166534" strokeWidth="0.8" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#15803d" stroke="#166534" strokeWidth="0.8" />
      <ellipse cx="23.8" cy="38.2" rx="3" ry="4.5" fill="#643a25" />
      <ellipse cx="56.2" cy="38.2" rx="3" ry="4.5" fill="#643a25" />
      <path d="M 25 36.2 C 25 23.5, 31 18.2, 40 18.2 C 49 18.2, 55 23.5, 55 36.2 C 55 46.8, 48.5 53.8, 40 53.8 C 31.5 53.8, 25 46.8, 25 36.2 Z" fill="#6c3f29" />
      {/* Laterais raspadas abaixo do chapéu Panamá */}
      <path d="M 24.8 29.8 L 26.8 28.8 L 26.4 35.8 L 24.8 35.2 Z" fill="#181412" />
      <path d="M 55.2 29.8 L 53.2 28.8 L 53.6 35.8 L 55.2 35.2 Z" fill="#181412" />
      {/* Barba cheia curta bem desenhada e bigode */}
      <path d="M 25.4 39.8 C 26.2 48.5, 32.4 54.2, 40 54.2 C 47.6 54.2, 53.8 48.5, 54.6 39.8 C 52.8 43.2, 50.8 45.6, 48 47 C 45.4 48.4, 42.6 49, 40 49 C 37.4 49, 34.6 48.4, 32 47 C 29.2 45.6, 27.2 43.2, 25.4 39.8 Z" fill="#181412" />
      <path d="M 32.4 45.2 C 34 42.4, 37.2 41.6, 40 42.4 C 42.8 41.6, 46 42.4, 47.6 45.2 C 45 45.6, 42.4 45.2, 40 44.4 C 37.6 45.2, 35 45.6, 32.4 45.2 Z" fill="#181412" />
      <path d="M 35.6 46.4 C 37.6 45.8, 42.4 45.8, 44.4 46.4 C 43.6 47.8, 42 48.4, 40 48.4 C 38 48.4, 36.4 47.8, 35.6 46.4 Z" fill="#633824" />
      {/* Chapéu Panamá bege/creme com faixa escura */}
      <g>
        <path d="M 24.5 25 C 25.5 14.5, 29.8 10.5, 36.5 10.8 L 40 12.2 L 43.5 10.8 C 50.2 10.5, 54.5 14.5, 55.5 25 Z" fill="#f1e2c0" stroke="#d4bd8a" strokeWidth="0.7" />
        <path d="M 24.4 22.8 Q 40 21.4 55.6 22.8 L 56 26 Q 40 24.6 24 26 Z" fill="#1f2429" />
        <path
          d="M 14 26.8 C 21 24.5, 30.5 23.8, 40 23.8 C 49.5 23.8, 59 24.5, 66 26.8 C 60 28.8, 50.5 27.6, 40 27.6 C 29.5 27.6, 20 28.8, 14 26.8 Z"
          fill="#e7d4a8"
          stroke="#c7ae77"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </g>
    </AvatarFrame>
  );
}

/* 7. Igor Sorriso (SOLO) */
function IgorSorrisoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="igor_sorriso" label="Igor Sorriso" bgColor="#d9d0eb">
      <TorsoBase shirtColor="#ffffff" neckColor="#5d3522" shadowColor="#472718" />
      {/* Faixa vermelha nos ombros da camisa */}
      <path d="M 10 80 L 13 64 C 14.5 58, 22 55.8, 29 55 L 33 63 L 22 80 Z" fill="#dc2626" />
      <path d="M 70 80 L 67 64 C 65.5 58, 58 55.8, 51 55 L 47 63 L 58 80 Z" fill="#dc2626" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#633a25" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#633a25" />
      {/* Cabeça raspada/careca, pele negra, sem barba */}
      <path d="M 24.8 34.5 C 24.8 20.5, 30.8 14.5, 40 14.5 C 49.2 14.5, 55.2 20.5, 55.2 34.5 C 55.2 45.8, 48.8 53.2, 40 53.2 C 31.2 53.2, 24.8 45.8, 24.8 34.5 Z" fill="#6a3e28" />
      <ellipse cx="35.5" cy="18.5" rx="5.2" ry="2" transform="rotate(-10 35.5 18.5)" fill="#8a563c" opacity="0.65" />
      {/* Bandana/faixa roxa amarrada na testa */}
      <path d="M 24.8 25.5 Q 40 22.8 55.2 25.5 L 54.8 30.2 Q 40 27.6 25.2 30.2 Z" fill="#7e22ce" stroke="#581c87" strokeWidth="0.7" />
      <path d="M 34 26.8 Q 40 25.6 46 26.8" fill="none" stroke="#a855f7" strokeWidth="0.9" opacity="0.7" strokeLinecap="round" />
    </AvatarFrame>
  );
}

/* 8. Tinga (SOLO) */
function TingaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="tinga" label="Tinga" bgColor="#c8dcf0">
      <TorsoBase shirtColor="#1d4ed8" neckColor="#76452e" shadowColor="#5e3522" />
      {/* Blazer azul Vila Isabel com lapelas brancas acetinadas */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#ffffff" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#7e4a32" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#7e4a32" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53.2, 40 53.2 C 31.5 53.2, 25 45.5, 25 34.5 Z" fill="#865035" />
      {/* Cabelo bem curto raspado com leves entradas nas têmporas */}
      <path d="M 25 31.2 C 24.6 20.5, 30.2 14.6, 40 14.6 C 49.8 14.6, 55.4 20.5, 55 31.2 L 53.8 31.5 C 53.4 26, 51.6 22.4, 48.2 21.4 C 44.5 20.6, 42.5 22.8, 40 22.8 C 37.5 22.8, 35.5 20.6, 31.8 21.4 C 28.4 22.4, 26.6 26, 26.2 31.5 Z" fill="#181412" />
    </AvatarFrame>
  );
}

/* 9. Ito Melodia (SOLO) */
function ItoMelodiaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="ito_melodia" label="Ito Melodia" bgColor="#f2e2b8">
      <TorsoBase shirtColor="#1e3a8a" neckColor="#75452d" shadowColor="#5c3521" />
      {/* Blazer azul-escuro ornamentado com lapelas douradas + corrente dourada */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#ffffff" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#eab308" stroke="#ca8a04" strokeWidth="0.7" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#eab308" stroke="#ca8a04" strokeWidth="0.7" />
      <path d="M 33.2 55.2 Q 40 62 46.8 55.2" fill="none" stroke="#facc15" strokeWidth="1.4" />
      <ellipse cx="24" cy="36.8" rx="3" ry="4.6" fill="#7c4a31" />
      <ellipse cx="56" cy="36.8" rx="3" ry="4.6" fill="#7c4a31" />
      {/* Cabeça oval alongada completamente careca/raspada */}
      <path d="M 25.4 34.5 C 25.4 20.2, 31.2 14.2, 40 14.2 C 48.8 14.2, 54.6 20.2, 54.6 34.5 C 54.6 46, 48.4 53.4, 40 53.4 C 31.6 53.4, 25.4 46, 25.4 34.5 Z" fill="#844f34" />
      <ellipse cx="35.5" cy="19.8" rx="5.2" ry="2.2" transform="rotate(-14 35.5 19.8)" fill="#a36b4f" opacity="0.6" />
    </AvatarFrame>
  );
}

/* 10. Zé Paulo Sierra (SOLO) */
function ZePauloSierraPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="ze_paulo_sierra" label="Zé Paulo Sierra" bgColor="#cddce8">
      <TorsoBase shirtColor="#16a34a" neckColor="#dfa683" shadowColor="#c68c69" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#15803d" strokeWidth="2" strokeLinecap="round" />
      {/* Guias em camadas coloridas */}
      <path d="M 31.5 55.5 Q 40 64.5 48.5 55.5" fill="none" stroke="#ffffff" strokeWidth="1.7" strokeDasharray="1.6 1.2" />
      <path d="M 30 57 Q 40 68.5 50 57" fill="none" stroke="#facc15" strokeWidth="1.6" strokeDasharray="1.6 1.2" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#e5ae8c" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#e5ae8c" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#efb999" />
      {/* Cabelo bem curto loiro-grisalho/branco com entradas */}
      <path d="M 25 31.5 C 24.6 20.5, 30.2 14.6, 40 14.6 C 49.8 14.6, 55.4 20.5, 55 31.5 L 53.8 31.8 C 53.4 26.2, 51.4 22.8, 48 21.8 C 44.5 21, 42.5 23.2, 40 23.2 C 37.5 23.2, 35.5 21, 32 21.8 C 28.6 22.8, 26.6 26.2, 26.2 31.8 Z" fill="#cbd5e1" />
      {/* Bigode sal-e-pimenta + leve sombra no queixo */}
      <path d="M 32.4 44.2 C 34 41.4, 37.2 40.6, 40 41.4 C 42.8 40.6, 46 41.4, 47.6 44.2 C 45 44.6, 42.4 44.2, 40 43.4 C 37.6 44.2, 35 44.6, 32.4 44.2 Z" fill="#94a3b8" />
      <path d="M 33.5 48.5 C 36 51.8, 44 51.8, 46.5 48.5 C 44.2 52.6, 35.8 52.6, 33.5 48.5 Z" fill="#94a3b8" opacity="0.55" />
      {/* Óculos finos escuros com lente levemente fumê */}
      <line x1="24.2" y1="33.4" x2="27" y2="33.6" stroke="#1e293b" strokeWidth="1.5" />
      <line x1="55.8" y1="33.4" x2="53" y2="33.6" stroke="#1e293b" strokeWidth="1.5" />
      <rect x="27" y="31.2" width="11" height="6.8" rx="2" fill="#334155" fillOpacity="0.22" stroke="#1e293b" strokeWidth="1.5" />
      <rect x="42" y="31.2" width="11" height="6.8" rx="2" fill="#334155" fillOpacity="0.22" stroke="#1e293b" strokeWidth="1.5" />
      <line x1="38" y1="33.6" x2="42" y2="33.6" stroke="#1e293b" strokeWidth="1.5" />
    </AvatarFrame>
  );
}

/* 11. Bruno Ribas (SOLO) */
function BrunoRibasPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="bruno_ribas" label="Bruno Ribas" bgColor="#d7e3cc">
      <TorsoBase shirtColor="#b91c1c" neckColor="#9e6442" shadowColor="#824f31" />
      {/* Camisa de desfile vermelha e dourada */}
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#dc2626" stroke="#facc15" strokeWidth="0.9" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#dc2626" stroke="#facc15" strokeWidth="0.9" />
      <line x1="40" y1="63.5" x2="40" y2="80" stroke="#991b1b" strokeWidth="1" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#a66c49" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#a66c49" />
      <path d="M 24.8 34.5 C 24.8 21, 31 15.5, 40 15.5 C 49 15.5, 55.2 21, 55.2 34.5 C 55.2 45.8, 48.8 53.2, 40 53.2 C 31.2 53.2, 24.8 45.8, 24.8 34.5 Z" fill="#b07552" />
      {/* Cabelo curto texturizado no topo com laterais em fade limpo */}
      <path d="M 24.8 32 C 24.4 20.5, 29.2 13.5, 40 13.5 C 50.8 13.5, 55.6 20.5, 55.2 32 L 53.6 32.2 C 53.2 25.8, 51.2 21, 47.6 19.6 C 43.8 18.4, 36.2 18.4, 32.4 19.6 C 28.8 21, 26.8 25.8, 26.4 32.2 Z" fill="#1f1916" />
      {/* Barba cheia bem feita contornando o rosto */}
      <path d="M 25 38.8 C 25.8 48.2, 32.2 53.8, 40 53.8 C 47.8 53.8, 54.2 48.2, 55 38.8 C 53 42.4, 51 45, 48 46.5 C 45.4 47.8, 42.6 48.4, 40 48.4 C 37.4 48.4, 34.6 47.8, 32 46.5 C 29 45, 27 42.4, 25 38.8 Z" fill="#1f1916" />
      <path d="M 32.4 44.2 C 34 41.4, 37.2 40.6, 40 41.4 C 42.8 40.6, 46 41.4, 47.6 44.2 C 45 44.6, 42.4 44.2, 40 43.4 C 37.6 44.2, 35 44.6, 32.4 44.2 Z" fill="#1f1916" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#a26846" />
    </AvatarFrame>
  );
}

/* 12. Pixulé (SOLO) */
function PixulePictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="pixule" label="Pixulé" bgColor="#c8d9eb">
      <TorsoBase shirtColor="#eab308" neckColor="#613723" shadowColor="#4b2919" />
      {/* Colete amarelo-ouro Tuiuti sobre camisa branca e gravata azul-marinho */}
      <polygon points="32,54.8 48,54.8 40,73" fill="#ffffff" />
      <polygon points="38.2,58 41.8,58 42.6,76 37.4,76" fill="#1e3a8a" />
      <path d="M 31 54.5 L 38 72 L 26.5 64 Z" fill="#ca8a04" />
      <path d="M 49 54.5 L 42 72 L 53.5 64 Z" fill="#ca8a04" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#673c27" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#673c27" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53.2, 40 53.2 C 31.5 53.2, 25 45.5, 25 34.5 Z" fill="#6d402a" />
      {/* Cabelo bem curto raspado com testa alta / entradas */}
      <path d="M 25 31.2 C 24.6 20.5, 30.2 14.6, 40 14.6 C 49.8 14.6, 55.4 20.5, 55 31.2 L 53.8 31.5 C 53.4 26.2, 51.4 22.8, 48 22 C 44.5 21.2, 42.5 23.4, 40 23.4 C 37.5 23.4, 35.5 21.2, 32 22 C 28.6 22.8, 26.6 26.2, 26.2 31.5 Z" fill="#181412" />
      {/* Bigode e cavanhaque no queixo preto com leve grisalho */}
      <path d="M 32.2 44.2 C 33.8 41.2, 37.2 40.4, 40 41.2 C 42.8 40.4, 46.2 41.2, 47.8 44.2 C 45.2 44.6, 42.6 44.2, 40 43.4 C 37.4 44.2, 34.8 44.6, 32.2 44.2 Z" fill="#181412" />
      <path d="M 32.4 46.8 C 34 51.2, 36.8 53.4, 40 53.4 C 43.2 53.4, 46 51.2, 47.6 46.8 C 45.2 48, 42.6 48.6, 40 48.6 C 37.4 48.6, 34.8 48, 32.4 46.8 Z" fill="#181412" />
      <path d="M 37.5 50.5 Q 40 51.8 42.5 50.5" fill="none" stroke="#9ca3af" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
    </AvatarFrame>
  );
}

/* 13. Wantuir (SOLO) */
function WantuirPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="wantuir" label="Wantuir" bgColor="#e6d3c8">
      <TorsoBase shirtColor="#2563eb" neckColor="#613723" shadowColor="#4b2919" />
      {/* Blazer azul royal com lapelas brancas brilhantes sobre camisa branca */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#ffffff" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#1d4ed8" stroke="#e2e8f0" strokeWidth="1.2" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#1d4ed8" stroke="#e2e8f0" strokeWidth="1.2" />
      {/* Orelhas + pequeno brinco prateado na orelha esquerda */}
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#673c27" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#673c27" />
      <circle cx="23.5" cy="40.2" r="1.2" fill="#f1f5f9" />
      <path d="M 24.8 34.5 C 24.8 21, 31 15.5, 40 15.5 C 49 15.5, 55.2 21, 55.2 34.5 C 55.2 45.8, 48.8 53.2, 40 53.2 C 31.2 53.2, 24.8 45.8, 24.8 34.5 Z" fill="#6f412b" />
      {/* Cabelo curto preto com leve grisalho, laterais raspadas e entradas altas */}
      <path d="M 25 31.2 C 24.6 20.5, 30.2 14.6, 40 14.6 C 49.8 14.6, 55.4 20.5, 55 31.2 L 53.8 31.5 C 53.4 26, 51.4 22.8, 48 22 C 44.5 21.2, 42.5 23.4, 40 23.4 C 37.5 23.4, 35.5 21.2, 32 22 C 28.6 22.8, 26.6 26, 26.2 31.5 Z" fill="#1b1614" />
      <path d="M 33 17.5 C 36.5 16, 43.5 16, 47 17.5" fill="none" stroke="#9ca3af" strokeWidth="1.2" opacity="0.55" strokeLinecap="round" />
    </AvatarFrame>
  );
}

/* 14. Nego (SOLO) */
function NegoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="nego" label="Nego" bgColor="#d4e2d0">
      <TorsoBase shirtColor="#991b1b" neckColor="#673c27" shadowColor="#512d1d" />
      {/* Blazer bordô sobre camisa branca com toque verde */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#ffffff" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#7f1d1d" stroke="#16a34a" strokeWidth="0.9" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#7f1d1d" stroke="#16a34a" strokeWidth="0.9" />
      <ellipse cx="23.6" cy="36.8" rx="3" ry="4.6" fill="#6f412b" />
      <ellipse cx="56.4" cy="36.8" rx="3" ry="4.6" fill="#6f412b" />
      {/* Rosto largo arredondado, pele negra, sem barba */}
      <path d="M 24.4 34.8 C 24.4 21, 30.8 15.5, 40 15.5 C 49.2 15.5, 55.6 21, 55.6 34.8 C 55.6 46, 49 53.4, 40 53.4 C 31 53.4, 24.4 46, 24.4 34.8 Z" fill="#76452e" />
      {/* Cabelo bem curto raspado com leve sal-e-pimenta e entradas suaves */}
      <path d="M 24.8 31.2 C 24.4 20.5, 30 14.6, 40 14.6 C 50 14.6, 55.6 20.5, 55.2 31.2 L 53.8 31.5 C 53.4 26, 51.4 22.5, 48 21.6 C 44.5 20.8, 42.5 22.8, 40 22.8 C 37.5 22.8, 35.5 20.8, 32 21.6 C 28.6 22.5, 26.6 26, 26.2 31.5 Z" fill="#1c1816" />
      <path d="M 25 27.5 L 26.6 27.5 L 26.2 31.5 L 24.8 31.2 Z" fill="#9ca3af" opacity="0.65" />
      <path d="M 55 27.5 L 53.4 27.5 L 53.8 31.5 L 55.2 31.2 Z" fill="#9ca3af" opacity="0.65" />
    </AvatarFrame>
  );
}

/* 15. Jamelão (SOLO - Especial) */
function JamelaoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="jamelao" label="Jamelão" bgColor="#d8c8eb">
      <TorsoBase shirtColor="#db2777" neckColor="#57311e" shadowColor="#412314" />
      {/* Paletó rosa da Mangueira sobre camisa verde */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#15803d" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#ec4899" stroke="#be185d" strokeWidth="0.8" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#ec4899" stroke="#be185d" strokeWidth="0.8" />
      <ellipse cx="23.8" cy="38.2" rx="3" ry="4.5" fill="#5c3420" />
      <ellipse cx="56.2" cy="38.2" rx="3" ry="4.5" fill="#5c3420" />
      <path d="M 25 36.2 C 25 23.5, 31 18.2, 40 18.2 C 49 18.2, 55 23.5, 55 36.2 C 55 46.8, 48.5 53.8, 40 53.8 C 31.5 53.8, 25 46.8, 25 36.2 Z" fill="#633924" />
      {/* Cabelo branco bem curto nas têmporas abaixo do chapéu */}
      <path d="M 24.8 29.8 L 26.8 28.8 L 26.4 35.8 L 24.8 35.2 Z" fill="#e2e8f0" />
      <path d="M 55.2 29.8 L 53.2 28.8 L 53.6 35.8 L 55.2 35.2 Z" fill="#e2e8f0" />
      {/* Bigode e cavanhaque curtos brancos */}
      <path d="M 32.4 45.2 C 34 42.4, 37.2 41.6, 40 42.4 C 42.8 41.6, 46 42.4, 47.6 45.2 C 45 45.6, 42.4 45.2, 40 44.4 C 37.6 45.2, 35 45.6, 32.4 45.2 Z" fill="#f1f5f9" />
      <path d="M 34 48 C 35.5 51.8, 37.6 53.6, 40 53.6 C 42.4 53.6, 44.5 51.8, 46 48 C 43.8 49, 41.8 49.4, 40 49.4 C 38.2 49.4, 36.2 49, 34 48 Z" fill="#f1f5f9" />
      {/* Óculos metálicos dourados finos */}
      <line x1="24.2" y1="34.8" x2="27.2" y2="35" stroke="#ca8a04" strokeWidth="1.2" />
      <line x1="55.8" y1="34.8" x2="52.8" y2="35" stroke="#ca8a04" strokeWidth="1.2" />
      <rect x="27.2" y="32.6" width="10.8" height="6.4" rx="2.2" fill="#ffffff" fillOpacity="0.28" stroke="#ca8a04" strokeWidth="1.2" />
      <rect x="42" y="32.6" width="10.8" height="6.4" rx="2.2" fill="#ffffff" fillOpacity="0.28" stroke="#ca8a04" strokeWidth="1.2" />
      <line x1="38" y1="34.8" x2="42" y2="34.8" stroke="#ca8a04" strokeWidth="1.2" />
      {/* Chapéu fedora clássico com faixa verde e rosa da Mangueira */}
      <g>
        <path d="M 24.5 25 C 25.5 14.5, 29.8 10.5, 36.5 10.8 L 40 12.2 L 43.5 10.8 C 50.2 10.5, 54.5 14.5, 55.5 25 Z" fill="#e5dcc5" stroke="#c7b999" strokeWidth="0.7" />
        <path d="M 24.4 22.6 Q 40 21.2 55.6 22.6 L 55.8 24.3 Q 40 22.9 24.2 24.3 Z" fill="#16a34a" />
        <path d="M 24.2 24.3 Q 40 22.9 55.8 24.3 L 56 26 Q 40 24.6 24 26 Z" fill="#ec4899" />
        <path
          d="M 14 26.8 C 21 24.5, 30.5 23.8, 40 23.8 C 49.5 23.8, 59 24.5, 66 26.8 C 60 28.8, 50.5 27.6, 40 27.6 C 29.5 27.6, 20 28.8, 14 26.8 Z"
          fill="#d8ccb0"
          stroke="#b8a886"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </g>
    </AvatarFrame>
  );
}

/* 16. Neguinho da Beija-Flor (SOLO - Especial) */
function NeguinhoDaBeijaFlorPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="neguinho_beija_flor" label="Neguinho da Beija-Flor" bgColor="#c4ddf0">
      <TorsoBase shirtColor="#0284c7" neckColor="#5a321f" shadowColor="#452516" />
      {/* Blazer azul Beija-Flor sobre camisa branca + guias brancas em camadas */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#ffffff" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#0369a1" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#0369a1" />
      <path d="M 31 55.6 Q 40 65 49 55.6" fill="none" stroke="#ffffff" strokeWidth="1.9" strokeDasharray="1.8 1.2" />
      <path d="M 29.5 57.5 Q 40 69.5 50.5 57.5" fill="none" stroke="#f8fafc" strokeWidth="1.7" strokeDasharray="1.8 1.2" />
      <circle cx="40" cy="64.5" r="1.4" fill="#eab308" />
      <ellipse cx="23.6" cy="38.2" rx="3" ry="4.5" fill="#603723" />
      <ellipse cx="56.4" cy="38.2" rx="3" ry="4.5" fill="#603723" />
      <path d="M 24.8 36 C 24.8 23.2, 31 18, 40 18 C 49 18, 55.2 23.2, 55.2 36 C 55.2 46.5, 48.8 53.6, 40 53.6 C 31.2 53.6, 24.8 46.5, 24.8 36 Z" fill="#663b26" />
      {/* Icônico black power arredondado preto bem moldado */}
      <path d="M 22.8 34.5 C 20.5 23.5, 25 10.2, 40 10.2 C 55 10.2, 59.5 23.5, 57.2 34.5 L 54.6 34.2 C 54.2 26.8, 51.8 21.8, 47.6 20.6 C 43.8 19.6, 36.2 19.6, 32.4 20.6 C 28.2 21.8, 25.8 26.8, 25.4 34.2 Z" fill="#171311" />
      <circle cx="26.5" cy="18" r="4" fill="#171311" />
      <circle cx="32.5" cy="12.8" r="4.5" fill="#171311" />
      <circle cx="40" cy="11.4" r="4.6" fill="#171311" />
      <circle cx="47.5" cy="12.8" r="4.5" fill="#171311" />
      <circle cx="53.5" cy="18" r="4" fill="#171311" />
    </AvatarFrame>
  );
}

/* 17. Dominguinhos do Estácio (SOLO - Especial) */
function DominguinhosDoEstacioPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="dominguinhos_estacio" label="Dominguinhos do Estácio" bgColor="#f0d4c4">
      <TorsoBase shirtColor="#dc2626" neckColor="#9c6241" shadowColor="#804c30" />
      {/* Blazer vermelho Estácio de Sá com debrum branco nas lapelas */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#ffffff" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#b91c1c" stroke="#ffffff" strokeWidth="1.2" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#b91c1c" stroke="#ffffff" strokeWidth="1.2" />
      <ellipse cx="23.6" cy="36.8" rx="3" ry="4.6" fill="#a26846" />
      <ellipse cx="56.4" cy="36.8" rx="3" ry="4.6" fill="#a26846" />
      {/* Rosto cheio arredondado, pele parda quente, sem barba */}
      <path d="M 24.4 34.8 C 24.4 21, 30.8 15.5, 40 15.5 C 49.2 15.5, 55.6 21, 55.6 34.8 C 55.6 46, 49 53.4, 40 53.4 C 31 53.4, 24.4 46, 24.4 34.8 Z" fill="#aa6f4d" />
      {/* Cabelo curto grisalho-prateado penteado para trás com entradas suaves */}
      <path d="M 24.6 32.5 C 24 21, 28.8 14, 40 14 C 51.2 14, 56 21, 55.4 32.5 L 53.8 32.8 C 53.4 26.2, 51.4 21.8, 47.6 20.8 C 44 20, 42.2 21.8, 40 21.8 C 37.8 21.8, 36 20, 32.4 20.8 C 28.6 21.8, 26.6 26.2, 26.2 32.8 Z" fill="#9ca3af" />
      <path d="M 29.5 17.5 C 34 15.2, 46 15.2, 50.5 17.5" fill="none" stroke="#d1d5db" strokeWidth="1.6" strokeLinecap="round" />
    </AvatarFrame>
  );
}

/* 18. Quinho (SOLO - Especial) */
function QuinhoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="quinho" label="Quinho" bgColor="#eed0d4">
      <TorsoBase shirtColor="#b91c1c" neckColor="#5d3522" shadowColor="#472718" />
      {/* Paletó vermelho Salgueiro com lapelas brancas */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#ffffff" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
      <ellipse cx="23.8" cy="38.2" rx="3" ry="4.5" fill="#633a25" />
      <ellipse cx="56.2" cy="38.2" rx="3" ry="4.5" fill="#633a25" />
      {/* Cabeça raspada sob o chapéu, sem barba */}
      <path d="M 25 36.2 C 25 23.5, 31 18.2, 40 18.2 C 49 18.2, 55 23.5, 55 36.2 C 55 46.8, 48.5 53.8, 40 53.8 C 31.5 53.8, 25 46.8, 25 36.2 Z" fill="#6a3e28" />
      {/* Óculos retangulares pretos de armação espessa */}
      <line x1="24.2" y1="34.8" x2="26.8" y2="35" stroke="#18181b" strokeWidth="1.9" />
      <line x1="55.8" y1="34.8" x2="53.2" y2="35" stroke="#18181b" strokeWidth="1.9" />
      <rect x="26.8" y="32.5" width="11.2" height="7" rx="1.6" fill="#ffffff" fillOpacity="0.24" stroke="#18181b" strokeWidth="2" />
      <rect x="42" y="32.5" width="11.2" height="7" rx="1.6" fill="#ffffff" fillOpacity="0.24" stroke="#18181b" strokeWidth="2" />
      <line x1="38" y1="35" x2="42" y2="35" stroke="#18181b" strokeWidth="2" />
      {/* Chapéu Panamá branco com faixa vermelha do Salgueiro */}
      <g>
        <path d="M 24.5 25 C 25.5 14.5, 29.8 10.5, 36.5 10.8 L 40 12.2 L 43.5 10.8 C 50.2 10.5, 54.5 14.5, 55.5 25 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.7" />
        <path d="M 24.4 22.8 Q 40 21.4 55.6 22.8 L 56 26 Q 40 24.6 24 26 Z" fill="#dc2626" />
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

/* 19. Paulinho Mocidade (SOLO - Especial) */
function PaulinhoMocidadePictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="paulinho_mocidade" label="Paulinho Mocidade" bgColor="#c9e4ce">
      <TorsoBase shirtColor="#15803d" neckColor="#9c6443" shadowColor="#804e31" />
      {/* Blazer verde e gola branca Mocidade Independente */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#ffffff" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#16a34a" stroke="#ffffff" strokeWidth="1.1" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#16a34a" stroke="#ffffff" strokeWidth="1.1" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#a46c4a" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#a46c4a" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53.2, 40 53.2 C 31.5 53.2, 25 45.5, 25 34.5 Z" fill="#ad7350" />
      {/* Cachinhos curto-médios castanho-escuros com leve grisalho e testa alta */}
      <path d="M 24.4 33 C 23.8 22.5, 27.2 14, 40 14 C 52.8 14, 56.2 22.5, 55.6 33 L 53.8 33.2 C 53.4 26.8, 51.6 22.6, 48 21.6 C 44.5 20.8, 42.5 23, 40 23 C 37.5 23, 35.5 20.8, 32 21.6 C 28.4 22.6, 26.6 26.8, 26.2 33.2 Z" fill="#332822" />
      <circle cx="29.5" cy="17.5" r="2.8" fill="#332822" />
      <circle cx="35" cy="14.5" r="2.8" fill="#332822" />
      <circle cx="40" cy="13.8" r="2.9" fill="#332822" />
      <circle cx="45" cy="14.5" r="2.8" fill="#332822" />
      <circle cx="50.5" cy="17.5" r="2.8" fill="#332822" />
      <path d="M 34 15.2 Q 40 13.8 46 15.2" fill="none" stroke="#9ca3af" strokeWidth="1.2" opacity="0.65" strokeLinecap="round" />
      {/* Sobrancelhas expressivas */}
      <path d="M 29.4 29.8 Q 33.2 28.2 36.6 29.8" fill="none" stroke="#241c18" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 50.6 29.8 Q 46.8 28.2 43.4 29.8" fill="none" stroke="#241c18" strokeWidth="1.5" strokeLinecap="round" />
    </AvatarFrame>
  );
}

/* 20. Emerson Dias (SOLO) */
function EmersonDiasPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="emerson_dias" label="Emerson Dias" bgColor="#e8d0d4">
      <TorsoBase shirtColor="#f8fafc" neckColor="#a36a47" shadowColor="#875436" />
      {/* Detalhe em V vermelho (Salgueiro / Grande Rio), gola aberta branca e guia discreta */}
      <polygon points="33,54.6 47,54.6 40,68.5" fill="#dc2626" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
      <path
        d="M 32.2 55.6 Q 40 64.2 47.8 55.6"
        fill="none"
        stroke="#dc2626"
        strokeWidth="1.6"
        strokeDasharray="1.8 1.6"
        strokeLinecap="round"
      />
      <path
        d="M 32.2 55.6 Q 40 64.2 47.8 55.6"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.6"
        strokeDasharray="1.6 1.8"
        strokeDashoffset="1.7"
        strokeLinecap="round"
      />

      {/* Orelhas */}
      <ellipse cx="23.6" cy="36.6" rx="3.1" ry="4.8" fill="#b07652" />
      <ellipse cx="56.4" cy="36.6" rx="3.1" ry="4.8" fill="#b07652" />
      <path d="M 23.2 34.8 C 22.3 36, 22.3 37.6, 23.2 38.6" fill="none" stroke="#8f5b3c" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M 56.8 34.8 C 57.7 36, 57.7 37.6, 56.8 38.6" fill="none" stroke="#8f5b3c" strokeWidth="0.9" strokeLinecap="round" />

      {/* Rosto oval-médio, totalmente sem barba/bigode */}
      <path
        d="M 24.8 34.5 C 24.8 20.8, 30.8 15.2, 40 15.2 C 49.2 15.2, 55.2 20.8, 55.2 34.5 C 55.2 45.8, 48.8 53.4, 40 53.4 C 31.2 53.4, 24.8 45.8, 24.8 34.5 Z"
        fill="#b67b56"
      />

      {/* Cabelo bem curto (máquina baixa) com entradas suaves e fios grisalhos nas têmporas/topo */}
      <path
        d="M 24.4 33 C 24 22.4, 28.6 14.4, 40 14.4 C 51.4 14.4, 56 22.4, 55.6 33 L 53.9 33.2 C 53.5 27, 51.8 22.4, 48.4 20.8 C 46.2 20, 44 21.8, 40 21.8 C 36 21.8, 33.8 20, 31.6 20.8 C 28.2 22.4, 26.5 27, 26.1 33.2 Z"
        fill="#2b2623"
      />
      <path
        d="M 32.5 16.5 Q 40 14.8 47.5 16.5"
        fill="none"
        stroke="#9ca3af"
        strokeWidth="1.5"
        opacity="0.72"
        strokeLinecap="round"
      />
      <path
        d="M 25.4 27.2 Q 26.2 23.4 28.2 21.2"
        fill="none"
        stroke="#9ca3af"
        strokeWidth="1.3"
        opacity="0.72"
        strokeLinecap="round"
      />
      <path
        d="M 54.6 27.2 Q 53.8 23.4 51.8 21.2"
        fill="none"
        stroke="#9ca3af"
        strokeWidth="1.3"
        opacity="0.72"
        strokeLinecap="round"
      />
      <path
        d="M 36.2 18.8 Q 40 17.6 43.8 18.8"
        fill="none"
        stroke="#9ca3af"
        strokeWidth="1.1"
        opacity="0.65"
        strokeLinecap="round"
      />

      {/* Sobrancelhas escuras marcantes */}
      <path d="M 29.2 30.2 Q 33 28.5 36.8 30.1" fill="none" stroke="#1f1b18" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M 50.8 30.2 Q 47 28.5 43.2 30.1" fill="none" stroke="#1f1b18" strokeWidth="1.7" strokeLinecap="round" />
    </AvatarFrame>
  );
}

/* 21. Igor Vianna (SOLO) */
function IgorViannaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="igor_vianna" label="Igor Vianna" bgColor="#c7e0cf">
      {/* Camisa social vermelha viva + pescoço mais largo */}
      <path
        d="M 8 80 L 11 63.5 C 12.8 57.5, 21.5 54.8, 30.5 53.8 L 49.5 53.8 C 58.5 54.8, 67.2 57.5, 69 63.5 L 72 80 Z"
        fill="#dc2626"
      />
      <path d="M 31 48.2 L 49 48.2 L 50.4 58.2 C 46 63.5, 34 63.5, 29.6 58.2 Z" fill="#8a5538" />
      <path
        d="M 31.6 50.2 C 35.8 54.4, 44.2 54.4, 48.4 50.2 L 49.1 55 C 44.5 58.2, 35.5 58.2, 30.9 55 Z"
        fill="#6e4129"
        opacity="0.72"
      />
      {/* Gola aberta vermelha + corrente prateada fina */}
      <path d="M 30 54.2 L 37.5 67.5 L 26.2 61.5 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="0.9" />
      <path d="M 50 54.2 L 42.5 67.5 L 53.8 61.5 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="0.9" />
      <path
        d="M 31.5 56 Q 40 65.2 48.5 56"
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Orelhas */}
      <ellipse cx="22.4" cy="36.2" rx="3" ry="4.7" fill="#965e40" />
      <ellipse cx="57.6" cy="36.2" rx="3" ry="4.7" fill="#965e40" />

      {/* Rosto mais cheio e arredondado (mandíbula cheia) */}
      <path
        d="M 23.5 34.5 C 23.5 21.5, 29.6 15.8, 40 15.8 C 50.4 15.8, 56.5 21.5, 56.5 34.5 C 56.5 46.8, 50.6 54.2, 40 54.2 C 29.4 54.2, 23.5 46.8, 23.5 34.5 Z"
        fill="#9b6344"
      />

      {/* Sombreado degradê nas laterais raspadas */}
      <path d="M 23.8 33.4 C 23.6 26.5, 25.2 21.5, 28 19.6 L 27.6 33.6 Z" fill="#2b2522" opacity="0.28" />
      <path d="M 56.2 33.4 C 56.4 26.5, 54.8 21.5, 52 19.6 L 52.4 33.6 Z" fill="#2b2522" opacity="0.28" />

      {/* Cabelo afro curto crespo no topo com linha frontal reta quadrada */}
      <path
        d="M 26.8 23.2 C 26.8 16.4, 30.8 13, 40 13 C 49.2 13, 53.2 16.4, 53.2 23.2 L 51.8 22.8 C 48.2 21.6, 31.8 21.6, 28.2 22.8 Z"
        fill="#171412"
      />
      <circle cx="29.5" cy="15.8" r="2.2" fill="#171412" />
      <circle cx="33.5" cy="14" r="2.3" fill="#171412" />
      <circle cx="37.8" cy="13.2" r="2.3" fill="#171412" />
      <circle cx="42.2" cy="13.2" r="2.3" fill="#171412" />
      <circle cx="46.5" cy="14" r="2.3" fill="#171412" />
      <circle cx="50.5" cy="15.8" r="2.2" fill="#171412" />

      {/* Barba aparada ao redor da mandíbula/queixo (chinstrap/cavanhaque) com grisalho */}
      <path
        d="M 24.4 38.2 C 24.2 46.8, 30.2 54.2, 40 54.2 C 49.8 54.2, 55.8 46.8, 55.6 38.2 L 53.2 38.6 C 52.8 45.2, 48.2 49.8, 40 49.8 C 31.8 49.8, 27.2 45.2, 26.8 38.6 Z"
        fill="#262220"
      />
      {/* Toques grisalhos evidentes no queixo e laterais da barba */}
      <path
        d="M 32 50.6 Q 40 52.4 48 50.6"
        fill="none"
        stroke="#9ca3af"
        strokeWidth="1.5"
        opacity="0.78"
        strokeLinecap="round"
      />
      <path
        d="M 26.8 44.5 Q 28.4 48 31.4 49.8"
        fill="none"
        stroke="#9ca3af"
        strokeWidth="1.15"
        opacity="0.68"
        strokeLinecap="round"
      />
      <path
        d="M 53.2 44.5 Q 51.6 48 48.6 49.8"
        fill="none"
        stroke="#9ca3af"
        strokeWidth="1.15"
        opacity="0.68"
        strokeLinecap="round"
      />
      <path
        d="M 35.6 52.4 Q 40 53.2 44.4 52.4"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="1.2"
        opacity="0.72"
        strokeLinecap="round"
      />

      {/* Bigode fino aparado escuro */}
      <path
        d="M 33.8 43.2 Q 40 40.8 46.2 43.2 Q 40 42.6 33.8 43.2 Z"
        fill="#1c1917"
      />

      {/* Sobrancelhas escuras levemente arqueadas */}
      <path d="M 28.5 30.2 Q 32.6 27.8 36.8 29.8" fill="none" stroke="#171412" strokeWidth="1.65" strokeLinecap="round" />
      <path d="M 51.5 30.2 Q 47.4 27.8 43.2 29.8" fill="none" stroke="#171412" strokeWidth="1.65" strokeLinecap="round" />
    </AvatarFrame>
  );
}

export const INTERPRETES_PICTOGRAMS = {
  'jessica martin e ninno': JessicaMartinENinnoPictogram,
  'evandro malandro': EvandroMalandroPictogram,
  'pitty de menezes': PittyDeMenezesPictogram,
  'wander pires': WanderPiresPictogram,
  'marquinho art samba': MarquinhoArtSambaPictogram,
  'dowglas diniz': DowglasDinizPictogram,
  'igor sorriso': IgorSorrisoPictogram,
  tinga: TingaPictogram,
  'ito melodia': ItoMelodiaPictogram,
  'ze paulo sierra': ZePauloSierraPictogram,
  'bruno ribas': BrunoRibasPictogram,
  pixule: PixulePictogram,
  wantuir: WantuirPictogram,
  nego: NegoPictogram,
  jamelao: JamelaoPictogram,
  'neguinho da beija-flor': NeguinhoDaBeijaFlorPictogram,
  'dominguinhos do estacio': DominguinhosDoEstacioPictogram,
  quinho: QuinhoPictogram,
  'paulinho mocidade': PaulinhoMocidadePictogram,
  'emerson dias': EmersonDiasPictogram,
  'igor vianna': IgorViannaPictogram
};
