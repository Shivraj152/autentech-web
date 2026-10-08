// Lumavane Hand-Crafted Service Worker (§27.2)
const SW_VERSION = 'lumavane-v1.0.0';
const CACHE_NAME = `lumavane-static-${SW_VERSION}`;
const RUNTIME_CACHE = `lumavane-runtime-${SW_VERSION}`;
const MAX_RUNTIME_ENTRIES = 60;

const PRECACHE_URLS = ['/offline'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== RUNTIME_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // 1. Only handle same-origin GET requests (§27.2 rule 1)
  if (request.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }

  // 2. NEVER cache /api/* or /book (§27.2 rule 2)
  if (url.pathname.startsWith('/api/') || url.pathname === '/book' || url.pathname.startsWith('/book/')) {
    return;
  }

  // 3. Static assets: Cache-first (§27.2 rule 3)
  if (
    url.pathname.startsWith('/_next/static/') ||
    url.pathname.startsWith('/assets/') ||
    url.pathname.endsWith('.svg') ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.webp') ||
    url.pathname.endsWith('.woff2')
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  // 4. Page Navigations: Network-first with 3s timeout, then cache, then /offline (§27.2 rule 4)
  if (request.mode === 'navigate') {
    event.respondWith(
      new Promise((resolve) => {
        let timedOut = false;
        const timeoutId = setTimeout(() => {
          timedOut = true;
          caches.match(request).then((cached) => {
            if (cached) {
              resolve(cached);
            } else {
              caches.match('/offline').then((offline) => {
                if (offline) resolve(offline);
                else resolve(new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } }));
              });
            }
          });
        }, 3000);

        fetch(request)
          .then((response) => {
            clearTimeout(timeoutId);
            if (!timedOut) {
              if (response && response.status === 200) {
                const clone = response.clone();
                caches.open(RUNTIME_CACHE).then((cache) => {
                  cache.put(request, clone);
                  // Trim cache to max entries (§27.2 rule 5)
                  cache.keys().then((keys) => {
                    if (keys.length > MAX_RUNTIME_ENTRIES) {
                      cache.delete(keys[0]);
                    }
                  });
                });
              }
              resolve(response);
            }
          })
          .catch(() => {
            clearTimeout(timeoutId);
            caches.match(request).then((cached) => {
              if (cached) {
                resolve(cached);
              } else {
                caches.match('/offline').then((offline) => {
                  if (offline) resolve(offline);
                  else resolve(new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } }));
                });
              }
            });
          });
      })
    );
  }
});
