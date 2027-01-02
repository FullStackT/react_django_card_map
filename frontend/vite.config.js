import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Docker on Windows doesn't pass file-change events into the container,
    // so check for changes regularly instead.
    watch: { usePolling: true },
  },
})
