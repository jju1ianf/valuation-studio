const CACHE_NAME = 'valuation-studio-offline-v2';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache
        .addAll([
          './',
          './index.html',
          './manifest.webmanifest',
          './apple-touch-icon.png',
          './icon-192.png',
          './icon.svg',
        ])
        .catch(() => undefined)
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests: network-first with cached app-shell fallback
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          return (
            (await cache.match(req)) ||
            (await cache.match('./index.html')) ||
            (await cache.match('./'))
          );
        })
    );
    return;
  }

  // Static app assets: cache-first, refreshing in background when online
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});

self.addEventListener('message', (event) => {
  if (!event.data || event.data.type !== 'CACHE_OFFLINE_PACK') return;
  const urls = Array.isArray(event.data.urls) ? event.data.urls : [];
  const port = event.ports && event.ports[0];

  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      let cachedCount = 0;
      const failed = [];

      for (const u of urls) {
        try {
          const res = await fetch(u, { cache: 'reload' });
          if (!res.ok) {
            failed.push(`${u} (HTTP ${res.status})`);
            continue;
          }
          await cache.put(u, res.clone());
          cachedCount += 1;
        } catch (err) {
          failed.push(`${u} (${err && err.message ? err.message : 'network error'})`);
        }
      }

      const payload =
        failed.length === 0 && cachedCount === urls.length
          ? {
              ok: true,
              cachedCount,
              totalCount: urls.length,
            }
          : {
              ok: false,
              cachedCount,
              totalCount: urls.length,
              error: `Offline save interrupted: cached ${cachedCount}/${urls.length} files (${failed[0] || 'network unavailable'}). Existing saved progress is untouched.`,
            };

      if (port) {
        port.postMessage(payload);
      }
    })()
  );
});
