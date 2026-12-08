import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import studioApi from './server/vite-plugin.js'

export default defineConfig({
  plugins: [
    react(),
    studioApi(),
    {
      name: 'sites-static-worker',
      apply: 'build',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'server/index.js',
          source: `export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname.startsWith('/api/')) {
      return Response.json({ message: 'Service temporarily unavailable' }, { status: 503 })
    }
    const response = await env.ASSETS.fetch(request)
    if (response.status !== 404 || request.method !== 'GET') return response
    const acceptsHtml = request.headers.get('accept')?.includes('text/html')
    return acceptsHtml ? env.ASSETS.fetch(new Request(new URL('/index.html', url), request)) : response
  }
}
`,
        })
      },
    },
  ],
  server: {
    proxy: { '/api': { target: 'http://127.0.0.1:8080', changeOrigin: true } },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'charts', test: /node_modules[\\/]recharts|node_modules[\\/]d3-/ },
            { name: 'motion', test: /node_modules[\\/]framer-motion/ },
            { name: 'react-vendor', test: /node_modules[\\/](react|react-dom|react-router)/ },
          ],
        },
      },
    },
  },
})
