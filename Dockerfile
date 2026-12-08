FROM node:20-alpine AS build

WORKDIR /app
RUN corepack enable

# El link a packages/shared necesita que el directorio exista antes de instalar.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages/shared/package.json packages/shared/package.json
# pnpm 12 bloquea scripts de build por defecto: autorizar esbuild explícitamente.
RUN pnpm install --frozen-lockfile --allow-build=esbuild

COPY packages/shared packages/shared
COPY index.html vite.config.ts tsconfig.json playwright.config.ts ./
COPY src src

ARG VITE_API_URL=/api
ENV VITE_API_URL=${VITE_API_URL}
RUN pnpm build

FROM nginx:1.27-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
