import React from 'react';

/**
 * Moldura padrão flat-design circular (sem rosto, com meia-sombra vertical na metade direita)
 * compartilhada por todos os pictogramas dos carnavalescos.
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

/** Pescoço e base de torso padrão para evitar repetição */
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

/* 1. Leandro Vieira: pele bronzeada clara, chapéu de pirata preto com duas fitas vermelhas longas até o ombro, friso dourado e caveirinha, barba cheia escura */
function LeandroVieiraPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="leandro_vieira" label="Leandro Vieira" bgColor="#c9d8c5">
      <TorsoBase shirtColor="#c94a4a" neckColor="#d99b76" shadowColor="#bf815d" />
      {/* Gola aberta + camiseta branca por baixo */}
      <polygon points="32,54.8 48,54.8 40,66" fill="#f8fafc" />
      <path d="M 31 54.5 L 37.5 65.5 L 28.5 61.5 Z" fill="#dc5a5a" stroke="#a33838" strokeWidth="0.8" />
      <path d="M 49 54.5 L 42.5 65.5 L 51.5 61.5 Z" fill="#dc5a5a" stroke="#a33838" strokeWidth="0.8" />
      {/* Orelhas e rosto (levemente abaixados para acomodar o chapéu de pirata dentro do círculo) */}
      <ellipse cx="23.8" cy="38.8" rx="3" ry="4.5" fill="#dca07c" />
      <ellipse cx="56.2" cy="38.8" rx="3" ry="4.5" fill="#dca07c" />
      <path d="M 25 36.5 C 25 23.5, 31 18, 40 18 C 49 18, 55 23.5, 55 36.5 C 55 47, 48.5 54, 40 54 C 31.5 54, 25 47, 25 36.5 Z" fill="#e7ac88" />
      {/* Cabelo curto escuro aparecendo nas têmporas abaixo do chapéu */}
      <path d="M 24.8 29.5 L 27.2 28.5 L 26.5 36 L 24.8 35.4 Z" fill="#261f1c" />
      <path d="M 55.2 29.5 L 52.8 28.5 L 53.5 36 L 55.2 35.4 Z" fill="#261f1c" />
      {/* Barba cheia curta-média escura e bigode */}
      <path d="M 25.2 39.8 C 25.8 49, 32.2 54.6, 40 54.6 C 47.8 54.6, 54.2 49, 54.8 39.8 C 52.8 43.4, 50.8 46.2, 47.8 47.8 C 45.2 49.2, 42.5 49.6, 40 49.6 C 37.5 49.6, 34.8 49.2, 32.2 47.8 C 29.2 46.2, 27.2 43.4, 25.2 39.8 Z" fill="#261f1c" />
      <path d="M 32.2 45.8 C 33.8 42.8, 37.2 42, 40 42.8 C 42.8 42, 46.2 42.8, 47.8 45.8 C 45.2 46.2, 42.6 45.8, 40 45 C 37.4 45.8, 34.8 46.2, 32.2 45.8 Z" fill="#261f1c" />
      <path d="M 35.5 46.9 C 37.6 46.3, 42.4 46.3, 44.5 46.9 C 43.8 48.2, 42 48.8, 40 48.8 C 38 48.8, 36.2 48.2, 35.5 46.9 Z" fill="#d99a75" />
      {/* Duas fitas vermelhas longas saindo de um lado do chapéu (esquerdo) até o ombro */}
      <g>
        {/* Fita traseira longa */}
        <path
          d="M 21.8 25.8 C 17 34, 16.2 44, 18.2 54 C 19 58, 19.6 62, 18.8 66 L 21.5 64.5 C 22 60.5, 21.4 56.5, 20.6 52.5 C 18.8 43.5, 19.5 34.5, 23.6 26.8 Z"
          fill="#991b1b"
        />
        {/* Fita frontal longa */}
        <path
          d="M 20.5 25.5 C 13.8 33, 12.2 43, 13.8 53 C 14.5 57.5, 15.2 61, 14.2 64.5 L 17 63.2 C 17.6 59.5, 17 56, 16.4 52 C 14.8 42.8, 16.5 33.8, 22.4 26.6 Z"
          fill="#ef4444"
          stroke="#991b1b"
          strokeWidth="0.45"
        />
        {/* Nó das fitas na borda do chapéu */}
        <circle cx="21.5" cy="26.2" r="2.1" fill="#dc2626" stroke="#991b1b" strokeWidth="0.6" />
      </g>
      {/* Chapéu de pirata preto (bicórnio/tricórnio estilizado) */}
      <g>
        {/* Fundo traseiro da copa */}
        <path d="M 26 25 C 27 14.5, 33 10.5, 40 10.5 C 47 10.5, 53 14.5, 54 25 Z" fill="#18181b" />
        {/* Aba frontal arqueada clássica de chapéu de pirata */}
        <path
          d="M 14.5 22.8 C 20 18.8, 25 14.5, 32.5 14.5 C 36.2 14.5, 38.2 12.2, 40 11.2 C 41.8 12.2, 43.8 14.5, 47.5 14.5 C 55 14.5, 60 18.8, 65.5 22.8 C 60.5 27.5, 52 29.2, 40 27.6 C 28 29.2, 19.5 27.5, 14.5 22.8 Z"
          fill="#22252a"
          stroke="#0f1115"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        {/* Faixa de fita vermelha na base da aba */}
        <path
          d="M 23.2 26.8 Q 40 25.2 56.8 26.8 L 55.6 28.2 Q 40 26.8 24.4 28.2 Z"
          fill="#dc2626"
        />
        {/* Friso dourado sutil na borda superior da aba */}
        <path
          d="M 17 22.2 C 21.8 18.8, 26.5 15.8, 33 15.8 C 36.5 15.8, 38.4 13.8, 40 12.8 C 41.6 13.8, 43.5 15.8, 47 15.8 C 53.5 15.8, 58.2 18.8, 63 22.2"
          fill="none"
          stroke="#eab308"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Emblema minimalista de ossos cruzados e caveira branca no centro do chapéu */}
        <line x1="36.2" y1="24.2" x2="43.8" y2="19.6" stroke="#f8fafc" strokeWidth="1.15" strokeLinecap="round" />
        <line x1="36.2" y1="19.6" x2="43.8" y2="24.2" stroke="#f8fafc" strokeWidth="1.15" strokeLinecap="round" />
        <circle cx="40" cy="20.6" r="2.2" fill="#f8fafc" />
        <rect x="38.8" y="22.1" width="2.4" height="1.4" rx="0.5" fill="#f8fafc" />
      </g>
    </AvatarFrame>
  );
}

