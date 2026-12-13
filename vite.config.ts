import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

/**
 * Serves api/*.ts (Vercel Functions) on the Vite dev server, so the website
 * forms work with `npm run dev`. In production Vercel runs these files itself.
 */
// Kept on globalThis because Vite re-imports this config file on every restart.
const g = globalThis as typeof globalThis & { __devApiEnvKeys?: Set<string> }
const injectedEnvKeys = (g.__devApiEnvKeys ??= new Set<string>())

function devApi(): Plugin {
  return {
    name: 'dev-api',
    apply: 'serve',
    configResolved(config) {
      // Expose non-VITE_ vars from .env (e.g. RESEND_API_KEY) to the handlers.
      // Forget values injected on a previous load so edits to .env take effect
      // when Vite restarts; real shell env vars still take priority.
      for (const k of injectedEnvKeys) delete process.env[k]
      injectedEnvKeys.clear()
      const env = loadEnv(config.mode, config.root, '')
      for (const [k, v] of Object.entries(env)) {
        if (process.env[k] === undefined) {
          process.env[k] = v
          injectedEnvKeys.add(k)
        }
      }
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const match = req.url?.match(/^\/api\/([\w-]+)(?:\?|$)/)
        if (!match) return next()
        try {
          const mod = await server.ssrLoadModule(`/api/${match[1]}.ts`)
          const handler = mod[req.method ?? 'GET']
          if (typeof handler !== 'function') {
            res.statusCode = 405
            return res.end()
          }
          const chunks: Buffer[] = []
          for await (const chunk of req) chunks.push(chunk as Buffer)
          const request = new Request(new URL(req.url!, `http://${req.headers.host}`), {
            method: req.method,
            headers: req.headers as Record<string, string>,
            body: chunks.length ? Buffer.concat(chunks) : undefined,
          })
          const response: Response = await handler(request)
          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(Buffer.from(await response.arrayBuffer()))
        } catch (err) {
          server.config.logger.error(`[dev-api] ${String(err)}`)
          res.statusCode = 500
          res.end()
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), devApi()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
