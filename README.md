# Sitio web — Gracias, Gabriel

Sitio estático construido con [TanStack Start](https://tanstack.com/start), [React](https://react.dev/) y [Tailwind CSS](https://tailwindcss.com/). Se despliega en GitHub Pages.

## Requisitos previos

- [Node.js](https://nodejs.org/) **22** o superior (la misma versión que usa el workflow de CI)
- [npm](https://www.npmjs.com/) (incluido con Node.js)

Comprueba las versiones instaladas:

```bash
node -v   # debe ser v22.x o superior
npm -v
```

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/nelson-aranda-itti/gabriel-vagas-website.git
cd gabriel-vagas-website
```

Si usas SSH y tienes configurado el acceso a GitHub:

```bash
git clone git@github.com:nelson-aranda-itti/gabriel-vagas-website.git
cd gabriel-vagas-website
```

### 2. Instalar dependencias

```bash
npm install
```

En entornos de CI o despliegue reproducible, usa:

```bash
npm ci
```

### 3. Ejecutar en modo desarrollo

```bash
npm run dev
```

El servidor de desarrollo arranca en el puerto **3000**.

Por defecto la app usa la ruta base de GitHub Pages (`/gabriel-vargas-website/`). Abre:

**http://localhost:3000/gabriel-vargas-website/**

Para desarrollar en la raíz del sitio (más cómodo en local):

```bash
VITE_BASE_PATH=/ npm run dev
```

Luego abre **http://localhost:3000/**

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo (puerto 3000) |
| `npm run build` | Build de producción + preparación para GitHub Pages |
| `npm run preview` | Vista previa del build local |
| `npm run test` | Tests con [Vitest](https://vitest.dev/) |
| `npm run lint` | Lint con [Biome](https://biomejs.dev/) |
| `npm run format` | Formateo con Biome |
| `npm run check` | Lint + format en un solo comando |

## Build y vista previa local

Generar el sitio para producción:

```bash
npm run build
```

La salida queda en `.output/public`.

Para previsualizar el build:

```bash
npm run preview
```

Si el build usa la ruta de proyecto en GitHub Pages, abre la URL con el prefijo `/gabriel-vargas-website/` (o la que corresponda al nombre del repositorio).

Build con ruta en la raíz (útil en local):

```bash
VITE_BASE_PATH=/ npm run build
npm run preview
```

## Despliegue

El despliegue a **GitHub Pages** se hace automáticamente al hacer push a la rama `main` (workflow en `.github/workflows/deploy.yml`).

Para un build manual alineado con Pages:

```bash
GITHUB_REPOSITORY=tu-usuario/gabriel-vagas-website npm run build
```

El artefacto publicable está en `.output/public`.

## Estructura del proyecto

- `src/routes/` — Rutas (TanStack Router, file-based routing)
- `src/sections/` — Secciones del homenaje por persona
- `src/styles.css` — Estilos globales y Tailwind
- `vite.config.ts` — Configuración de Vite, base path y prerender
- `scripts/prepare-github-pages.mjs` — Copia `index.html` a `404.html` y añade `.nojekyll` tras el build

## Tecnologías

- [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router)
- [Vite](https://vite.dev/)
- [Nitro](https://nitro.build/) (prerender / adaptador de build)
- [Biome](https://biomejs.dev/) — lint y formato