/* 2. Paulo Barros: pele bronzeada clara, cabelo curto grisalho-prateado, rosto liso, camiseta V azul royal */
function PauloBarrosPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="paulo_barros" label="Paulo Barros" bgColor="#bdd5e8">
      <TorsoBase shirtColor="#2563eb" neckColor="#d99c77" shadowColor="#be805c" />
      {/* Gola em V branca */}
      <path d="M 30.8 54.5 L 40 66 L 49.2 54.5" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinejoin="round" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#dca07c" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#dca07c" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#e7ab87" />
      {/* Cabelo curto grisalho mais escuro */}
      <path d="M 24.4 33 C 23.6 21, 28.5 13.5, 40 13.2 C 51.5 13.5, 56.4 21, 55.6 33 L 53.8 33.2 C 53.5 26.5, 51.4 21.6, 47.8 20.2 C 44.2 19, 35.8 19, 32.2 20.2 C 28.6 21.6, 26.5 26.5, 26.2 33.2 Z" fill="#6c737d" />
      <path d="M 29 17.5 C 33 14.8, 47 14.8, 51 17.5" fill="none" stroke="#949ca6" strokeWidth="1.5" strokeLinecap="round" opacity="0.75" />
      {/* Sobrancelhas escuras marcantes */}
      <path d="M 29.5 29.5 Q 33.5 28 36.8 29.4" fill="none" stroke="#4b4540" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 50.5 29.5 Q 46.5 28 43.2 29.4" fill="none" stroke="#4b4540" strokeWidth="1.5" strokeLinecap="round" />
    </AvatarFrame>
  );
}

/* 3. Tarcísio Zanon: pele clara, topete escuro c/ laterais curtas, barba aparada escura, blazer carmesim sobre camisa branca */
function TarcisioZanonPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="tarcisio_zanon" label="Tarcísio Zanon" bgColor="#e8c4c4">
      <TorsoBase shirtColor="#b91c1c" neckColor="#e3af8e" shadowColor="#c99372" />
      {/* Camisa branca sob o blazer vermelho */}
      <path d="M 32.5 54.5 L 40 72 L 47.5 54.5 Z" fill="#ffffff" />
      <path d="M 31 54.5 L 36.5 72 L 26.5 64 Z" fill="#991b1b" />
      <path d="M 49 54.5 L 43.5 72 L 53.5 64 Z" fill="#991b1b" />
      <ellipse cx="24" cy="36.8" rx="2.9" ry="4.5" fill="#e6b292" />
      <ellipse cx="56" cy="36.8" rx="2.9" ry="4.5" fill="#e6b292" />
      <path d="M 25.2 34.5 C 25.2 21.5, 31 16, 40 16 C 49 16, 54.8 21.5, 54.8 34.5 C 54.8 45.2, 48.4 52.8, 40 52.8 C 31.6 52.8, 25.2 45.2, 25.2 34.5 Z" fill="#f1bfa0" />
      {/* Cabelo curto liso com volume estilizado para cima no topo */}
      <path d="M 24.6 33 C 24 22.5, 27.5 14.5, 33 12.2 C 37 10.6, 44.5 10.2, 49.5 13 C 54.2 15.6, 56 22.5, 55.4 33 L 53.6 33 C 53.4 26.2, 51.8 21.4, 48.2 19.6 C 43 18.2, 36.5 18.4, 31.8 20 C 28.2 21.4, 26.6 26.2, 26.4 33 Z" fill="#241e1b" />
      {/* Barba aparada curta e bigode */}
      <path d="M 25.5 38.5 C 26.2 47.5, 32.4 53.4, 40 53.4 C 47.6 53.4, 53.8 47.5, 54.5 38.5 C 52.8 42, 50.6 44.8, 47.8 46.2 C 45.2 47.6, 42.6 48.2, 40 48.2 C 37.4 48.2, 34.8 47.6, 32.2 46.2 C 29.4 44.8, 27.2 42, 25.5 38.5 Z" fill="#241e1b" />
      <path d="M 32.4 44.2 C 34 41.2, 37.2 40.4, 40 41.2 C 42.8 40.4, 46 41.2, 47.6 44.2 C 45 44.5, 42.4 44.2, 40 43.4 C 37.6 44.2, 35 44.5, 32.4 44.2 Z" fill="#241e1b" />
      <path d="M 35.6 45.2 C 37.6 44.6, 42.4 44.6, 44.4 45.2 C 43.6 46.5, 42 47.2, 40 47.2 C 38 47.2, 36.4 46.5, 35.6 45.2 Z" fill="#e3af8e" />
    </AvatarFrame>
  );
}

/* 4. João Vitor Araújo: pele marrom-escura, cabelo raspado c/ entradas, barba preta aparada, camisa social branca */
function JoaoVitorAraujoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="joao_vitor_araujo" label="João Vitor Araújo" bgColor="#b8d0eb">
      <TorsoBase shirtColor="#f8fafc" neckColor="#6d3e28" shadowColor="#56301e" />
      {/* Gola aberta camisa branca */}
      <path d="M 31 54.5 L 36.8 64 L 27.8 61 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
      <path d="M 49 54.5 L 43.2 64 L 52.2 61 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
      <line x1="40" y1="63.5" x2="40" y2="80" stroke="#e2e8f0" strokeWidth="1" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#70402a" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#70402a" />
      <path d="M 25 34.5 C 25 20.5, 31 15, 40 15 C 49 15, 55 20.5, 55 34.5 C 55 45.5, 48.5 53.2, 40 53.2 C 31.5 53.2, 25 45.5, 25 34.5 Z" fill="#7b4831" />
      {/* Cabelo bem curto raspado com linha de entradas */}
      <path d="M 25 31.5 C 24.6 20.5, 30.2 14.6, 40 14.6 C 49.8 14.6, 55.4 20.5, 55 31.5 L 53.8 31.8 C 53.4 26.2, 51.6 22.8, 48.2 21.8 C 44.5 21, 42.5 23.2, 40 23.2 C 37.5 23.2, 35.5 21, 31.8 21.8 C 28.4 22.8, 26.6 26.2, 26.2 31.8 Z" fill="#181412" />
      {/* Barba preta curta aparada */}
      <path d="M 25.4 38.8 C 26.2 47.8, 32.4 53.6, 40 53.6 C 47.6 53.6, 53.8 47.8, 54.6 38.8 C 52.8 42.2, 50.8 44.8, 48 46.4 C 45.4 47.8, 42.6 48.4, 40 48.4 C 37.4 48.4, 34.6 47.8, 32 46.4 C 29.2 44.8, 27.2 42.2, 25.4 38.8 Z" fill="#181412" />
      <path d="M 32.6 44.4 C 34.2 41.6, 37.2 40.8, 40 41.5 C 42.8 40.8, 45.8 41.6, 47.4 44.4 C 45 44.7, 42.4 44.3, 40 43.6 C 37.6 44.3, 35 44.7, 32.6 44.4 Z" fill="#181412" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#70402a" />
    </AvatarFrame>
  );
}

