import React from 'react';
import { CARNAVALESCOS_PICTOGRAMS } from './avatars/CarnavalescosPictograms';
import { COREOGRAFOS_PICTOGRAMS } from './avatars/CoreografosPictograms';
import { INTERPRETES_PICTOGRAMS } from './avatars/InterpretesPictograms';
import { MESTRES_BATERIA_PICTOGRAMS } from './avatars/MestresBateriaPictograms';
import { CASAIS_MSPB_PICTOGRAMS } from './avatars/CasaisMspbPictograms';
import { DIRETORES_CARNAVAL_PICTOGRAMS } from './avatars/DiretoresCarnavalPictograms';

function normalizeName(nome) {
  return (nome || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Avatar pictograma flat-design (estilo minimalista sem rosto com meia-sombra vertical)
 * para Renato Lage:
 * - Careca com leve brilho superior
 * - Óculos retangulares finos de armação metálica discreta
 * - Bigode e cavanhaque brancos/grisalhos conectados
 * - Camiseta preta gola redonda sobre fundo circular verde-sálvia suave
 */
function RenatoLagePictogram({ uid }) {
  const clipId = `avatarClip_${uid || 'renato_lage'}`;

  return (
    <svg
      className="generic-logo-svg prof-avatar-svg prof-pictogram-svg"
      viewBox="0 0 80 80"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Avatar pictograma de Renato Lage"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="40" cy="40" r="36" />
        </clipPath>
      </defs>

      {/* Círculo de fundo pastel suave (estilo flat-design) */}
      <circle cx="40" cy="40" r="36" fill="#bdd6c6" />

      <g clipPath={`url(#${clipId})`}>
        {/* Ombros e camiseta preta gola redonda */}
        <path
          d="M 10 80 L 12 64 C 13 58, 22 55, 31 54 L 49 54 C 58 55, 67 58, 68 64 L 70 80 Z"
          fill="#1f2429"
        />
        {/* Pescoço + sombra sob o queixo */}
        <path d="M 32.5 48 L 47.5 48 L 48.5 57 C 45 61, 35 61, 31.5 57 Z" fill="#e5a685" />
        <path d="M 33 50 C 36.5 53.5, 43.5 53.5, 47 50 L 47.5 54.5 C 43.5 57.5, 36.5 57.5, 32.5 54.5 Z" fill="#d48f6c" opacity="0.7" />
        {/* Decote da gola redonda */}
        <path
          d="M 30.5 54.2 C 34 61.5, 46 61.5, 49.5 54.2"
          fill="none"
          stroke="#111418"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Orelhas */}
        <ellipse cx="23.2" cy="36.5" rx="3.4" ry="5.2" fill="#e8ab8a" />
        <ellipse cx="56.8" cy="36.5" rx="3.4" ry="5.2" fill="#e8ab8a" />
        <path d="M 22.8 34.5 C 21.8 35.8, 21.8 37.5, 22.8 38.6" fill="none" stroke="#cf8b68" strokeWidth="1" strokeLinecap="round" />
        <path d="M 57.2 34.5 C 58.2 35.8, 58.2 37.5, 57.2 38.6" fill="none" stroke="#cf8b68" strokeWidth="1" strokeLinecap="round" />

        {/* Cabeça careca (formato ovalado natural) */}
        <path
          d="M 24.5 34 C 24.5 20.5, 30.8 14.5, 40 14.5 C 49.2 14.5, 55.5 20.5, 55.5 34 C 55.5 45.5, 49.2 53.2, 40 53.2 C 30.8 53.2, 24.5 45.5, 24.5 34 Z"
          fill="#f2b898"
        />

        {/* Leve brilho suave no topo da cabeça careca */}
        <ellipse
          cx="35.5"
          cy="20.5"
          rx="6.2"
          ry="2.6"
          transform="rotate(-14 35.5 20.5)"
          fill="#fbd4bc"
          opacity="0.7"
        />

        {/* Cavanhaque e bigode brancos/grisalhos conectados (característica marcante) */}
        {/* Base do cavanhaque ao redor do queixo */}
        <path
          d="M 31.2 44.5 C 31.2 40.8, 35.2 39.2, 40 39.2 C 44.8 39.2, 48.8 40.8, 48.8 44.5 C 48.8 49.8, 45.2 53.8, 40 53.8 C 34.8 53.8, 31.2 49.8, 31.2 44.5 Z"
          fill="#f1f2f4"
        />
        {/* Abertura sutil na região da boca (tom de pele, mantendo estilo flat sem rosto) */}
        <path
          d="M 35 45.2 C 37.5 44.4, 42.5 44.4, 45 45.2 C 44.5 47.2, 42.4 48.2, 40 48.2 C 37.6 48.2, 35.5 47.2, 35 45.2 Z"
          fill="#e7a685"
        />
        {/* Volume superior do bigode branco */}
        <path
          d="M 31.8 43.8 C 33.4 40.6, 37.2 39.6, 40 40.4 C 42.8 39.6, 46.6 40.6, 48.2 43.8 C 45.8 44.6, 42.6 44.4, 40 43.6 C 37.4 44.4, 34.2 44.6, 31.8 43.8 Z"
          fill="#ffffff"
        />

        {/* Óculos retangulares finos (estilo sem aro / haste metálica discreta) */}
        {/* Hastes laterais */}
        <line x1="23.8" y1="33.2" x2="27.2" y2="33.4" stroke="#64748b" strokeWidth="1.35" strokeLinecap="round" />
        <line x1="56.2" y1="33.2" x2="52.8" y2="33.4" stroke="#64748b" strokeWidth="1.35" strokeLinecap="round" />
        {/* Lentes translúcidas finas */}
        <rect
          x="27.2"
          y="31.2"
          width="10.8"
          height="6.4"
          rx="1.8"
          fill="#ffffff"
          fillOpacity="0.34"
          stroke="#94a3b8"
          strokeWidth="1.05"
        />
        <rect
          x="42"
          y="31.2"
          width="10.8"
          height="6.4"
          rx="1.8"
          fill="#ffffff"
          fillOpacity="0.34"
          stroke="#94a3b8"
          strokeWidth="1.05"
        />
        {/* Ponte metálica central */}
        <path
          d="M 38 33.4 Q 40 32.3 42 33.4"
          fill="none"
          stroke="#64748b"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        {/* Reflexo discreto nas lentes */}
        <line x1="29" y1="36.2" x2="31.6" y2="32.4" stroke="#ffffff" strokeWidth="0.9" opacity="0.7" strokeLinecap="round" />
        <line x1="43.8" y1="36.2" x2="46.4" y2="32.4" stroke="#ffffff" strokeWidth="0.9" opacity="0.7" strokeLinecap="round" />

        {/* Meia-sombra vertical clássica do estilo flat-design (metade direita) */}
        <rect x="40" y="0" width="40" height="80" fill="#0f172a" opacity="0.075" />
      </g>

      {/* Borda externa sutil do medalhão */}
      <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(15, 23, 42, 0.16)" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Avatar pictograma flat-design para Annik Salmon:
 * - Cabelo castanho-escuro repartido levemente à esquerda, preso/puxado atrás das orelhas
 * - Brincos prateados pendentes em gota alongada
 * - Blusa amarelo-limão suave gola arredondada
 * - Fundo circular azul-claro pastel com meia-sombra vertical flat
 */
function AnnikSalmonPictogram({ uid }) {
  const clipId = `avatarClip_${uid || 'annik_salmon'}`;

  return (
    <svg
      className="generic-logo-svg prof-avatar-svg prof-pictogram-svg"
      viewBox="0 0 80 80"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Avatar pictograma de Annik Salmon"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="40" cy="40" r="36" />
        </clipPath>
      </defs>

      {/* Círculo de fundo azul pastel suave */}
      <circle cx="40" cy="40" r="36" fill="#b8cde3" />

      <g clipPath={`url(#${clipId})`}>
        {/* Volume posterior do cabelo escuro caindo atrás do pescoço/ombros */}
        <path
          d="M 22 33 C 20 18, 28 11, 40 11 C 52 11, 60 18, 58 33 C 59 44, 57 54, 53 60 L 27 60 C 23 54, 21 44, 22 33 Z"
          fill="#261c18"
        />

        {/* Ombros e blusa amarelo-limão suave */}
        <path
          d="M 11 80 L 14 65 C 15.5 59, 24 56, 32 55 L 48 55 C 56 56, 64.5 59, 66 65 L 69 80 Z"
          fill="#f2f096"
        />
        {/* Pescoço feminino + sombra sutil sob o queixo */}
        <path d="M 34 49 L 46 49 L 47 58 C 44 62.5, 36 62.5, 33 58 Z" fill="#dfa57d" />
        <path
          d="M 34.5 50.5 C 37.5 54, 42.5 54, 45.5 50.5 L 46 54.5 C 42.5 57, 37.5 57, 34 54.5 Z"
          fill="#ca8e67"
          opacity="0.7"
        />
        {/* Decote arredondado da blusa */}
        <path
          d="M 31 55.2 C 34.5 63.5, 45.5 63.5, 49 55.2"
          fill="none"
          stroke="#d4d072"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Orelhas */}
        <ellipse cx="25.2" cy="36.8" rx="2.8" ry="4.4" fill="#e2a982" />
        <ellipse cx="54.8" cy="36.8" rx="2.8" ry="4.4" fill="#e2a982" />

        {/* Brincos prateados pendentes em gota alongada (detalhe marcante da foto) */}
        <g>
          <line x1="25" y1="40.6" x2="25" y2="43" stroke="#94a3b8" strokeWidth="1" />
          <path d="M 25 42.8 C 23.2 45.4, 23.4 48.8, 25 50.5 C 26.6 48.8, 26.8 45.4, 25 42.8 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.7" />
          <line x1="55" y1="40.6" x2="55" y2="43" stroke="#94a3b8" strokeWidth="1" />
          <path d="M 55 42.8 C 53.2 45.4, 53.4 48.8, 55 50.5 C 56.6 48.8, 56.8 45.4, 55 42.8 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.7" />
        </g>

        {/* Rosto ovalado feminino (estilo flat sem traços faciais) */}
        <path
          d="M 26 34 C 26 22, 31.8 16.5, 40 16.5 C 48.2 16.5, 54 22, 54 34 C 54 44.5, 47.6 52.2, 40 52.2 C 32.4 52.2, 26 44.5, 26 34 Z"
          fill="#ebb48d"
        />

        {/* Franja/cabelo superior repartido levemente à esquerda e puxado atrás das orelhas */}
        <path
          d="M 23.5 34 C 23 20, 29.5 12, 40 12 C 50.5 12, 57 20, 56.5 34 C 55.2 29, 54.5 26, 52.5 23.2 C 49.2 19.2, 43.2 18.2, 37.5 18.8 C 36.2 17.4, 35.6 16.4, 35.2 15.8 C 34.4 17.5, 32.6 19.6, 29.6 21.8 C 26.8 24, 25.2 28.5, 23.5 34 Z"
          fill="#261c18"
        />
        {/* Brilho sutil no topo do cabelo escuro */}
        <path
          d="M 29.5 16.8 C 32.8 14.2, 37.5 13.6, 41.5 14.5"
          fill="none"
          stroke="#46352e"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Meia-sombra vertical clássica do estilo flat-design */}
        <rect x="40" y="0" width="40" height="80" fill="#0f172a" opacity="0.075" />
      </g>

      {/* Borda externa sutil do medalhão */}
      <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(15, 23, 42, 0.16)" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Avatar pictograma flat-design para Jorge Silveira:
 * - Cabelo curto castanho-escuro penteado para trás com entradas leves e laterais grisalhas
 * - Óculos redondos de armação preta marcante
 * - Barba curta grisalha com bigode castanho-escuro e brincos prateados discretos
 * - Camisa social branca de gola aberta sobre fundo pastel pêssego suave
 */
function JorgeSilveiraPictogram({ uid }) {
  const clipId = `avatarClip_${uid || 'jorge_silveira'}`;

  return (
    <svg
      className="generic-logo-svg prof-avatar-svg prof-pictogram-svg"
      viewBox="0 0 80 80"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Avatar pictograma de Jorge Silveira"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="40" cy="40" r="36" />
        </clipPath>
      </defs>

      {/* Círculo de fundo pêssego pastel suave */}
      <circle cx="40" cy="40" r="36" fill="#ebd1b5" />

      <g clipPath={`url(#${clipId})`}>
        {/* Ombros e camisa social branca */}
        <path
          d="M 10 80 L 13 64 C 14.5 58, 23 55.5, 31.5 54.5 L 48.5 54.5 C 57 55.5, 65.5 58, 67 64 L 70 80 Z"
          fill="#f8fafc"
        />
        {/* Pescoço + sombra sob o queixo */}
        <path d="M 33 48.5 L 47 48.5 L 48 58 C 44.5 63.5, 35.5 63.5, 32 58 Z" fill="#dc9d78" />
        <path
          d="M 33.5 50.5 C 36.8 54, 43.2 54, 46.5 50.5 L 47 54.8 C 43.2 57.5, 36.8 57.5, 33 54.8 Z"
          fill="#c4835e"
          opacity="0.7"
        />
        {/* Gola aberta da camisa branca */}
        <path d="M 31 54.5 L 36.5 64 L 27.5 61 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" strokeLinejoin="round" />
        <path d="M 49 54.5 L 43.5 64 L 52.5 61 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.9" strokeLinejoin="round" />
        <line x1="40" y1="63.5" x2="40" y2="80" stroke="#e2e8f0" strokeWidth="1" />

        {/* Orelhas + brincos prateados discretos */}
        <ellipse cx="23.8" cy="36.5" rx="3.1" ry="4.8" fill="#dfa27e" />
        <ellipse cx="56.2" cy="36.5" rx="3.1" ry="4.8" fill="#dfa27e" />
        <circle cx="23.6" cy="40.5" r="1.4" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="0.5" />
        <circle cx="56.4" cy="40.5" r="1.4" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="0.5" />

        {/* Rosto (formato ovalado masculino) */}
        <path
          d="M 25 34 C 25 20.5, 31 15, 40 15 C 49 15, 55 20.5, 55 34 C 55 45.2, 48.5 53, 40 53 C 31.5 53, 25 45.2, 25 34 Z"
          fill="#e8ad88"
        />

        {/* Cabelo curto castanho-escuro penteado para trás com entradas leves e laterais grisalhas */}
        <path
          d="M 24.4 33 C 23.6 22.5, 27.5 13.5, 40 13.2 C 52.5 13.5, 56.4 22.5, 55.6 33 L 53.8 33.5 C 53.6 27.5, 52.2 22.8, 49.6 20.8 C 46.8 18.8, 43.8 19.5, 40 19.5 C 36.2 19.5, 33.2 18.8, 30.4 20.8 C 27.8 22.8, 26.4 27.5, 26.2 33.5 Z"
          fill="#2d2420"
        />
        {/* Mechas grisalhas nas têmporas */}
        <path d="M 25.2 27.5 L 26.8 27.5 L 26.4 33.2 L 24.8 32.8 Z" fill="#8b8a88" opacity="0.7" />
        <path d="M 54.8 27.5 L 53.2 27.5 L 53.6 33.2 L 55.2 32.8 Z" fill="#8b8a88" opacity="0.7" />

        {/* Barba curta grisalha (queixo e mandíbula) + bigode castanho-escuro */}
        <path
          d="M 25.5 38.5 C 26.2 47.2, 32.4 53.4, 40 53.4 C 47.6 53.4, 53.8 47.2, 54.5 38.5 C 53.2 41.2, 51.4 43.2, 49.4 44.2 C 47.2 41.2, 43.8 40, 40 40 C 36.2 40, 32.8 41.2, 30.6 44.2 C 28.6 43.2, 26.8 41.2, 25.5 38.5 Z"
          fill="#8c8884"
          opacity="0.72"
        />
        {/* Região mais clara/grisalha no centro do queixo */}
        <path
          d="M 33.5 48.5 C 35.8 51.8, 44.2 51.8, 46.5 48.5 C 44.5 52.8, 35.5 52.8, 33.5 48.5 Z"
          fill="#d1d5db"
          opacity="0.75"
        />
        {/* Abertura sutil da boca */}
        <path
          d="M 34.8 45.2 C 37.5 44.5, 42.5 44.5, 45.2 45.2 C 44.5 47.2, 42.4 48, 40 48 C 37.6 48, 35.5 47.2, 34.8 45.2 Z"
          fill="#e2a07a"
        />
        {/* Bigode castanho-escuro bem definido */}
        <path
          d="M 31.8 44.2 C 33.5 41.2, 37 40.4, 40 41.2 C 43 40.4, 46.5 41.2, 48.2 44.2 C 45.6 44.6, 42.6 44.3, 40 43.5 C 37.4 44.3, 34.4 44.6, 31.8 44.2 Z"
          fill="#3a2f2a"
        />

        {/* Óculos redondos de armação preta marcante */}
        <line x1="24.2" y1="33.4" x2="27.2" y2="33.6" stroke="#18181b" strokeWidth="1.7" strokeLinecap="round" />
        <line x1="55.8" y1="33.4" x2="52.8" y2="33.6" stroke="#18181b" strokeWidth="1.7" strokeLinecap="round" />
        <circle
          cx="32.6"
          cy="34.5"
          r="5.6"
          fill="#ffffff"
          fillOpacity="0.24"
          stroke="#18181b"
          strokeWidth="1.75"
        />
        <circle
          cx="47.4"
          cy="34.5"
          r="5.6"
          fill="#ffffff"
          fillOpacity="0.24"
          stroke="#18181b"
          strokeWidth="1.75"
        />
        {/* Ponte central preta */}
        <path d="M 38.2 33.8 Q 40 32.4 41.8 33.8" fill="none" stroke="#18181b" strokeWidth="1.75" strokeLinecap="round" />
        {/* Reflexo discreto nas lentes */}
        <line x1="29.8" y1="36.6" x2="32.2" y2="32.4" stroke="#ffffff" strokeWidth="0.9" opacity="0.65" strokeLinecap="round" />
        <line x1="44.6" y1="36.6" x2="47" y2="32.4" stroke="#ffffff" strokeWidth="0.9" opacity="0.65" strokeLinecap="round" />

        {/* Meia-sombra vertical clássica do estilo flat-design */}
        <rect x="40" y="0" width="40" height="80" fill="#0f172a" opacity="0.075" />
      </g>

      {/* Borda externa sutil do medalhão */}
      <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(15, 23, 42, 0.16)" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Avatar pictograma flat-design para Sidnei França:
 * - Boné bege/caramelo com aba curva e cabelo escuro aparecendo nas têmporas
 * - Óculos redondos de armação marrom-âmbar translúcida
 * - Rosto sem barba em tom de pele quente
 * - Camiseta bege clara sobre fundo circular lavanda-rosado pastel com meia-sombra vertical
 */
function SidneiFrancaPictogram({ uid }) {
  const clipId = `avatarClip_${uid || 'sidnei_franca'}`;

  return (
    <svg
      className="generic-logo-svg prof-avatar-svg prof-pictogram-svg"
      viewBox="0 0 80 80"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Avatar pictograma de Sidnei França"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="40" cy="40" r="36" />
        </clipPath>
      </defs>

      {/* Círculo de fundo pastel lavanda-rosado suave */}
      <circle cx="40" cy="40" r="36" fill="#d8c8d6" />

      <g clipPath={`url(#${clipId})`}>
        {/* Ombros e camiseta bege clara */}
        <path
          d="M 10 80 L 13 64 C 14.5 58, 23 55.5, 31.5 54.5 L 48.5 54.5 C 57 55.5, 65.5 58, 67 64 L 70 80 Z"
          fill="#e8dcc8"
        />
        {/* Pescoço + sombra sob o queixo */}
        <path d="M 33 48.5 L 47 48.5 L 48 58 C 44.5 62.5, 35.5 62.5, 32 58 Z" fill="#c2835f" />
        <path
          d="M 33.5 50.5 C 36.8 54, 43.2 54, 46.5 50.5 L 47 54.8 C 43.2 57.5, 36.8 57.5, 33 54.8 Z"
          fill="#a96c49"
          opacity="0.7"
        />
        {/* Gola redonda da camiseta */}
        <path
          d="M 30.8 54.8 C 34.2 62, 45.8 62, 49.2 54.8"
          fill="none"
          stroke="#d1c0a5"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Orelhas */}
        <ellipse cx="23.6" cy="37.5" rx="3.2" ry="4.8" fill="#c68763" />
        <ellipse cx="56.4" cy="37.5" rx="3.2" ry="4.8" fill="#c68763" />

        {/* Rosto (sem barba, tom de pele quente) */}
        <path
          d="M 24.8 35 C 24.8 22.5, 31 17, 40 17 C 49 17, 55.2 22.5, 55.2 35 C 55.2 46, 48.8 53.5, 40 53.5 C 31.2 53.5, 24.8 46, 24.8 35 Z"
          fill="#d1936f"
        />

        {/* Cabelo escuro curto aparecendo nas têmporas abaixo do boné */}
        <path d="M 24 28 L 27.2 26.5 L 26.5 34.8 L 24.2 34.2 Z" fill="#231c18" />
        <path d="M 56 28 L 52.8 26.5 L 53.5 34.8 L 55.8 34.2 Z" fill="#231c18" />

        {/* Boné bege/caramelo (copa + costuras + aba curva característica) */}
        {/* Copa do boné */}
        <path
          d="M 21.8 28.5 C 21.5 16.5, 29.2 10.5, 40 10.5 C 50.8 10.5, 58.5 16.5, 58.2 28.5 Z"
          fill="#c49d79"
        />
        {/* Botão superior e costuras sutis da copa */}
        <circle cx="40" cy="10.8" r="1.8" fill="#a8815e" />
        <path d="M 33.5 12 C 32 17, 31.5 22, 31.5 26" fill="none" stroke="#b08966" strokeWidth="0.9" opacity="0.7" />
        <path d="M 46.5 12 C 48 17, 48.5 22, 48.5 26" fill="none" stroke="#b08966" strokeWidth="0.9" opacity="0.7" />
        {/* Aba curva do boné */}
        <path
          d="M 21.2 28.8 C 26 22.2, 33 19.6, 40 19.6 C 47 19.6, 54 22.2, 58.8 28.8 C 54.5 26.2, 47.5 24.6, 40 24.6 C 32.5 24.6, 25.5 26.2, 21.2 28.8 Z"
          fill="#ab825d"
        />
        {/* Sombra sutil sob a aba na testa */}
        <path
          d="M 25.2 28.2 C 30 25.4, 35 24.6, 40 24.6 C 45 24.6, 50 25.4, 54.8 28.2 C 49.8 27.2, 45 26.8, 40 26.8 C 35 26.8, 30.2 27.2, 25.2 28.2 Z"
          fill="#8f5d3e"
          opacity="0.35"
        />

        {/* Óculos redondos de armação marrom-âmbar */}
        <line x1="24" y1="34.2" x2="26.8" y2="34.4" stroke="#96612f" strokeWidth="1.7" strokeLinecap="round" />
        <line x1="56" y1="34.2" x2="53.2" y2="34.4" stroke="#96612f" strokeWidth="1.7" strokeLinecap="round" />
        <circle
          cx="32.5"
          cy="35.6"
          r="5.7"
          fill="#ffffff"
          fillOpacity="0.24"
          stroke="#9c6631"
          strokeWidth="1.85"
        />
        <circle
          cx="47.5"
          cy="35.6"
          r="5.7"
          fill="#ffffff"
          fillOpacity="0.24"
          stroke="#9c6631"
          strokeWidth="1.85"
        />
        {/* Ponte central marrom-âmbar */}
        <path d="M 38.2 34.8 Q 40 33.4 41.8 34.8" fill="none" stroke="#9c6631" strokeWidth="1.85" strokeLinecap="round" />
        {/* Reflexo discreto nas lentes */}
        <line x1="29.7" y1="37.8" x2="32.1" y2="33.5" stroke="#ffffff" strokeWidth="0.9" opacity="0.65" strokeLinecap="round" />
        <line x1="44.7" y1="37.8" x2="47.1" y2="33.5" stroke="#ffffff" strokeWidth="0.9" opacity="0.65" strokeLinecap="round" />

        {/* Meia-sombra vertical clássica do estilo flat-design */}
        <rect x="40" y="0" width="40" height="80" fill="#0f172a" opacity="0.075" />
      </g>

      {/* Borda externa sutil do medalhão */}
      <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(15, 23, 42, 0.16)" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Avatar pictograma flat-design para André Rodrigues:
 * - Cabelo crespo alto texturizado no topo com laterais baixas (fade)
 * - Pele marrom escura quente com barba cheia preta contornando mandíbula e queixo
 * - Camisa social azul-gelo de gola aberta sobre fundo amarelo-manteiga pastel com meia-sombra vertical
 */
function AndreRodriguesPictogram({ uid }) {
  const clipId = `avatarClip_${uid || 'andre_rodrigues'}`;

  return (
    <svg
      className="generic-logo-svg prof-avatar-svg prof-pictogram-svg"
      viewBox="0 0 80 80"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Avatar pictograma de André Rodrigues"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="40" cy="40" r="36" />
        </clipPath>
      </defs>

      {/* Círculo de fundo amarelo-manteiga pastel */}
      <circle cx="40" cy="40" r="36" fill="#f3df9c" />

      <g clipPath={`url(#${clipId})`}>
        {/* Ombros e camisa azul-gelo */}
        <path
          d="M 10 80 L 13 64 C 14.5 58, 23 55.5, 31.5 54.5 L 48.5 54.5 C 57 55.5, 65.5 58, 67 64 L 70 80 Z"
          fill="#dce9f6"
        />
        {/* Pescoço + sombra sob o queixo */}
        <path d="M 32.5 49 L 47.5 49 L 48.5 58.5 C 45 63.5, 35 63.5, 31.5 58.5 Z" fill="#7c472f" />
        <path
          d="M 33 51 C 36.5 54.5, 43.5 54.5, 47 51 L 47.5 55.2 C 43.5 58, 36.5 58, 32.5 55.2 Z"
          fill="#633622"
          opacity="0.72"
        />
        {/* Gola aberta da camisa azul-gelo */}
        <path d="M 31 54.5 L 36.5 64 L 27.5 61 Z" fill="#eef5fc" stroke="#b6cce4" strokeWidth="0.9" strokeLinejoin="round" />
        <path d="M 49 54.5 L 43.5 64 L 52.5 61 Z" fill="#eef5fc" stroke="#b6cce4" strokeWidth="0.9" strokeLinejoin="round" />
        <line x1="40" y1="63.5" x2="40" y2="80" stroke="#c7daee" strokeWidth="1" />

        {/* Orelhas */}
        <ellipse cx="23.4" cy="37.5" rx="3.1" ry="4.6" fill="#824c33" />
        <ellipse cx="56.6" cy="37.5" rx="3.1" ry="4.6" fill="#824c33" />

        {/* Rosto (tom de pele marrom quente) */}
        <path
          d="M 24.5 35 C 24.5 22, 30.8 17, 40 17 C 49.2 17, 55.5 22, 55.5 35 C 55.5 46, 49.2 53.6, 40 53.6 C 30.8 53.6, 24.5 46, 24.5 35 Z"
          fill="#8f563b"
        />

        {/* Cabelo crespo alto texturizado no topo com fade lateral */}
        <path
          d="M 24.2 33.5 C 23.2 26, 22.8 18.5, 25 14.5 C 27 11.2, 30.8 10.2, 34 10.6 C 36.2 9.4, 43.8 9.4, 46 10.6 C 49.2 10.2, 53 11.2, 55 14.5 C 57.2 18.5, 56.8 26, 55.8 33.5 L 53.6 33.5 C 53.4 27, 52.4 22.2, 50.6 20.4 C 46.8 18.8, 33.2 18.8, 29.4 20.4 C 27.6 22.2, 26.6 27, 26.4 33.5 Z"
          fill="#1b1614"
        />
        {/* Textura sutil crespa no contorno superior */}
        <circle cx="29.5" cy="12" r="2.6" fill="#1b1614" />
        <circle cx="34.5" cy="10.8" r="2.8" fill="#1b1614" />
        <circle cx="40" cy="10.4" r="2.9" fill="#1b1614" />
        <circle cx="45.5" cy="10.8" r="2.8" fill="#1b1614" />
        <circle cx="50.5" cy="12" r="2.6" fill="#1b1614" />

        {/* Barba cheia preta contornando mandíbula e queixo */}
        <path
          d="M 24.6 39 C 25.4 48.2, 32 54.4, 40 54.4 C 48 54.4, 54.6 48.2, 55.4 39 C 53.4 42.2, 51.4 45.4, 48.4 47.4 C 45.8 49.2, 43 49.8, 40 49.8 C 37 49.8, 34.2 49.2, 31.6 47.4 C 28.6 45.4, 26.6 42.2, 24.6 39 Z"
          fill="#1b1614"
        />

        {/* Meia-sombra vertical clássica do estilo flat-design */}
        <rect x="40" y="0" width="40" height="80" fill="#0f172a" opacity="0.075" />
      </g>

      {/* Borda externa sutil do medalhão */}
      <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(15, 23, 42, 0.16)" strokeWidth="1.5" />
    </svg>
  );
}

const PICTOGRAM_REGISTRY = {
  ...CARNAVALESCOS_PICTOGRAMS,
  ...COREOGRAFOS_PICTOGRAMS,
  ...INTERPRETES_PICTOGRAMS,
  ...MESTRES_BATERIA_PICTOGRAMS,
  ...CASAIS_MSPB_PICTOGRAMS,
  ...DIRETORES_CARNAVAL_PICTOGRAMS,
  'renato lage': RenatoLagePictogram,
  'annik salmon': AnnikSalmonPictogram,
  'jorge silveira': JorgeSilveiraPictogram,
  'sidnei franca': SidneiFrancaPictogram,
  'andre rodrigues': AndreRodriguesPictogram
};

export function hasCustomAvatarPictogram(nome) {
  return Boolean(PICTOGRAM_REGISTRY[normalizeName(nome)]);
}

export default function ProfessionalAvatarPictogram({ card }) {
  const Component = PICTOGRAM_REGISTRY[normalizeName(card?.nome)];
  if (!Component) return null;
  return <Component uid={card?.uid} />;
}
