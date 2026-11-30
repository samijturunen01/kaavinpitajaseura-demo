/**
 * Minimal static server that mimics GitHub Pages: serves dist/ under the
 * repository base path, redirects /dir → /dir/, resolves index.html files and
 * falls back to 404.html with a 404 status. Text responses are gzip-compressed like on GitHub Pages.
 * Usage: node scripts/serve-dist.mjs [port]
 */
import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import zlib from 'node:zlib'

const port = Number(process.argv[2] || 4351)
const base = (process.env.VITE_BASE_PATH || '/kaavinpitajaseura-demo/').replace(/\/$/, '')
const root = path.resolve('dist')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
}

async function tryFile(p) {
  try {
    const st = await fs.stat(p)
    if (st.isDirectory()) return tryFile(path.join(p, 'index.html'))
    return p
  } catch {
    return null
  }
}

http
  .createServer(async (req, res) => {
    const url = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    if (url === '/') {
      res.writeHead(302, { Location: base + '/' })
      return res.end()
    }
    if (!url.startsWith(base)) {
      res.writeHead(404)
      return res.end('Not found')
    }
    const rel = url.slice(base.length) || '/'
    const full = path.join(root, rel)
    if (!full.startsWith(root)) {
      res.writeHead(403)
      return res.end()
    }
    const file = await tryFile(full)
    if (file && !rel.endsWith('/') && file.endsWith('index.html') && !full.endsWith('.html')) {
      res.writeHead(301, { Location: url + '/' })
      return res.end()
    }
    const send = async (status, p) => {
      const type = types[path.extname(p)] || 'application/octet-stream'
      let body = await fs.readFile(p)
      const headers = { 'Content-Type': type }
      if (/text|javascript|json|xml|svg/.test(type) && /gzip/.test(req.headers['accept-encoding'] || '')) {
        body = zlib.gzipSync(body)
        headers['Content-Encoding'] = 'gzip'
      }
      res.writeHead(status, headers)
      res.end(body)
    }
    if (file) return send(200, file)
    return send(404, path.join(root, '404.html'))
  })
  .listen(port, '127.0.0.1', () => console.log(`dist served at http://127.0.0.1:${port}${base}/`))
