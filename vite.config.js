import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    middlewareMode: false,
    headers: {
      // Remove restrictive COOP header to allow Firebase popup authentication
      // This allows window.open() and window.close() to work properly
      'Cross-Origin-Opener-Policy': 'unsafe-none',
      'Cross-Origin-Embedder-Policy': 'require-corp'
    }
  }
})

