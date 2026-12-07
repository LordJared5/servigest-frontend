/**
 * landing/components/Hero.tsx
 * Hero editorial: mockup en arco a la izquierda, titular serif a la derecha.
 */

import { Boton } from './Button';
import { DashboardMockup } from './DashboardMockup';

/** Primer impacto: una sola idea, un CTA y una imagen con recorte en arco. */
export function Hero() {
  return (
    <section className="lp-hero" id="inicio" aria-labelledby="lp-hero-title">
      <div className="lp-contenedor lp-hero__grid">
        <div className="lp-hero__visual lp-reveal">
          <span className="lp-orbit" aria-hidden="true" />
          <span className="lp-orbit lp-orbit--dos" aria-hidden="true" />
          <span className="lp-hero__linea" aria-hidden="true" />
          <DashboardMockup />
          <span className="lp-hero__bloque" aria-hidden="true" />
        </div>

        <div className="lp-hero__copy lp-reveal">
          <span className="lp-eyebrow"><i aria-hidden="true" /> Plataforma de gestión de servicios</span>
          <h1 id="lp-hero-title">
            Gestiona tus servicios con <em>claridad</em>
          </h1>
          <p className="lp-hero__lead">
            Un lugar para registrar, asignar y seguir cada servicio. Información clara,
            responsables definidos y decisiones bien fundamentadas.
          </p>
          <div className="lp-hero__acciones">
            <Boton href="#contacto" icon="arrow" iconEnd>
              Solicitar demo
            </Boton>
            <Boton href="#proyectos" variant="secondary">
              Ver la plataforma
            </Boton>
          </div>
        </div>
      </div>
    </section>
  );
}
