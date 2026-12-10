const CACHE = 'scjc-public-v5'
const PUBLIC_SHELL = ['/', '/offline.html', '/manifest.webmanifest', '/favicon.png']
const NEVER_CACHE = [/^\/api\//, /^\/media\//, /^\/videos\//, /^\/studio/, /^\/login/, /^\/student/, /^\/parent/, /^\/faculty\//, /^\/faculty-dashboard/, /^\/admin/, /^\/principal/, /^\/correspondent/]

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PUBLIC_SHELL)))
  self.skipWaiting()
})

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))))
  self.clients.claim()
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== location.origin || NEVER_CACHE.some(pattern => pattern.test(url.pathname))) return

  // Always ask the network for pages so a phone cannot remain pinned to an
  // obsolete HTML shell after a deployment.
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request, { cache: 'no-store' })
      .catch(() => caches.match(request).then(cached => cached || caches.match('/') || caches.match('/offline.html'))))
    return
  }

  event.respondWith(fetch(request).then(response => {
    if (response.ok && response.type === 'basic') caches.open(CACHE).then(cache => cache.put(request, response.clone()))
    return response
  }).catch(() => caches.match(request).then(cached => cached || (request.mode === 'navigate' ? caches.match('/offline.html') : Response.error()))))
})
