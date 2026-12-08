// Service worker: cache backgrounds + fonts for offline use.
// Network-first for HTML; cache-first for static assets.
const CACHE = 'sawasdee-v1'
const STATIC_EXTS = /\.(?:png|jpg|jpeg|svg|woff2?|css|js)$/i

self.addEventListener('install', (e) => {
  e.waitUntil(self.skipWaiting())
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
    ).then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (url.origin !== location.origin) return
  // HTML — network first, fall back to cache
  const isHtml = e.request.mode === 'navigate' || (!url.pathname.includes('.') && !STATIC_EXTS.test(url.pathname))
  if (isHtml) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          const clone = res.clone()
          caches.open(CACHE).then((c) => c.put(e.request, clone))
          return res
        })
        .catch(() => caches.match(e.request)),
    )
    return
  }
  // Static assets — cache first
  if (STATIC_EXTS.test(url.pathname)) {
    e.respondWith(
      caches.match(e.request).then((hit) => {
        const fetchAndCache = fetch(e.request).then((res) => {
          if (res.ok) {
            const clone = res.clone()
            caches.open(CACHE).then((c) => c.put(e.request, clone))
          }
          return res
        })
        return hit ?? fetchAndCache
      }),
    )
  }
})