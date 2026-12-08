import React from 'react';

/**
 * Moldura padrão flat-design circular (sem rosto, com meia-sombra vertical na metade direita)
 * compartilhada por todos os pictogramas dos mestres de bateria.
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

/* 1. Rodney e Plínio (DUO — Beija-Flor de Nilópolis) */
function RodneyEPlinioPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="rodney_plinio" label="Rodney e Plínio" bgColor="#c4ddf0">
      {/* === ESQUERDA: Mestre Rodney (pele oliva, cabelo grisalho curto c/ entradas, óculos retangulares escuros, camisa azul e branca Beija-Flor, cordão do apito) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#1d4ed8" />
        <polygon points="18.5,56 29.5,56 24,67" fill="#ffffff" />
        <path d="M 19.5 56 Q 24 65 28.5 56" fill="none" stroke="#1e3a8a" strokeWidth="1.2" />
        <rect x="22.8" y="61.5" width="2.4" height="3.2" rx="0.8" fill="#cbd5e1" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#c28660" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#cb906a" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#cb906a" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#d69b75" />
        {/* Cabelo curto grisalho sal-e-pimenta com entradas leves */}
        <path d="M 13.8 31.5 C 13.4 22.8, 17 17.5, 23.8 17.5 C 30.6 17.5, 34.2 22.8, 33.8 31.5 L 32.4 31.8 C 32 26.2, 30.2 23.2, 27.6 22.4 C 25.4 21.8, 24.6 23.6, 23.8 23.6 C 23 23.6, 22.2 21.8, 20 22.4 C 17.4 23.2, 15.6 26.2, 15.2 31.8 Z" fill="#9ca3af" />
        {/* Óculos retangulares escuros */}
        <line x1="13.4" y1="33.2" x2="15.4" y2="33.4" stroke="#18181b" strokeWidth="1.2" />
        <line x1="34.2" y1="33.2" x2="32.2" y2="33.4" stroke="#18181b" strokeWidth="1.2" />
        <rect x="15.4" y="31.4" width="7.2" height="4.8" rx="1.2" fill="#ffffff" fillOpacity="0.24" stroke="#18181b" strokeWidth="1.3" />
        <rect x="25" y="31.4" width="7.2" height="4.8" rx="1.2" fill="#ffffff" fillOpacity="0.24" stroke="#18181b" strokeWidth="1.3" />
        <line x1="22.6" y1="33.4" x2="25" y2="33.4" stroke="#18181b" strokeWidth="1.3" />
      </g>

      {/* === DIREITA: Mestre Plínio (pele preta retinta, touca/boné amarelo bordado, túnica branca e dourada Beija-Flor, cordão azul) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#ffffff" />
        <path d="M 48 56 L 56 66 L 64 56" fill="none" stroke="#eab308" strokeWidth="1.8" />
        <path d="M 50.5 56 Q 56 64.5 61.5 56" fill="none" stroke="#1d4ed8" strokeWidth="1.2" />
        <rect x="54.8" y="61" width="2.4" height="3.2" rx="0.8" fill="#cbd5e1" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#5b3421" />
        <ellipse cx="45.6" cy="35" rx="1.8" ry="3.2" fill="#633a25" />
        <ellipse cx="66.8" cy="35" rx="1.8" ry="3.2" fill="#633a25" />
        {/* Rosto redondo escuro sem barba */}
        <path d="M 46 34.5 C 46 24.2, 50.2 20, 56.2 20 C 62.2 20, 66.4 24.2, 66.4 34.5 C 66.4 43, 62 49, 56.2 49 C 50.4 49, 46 43, 46 34.5 Z" fill="#6a3e28" />
        {/* Têmporas curtas escuras abaixo da touca */}
        <path d="M 46 28.5 L 47.8 28.5 L 47.4 33.8 L 46 33.4 Z" fill="#181412" />
        <path d="M 66.4 28.5 L 64.6 28.5 L 65 33.8 L 66.4 33.4 Z" fill="#181412" />
        {/* Touca/boné amarelo-ouro característico de Mestre Plínio */}
        <path d="M 45.2 28 C 44.8 18.5, 49.4 14.5, 56.2 14.5 C 63 14.5, 67.6 18.5, 67.2 28 Q 56.2 24.5 45.2 28 Z" fill="#eab308" stroke="#ca8a04" strokeWidth="0.7" />
        <path d="M 48 25.5 Q 56.2 23 64.4 25.5" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.7" strokeDasharray="1.8 1.5" />
      </g>
    </AvatarFrame>
  );
}

/* 2. Mestre Fafá (SOLO — Grande Rio) */
function MestreFafaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="mestre_fafa" label="Mestre Fafá" bgColor="#c9dec9">
      <TorsoBase shirtColor="#dc2626" neckColor="#b37855" shadowColor="#985f3e" />
      {/* Camisa vermelha e verde Grande Rio + cordão apito */}
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 33 55 Q 40 67.5 47 55" fill="none" stroke="#15803d" strokeWidth="1.5" />
      <rect x="38.2" y="61" width="3.6" height="4.8" rx="1.2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.6" />
      <ellipse cx="23.8" cy="37.5" rx="3" ry="4.6" fill="#bc805d" />
      <ellipse cx="56.2" cy="37.5" rx="3" ry="4.6" fill="#bc805d" />
      <path d="M 24.8 35.5 C 24.8 22.8, 31 17.5, 40 17.5 C 49 17.5, 55.2 22.8, 55.2 35.5 C 55.2 46, 48.8 53.4, 40 53.4 C 31.2 53.4, 24.8 46, 24.8 35.5 Z" fill="#c68b67" />
      {/* Laterais em degradê abaixo do boné para trás */}
      <path d="M 24.6 29.8 L 26.8 29 L 26.2 36 L 24.6 35.4 Z" fill="#181412" />
      <path d="M 55.4 29.8 L 53.2 29 L 53.8 36 L 55.4 35.4 Z" fill="#181412" />
      {/* Barba cheia curta bem aparada e bigode */}
      <path d="M 25.2 39.2 C 26 48, 32.4 53.8, 40 53.8 C 47.6 53.8, 54 48, 54.8 39.2 C 52.8 42.6, 50.8 45.2, 48 46.8 C 45.4 48.2, 42.6 48.8, 40 48.8 C 37.4 48.8, 34.6 48.2, 32 46.8 C 29.2 45.2, 27.2 42.6, 25.2 39.2 Z" fill="#181412" />
      <path d="M 32.4 44.6 C 34 41.8, 37.2 41, 40 41.8 C 42.8 41, 46 41.8, 47.6 44.6 C 45 45, 42.4 44.6, 40 43.8 C 37.6 44.6, 35 45, 32.4 44.6 Z" fill="#181412" />
      <path d="M 35.6 45.8 C 37.6 45.2, 42.4 45.2, 44.4 45.8 C 43.6 47.2, 42 47.8, 40 47.8 C 38 47.8, 36.4 47.2, 35.6 45.8 Z" fill="#b87b58" />
      {/* Icônico boné snapback preto e vermelho virado para trás */}
      <path d="M 22.5 28.5 C 22 16.5, 29.5 11, 40 11 C 50.5 11, 58 16.5, 57.5 28.5 Q 40 24.5 22.5 28.5 Z" fill="#18181b" />
      {/* Abertura traseira do snapback na testa com fecho vermelho */}
      <path d="M 32.5 25.6 C 33 19.5, 36.2 17.5, 40 17.5 C 43.8 17.5, 47 19.5, 47.5 25.6 Z" fill="#c68b67" />
      <rect x="33" y="23.2" width="14" height="3.2" rx="1.2" fill="#dc2626" />
    </AvatarFrame>
  );
}

