/* Guarda el juego en el dispositivo para poder jugar sin internet.
   Con conexión se usa siempre la versión más nueva; sin ella, la guardada. */
const CACHE = 'academia-4';
const FILES = ['./', 'index.html', 'game.js', 'privacidad.html', 'fonts/fonts.css', 'fonts/fredoka.woff2', 'fonts/nunito.woff2', 'manifest.webmanifest', 'favicon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  ...['academyL_a', 'academyL_b', 'academyL_c', 'academyP_a', 'academyP_b', 'academyP_c', 'cellarL_a', 'cellarL_b', 'cellarP_a', 'cellarP_b', 'deepL_a', 'deepP_a', 'deep_s1', 'deep_s2', 'deep_s3', 'flightL_a', 'flightP_a', 'flight_s1', 'flight_s2', 'flight_s3', 'forestL_a', 'forestL_b', 'forestL_c', 'forestP_a', 'forestP_b', 'forestP_c', 'lakeL_a', 'lakeL_b', 'lakeP_a', 'lakeP_b', 'mountainL_a', 'mountainL_b', 'mountainP_a', 'mountainP_b', 'seaL_a', 'seaL_b', 'seaL_c', 'seaP_a', 'seaP_b', 'seaP_c', 'stormcloud', 'valleyL_a', 'valleyP_a', 'valley_over'].map(n => `img/${n}.webp`)];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('academia-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    try {
      const r = await fetch(e.request, { cache: 'no-cache', signal: AbortSignal.timeout(4000) });
      if (r.ok) c.put(e.request, r.clone());
      return r;
    } catch (err) {
      const hit = await c.match(e.request, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  }));
});
