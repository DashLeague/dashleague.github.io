import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { githubPagesWorkaround } from './plugins/github-pages-workaround'

// Set to true if building for github pages
// also configure the router in /src/router/index.ts
export const useGithubWorkaround: boolean = false

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    vue(),
    vueDevTools(),
    ...(useGithubWorkaround ? [githubPagesWorkaround()] : [])
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