/* 5. Gabriel Haddad e Leonardo Bora: dupla lado a lado no mesmo medalhão */
function GabrielHaddadELeonardoBoraPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="gabriel_leonardo" label="Gabriel Haddad e Leonardo Bora" bgColor="#c4dec9">
      {/* === ESQUERDA: Gabriel Haddad (cabelo cacheado escuro, barba curta escura, colete verde e guias pretas) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 42 60, 42 65 L 42 80 Z" fill="#ffffff" />
        {/* Colete verde escuro */}
        <path d="M 6 63 L 16 56 L 21 80 L 4 80 Z" fill="#166534" />
        <path d="M 38 62 L 30 56 L 27 80 L 41 80 Z" fill="#166534" />
        {/* Colar de contas pretas */}
        <path d="M 17 55.5 Q 23.5 64.5 30 55.5" fill="none" stroke="#18181b" strokeWidth="1.6" strokeDasharray="1.6 1.2" />
        <rect x="19" y="48.5" width="9" height="8" rx="3" fill="#d99e7a" />
        {/* Cabelo cacheado volumoso atrás/topo */}
        <circle cx="14" cy="28" r="5" fill="#231b17" />
        <circle cx="17" cy="21" r="5.5" fill="#231b17" />
        <circle cx="24" cy="18.5" r="5.8" fill="#231b17" />
        <circle cx="31" cy="21" r="5.2" fill="#231b17" />
        <circle cx="33.5" cy="27" r="4.5" fill="#231b17" />
        {/* Rosto */}
        <path d="M 13.5 34 C 13.5 24, 17.8 20.5, 23.8 20.5 C 29.8 20.5, 34 24, 34 34 C 34 42.5, 29.5 48.5, 23.8 48.5 C 18 48.5, 13.5 42.5, 13.5 34 Z" fill="#e8ae8a" />
        {/* Cabelo cacheado na testa */}
        <path d="M 13.8 31 C 14.5 24.5, 19.2 21.5, 24 22 C 28.8 21.5, 33 24.5, 33.8 31 C 32 27.5, 28.5 25.5, 24 26 C 19.5 25.5, 15.8 27.5, 13.8 31 Z" fill="#231b17" />
        {/* Barba curta e bigode */}
        <path d="M 14 38 C 14.5 44.8, 18.8 49, 23.8 49 C 28.8 49, 33.2 44.8, 33.6 38 C 32 41, 29.5 43.2, 26.8 44 C 25 44.4, 22.6 44.4, 20.8 44 C 18.2 43.2, 15.6 41, 14 38 Z" fill="#231b17" />
        <path d="M 18.5 42.2 Q 23.8 40 29.2 42.2 Q 23.8 41.8 18.5 42.2 Z" fill="#231b17" />
      </g>

      {/* === DIREITA: Leonardo Bora (pele clara, cabelo castanho c/ entradas penteado para trás, barba cheia ruivo-castanha, camisa dourada) === */}
      <g>
        <path d="M 38 80 L 38 65 C 39 59, 44 56, 49.5 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#d97706" />
        <path d="M 48 55.5 L 55.5 63.5 L 63 55.5" fill="none" stroke="#fef3c7" strokeWidth="1.4" />
        <rect x="51" y="48.5" width="9" height="8" rx="3" fill="#e3af8e" />
        {/* Rosto */}
        <path d="M 45.5 34.5 C 45.5 23.5, 49.8 19.2, 55.8 19.2 C 61.8 19.2, 66 23.5, 66 34.5 C 66 43, 61.5 49, 55.8 49 C 50 49, 45.5 43, 45.5 34.5 Z" fill="#f2c1a2" />
        {/* Cabelo castanho médio com entradas penteado para trás */}
        <path d="M 45.5 32.5 C 45 23, 48.8 17.5, 55.8 17.5 C 62.8 17.5, 66.5 23, 66 32.5 L 64.4 32.5 C 64 26.8, 62.6 23.2, 60 22.2 C 57.5 21.4, 56.8 23.4, 55.8 23.4 C 54.8 23.4, 54 21.4, 51.5 22.2 C 49 23.2, 47.5 26.8, 47.1 32.5 Z" fill="#6b442a" />
        {/* Barba mais cheia castanho-avermelhada */}
        <path d="M 45.8 38 C 46.4 45.5, 50.6 50.2, 55.8 50.2 C 61 50.2, 65.2 45.5, 65.8 38 C 64 41.2, 61.8 43.2, 59 44 C 57.2 44.5, 54.4 44.5, 52.6 44 C 49.8 43.2, 47.6 41.2, 45.8 38 Z" fill="#7c4627" />
        <path d="M 50.4 42.2 Q 55.8 39.8 61.2 42.2 Q 55.8 41.8 50.4 42.2 Z" fill="#7c4627" />
      </g>
    </AvatarFrame>
  );
}

