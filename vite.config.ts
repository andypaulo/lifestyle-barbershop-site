import { defineConfig } from 'vite'
import { cloudflare } from '@cloudflare/vite-plugin'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    ...(process.env.VITEST
      ? []
      : [
          cloudflare({
            viteEnvironment: {
              name: 'ssr',
            },
            config: (loaded) => ({
              ...loaded,
              worker: {
                ...loaded.worker,
                name: 'lifestyle-barbershop-site',
                entrypoint: '@tanstack/react-start/server-entry',
                compatibilityDate: '2026-02-24',
                compatibilityFlags: ['nodejs_compat'],
              },
            }),
          }),
        ]),
    tanstackStart(),
    react(),
    tailwindcss(),
  ],
})