/* 3. Mestre Lolo (SOLO — Imperatriz Leopoldinense) */
function MestreLoloPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="mestre_lolo" label="Mestre Lolo" bgColor="#efe0b4">
      <TorsoBase shirtColor="#15803d" neckColor="#613723" shadowColor="#4b2919" />
      {/* Camisa Imperatriz verde e ouro + apito com guia verde e branca */}
      <polygon points="32,54.8 48,54.8 40,66" fill="#facc15" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M 32.5 55.2 Q 40 67.5 47.5 55.2" fill="none" stroke="#16a34a" strokeWidth="1.6" strokeDasharray="1.8 1.5" />
      <rect x="38.2" y="61" width="3.6" height="4.8" rx="1.2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.6" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#673c27" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#673c27" />
      {/* Cabeça careca limpa e arredondada */}
      <path d="M 24.8 34.5 C 24.8 20.5, 30.8 14.5, 40 14.5 C 49.2 14.5, 55.2 20.5, 55.2 34.5 C 55.2 45.8, 48.8 53.2, 40 53.2 C 31.2 53.2, 24.8 45.8, 24.8 34.5 Z" fill="#6d402a" />
      <ellipse cx="35.5" cy="20.2" rx="5.6" ry="2.2" transform="rotate(-14 35.5 20.2)" fill="#8c583e" opacity="0.6" />
      {/* Cavanhaque curto grisalho/branco */}
      <path d="M 32.8 45.8 C 34.2 50.8, 36.8 53.2, 40 53.2 C 43.2 53.2, 45.8 50.8, 47.2 45.8 C 45 47.4, 42.6 48.2, 40 48.2 C 37.4 48.2, 35 47.4, 32.8 45.8 Z" fill="#cbd5e1" />
      <path d="M 33.4 44.2 C 34.8 41.8, 37.4 41.2, 40 41.8 C 42.6 41.2, 45.2 41.8, 46.6 44.2 C 44.5 44.6, 42.2 44.2, 40 43.6 C 37.8 44.2, 35.5 44.6, 33.4 44.2 Z" fill="#cbd5e1" opacity="0.85" />
      {/* Óculos retangulares de armação fina */}
      <line x1="24.2" y1="33.4" x2="27.2" y2="33.6" stroke="#475569" strokeWidth="1.4" />
      <line x1="55.8" y1="33.4" x2="52.8" y2="33.6" stroke="#475569" strokeWidth="1.4" />
      <rect x="27.2" y="31.2" width="10.8" height="6.6" rx="1.8" fill="#ffffff" fillOpacity="0.28" stroke="#475569" strokeWidth="1.35" />
      <rect x="42" y="31.2" width="10.8" height="6.6" rx="1.8" fill="#ffffff" fillOpacity="0.28" stroke="#475569" strokeWidth="1.35" />
      <line x1="38" y1="33.6" x2="42" y2="33.6" stroke="#475569" strokeWidth="1.35" />
    </AvatarFrame>
  );
}

/* 4. Mestre Ciça (SOLO — Unidos do Viradouro) */
function MestreCicaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="mestre_cica" label="Mestre Ciça" bgColor="#f2cccc">
      <TorsoBase shirtColor="#dc2626" neckColor="#bf8e6f" shadowColor="#a67556" />
      {/* Camisa listrada vermelha e branca Viradouro + apito no cordão vermelho */}
      <line x1="20" y1="58" x2="20" y2="80" stroke="#ffffff" strokeWidth="2.4" />
      <line x1="27" y1="56" x2="27" y2="80" stroke="#ffffff" strokeWidth="2.4" />
      <line x1="53" y1="56" x2="53" y2="80" stroke="#ffffff" strokeWidth="2.4" />
      <line x1="60" y1="58" x2="60" y2="80" stroke="#ffffff" strokeWidth="2.4" />
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#ffffff" stroke="#b91c1c" strokeWidth="0.8" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#ffffff" stroke="#b91c1c" strokeWidth="0.8" />
      <path d="M 32.5 55 Q 40 67.5 47.5 55" fill="none" stroke="#991b1b" strokeWidth="1.4" />
      <rect x="38.2" y="61" width="3.6" height="4.8" rx="1.2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.6" />
      {/* Orelhas marcantes e rosto mais estreito/anguloso maduro */}
      <ellipse cx="24.5" cy="36.8" rx="3.2" ry="4.8" fill="#c79576" />
      <ellipse cx="55.5" cy="36.8" rx="3.2" ry="4.8" fill="#c79576" />
      <path d="M 26.2 34.5 C 26.2 20.5, 31.8 14.5, 40 14.5 C 48.2 14.5, 53.8 20.5, 53.8 34.5 C 53.8 46, 47.8 53.4, 40 53.4 C 32.2 53.4, 26.2 46, 26.2 34.5 Z" fill="#cfa080" />
      {/* Topo calvo com cabelo branco bem curto apenas nas laterais */}
      <ellipse cx="36" cy="20" rx="5.2" ry="2.2" transform="rotate(-12 36 20)" fill="#e3b89b" opacity="0.6" />
      <path d="M 25.8 28.5 L 27.6 28.2 L 27.4 35.5 L 25.8 35 Z" fill="#cbd5e1" />
      <path d="M 54.2 28.5 L 52.4 28.2 L 52.6 35.5 L 54.2 35 Z" fill="#cbd5e1" />
      {/* Óculos finos metálicos ovais-retangulares */}
      <line x1="25.2" y1="33.4" x2="27.8" y2="33.6" stroke="#64748b" strokeWidth="1.25" />
      <line x1="54.8" y1="33.4" x2="52.2" y2="33.6" stroke="#64748b" strokeWidth="1.25" />
      <rect x="27.8" y="31.4" width="10.4" height="6.2" rx="2.4" fill="#ffffff" fillOpacity="0.28" stroke="#64748b" strokeWidth="1.2" />
      <rect x="41.8" y="31.4" width="10.4" height="6.2" rx="2.4" fill="#ffffff" fillOpacity="0.28" stroke="#64748b" strokeWidth="1.2" />
      <line x1="38.2" y1="33.6" x2="41.8" y2="33.6" stroke="#64748b" strokeWidth="1.2" />
    </AvatarFrame>
  );
}

