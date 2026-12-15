/**
 * Bear Drive v2.4.1-pa-statewide — Client-Side Offline WMU Pack Storage Engine (IndexedDB + SW Sync)
 * Persists downloaded per-WMU GeoJSON packs and bounding-box spatial index in IndexedDB,
 * requests navigator.storage.persist(), and coordinates cache routes with sw.js.
 */
(function (global) {
  'use strict';

  const DB_NAME = 'beardrive_wmu_packs_v24';
  const PACK_CACHE_NAME = 'beardrive-packs-v2.4.1';
  const DB_VERSION = 1;
  const PACK_STORE = 'packs';
  const SPATIAL_STORE = 'spatial_index';

  function normalizePackCode(code) {
    const raw = String(code || '').trim().toUpperCase();
    return raw === '2H' ? '2G' : raw;
  }

  let dbPromise = null;
  const memoryCache = new Map(); // fast hot lookup for currently loaded packs

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in global)) {
        reject(new Error('IndexedDB unavailable in this browser'));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (ev) => {
        const db = ev.target.result;
        if (!db.objectStoreNames.contains(PACK_STORE)) {
          db.createObjectStore(PACK_STORE, { keyPath: 'wmuCode' });
        }
        if (!db.objectStoreNames.contains(SPATIAL_STORE)) {
          const idxStore = db.createObjectStore(SPATIAL_STORE, { keyPath: 'featureKey' });
          idxStore.createIndex('by_wmu', 'wmuCode', { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('IndexedDB open failed'));
    });
    return dbPromise;
  }

  function computeFeatureBBox(geometry) {
    let minLng = Infinity, minLat = Infinity, maxLng = -Infinity, maxLat = -Infinity;
    function walk(coords) {
      if (!Array.isArray(coords)) return;
      if (typeof coords[0] === 'number' && typeof coords[1] === 'number') {
        if (coords[0] < minLng) minLng = coords[0];
        if (coords[0] > maxLng) maxLng = coords[0];
        if (coords[1] < minLat) minLat = coords[1];
        if (coords[1] > maxLat) maxLat = coords[1];
      } else {
        for (let i = 0; i < coords.length; i++) walk(coords[i]);
      }
    }
    if (geometry && geometry.coordinates) walk(geometry.coordinates);
    if (!isFinite(minLng)) return null;
    return [minLng, minLat, maxLng, maxLat];
  }

  function notifyServiceWorker(msg) {
    try {
      if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage(msg);
      }
    } catch (e) {
      // Ignore if SW not controlling yet
    }
  }

  async function requestPersistentStorage() {
    try {
      if (navigator.storage && navigator.storage.persist) {
        return await navigator.storage.persist();
      }
    } catch (e) {
      // Ignore storage persistence denial
    }
    return false;
  }

  async function putPackIntoDB(wmuCode, geojson, opts = {}) {
    const code = normalizePackCode(wmuCode);
    const features = Array.isArray(geojson?.features) ? geojson.features : [];
    const meta = geojson?.metadata || {};
    const rawJson = JSON.stringify(geojson);
    const sizeBytes = opts.sizeBytes || new Blob([rawJson]).size;
    const nowIso = new Date().toISOString();

    const record = {
      wmuCode: code,
      packId: meta.packId || `wmu-${code.toLowerCase()}`,
      url: opts.url || `./data/packs/wmu-${code.toLowerCase()}.geojson`,
      sizeBytes,
      featureCount: features.length,
      counts: meta.counts || null,
      focusArea: meta.focusArea || `WMU ${code}`,
      anchorLat: meta.anchorLat ?? null,
      anchorLng: meta.anchorLng ?? null,
      bbox: meta.bbox || null,
      generatedAt: meta.generatedAt || null,
      downloadedAt: opts.downloadedAt || nowIso,
      syncedAt: nowIso,
      bundled: !!opts.bundled,
      geojson
    };

    memoryCache.set(code, record);

    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction([PACK_STORE, SPATIAL_STORE], 'readwrite');
      const packStore = tx.objectStore(PACK_STORE);
      const spatialStore = tx.objectStore(SPATIAL_STORE);

      // Clear previous spatial entries for this WMU
      const byWmu = spatialStore.index('by_wmu');
      const range = IDBKeyRange.only(code);
      const cursorReq = byWmu.openKeyCursor(range);
      cursorReq.onsuccess = (ev) => {
        const cursor = ev.target.result;
        if (cursor) {
          spatialStore.delete(cursor.primaryKey);
          cursor.continue();
        } else {
          // Write pack record and fresh spatial index entries
          packStore.put(record);
          features.forEach((feat, i) => {
            const props = feat.properties || {};
            const fid = props.id || `${code.toLowerCase()}-f-${i}`;
            const bbox = computeFeatureBBox(feat.geometry);
            if (!bbox) return;
            spatialStore.put({
              featureKey: `${code}:${fid}`,
              wmuCode: code,
              featureId: fid,
              packCategory: props.packCategory || props.layer || 'cover',
              layer: props.layer || 'cover',
              category: props.category || 'surveyed',
              minLng: bbox[0],
              minLat: bbox[1],
              maxLng: bbox[2],
              maxLat: bbox[3]
            });
          });
        }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error('IndexedDB write failed'));
    });

    return stripGeoJSON(record);
  }

  function stripGeoJSON(rec) {
    if (!rec) return null;
    const { geojson, ...meta } = rec;
    return meta;
  }

  async function listInstalledPacks() {
    try {
      const db = await openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(PACK_STORE, 'readonly');
        const req = tx.objectStore(PACK_STORE).getAll();
        req.onsuccess = () => {
          const out = {};
          (req.result || []).forEach((rec) => {
            if (rec.wmuCode === '2H') return; // Legacy consolidated unit folded into 2G
            out[rec.wmuCode] = stripGeoJSON(rec);
          });
          resolve(out);
        };
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      const out = {};
      memoryCache.forEach((rec, code) => { out[code] = stripGeoJSON(rec); });
      return out;
    }
  }

  async function getPack(wmuCode) {
    const code = normalizePackCode(wmuCode);
    if (!code) return null;
    if (memoryCache.has(code)) return memoryCache.get(code);
    try {
      const db = await openDB();
      const rec = await new Promise((resolve, reject) => {
        const tx = db.transaction(PACK_STORE, 'readonly');
        const req = tx.objectStore(PACK_STORE).get(code);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
      if (rec) memoryCache.set(code, rec);
      return rec;
    } catch (e) {
      return null;
    }
  }

  async function querySpatialIndex(wmuCode, bounds) {
    const code = normalizePackCode(wmuCode);
    if (!code) return [];
    try {
      const db = await openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(SPATIAL_STORE, 'readonly');
        const idx = tx.objectStore(SPATIAL_STORE).index('by_wmu');
        const req = idx.getAll(IDBKeyRange.only(code));
        req.onsuccess = () => {
          const all = req.result || [];
          if (!bounds) {
            resolve(all);
            return;
          }
          const filtered = all.filter((e) =>
            e.maxLng >= bounds.west &&
            e.minLng <= bounds.east &&
            e.maxLat >= bounds.south &&
            e.minLat <= bounds.north
          );
          resolve(filtered);
        };
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      return [];
    }
  }

  async function downloadPack(wmuCode, packUrl, onProgress) {
    const code = normalizePackCode(wmuCode);
    const url = packUrl || `./data/packs/wmu-${code.toLowerCase()}.geojson`;
    if (typeof onProgress === 'function') onProgress({ phase: 'persist', pct: 5 });
    const persisted = await requestPersistentStorage();

    if (typeof onProgress === 'function') onProgress({ phase: 'fetch', pct: 25 });
    const res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) {
      throw new Error(`Pack for WMU ${code} is not yet published on server (HTTP ${res.status}).`);
    }
    const text = await res.text();
    const sizeBytes = new Blob([text]).size;

    if (typeof onProgress === 'function') onProgress({ phase: 'parse', pct: 65 });
    const geojson = JSON.parse(text);
    if (!geojson || geojson.type !== 'FeatureCollection' || !Array.isArray(geojson.features)) {
      throw new Error(`Invalid GeoJSON pack format for WMU ${code}.`);
    }

    if (typeof onProgress === 'function') onProgress({ phase: 'index', pct: 85 });
    const savedMeta = await putPackIntoDB(code, geojson, {
      url,
      sizeBytes,
      bundled: code === '2F'
    });

    // Register cache route with Service Worker so offline fetch fallback also succeeds
    notifyServiceWorker({ type: 'CACHE_WMU_PACK', wmuCode: code, url });
    if ('caches' in global) {
      try {
        const packCache = await caches.open(PACK_CACHE_NAME);
        await packCache.put(url, new Response(text, {
          status: 200,
          headers: { 'Content-Type': 'application/geo+json' }
        }));
      } catch (e) {
        // IndexedDB still holds the canonical offline copy
      }
    }

    if (typeof onProgress === 'function') onProgress({ phase: 'done', pct: 100 });
    return { ...savedMeta, persisted };
  }

  async function removePack(wmuCode) {
    const code = normalizePackCode(wmuCode);
    const url = `./data/packs/wmu-${code.toLowerCase()}.geojson`;
    memoryCache.delete(code);

    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction([PACK_STORE, SPATIAL_STORE], 'readwrite');
      tx.objectStore(PACK_STORE).delete(code);
      const spatialStore = tx.objectStore(SPATIAL_STORE);
      const cursorReq = spatialStore.index('by_wmu').openKeyCursor(IDBKeyRange.only(code));
      cursorReq.onsuccess = (ev) => {
        const cursor = ev.target.result;
        if (cursor) {
          spatialStore.delete(cursor.primaryKey);
          cursor.continue();
        }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });

    notifyServiceWorker({ type: 'REMOVE_WMU_PACK', wmuCode: code, url });
    if ('caches' in global) {
      try {
        const packCache = await caches.open(PACK_CACHE_NAME);
        await packCache.delete(url);
      } catch (e) {
        // ignore
      }
    }
    return true;
  }

  async function ensureBundled2FSeeded() {
    const existing = await getPack('2F');
    // Packs saved before v2.6.0 still hold the old preset camp stands: replace them with the current copy
    const stale = existing && existing.geojson && Array.isArray(existing.geojson.features) &&
      existing.geojson.features.some(f => f?.properties?.layer === 'camp_stand' && f.properties.role !== 'no_shoot');
    if (!stale && existing && existing.geojson && Array.isArray(existing.geojson.features) && existing.geojson.features.length > 0) {
      return stripGeoJSON(existing);
    }
    // Seed pre-bundled WMU 2F pack into IndexedDB on first boot
    const candidates = ['./data/packs/wmu-2f.geojson'];
    for (const url of candidates) {
      try {
        const res = await fetch(url);
        if (res.ok) {
          const text = await res.text();
          const geojson = JSON.parse(text);
          return await putPackIntoDB('2F', geojson, {
            url: './data/packs/wmu-2f.geojson',
            sizeBytes: new Blob([text]).size,
            bundled: true
          });
        }
      } catch (e) {
        // Try next candidate
      }
    }
    return null;
  }

  async function getStorageEstimate() {
    try {
      const persisted = (navigator.storage && navigator.storage.persisted)
        ? await navigator.storage.persisted()
        : false;
      const est = (navigator.storage && navigator.storage.estimate)
        ? await navigator.storage.estimate()
        : { usage: 0, quota: 0 };
      return {
        usageBytes: est.usage || 0,
        quotaBytes: est.quota || 0,
        persisted
      };
    } catch (e) {
      return { usageBytes: 0, quotaBytes: 0, persisted: false };
    }
  }

  global.BearDrivePackStorage = Object.freeze({
    DB_NAME,
    init: openDB,
    ensureBundled2FSeeded,
    listInstalledPacks,
    getPack,
    querySpatialIndex,
    downloadPack,
    removePack,
    requestPersistentStorage,
    getStorageEstimate
  });
})(window);
