const SHELL_CACHE = 'beardrive-shell-v2.2.1';
const TILE_CACHE = 'beardrive-tiles-v2';

const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './data/camp-2f-terrain.geojson',
  './vendor/tailwind.min.css',
  './vendor/leaflet.css',
  './vendor/leaflet.js',
  './vendor/images/layers.png',
  './vendor/images/layers-2x.png',
  './vendor/images/marker-icon.png',
  './vendor/images/marker-icon-2x.png',
  './vendor/images/marker-shadow.png',
  './vendor/css/fontawesome.min.css',
  './vendor/css/solid.min.css',
  './vendor/webfonts/fa-solid-900.woff2',
  './vendor/qrcode.min.js',
  './vendor/html5-qrcode.min.js'
];

const TILE_HOSTS = [
  'basemap.nationalmap.gov',
  'tile.opentopomap.org',
  'server.arcgisonline.com'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== SHELL_CACHE && k !== TILE_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Map tiles: cache-first so offline big woods usage works instantly
  if (TILE_HOSTS.some((h) => url.hostname.endsWith(h))) {
    event.respondWith(
      caches.open(TILE_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const netRes = await fetch(req);
          if (netRes && (netRes.ok || netRes.type === 'opaque')) {
            cache.put(req, netRes.clone());
          }
          return netRes;
        } catch (err) {
          return cached || new Response('', { status: 504 });
        }
      })
    );
    return;
  }

  // Same-origin app shell & bundled vendor assets: cache-first for vendor/data, network-first with cache fallback for HTML
  if (url.origin === self.location.origin) {
    const isImmutableVendor = url.pathname.includes('/vendor/') || url.pathname.includes('/data/');
    if (isImmutableVendor) {
      event.respondWith(
        caches.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((netRes) => {
            if (netRes && netRes.ok) {
              const copy = netRes.clone();
              caches.open(SHELL_CACHE).then((cache) => cache.put(req, copy));
            }
            return netRes;
          });
        })
      );
      return;
    }

    event.respondWith(
      fetch(req)
        .then((netRes) => {
          if (netRes && netRes.ok) {
            const copy = netRes.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put(req, copy));
          }
          return netRes;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
  }
});

// Listen for pre-cache requests or clear-cache messages from the app
self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'CLEAR_TILE_CACHE') {
    event.waitUntil(caches.delete(TILE_CACHE));
  }
});