/* 5. Paulinho Steves e Mestre Nilo Sérgio (DUO — Portela / União de Maricá) */
function PaulinhoStevesEMestreNiloSergioPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="paulinho_nilo" label="Paulinho Steves e Mestre Nilo Sérgio" bgColor="#cadbe8">
      {/* === ESQUERDA: Paulinho Steves (coque/locs no topo com fade lateral, cavanhaque/bigode preto, camisa vermelha União de Maricá e guias escuras) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#dc2626" />
        <path d="M 19 55.8 Q 24 64 29 55.8" fill="none" stroke="#18181b" strokeWidth="1.4" strokeDasharray="1.4 1" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#b37855" />
        {/* Coque alto de cachos/locs */}
        <circle cx="24" cy="14.2" r="4.8" fill="#1b1614" />
        <circle cx="21" cy="16" r="3" fill="#1b1614" />
        <circle cx="27" cy="16" r="3" fill="#1b1614" />
        <ellipse cx="13.2" cy="35" rx="1.8" ry="3.2" fill="#bc805d" />
        <ellipse cx="34.4" cy="35" rx="1.8" ry="3.2" fill="#bc805d" />
        <path d="M 13.8 34.2 C 13.8 24, 18 19.8, 23.8 19.8 C 29.6 19.8, 33.8 24, 33.8 34.2 C 33.8 42.6, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.6, 13.8 34.2 Z" fill="#c58b66" />
        {/* Cabelo puxado para o coque no topo + fade lateral */}
        <path d="M 13.8 31.2 C 13.4 22.5, 17.4 17.8, 23.8 17.8 C 30.2 17.8, 34.2 22.5, 33.8 31.2 L 32.4 31.5 C 32 25.8, 29.5 22.5, 23.8 22.5 C 18.1 22.5, 15.6 25.8, 15.2 31.5 Z" fill="#1b1614" />
        {/* Bigode e cavanhaque (bochechas limpas) */}
        <path d="M 19.2 42.2 Q 23.8 40.4 28.4 42.2 Q 23.8 41.8 19.2 42.2 Z" fill="#1b1614" />
        <path d="M 19.4 45.8 C 20.4 48.6, 22.1 49.4, 23.8 49.4 C 25.5 49.4, 27.2 48.6, 28.2 45.8 C 26.6 46.8, 25.1 47.1, 23.8 47.1 C 22.5 47.1, 21 46.8, 19.4 45.8 Z" fill="#1b1614" />
      </g>

      {/* === DIREITA: Mestre Nilo Sérgio (pele escura, cabeça completamente careca redonda, sem barba, camisa azul e branca Portela, apito) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#1d4ed8" />
        <polygon points="50.5,56 61.5,56 56,67" fill="#ffffff" />
        <path d="M 51 56 Q 56 65 61 56" fill="none" stroke="#1e293b" strokeWidth="1.2" />
        <rect x="54.8" y="61.5" width="2.4" height="3.2" rx="0.8" fill="#cbd5e1" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#5c3521" />
        <ellipse cx="45.6" cy="35" rx="1.8" ry="3.2" fill="#643a25" />
        <ellipse cx="66.8" cy="35" rx="1.8" ry="3.2" fill="#643a25" />
        <path d="M 46 34.2 C 46 23.2, 50.2 18.8, 56.2 18.8 C 62.2 18.8, 66.4 23.2, 66.4 34.2 C 66.4 43, 62 49, 56.2 49 C 50.4 49, 46 43, 46 34.2 Z" fill="#6b3e28" />
        <ellipse cx="53.5" cy="23.2" rx="3.8" ry="1.5" transform="rotate(-14 53.5 23.2)" fill="#8a563c" opacity="0.58" />
      </g>
    </AvatarFrame>
  );
}

/* 6. Taranta Neto e Rodrigo Explosão (DUO — Estação Primeira de Mangueira) */
function TarantaNetoERodrigoExplosaoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="taranta_rodrigo" label="Taranta Neto e Rodrigo Explosão" bgColor="#e8cbe0">
      {/* === ESQUERDA: Taranta Neto (touca/boné rosa e branco Mangueira, longos dreadlocks pretos sobre o peito, bigode e cavanhaque, camisa verde e rosa) === */}
      <g>
        {/* Dreadlocks longos pretos atrás e sobre os ombros */}
        <rect x="10.8" y="34" width="3" height="29" rx="1.4" fill="#171412" />
        <rect x="13.5" y="37" width="2.8" height="27" rx="1.4" fill="#231d1a" />
        <rect x="33.8" y="34" width="3" height="29" rx="1.4" fill="#171412" />
        <rect x="31.5" y="37" width="2.8" height="27" rx="1.4" fill="#231d1a" />
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#16a34a" />
        {/* Listras rosas Mangueira */}
        <line x1="12" y1="60" x2="12" y2="80" stroke="#ec4899" strokeWidth="2.2" />
        <line x1="20" y1="56" x2="20" y2="80" stroke="#ec4899" strokeWidth="2.2" />
        <line x1="28" y1="56" x2="28" y2="80" stroke="#ec4899" strokeWidth="2.2" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#5c3521" />
        {/* Dreads frontais sobre o peito */}
        <rect x="13" y="41" width="2.6" height="22" rx="1.2" fill="#171412" />
        <rect x="32" y="41" width="2.6" height="22" rx="1.2" fill="#171412" />
        <path d="M 14 34.5 C 14 24.5, 18.2 20, 23.8 20 C 29.4 20, 33.6 24.5, 33.6 34.5 C 33.6 42.8, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 14 42.8, 14 34.5 Z" fill="#6b3e28" />
        {/* Bigode e cavanhaque aparado */}
        <path d="M 19.2 42.2 Q 23.8 40.4 28.4 42.2 Q 23.8 41.8 19.2 42.2 Z" fill="#171412" />
        <path d="M 19.4 45.8 C 20.4 48.6, 22.1 49.4, 23.8 49.4 C 25.5 49.4, 27.2 48.6, 28.2 45.8 C 26.6 46.8, 25.1 47.1, 23.8 47.1 C 22.5 47.1, 21 46.8, 19.4 45.8 Z" fill="#171412" />
        {/* Boné/touca rosa e branca da Mangueira */}
        <path d="M 12.8 27.8 C 12.4 18.5, 17 14.5, 23.8 14.5 C 30.6 14.5, 35.2 18.5, 34.8 27.8 Q 23.8 24.4 12.8 27.8 Z" fill="#ec4899" />
        <path d="M 12.4 27.8 C 15.8 23.4, 19.8 21.8, 23.8 21.8 C 27.8 21.8, 31.8 23.4, 35.2 27.8 C 32.4 26, 28.2 24.8, 23.8 24.8 C 19.4 24.8, 15.2 26, 12.4 27.8 Z" fill="#ffffff" />
      </g>

      {/* === DIREITA: Rodrigo Explosão (boné verde-escuro Mangueira, barba cheia e espessa preta, rosto largo escuro, camisa verde e rosa) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#ec4899" />
        <line x1="47" y1="57" x2="47" y2="80" stroke="#15803d" strokeWidth="2.2" />
        <line x1="56" y1="56" x2="56" y2="80" stroke="#15803d" strokeWidth="2.2" />
        <line x1="65" y1="57" x2="65" y2="80" stroke="#15803d" strokeWidth="2.2" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#5b3421" />
        <ellipse cx="45.6" cy="35" rx="1.8" ry="3.2" fill="#623824" />
        <ellipse cx="66.8" cy="35" rx="1.8" ry="3.2" fill="#623824" />
        <path d="M 46 34.5 C 46 24.2, 50.2 20, 56.2 20 C 62.2 20, 66.4 24.2, 66.4 34.5 C 66.4 43, 62 49, 56.2 49 C 50.4 49, 46 43, 46 34.5 Z" fill="#683c26" />
        {/* Barba cheia e espessa preta cobrindo maxilar e queixo */}
        <path d="M 46.2 37.8 C 46.8 45.8, 51 50, 56.2 50 C 61.4 50, 65.6 45.8, 66.2 37.8 C 64.4 41.2, 62 43.4, 59.2 44.4 C 57.4 45, 55 45, 53.2 44.4 C 50.4 43.4, 48 41.2, 46.2 37.8 Z" fill="#171412" />
        <path d="M 51 42.4 Q 56.2 40 61.4 42.4 Q 56.2 42 51 42.4 Z" fill="#171412" />
        {/* Boné verde-escuro Mangueira */}
        <path d="M 45 27.8 C 44.6 18.5, 49.4 14.5, 56.2 14.5 C 63 14.5, 67.8 18.5, 67.4 27.8 Q 56.2 24.4 45 27.8 Z" fill="#15803d" />
        <path d="M 44.6 27.8 C 48 23.4, 52 21.8, 56.2 21.8 C 60.4 21.8, 64.4 23.4, 67.8 27.8 C 65 26, 60.6 24.8, 56.2 24.8 C 51.8 24.8, 47.4 26, 44.6 27.8 Z" fill="#14532d" />
      </g>
    </AvatarFrame>
  );
}

