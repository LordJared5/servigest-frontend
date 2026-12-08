# 05 — Verificación y operación local

## 1. Puesta en marcha

Requisitos: Node.js 20+ y pnpm vía Corepack. Para desarrollo local se usa una instancia PostgreSQL aislada creada en `C:\Users\jerem\AppData\Local\Temp\opencode\pgdata-servigest` (puerto 5434, usuario `servigest`, base `servigest`, autenticación trust). No se modificó la instancia de PostgreSQL 18 que ya corría en el puerto 5432.

```powershell
# Base de datos aislada
$pg='C:\Program Files\PostgreSQL\18\bin'
$data='C:\Users\jerem\AppData\Local\Temp\opencode\pgdata-servigest'
Start-Process -FilePath "$pg\postgres.exe" -ArgumentList @('-D',$data,'-p','5434','-h','127.0.0.1') -WindowStyle Hidden

# Backend
cd ..\servigest-backend
corepack pnpm install --frozen-lockfile
corepack pnpm build:shared
corepack pnpm exec prisma migrate deploy
corepack pnpm exec prisma db execute --schema prisma/schema.prisma --file database/01-init-schema.sql
corepack pnpm exec prisma db execute --schema prisma/schema.prisma --file database/02-seed-data.sql
corepack pnpm dev        # http://localhost:3000

# Frontend
cd ..\servigest-frontend
corepack pnpm install --frozen-lockfile
corepack pnpm dev        # http://localhost:5173
```

Los `.env` locales usan `DATABASE_URL=postgresql://servigest@127.0.0.1:5434/servigest?schema=public`, `CORS_ORIGIN=http://localhost:5173` y `VITE_API_URL=` vacío (proxy de Vite).

## 2. Comprobaciones realizadas en este entorno

| Comprobación | Resultado |
| :--- | :--- |
| `GET http://localhost:3000/api/health` | `status: UP`, `db: UP` |
| `GET http://localhost:5173` | HTTP 200 |
| `POST http://localhost:5173/api/auth/login` (admin/coordinador/técnico/cliente) | JWT devuelto con el rol correcto |
| `vite build` | Compilación correcta |
| Lighthouse en landing, login, dashboard, usuarios, técnicos, catálogos, nueva solicitud y notificaciones | Accesibilidad 1,00 · Buenas prácticas 1,00 · SEO 1,00 · sin fallos |
| Revisión visual de las vistas principales | Sin colores fuera de paleta, sin bloques grises no deseados, acciones uniformes |

`tsc --noEmit` reporta dos errores preexistentes en `playwright.config.ts` (`defineConfig` y `devices` de `@playwright/test`); el código del rediseño compila limpio.

## 3. Comandos de verificación disponibles

**Backend** (`servigest-backend/package.json`):

```powershell
corepack pnpm typecheck
corepack pnpm test
corepack pnpm test:unit
corepack pnpm test:integration   # requiere RUN_DB_TESTS y base de prueba
corepack pnpm test:performance   # requiere RUN_PERF_TESTS, p95 < 2 s
corepack pnpm build
```

Las pruebas están organizadas en `tests/unit` (dominio, SLA, máquina de estados, seguridad, módulos), `tests/integration/api-integration.test.ts` y `tests/performance/dashboard.performance.test.ts`.

**Frontend:**

```powershell
corepack pnpm typecheck
corepack pnpm typecheck:e2e
corepack pnpm build
corepack pnpm test:e2e          # requiere API y base de datos
```

Los E2E (`e2e/`) cubren flujo de negocio, sesión, matriz de autorización y accesibilidad responsive.

## 4. Despliegue

- **API:** `render.yaml` usa el `Dockerfile`, ejecuta `prisma migrate deploy` antes de arrancar y expone `/api/health`. Configurar `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN`, `WEB_URL` y `SMTP_*`.
- **Web:** `vercel.json` compila solo este proyecto y publica `dist`. Definir `VITE_API_URL=https://<api>/api` **antes del build**.
- **Docker local:** `docker compose` del monorepo original levanta `db`, `api` y `web`; el frontend se sirve en `:8080` y nginx redirige `/api` al contenedor de la API con buffering desactivado para SSE.

## 5. Estado de Git

Los cambios de documentación y diseño se trabajaron en `dev/jeremy`. El rediseño y el refinamiento del acceso fueron fusionados a `main` y publicados en `origin/main` de `servigest-frontend`.
