import React from 'react';

/**
 * Moldura padrão flat-design circular (sem rosto, com meia-sombra vertical na metade direita)
 * compartilhada por todos os pictogramas dos coreógrafos.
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

/* 1. Jorge Teixeira e Saulo Finelon (DUO) */
function JorgeTeixeiraESauloFinelonPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="jorge_saulo" label="Jorge Teixeira e Saulo Finelon" bgColor="#c7dfcc">
      {/* === ESQUERDA: Jorge Teixeira (pele oliva, cabelo curto escuro ondulado c/ entradas leves, barba curta escura, camisa branca e gravata preta/verde-limão) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#f8fafc" />
        {/* Gravata fina preta com listra verde-limão */}
        <polygon points="22.3,57 25.3,57 26.2,78 21.4,78" fill="#18181b" />
        <line x1="22.2" y1="64" x2="25.5" y2="66.5" stroke="#84cc16" strokeWidth="1.4" />
        <line x1="21.9" y1="70" x2="25.8" y2="72.5" stroke="#84cc16" strokeWidth="1.4" />
        <path d="M 19 55.5 L 22.8 60.5 L 16.5 59 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.6" />
        <path d="M 28.6 55.5 L 24.8 60.5 L 31.1 59 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.6" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#c28660" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#cb906a" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#cb906a" />
        {/* Rosto */}
        <path d="M 13.8 33.5 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.5 C 33.8 42.2, 29.4 48.5, 23.8 48.5 C 18.2 48.5, 13.8 42.2, 13.8 33.5 Z" fill="#d69b75" />
        {/* Cabelo curto escuro com leve recuo nas têmporas */}
        <path d="M 13.6 31.5 C 13.2 22.8, 17 17.5, 23.8 17.5 C 30.6 17.5, 34.4 22.8, 34 31.5 L 32.5 31.8 C 32.2 26.2, 30.8 23, 28.2 22 C 25.6 21.2, 25 23, 23.8 23 C 22.6 23, 22 21.2, 19.4 22 C 16.8 23, 15.4 26.2, 15.1 31.8 Z" fill="#221b18" />
        {/* Barba curta e bigode */}
        <path d="M 14.2 37.8 C 14.8 44.8, 18.8 49, 23.8 49 C 28.8 49, 32.8 44.8, 33.4 37.8 C 31.8 41, 29.6 43.2, 26.8 44 C 25 44.5, 22.6 44.5, 20.8 44 C 18 43.2, 15.8 41, 14.2 37.8 Z" fill="#221b18" />
        <path d="M 18.8 42.2 Q 23.8 40 28.8 42.2 Q 23.8 41.8 18.8 42.2 Z" fill="#221b18" />
      </g>

      {/* === DIREITA: Saulo Finelon (pele clara, cabelo castanho-claro/loiro-escuro penteado para trás c/ testa alta, rosto liso, camisa branca, suspensórios e gravata borboleta) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#f8fafc" />
        {/* Suspensórios pretos */}
        <line x1="47.5" y1="56.5" x2="46.5" y2="80" stroke="#18181b" strokeWidth="2.4" />
        <line x1="64.5" y1="56.5" x2="65.5" y2="80" stroke="#18181b" strokeWidth="2.4" />
        {/* Gravata borboleta preta e verde-limão */}
        <polygon points="51.2,57.2 56,59.4 51.2,61.6" fill="#18181b" />
        <polygon points="60.8,57.2 56,59.4 60.8,61.6" fill="#18181b" />
        <circle cx="56" cy="59.4" r="1.4" fill="#84cc16" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#e2ae8d" />
        <ellipse cx="45.6" cy="34.5" rx="1.8" ry="3.2" fill="#e6b494" />
        <ellipse cx="66.8" cy="34.5" rx="1.8" ry="3.2" fill="#e6b494" />
        {/* Rosto */}
        <path d="M 46.2 33.8 C 46.2 23.2, 50.2 19.2, 56.2 19.2 C 62.2 19.2, 66.2 23.2, 66.2 33.8 C 66.2 42.5, 61.8 48.8, 56.2 48.8 C 50.6 48.8, 46.2 42.5, 46.2 33.8 Z" fill="#f2c2a3" />
        {/* Cabelo castanho-claro penteado para trás com testa alta */}
        <path d="M 46 31.8 C 45.6 22.8, 49.4 17.4, 56.2 17.4 C 63 17.4, 66.8 22.8, 66.4 31.8 L 64.8 32 C 64.5 26.2, 63 22.8, 60.4 22 C 58 21.3, 57.2 23.2, 56.2 23.2 C 55.2 23.2, 54.4 21.3, 52 22 C 49.4 22.8, 47.9 26.2, 47.6 32 Z" fill="#8c6943" />
      </g>
    </AvatarFrame>
  );
}

/* 2. Hélio Bejani e Beth Bejani (DUO) */
function HelioBejaniEBethBejaniPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="helio_beth" label="Hélio Bejani e Beth Bejani" bgColor="#d4dceb">
      {/* === ESQUERDA: Hélio Bejani (pele clara, cabelo prateado/grisalho repartido de lado, sobrancelhas grisalhas espessas, rosto liso, camisa branca) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#ffffff" />
        <path d="M 19 55.5 L 23.8 62.5 L 15.8 60 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.7" />
        <path d="M 28.6 55.5 L 23.8 62.5 L 31.8 60 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.7" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#dfa887" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#e5b090" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#e5b090" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#f0be9f" />
        {/* Cabelo prata/grisalho liso repartido de lado */}
        <path d="M 13.5 31.5 C 13.2 21.8, 17.4 16.8, 24.2 16.8 C 30.8 16.8, 34.4 21.8, 34 31.5 L 32.4 31.5 C 32 25.8, 30 22.8, 26.8 22.4 C 24 22.2, 21.2 23.2, 18.2 24.2 C 16 25, 15.2 27.8, 15 31.5 Z" fill="#a1a8b0" />
        <path d="M 16.5 19.2 C 20.5 17.5, 27 17.5, 31 19.4" fill="none" stroke="#cbd5e1" strokeWidth="1.2" strokeLinecap="round" />
        {/* Sobrancelhas grisalhas espessas */}
        <path d="M 16.8 30.5 Q 19.2 29.4 21.8 30.4" fill="none" stroke="#717882" strokeWidth="1.35" strokeLinecap="round" />
        <path d="M 30.8 30.5 Q 28.4 29.4 25.8 30.4" fill="none" stroke="#717882" strokeWidth="1.35" strokeLinecap="round" />
      </g>

      {/* === DIREITA: Beth Bejani (cabelo longo ondulado castanho médio com mechas acobreadas, brincos e colar dourados, blusa branca V) === */}
      <g>
        {/* Volume longo do cabelo atrás dos ombros */}
        <path d="M 43 32 C 42 20.5, 48 15.8, 56 15.8 C 64 15.8, 70 20.5, 69 32 C 70.5 44, 68.5 58, 65 66 L 47 66 C 43.5 58, 41.5 44, 43 32 Z" fill="#5a3a26" />
        {/* Reflexos ondulados castanhos mais claros */}
        <path d="M 44.5 38 C 43.8 46, 45.2 54, 47.5 60 M 67.5 38 C 68.2 46, 66.8 54, 64.5 60" fill="none" stroke="#7c5338" strokeWidth="1.6" strokeLinecap="round" />
        {/* Ombros e blusa branca decote V */}
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#ffffff" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#e2ae8d" />
        <path d="M 50.5 56 L 56 64.5 L 61.5 56" fill="#e2ae8d" stroke="#e2e8f0" strokeWidth="0.9" />
        {/* Colar dourado delicado com pingente */}
        <path d="M 52 55.8 Q 56 60.5 60 55.8" fill="none" stroke="#eab308" strokeWidth="0.9" />
        <circle cx="56" cy="58.6" r="1.2" fill="#facc15" stroke="#ca8a04" strokeWidth="0.4" />
        {/* Cabelo caindo sobre os ombros na frente */}
        <path d="M 43 44 C 42.5 52, 44 58, 46.5 63 L 49.5 62 C 47.8 56.5, 47.2 50, 47 44 Z" fill="#5a3a26" />
        <path d="M 69 44 C 69.5 52, 68 58, 65.5 63 L 62.5 62 C 64.2 56.5, 64.8 50, 65 44 Z" fill="#5a3a26" />
        {/* Orelhas + brincos pendentes dourados */}
        <circle cx="46.4" cy="36.2" r="1.4" fill="#e6b494" />
        <circle cx="65.6" cy="36.2" r="1.4" fill="#e6b494" />
        <ellipse cx="46.2" cy="40" rx="1.1" ry="2.1" fill="#facc15" stroke="#ca8a04" strokeWidth="0.5" />
        <ellipse cx="65.8" cy="40" rx="1.1" ry="2.1" fill="#facc15" stroke="#ca8a04" strokeWidth="0.5" />
        {/* Rosto */}
        <path d="M 47 34 C 47 24, 50.8 20, 56 20 C 61.2 20, 65 24, 65 34 C 65 42.2, 60.8 48.4, 56 48.4 C 51.2 48.4, 47 42.2, 47 34 Z" fill="#f2c1a2" />
        {/* Franja superior repartida levemente fora do centro */}
        <path d="M 45.2 33 C 45 22, 49.5 16.5, 56 16.5 C 62.5 16.5, 67 22, 66.8 33 C 65.2 27.5, 62.5 23, 57.5 22 C 55.2 21.5, 53.6 20.4, 52.8 19.6 C 51.6 21.5, 49 23.2, 47 26.5 Z" fill="#5a3a26" />
      </g>
    </AvatarFrame>
  );
}

