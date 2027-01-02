import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Docker on Windows doesn't pass file-change events into the container,
    // so check for changes regularly instead.
    watch: { usePolling: true },
    // Forward /api requests to Django, so the page and the API share one address.
    proxy: {
      '/api': {
        target: process.env.API_PROXY_TARGET || 'http://127.0.0.1:8000',
        changeOrigin: false, // keep the browser's Host (localhost), which Django allows
      },
    },
  },
})