/* 7. Mestre Guilherme e Mestre Gustavo (DUO — Acadêmicos do Salgueiro) */
function MestreGuilhermeEMestreGustavoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="guilherme_gustavo" label="Mestre Guilherme e Mestre Gustavo" bgColor="#f2d0c8">
      {/* === ESQUERDA: Mestre Guilherme (rosto mais fino, cachos curtos no topo com fade, bigode e cavanhaque limpos, camisa vermelha Salgueiro + correntinha ouro) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#dc2626" />
        <polygon points="19.5,56 28.5,56 24,65" fill="#ffffff" />
        <path d="M 19.8 55.8 Q 24 62.2 28.2 55.8" fill="none" stroke="#eab308" strokeWidth="1" />
        <rect x="19.8" y="48.5" width="8" height="8" rx="3" fill="#9c6241" />
        <ellipse cx="14" cy="34.5" rx="1.7" ry="3.1" fill="#a66c49" />
        <ellipse cx="33.6" cy="34.5" rx="1.7" ry="3.1" fill="#a66c49" />
        <path d="M 14.5 33.8 C 14.5 23.2, 18.4 19.2, 23.8 19.2 C 29.2 19.2, 33.1 23.2, 33.1 33.8 C 33.1 42.4, 29 48.6, 23.8 48.6 C 18.6 48.6, 14.5 42.4, 14.5 33.8 Z" fill="#ad724f" />
        {/* Topete cacheado curto + fade */}
        <path d="M 14.4 31.2 C 14 22.5, 17 17, 23.8 17 C 30.6 17, 33.6 22.5, 33.2 31.2 L 31.8 31.4 C 31.4 25.8, 30 22.4, 27.6 21.8 C 25.2 21.2, 22.4 21.2, 20 21.8 C 17.6 22.4, 16.2 25.8, 15.8 31.4 Z" fill="#1a1513" />
        <circle cx="20.5" cy="18" r="2.2" fill="#1a1513" />
        <circle cx="23.8" cy="17.2" r="2.4" fill="#1a1513" />
        <circle cx="27.1" cy="18" r="2.2" fill="#1a1513" />
        {/* Bigode e cavanhaque */}
        <path d="M 19.4 42.2 Q 23.8 40.4 28.2 42.2 Q 23.8 41.8 19.4 42.2 Z" fill="#1a1513" />
        <path d="M 19.6 45.8 C 20.6 48.6, 22.2 49.4, 23.8 49.4 C 25.4 49.4, 27 48.6, 28 45.8 C 26.4 46.8, 25 47.1, 23.8 47.1 C 22.6 47.1, 21.2 46.8, 19.6 45.8 Z" fill="#1a1513" />
      </g>

      {/* === DIREITA: Mestre Gustavo (rosto mais largo, buzz cut bem curto, barba cheia preta fechada, camisa branca Salgueiro + guias vermelhas e brancas) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#ffffff" />
        <path d="M 49.5 55.8 Q 56 64.5 62.5 55.8" fill="none" stroke="#dc2626" strokeWidth="1.9" strokeDasharray="1.8 1.4" />
        <rect x="51.2" y="48.5" width="9.6" height="8" rx="3" fill="#985e3c" />
        <ellipse cx="45.2" cy="34.8" rx="1.8" ry="3.2" fill="#a06644" />
        <ellipse cx="67.2" cy="34.8" rx="1.8" ry="3.2" fill="#a06644" />
        <path d="M 45.8 34.2 C 45.8 23.5, 50 19.2, 56.2 19.2 C 62.4 19.2, 66.6 23.5, 66.6 34.2 C 66.6 42.8, 62 49, 56.2 49 C 50.4 49, 45.8 42.8, 45.8 34.2 Z" fill="#a86d4b" />
        {/* Buzz cut bem curto com fade alto */}
        <path d="M 46 30.8 C 45.6 22.5, 49.8 18, 56.2 18 C 62.6 18, 66.8 22.5, 66.4 30.8 L 65 31 C 64.6 25.8, 62.6 22.6, 59.8 22 C 57.6 21.5, 54.8 21.5, 52.6 22 C 49.8 22.6, 47.8 25.8, 47.4 31 Z" fill="#1a1513" />
        {/* Barba cheia espessa preta */}
        <path d="M 46 37.8 C 46.6 45.8, 50.8 50, 56.2 50 C 61.6 50, 65.8 45.8, 66.4 37.8 C 64.6 41.2, 62.2 43.4, 59.2 44.4 C 57.4 45, 55 45, 53.2 44.4 C 50.2 43.4, 47.8 41.2, 46 37.8 Z" fill="#1a1513" />
        <path d="M 51 42.4 Q 56.2 40 61.4 42.4 Q 56.2 42 51 42.4 Z" fill="#1a1513" />
      </g>
    </AvatarFrame>
  );
}