/* 3. Marcelo Misailidis (SOLO) */
function MarceloMisailidisPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="marcelo_misailidis" label="Marcelo Misailidis" bgColor="#f0dfb8">
      <TorsoBase shirtColor="#16a34a" neckColor="#e0a988" shadowColor="#c68d6c" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#14532d" strokeWidth="2.1" strokeLinecap="round" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#e5b090" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#e5b090" />
      {/* Rosto quadrado/ovalado maduro, sem barba */}
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.8 53, 40 53 C 31.2 53, 25 45.5, 25 34.5 Z" fill="#f1bfa0" />
      {/* Cabelo curto grisalho sal-e-pimenta ondulado com volume no topo */}
      <path d="M 24.4 33 C 23.5 21, 27.8 12.2, 40 12.2 C 52.2 12.2, 56.5 21, 55.6 33 L 53.8 33.2 C 53.4 26, 51.2 21.2, 47.4 19.8 C 43.2 18.6, 36.8 18.6, 32.6 19.8 C 28.8 21.2, 26.6 26, 26.2 33.2 Z" fill="#7c838d" />
      <path d="M 28.5 16.5 C 33 13.8, 38 13.5, 42 14.8 C 46 13.5, 50.5 14.5, 52.5 17" fill="none" stroke="#cbd2d9" strokeWidth="1.8" strokeLinecap="round" />
      {/* Sobrancelhas expressivas grisalho-escuras */}
      <path d="M 29.2 29.5 Q 33.2 27.8 36.6 29.4" fill="none" stroke="#4b5563" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 50.8 29.5 Q 46.8 27.8 43.4 29.4" fill="none" stroke="#4b5563" strokeWidth="1.5" strokeLinecap="round" />
    </AvatarFrame>
  );
}

/* 4. Priscilla Mota e Rodrigo Negri (DUO) */
function PriscillaMotaERodrigoNegriPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="priscilla_rodrigo" label="Priscilla Mota e Rodrigo Negri" bgColor="#f2c8c8">
      {/* === ESQUERDA: Priscilla Mota (cabelo longo castanho médio, brincos pequenos, blazer vermelho Viradouro) === */}
      <g>
        <path d="M 11 32 C 10 20.5, 16 15.8, 24 15.8 C 32 15.8, 38 20.5, 37 32 C 38.5 44, 36.5 58, 33 66 L 15 66 C 11.5 58, 9.5 44, 11 32 Z" fill="#6b4428" />
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#dc2626" />
        {/* Blusa interna preta */}
        <polygon points="18.5,56 29.5,56 24,66" fill="#18181b" />
        <rect x="20" y="48.5" width="8" height="8" rx="3" fill="#e2ae8d" />
        <path d="M 11.2 44 C 10.8 52, 12.2 58, 14.6 63 L 17.4 62 C 15.8 56.5, 15.2 50, 15 44 Z" fill="#6b4428" />
        <path d="M 36.8 44 C 37.2 52, 35.8 58, 33.4 63 L 30.6 62 C 32.2 56.5, 32.8 50, 33 44 Z" fill="#6b4428" />
        <circle cx="14.4" cy="37.2" r="1.1" fill="#fde047" />
        <circle cx="33.6" cy="37.2" r="1.1" fill="#fde047" />
        <path d="M 14.8 34 C 14.8 24, 18.8 20, 24 20 C 29.2 20, 33.2 24, 33.2 34 C 33.2 42.2, 28.8 48.4, 24 48.4 C 19.2 48.4, 14.8 42.2, 14.8 34 Z" fill="#f2c0a1" />
        {/* Franja repartida suavemente */}
        <path d="M 13.2 33 C 13 22, 17.5 16.5, 24 16.5 C 30.5 16.5, 35 22, 34.8 33 C 33.2 27.2, 30.5 22.8, 25.5 21.8 C 23.2 21.4, 21.6 20.4, 20.8 19.6 C 19.6 21.5, 17 23.2, 15 26.5 Z" fill="#6b4428" />
      </g>

      {/* === DIREITA: Rodrigo Negri (cabelo curto castanho-escuro c/ testa alta/entradas, barba cheia curta bem aparada, camisa vermelha e branca) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#dc2626" />
        <path d="M 48 56 L 56 64 L 64 56 Z" fill="#ffffff" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#dfa887" />
        <ellipse cx="45.6" cy="34.5" rx="1.8" ry="3.2" fill="#e5b090" />
        <ellipse cx="66.8" cy="34.5" rx="1.8" ry="3.2" fill="#e5b090" />
        <path d="M 46.2 33.8 C 46.2 23.2, 50.2 19.2, 56.2 19.2 C 62.2 19.2, 66.2 23.2, 66.2 33.8 C 66.2 42.5, 61.8 48.8, 56.2 48.8 C 50.6 48.8, 46.2 42.5, 46.2 33.8 Z" fill="#efb999" />
        {/* Cabelo curto castanho-escuro com entradas leves */}
        <path d="M 46 31.5 C 45.6 22.5, 49.4 17.5, 56.2 17.5 C 63 17.5, 66.8 22.5, 66.4 31.5 L 64.8 31.8 C 64.5 26.2, 63 23.2, 60.4 22.2 C 58 21.4, 57.2 23.4, 56.2 23.4 C 55.2 23.4, 54.4 21.4, 52 22.2 C 49.4 23.2, 47.9 26.2, 47.6 31.8 Z" fill="#2c201b" />
        {/* Barba aparada curta e bigode */}
        <path d="M 46.6 38 C 47.2 44.8, 51.2 49, 56.2 49 C 61.2 49, 65.2 44.8, 65.8 38 C 64.2 41.2, 62 43.2, 59.2 44 C 57.4 44.5, 55 44.5, 53.2 44 C 50.4 43.2, 48.2 41.2, 46.6 38 Z" fill="#2c201b" />
        <path d="M 51.2 42.2 Q 56.2 40 61.2 42.2 Q 56.2 41.8 51.2 42.2 Z" fill="#2c201b" />
      </g>
    </AvatarFrame>
  );
}

