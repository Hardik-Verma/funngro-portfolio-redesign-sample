import { env } from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const renderPort = Number(env.PORT)

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: renderPort || 5173,
    strictPort: Boolean(renderPort),
    allowedHosts: ['funngro-portfolio-redesign-sample.onrender.com'],
  },
  preview: {
    host: '0.0.0.0',
    port: renderPort || 4173,
    strictPort: Boolean(renderPort),
    allowedHosts: ['funngro-portfolio-redesign-sample.onrender.com'],
  },
})
