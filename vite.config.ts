import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

/** GitHub Pages project site: https://<user>.github.io/<repo>/ */
const repositoryName =
  process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'gabriel-vargas-website'

/**
 * Base URL for assets and router.
 * - Project Pages: `/repo-name/` (default below)
 * - User/org site at domain root: set `VITE_BASE_PATH=/` before build
 */
const base = process.env.VITE_BASE_PATH ?? `/${repositoryName}/`

const config = defineConfig({
  base,
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    nitro({ rollupConfig: { external: [/^@sentry\//] } }),
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
      },
    }),
    viteReact(),
  ],
})

export default config
