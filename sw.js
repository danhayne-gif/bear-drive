const SHELL_CACHE = 'beardrive-shell-v2.6.0';
const TILE_CACHE = 'beardrive-tiles-v2';
const PACK_CACHE = 'beardrive-packs-v2.4.1';

// Base PWA bundle stays compact: statewide WMU boundaries + the pre-bundled WMU 2F pack only.
// All other WMUs are downloaded on demand into IndexedDB + PACK_CACHE via the WMU Data Packs drawer.
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './js/wmu-registry.js',
  './js/pack-storage.js',
  './data/pa-wmu-boundaries.geojson',
  './data/packs/manifest.json',
  './data/packs/wmu-2f.geojson',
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
  'server.arcgisonline.com',
  'elevation.nationalmap.gov',
  'carto.nationalmap.gov'
];

function latLngToTile(lat, lng, zoom) {
  const n = Math.pow(2, zoom);
  const x = Math.floor(((lng + 180) / 360) * n);
  const latRad = (lat * Math.PI) / 180;
  const y = Math.floor((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2 * n);
  return { x, y };
}

async function precacheVisibleArea(bounds, options = {}) {
  if (!bounds) return { saved: 0, total: 0 };
  const zooms = Array.isArray(options.zooms) && options.zooms.length ? options.zooms : [13, 14, 15, 16];
  const templates = Array.isArray(options.templates) && options.templates.length
    ? options.templates
    : ['https://a.tile.opentopomap.org/{z}/{x}/{y}.png'];
  const maxTiles = options.maxTiles || 450;

  const urlSet = new Set();
  for (const z of zooms) {
    const nw = latLngToTile(bounds.north, bounds.west, z);
    const se = latLngToTile(bounds.south, bounds.east, z);
    const zoomUrls = [];
    for (let x = Math.min(nw.x, se.x); x <= Math.max(nw.x, se.x); x++) {
      for (let y = Math.min(nw.y, se.y); y <= Math.max(nw.y, se.y); y++) {
        for (const tpl of templates) {
          zoomUrls.push(tpl.replace('{z}', z).replace('{x}', x).replace('{y}', y));
        }
      }
    }
    if (urlSet.size + zoomUrls.length > maxTiles) break;
    zoomUrls.forEach((u) => urlSet.add(u));
  }

  const cache = await caches.open(TILE_CACHE);
  const urls = Array.from(urlSet);
  let saved = 0;
  const BATCH = 6;
  for (let i = 0; i < urls.length; i += BATCH) {
    await Promise.all(urls.slice(i, i + BATCH).map(async (u) => {
      try {
        const hit = await cache.match(u);
        if (hit) {
          saved++;
          return;
        }
        const res = await fetch(u, { mode: 'cors' }).catch(() => fetch(u, { mode: 'no-cors' }));
        if (res && (res.ok || res.type === 'opaque')) {
          await cache.put(u, res.clone());
          saved++;
        }
      } catch (e) {
        // skip unreachable tile
      }
    }));
  }
  return { saved, total: urls.length };
}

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
          .filter((k) => k !== SHELL_CACHE && k !== TILE_CACHE && k !== PACK_CACHE)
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

  // Find Oaks images (imagery.geoplatform.gov) are neither same-origin nor a tile host, so they pass
  // straight to the network and are never cached.
  // Map tiles (OpenTopoMap, USGS Topo, USGS 3DEP contours/hillshade, Esri Satellite): cache-first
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

  // On-demand per-WMU offline packs: serve from PACK_CACHE or SHELL_CACHE first, else network
  if (url.origin === self.location.origin && url.pathname.includes('/data/packs/wmu-')) {
    event.respondWith(
      caches.open(PACK_CACHE).then(async (packCache) => {
        const cachedPack = await packCache.match(req) || await caches.match(req);
        if (cachedPack) return cachedPack;
        try {
          return await fetch(req);
        } catch (err) {
          return new Response(JSON.stringify({ error: 'WMU pack not downloaded for offline use' }), {
            status: 503,
            headers: { 'Content-Type': 'application/json' }
          });
        }
      })
    );
    return;
  }

  // Same-origin app shell & bundled vendor/data assets
  if (url.origin === self.location.origin) {
    const isImmutable = url.pathname.includes('/vendor/') || url.pathname.includes('/data/') || url.pathname.includes('/js/');
    if (isImmutable) {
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

    // App shell (index.html, manifest, sw-scoped pages): cache first so the app opens instantly on one bar
    // of signal, then refresh the cached copy in the background for the next open (stale-while-revalidate).
    const isPage = req.mode === 'navigate';
    const refresh = fetch(req)
      .then((netRes) => {
        if (netRes && netRes.ok) {
          const copy = netRes.clone();
          return caches.open(SHELL_CACHE).then((cache) => cache.put(req, copy)).then(() => netRes);
        }
        return netRes;
      });
    event.respondWith(
      caches.match(req, { ignoreSearch: isPage }).then((cached) => {
        if (cached) {
          event.waitUntil(refresh.catch(() => {}));
          return cached;
        }
        return refresh.catch(async () =>
          (isPage && await caches.match('./index.html')) || new Response('', { status: 504 }));
      })
    );
  }
});

// Listen for WMU pack registration, removal, statewide tile precache, or clear-cache messages
self.addEventListener('message', (event) => {
  if (!event.data) return;
  const { type, url, bounds, options } = event.data;

  if (type === 'CLEAR_TILE_CACHE') {
    event.waitUntil(caches.delete(TILE_CACHE));
  } else if (type === 'CACHE_WMU_PACK' && url) {
    event.waitUntil(
      caches.open(PACK_CACHE).then((cache) =>
        fetch(url).then((res) => {
          if (res && res.ok) return cache.put(url, res);
        }).catch(() => {})
      )
    );
  } else if (type === 'REMOVE_WMU_PACK' && url) {
    event.waitUntil(
      caches.open(PACK_CACHE).then((cache) => cache.delete(url))
    );
  } else if (type === 'PRECACHE_VISIBLE_AREA' && bounds) {
    event.waitUntil(precacheVisibleArea(bounds, options));
  }
});
