# 04 — Roles y flujos de usuario

## 1. Roles

| Rol | Usuario demo | Alcance |
| :--- | :--- | :--- |
| `CLIENTE` | `cliente@servigest.ec` (Carlos Benites) | Crea solicitudes, ve solo las suyas, puede editar en `REGISTRADA`, cerrar y cancelar. |
| `COORDINADOR` | `coordinador@servigest.ec` (Ana Torres) | Aprueba, asigna/reasigna, solicita información, reanuda, reabre trabajo, administra maestros. |
| `TECNICO` | `tecnico@servigest.ec` (Luis Vera) | Solo solicitudes asignadas: inicia, solicita información, reanuda y resuelve. |
| `ADMIN` | `admin@servigest.ec` | Ve todas las solicitudes, gestiona usuarios, roles y parámetros; puede reabrir solicitudes cerradas. |

Contraseña común de demostración: `ServiGest2026*`.

## 2. Máquina de estados

| Acción | Desde | Hasta | Roles | Requisitos |
| :--- | :--- | :--- | :--- | :--- |
| `aprobar` | REGISTRADA | APROBADA | ADMIN, COORDINADOR | — |
| `asignar` | APROBADA | ASIGNADA | ADMIN, COORDINADOR | Vía `POST /:id/asignaciones` |
| `iniciar` | ASIGNADA | EN_PROCESO | TECNICO | Asignación vigente |
| `solicitar_info` | ASIGNADA, EN_PROCESO | PENDIENTE_INFO | TECNICO, COORDINADOR | Comentario ≥ 10; pausa SLA |
| `reanudar` | PENDIENTE_INFO | EN_PROCESO | TECNICO, COORDINADOR | Recalcula plazo descontando pausa |
| `resolver` | EN_PROCESO | RESUELTA | TECNICO | Resolución ≥ 30 caracteres |
| `cerrar` | RESUELTA | CERRADA | ADMIN, COORDINADOR, CLIENTE | Resolución documentada ≥ 30 |
| `reabrir_trabajo` | RESUELTA | EN_PROCESO | COORDINADOR | Motivo ≥ 10 |
| `reapertura` | CERRADA | APROBADA | ADMIN, COORDINADOR | Motivo ≥ 20; limpia asignación y fechas |
| `cancelar` | Estados abiertos | CANCELADA | ADMIN, COORDINADOR, CLIENTE | Motivo ≥ 10 |

Reglas transversales: versión optimista (409 si otro usuario modificó), rol permitido (403), propiedad del cliente (404 si no es suya), asignación vigente para acciones técnicas (403) y estado cerrado inmodificable sin reapertura.

## 3. Flujo principal (happy path)

1. **Cliente** inicia sesión y crea una solicitud: se validan categoría activa, sede activa y pertenencia al cliente; se genera el código `SOL-AAAA-NNNN` y el plazo SLA; nace en `REGISTRADA`; se escribe historial `CREACION` y se notifica al cliente y a ADMIN/COORDINADOR.
2. **Coordinador/Admin** abre el detalle y pulsa *Aprobar* → `APROBADA`.
3. El mismo rol pulsa *Asignar técnico*: se validan técnico activo y disponible, especialidad de la categoría, inexistencia de asignación vigente duplicada, motivo ≥ 10 si reasigna y carga por debajo del máximo. Se crea la asignación `VIGENTE` y se notifica al técnico y al cliente.
4. **Técnico** pulsa *Iniciar trabajo* → `EN_PROCESO`.
5. Si falta información: *Solicitar información* → `PENDIENTE_INFO` (SLA pausado) → *Reanudar trabajo* → `EN_PROCESO` con `dueAt` recalculado.
6. **Técnico** pulsa *Resolver* con una resolución ≥ 30 caracteres → `RESUELTA`.
7. **Cliente o coordinador** pulsa *Cerrar solicitud* → `CERRADA`; se cierra la asignación activa y se registra `closedAt`.

Cada transición incrementa `version`, inserta un registro en `request_history` y dispara notificaciones por SSE.

## 4. Flujos alternos

- **Cancelación:** desde cualquier estado abierto, con motivo ≥ 10 caracteres.
- **Reapertura de trabajo:** coordinador devuelve `RESUELTA → EN_PROCESO` con motivo.
- **Reapertura de solicitud cerrada:** admin/coordinador devuelve `CERRADA → APROBADA`, limpia `resolvedAt`, `closedAt`, `startedAt`, `assignedAt`, `pausedAt` y cierra la asignación anterior.
- **Recuperación de contraseña:** el sistema envía correo si hay SMTP configurado; en desarrollo `LOG_RESET_LINK=true` imprime el enlace en logs. La respuesta no revela si el correo existe.

## 5. SLA

`MotorSla` calcula plazos laborables: lunes a viernes, 08:00–17:00, almuerzo 13:00–14:00, zona `America/Guayaquil` (UTC-5), excluyendo feriados de la tabla `holidays`. Los minutos en `PENDIENTE_INFO` se acumulan en `slaPausedMinutes` y se descuentan al reanudar. Las prioridades y horas se leen de `system_parameters` (`sla.*.hours`).

## 6. Notificaciones en vivo

El frontend abre un `EventSource` autenticado en `/api/notificaciones/stream`. El servidor mantiene conexiones por `userId`, envía `event: ready`, hace heartbeat cada 25 s y permite recuperar eventos con `Last-Event-ID`. El badge del menú, la campana y el indicador *Notificaciones en vivo* reflejan el estado sin recargar la página.
