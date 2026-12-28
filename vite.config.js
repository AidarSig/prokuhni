import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import lead from './api/lead.js'

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), 'TELEGRAM_')
  const register = server => {
    server.middlewares.use('/api/lead', (req, res) => lead(req, res, env))
  }
  return {
    base: '/prokuhni/',
    plugins: [react(), tailwindcss(), {
      name: 'lead-api', configureServer: register, configurePreviewServer: register,
    }],
    build: { reportCompressedSize: false },
  }
})