/* 6. Edson Pereira: pele marrom média, cabelo bem curto grisalho, barba aparada grisalha, óculos redondos pretos, camisa bordô */
function EdsonPereiraPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="edson_pereira" label="Edson Pereira" bgColor="#e6c8c0">
      <TorsoBase shirtColor="#7f1d1d" neckColor="#986041" shadowColor="#7d4c31" />
      {/* Camiseta branca por baixo + gola aberta bordô */}
      <polygon points="32,54.8 48,54.8 40,66" fill="#ffffff" />
      <path d="M 31 54.5 L 37 64.5 L 28.5 61 Z" fill="#991b1b" />
      <path d="M 49 54.5 L 43 64.5 L 51.5 61 Z" fill="#991b1b" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#9f6647" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#9f6647" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#a96f4e" />
      {/* Cabelo bem curto grisalho/sal e pimenta */}
      <path d="M 24.8 32 C 24.4 20.5, 30 14.4, 40 14.4 C 50 14.4, 55.6 20.5, 55.2 32 L 53.8 32.2 C 53.5 25.8, 51.5 21.8, 48 20.5 C 44 19.2, 36 19.2, 32 20.5 C 28.5 21.8, 26.5 25.8, 26.2 32.2 Z" fill="#cbd0d6" />
      <path d="M 25 28 L 26.8 27.8 L 26.4 33 L 24.8 32.6 Z" fill="#6b7280" opacity="0.65" />
      <path d="M 55 28 L 53.2 27.8 L 53.6 33 L 55.2 32.6 Z" fill="#6b7280" opacity="0.65" />
      {/* Barba curta aparada grisalha / cavanhaque desenhado */}
      <path d="M 25.4 39.2 C 26.4 47.8, 32.6 53.4, 40 53.4 C 47.4 53.4, 53.6 47.8, 54.6 39.2 C 53 42.5, 50.8 45.2, 48 46.8 C 45.4 48.2, 42.6 48.8, 40 48.8 C 37.4 48.8, 34.6 48.2, 32 46.8 C 29.2 45.2, 27 42.5, 25.4 39.2 Z" fill="#b4bac2" />
      <path d="M 32.2 44.2 C 33.8 41.2, 37.2 40.4, 40 41.2 C 42.8 40.4, 46.2 41.2, 47.8 44.2 C 45.2 44.6, 42.6 44.2, 40 43.4 C 37.4 44.2, 34.8 44.6, 32.2 44.2 Z" fill="#9ca3af" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#9b6242" />
      {/* Óculos redondos pretos marcantes */}
      <line x1="24.2" y1="33.4" x2="27.2" y2="33.6" stroke="#18181b" strokeWidth="1.7" strokeLinecap="round" />
      <line x1="55.8" y1="33.4" x2="52.8" y2="33.6" stroke="#18181b" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="32.6" cy="34.5" r="5.6" fill="#ffffff" fillOpacity="0.22" stroke="#18181b" strokeWidth="1.8" />
      <circle cx="47.4" cy="34.5" r="5.6" fill="#ffffff" fillOpacity="0.22" stroke="#18181b" strokeWidth="1.8" />
      <path d="M 38.2 33.8 Q 40 32.4 41.8 33.8" fill="none" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" />
    </AvatarFrame>
  );
}

/* 7. Alexandre Louzada: cabelo louro-mel com topete jogado para o lado e mecha platinada curvada na testa esquerda, sem barba, camisa verde estampada com gola branca */
function AlexandreLouzadaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="alexandre_louzada" label="Alexandre Louzada" bgColor="#b9cfe8">
      <TorsoBase shirtColor="#14532d" neckColor="#dc9e7a" shadowColor="#c28360" />
      {/* Detalhes discretos da estampa verde na camisa */}
      <path d="M 15 68 Q 22 64 28 70 M 52 68 Q 58 64 65 70" fill="none" stroke="#22c55e" strokeWidth="1.5" opacity="0.55" strokeLinecap="round" />
      <circle cx="20" cy="74" r="2.2" fill="#052e16" opacity="0.6" />
      <circle cx="60" cy="74" r="2.2" fill="#052e16" opacity="0.6" />
      {/* Gola polo/aberta branca característica da foto */}
      <path d="M 32.5 54.5 L 40 65 L 47.5 54.5 Z" fill="#f1f5f9" opacity="0.25" />
      <path d="M 30.2 54.2 L 37.5 64.5 L 26.8 62.2 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M 49.8 54.2 L 42.5 64.5 L 53.2 62.2 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" strokeLinejoin="round" />
      {/* Orelhas e rosto */}
      <ellipse cx="23.8" cy="37" rx="3" ry="4.6" fill="#e0a480" />
      <ellipse cx="56.2" cy="37" rx="3" ry="4.6" fill="#e0a480" />
      <path d="M 25 35 C 25 21.5, 31 16, 40 16 C 49 16, 55 21.5, 55 35 C 55 45.8, 48.5 53.2, 40 53.2 C 31.5 53.2, 25 45.8, 25 35 Z" fill="#e8ac89" />
      {/* Cabelo base louro-mel nas laterais e topo penteado para o lado */}
      <path
        d="M 24.4 33.5 C 23.6 21.5, 29 12.2, 41 12.2 C 51.8 12.2, 56.2 20.5, 55.6 33.5 L 53.8 33.8 C 53.4 26.5, 51.4 21.2, 47.2 20 C 42.5 18.8, 36.2 19.2, 31.8 21.4 C 28.2 23.2, 26.5 27.5, 26.2 33.8 Z"
        fill="#c99c5b"
      />
      {/* Volume superior jogado para a direita e curva frontal */}
      <path
        d="M 25.5 26 C 27 16, 34 11.8, 43 12.5 C 49.5 13, 53.5 16.5, 54 22 C 49 18.8, 41.5 18.2, 34.5 20 C 30.2 21.2, 27.5 23.5, 25.5 26 Z"
        fill="#e4c07a"
      />
      {/* Icônica mecha loiro-platinada curvada descendo sobre o lado esquerdo da testa */}
      <path
        d="M 38.5 13.2 C 32.5 13.6, 26.8 17.8, 26.2 25.8 C 25.9 29.8, 27.4 32.5, 29.5 34.2 C 28.4 30.5, 29 26.5, 31.8 23.2 C 34.6 20, 38.8 18.4, 43.2 18.2 C 45.5 18.1, 47.2 18.5, 48.2 18.9 C 45.6 15.2, 42.4 13, 38.5 13.2 Z"
        fill="#f7e6b2"
      />
    </AvatarFrame>
  );
}