/* 8. Mestre Macaco Branco (SOLO — Unidos de Vila Isabel) */
function MestreMacacoBrancoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="mestre_macaco_branco" label="Mestre Macaco Branco" bgColor="#c8dcf0">
      <TorsoBase shirtColor="#1d4ed8" neckColor="#dfa683" shadowColor="#c68c69" />
      {/* Blazer azul e branco Vila Isabel + guias + apito */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#ffffff" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#ffffff" stroke="#1e40af" strokeWidth="0.9" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#ffffff" stroke="#1e40af" strokeWidth="0.9" />
      <path d="M 32.5 55.2 Q 40 66 47.5 55.2" fill="none" stroke="#eab308" strokeWidth="1.3" />
      <rect x="38.2" y="61" width="3.6" height="4.8" rx="1.2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.6" />
      <ellipse cx="23.8" cy="38.2" rx="3" ry="4.5" fill="#e5ae8c" />
      <ellipse cx="56.2" cy="38.2" rx="3" ry="4.5" fill="#e5ae8c" />
      <path d="M 25 36.2 C 25 23.5, 31 18.2, 40 18.2 C 49 18.2, 55 23.5, 55 36.2 C 55 46.8, 48.5 53.8, 40 53.8 C 31.5 53.8, 25 46.8, 25 36.2 Z" fill="#efb999" />
      {/* Laterais raspadas castanho-escuras */}
      <path d="M 24.8 29.8 L 26.8 28.8 L 26.4 35.8 L 24.8 35.2 Z" fill="#2c201b" />
      <path d="M 55.2 29.8 L 53.2 28.8 L 53.6 35.8 L 55.2 35.2 Z" fill="#2c201b" />
      {/* Barba curta bem aparada castanho-escura */}
      <path d="M 25.4 39.8 C 26.2 48.5, 32.4 54.2, 40 54.2 C 47.6 54.2, 53.8 48.5, 54.6 39.8 C 52.8 43.2, 50.8 45.6, 48 47 C 45.4 48.4, 42.6 49, 40 49 C 37.4 49, 34.6 48.4, 32 47 C 29.2 45.6, 27.2 43.2, 25.4 39.8 Z" fill="#2c201b" />
      <path d="M 32.4 45.2 C 34 42.4, 37.2 41.6, 40 42.4 C 42.8 41.6, 46 42.4, 47.6 45.2 C 45 45.6, 42.4 45.2, 40 44.4 C 37.6 45.2, 35 45.6, 32.4 45.2 Z" fill="#2c201b" />
      <path d="M 35.6 46.4 C 37.6 45.8, 42.4 45.8, 44.4 46.4 C 43.6 47.8, 42 48.4, 40 48.4 C 38 48.4, 36.4 47.8, 35.6 46.4 Z" fill="#e2a888" />
      {/* Chapéu palheta / Panamá de palha clara com fita azul Vila Isabel */}
      <g>
        <path d="M 25 25 L 25.5 13.5 C 25.6 12, 32 11.5, 40 11.5 C 48 11.5, 54.4 12, 54.5 13.5 L 55 25 Z" fill="#f1e2c0" stroke="#d4bd8a" strokeWidth="0.7" />
        <path d="M 24.8 22.6 Q 40 21.4 55.2 22.6 L 55.4 25.8 Q 40 24.6 24.6 25.8 Z" fill="#1d4ed8" />
        <path
          d="M 13.5 26.8 C 20.5 24.8, 30 24.2, 40 24.2 C 50 24.2, 59.5 24.8, 66.5 26.8 C 60 28.4, 50.5 27.6, 40 27.6 C 29.5 27.6, 20 28.4, 13.5 26.8 Z"
          fill="#e7d4a8"
          stroke="#c7ae77"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </g>
    </AvatarFrame>
  );
}

