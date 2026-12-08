# ServiGestión — Documentación del proyecto

Documentación técnica y funcional del sistema **ServiGestión**, una plataforma para la gestión integral de solicitudes de servicio técnico. El producto está dividido en dos repositorios independientes:

| Repositorio | Contenido |
| :--- | :--- |
| `servigest-frontend` | Landing corporativa y aplicación web React (todas las vistas). |
| `servigest-backend` | API REST, reglas de negocio, persistencia y notificaciones en vivo. |

Ambos comparten el contrato HTTP y una copia local de `packages/shared` con los tipos Zod. Si cambia un DTO, un campo JSON o un evento SSE, el cambio debe aplicarse en **los dos repositorios**.

## Índice

| Documento | Contenido |
| :--- | :--- |
| [01 — Requerimientos](01-requerimientos.md) | Requerimientos funcionales y no funcionales, incluidos los requisitos gráficos/UI. |
| [02 — Diseño UI/UX](02-diseno-ui.md) | Paleta, tipografía, componentes, estados, responsive y accesibilidad. |
| [03 — Arquitectura del frontend](03-arquitectura-frontend.md) | Estructura, rutas, proveedores, capas e integración con la API. |
| [04 — Flujos y roles](04-flujos.md) | Roles, máquina de estados y recorridos de usuario. |
| [05 — Verificación](05-verificacion.md) | Comandos, comprobaciones realizadas y despliegue. |

La documentación del backend (API, modelo de datos, reglas de negocio y operación) vive en `servigest-backend/docs/`.

## Estado del sistema

- API: `http://localhost:3000/api` — health en `/api/health`, OpenAPI en `/api/openapi.json`.
- Web: `http://localhost:5173` — en desarrollo, Vite redirige `/api` a la API (`VITE_PROXY_TARGET`), por lo que no se requiere CORS local.
- Cuentas demo: `admin@`, `coordinador@`, `tecnico@` y `cliente@servigest.ec`, contraseña `ServiGest2026*`.
