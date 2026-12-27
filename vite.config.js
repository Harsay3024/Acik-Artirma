import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { POST } from './api/judge.js'

/** Vercel'deki /api/judge fonksiyonunu geliştirme sunucusunda da çalıştırır. */
function judgeApi() {
  const use = (server) => {
    server.middlewares.use('/api/judge', async (req, res) => {
      if (req.method !== 'POST') {
        res.statusCode = 405
        return res.end()
      }
      const chunks = []
      for await (const chunk of req) chunks.push(chunk)
      const body = Buffer.concat(chunks).toString()
      const response = await POST(new Request('http://localhost/api/judge', { method: 'POST', body }))
      res.statusCode = response.status
      res.setHeader('content-type', 'application/json')
      res.end(await response.text())
    })
  }
  return { name: 'judge-api', configureServer: use, configurePreviewServer: use }
}

// "demo" kipi, sunucusuz çalışan tek bir HTML dosyası üretir; hakem tarayıcının içinde çalışır.
export default defineConfig(({ mode }) => {
  const isDemo = mode === 'demo'
  return {
    plugins: [react(), judgeApi(), isDemo && viteSingleFile()],
    define: { __DEMO__: JSON.stringify(isDemo) },
    build: { outDir: isDemo ? 'dist-demo' : 'dist' },
  }
})