/* 9. Mestre Casagrande (SOLO — Unidos da Tijuca) */
function MestreCasagrandePictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="mestre_casagrande" label="Mestre Casagrande" bgColor="#f2e5b6">
      <TorsoBase shirtColor="#eab308" neckColor="#dca280" shadowColor="#c28866" />
      {/* Camisa amarela Unidos da Tijuca com gola azul + apito */}
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#1d4ed8" stroke="#1e40af" strokeWidth="0.8" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#1d4ed8" stroke="#1e40af" strokeWidth="0.8" />
      <path d="M 32.5 55 Q 40 67.5 47.5 55" fill="none" stroke="#1e3a8a" strokeWidth="1.4" />
      <rect x="38.2" y="61" width="3.6" height="4.8" rx="1.2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.6" />
      {/* Orelhas salientes e rosto mais fino/maduro sem barba */}
      <ellipse cx="24" cy="37.5" rx="3.3" ry="4.9" fill="#e2aa88" />
      <ellipse cx="56" cy="37.5" rx="3.3" ry="4.9" fill="#e2aa88" />
      <path d="M 26 35.5 C 26 23, 31.6 17.5, 40 17.5 C 48.4 17.5, 54 23, 54 35.5 C 54 46, 47.8 53.2, 40 53.2 C 32.2 53.2, 26 46, 26 35.5 Z" fill="#ebb594" />
      {/* Cabelo curto branco nas laterais */}
      <path d="M 25.6 29.8 L 27.4 29 L 27 36 L 25.6 35.4 Z" fill="#e2e8f0" />
      <path d="M 54.4 29.8 L 52.6 29 L 53 36 L 54.4 35.4 Z" fill="#e2e8f0" />
      {/* Boné azul e amarelo da Unidos da Tijuca */}
      <path d="M 22.5 28.5 C 22 16.8, 29.5 10.8, 40 10.8 C 50.5 10.8, 58 16.8, 57.5 28.5 Z" fill="#1d4ed8" />
      <circle cx="40" cy="18.2" r="2.4" fill="#eab308" />
      <path d="M 21.5 28.8 C 26.2 22.4, 33 19.8, 40 19.8 C 47 19.8, 53.8 22.4, 58.5 28.8 C 54.2 26.2, 47.4 24.8, 40 24.8 C 32.6 24.8, 25.8 26.2, 21.5 28.8 Z" fill="#eab308" stroke="#ca8a04" strokeWidth="0.6" />
    </AvatarFrame>
  );
}

/* 10. Mestre Dudu (SOLO — Mocidade Independente de Padre Miguel) */
function MestreDuduPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="mestre_dudu" label="Mestre Dudu" bgColor="#cce3cf">
      <TorsoBase shirtColor="#15803d" neckColor="#9c6241" shadowColor="#804c30" />
      {/* Polo verde Mocidade com gola branca */}
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#ffffff" stroke="#166534" strokeWidth="0.8" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#ffffff" stroke="#166534" strokeWidth="0.8" />
      <line x1="40" y1="63.5" x2="40" y2="75" stroke="#ffffff" strokeWidth="1.2" />
      <ellipse cx="23.6" cy="36.8" rx="3" ry="4.6" fill="#a46947" />
      <ellipse cx="56.4" cy="36.8" rx="3" ry="4.6" fill="#a46947" />
      {/* Rosto oval-quadrado largo */}
      <path d="M 24.6 34.5 C 24.6 21, 30.8 15.5, 40 15.5 C 49.2 15.5, 55.4 21, 55.4 34.5 C 55.4 45.8, 48.8 53.4, 40 53.4 C 31.2 53.4, 24.6 45.8, 24.6 34.5 Z" fill="#ad7350" />
      {/* Cabelo bem raspado com fade alto e entradas leves */}
      <path d="M 24.8 31.2 C 24.4 20.5, 30 14.6, 40 14.6 C 50 14.6, 55.6 20.5, 55.2 31.2 L 53.8 31.5 C 53.4 26, 51.4 22.8, 48 22 C 44.5 21.2, 42.5 23.4, 40 23.4 C 37.5 23.4, 35.5 21.2, 32 22 C 28.6 22.8, 26.6 26, 26.2 31.5 Z" fill="#1a1513" />
      {/* Barba cheia preta com destaque sal-e-pimenta / grisalho no queixo */}
      <path d="M 25 38.8 C 25.8 48.2, 32.2 53.8, 40 53.8 C 47.8 53.8, 54.2 48.2, 55 38.8 C 53 42.4, 51 45, 48 46.5 C 45.4 47.8, 42.6 48.4, 40 48.4 C 37.4 48.4, 34.6 47.8, 32 46.5 C 29 45, 27 42.4, 25 38.8 Z" fill="#1a1513" />
      <path d="M 33.8 48.4 C 35.8 52.6, 44.2 52.6, 46.2 48.4 C 44.2 50.2, 35.8 50.2, 33.8 48.4 Z" fill="#cbd5e1" opacity="0.85" />
      <path d="M 32.4 44.2 C 34 41.4, 37.2 40.6, 40 41.4 C 42.8 40.6, 46 41.4, 47.6 44.2 C 45 44.6, 42.4 44.2, 40 43.4 C 37.6 44.2, 35 44.6, 32.4 44.2 Z" fill="#1a1513" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#9f6443" />
    </AvatarFrame>
  );
}

/* 11. Mestre Marcão (SOLO — Paraíso do Tuiuti / Salgueiro) */
function MestreMarcaoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="mestre_marcao" label="Mestre Marcão" bgColor="#d4dceb">
      <TorsoBase shirtColor="#1d4ed8" neckColor="#965d3c" shadowColor="#7d4a2d" />
      {/* Camisa azul royal Tuiuti com detalhes dourados + corrente de ouro */}
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#eab308" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 33.2 55.2 Q 40 62.5 46.8 55.2" fill="none" stroke="#facc15" strokeWidth="1.2" />
      {/* Orelhas salientes + brincos de ponto prateado/brilho */}
      <ellipse cx="23.6" cy="37.5" rx="3.2" ry="4.8" fill="#9e6442" />
      <ellipse cx="56.4" cy="37.5" rx="3.2" ry="4.8" fill="#9e6442" />
      <circle cx="23.4" cy="41.2" r="1.2" fill="#f8fafc" />
      <circle cx="56.6" cy="41.2" r="1.2" fill="#f8fafc" />
      <path d="M 25 35.5 C 25 23, 31 17.5, 40 17.5 C 49 17.5, 55 23, 55 35.5 C 55 46.2, 48.5 53.4, 40 53.4 C 31.5 53.4, 25 46.2, 25 35.5 Z" fill="#a86e4c" />
      {/* Têmporas curtas escuras */}
      <path d="M 24.8 29.8 L 26.8 28.8 L 26.4 35.8 L 24.8 35.2 Z" fill="#181412" />
      <path d="M 55.2 29.8 L 53.2 28.8 L 53.6 35.8 L 55.2 35.2 Z" fill="#181412" />
      {/* Bigode aparado (queixo e bochechas limpos) */}
      <path d="M 32.2 44.6 C 33.8 41.8, 37.2 41, 40 41.8 C 42.8 41, 46.2 41.8, 47.8 44.6 C 45.2 45, 42.6 44.6, 40 43.8 C 37.4 44.6, 34.8 45, 32.2 44.6 Z" fill="#1f1a18" />
      {/* Boné azul marinho Paraíso do Tuiuti com brasão dourado */}
      <path d="M 22 28.5 C 21.5 16.8, 29.2 10.8, 40 10.8 C 50.8 10.8, 58.5 16.8, 58 28.5 Z" fill="#1e3a8a" />
      <circle cx="40" cy="18.2" r="2.6" fill="#facc15" />
      <path d="M 21.2 28.8 C 26 22.4, 33 19.8, 40 19.8 C 47 19.8, 54 22.4, 58.8 28.8 C 54.5 26.2, 47.5 24.8, 40 24.8 C 32.5 24.8, 25.5 26.2, 21.2 28.8 Z" fill="#172554" />
    </AvatarFrame>
  );
}

