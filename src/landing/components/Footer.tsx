/**
 * landing/components/Footer.tsx
 * Pie de página organizado en columnas sobre el azul de la paleta.
 */

import type { MouseEvent } from 'react';
import { IconoLanding } from './Icon';

/** Pie con marca, enlaces, servicios, contacto y redes sociales. */
export function Footer() {
  const irA = (evento: MouseEvent<HTMLAnchorElement>, id: string) => {
    evento.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="lp-footer">
      <div className="lp-contenedor">
        <div className="lp-footer__grid">
          <div className="lp-footer__brand">
            <a className="lp-logo lp-logo--claro" href="#inicio" onClick={(evento) => irA(evento, 'inicio')}>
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
            <p>Orden, trazabilidad y claridad para cada solicitud de servicio técnico de tu organización.</p>
            <div className="lp-footer__sociales">
              <a href="#contacto" onClick={(evento) => irA(evento, 'contacto')} aria-label="LinkedIn de ServiGestión"><IconoLanding name="linkedin" size={18} /></a>
              <a href="#contacto" onClick={(evento) => irA(evento, 'contacto')} aria-label="Perfil social de ServiGestión"><IconoLanding name="twitter" size={18} /></a>
              <a href="#contacto" onClick={(evento) => irA(evento, 'contacto')} aria-label="Instagram de ServiGestión"><IconoLanding name="instagram" size={18} /></a>
            </div>
          </div>

          <nav className="lp-footer__col" aria-label="Enlaces de la empresa">
            <h3>Empresa</h3>
            <a href="#inicio" onClick={(evento) => irA(evento, 'inicio')}>Inicio</a>
            <a href="#nosotros" onClick={(evento) => irA(evento, 'nosotros')}>Nosotros</a>
            <a href="#proyectos" onClick={(evento) => irA(evento, 'proyectos')}>Proyectos</a>
            <a href="#faq" onClick={(evento) => irA(evento, 'faq')}>Preguntas frecuentes</a>
          </nav>

          <nav className="lp-footer__col" aria-label="Servicios">
            <h3>Servicios</h3>
            <a href="#servicios" onClick={(evento) => irA(evento, 'servicios')}>Gestión de solicitudes</a>
            <a href="#servicios" onClick={(evento) => irA(evento, 'servicios')}>Asignación de técnicos</a>
            <a href="#servicios" onClick={(evento) => irA(evento, 'servicios')}>Seguimiento en vivo</a>
            <a href="#servicios" onClick={(evento) => irA(evento, 'servicios')}>Dashboard e indicadores</a>
          </nav>

          <div className="lp-footer__col">
            <h3>Contacto</h3>
            <span><IconoLanding name="pin" size={16} /> Guayaquil, Ecuador</span>
            <span><IconoLanding name="mail" size={16} /> hola@servigestion.ec</span>
            <span><IconoLanding name="phone" size={16} /> +593 4 000 0000</span>
            <a className="lp-footer__cta" href="#contacto" onClick={(evento) => irA(evento, 'contacto')}>
              Solicitar demo <IconoLanding name="arrow" size={15} />
            </a>
          </div>
        </div>

        <div className="lp-footer__bottom">
          <span>© {new Date().getFullYear()} ServiGestión. Todos los derechos reservados.</span>
          <span>Hecho para equipos que valoran el orden y la claridad.</span>
        </div>
      </div>
    </footer>
  );
}
