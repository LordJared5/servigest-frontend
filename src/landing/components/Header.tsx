/**
 * landing/components/Header.tsx
 * Cabecera fija y compacta: marca, navegación con estado activo y CTA.
 */

import { useEffect, useState, type MouseEvent } from 'react';
import { Boton } from './Button';
import { IconoLanding } from './Icon';

export const SECCIONES = [
  { id: 'inicio', etiqueta: 'Inicio' },
  { id: 'servicios', etiqueta: 'Servicios' },
  { id: 'nosotros', etiqueta: 'Nosotros' },
  { id: 'proyectos', etiqueta: 'Proyectos' },
  { id: 'faq', etiqueta: 'Preguntas frecuentes' },
  { id: 'contacto', etiqueta: 'Contacto' },
] as const;

export const IDS_SECCIONES: string[] = SECCIONES.map((seccion) => seccion.id);

type Props = { activo: string };

/** Navegación principal; en móvil se colapsa en un menú hamburguesa. */
export function Cabecera({ activo }: Props) {
  const [abierto, setAbierto] = useState(false);
  const [desplazado, setDesplazado] = useState(false);

  useEffect(() => {
    const alDesplazar = () => setDesplazado(window.scrollY > 10);
    alDesplazar();
    window.addEventListener('scroll', alDesplazar, { passive: true });
    return () => window.removeEventListener('scroll', alDesplazar);
  }, []);

  const irA = (evento: MouseEvent<HTMLAnchorElement>, id: string) => {
    evento.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setAbierto(false);
  };

  return (
    <header className={`lp-header${desplazado ? ' is-scrolled' : ''}`}>
      <div className="lp-contenedor lp-header__inner">
        <a className="lp-logo" href="#inicio" onClick={(evento) => irA(evento, 'inicio')}>
          <span className="lp-logo__mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" width="38" height="38" fill="none">
              <rect x="1.5" y="1.5" width="37" height="37" rx="11" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12.5 26.5c0-5.8 15-5.8 15-11.7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="27.5" cy="14.6" r="2.4" fill="currentColor" />
              <circle cx="12.5" cy="26.5" r="2.4" fill="currentColor" />
            </svg>
          </span>
          <span className="lp-logo__texto">
            <strong>ServiGestión</strong>
            <small>Gestión de servicios</small>
          </span>
        </a>

        <nav id="lp-nav" className={`lp-nav${abierto ? ' is-open' : ''}`} aria-label="Navegación principal">
          {SECCIONES.map((seccion) => (
            <a
              key={seccion.id}
              className={`lp-nav__link${activo === seccion.id ? ' is-active' : ''}`}
              href={`#${seccion.id}`}
              onClick={(evento) => irA(evento, seccion.id)}
              aria-current={activo === seccion.id ? 'page' : undefined}
            >
              {seccion.etiqueta}
            </a>
          ))}
          <div className="lp-nav__acciones">
            <Boton href="#contacto" size="sm">
              Solicitar demo
            </Boton>
          </div>
        </nav>

        <button
          className="lp-menu-btn"
          type="button"
          aria-expanded={abierto}
          aria-controls="lp-nav"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setAbierto((valor) => !valor)}
        >
          <IconoLanding name={abierto ? 'close' : 'menu'} size={22} />
        </button>
      </div>
    </header>
  );
}
