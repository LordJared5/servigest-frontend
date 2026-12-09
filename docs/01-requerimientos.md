# 01 — Requerimientos

Los requisitos se numeran con `RF-` (funcionales), `RNF-` (no funcionales) y `RG-` (gráficos / interfaz).

## 1. Requerimientos funcionales

### Autenticación y usuarios

| ID | Requisito |
| :--- | :--- |
| RF-01 | Iniciar sesión con correo y contraseña; devolver token de accesoo JWT de 15 minutos y token de refresco de 7 días. |
| RF-02 | Renovar el access token mediante `/auth/refresh` con rotación del refresh token. |
| RF-03 | Cerrar sesión invalidando el token de refresco y limpiando la sesión local. |
| RF-04 | Recuperación de contraseña: solicitud de restablecimiento y cambio mediante token con expiración; la respuesta no revela si el correo existe. |
| RF-05 | Consultar y actualizar el perfil, y cambiar la contraseña propia de los usuarios. |
| RF-06 | Gestión de usuarios: alta, edición, desactivación y filtro por rol/estado. |

### Clientes, técnicos y catálogos

| ID | Requisito |
| :--- | :--- |
| RF-07 | Alta, edición y desactivación de clientes, sedes y equipos. |
| RF-08 | Alta, edición y desactivación de técnicos; asignación de especialidades y nivel; disponibilidad y carga máxima concurrente. |
| RF-09 | Administrar especialidades, categorías de servicio, parámetros del sistema y feriados en pestañas separadas. |
| RF-10 | Relacionar cada categoría con una especialidad y una prioridad por defecto. |

### Solicitudes

| ID | Requisito |
| :--- | :--- |
| RF-11 | Registrar solicitudes con código único, categoría, prioridad, sede, equipo opcional y descripción; la sede debe pertenecer al cliente. |
| RF-12 | Adjuntar archivos PDF o imagen a la solicitud (máximo 10 MB). |
| RF-13 | Listado paginado con búsqueda por código/descripción, filtros por estado, prioridad, técnico y solo vencidas. |
| RF-14 | Ver detalle de la solicitud: datos, estado, responsable, adjuntos, historial y notificaciones. |
| RF-15 | Editar una solicitud abierta con bloqueo optimista por `version`; el cliente solo puede editar en `REGISTRADA`. |
| RF-16 | Ejecutar transiciones de estado con validación de rol, estado origen, campos obligatorios y resolución documentada. |
| RF-17 | Asignar y reasignar técnico validando disponibilidad, especialidad, ausencia de duplicado, motivo en reasignación y carga máxima. |
| RF-18 | Reabrir una solicitud cerrada de forma auditada (ADMIN/COORDINADOR) y reabrir trabajo desde `RESUELTA` (COORDINADOR). |
| RF-19 | Cancelar solicitudes con motivo justificado desde estados abiertos. |

### Notificaciones y panel

| ID | Requisito |
| :--- | :--- |
| RF-20 | Generar notificaciones en registro, aprobación, asignación, cambios de estado, solicitud de información y cierre. |
| RF-21 | Emitir eventos en tiempo real por Server-Sent Events en `/api/notificaciones/stream`, con replay por `Last-Event-ID`. |
| RF-22 | Listar notificaciones, marcar una o todas como leídas y mostrar el contador de no leídas en el menú. |
| RF-23 | Mostrar indicadores globales: solicitudes del rango, tiempo promedio, cumplimiento SLA y vencidas abiertas, con filtro de fechas. |
| RF-24 | Mostrar distribución por estado y prioridad, evolución de creadas/resueltas y carga por técnico. |

### Landing corporativa

