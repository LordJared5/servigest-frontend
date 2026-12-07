/**
 * landing/components/Toast.tsx
 * Notificación de confirmación con cierre automático y role="status".
 */

import { useEffect } from 'react';
import { IconoLanding } from './Icon';

type Props = {
  mensaje: string;
  detalle?: string;
  onClose: () => void;
  duracion?: number;
};

/** Toast accesible: se anuncia al lector de pantalla y desaparece solo. */
export function Toast({ mensaje, detalle, onClose, duracion = 5000 }: Props) {
  useEffect(() => {
    const temporizador = window.setTimeout(onClose, duracion);
    return () => window.clearTimeout(temporizador);
  }, [onClose, duracion]);

  return (
    <div className="lp-toast" role="status" aria-live="polite">
      <span className="lp-toast__icon">
        <IconoLanding name="check" size={18} />
      </span>
      <div className="lp-toast__texto">
        <strong>{mensaje}</strong>
        {detalle && <span>{detalle}</span>}
      </div>
      <button className="lp-toast__cerrar" type="button" onClick={onClose} aria-label="Cerrar notificación">
        <IconoLanding name="close" size={16} />
      </button>
    </div>
  );
}
