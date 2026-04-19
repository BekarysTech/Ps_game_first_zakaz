import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const publicUrl = (env.VITE_DEV_PUBLIC_URL || env.NGROK_URL || '').trim()

  let origin: string | undefined
  let hmr:
    | {
        protocol: 'wss'
        host: string
        clientPort: number
      }
    | undefined

  if (publicUrl) {
    try {
      const u = new URL(publicUrl)
      if (u.protocol === 'http:' || u.protocol === 'https:') {
        origin = publicUrl.replace(/\/$/, '')
        const port = u.port ? Number(u.port) : u.protocol === 'https:' ? 443 : 80
        hmr = {
          protocol: 'wss',
          host: u.hostname,
          clientPort: port,
        }
      }
    } catch {
      // invalid URL — ignore
    }
  }

  return {
    base: '/',
    plugins: [react(), tailwindcss()],
    server: {
      host: true,
      port: 5173,
      strictPort: false,
      // Unknown Host (e.g. *.ngrok-free.dev) → 403 / broken JS → white screen
      allowedHosts: true,
      // Same-origin /api → Django (avoid CORS during local dev when VITE_API_URL defaults to /api)
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:8000',
          changeOrigin: true,
        },
      },
      // When tunneling (ngrok HTTPS → local Vite), set VITE_DEV_PUBLIC_URL in .env
      ...(origin ? { origin } : {}),
      ...(hmr ? { hmr } : {}),
    },
    preview: {
      host: true,
      port: 4173,
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:8000',
          changeOrigin: true,
        },
      },
    },
  }
})
