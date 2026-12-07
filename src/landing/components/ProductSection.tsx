/**
 * landing/components/ProductSection.tsx
 * Sección "Proyectos": capturas del sistema y beneficios de uso real.
 */

import { useEffect, useState } from 'react';
import { Boton } from './Button';
import { IconoLanding } from './Icon';
import { DashboardMockup } from './DashboardMockup';

const BENEFICIOS = [
  'Estados y prioridades visibles en tiempo real',
  'Asignación por especialidad, disponibilidad y carga',
  'Historial inalterable de cada transición',
  'Notificaciones en vivo sin recargar la página',
  'Indicadores y cumplimiento de SLA por rol',
];

/** Miniatura del listado de solicitudes que acompaña al dashboard. */
function ListadoMockup({ cargando }: { cargando: boolean }) {
  const filas = [
    { codigo: 'SRV-2026-018', estado: 'EN PROCESO', tecnico: 'M. Torres' },
    { codigo: 'SRV-2026-017', estado: 'ASIGNADA', tecnico: 'L. Vega' },
    { codigo: 'SRV-2026-016', estado: 'RESUELTA', tecnico: 'A. Ruiz' },
  ];

  return (
    <div className="lp-listado" role="img" aria-label="Vista previa del listado de solicitudes de ServiGestión">
      <div className="lp-listado__head">
        <strong>Solicitudes recientes</strong>
        <span>Ver todas →</span>
      </div>
      <div className="lp-listado__fila lp-listado__fila--head">
        <span>CÓDIGO</span><span>ESTADO</span><span>RESPONSABLE</span>
      </div>
      {filas.map((fila) => (
        <div className="lp-listado__fila" key={fila.codigo}>
          <span>{fila.codigo}</span>
          <span><i className="lp-chip" data-estado={fila.estado}>{cargando ? '' : fila.estado}</i></span>
          <span>{cargando ? '' : fila.tecnico}</span>
        </div>
      ))}
    </div>
  );
}

/** Muestra la aplicación con capturas y una lista de beneficios concretos. */
export function ProductSection() {
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const temporizador = window.setTimeout(() => setCargando(false), 900);
    return () => window.clearTimeout(temporizador);
  }, []);

  return (
    <section className="lp-section lp-product" id="proyectos" aria-labelledby="lp-product-title">
      <div className="lp-contenedor lp-product__grid">
        <div className="lp-product__visual lp-reveal">
          <span className="lp-puntos lp-puntos--suaves" aria-hidden="true" />
          <DashboardMockup compact cargando={cargando} />
          <ListadoMockup cargando={cargando} />
        </div>

        <div className="lp-product__copy lp-reveal">
          <span className="lp-eyebrow">LA PLATAFORMA EN ACCIÓN</span>
          <h2 id="lp-product-title">Todo tu equipo, en una sola vista</h2>
          <p className="lp-section__lead">
            Diseñada para operar con claridad: cada solicitud tiene un responsable, un estado y un
            historial verificable. Sin hojas de cálculo ni mensajes perdidos.
          </p>

          <ul className="lp-beneficios">
            {BENEFICIOS.map((beneficio) => (
              <li key={beneficio}>
                <span className="lp-beneficios__icono"><IconoLanding name="check" size={17} /></span>
                {beneficio}
              </li>
            ))}
          </ul>

          <Boton href="/login" variant="secondary" icon="arrow" iconEnd>
            Explorar la plataforma
          </Boton>
        </div>
      </div>
    </section>
  );
}
