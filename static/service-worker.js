const CACHE_NAME = 'japamala-v1.0.002';

const urlsToCache = [
  '/',
  '/en/',
  '/index.html',
  '/en/index.html',
  '/manifest.json',
  '/assets/style.css',
  '/assets/script.js',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon.png'
];

// Install – cache core assets and activate immediately
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Activate – remove old caches and take control
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch strategy
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET and external non-font requests
  if (request.method !== 'GET') return;

  // Network-first for HTML pages (so content updates reach users)
  if (request.mode === 'navigate' || request.destination === 'document' || url.pathname.endsWith('/') || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(request)
        .then(networkResponse => {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, responseClone));
          return networkResponse;
        })
        .catch(() => {
          return caches.match(request)
            .then(r => r || caches.match('/') || caches.match('/index.html'));
        })
    );
    return;
  }

  // Cache-first for assets, fonts, icons, etc.
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;

      return fetch(request).then(networkResponse => {
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, responseClone));
        }
        return networkResponse;
      }).catch(() => {
        // Optional: return a fallback for images if needed
        return new Response('', { status: 408, statusText: 'Offline' });
      });
    })
  );
});