| ID | Requisito |
| :--- | :--- |
| RF-25 | Página de inicio con cabecera fija, hero, indicadores, servicios, proceso, sección de producto, FAQ, CTA final y contacto. |
| RF-26 | Menú con scroll suave y sección activa según el scroll; menú hamburguesa en móvil. |
| RF-27 | Formulario de contacto con validación en tiempo real, errores visibles, estado de envío y toast de confirmación. |
| RF-28 | Enlaces de acceso a la aplicación ("Iniciar sesión") y a la solicitud de demo. |

## 2. Requerimientos no funcionales

| ID | Requisito |
| :--- | :--- |
| RNF-01 | **Arquitectura en capas:** presentación, servicios, dominio y persistencia. El frontend nunca accede a la base de datos. |
| RNF-02 | **Rendimiento:** el indicador del panel calcula sobre datos persistidos; la prueba de rendimiento exige p95 < 2 s sobre 10 000 solicitudes y 20 muestras. |
| RNF-03 | **Seguridad:** contraseñas con hash bcrypt, JWT firmado con `iss`/`aud`, CORS restringido, `helmet`, límite de intentos de login, secretos en variables de entorno. |
| RNF-04 | **Autorización:** cada endpoint protegido verifica el rol; el cliente solo ve sus registros y el técnico solo los asignados. |
| RNF-05 | **Trazabilidad:** cada transición escribe historial inmutable con actor, fecha y metadata; cada petición lleva `requestId` en logs y respuestas de error. |
| RNF-06 | **Consistencia:** operaciones críticas en transacción con bloqueo de fila y control de versión (concurrencia optimista). |
| RNF-07 | **Disponibilidad:** endpoint `/api/health` con estado de base de datos para monitoreo. |
| RNF-08 | **Despliegue:** configuración lista para Render (API) y Vercel (web), además de Docker para entorno local. |
| RNF-09 | **Mantenibilidad:** componentes reutilizables, variables CSS centralizadas, contratos Zod compartidos y comentarios breves en el código. |
| RNF-10 | **Accesibilidad:** objetivo WCAG AA, foco visible, etiquetas en campos, roles ARIA, navegación por teclado y reducción de movimiento. |
| RNF-11 | **Calidad:** verificación con typecheck, build, pruebas unitarias/integración/rendimiento (API) y E2E (web). |

## 3. Requerimientos gráficos y de interfaz

| ID | Requisito |
| :--- | :--- |
| RG-01 | Estilo editorial minimalista, sobrio y corporativo; mucho espacio en blanco y jerarquía sutil. |
| RG-02 | Paleta cerrada: `#EDEEEE`, `#F6F6F5`, `#FFFFFF`, `#5D5C61`, `#85858A`, `#B1A296`, `#557A95`, `#456579`, `#7395AE`, `#D8D6D3`. Sin degradados, negros ni colores saturados. |
| RG-03 | Excepción acordada para semántica: verde suave para *activo* y rojo suave para *inactivo / cancelada* (ver [02-diseno-ui.md](02-diseno-ui.md)). |
| RG-04 | Titulares en serif ligera Cormorant Garamond (400–500); cuerpo e interfaz en Inter (300–500). Prohibido peso ≥600 en títulos y botones. |
| RG-05 | Botones tipo pastilla, pequeños (40–44 px), en mayúsculas con tracking suave; un único CTA principal por pantalla. |
| RG-06 | Tarjetas blancas con radio de 12–16 px, borde de 1 px y sombra casi imperceptible; separadas entre sí, sin contenedores que las unan visualmente. |
| RG-07 | Decoración lineal sutil (círculos concéntricos, curvas, puntos), máximo dos elementos por sección y nunca detrás del texto. |
| RG-08 | Recortes en arco o esquinas redondeadas en imágenes y mockups; iconografía lineal de 1,5 px. |
| RG-09 | Microanimaciones de 200–400 ms (fade-in al hacer scroll, elevación mínima en hover) y respeto a `prefers-reduced-motion`. |
| RG-10 | Diseño mobile-first con rejillas 4 → 2 → 1 columnas, hero apilado y menú colapsable. |
