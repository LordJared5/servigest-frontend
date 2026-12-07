/**
 * landing/hooks/useReveal.ts
 * Aplica un fade-in sutil a los elementos .lp-reveal cuando entran en viewport.
 * Respeta prefers-reduced-motion desde CSS.
 */

import { useEffect } from 'react';

export function useReveal(): void {
  useEffect(() => {
    const nodos = document.querySelectorAll<HTMLElement>('.lp-reveal');

    if (!('IntersectionObserver' in window)) {
      nodos.forEach((nodo) => nodo.classList.add('is-visible'));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            (entrada.target as HTMLElement).classList.add('is-visible');
            observador.unobserve(entrada.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    nodos.forEach((nodo) => observador.observe(nodo));
    return () => observador.disconnect();
  }, []);
}