/* 5. Leo Senna e Kelly Tentes (DUO — retratos reais de Leo Senna e sua parceira Kelly Siqueira) */
function LeoSennaEKellyTentesPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="leo_kelly" label="Leo Senna e Kelly Tentes" bgColor="#bcd4ea">
      {/* === ESQUERDA: Leo Senna (pele oliva clara, cabelo cacheado/ondulado preto volumoso, rosto liso, camisa branca gola aberta com cordão preto) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#ffffff" />
        <path d="M 19 55.5 L 24 64 L 29 55.5" fill="#2563eb" opacity="0.2" />
        <path d="M 18.5 55.8 Q 24 63.2 29.5 55.8" fill="none" stroke="#18181b" strokeWidth="1.1" />
        <circle cx="24" cy="60.4" r="1.2" fill="#18181b" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#d39671" />
        {/* Cabelo preto cacheado volumoso atrás/topo */}
        <circle cx="14.5" cy="27.5" r="4.5" fill="#1c1816" />
        <circle cx="18" cy="21" r="5" fill="#1c1816" />
        <circle cx="24" cy="18.8" r="5.2" fill="#1c1816" />
        <circle cx="30" cy="21" r="4.8" fill="#1c1816" />
        <circle cx="33" cy="27.5" r="4.2" fill="#1c1816" />
        <path d="M 13.8 34 C 13.8 24, 18 20, 23.8 20 C 29.6 20, 33.8 24, 33.8 34 C 33.8 42.5, 29.4 48.6, 23.8 48.6 C 18.2 48.6, 13.8 42.5, 13.8 34 Z" fill="#e6ad89" />
        {/* Cachos na testa e sobrancelhas escuras grossas */}
        <path d="M 14 31 C 14.8 24.8, 19.2 21.8, 23.8 22.2 C 28.4 21.8, 32.8 24.8, 33.6 31 C 31.8 27.5, 28.2 25.5, 23.8 26 C 19.4 25.5, 15.8 27.5, 14 31 Z" fill="#1c1816" />
        <path d="M 17.2 31 Q 19.4 29.8 21.8 31" fill="none" stroke="#1c1816" strokeWidth="1.35" strokeLinecap="round" />
        <path d="M 30.4 31 Q 28.2 29.8 25.8 31" fill="none" stroke="#1c1816" strokeWidth="1.35" strokeLinecap="round" />
      </g>

      {/* === DIREITA: Kelly Siqueira ("Kelly Tentes", cabelo longo ondulado loiro-escuro/dourado, brincos pendentes, blazer branco c/ lapela dourada) === */}
      <g>
        <path d="M 43 32 C 42 20.5, 48 15.8, 56 15.8 C 64 15.8, 70 20.5, 69 32 C 70.5 44, 68.5 58, 65 66 L 47 66 C 43.5 58, 41.5 44, 43 32 Z" fill="#c79a52" />
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#ffffff" />
        {/* Lapela dourada de paetês e topo preto */}
        <polygon points="50.5,56 56,67 61.5,56" fill="#18181b" />
        <path d="M 49.5 56 L 54.5 67 L 47 62 Z" fill="#eab308" />
        <path d="M 62.5 56 L 57.5 67 L 65 62 Z" fill="#eab308" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#e1ad8c" />
        <path d="M 43 44 C 42.5 52, 44 58, 46.5 63 L 49.5 62 C 47.8 56.5, 47.2 50, 47 44 Z" fill="#c79a52" />
        <path d="M 69 44 C 69.5 52, 68 58, 65.5 63 L 62.5 62 C 64.2 56.5, 64.8 50, 65 44 Z" fill="#c79a52" />
        <ellipse cx="46.2" cy="39.5" rx="1" ry="1.9" fill="#facc15" />
        <ellipse cx="65.8" cy="39.5" rx="1" ry="1.9" fill="#facc15" />
        <path d="M 47 34 C 47 24, 50.8 20, 56 20 C 61.2 20, 65 24, 65 34 C 65 42.2, 60.8 48.4, 56 48.4 C 51.2 48.4, 47 42.2, 47 34 Z" fill="#f1c1a2" />
        <path d="M 45.2 33 C 45 22, 49.5 16.5, 56 16.5 C 62.5 16.5, 67 22, 66.8 33 C 65.2 27.5, 62.5 23, 57.5 22 C 55.2 21.5, 53.6 20.4, 52.8 19.6 C 51.6 21.5, 49 23.2, 47 26.5 Z" fill="#c79a52" />
      </g>
    </AvatarFrame>
  );
}

