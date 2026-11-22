import React from 'react';

/**
 * Ícones em contorno dourado para os espaços vazios do deck,
 * representando cada função de trabalho / categoria.
 */
export default function SlotRoleIcon({ tipo, className = 'slot-empty-role-icon' }) {
  const commonProps = {
    className,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: '#eca345',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': 'true'
  };

  switch (tipo) {
    case 'escola':
      // Pavilhão / Templo clássico da escola de samba
      return (
        <svg {...commonProps}>
          <path d="M8 18 L24 8 L40 18 Z" />
          <line x1="10" y1="21" x2="38" y2="21" />
          <line x1="14" y1="21" x2="14" y2="35" />
          <line x1="20.5" y1="21" x2="20.5" y2="35" />
          <line x1="27.5" y1="21" x2="27.5" y2="35" />
          <line x1="34" y1="21" x2="34" y2="35" />
          <path d="M8 35 H40 V39 H8 Z" />
        </svg>
      );

    case 'carnavalesco':
      // Paleta de artista e pincel
      return (
        <svg {...commonProps}>
          <path d="M24 9 C14 9 8 16 8 24 C8 32 14 38 22 38 C25 38 26.5 36.5 26.5 34.5 C26.5 33 25.5 32 25.5 30.5 C25.5 28.8 27 27.5 29 27.5 H33 C37.5 27.5 40 24.5 40 20.5 C40 14 33 9 24 9 Z" />
          <circle cx="16.5" cy="20" r="2" />
          <circle cx="22.5" cy="15.5" r="2" />
          <circle cx="30" cy="16.5" r="2" />
          <circle cx="16" cy="28" r="2.2" />
          <circle cx="33" cy="22" r="1.8" />
        </svg>
      );

    case 'enredo':
      // Pergaminho / Rolo de história
      return (
        <svg {...commonProps}>
          <path d="M13 11 H33 C36 11 38 13 38 16 V19 H33 V33 C33 36 31 38 28 38 H13 C10 38 8 36 8 33 V30 H13 V16 C13 13 11 11 13 11 Z" />
          <path d="M13 11 C15.5 11 17 13 17 16 V33 C17 36 15.5 38 13 38" />
          <line x1="21" y1="18" x2="29" y2="18" />
          <line x1="21" y1="24" x2="29" y2="24" />
          <line x1="21" y1="30" x2="26" y2="30" />
        </svg>
      );

    case 'samba':
      // Notas musicais ligadas
      return (
        <svg {...commonProps}>
          <path d="M18 33 V14 L36 10 V29" />
          <line x1="18" y1="19" x2="36" y2="15" />
          <circle cx="14" cy="34" r="4.5" />
          <circle cx="32" cy="30" r="4.5" />
        </svg>
      );

    case 'interprete':
      // Microfone clássico
      return (
        <svg {...commonProps}>
          <rect x="19" y="8" width="10" height="17" rx="5" />
          <line x1="19" y1="15" x2="29" y2="15" />
          <path d="M14 21 C14 27 18.5 31 24 31 C29.5 31 34 27 34 21" />
          <line x1="24" y1="31" x2="24" y2="39" />
          <line x1="17" y1="39" x2="31" y2="39" />
        </svg>
      );

    case 'coreografo':
      // Máscara de carnaval / teatro
      return (
        <svg {...commonProps}>
          <path d="M9 15 C14 12 20 14 24 17 C28 14 34 12 39 15 C40 24 36 33 24 36 C12 33 8 24 9 15 Z" />
          <ellipse cx="17.5" cy="22" rx="3.2" ry="2" />
          <ellipse cx="30.5" cy="22" rx="3.2" ry="2" />
          <path d="M19.5 28.5 Q24 31.5 28.5 28.5" />
        </svg>
      );

    case 'mestre_bateria':
      // Tambor / Surdo com baquetas
      return (
        <svg {...commonProps}>
          <ellipse cx="24" cy="20" rx="14" ry="5.5" />
          <path d="M10 20 V33 C10 36 16.3 38.5 24 38.5 C31.7 38.5 38 36 38 33 V20" />
          <line x1="16" y1="24.5" x2="16" y2="37" />
          <line x1="24" y1="25.5" x2="24" y2="38.5" />
          <line x1="32" y1="24.5" x2="32" y2="37" />
          <line x1="12" y1="10" x2="22" y2="19" />
          <line x1="36" y1="10" x2="26" y2="19" />
        </svg>
      );

    case 'diretor_carnaval':
      // Prancheta de coordenação / harmonia
      return (
        <svg {...commonProps}>
          <rect x="12" y="12" width="24" height="28" rx="3" />
          <path d="M19 12 V9.5 C19 8.4 19.9 7.5 21 7.5 H27 C28.1 7.5 29 8.4 29 9.5 V12" />
          <line x1="17" y1="20" x2="31" y2="20" />
          <line x1="17" y1="26" x2="31" y2="26" />
          <line x1="17" y1="32" x2="25" y2="32" />
        </svg>
      );

    case 'casal_mspb':
      // Pavilhão / Bandeira da escola
      return (
        <svg {...commonProps}>
          <line x1="13" y1="9" x2="13" y2="40" />
          <circle cx="13" cy="8" r="1.8" />
          <path d="M13 11 C19 9 24 14 30 12 C33 11 36 10 37 11 V26 C35 25 32 26 29 27 C23 29 19 24 13 26 Z" />
          <path d="M24 15.5 L25.3 18.2 L28.2 18.6 L26.1 20.6 L26.6 23.5 L24 22.1 L21.4 23.5 L21.9 20.6 L19.8 18.6 L22.7 18.2 Z" />
        </svg>
      );

    default:
      return (
        <svg {...commonProps}>
          <circle cx="24" cy="24" r="12" />
        </svg>
      );
  }
}
