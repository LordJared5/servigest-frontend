# 02 — Diseño UI/UX

Sistema visual único para la landing y la aplicación. Todas las decisiones están centralizadas en `src/styles.css` (variables globales), `src/theme.css` (ajustes editoriales) y `src/landing/landing.css` (variables `--lp-*`).

## 1. Paleta

| Uso | Color |
| :--- | :--- |
| Fondo general | `#EDEEEE` |
| Fondo alterno de secciones | `#F6F6F5` |
| Superficies y tarjetas | `#FFFFFF` |
| Texto principal | `#5D5C61` |
| Texto secundario legible | `#5D5C61` en peso 300–400 (`#85858A` queda reservado para detalles no críticos) |
| Bloque de contraste y formas decorativas | `#B1A296` |
| Acento (CTA, activo, enlaces) | `#557A95` |
| Hover / activo del acento | `#456579` |
| Complementario (íconos, checks, gráficos) | `#7395AE` |
| Líneas y bordes (1 px) | `#D8D6D3` |

**Excepción de estado acordada:** verde suave (`#E7F0EA` / `#3F6B54` / `#C6DDCE`) para *activo / activa / disponible / operativo / resuelta*, y rojo suave (`#F8E9E7` / `#9E544B` / `#E8CBC6`) para *inactivo / inactiva / cancelada / pendiente de información*. Se introdujo para diferenciar estados de forma inmediata; ambos cumplen AA (5,24:1 y 4,66:1).

El acento `#557A95` ocupa menos del 5 % de la superficie visible: se usa en botones, enlaces activos, indicadores y pequeños detalles, nunca en bloques grandes salvo el CTA final.

## 2. Tipografía

Fuentes cargadas desde Google Fonts en `index.html`:

- **Cormorant Garamond** 400, 500 e itálico 400 → titulares (`--serif`, `--font-condensed`).
- **Inter** 300, 400 y 500 → cuerpo e interfaz (`--sans`, `--font-sans`).

| Elemento | Estilo |
| :--- | :--- |
| H1 | Serif 400, `clamp(2rem, 3.6vw, 3.25rem)`, `line-height 1,15`, máximo 22 ch y 3 líneas. |
| H2 | Serif 400, 1,75–2,25 rem. |
| H3 / botones / etiquetas | Inter 500, 11–17 px, mayúsculas con `letter-spacing .08em` cuando aplica. |
| Cuerpo | Inter 300–400, 15–16 px, `line-height 1,6–1,7`, máximo 56 ch. |
| Cifras | Serif 40 px en indicadores; se permite peso 500 solo en contadores puntuales. |

Está prohibido usar pesos 700–900 en titulares o botones.

## 3. Componentes reutilizables

**Landing** (`src/landing/components/`): `Header`, `Hero`, `DashboardMockup`, `StatCard`, `ServiceCard`, `Steps`, `ProductSection`, `FAQ`, `ContactForm`, `Footer`, `Button`, `Toast`, `Icon`. Hooks: `useScrollSpy`, `useReveal`.

**Aplicación** (`src/components/`): `Estructura` (layout lateral + topbar), `Ui` (`Etiqueta`, `EtiquetaEstado`, `EtiquetaPrioridad`, `EncabezadoPagina`, `Tarjeta`, `TarjetaEstadistica`, `Modal`, `Paginacion`), `AuthContext`, `RequireAuth`, `Toast`, `Feedback`, `PasswordField`, `Icon`.

Convenciones:

- Botones: altura 40–44 px, padding horizontal 24 px, radio 999 px, Inter 500 12–13 px en mayúsculas; estados hover, active, focus (`outline 2px #7395AE`, offset 2 px) y disabled.
- Tarjetas: fondo blanco, radio 12 px, borde 1 px `#D8D6D3`, sombra `0 1px 2px rgba(93,92,97,.06)`; separadas por 18–24 px.
- Tablas: cabecera en mayúsculas pequeñas, celdas con 16 px de padding, actions apiladas en columna con el mismo ancho.
- Pestañas: bloques con índice serif, ícono lineal y etiqueta; activo con fondo tenue, borde de acento y línea inferior.
- Especialidades: lista con punto `#7395AE`, nombre y nivel en dos líneas, sin pastillas.
- Toasts: confirmación en `#557A95` con texto blanco; cierre automático y `role="status"`.

## 4. Pantallas principales

| Pantalla | Composición |
| :--- | :--- |
| Landing | Hero con mockup en arco y bloque taupe · 3 indicadores · 3 servicios · 3 pasos · producto · FAQ · CTA · contacto · footer. |
| Acceso | Panel editorial con círculo decorativo y beneficios numerados · tarjeta de formulario a la derecha. |
| Dashboard | Indicadores separados · distribución por estado/prioridad · evolución · carga por técnico. |
| Solicitudes | Buscador, filtros, tabla paginada con estados y prioridades semánticas. |
| Detalle | Encabezado con acciones · descripción · adjuntos · historial · estado y responsable. |
| Catálogos | Pestañas de especialidades, categorías, parámetros y feriados. |
| Perfil / notificaciones | Datos personales y bandeja con filtro de no leídas. |

## 5. Responsive y accesibilidad

- Mobile-first: rejillas 3 → 2 → 1; hero apilado con texto primero; menú hamburguesa.
- Espaciado vertical de sección: 96–128 px en escritorio, 64 px en móvil; contenedor máximo 1120 px en landing.
- Contraste mínimo AA verificado con Lighthouse (1,00 en accesibilidad en las vistas revisadas).
- Foco visible, `aria-expanded`/`aria-controls` en acordeones, `aria-current` en menú, `role="tablist"` en pestañas, `aria-invalid` y `aria-describedby` en campos con error, `alt`/`aria-label` en gráficos decorativos.
- `prefers-reduced-motion` desactiva animaciones y scroll suave.
- Skeletons ligeros en la vista previa del producto durante la carga inicial.