/* 6. Karina Dias e Lucas Maciel (DUO) */
function KarinaDiasELucasMacielPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="karina_lucas" label="Karina Dias e Lucas Maciel" bgColor="#e8c7dc">
      {/* === ESQUERDA: Karina Dias (cabelo loiro dourado longo liso c/ raiz levemente mais escura, brincos pequenos, top rosa) === */}
      <g>
        <path d="M 11 32 C 10 20.5, 16 15.8, 24 15.8 C 32 15.8, 38 20.5, 37 32 C 38.5 44, 36.5 58, 33 66 L 15 66 C 11.5 58, 9.5 44, 11 32 Z" fill="#dfc070" />
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#ec4899" />
        <rect x="20" y="48.5" width="8" height="8" rx="3" fill="#e2ae8d" />
        <path d="M 11.2 44 C 10.8 52, 12.2 58, 14.6 63 L 17.4 62 C 15.8 56.5, 15.2 50, 15 44 Z" fill="#dfc070" />
        <path d="M 36.8 44 C 37.2 52, 35.8 58, 33.4 63 L 30.6 62 C 32.2 56.5, 32.8 50, 33 44 Z" fill="#dfc070" />
        <circle cx="14.4" cy="36.8" r="1.1" fill="#f8fafc" />
        <circle cx="33.6" cy="36.8" r="1.1" fill="#f8fafc" />
        <path d="M 14.8 34 C 14.8 24, 18.8 20, 24 20 C 29.2 20, 33.2 24, 33.2 34 C 33.2 42.2, 28.8 48.4, 24 48.4 C 19.2 48.4, 14.8 42.2, 14.8 34 Z" fill="#f2c2a3" />
        {/* Franja loira com leve sombra da raiz */}
        <path d="M 13.2 33 C 13 22, 17.5 16.5, 24 16.5 C 30.5 16.5, 35 22, 34.8 33 C 33.2 27.2, 30.5 22.8, 25.5 21.8 C 23.2 21.4, 21.6 20.4, 20.8 19.6 C 19.6 21.5, 17 23.2, 15 26.5 Z" fill="#dfc070" />
        <path d="M 17.5 19.2 C 21 17.2, 27 17.2, 30.5 19.2" fill="none" stroke="#a68846" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* === DIREITA: Lucas Maciel (pele parda/marrom média, cabelo bem raspado preto c/ entradas leves, bigode fino e cavanhaque no queixo, camiseta verde Mangueira e correntinha) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#15803d" />
        {/* Correntinha fina prateada */}
        <path d="M 50.5 55.8 Q 56 62.5 61.5 55.8" fill="none" stroke="#e2e8f0" strokeWidth="0.9" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#9e6442" />
        <ellipse cx="45.6" cy="34.5" rx="1.8" ry="3.2" fill="#a86d4a" />
        <ellipse cx="66.8" cy="34.5" rx="1.8" ry="3.2" fill="#a86d4a" />
        <path d="M 46.2 33.8 C 46.2 23.2, 50.2 19.2, 56.2 19.2 C 62.2 19.2, 66.2 23.2, 66.2 33.8 C 66.2 42.5, 61.8 48.8, 56.2 48.8 C 50.6 48.8, 46.2 42.5, 46.2 33.8 Z" fill="#b27753" />
        {/* Cabelo bem raspado com entradas leves */}
        <path d="M 46.2 30.5 C 46 22.2, 49.8 18.2, 56.2 18.2 C 62.6 18.2, 66.4 22.2, 66.2 30.5 L 65.1 30.8 C 64.8 25.8, 63 23.2, 60.4 22.6 C 58 22, 57.2 23.6, 56.2 23.6 C 55.2 23.6, 54.4 22, 52 22.6 C 49.4 23.2, 47.6 25.8, 47.3 30.8 Z" fill="#1a1614" />
        {/* Bigode fino + cavanhaque limpo no queixo */}
        <path d="M 51.6 42.2 Q 56.2 40.4 60.8 42.2 Q 56.2 41.8 51.6 42.2 Z" fill="#1a1614" />
        <path d="M 51.8 45.8 C 52.8 48.6, 54.5 49.4, 56.2 49.4 C 57.9 49.4, 59.6 48.6, 60.6 45.8 C 59 46.8, 57.5 47.1, 56.2 47.1 C 54.9 47.1, 53.4 46.8, 51.8 45.8 Z" fill="#1a1614" />
      </g>
    </AvatarFrame>
  );
}

/* 7. Patrick Carvalho (SOLO) */
function PatrickCarvalhoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="patrick_carvalho" label="Patrick Carvalho" bgColor="#f3d2b8">
      <TorsoBase shirtColor="#dc2626" neckColor="#613723" shadowColor="#4b2919" />
      {/* Gola redonda Salgueiro branca + correntinha fina */}
      <path d="M 30.8 54.6 C 34.2 61.8, 45.8 61.8, 49.2 54.6" fill="none" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M 33.2 55.2 Q 40 64.5 46.8 55.2" fill="none" stroke="#e2e8f0" strokeWidth="1" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#673c27" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#673c27" />
      {/* Rosto pele preta/marrom-escura, sem barba */}
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#6f412b" />
      {/* Cabelo bem curto raspado (buzz cut) */}
      <path d="M 25 31.2 C 24.6 20.5, 30.2 14.8, 40 14.8 C 49.8 14.8, 55.4 20.5, 55 31.2 L 53.8 31.5 C 53.4 25.8, 51.6 22.2, 48.2 21.4 C 44.5 20.6, 42.5 22.6, 40 22.6 C 37.5 22.6, 35.5 20.6, 31.8 21.4 C 28.4 22.2, 26.6 25.8, 26.2 31.5 Z" fill="#161312" />
    </AvatarFrame>
  );
}

/* 8. Paulo Pinna (SOLO) */
function PauloPinnaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="paulo_pinna" label="Paulo Pinna" bgColor="#d4cde6">
      <TorsoBase shirtColor="#1f242b" neckColor="#d69a76" shadowColor="#bd7f5b" />
      {/* Blazer preto brilhante aberto sem camisa por baixo + corrente fina */}
      <polygon points="32,54.8 48,54.8 40,76" fill="#d69a76" />
      <path d="M 33.5 55 Q 40 65.5 46.5 55" fill="none" stroke="#e2e8f0" strokeWidth="1" />
      <path d="M 30.5 54.5 L 38 76 L 26.5 64 Z" fill="#111827" stroke="#334155" strokeWidth="0.8" />
      <path d="M 49.5 54.5 L 42 76 L 53.5 64 Z" fill="#111827" stroke="#334155" strokeWidth="0.8" />
      {/* Brilhos discretos no blazer */}
      <circle cx="23" cy="67" r="0.8" fill="#cbd5e1" opacity="0.7" />
      <circle cx="28" cy="73" r="0.8" fill="#cbd5e1" opacity="0.7" />
      <circle cx="57" cy="67" r="0.8" fill="#cbd5e1" opacity="0.7" />
      <circle cx="52" cy="73" r="0.8" fill="#cbd5e1" opacity="0.7" />
      {/* Orelhas c/ pequenos brincos + rosto */}
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#da9e7a" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#da9e7a" />
      <circle cx="23.6" cy="40.2" r="1.2" fill="#f1f5f9" />
      <circle cx="56.4" cy="40.2" r="1.2" fill="#f1f5f9" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#e5ab87" />
      {/* Cabelo curto escuro no topo com laterais em degradê */}
      <path d="M 24.8 32 C 24.4 20.5, 29.8 14, 40 14 C 50.2 14, 55.6 20.5, 55.2 32 L 53.8 32 C 53.4 25.5, 51.4 20.8, 47.6 19.6 C 43.8 18.6, 36.2 18.6, 32.4 19.6 C 28.6 20.8, 26.6 25.5, 26.2 32 Z" fill="#211b18" />
      {/* Sobrancelhas escuras espessas */}
      <path d="M 29.4 29.6 Q 33.2 28.2 36.6 29.6" fill="none" stroke="#211b18" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M 50.6 29.6 Q 46.8 28.2 43.4 29.6" fill="none" stroke="#211b18" strokeWidth="1.6" strokeLinecap="round" />
      {/* Barba curta bem aparada escura */}
      <path d="M 25.4 39 C 26.2 47.8, 32.4 53.4, 40 53.4 C 47.6 53.4, 53.8 47.8, 54.6 39 C 52.8 42.4, 50.8 45, 48 46.5 C 45.4 47.8, 42.6 48.4, 40 48.4 C 37.4 48.4, 34.6 47.8, 32 46.5 C 29.2 45, 27.2 42.4, 25.4 39 Z" fill="#211b18" />
      <path d="M 32.4 44.2 C 34 41.4, 37.2 40.6, 40 41.4 C 42.8 40.6, 46 41.4, 47.6 44.2 C 45 44.6, 42.4 44.2, 40 43.4 C 37.6 44.2, 35 44.6, 32.4 44.2 Z" fill="#211b18" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#da9e7a" />
    </AvatarFrame>
  );
}