/* 12. Mestre Vitinho (SOLO — Portela / Império Serrano) */
function MestreVitinhoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="mestre_vitinho" label="Mestre Vitinho" bgColor="#d8cde6">
      <TorsoBase shirtColor="#1d4ed8" neckColor="#5d3522" shadowColor="#472718" />
      {/* Blazer azul royal acetinado sobre camisa bordô/marrom + corrente dourada */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#581c2c" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#2563eb" stroke="#1e40af" strokeWidth="0.8" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#2563eb" stroke="#1e40af" strokeWidth="0.8" />
      <path d="M 33.2 55.2 Q 40 63 46.8 55.2" fill="none" stroke="#eab308" strokeWidth="1.3" />
      {/* Orelhas + pequeno brinco dourado */}
      <ellipse cx="23.8" cy="38.2" rx="3" ry="4.5" fill="#633a25" />
      <ellipse cx="56.2" cy="38.2" rx="3" ry="4.5" fill="#633a25" />
      <circle cx="23.5" cy="41.6" r="1.2" fill="#facc15" />
      <path d="M 24.8 36.2 C 24.8 23.5, 31 18.2, 40 18.2 C 49 18.2, 55.2 23.5, 55.2 36.2 C 55.2 46.8, 48.8 53.8, 40 53.8 C 31.2 53.8, 24.8 46.8, 24.8 36.2 Z" fill="#6b3e28" />
      {/* Sobrancelhas bem desenhadas e barba cheia preta bem aparada */}
      <path d="M 29.5 31 Q 33.4 29.4 36.8 30.8" fill="none" stroke="#181412" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 50.5 31 Q 46.6 29.4 43.2 30.8" fill="none" stroke="#181412" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 25.2 39.8 C 26 48.5, 32.4 54.2, 40 54.2 C 47.6 54.2, 54 48.5, 54.8 39.8 C 52.8 43.2, 50.8 45.6, 48 47 C 45.4 48.4, 42.6 49, 40 49 C 37.4 49, 34.6 48.4, 32 47 C 29.2 45.6, 27.2 43.2, 25.2 39.8 Z" fill="#181412" />
      <path d="M 32.4 45.2 C 34 42.4, 37.2 41.6, 40 42.4 C 42.8 41.6, 46 42.4, 47.6 45.2 C 45 45.6, 42.4 45.2, 40 44.4 C 37.6 45.2, 35 45.6, 32.4 45.2 Z" fill="#181412" />
      <path d="M 35.6 46.4 C 37.6 45.8, 42.4 45.8, 44.4 46.4 C 43.6 47.8, 42 48.4, 40 48.4 C 38 48.4, 36.4 47.8, 35.6 46.4 Z" fill="#623824" />
      {/* Chapéu fedora preto aba larga */}
      <g>
        <path d="M 24.5 25 C 25.5 14.5, 29.8 10.5, 36.5 10.8 L 40 12.2 L 43.5 10.8 C 50.2 10.5, 54.5 14.5, 55.5 25 Z" fill="#1f2429" />
        <path d="M 24.4 22.8 Q 40 21.4 55.6 22.8 L 56 26 Q 40 24.6 24 26 Z" fill="#334155" />
        <path
          d="M 13.5 26.8 C 20.5 24.5, 30 23.8, 40 23.8 C 50 23.8, 59.5 24.5, 66.5 26.8 C 60 28.8, 50.5 27.6, 40 27.6 C 29.5 27.6, 20 28.8, 13.5 26.8 Z"
          fill="#111827"
          stroke="#334155"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
      </g>
    </AvatarFrame>
  );
}

/* 13. Mestre André (SOLO - Especial — Mocidade Independente de Padre Miguel) */
function MestreAndrePictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="mestre_andre" label="Mestre André" bgColor="#cce4d4">
      <TorsoBase shirtColor="#f1f5f9" neckColor="#9a6040" shadowColor="#7e4a2d" />
      {/* Paletó claro ornamentado sobre camisa escura + apito metálico no cordão */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#1e293b" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
      <path d="M 32.5 55 Q 40 67.5 47.5 55" fill="none" stroke="#94a3b8" strokeWidth="1.2" />
      <rect x="38.2" y="61" width="3.6" height="4.8" rx="1.2" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.6" />
      <ellipse cx="23.8" cy="38.2" rx="3" ry="4.5" fill="#a26846" />
      <ellipse cx="56.2" cy="38.2" rx="3" ry="4.5" fill="#a26846" />
      {/* Rosto pele parda sem barba */}
      <path d="M 25 36.2 C 25 23.5, 31 18.2, 40 18.2 C 49 18.2, 55 23.5, 55 36.2 C 55 46.8, 48.5 53.8, 40 53.8 C 31.5 53.8, 25 46.8, 25 36.2 Z" fill="#ab704e" />
      {/* Costeletas curtas pretas */}
      <path d="M 24.8 29.8 L 26.8 29 L 26.4 36.5 L 24.8 35.8 Z" fill="#1b1614" />
      <path d="M 55.2 29.8 L 53.2 29 L 53.6 36.5 L 55.2 35.8 Z" fill="#1b1614" />
      {/* Clássico chapéu coco/derby escuro com faixa clara */}
      <g>
        <path d="M 24.5 25 C 24.5 13.5, 30.5 9.5, 40 9.5 C 49.5 9.5, 55.5 13.5, 55.5 25 Z" fill="#1f2429" />
        <path d="M 24.4 22.8 Q 40 21.6 55.6 22.8 L 55.8 25.6 Q 40 24.4 24.2 25.6 Z" fill="#e5dcc5" />
        <path
          d="M 16.5 26.8 C 22 24.4, 31 23.8, 40 23.8 C 49 23.8, 58 24.4, 63.5 26.8 C 58 28.8, 49.5 27.6, 40 27.6 C 30.5 27.6, 22 28.8, 16.5 26.8 Z"
          fill="#111827"
          stroke="#334155"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
      </g>
    </AvatarFrame>
  );
}

