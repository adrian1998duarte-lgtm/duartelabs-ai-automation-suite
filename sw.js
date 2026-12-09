// DuarteCinema & DuarteTV Pro - High Performance PWA Service Worker
const CACHE_NAME = 'duartelabs-media-v1.10.0';
const STATIC_ASSETS = [
  './cinema.html',
  './tv.html',
  './assets/cinema.css',
  './assets/cinema.js',
  './assets/tv.css',
  './assets/tv.js',
  './manifest.json',
  './tv-manifest.json',
  './assets/icon_cinema.png',
  './assets/icon_tv.png',
  './assets/brand_avatar.jpg'
];

// Install: Cache core application shell
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn('[DuarteLabs SW] Pre-cache warning:', err);
      });
    })
  );
});

// Activate: Clean up old caches and take control immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch: Network First for HTML/CSS/JS, Cache First for static images
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Bypass third-party streaming embeds, HLS/DASH streams, radio, and APIs
  if (
    url.hostname !== self.location.hostname ||
    url.pathname.endsWith('.m3u8') ||
    url.pathname.endsWith('.mpd') ||
    url.pathname.endsWith('.m4s') ||
    url.pathname.endsWith('.ts') ||
    url.pathname.endsWith('.m3u')
  ) {
    return;
  }

  const isDocOrCode =
    (req.headers.get('accept') && req.headers.get('accept').includes('text/html')) ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.json');

  if (isDocOrCode) {
    event.respondWith(
      fetch(req)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return response;
        })
        .catch(() => {
          const fallback = url.pathname.includes('tv') ? './tv.html' : './cinema.html';
          return caches.match(req).then((cached) => cached || caches.match(fallback));
        })
    );
    return;
  }

  // Cache First for static images & icons
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((networkRes) => {
        if (networkRes && networkRes.status === 200 && (url.pathname.includes('/assets/') || url.pathname.endsWith('.png') || url.pathname.endsWith('.jpg'))) {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return networkRes;
      });
    })
  );
});
