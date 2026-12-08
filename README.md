# ServiGest Ecuador — Web

Repositorio independiente del **frontend**: React + Vite + TypeScript. La API vive en
el repositorio `servigest-api`. Ambos repositorios mantienen el mismo contrato HTTP y
los tipos de `packages/shared` (copia local, ver nota al final).

## Requisitos

- Node.js 20 o superior, pnpm (Corepack).
- La API de `servigest-api` levantada (o desplegada en Render) para development/E2E.

## Instalación y desarrollo

```powershell
corepack pnpm install --frozen-lockfile
cp .env.example .env
corepack pnpm dev
```

### Monorepo local

La API está en `servigest-backend/` y forma parte del mismo workspace. Configura
primero `servigest-backend/.env` a partir de `servigest-backend/.env.example` y
asegúrate de tener PostgreSQL disponible. Después, desde la raíz:

```bash
corepack pnpm install
corepack pnpm --dir servigest-backend prisma:generate
corepack pnpm --dir servigest-backend exec prisma migrate deploy
corepack pnpm dev:all
```

El frontend queda en `http://localhost:5173` y la API en
`http://localhost:3000/api`. Para ejecutar cada servicio por separado:

```bash
corepack pnpm dev       # frontend
corepack pnpm dev:api   # API
```

Los comandos de calidad también están disponibles desde la raíz:
`corepack pnpm typecheck`, `corepack pnpm typecheck:api`, `corepack pnpm build`
y `corepack pnpm test:api`.

Por defecto Vite sirve en `http://localhost:5173` y redirige `/api` a
`http://localhost:3000` (configurable con `VITE_PROXY_TARGET`). Así no se necesita
CORS en desarrollo. Para apuntar a otra API, cambiar `VITE_API_URL` en `.env`.

## Verificación y build

```powershell
corepack pnpm typecheck
corepack pnpm typecheck:e2e
corepack pnpm build
```

Los E2E requieren la API y una base de datos reales:

```powershell
$env:E2E_BASE_URL='http://127.0.0.1:5173'
$env:E2E_API_URL='http://127.0.0.1:3000/api'
corepack pnpm test:e2e
```

## Despliegue en Vercel

`vercel.json` instala con Corepack, compila solo este proyecto y publica `dist`.
Definir `VITE_API_URL=https://<api-render>/api` **antes del build**, en las variables
de entorno del proyecto de Vercel. El valor se hornea en el bundle.

En la API (repo `servigest-api`) se debe configurar `CORS_ORIGIN` y `WEB_URL` con
la URL resultante de Vercel.

## Docker local

```powershell
docker build --build-arg VITE_API_URL=/api -t servigest-web .
docker run -p 8080:80 servigest-web
```

`nginx.conf` hace de proxy `/api` hacia el contenedor `api` y desactiva el
buffering para SSE.

## Contratos compartidos

`packages/shared` es una copia local de los contratos Zod y tipos usados por ambos
repositorios. Si cambia un DTO, un campo JSON o un evento SSE, aplicar el mismo
cambio en `packages/shared` de **este** repo y del repo `servigest-api`. Las rutas
HTTP y los nombres de campos JSON (`requestId`, `unreadCount`, `accessToken`, …)
no deben cambiar sin actualizar ambos lados.
