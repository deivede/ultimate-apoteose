import { useState, useEffect } from 'react';

const MOBILE_UA_REGEX =
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i;

/**
 * Detecta se o ambiente atual corresponde a um celular ou dispositivo móvel.
 * Combina User-Agent móvel, largura de viewport (<= 768px) e ponteiro touch (pointer: coarse).
 */
export function detectMobileDevice({
  userAgent = '',
  innerWidth = 1280,
  coarsePointer = false,
  maxTouchPoints = 0
} = {}) {
  if (MOBILE_UA_REGEX.test(String(userAgent || ''))) {
    return true;
  }
  if (typeof innerWidth === 'number' && innerWidth <= 768) {
    return true;
  }
  if ((coarsePointer || maxTouchPoints > 0) && innerWidth <= 960) {
    return true;
  }
  return false;
}

function readBrowserMobileState() {
  if (typeof window === 'undefined') return false;
  const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const maxTouchPoints =
    typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 0 : 0;
  const coarsePointer =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(pointer: coarse)').matches
      : false;

  return detectMobileDevice({
    userAgent,
    innerWidth: window.innerWidth,
    coarsePointer,
    maxTouchPoints
  });
}

/**
 * Hook React que monitora se o jogador está em um dispositivo móvel/celular
 * e aplica a classe `is-mobile-device` no `document.body`.
 */
export function useIsMobileDevice() {
  const [isMobile, setIsMobile] = useState(readBrowserMobileState);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const update = () => {
      const mobileNow = readBrowserMobileState();
      setIsMobile(mobileNow);
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.toggle('is-mobile-device', mobileNow);
      }
    };

    update();
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);

    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.remove('is-mobile-device');
      }
    };
  }, []);

  return isMobile;
}

/**
 * Resolve a aba mobile ('deck' | 'cartas') ao finalizar um gesto de deslize horizontal.
 * - No deck: deslizar para a esquerda (deltaX <= -threshold) abre 'cartas'.
 * - Nas cartas: deslizar para a direita (deltaX >= threshold) volta para 'deck'.
 */
export function resolveMobileSwipeTab({ currentTab = 'deck', deltaX = 0, threshold = 55 } = {}) {
  if (currentTab === 'deck' && deltaX <= -threshold) {
    return 'cartas';
  }
  if (currentTab === 'cartas' && deltaX >= threshold) {
    return 'deck';
  }
  return currentTab;
}
