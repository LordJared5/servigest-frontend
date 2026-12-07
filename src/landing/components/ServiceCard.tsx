/**
 * landing/components/ServiceCard.tsx
 * Tarjeta de servicio/característica con enlace "Ver más".
 */

import { Boton } from './Button';
import { IconoLanding, type NombreIconoLanding } from './Icon';

type Props = {
  icono: NombreIconoLanding;
  titulo: string;
  descripcion: string;
  href: string;
};

/** Tarjeta de capacidad del producto, con hover sutil y enlace de detalle. */
export function ServiceCard({ icono, titulo, descripcion, href }: Props) {
  return (
    <article className="lp-service lp-reveal">
      <span className="lp-service__icono"><IconoLanding name={icono} size={22} /></span>
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      <a className="lp-service__link" href={href}>
        Ver más <IconoLanding name="arrow" size={16} />
      </a>
    </article>
  );
}
