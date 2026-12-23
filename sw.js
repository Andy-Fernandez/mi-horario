// This origin may host other GitHub Pages projects. Only manage our own cache.
const prefix = 'mis-aventuras-' + self.registration.scope + '-'
const cacheName = prefix + 'v1'
const files = [
  './', './index.html', './app.webmanifest', './style.css', './app.js',
  './install.js', './schedule.js', './today.js', './illustrations.js', './resources.js',
  './assets/baloo-2.woff2', './assets/nunito.woff2', './assets/explorador.webp',
  './assets/icons.svg', './assets/logo.svg', './assets/mapa.svg',
  './assets/icon-180.png', './assets/icon-192.png', './assets/icon-512.png'
]
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(files.map(file => new Request(file, { cache: 'reload' })))
  ))
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    return await cache.match(request, { ignoreSearch: true }) || fetch(request)
  })())
})
