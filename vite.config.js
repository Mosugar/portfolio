import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    // Arabic is still being reviewed: offered on Vercel preview deployments (and in dev), never in production
    'import.meta.env.VITE_SHOW_ARABIC': JSON.stringify(String(process.env.VERCEL_ENV === 'preview')),
  },
  build: {
    rollupOptions: {
      output: {
        // Long-lived vendor chunks: they change far less often than the app code
        manualChunks: {
          react: ['react', 'react-dom', 'react-dom/client'],
          motion: ['framer-motion'],
        },
      },
    },
  },
})