/* 9. Sérgio Lobato (SOLO) */
function SergioLobatoPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="sergio_lobato" label="Sérgio Lobato" bgColor="#c8decb">
      <TorsoBase shirtColor="#c93636" neckColor="#d99e7a" shadowColor="#bd825e" />
      <path d="M 31 54.5 L 36.5 64 L 27.8 61 Z" fill="#dc4545" stroke="#991b1b" strokeWidth="0.8" />
      <path d="M 49 54.5 L 43.5 64 L 52.2 61 Z" fill="#dc4545" stroke="#991b1b" strokeWidth="0.8" />
      <line x1="40" y1="63.5" x2="40" y2="80" stroke="#991b1b" strokeWidth="1" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#dea37f" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#dea37f" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#e7ad89" />
      {/* Cabelo escuro curto-médio ondulado/cacheado penteado para trás */}
      <path d="M 24.2 33 C 23.2 21, 27.8 12.2, 40 12.2 C 52.2 12.2, 56.8 21, 55.8 33 L 53.8 33.2 C 53.4 26, 51.4 21, 47.8 19.6 C 43.8 18.4, 36.2 18.4, 32.2 19.6 C 28.6 21, 26.6 26, 26.2 33.2 Z" fill="#1f1917" />
      <circle cx="33" cy="14" r="3" fill="#1f1917" />
      <circle cx="40" cy="13.2" r="3.2" fill="#1f1917" />
      <circle cx="47" cy="14" r="3" fill="#1f1917" />
    </AvatarFrame>
  );
}

/* 10. Júnior Scapin (SOLO) */
function JuniorScapinPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="junior_scapin" label="Júnior Scapin" bgColor="#cbd6e6">
      <TorsoBase shirtColor="#1e2228" neckColor="#cb906a" shadowColor="#b07652" />
      {/* Blazer preto sobre camiseta preta + cordão fino */}
      <path d="M 30.5 54.5 L 37.5 74 L 26.5 64 Z" fill="#2b3038" stroke="#111317" strokeWidth="0.8" />
      <path d="M 49.5 54.5 L 42.5 74 L 53.5 64 Z" fill="#2b3038" stroke="#111317" strokeWidth="0.8" />
      <path d="M 33.2 55.2 Q 40 64 46.8 55.2" fill="none" stroke="#64748b" strokeWidth="1" />
      <ellipse cx="23.8" cy="36.8" rx="3.1" ry="4.8" fill="#cf946f" />
      <ellipse cx="56.2" cy="36.8" rx="3.1" ry="4.8" fill="#cf946f" />
      {/* Cabeça careca / completamente raspada */}
      <path d="M 24.8 34.5 C 24.8 20.5, 30.8 14.5, 40 14.5 C 49.2 14.5, 55.2 20.5, 55.2 34.5 C 55.2 45.8, 48.8 53.2, 40 53.2 C 31.2 53.2, 24.8 45.8, 24.8 34.5 Z" fill="#d99d77" />
      {/* Brilho sutil no topo careca */}
      <ellipse cx="35.5" cy="20.5" rx="5.8" ry="2.4" transform="rotate(-14 35.5 20.5)" fill="#ebb898" opacity="0.65" />
      {/* Sobrancelhas arqueadas escuras */}
      <path d="M 29.2 29.8 Q 33.4 27.6 36.8 29.8" fill="none" stroke="#1f1b19" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 50.8 29.8 Q 46.6 27.6 43.2 29.8" fill="none" stroke="#1f1b19" strokeWidth="1.5" strokeLinecap="round" />
      {/* Bigode e cavanhaque pretos */}
      <path d="M 31.6 44.5 C 31.6 41, 35.4 39.5, 40 39.5 C 44.6 39.5, 48.4 41, 48.4 44.5 C 48.4 49.6, 45 53.6, 40 53.6 C 35 53.6, 31.6 49.6, 31.6 44.5 Z" fill="#1f1b19" />
      <path d="M 35.2 45.2 C 37.6 44.4, 42.4 44.4, 44.8 45.2 C 44.2 47, 42.2 47.8, 40 47.8 C 37.8 47.8, 35.8 47, 35.2 45.2 Z" fill="#cf936e" />
      <path d="M 32.2 43.8 C 33.8 40.8, 37.2 40, 40 40.8 C 42.8 40, 46.2 40.8, 47.8 43.8 C 45.2 44.4, 42.6 44, 40 43.2 C 37.4 44, 34.8 44.4, 32.2 43.8 Z" fill="#1f1b19" />
    </AvatarFrame>
  );
}

/* 11. Claudia Mota e Hygor Bayma (DUO — Cláudia Mota e seu parceiro real Edifranc Alves) */
function ClaudiaMotaEHygorBaymaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="claudia_edifranc" label="Claudia Mota e Hygor Bayma" bgColor="#e8dfc0">
      {/* === ESQUERDA: Cláudia Mota (cabelo escuro preso em coque clássico de balé no alto, brincos ovais dourados grandes, top dourado paetê) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#d4a017" />
        <path d="M 16.5 56 Q 24 63 31.5 56" fill="#e2ae8d" />
        <rect x="20" y="48.5" width="8" height="8" rx="3" fill="#e2ae8d" />
        {/* Coque alto clássico de bailarina */}
        <circle cx="24" cy="14.5" r="5.6" fill="#231b18" />
        <circle cx="24" cy="14.5" r="5.6" fill="none" stroke="#eab308" strokeWidth="0.9" strokeDasharray="2 2" />
        {/* Brincos ovais dourados grandes */}
        <ellipse cx="14.2" cy="39.5" rx="1.6" ry="2.8" fill="#facc15" stroke="#b45309" strokeWidth="0.6" />
        <ellipse cx="33.8" cy="39.5" rx="1.6" ry="2.8" fill="#facc15" stroke="#b45309" strokeWidth="0.6" />
        {/* Rosto estreito/ovalado */}
        <path d="M 15 34 C 15 24, 18.8 19.5, 24 19.5 C 29.2 19.5, 33 24, 33 34 C 33 42.5, 28.8 48.5, 24 48.5 C 19.2 48.5, 15 42.5, 15 34 Z" fill="#f2c2a3" />
        {/* Cabelo puxado para trás no coque */}
        <path d="M 14.6 31.5 C 14.2 22.2, 18.2 17.5, 24 17.5 C 29.8 17.5, 33.8 22.2, 33.4 31.5 L 32 31.5 C 31.4 25.5, 28.5 22.2, 24 22.2 C 19.5 22.2, 16.6 25.5, 16 31.5 Z" fill="#231b18" />
      </g>

      {/* === DIREITA: Edifranc Alves ("Hygor Bayma", pele parda/marrom média, cachos pretos volumosos curto-médios, brincos de argola, colares de contas, camisa azul-e-branca) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#1d4ed8" />
        {/* Listras brancas camisa Portela */}
        <line x1="44" y1="59" x2="44" y2="80" stroke="#ffffff" strokeWidth="1.6" />
        <line x1="50" y1="56" x2="50" y2="80" stroke="#ffffff" strokeWidth="1.6" />
        <line x1="62" y1="56" x2="62" y2="80" stroke="#ffffff" strokeWidth="1.6" />
        <line x1="68" y1="59" x2="68" y2="80" stroke="#ffffff" strokeWidth="1.6" />
        <polygon points="51.5,55.5 56,64.5 60.5,55.5" fill="#9a6140" />
        {/* Colares em camadas */}
        <path d="M 50.5 56 Q 56 64 61.5 56" fill="none" stroke="#18181b" strokeWidth="1.3" strokeDasharray="1.4 1" />
        <path d="M 48.5 57 Q 56 67.5 63.5 57" fill="none" stroke="#f8fafc" strokeWidth="1.1" strokeDasharray="1.4 1" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#9a6140" />
        {/* Cabelo preto cacheado curto-médio volumoso */}
        <circle cx="45.5" cy="30" r="4.5" fill="#1b1614" />
        <circle cx="48" cy="22" r="5" fill="#1b1614" />
        <circle cx="56" cy="18.5" r="5.5" fill="#1b1614" />
        <circle cx="64" cy="22" r="5" fill="#1b1614" />
        <circle cx="66.5" cy="30" r="4.5" fill="#1b1614" />
        {/* Argolinhas nas orelhas */}
        <circle cx="45.6" cy="37.2" r="1.4" fill="none" stroke="#e2e8f0" strokeWidth="0.8" />
        <circle cx="66.4" cy="37.2" r="1.4" fill="none" stroke="#e2e8f0" strokeWidth="0.8" />
        {/* Rosto */}
        <path d="M 46.2 34 C 46.2 24, 50.2 20, 56 20 C 61.8 20, 65.8 24, 65.8 34 C 65.8 42.5, 61.4 48.6, 56 48.6 C 50.6 48.6, 46.2 42.5, 46.2 34 Z" fill="#ad724f" />
        {/* Cachos caindo na testa */}
        <path d="M 46.4 31 C 47.4 24.5, 51.5 21.8, 56 22.2 C 60.5 21.8, 64.6 24.5, 65.6 31 C 63.8 27.5, 60.2 25.4, 56 25.8 C 51.8 25.4, 48.2 27.5, 46.4 31 Z" fill="#1b1614" />
      </g>
    </AvatarFrame>
  );
}

