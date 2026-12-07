/**
 * landing/components/DashboardMockup.tsx
 * Mockup del panel real de ServiGestión, construido solo con HTML/CSS.
 * No depende de imágenes externas: mantiene la identidad visual de la app.
 */

type Props = {
  compact?: boolean;
  cargando?: boolean;
};

/** Vista previa accesible del dashboard (role="img" + aria-label). */
export function DashboardMockup({ compact = false, cargando = false }: Props) {
  const barras = [42, 68, 55, 88, 64, 76, 95, 58];

  return (
    <div
      className={`lp-mockup${compact ? ' lp-mockup--compact' : ''}`}
      role="img"
      aria-label="Vista previa del panel de control de ServiGestión con indicadores y gráficos"
    >
      <div className="lp-mockup__bar">
        <span className="lp-mockup__dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="lp-mockup__url">servigestion.app / panel</span>
        <span className="lp-mockup__live"><i aria-hidden="true" /> En vivo</span>
      </div>

      <div className="lp-mockup__body">
        <aside className="lp-mockup__side" aria-hidden="true">
          <span className="is-active"><i className="lp-mockup__glyph lp-mockup__glyph--grid" /> Panel</span>
          <span><i className="lp-mockup__glyph lp-mockup__glyph--list" /> Solicitudes</span>
          <span><i className="lp-mockup__glyph lp-mockup__glyph--bell" /> Notificaciones</span>
          <span><i className="lp-mockup__glyph lp-mockup__glyph--users" /> Clientes</span>
          <span><i className="lp-mockup__glyph lp-mockup__glyph--gear" /> Catálogos</span>
        </aside>

        <div className="lp-mockup__main">
          <div className="lp-mockup__head">
            <div>
              <small>PANEL OPERATIVO</small>
              <strong>Resumen de la operación</strong>
            </div>
            <span className="lp-mockup__pill">SSE activo</span>
          </div>

          <div className="lp-mockup__stats">
            {[
              { etiqueta: 'Solicitudes', valor: '128' },
              { etiqueta: 'En proceso', valor: '24' },
              { etiqueta: 'Cumplimiento SLA', valor: '96%' },
            ].map((dato) => (
              <div className="lp-mockup__stat" key={dato.etiqueta}>
                <small>{dato.etiqueta}</small>
                {cargando ? <span className="lp-skeleton lp-skeleton--value" /> : <strong>{dato.valor}</strong>}
                <span className="lp-mockup__trend">↗ 8.2%</span>
              </div>
            ))}
          </div>

          <div className="lp-mockup__chart">
            <div className="lp-mockup__chart-head">
              <small>EVOLUCIÓN DE SOLICITUDES</small>
              <span>Últimos 8 periodos</span>
            </div>
            <div className="lp-mockup__bars" aria-hidden="true">
              {barras.map((alto, indice) => (
                <span
                  key={indice}
                  className={cargando ? 'lp-skeleton lp-skeleton--bar' : ''}
                  style={cargando ? undefined : { height: `${alto}%` }}
                />
              ))}
            </div>
          </div>

          <div className="lp-mockup__rows" aria-hidden="true">
            <span><i /> Registro de servicio técnico <b>RESUELTA</b></span>
            <span><i /> Mantenimiento preventivo <b>ASIGNADA</b></span>
          </div>
        </div>
      </div>
    </div>
  );
}
