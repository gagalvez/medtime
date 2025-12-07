// src/hooks/useMediaQuery.js
// Aplicando SRP - Hook reutilizable para responsive design

import { useState, useEffect } from 'react';

/**
 * Hook personalizado para detectar media queries
 * @param {string} query - Media query string (ej: '(min-width: 768px)')
 * @returns {boolean} - true si la media query coincide
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const media = window.matchMedia(query);

    // Listener para cambios
    const listener = (e) => {
      setMatches(e.matches);
    };

    // Agregar listener
    media.addEventListener('change', listener);

    // Cleanup
    return () => {
      media.removeEventListener('change', listener);
    };
  }, [query]);

  return matches;
}

// Hooks de utilidad basados en useMediaQuery
export function useIsMobile() {
  return useMediaQuery('(max-width: 767px)');
}

export function useIsTablet() {
  return useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
}

export function useIsDesktop() {
  return useMediaQuery('(min-width: 1024px)');
}
