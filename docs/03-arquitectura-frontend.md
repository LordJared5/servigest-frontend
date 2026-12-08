# 03 — Arquitectura del frontend

## 1. Stack

- React 18 + TypeScript 5 + Vite 5.
- React Router 6, TanStack Query 5, React Hook Form + Zod.
- Playwright para E2E, Vitest en el backend para unitarias.
- pnpm vía Corepack; `packages/shared` enlazado con `link:./packages/shared`.

## 2. Estructura de carpetas

```
src/
  app/            Aplicacion (rutas) y ProveedoresAplicacion
  auth/           AuthContext y RequireAuth
  components/     Layout, Ui, Feedback, Icon, Toast, PasswordField
  hooks/          useNotifications
  lib/            api.ts, types.ts, utils.ts
  pages/          Login, Dashboard, Solicitudes, Detalle, NuevaSolicitud,
                  Notificaciones, Perfil, Usuarios, Clientes, Técnicos,
                  Catálogos, Olvidar/Restablecer contraseña, 404
  landing/        LandingPage, components/, hooks/, landing.css
  styles.css      Variables globales y estilos de la aplicación
  theme.css       Capa editorial aplicada después de styles.css
```

Orden de carga: `main.tsx` importa `styles.css` y después `theme.css`, por lo que la capa editorial gana en caso de colisión.

## 3. Enrutamiento

| Ruta | Vista | Protección |
| :--- | :--- | :--- |
| `/` | Landing corporativa | Pública |
| `/login`, `/forgot-password`, `/reset-password` | Autenticación | Públicas; `/login` redirige a `/dashboard` si hay sesión |
| `/dashboard` | Panel de indicadores | Autenticada |
| `/solicitudes`, `/solicitudes/nueva`, `/solicitudes/:id` | Gestión de solicitudes | Autenticada; nueva solo CLIENTE/COORDINADOR/ADMIN |
| `/notificaciones`, `/perfil` | Bandeja y perfil | Autenticadas |
| `/admin/usuarios` | Usuarios | ADMIN |
| `/admin/clientes`, `/admin/tecnicos`, `/admin/catalogos` | Maestros | ADMIN / COORDINADOR |

`RequiereAutenticacion` muestra un cargador mientras restaura la sesión, redirige a `/login` si no hay usuario y muestra "Acceso restringido" si el rol no está permitido.

## 4. Estado y datos

- **AuthContext:** guarda `user`, `loading` y expone `iniciarSesion`, `cerrarSesion`, `refrescarUsuario`. Al montar intenta `POST /auth/refresh`; si falla, limpia la sesión.
- **TanStack Query:** consultas con `staleTime` de 20 s, un reintento y sin refetch al enfocar la ventana. Separa caché por entidad (solicitudes, usuarios, clientes, técnicos, catálogos, dashboard, notificaciones).
- **useNotifications:** mantiene `EventSource` sobre `/api/notificaciones/stream`, contador de no leídas y estado de conexión.
- **Landing:** estado local mínimo (acordeón FAQ, menú móvil, formulario, toast); `useScrollSpy` y `useReveal` para navegación y animación.

## 5. Capa de comunicación HTTP

`src/lib/api.ts` centraliza `API_URL` (`import.meta.env.VITE_API_URL || '/api'`), el token Bearer, `requestId`, el parseo de `ErrorApi` y la renovación automática del token ante 401.

- **Desarrollo:** `VITE_API_URL` vacío → peticiones relativas `/api` y proxy de Vite hacia `http://localhost:3000` (`VITE_PROXY_TARGET`). No se necesita CORS.
- **Producción:** `VITE_API_URL` se hornea en el bundle durante el build de Vercel; la API debe configurar `CORS_ORIGIN` y `WEB_URL` con el dominio del frontend.

## 6. Contratos compartidos

`packages/shared` contiene esquemas Zod y tipos de dominio (DTOs, estados, roles, eventos SSE). Es una **copia local** en cada repo: cualquier cambio en un DTO, campo JSON o evento debe replicarse en el frontend y en el backend. Las rutas HTTP y los nombres de campos (`requestId`, `unreadCount`, `accessToken`, …) no se cambian sin actualizar ambos lados.

## 7. Convenciones de código

- Componentes funcionales y hooks; nombres en español en el código de dominio.
- Comentarios de bloque al inicio de cada archivo y antes de condiciones/ciclos importantes.
- Sin estilos en línea salvo valores dinámicos (porcentajes de barras).
- Imports de fuentes y assets relativos; mockups construidos con HTML/CSS, sin imágenes externas.

## 8. Build y despliegue

```powershell
corepack pnpm install --frozen-lockfile
copy .env.example .env
corepack pnpm dev          # http://localhost:5173
corepack pnpm build        # compila shared, typecheck y genera el bundle en dist/
corepack pnpm preview
```

`vercel.json` compila solo este proyecto y publica `dist`; `Dockerfile` + `nginx.conf` sirven la SPA y redirigen `/api` al contenedor de la API con `proxy_buffering off` para SSE.
