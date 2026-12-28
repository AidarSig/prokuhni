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
      // Only request the React entry and poster when Vite is serving or building the page.
      name: 'site-entry',
      transformIndexHtml: {
        order: 'pre',
        handler: () => [
          { tag: 'link', attrs: { rel: 'icon', href: '/favicon.png' } },
          { tag: 'link', attrs: { rel: 'preload', as: 'image', href: '/hero-frames/000.webp', fetchpriority: 'high' } },
          { tag: 'script', attrs: { type: 'module', src: '/src/main.jsx' }, injectTo: 'body' },
        ],
      },
    }, {
      name: 'lead-api', configureServer: register, configurePreviewServer: register,
    }],
    build: { reportCompressedSize: false },
  }
})
