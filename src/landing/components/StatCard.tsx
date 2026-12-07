/**
 * landing/components/StatCard.tsx
 * Tarjeta de indicador para la franja de estadísticas.
 */

import { IconoLanding, type NombreIconoLanding } from './Icon';

type Props = {
  valor: string;
  etiqueta: string;
  detalle: string;
  icono: NombreIconoLanding;
};

/** Indicador limpio con icono lineal, cifra destacada y contexto breve. */
export function StatCard({ valor, etiqueta, detalle, icono }: Props) {
  return (
    <article className="lp-stat lp-reveal">
      <span className="lp-stat__icono"><IconoLanding name={icono} size={20} /></span>
      <strong className="lp-stat__valor">{valor}</strong>
      <h3 className="lp-stat__etiqueta">{etiqueta}</h3>
      <p className="lp-stat__detalle">{detalle}</p>
    </article>
  );
}