/* 8. Jack Vasconcelos: pele clara, cabelo curto grisalho escuro, barba cheia curta grisalha, óculos retangulares escuros, camisa azul-marinho */
function JackVasconcelosPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="jack_vasconcelos" label="Jack Vasconcelos" bgColor="#f2e0a8">
      <TorsoBase shirtColor="#1e3a5f" neckColor="#e0a482" shadowColor="#c68866" />
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#274b78" stroke="#162d4a" strokeWidth="0.8" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#274b78" stroke="#162d4a" strokeWidth="0.8" />
      <line x1="40" y1="63.5" x2="40" y2="80" stroke="#162d4a" strokeWidth="1" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#e4ab8a" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#e4ab8a" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#efb999" />
      {/* Cabelo curto sal-e-pimenta (escuro no topo c/ mechas grisalhas) */}
      <path d="M 24.6 32.5 C 24 21, 28.5 13.8, 40 13.5 C 51.5 13.8, 56 21, 55.4 32.5 L 53.8 32.8 C 53.4 26, 51.5 21.4, 48 20 C 44 18.8, 36 18.8, 32 20 C 28.5 21.4, 26.6 26, 26.2 32.8 Z" fill="#3a3d42" />
      <path d="M 25 27 L 26.8 27 L 26.4 32.6 L 24.8 32.2 Z" fill="#9ca3af" />
      <path d="M 55 27 L 53.2 27 L 53.6 32.6 L 55.2 32.2 Z" fill="#9ca3af" />
      {/* Barba cheia curta grisalha e bigode escuro */}
      <path d="M 25.4 38.8 C 26.2 47.8, 32.4 53.6, 40 53.6 C 47.6 53.6, 53.8 47.8, 54.6 38.8 C 52.8 42.2, 50.8 45, 48 46.5 C 45.4 48, 42.6 48.5, 40 48.5 C 37.4 48.5, 34.6 48, 32 46.5 C 29.2 45, 27.2 42.2, 25.4 38.8 Z" fill="#b8bec7" />
      <path d="M 32.2 44.2 C 33.8 41.2, 37.2 40.4, 40 41.2 C 42.8 40.4, 46.2 41.2, 47.8 44.2 C 45.2 44.6, 42.6 44.2, 40 43.4 C 37.4 44.2, 34.8 44.6, 32.2 44.2 Z" fill="#4b5563" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#e2a888" />
      {/* Óculos retangulares pretos espessos */}
      <line x1="24.2" y1="33.2" x2="27" y2="33.4" stroke="#18181b" strokeWidth="1.8" />
      <line x1="55.8" y1="33.2" x2="53" y2="33.4" stroke="#18181b" strokeWidth="1.8" />
      <rect x="27" y="31" width="11" height="7" rx="1.6" fill="#ffffff" fillOpacity="0.22" stroke="#18181b" strokeWidth="1.85" />
      <rect x="42" y="31" width="11" height="7" rx="1.6" fill="#ffffff" fillOpacity="0.22" stroke="#18181b" strokeWidth="1.85" />
      <line x1="38" y1="33.6" x2="42" y2="33.6" stroke="#18181b" strokeWidth="1.85" />
    </AvatarFrame>
  );
}

/* 9. Marcus Ferreira: pele bronzeada clara, cabelo castanho curto c/ testa alta, sem barba, camisa branca c/ óculos escuros pendurados na gola */
function MarcusFerreiraPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="marcus_ferreira" label="Marcus Ferreira" bgColor="#c7d9ce">
      <TorsoBase shirtColor="#f8fafc" neckColor="#d89b77" shadowColor="#bd7f5b" />
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" />
      {/* Óculos escuros característicos encaixados na gola frontal da camisa */}
      <g>
        <line x1="36.2" y1="62" x2="43.8" y2="62" stroke="#18181b" strokeWidth="1.4" />
        <rect x="33.5" y="63" width="5.6" height="4.2" rx="1.4" fill="#18181b" />
        <rect x="40.9" y="63" width="5.6" height="4.2" rx="1.4" fill="#18181b" />
        <line x1="39.1" y1="64" x2="40.9" y2="64" stroke="#18181b" strokeWidth="1.2" />
      </g>
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#dba07c" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#dba07c" />
      <path d="M 25 34.5 C 25 20.5, 31 15, 40 15 C 49 15, 55 20.5, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#e5a985" />
      {/* Cabelo castanho curto com testa ampla / entradas */}
      <path d="M 24.8 31.5 C 24.4 20.5, 29.8 14.2, 40 14.2 C 50.2 14.2, 55.6 20.5, 55.2 31.5 L 53.6 31.5 C 53.2 25.5, 51.4 22.2, 48 21.5 C 44.5 20.8, 42.6 22.8, 40 22.8 C 37.4 22.8, 35.5 20.8, 32 21.5 C 28.6 22.2, 26.8 25.5, 26.4 31.5 Z" fill="#362820" />
    </AvatarFrame>
  );
}

/* 10. Mauro Quintaes: pele clara, cabelo branco/grisalho penteado de lado, barba cheia branca, óculos browline, camisa bordô */
function MauroQuintaesPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="mauro_quintaes" label="Mauro Quintaes" bgColor="#d9c8d8">
      <TorsoBase shirtColor="#7c2d12" neckColor="#e2ae8d" shadowColor="#c89270" />
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#9a3412" stroke="#62210c" strokeWidth="0.8" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#9a3412" stroke="#62210c" strokeWidth="0.8" />
      <line x1="40" y1="63.5" x2="40" y2="80" stroke="#62210c" strokeWidth="1" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#e6b392" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#e6b392" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#f1bfa0" />
      {/* Cabelo curto branco/grisalho repartido lateralmente */}
      <path d="M 24.4 33 C 23.8 20.5, 29 13.5, 40 13.2 C 51 13.5, 56.2 20.5, 55.6 33 L 53.8 33.2 C 53.4 26.2, 51.2 21.4, 46.8 20.2 C 42.5 19, 36.8 18.2, 33 19.8 C 29 21.5, 26.6 26.2, 26.2 33.2 Z" fill="#dcdfe4" />
      {/* Barba cheia branca/grisalha */}
      <path d="M 25.4 38.8 C 26 48.2, 32.2 54.2, 40 54.2 C 47.8 54.2, 54 48.2, 54.6 38.8 C 52.8 42.4, 50.8 45.2, 48 46.8 C 45.4 48.2, 42.6 48.8, 40 48.8 C 37.4 48.8, 34.6 48.2, 32 46.8 C 29.2 45.2, 27.2 42.4, 25.4 38.8 Z" fill="#e2e5ea" />
      <path d="M 32.2 44.2 C 33.8 41.2, 37.2 40.4, 40 41.2 C 42.8 40.4, 46.2 41.2, 47.8 44.2 C 45.2 44.6, 42.6 44.2, 40 43.4 C 37.4 44.2, 34.8 44.6, 32.2 44.2 Z" fill="#f1f5f9" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#e4b090" />
      {/* Óculos browline (barra superior preta espessa + aro inferior metálico fino) */}
      <line x1="24.2" y1="33.2" x2="27" y2="33.2" stroke="#18181b" strokeWidth="1.7" />
      <line x1="55.8" y1="33.2" x2="53" y2="33.2" stroke="#18181b" strokeWidth="1.7" />
      <rect x="27.2" y="31.4" width="10.6" height="6.6" rx="1.6" fill="#ffffff" fillOpacity="0.24" stroke="#94a3b8" strokeWidth="1.1" />
      <rect x="42.2" y="31.4" width="10.6" height="6.6" rx="1.6" fill="#ffffff" fillOpacity="0.24" stroke="#94a3b8" strokeWidth="1.1" />
      <path d="M 26.8 31.6 Q 32.5 30.2 38 31.8" fill="none" stroke="#18181b" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M 42 31.8 Q 47.5 30.2 53.2 31.6" fill="none" stroke="#18181b" strokeWidth="2.1" strokeLinecap="round" />
      <line x1="37.8" y1="32.4" x2="42.2" y2="32.4" stroke="#64748b" strokeWidth="1.3" />
    </AvatarFrame>
  );
}