/* 14. Mestre Odilon (SOLO - Especial — Odilon Costa) */
function MestreOdilonPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="mestre_odilon" label="Mestre Odilon" bgColor="#d4dce8">
      <TorsoBase shirtColor="#2563eb" neckColor="#d99d79" shadowColor="#bd815e" />
      {/* Polo listrada azul e branca */}
      <line x1="12" y1="62" x2="68" y2="62" stroke="#ffffff" strokeWidth="2.8" />
      <line x1="10" y1="70" x2="70" y2="70" stroke="#ffffff" strokeWidth="2.8" />
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#ffffff" stroke="#1d4ed8" strokeWidth="0.8" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#ffffff" stroke="#1d4ed8" strokeWidth="0.8" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#dfa482" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#dfa482" />
      <path d="M 24.8 34.5 C 24.8 21, 31 15.5, 40 15.5 C 49 15.5, 55.2 21, 55.2 34.5 C 55.2 45.8, 48.8 53.2, 40 53.2 C 31.2 53.2, 24.8 45.8, 24.8 34.5 Z" fill="#e8ae8b" />
      {/* Cabeça cheia de cabelo curto branco/prateado penteado de lado */}
      <path d="M 24.4 33 C 23.6 21, 28.2 13, 40 13 C 51.8 13, 56.4 21, 55.6 33 L 53.8 33.2 C 53.4 26, 51 21, 46.8 20 C 42.5 19, 36.5 19.2, 32 20.6 C 28.4 21.8, 26.6 26.2, 26.2 33.2 Z" fill="#e2e8f0" />
      <path d="M 29.5 16.5 C 34 14.2, 46 14.2, 50.5 16.5" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
      {/* Sobrancelhas brancas */}
      <path d="M 29.5 29.6 Q 33.2 28.2 36.5 29.6" fill="none" stroke="#cbd5e1" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M 50.5 29.6 Q 46.8 28.2 43.5 29.6" fill="none" stroke="#cbd5e1" strokeWidth="1.4" strokeLinecap="round" />
      {/* Óculos metálicos prateados finos sem aro inferior */}
      <line x1="24.2" y1="33.4" x2="27.2" y2="33.6" stroke="#94a3b8" strokeWidth="1.2" />
      <line x1="55.8" y1="33.4" x2="52.8" y2="33.6" stroke="#94a3b8" strokeWidth="1.2" />
      <rect x="27.2" y="31.4" width="10.8" height="6.2" rx="2" fill="#ffffff" fillOpacity="0.28" stroke="#94a3b8" strokeWidth="1.15" />
      <rect x="42" y="31.4" width="10.8" height="6.2" rx="2" fill="#ffffff" fillOpacity="0.28" stroke="#94a3b8" strokeWidth="1.15" />
      <line x1="38" y1="33.6" x2="42" y2="33.6" stroke="#94a3b8" strokeWidth="1.15" />
    </AvatarFrame>
  );
}

/* 15. Mestre Louro (SOLO - Especial — Acadêmicos do Salgueiro / Porto da Pedra) */
function MestreLouroPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="mestre_louro" label="Mestre Louro" bgColor="#f0d2cc">
      <TorsoBase shirtColor="#dc2626" neckColor="#5c3420" shadowColor="#452516" />
      {/* Camisa vermelha aberta do Salgueiro com detalhe branco e correntinha de ouro */}
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="0.8" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="0.8" />
      <path d="M 33.2 55.2 Q 40 62.5 46.8 55.2" fill="none" stroke="#eab308" strokeWidth="1.2" />
      <rect x="49" y="69" width="7" height="3" rx="0.8" fill="#ffffff" opacity="0.9" />
      <ellipse cx="23.8" cy="37.2" rx="3" ry="4.6" fill="#623824" />
      <ellipse cx="56.2" cy="37.2" rx="3" ry="4.6" fill="#623824" />
      {/* Rosto quadrado-arredondado escuro, sem barba */}
      <path d="M 24.6 35 C 24.6 22, 30.8 16.5, 40 16.5 C 49.2 16.5, 55.4 22, 55.4 35 C 55.4 46, 48.8 53.4, 40 53.4 C 31.2 53.4, 24.6 46, 24.6 35 Z" fill="#683c26" />
      {/* Afro curto arredondado preto */}
      <path d="M 23.6 33 C 22 23, 26.2 11.5, 40 11.5 C 53.8 11.5, 58 23, 56.4 33 L 54.2 33 C 53.8 26.2, 51.6 21.8, 47.8 20.8 C 44 19.8, 36 19.8, 32.2 20.8 C 28.4 21.8, 26.2 26.2, 25.8 33 Z" fill="#171311" />
      <circle cx="29" cy="16" r="3.4" fill="#171311" />
      <circle cx="34.5" cy="12.8" r="3.6" fill="#171311" />
      <circle cx="40" cy="11.8" r="3.8" fill="#171311" />
      <circle cx="45.5" cy="12.8" r="3.6" fill="#171311" />
      <circle cx="51" cy="16" r="3.4" fill="#171311" />
    </AvatarFrame>
  );
}

export const MESTRES_BATERIA_PICTOGRAMS = {
  'rodney e plinio': RodneyEPlinioPictogram,
  'mestre fafa': MestreFafaPictogram,
  'mestre lolo': MestreLoloPictogram,
  'mestre cica': MestreCicaPictogram,
  'paulinho steves e mestre nilo sergio': PaulinhoStevesEMestreNiloSergioPictogram,
  'taranta neto e rodrigo explosao': TarantaNetoERodrigoExplosaoPictogram,
  'mestre guilherme e mestre gustavo': MestreGuilhermeEMestreGustavoPictogram,
  'mestre macaco branco': MestreMacacoBrancoPictogram,
  'mestre casagrande': MestreCasagrandePictogram,
  'mestre dudu': MestreDuduPictogram,
  'mestre marcao': MestreMarcaoPictogram,
  'mestre vitinho': MestreVitinhoPictogram,
  'mestre andre': MestreAndrePictogram,
  'mestre odilon': MestreOdilonPictogram,
  'mestre louro': MestreLouroPictogram
};
