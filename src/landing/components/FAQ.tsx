/**
 * landing/components/FAQ.tsx
 * Preguntas frecuentes en acordeón accesible (aria-expanded / aria-controls).
 */

import { useState } from 'react';
import { IconoLanding } from './Icon';

const PREGUNTAS = [
  {
    pregunta: '¿Qué es ServiGestión?',
    respuesta:
      'Es una plataforma web para gestionar el ciclo completo de solicitudes de servicio técnico: registro, aprobación, asignación, seguimiento, resolución y cierre, con indicadores en tiempo real.',
  },
  {
    pregunta: '¿Quiénes pueden usar la plataforma?',
    respuesta:
      'Cuatro roles con permisos diferenciados: cliente, coordinador, técnico y administrador. Cada uno ve solo la información que le corresponde y las acciones que su rol permite.',
  },
  {
    pregunta: '¿Cómo se asigna un técnico?',
    respuesta:
      'El sistema valida que el técnico esté activo y disponible, que posea la especialidad de la categoría y que no supere su carga máxima de trabajo. Las reasignaciones requieren un motivo.',
  },
  {
    pregunta: '¿Queda registro de los cambios?',
    respuesta:
      'Sí. Cada transición de estado genera un historial inalterable con usuario, fecha y motivo. Además, las notificaciones llegan en vivo mediante Server-Sent Events.',
  },
  {
    pregunta: '¿Puedo conocer la plataforma antes de decidir?',
    respuesta:
      'Claro. Solicita una demo desde el formulario de contacto y te mostraremos el flujo completo con datos de ejemplo, sin compromiso.',
  },
];

/** Acordeón de preguntas frecuentes; solo una respuesta abierta a la vez. */
export function FAQ() {
  const [abierta, setAbierta] = useState<number | null>(0);

  return (
    <div className="lp-faq lp-reveal">
      {PREGUNTAS.map((item, indice) => {
        const abierto = abierta === indice;
        const idPanel = `lp-faq-panel-${indice}`;
        const idBoton = `lp-faq-boton-${indice}`;

        return (
          <div className={`lp-faq__item${abierto ? ' is-open' : ''}`} key={item.pregunta}>
            <h3>
              <button
                type="button"
                id={idBoton}
                className="lp-faq__trigger"
                aria-expanded={abierto}
                aria-controls={idPanel}
                onClick={() => setAbierta(abierto ? null : indice)}
              >
                <span>{item.pregunta}</span>
                <IconoLanding name="chevron" size={19} />
              </button>
            </h3>
            <div id={idPanel} role="region" aria-labelledby={idBoton} className="lp-faq__panel" hidden={!abierto}>
              <p>{item.respuesta}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
