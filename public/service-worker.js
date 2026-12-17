// Served from the same path as the old Create React App worker, so installed apps update in place.
const CACHE = 'zadanka-v1'

const cacheAppShell = async () => {
  const html = await (await fetch('/')).text()
  const assets = [...html.matchAll(/(?:src|href)="(\/[^"]+)"/g)].map((match) => match[1])
  const cache = await caches.open(CACHE)
  await cache.addAll(['/', ...assets])
}

const deleteOldCaches = async () => {
  const names = await caches.keys()
  await Promise.all(names.filter((name) => name !== CACHE).map((name) => caches.delete(name)))
}

const networkFirst = async (request) => {
  const cache = await caches.open(CACHE)
  try {
    const response = await fetch(request)
    if (response.ok) cache.put(request, response.clone())
    return response
  } catch (error) {
    const cached = await cache.match(request.mode === 'navigate' ? '/' : request, { ignoreVary: true })
    if (cached) return cached
    throw error
  }
}

self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(cacheAppShell())
})

self.addEventListener('activate', (event) => {
  event.waitUntil(deleteOldCaches().then(() => self.clients.claim()))
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method === 'GET' && new URL(request.url).origin === location.origin) {
    event.respondWith(networkFirst(request))
  }
})
