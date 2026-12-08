// Runs the same dashboard API on this computer (dev and preview), storing files in
// .local-data/ in place of Cloudflare R2. Secrets come from .dev.vars (never committed).
import { createReadStream, existsSync, readFileSync } from 'node:fs'
import { mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { Readable } from 'node:stream'
import { api, media } from './handler.js'

function localBucket(root) {
  const at = key => join(root, ...key.split('/'))
  const put = async (key, value, options) => {
    await mkdir(dirname(at(key)), { recursive: true })
    await writeFile(at(key), typeof value === 'string' ? value : Buffer.from(value))
    if (options?.httpMetadata) await writeFile(`${at(key)}.meta`, JSON.stringify(options.httpMetadata))
  }
  const head = async key => {
    if (!existsSync(at(key))) return null
    const meta = existsSync(`${at(key)}.meta`) ? JSON.parse(await readFile(`${at(key)}.meta`, 'utf8')) : {}
    return { key, size: (await stat(at(key))).size, httpMetadata: meta }
  }
  const multipart = (key, uploadId) => {
    if (!/^[\w-]+$/.test(uploadId)) throw new Error('Bad upload')
    const folder = join(root, 'parts', uploadId)
    return {
      key,
      uploadId,
      async uploadPart(partNumber, bytes) {
        await writeFile(join(folder, String(partNumber)), Buffer.from(bytes))
        return { partNumber, etag: String(partNumber) }
      },
      async complete(parts) {
        const chunks = []
        for (const part of parts) chunks.push(await readFile(join(folder, String(Number(part.partNumber)))))
        await put(key, Buffer.concat(chunks))
        await writeFile(`${at(key)}.meta`, await readFile(join(folder, 'meta'), 'utf8'))
        await rm(folder, { recursive: true, force: true })
      },
    }
  }
  return {
    put,
    head,
    async get(key, options) {
      const info = await head(key)
      if (!info) return null
      const range = options?.range
      const stream = () => createReadStream(at(key), range ? { start: range.offset, end: range.offset + range.length - 1 } : {})
      return { ...info, get body() { return Readable.toWeb(stream()) }, text: () => readFile(at(key), 'utf8') }
    },
    async delete(key) {
      await rm(at(key), { force: true })
      await rm(`${at(key)}.meta`, { force: true })
    },
    async list({ prefix }) {
      const folder = at(prefix.replace(/\/$/, ''))
      const names = existsSync(folder) ? (await readdir(folder)).filter(n => !n.endsWith('.meta')) : []
      return { objects: await Promise.all(names.map(async n => ({ key: prefix + n, size: (await stat(join(folder, n))).size }))), truncated: false }
    },
    async createMultipartUpload(key, options) {
      const uploadId = crypto.randomUUID()
      await mkdir(join(root, 'parts', uploadId), { recursive: true })
      await writeFile(join(root, 'parts', uploadId, 'meta'), JSON.stringify(options.httpMetadata))
      return multipart(key, uploadId)
    },
    resumeMultipartUpload: multipart,
  }
}

function localVars(file) {
  if (!existsSync(file)) return {}
  return Object.fromEntries(readFileSync(file, 'utf8').split(/\r?\n/).filter(l => /^\w+=/.test(l)).map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()]))
}

export default function studioApi() {
  const attach = server => {
    const root = server.config.root
    const bucket = localBucket(join(root, '.local-data'))
    server.middlewares.use(async (req, res, next) => {
      const route = req.url.startsWith('/api/site/') ? api : req.url.startsWith('/media/') ? media : null
      if (!route) return next()
      try {
        const init = { method: req.method, headers: req.headers }
        if (!['GET', 'HEAD'].includes(req.method)) Object.assign(init, { body: Readable.toWeb(req), duplex: 'half' })
        const response = await route(new Request(`http://${req.headers.host}${req.url}`, init), { ...localVars(join(root, '.dev.vars')), MEDIA: bucket })
        res.writeHead(response.status, Object.fromEntries(response.headers))
        if (!response.body) return res.end()
        const body = Readable.fromWeb(response.body)
        res.on('close', () => body.destroy())
        body.on('error', () => res.destroy())
        body.pipe(res)
      } catch (error) {
        server.config.logger.error(error.stack)
        res.writeHead(500, { 'content-type': 'application/json' })
        res.end('{"error":"Server error"}')
      }
    })
  }
  return { name: 'studio-api', configureServer: attach, configurePreviewServer: attach }
}