/* 11. Guilherme Estevão: pele bronzeada média, cabelo bem curto preto, bigode fino e cavanhaque no queixo, corrente prateada, camiseta listrada branca/marinho */
function GuilhermeEstevaoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="guilherme_estevao" label="Guilherme Estevão" bgColor="#cde0cd">
      <TorsoBase shirtColor="#f8fafc" neckColor="#b77d59" shadowColor="#9c6443" />
      {/* Listras horizontais marinho e vermelha na camiseta */}
      <rect x="12" y="65" width="56" height="3.2" fill="#1e3a8a" />
      <rect x="11" y="71.5" width="58" height="2.4" fill="#dc2626" />
      <path d="M 31 54.8 C 34.5 62, 45.5 62, 49 54.8" fill="none" stroke="#cbd5e1" strokeWidth="1.8" />
      {/* Corrente prateada fina com pingente */}
      <path d="M 33 55 Q 40 65.5 47 55" fill="none" stroke="#cbd5e1" strokeWidth="1.1" />
      <circle cx="40" cy="61.5" r="1.4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.6" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#be835e" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#be835e" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#c88d68" />
      {/* Cabelo preto bem curto (buzzcut/fade limpo) */}
      <path d="M 25 31 C 24.8 20, 30.2 14.5, 40 14.5 C 49.8 14.5, 55.2 20, 55 31 L 53.8 31 C 53.4 25.2, 51.4 21, 47.5 20 C 43 19.2, 37 19.2, 32.5 20 C 28.6 21, 26.6 25.2, 26.2 31 Z" fill="#1b1715" />
      {/* Bigode fino e cavanhaque discreto no queixo */}
      <path d="M 33.4 43.8 Q 40 41.2 46.6 43.8 Q 40 43.4 33.4 43.8 Z" fill="#1b1715" />
      <path d="M 36.2 48.8 C 37.8 48.2, 42.2 48.2, 43.8 48.8 C 43.2 51.8, 41.8 53, 40 53 C 38.2 53, 36.8 51.8, 36.2 48.8 Z" fill="#1b1715" />
    </AvatarFrame>
  );
}

/* 12. Antônio Gonzaga: pele marrom média, boné bege para trás c/ cabelo cacheado preto na frente, barba cheia preta, camisa aberta clara */
function AntonioGonzagaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="antonio_gonzaga" label="Antônio Gonzaga" bgColor="#c4d5eb">
      <TorsoBase shirtColor="#e0ecfa" neckColor="#965e3e" shadowColor="#7b492e" />
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#ffffff" stroke="#93c5fd" strokeWidth="0.9" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#ffffff" stroke="#93c5fd" strokeWidth="0.9" />
      <path d="M 33.5 55 Q 40 65 46.5 55" fill="none" stroke="#cbd5e1" strokeWidth="1" />
      <ellipse cx="23.8" cy="37.2" rx="3" ry="4.6" fill="#9c6343" />
      <ellipse cx="56.2" cy="37.2" rx="3" ry="4.6" fill="#9c6343" />
      {/* Boné bege/caramelo virado para trás (copa + fecho traseiro visível no topo da testa) */}
      <path d="M 22.8 29 C 22.6 16.5, 29.5 11, 40 11 C 50.5 11, 57.4 16.5, 57.2 29 Z" fill="#c9a67d" />
      <path d="M 25.5 19 L 54.5 19" stroke="#b0895e" strokeWidth="1" opacity="0.7" />
      <path d="M 25 35 C 25 22, 31 16.8, 40 16.8 C 49 16.8, 55 22, 55 35 C 55 45.8, 48.5 53.4, 40 53.4 C 31.5 53.4, 25 45.8, 25 35 Z" fill="#a56a49" />
      {/* Abertura traseira do boné e aba virada para trás na testa */}
      <path d="M 32.5 22 C 32.5 17.5, 47.5 17.5, 47.5 22 Z" fill="#b38c62" />
      <rect x="33.5" y="21.2" width="13" height="2.8" rx="1.4" fill="#8f6b46" />
      {/* Cabelo preto cacheado aparecendo na frente abaixo do boné */}
      <circle cx="29.5" cy="23.5" r="2.5" fill="#1b1614" />
      <circle cx="34.5" cy="22.8" r="2.7" fill="#1b1614" />
      <circle cx="40" cy="22.6" r="2.8" fill="#1b1614" />
      <circle cx="45.5" cy="22.8" r="2.7" fill="#1b1614" />
      <circle cx="50.5" cy="23.5" r="2.5" fill="#1b1614" />
      {/* Barba cheia preta curta aparada */}
      <path d="M 25.2 38.8 C 26 48, 32.2 53.8, 40 53.8 C 47.8 53.8, 54 48, 54.8 38.8 C 52.8 42.2, 50.8 45, 48 46.6 C 45.4 48, 42.6 48.6, 40 48.6 C 37.4 48.6, 34.6 48, 32 46.6 C 29.2 45, 27.2 42.2, 25.2 38.8 Z" fill="#1b1614" />
      <path d="M 32.4 44.2 C 34 41.2, 37.2 40.4, 40 41.2 C 42.8 40.4, 46 41.2, 47.6 44.2 C 45 44.6, 42.4 44.2, 40 43.4 C 37.6 44.2, 35 44.6, 32.4 44.2 Z" fill="#1b1614" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#9a6040" />
    </AvatarFrame>
  );
}

