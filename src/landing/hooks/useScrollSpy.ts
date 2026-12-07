/**
 * landing/hooks/useScrollSpy.ts
 * Marca como activo el enlace del menú correspondiente a la sección visible.
 */

import { useEffect, useState } from 'react';

export function useScrollSpy(ids: string[], offset = 130): string {
  const [activo, setActivo] = useState(ids[0] ?? '');

  useEffect(() => {
    const actualizar = () => {
      let actual = ids[0] ?? '';

      for (const id of ids) {
        const seccion = document.getElementById(id);
        if (seccion && seccion.getBoundingClientRect().top <= offset) {
          actual = id;
        }
      }

      // Al llegar al final de la página, el último enlace queda activo.
      const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (alFinal) actual = ids[ids.length - 1] ?? actual;

      setActivo(actual);
    };

    actualizar();
    window.addEventListener('scroll', actualizar, { passive: true });
    window.addEventListener('resize', actualizar);
    return () => {
      window.removeEventListener('scroll', actualizar);
      window.removeEventListener('resize', actualizar);
    };
  }, [ids, offset]);

  return activo;
}