/* 12. David Lima (SOLO) */
function DavidLimaPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="david_lima" label="David Lima" bgColor="#c9d9e8">
      <TorsoBase shirtColor="#b91c1c" neckColor="#9c6241" shadowColor="#804c30" />
      {/* Camisa branca + paletó/gola vermelha */}
      <polygon points="32.5,54.8 47.5,54.8 40,68" fill="#ffffff" />
      <path d="M 31 54.5 L 38 69 L 27.5 62 Z" fill="#991b1b" />
      <path d="M 49 54.5 L 42 69 L 52.5 62 Z" fill="#991b1b" />
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#a46947" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#a46947" />
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53.2, 40 53.2 C 31.5 53.2, 25 45.5, 25 34.5 Z" fill="#ae7350" />
      {/* Cabelo preto curto lateral raspada e topo texturizado/ondulado */}
      <path d="M 24.6 32 C 24 20.8, 28.5 13, 40 12.8 C 51.5 13, 56 20.8, 55.4 32 L 53.6 32.2 C 53.2 25.8, 51.2 21, 47.5 19.6 C 43.8 18.4, 36.2 18.4, 32.5 19.6 C 28.8 21, 26.8 25.8, 26.4 32.2 Z" fill="#1a1513" />
      <circle cx="34.5" cy="14" r="2.6" fill="#1a1513" />
      <circle cx="40" cy="13.4" r="2.8" fill="#1a1513" />
      <circle cx="45.5" cy="14" r="2.6" fill="#1a1513" />
      {/* Barba cheia curta bem aparada preta */}
      <path d="M 25.4 38.8 C 26.2 48, 32.4 53.6, 40 53.6 C 47.6 53.6, 53.8 48, 54.6 38.8 C 52.8 42.4, 50.8 45, 48 46.5 C 45.4 47.8, 42.6 48.4, 40 48.4 C 37.4 48.4, 34.6 47.8, 32 46.5 C 29.2 45, 27.2 42.4, 25.4 38.8 Z" fill="#1a1513" />
      <path d="M 32.4 44.2 C 34 41.4, 37.2 40.6, 40 41.4 C 42.8 40.6, 46 41.4, 47.6 44.2 C 45 44.6, 42.4 44.2, 40 43.4 C 37.6 44.2, 35 44.6, 32.4 44.2 Z" fill="#1a1513" />
      <path d="M 35.6 45.4 C 37.6 44.8, 42.4 44.8, 44.4 45.4 C 43.6 46.8, 42 47.4, 40 47.4 C 38 47.4, 36.4 46.8, 35.6 45.4 Z" fill="#9f6443" />
    </AvatarFrame>
  );
}

/* 13. Alex Neoral e Márcio Jahú (DUO) */
function AlexNeoralEMarcioJahuPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="alex_marcio" label="Alex Neoral e Márcio Jahú" bgColor="#c8d7eb">
      {/* === ESQUERDA: Alex Neoral (pele clara, cabelo curto castanho-claro/loiro-escuro ondulado c/ entradas nas têmporas, barba curta castanho-clara, blazer azul) === */}
      <g>
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#2563eb" />
        <polygon points="19,56 29,56 24,67" fill="#1e293b" />
        <rect x="19.3" y="48.5" width="9" height="8" rx="3" fill="#e0ab8b" />
        <ellipse cx="13.2" cy="34.5" rx="1.8" ry="3.2" fill="#e5b191" />
        <ellipse cx="34.4" cy="34.5" rx="1.8" ry="3.2" fill="#e5b191" />
        <path d="M 13.8 33.8 C 13.8 23.2, 18 19.2, 23.8 19.2 C 29.6 19.2, 33.8 23.2, 33.8 33.8 C 33.8 42.5, 29.4 48.8, 23.8 48.8 C 18.2 48.8, 13.8 42.5, 13.8 33.8 Z" fill="#f0be9f" />
        {/* Cabelo castanho-claro ondulado com entradas marcantes */}
        <path d="M 13.8 31.2 C 13.4 22.8, 17 17.5, 23.8 17.5 C 30.6 17.5, 34.2 22.8, 33.8 31.2 L 32.4 31.5 C 32 26.2, 30.2 23.2, 27.6 22.4 C 25.4 21.8, 24.6 23.8, 23.8 23.8 C 23 23.8, 22.2 21.8, 20 22.4 C 17.4 23.2, 15.6 26.2, 15.2 31.5 Z" fill="#9e7b54" />
        {/* Barba curta castanho-clara */}
        <path d="M 14.2 38 C 14.8 44.8, 18.8 49, 23.8 49 C 28.8 49, 32.8 44.8, 33.4 38 C 31.8 41.2, 29.6 43.2, 26.8 44 C 25 44.5, 22.6 44.5, 20.8 44 C 18 43.2, 15.8 41.2, 14.2 38 Z" fill="#8b6943" />
        <path d="M 18.8 42.2 Q 23.8 40 28.8 42.2 Q 23.8 41.8 18.8 42.2 Z" fill="#8b6943" />
      </g>

      {/* === DIREITA: Márcio Jahú (pele oliva-bronzeada, cabelo curto cacheado castanho-escuro/preto volumoso no topo, rosto liso, blazer preto) === */}
      <g>
        <path d="M 39 80 L 39 65 C 40 59, 44.5 56, 50 55.5 L 62 55.5 C 69 56, 74.5 59, 76 64 L 77 80 Z" fill="#1f2429" />
        <polygon points="51,56 61,56 56,67" fill="#334155" />
        <rect x="51.5" y="48.5" width="9" height="8" rx="3" fill="#cf9e7a" />
        <ellipse cx="45.6" cy="34.5" rx="1.8" ry="3.2" fill="#d5a380" />
        <ellipse cx="66.8" cy="34.5" rx="1.8" ry="3.2" fill="#d5a380" />
        <path d="M 46.2 33.8 C 46.2 23.2, 50.2 19.2, 56.2 19.2 C 62.2 19.2, 66.2 23.2, 66.2 33.8 C 66.2 42.5, 61.8 48.8, 56.2 48.8 C 50.6 48.8, 46.2 42.5, 46.2 33.8 Z" fill="#dfb08d" />
        {/* Cabelo curto cacheado preto volumoso no topo */}
        <path d="M 45.8 31.8 C 45.2 22.2, 48.8 16.5, 56.2 16.5 C 63.6 16.5, 67.2 22.2, 66.6 31.8 L 65 32 C 64.6 25.8, 63 22.2, 60.2 21.4 C 57.5 20.6, 54.9 20.6, 52.2 21.4 C 49.4 22.2, 47.8 25.8, 47.4 32 Z" fill="#211b18" />
        <circle cx="51" cy="17.8" r="2.6" fill="#211b18" />
        <circle cx="56.2" cy="16.8" r="2.8" fill="#211b18" />
        <circle cx="61.4" cy="17.8" r="2.6" fill="#211b18" />
      </g>
    </AvatarFrame>
  );
}