/* 13. Renato Esteves: pele bronzeada, cabelo raspado platinado/branco, barba escura cheia curta, guias brancas e camiseta verde Império Serrano */
function RenatoEstevesPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="renato_esteves" label="Renato Esteves" bgColor="#bfe0c4">
      <TorsoBase shirtColor="#15803d" neckColor="#c88d68" shadowColor="#ae7451" />
      <path d="M 30.8 54.8 C 34.2 62, 45.8 62, 49.2 54.8" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      {/* Guias / colar de contas brancas */}
      <path d="M 32.5 55 Q 40 65.5 47.5 55" fill="none" stroke="#ffffff" strokeWidth="1.7" strokeDasharray="1.8 1.2" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#cd916c" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#cd916c" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#d89b75" />
      {/* Cabelo bem curto platinado/loiro-prateado */}
      <path d="M 24.8 31.5 C 24.6 20, 30 14.2, 40 14.2 C 50 14.2, 55.4 20, 55.2 31.5 L 53.8 31.5 C 53.4 25.5, 51.4 21.8, 48 20.8 C 44.5 20, 42.5 21.6, 40 21.6 C 37.5 21.6, 35.5 20, 32 20.8 C 28.6 21.8, 26.6 25.5, 26.2 31.5 Z" fill="#ecece8" stroke="#d4d4ce" strokeWidth="0.6" />
      {/* Barba curta cheia escura em contraste com o cabelo claro */}
      <path d="M 25.2 38.5 C 26 47.8, 32.2 53.6, 40 53.6 C 47.8 53.6, 54 47.8, 54.8 38.5 C 52.8 42.2, 50.8 45, 48 46.6 C 45.4 48, 42.6 48.6, 40 48.6 C 37.4 48.6, 34.6 48, 32 46.6 C 29.2 45, 27.2 42.2, 25.2 38.5 Z" fill="#27211d" />
      <path d="M 32.2 44.2 C 33.8 41.2, 37.2 40.4, 40 41.2 C 42.8 40.4, 46.2 41.2, 47.8 44.2 C 45.2 44.6, 42.6 44.2, 40 43.4 C 37.4 44.2, 34.8 44.6, 32.2 44.2 Z" fill="#27211d" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#c98c68" />
    </AvatarFrame>
  );
}

/* 14. Lucas Milato: pele clara, cabelo escuro curto volumoso no topo, barba cheia média escura, camiseta vermelha UPM */
function LucasMilatoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="lucas_milato" label="Lucas Milato" bgColor="#ecc8c4">
      <TorsoBase shirtColor="#dc2626" neckColor="#e3af8e" shadowColor="#c99372" />
      <path d="M 30.8 54.8 C 34.2 62, 45.8 62, 49.2 54.8" fill="none" stroke="#991b1b" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="24" cy="36.8" rx="2.9" ry="4.5" fill="#e6b292" />
      <ellipse cx="56" cy="36.8" rx="2.9" ry="4.5" fill="#e6b292" />
      <path d="M 25.2 34.5 C 25.2 21.5, 31 16, 40 16 C 49 16, 54.8 21.5, 54.8 34.5 C 54.8 45.2, 48.4 52.8, 40 52.8 C 31.6 52.8, 25.2 45.2, 25.2 34.5 Z" fill="#f2bfa0" />
      {/* Cabelo curto escuro mais cheio/texturizado no topo */}
      <path d="M 24.4 33 C 23.6 22, 27.8 12.8, 39.5 11.8 C 50.8 11.2, 56.2 20, 55.6 33 L 53.6 33.2 C 53.2 26.2, 51.4 21.8, 47.8 20.5 C 44 19.2, 36.2 19.2, 32 20.6 C 28.4 21.8, 26.8 26.2, 26.4 33.2 Z" fill="#241c18" />
      {/* Barba cheia média escura e bigode */}
      <path d="M 25.4 38.2 C 26 48.2, 32.2 54.4, 40 54.4 C 47.8 54.4, 54 48.2, 54.6 38.2 C 52.8 42, 50.6 44.8, 47.8 46.4 C 45.2 47.8, 42.6 48.4, 40 48.4 C 37.4 48.4, 34.8 47.8, 32.2 46.4 C 29.4 44.8, 27.2 42, 25.4 38.2 Z" fill="#241c18" />
      <path d="M 32.2 44.2 C 33.8 41.2, 37.2 40.4, 40 41.2 C 42.8 40.4, 46.2 41.2, 47.8 44.2 C 45.2 44.6, 42.6 44.2, 40 43.4 C 37.4 44.2, 34.8 44.6, 32.2 44.2 Z" fill="#241c18" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#e3af8e" />
    </AvatarFrame>
  );
}

/* 15. Joãosinho Trinta: pele bronzeada clara, cabelo médio ondulado volumoso prateado/grisalho, rosto liso, camisa branca gola aberta */
function JoaosinhoTrintaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="joaosinho_trinta" label="Joãosinho Trinta" bgColor="#d8cef0">
      <TorsoBase shirtColor="#ffffff" neckColor="#d69873" shadowColor="#ba7d58" />
      <path d="M 31 54.5 L 36.5 64 L 27.5 61 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.9" />
      <path d="M 49 54.5 L 43.5 64 L 52.5 61 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.9" />
      <line x1="40" y1="63.5" x2="40" y2="80" stroke="#e2e8f0" strokeWidth="1" />
      {/* Volume posterior dos cachos/ondas prateadas */}
      <path d="M 22 36 C 20 23, 26.5 11, 40 11 C 53.5 11, 60 23, 58 36 C 58 41, 55.5 44, 53 45 L 27 45 C 24.5 44, 22 41, 22 36 Z" fill="#c3c8d0" />
      <ellipse cx="24" cy="37.2" rx="2.9" ry="4.5" fill="#d99d79" />
      <ellipse cx="56" cy="37.2" rx="2.9" ry="4.5" fill="#d99d79" />
      <path d="M 25.2 35 C 25.2 21.5, 31 16, 40 16 C 49 16, 54.8 21.5, 54.8 35 C 54.8 45.8, 48.5 53.2, 40 53.2 C 31.5 53.2, 25.2 45.8, 25.2 35 Z" fill="#e3a782" />
      {/* Cabelo prateado ondulado e volumoso repartido para trás */}
      <path d="M 23.2 34 C 21.5 22.5, 27 11.5, 40 11 C 53 11.5, 58.5 22.5, 56.8 34 C 55.2 27.8, 53 23.2, 49.5 21.5 C 45.5 19.6, 42.5 21, 39 20 C 35 19, 30.5 20.5, 27.5 24.2 C 25.2 27, 24.4 30.5, 23.2 34 Z" fill="#d5d9e0" />
      <path d="M 28.5 16.5 C 34 13.8, 45.5 13.8, 51 16.8" fill="none" stroke="#f1f5f9" strokeWidth="1.6" strokeLinecap="round" />
    </AvatarFrame>
  );
}

