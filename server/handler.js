// Content and media API for the owner's dashboard (/studio).
// Uses only web-standard APIs, so the same code runs on Cloudflare Pages Functions
// (storage: R2 bucket bound as MEDIA) and in local dev/preview (server/vite-plugin.js).

const SESSION_DAYS = 90
const MAX_FAILS = 5
const LOCK_MS = 15 * 60 * 1000
const MAX_CONTENT = 600_000
const MAX_PART = 10 * 1024 * 1024
const MAX_IMAGE = 8 * 1024 * 1024
const MAX_PARTS = 30 // 30 × 8 MB ≈ 240 MB per video
const HISTORY = 20
const TYPES = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png', 'video/mp4': 'mp4', 'video/webm': 'webm' }
const KEY = /^uploads\/[a-z0-9-]+\.(webp|jpg|png|mp4|webm)$/

const enc = new TextEncoder()
const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers },
})
const fail = (status, error) => json({ error }, status)
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('')

async function sign(secret, text) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(text)))
}

function same(a, b) {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

const configured = env => env.MEDIA && env.ADMIN_PASSWORD?.length >= 8 && env.SESSION_SECRET?.length >= 16
// Changing the password signs every device out.
const sessionKey = env => `${env.SESSION_SECRET}:${env.ADMIN_PASSWORD}`

async function signedIn(request, env) {
  const token = request.headers.get('cookie')?.match(/(?:^|;\s*)scjc_owner=([^;]+)/)?.[1]
  const [expires, mac] = token?.split('.') ?? []
  if (!mac || !(Number(expires) > Date.now())) return false
  return same(mac, await sign(sessionKey(env), expires))
}

const cookie = (request, value, age) => {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : ''
  return `scjc_owner=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${age}${secure}`
}

async function read(env, key) {
  const object = await env.MEDIA.get(key)
  return object ? JSON.parse(await object.text()) : null
}
const write = (env, key, data) => env.MEDIA.put(key, JSON.stringify(data), { httpMetadata: { contentType: 'application/json' } })

async function login(request, env) {
  const ip = request.headers.get('cf-connecting-ip') || 'local'
  const lockKey = `logins/${(await sign(env.SESSION_SECRET, ip)).slice(0, 32)}.json`
  const record = (await read(env, lockKey)) || { fails: 0, until: 0 }
  if (record.until > Date.now()) return fail(429, 'Too many wrong tries. Wait 15 minutes.')
  const { password = '' } = await request.json().catch(() => ({}))
  const ok = same(await sign(env.SESSION_SECRET, String(password)), await sign(env.SESSION_SECRET, env.ADMIN_PASSWORD))
  if (!ok) {
    const fails = record.fails + 1
    await write(env, lockKey, fails >= MAX_FAILS ? { fails: 0, until: Date.now() + LOCK_MS } : { fails, until: 0 })
    return fail(401, 'Wrong password')
  }
  await env.MEDIA.delete(lockKey)
  const expires = String(Date.now() + SESSION_DAYS * 864e5)
  return json({ ok: true }, 200, { 'set-cookie': cookie(request, `${expires}.${await sign(sessionKey(env), expires)}`, SESSION_DAYS * 86400) })
}

const historyKey = version => `history/${String(version).padStart(8, '0')}.json`

async function listAll(env, prefix) {
  const out = []
  let cursor
  do {
    const page = await env.MEDIA.list({ prefix, cursor })
    out.push(...page.objects)
    cursor = page.truncated ? page.cursor : undefined
  } while (cursor)
  return out
}

async function save(request, env) {
  const text = await request.text()
  if (text.length > MAX_CONTENT) return fail(413, 'Content is too large')
  let body
  try { body = JSON.parse(text) } catch { return fail(400, 'Bad data') }
  if (!body.content || typeof body.content !== 'object' || Array.isArray(body.content)) return fail(400, 'Bad data')
  const current = await read(env, 'content.json')
  const version = current?.version ?? 0
  if (body.baseVersion !== version) return fail(409, 'Changed on another device. Reload and edit again.')
  await write(env, historyKey(version), { version, content: current?.content ?? null })
  const next = { version: version + 1, content: body.content, savedAt: Date.now() }
  await write(env, 'content.json', next)
  const old = (await listAll(env, 'history/')).map(o => o.key).sort()
  for (const key of old.slice(0, -HISTORY)) await env.MEDIA.delete(key)
  return json({ version: next.version })
}

async function undo(env) {
  const last = (await listAll(env, 'history/')).map(o => o.key).sort().at(-1)
  if (!last) return fail(404, 'Nothing to undo')
  const previous = await read(env, last)
  const current = await read(env, 'content.json')
  const next = { version: (current?.version ?? 0) + 1, content: previous.content, savedAt: Date.now() }
  await write(env, 'content.json', next)
  await env.MEDIA.delete(last)
  return json(next)
}

const newKey = type => `uploads/${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}.${TYPES[type]}`
const urlFor = key => `/media/${key.slice('uploads/'.length)}`

async function upload(request, env, url, pathname) {
  const step = pathname.slice('/api/upload'.length)
  if (step === '' && request.method === 'POST') {
    const type = request.headers.get('content-type')
    if (!TYPES[type]?.match(/webp|jpg|png/)) return fail(415, 'Only photos here')
    const bytes = await request.arrayBuffer()
    if (!bytes.byteLength || bytes.byteLength > MAX_IMAGE) return fail(413, 'Photo is too large')
    const key = newKey(type)
    await env.MEDIA.put(key, bytes, { httpMetadata: { contentType: type } })
    return json({ url: urlFor(key) })
  }
  if (step === '/start' && request.method === 'POST') {
    const { type } = await request.json().catch(() => ({}))
    if (!/^video\//.test(type) || !TYPES[type]) return fail(415, 'Upload an MP4 video')
    const multi = await env.MEDIA.createMultipartUpload(newKey(type), { httpMetadata: { contentType: type } })
    return json({ key: multi.key, uploadId: multi.uploadId })
  }
  if (step === '/part' && request.method === 'PUT') {
    const key = url.searchParams.get('key') || ''
    const n = Number(url.searchParams.get('n'))
    if (!KEY.test(key) || !(n >= 1 && n <= MAX_PARTS)) return fail(400, 'Bad part')
    const bytes = await request.arrayBuffer()
    if (!bytes.byteLength || bytes.byteLength > MAX_PART) return fail(413, 'Part is too large')
    const part = await env.MEDIA.resumeMultipartUpload(key, url.searchParams.get('uploadId')).uploadPart(n, bytes)
    return json(part)
  }
  if (step === '/finish' && request.method === 'POST') {
    const { key, uploadId, parts } = await request.json().catch(() => ({}))
    if (!KEY.test(key || '') || !Array.isArray(parts)) return fail(400, 'Bad upload')
    await env.MEDIA.resumeMultipartUpload(key, uploadId).complete(parts)
    return json({ url: urlFor(key) })
  }
  return fail(404, 'Not found')
}

export async function api(request, env) {
  const url = new URL(request.url)
  const pathname = url.pathname.replace(/^\/api\/site\//, '/api/')
  if (pathname === '/api/content' && request.method === 'GET') {
    const data = env.MEDIA ? await read(env, 'content.json') : null
    return json({ version: data?.version ?? 0, content: data?.content ?? null })
  }
  if (!configured(env)) return fail(503, 'Dashboard is not set up on this server')
  if (request.method !== 'GET') {
    const origin = request.headers.get('origin')
    if (origin && new URL(origin).host !== url.host) return fail(403, 'Blocked')
  }
  if (pathname === '/api/login' && request.method === 'POST') return login(request, env)
  if (!(await signedIn(request, env))) return fail(401, 'Please sign in')
  if (pathname === '/api/session') return json({ ok: true })
  if (pathname === '/api/logout' && request.method === 'POST') return json({ ok: true }, 200, { 'set-cookie': cookie(request, '', 0) })
  if (pathname === '/api/content' && request.method === 'PUT') return save(request, env)
  if (pathname === '/api/undo' && request.method === 'POST') return undo(env)
  if (pathname.startsWith('/api/upload')) return upload(request, env, url, pathname)
  if (pathname === '/api/media' && request.method === 'GET') {
    return json((await listAll(env, 'uploads/')).map(o => ({ url: urlFor(o.key), size: o.size })))
  }
  if (pathname === '/api/media' && request.method === 'DELETE') {
    const key = `uploads/${(url.searchParams.get('url') || '').slice('/media/'.length)}`
    if (!KEY.test(key)) return fail(400, 'Bad file')
    await env.MEDIA.delete(key)
    return json({ ok: true })
  }
  return fail(404, 'Not found')
}

// Public files. Only the uploads folder can be reached from outside.
export async function media(request, env) {
  const key = `uploads/${new URL(request.url).pathname.slice('/media/'.length)}`
  if (!env.MEDIA || !KEY.test(key)) return new Response('Not found', { status: 404 })
  const head = await env.MEDIA.head(key)
  if (!head) return new Response('Not found', { status: 404 })
  const headers = {
    'content-type': head.httpMetadata?.contentType || 'application/octet-stream',
    'cache-control': 'public, max-age=31536000, immutable',
    'accept-ranges': 'bytes',
    'x-content-type-options': 'nosniff',
  }
  // Phones ask for videos in pieces.
  const range = request.headers.get('range')?.match(/^bytes=(\d*)-(\d*)$/)
  if (range && (range[1] || range[2])) {
    const start = range[1] ? Number(range[1]) : Math.max(0, head.size - Number(range[2]))
    const end = range[1] && range[2] ? Math.min(Number(range[2]), head.size - 1) : head.size - 1
    if (start > end) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${head.size}` } })
    const part = await env.MEDIA.get(key, { range: { offset: start, length: end - start + 1 } })
    return new Response(part.body, { status: 206, headers: { ...headers, 'content-range': `bytes ${start}-${end}/${head.size}`, 'content-length': String(end - start + 1) } })
  }
  const object = await env.MEDIA.get(key)
  return new Response(object.body, { headers: { ...headers, 'content-length': String(head.size) } })
}
