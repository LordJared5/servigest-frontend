/**
 * landing/components/Steps.tsx
 * Tres pasos numerados con línea conectora.
 */

const PASOS = [
  {
    numero: '01',
    titulo: 'Registra la solicitud',
    texto: 'Cliente o coordinador describe el servicio, la sede y la prioridad. El sistema genera un código único y calcula el plazo.',
  },
  {
    numero: '02',
    titulo: 'Asigna al especialista',
    texto: 'Aprueba y asigna al técnico según especialidad, disponibilidad y carga de trabajo. Queda registrado en el historial.',
  },
  {
    numero: '03',
    titulo: 'Seguimiento y cierre',
    texto: 'El técnico registra avances y resolución. Cliente y equipo reciben notificaciones en vivo hasta cerrar el servicio.',
  },
];

/** Proceso de trabajo en tres pasos, con línea conectora en escritorio. */
export function Steps() {
  return (
    <ol className="lp-steps">
      {PASOS.map((paso) => (
        <li className="lp-step lp-reveal" key={paso.numero}>
          <span className="lp-step__numero">{paso.numero}</span>
          <h3>{paso.titulo}</h3>
          <p>{paso.texto}</p>
        </li>
      ))}
    </ol>
  );
}
