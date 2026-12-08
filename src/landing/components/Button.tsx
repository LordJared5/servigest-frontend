/**
 * landing/components/Button.tsx
 * Botón reutilizable: enlace (<a>) o botón (<button>) con la misma apariencia.
 */

import type { ReactNode } from 'react';
import { IconoLanding, type NombreIconoLanding } from './Icon';

type Variante = 'primary' | 'secondary' | 'ghost' | 'light' | 'outline';
type Tamano = 'sm' | 'md' | 'lg';

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variante;
  size?: Tamano;
  icon?: NombreIconoLanding;
  iconEnd?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  ariaLabel?: string;
};

/** Botón principal, secundario (outline) o ghost, con estados hover/active/focus/disabled. */
export function Boton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  icon,
  iconEnd = false,
  type = 'button',
  disabled = false,
  loading = false,
  className = '',
  ariaLabel,
}: Props) {
  const clases = [
    'lp-btn',
    `lp-btn--${variant}`,
    `lp-btn--${size}`,
    loading ? 'is-loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const contenido = (
    <>
      {icon && !iconEnd && <IconoLanding name={icon} size={size === 'sm' ? 16 : 18} />}
      <span>{loading ? 'Enviando…' : children}</span>
      {icon && iconEnd && <IconoLanding name={icon} size={size === 'sm' ? 16 : 18} />}
      {loading && <span className="lp-btn__spinner" aria-hidden="true" />}
    </>
  );

  if (href && !disabled) {
    return (
      <a className={clases} href={href} onClick={onClick} aria-label={ariaLabel}>
        {contenido}
      </a>
    );
  }

  return (
    <button
      className={clases}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
    >
      {contenido}
    </button>
  );
}