/* 14. Ariadne Lax e Bruna Lopes (DUO) */
function AriadneLaxEBrunaLopesPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="ariadne_bruna" label="Ariadne Lax e Bruna Lopes" bgColor="#cce0d4">
      {/* === ESQUERDA: Ariadne Lax (cabelo longo liso loiro-escuro, boné azul Unidos da Tijuca, colar de contas, blusa azul) === */}
      <g>
        <path d="M 11 32 C 10 20.5, 16 15.8, 24 15.8 C 32 15.8, 38 20.5, 37 32 C 38.5 44, 36.5 58, 33 66 L 15 66 C 11.5 58, 9.5 44, 11 32 Z" fill="#d9b970" />
        <path d="M 4 80 L 6 63 C 7 58, 14 56, 22 55.5 L 36 56 C 40 57, 41 60, 41 65 L 41 80 Z" fill="#1d4ed8" />
        <rect x="20" y="48.5" width="8" height="8" rx="3" fill="#dba480" />
        {/* Colar de contas */}
        <path d="M 19.5 56 Q 24 62.5 28.5 56" fill="none" stroke="#eab308" strokeWidth="1.4" strokeDasharray="1.3 1" />
        <path d="M 11.2 44 C 10.8 52, 12.2 58, 14.6 63 L 17.4 62 C 15.8 56.5, 15.2 50, 15 44 Z" fill="#d9b970" />
        <path d="M 36.8 44 C 37.2 52, 35.8 58, 33.4 63 L 30.6 62 C 32.2 56.5, 32.8 50, 33 44 Z" fill="#d9b970" />
        <path d="M 14.8 34 C 14.8 24, 18.8 20, 24 20 C 29.2 20, 33.2 24, 33.2 34 C 33.2 42.2, 28.8 48.4, 24 48.4 C 19.2 48.4, 14.8 42.2, 14.8 34 Z" fill="#ebb591" />
        {/* Boné azul característico com aba curva */}
        <path d="M 12.5 27 C 12.2 17.5, 17 13, 24 13 C 31 13, 35.8 17.5, 35.5 27 Z" fill="#1d4ed8" />
        <circle cx="24" cy="13.2" r="1.3" fill="#1e40af" />
        <path d="M 12 27.2 C 15.5 22.5, 19.8 20.6, 24 20.6 C 28.2 20.6, 32.5 22.5, 36 27.2 C 33 25.2, 28.5 24, 24 24 C 19.5 24, 15 25.2, 12 27.2 Z" fill="#1e40af" />
      </g>

      {/* === DIREITA: Bruna Lopes (pele clara, cabelo longo loiro dourado ondulado, blusa amarela um-ombro-só) === */}
      <g>
        <path d="M 43 32 C 42 20.5, 48 15.8, 56 15.8 C 64 15.8, 70 20.5, 69 32 C 70.5 44, 68.5 58, 65 66 L 47 66 C 43.5 58, 41.5 44, 43 32 Z" fill="#ebd07c" />
        <path d="M 39 80 L 40 65 C 41 59.5, 45.5 56.5, 50.5 56 L 61.5 56 C 68 56.5, 73.5 59.5, 75 64.5 L 77 80 Z" fill="#f3c5a6" />
        {/* Blusa amarela de um ombro só */}
        <path d="M 39 80 L 40.5 64 C 46 61, 56 60, 68 57 L 75 64.5 L 77 80 Z" fill="#eab308" />
        <rect x="52" y="48.5" width="8" height="8" rx="3" fill="#e4b393" />
        <path d="M 43 44 C 42.5 52, 44 58, 46.5 63 L 49.5 62 C 47.8 56.5, 47.2 50, 47 44 Z" fill="#ebd07c" />
        <path d="M 69 44 C 69.5 52, 68 58, 65.5 63 L 62.5 62 C 64.2 56.5, 64.8 50, 65 44 Z" fill="#ebd07c" />
        <circle cx="46.4" cy="36.8" r="1.1" fill="#ffffff" />
        <circle cx="65.6" cy="36.8" r="1.1" fill="#ffffff" />
        <path d="M 47 34 C 47 24, 50.8 20, 56 20 C 61.2 20, 65 24, 65 34 C 65 42.2, 60.8 48.4, 56 48.4 C 51.2 48.4, 47 42.2, 47 34 Z" fill="#f3c5a6" />
        <path d="M 45.2 33 C 45 22, 49.5 16.5, 56 16.5 C 62.5 16.5, 67 22, 66.8 33 C 65.2 27.5, 62.5 23, 57.5 22 C 55.2 21.5, 53.6 20.4, 52.8 19.6 C 51.6 21.5, 49 23.2, 47 26.5 Z" fill="#ebd07c" />
      </g>
    </AvatarFrame>
  );
}

/* 15. Fábio de Mello (SOLO - Especial) */
function FabioDeMelloPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="fabio_de_mello" label="Fábio de Mello" bgColor="#d8c6e8">
      <TorsoBase shirtColor="#ffffff" neckColor="#e0a888" shadowColor="#c68d6c" />
      {/* Camiseta preta interna + gola verde da Imperatriz Leopoldinense */}
      <polygon points="32,54.8 48,54.8 40,68" fill="#18181b" />
      <path d="M 30.8 54.5 L 38 66 L 27.5 61.5 Z" fill="#15803d" stroke="#166534" strokeWidth="0.8" />
      <path d="M 49.2 54.5 L 42 66 L 52.5 61.5 Z" fill="#15803d" stroke="#166534" strokeWidth="0.8" />
      {/* Orelhas + brinco discreto na orelha esquerda */}
      <ellipse cx="23.8" cy="36.8" rx="3" ry="4.6" fill="#e5b090" />
      <ellipse cx="56.2" cy="36.8" rx="3" ry="4.6" fill="#e5b090" />
      <circle cx="23.5" cy="40.2" r="1.2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.5" />
      {/* Rosto redondo-ovalado claro */}
      <path d="M 25 34.5 C 25 21, 31 15.5, 40 15.5 C 49 15.5, 55 21, 55 34.5 C 55 45.5, 48.5 53, 40 53 C 31.5 53, 25 45.5, 25 34.5 Z" fill="#f0be9f" />
      {/* Cabelo curto preto com topo arrepiado/texturizado */}
      <path d="M 24.6 32.5 C 24 21, 28 13.5, 34.5 11.8 L 38.5 10.6 L 42 12 L 46 11.2 C 52 13, 56 21, 55.4 32.5 L 53.8 32.8 C 53.4 26, 51.4 21, 47.6 19.6 C 43.8 18.4, 36.2 18.4, 32.4 19.6 C 28.6 21, 26.6 26, 26.2 32.8 Z" fill="#1f1a18" />
      {/* Bigode e cavanhaque emoldurando a boca */}
      <path d="M 32.4 44 C 33.8 40.8, 37.2 40, 40 40.8 C 42.8 40, 46.2 40.8, 47.6 44 C 46.8 49.2, 44.2 52.8, 40 52.8 C 35.8 52.8, 33.2 49.2, 32.4 44 Z" fill="#27211e" />
      <path d="M 35 45 C 37.4 44.2, 42.6 44.2, 45 45 C 44.4 47.2, 42.4 48.4, 40 48.4 C 37.6 48.4, 35.6 47.2, 35 45 Z" fill="#e5af8e" />
      {/* Discreto fio grisalho no cavanhaque */}
      <path d="M 37.5 50.6 Q 40 51.8 42.5 50.6" fill="none" stroke="#9ca3af" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
    </AvatarFrame>
  );
}

