// Cache-first for map tiles that the user has already viewed (offline-friendly).
// This does NOT bulk-download tiles; OpenStreetMap's tile servers forbid that.
// For real offline coverage of Addis, ship your own tile extract (e.g. PMTiles).
const TILE_CACHE = 'streetwise-tiles-v1'

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (!url.hostname.endsWith('tile.openstreetmap.org')) return
  event.respondWith(
    caches.open(TILE_CACHE).then(async (cache) => {
      const hit = await cache.match(event.request)
      if (hit) return hit
      try {
        const res = await fetch(event.request)
        if (res.ok) cache.put(event.request, res.clone())
        return res
      } catch (err) {
        return new Response('', { status: 504 })
      }
    })
  )
})