/* 16. Rosa Magalhães: pele clara, cabelo castanho médio com icônica mecha magenta/vermelha lateral, óculos no alto da cabeça, blusa preta + xale xadrez */
function RosaMagalhaesPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="rosa_magalhaes" label="Rosa Magalhães" bgColor="#ebd0e2">
      {/* Volume médio do cabelo castanho até os ombros */}
      <path d="M 21 35 C 19.5 18, 27.5 11.5, 40 11.5 C 52.5 11.5, 60.5 18, 59 35 C 60 47, 58 58, 54.5 64 L 25.5 64 C 22 58, 20 47, 21 35 Z" fill="#271f1c" />
      {/* Ombros e blusa preta */}
      <path d="M 11 80 L 14 65 C 15.5 59, 24 56, 32 55 L 48 55 C 56 56, 64.5 59, 66 65 L 69 80 Z" fill="#1e2024" />
      <path d="M 34 49 L 46 49 L 47 58 C 44 62.5, 36 62.5, 33 58 Z" fill="#e4b090" />
      {/* Xale/cachecol estampado nos ombros */}
      <path d="M 22 57.5 Q 40 69.5 58 57.5 L 55 68 Q 40 76 25 68 Z" fill="#9d174d" />
      <path d="M 26 60.5 L 54 60.5 M 29 65 L 51 65" stroke="#fbcfe8" strokeWidth="1.1" strokeDasharray="3 2.5" />
      <path d="M 35 56 Q 40 62 45 56" fill="none" stroke="#e2e8f0" strokeWidth="0.9" />
      {/* Orelhas */}
      <ellipse cx="25.2" cy="37" rx="2.7" ry="4.2" fill="#e7b495" />
      <ellipse cx="54.8" cy="37" rx="2.7" ry="4.2" fill="#e7b495" />
      {/* Rosto feminino */}
      <path d="M 26.2 34.5 C 26.2 22.5, 31.8 17, 40 17 C 48.2 17, 53.8 22.5, 53.8 34.5 C 53.8 44.8, 47.6 52.2, 40 52.2 C 32.4 52.2, 26.2 44.8, 26.2 34.5 Z" fill="#f2c2a4" />
      {/* Cabelo castanho-escuro com mecha vermelha/magenta frontal lateral */}
      <path d="M 23.5 36 C 23 20.5, 29.5 12.5, 40 12.5 C 50.5 12.5, 57 20.5, 56.5 36 C 54.5 29, 52.5 23, 47.5 20.8 C 43 19, 36 19.5, 31.5 22 C 27.5 24.5, 25 30, 23.5 36 Z" fill="#271f1c" />
      {/* Icônica mecha tingida vermelho-magenta no lado esquerdo da franja */}
      <path d="M 24.8 35 C 25.4 25.5, 29.5 19.2, 36 18.8 C 33.5 21.8, 30.2 26.5, 28.4 36 Z" fill="#db2777" />
      {/* Óculos apoiados no alto da cabeça como tiara (assinatura da Rosa Magalhães) */}
      <g>
        <rect x="29" y="13.5" width="9.5" height="5.2" rx="1.8" fill="#18181b" fillOpacity="0.45" stroke="#18181b" strokeWidth="1.5" />
        <rect x="41.5" y="13.5" width="9.5" height="5.2" rx="1.8" fill="#18181b" fillOpacity="0.45" stroke="#18181b" strokeWidth="1.5" />
        <line x1="38.5" y1="15.8" x2="41.5" y2="15.8" stroke="#18181b" strokeWidth="1.5" />
      </g>
    </AvatarFrame>
  );
}

/* 17. Fernando Pinto: pele bronzeada quente, cabelo curto bem cacheado/encaracolado escuro, rosto liso, camisa estampada azul-petróleo aberta */
function FernandoPintoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="fernando_pinto" label="Fernando Pinto" bgColor="#d3e8d4">
      <TorsoBase shirtColor="#0f766e" neckColor="#d2926b" shadowColor="#b87852" />
      <path d="M 31 54.5 L 36.8 64 L 27.5 61 Z" fill="#14b8a6" stroke="#0d5d57" strokeWidth="0.8" />
      <path d="M 49 54.5 L 43.2 64 L 52.5 61 Z" fill="#14b8a6" stroke="#0d5d57" strokeWidth="0.8" />
      <circle cx="24" cy="67" r="2.2" fill="#facc15" opacity="0.7" />
      <circle cx="56" cy="69" r="2" fill="#facc15" opacity="0.7" />
      <ellipse cx="23.8" cy="37" rx="3" ry="4.5" fill="#d5956e" />
      <ellipse cx="56.2" cy="37" rx="3" ry="4.5" fill="#d5956e" />
      <path d="M 25 35 C 25 22, 31 16.5, 40 16.5 C 49 16.5, 55 22, 55 35 C 55 45.8, 48.5 53.2, 40 53.2 C 31.5 53.2, 25 45.8, 25 35 Z" fill="#dfa078" />
      {/* Cachos curtos e fechados em toda a coroa */}
      <g fill="#221915">
        <circle cx="26.5" cy="28" r="4.2" />
        <circle cx="29" cy="21" r="4.6" />
        <circle cx="34" cy="16.5" r="4.8" />
        <circle cx="40" cy="15.2" r="5" />
        <circle cx="46" cy="16.5" r="4.8" />
        <circle cx="51" cy="21" r="4.6" />
        <circle cx="53.5" cy="28" r="4.2" />
        <circle cx="34" cy="21" r="3.8" />
        <circle cx="40" cy="20" r="4" />
        <circle cx="46" cy="21" r="3.8" />
      </g>
    </AvatarFrame>
  );
}

export const CARNAVALESCOS_PICTOGRAMS = {
  'leandro vieira': LeandroVieiraPictogram,
  'paulo barros': PauloBarrosPictogram,
  'tarcisio zanon': TarcisioZanonPictogram,
  'joao vitor araujo': JoaoVitorAraujoPictogram,
  'gabriel haddad e leonardo bora': GabrielHaddadELeonardoBoraPictogram,
  'edson pereira': EdsonPereiraPictogram,
  'alexandre louzada': AlexandreLouzadaPictogram,
  'jack vasconcelos': JackVasconcelosPictogram,
  'marcus ferreira': MarcusFerreiraPictogram,
  'mauro quintaes': MauroQuintaesPictogram,
  'guilherme estevao': GuilhermeEstevaoPictogram,
  'antonio gonzaga': AntonioGonzagaPictogram,
  'renato esteves': RenatoEstevesPictogram,
  'lucas milato': LucasMilatoPictogram,
  'joaosinho trinta': JoaosinhoTrintaPictogram,
  'rosa magalhaes': RosaMagalhaesPictogram,
  'fernando pinto': FernandoPintoPictogram
};