/* 16. Carlinhos de Jesus (SOLO - Especial) */
function CarlinhosDeJesusPictogram({ uid }) {
  return (
    <AvatarFrame uid={uid} keyName="carlinhos_de_jesus" label="Carlinhos de Jesus" bgColor="#e6d2b5">
      <TorsoBase shirtColor="#f8fafc" neckColor="#ca8c66" shadowColor="#af724d" />
      <path d="M 30.8 54.6 C 34.2 61.5, 45.8 61.5, 49.2 54.6" fill="none" stroke="#cbd5e1" strokeWidth="2.1" strokeLinecap="round" />
      {/* Colar grosso escuro de contas */}
      <path d="M 31 55.8 Q 40 65.5 49 55.8" fill="none" stroke="#1f2429" strokeWidth="2.6" strokeDasharray="2.5 1.5" strokeLinecap="round" />
      {/* Orelhas e rosto */}
      <ellipse cx="23.8" cy="38.5" rx="3" ry="4.5" fill="#cf926c" />
      <ellipse cx="56.2" cy="38.5" rx="3" ry="4.5" fill="#cf926c" />
      <path d="M 25 36.2 C 25 23.5, 31 18.2, 40 18.2 C 49 18.2, 55 23.5, 55 36.2 C 55 46.8, 48.5 53.8, 40 53.8 C 31.5 53.8, 25 46.8, 25 36.2 Z" fill="#d89c75" />
      {/* Cabelo curto grisalho sal-e-pimenta aparecendo nas têmporas abaixo do chapéu */}
      <path d="M 24.6 29.8 L 27.2 28.8 L 26.5 36.5 L 24.6 35.8 Z" fill="#8b929c" />
      <path d="M 55.4 29.8 L 52.8 28.8 L 53.5 36.5 L 55.4 35.8 Z" fill="#8b929c" />
      {/* Barba curta e bigode grisalho sal-e-pimenta */}
      <path d="M 25.4 40.2 C 26.2 48.5, 32.4 54.2, 40 54.2 C 47.6 54.2, 53.8 48.5, 54.6 40.2 C 52.8 43.4, 50.8 45.8, 48 47.2 C 45.4 48.5, 42.6 49, 40 49 C 37.4 49, 34.6 48.5, 32 47.2 C 29.2 45.8, 27.2 43.4, 25.4 40.2 Z" fill="#8b929c" />
      <path d="M 32.4 45.2 C 34 42.4, 37.2 41.6, 40 42.4 C 42.8 41.6, 46 42.4, 47.6 45.2 C 45 45.6, 42.4 45.2, 40 44.4 C 37.6 45.2, 35 45.6, 32.4 45.2 Z" fill="#6b7280" />
      <path d="M 35.6 46.4 C 37.6 45.8, 42.4 45.8, 44.4 46.4 C 43.6 47.8, 42 48.4, 40 48.4 C 38 48.4, 36.4 47.8, 35.6 46.4 Z" fill="#cb8d67" />
      {/* Óculos redondos de acetato escuro com lente âmbar sutil */}
      <line x1="24.2" y1="34.8" x2="27.2" y2="35" stroke="#1f2429" strokeWidth="1.7" strokeLinecap="round" />
      <line x1="55.8" y1="34.8" x2="52.8" y2="35" stroke="#1f2429" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="32.6" cy="36" r="5.5" fill="#fde68a" fillOpacity="0.28" stroke="#1f2429" strokeWidth="1.75" />
      <circle cx="47.4" cy="36" r="5.5" fill="#fde68a" fillOpacity="0.28" stroke="#1f2429" strokeWidth="1.75" />
      <path d="M 38.1 35.2 Q 40 33.8 41.9 35.2" fill="none" stroke="#1f2429" strokeWidth="1.75" strokeLinecap="round" />
      {/* Icônico chapéu Panamá de palha clara com faixa escura */}
      <g>
        <path d="M 24.5 25 C 25.5 14.5, 29.8 10.5, 36.5 10.8 L 40 12.2 L 43.5 10.8 C 50.2 10.5, 54.5 14.5, 55.5 25 Z" fill="#f3e5c3" stroke="#d4bd8a" strokeWidth="0.7" />
        {/* Faixa marinho/preta na base da copa */}
        <path d="M 24.4 22.8 Q 40 21.4 55.6 22.8 L 56 26 Q 40 24.6 24 26 Z" fill="#1e293b" />
        {/* Aba curvada do chapéu Panamá */}
        <path
          d="M 14 26.8 C 21 24.5, 30.5 23.8, 40 23.8 C 49.5 23.8, 59 24.5, 66 26.8 C 60 28.8, 50.5 27.6, 40 27.6 C 29.5 27.6, 20 28.8, 14 26.8 Z"
          fill="#ebdab0"
          stroke="#c7ae77"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </g>
    </AvatarFrame>
  );
}

export const COREOGRAFOS_PICTOGRAMS = {
  'jorge teixeira e saulo finelon': JorgeTeixeiraESauloFinelonPictogram,
  'helio bejani e beth bejani': HelioBejaniEBethBejaniPictogram,
  'marcelo misailidis': MarceloMisailidisPictogram,
  'priscilla mota e rodrigo negri': PriscillaMotaERodrigoNegriPictogram,
  'leo senna e kelly tentes': LeoSennaEKellyTentesPictogram,
  'karina dias e lucas maciel': KarinaDiasELucasMacielPictogram,
  'patrick carvalho': PatrickCarvalhoPictogram,
  'paulo pinna': PauloPinnaPictogram,
  'sergio lobato': SergioLobatoPictogram,
  'junior scapin': JuniorScapinPictogram,
  'claudia mota e hygor bayma': ClaudiaMotaEHygorBaymaPictogram,
  'david lima': DavidLimaPictogram,
  'alex neoral e marcio jahu': AlexNeoralEMarcioJahuPictogram,
  'ariadne lax e bruna lopes': AriadneLaxEBrunaLopesPictogram,
  'fabio de mello': FabioDeMelloPictogram,
  'carlinhos de jesus': CarlinhosDeJesusPictogram
};
