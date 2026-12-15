const CACHE_NAME = 'estudiapue-v9';

const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/css/styles.css',
  '/js/app.js',
  '/js/storage.js',
  '/js/sound.js',
  '/js/highlighter.js',
  '/js/data/index.js',
  '/js/data/lab1.js',
  '/js/data/lab2.js',
  '/js/data/lab3.js',
  '/js/data/lab5.js',
  '/js/data/so.js',
  '/js/data/so_u3.js',
  '/js/data/ds.js',
  '/js/data/ds3.js',
  '/js/data/estadistica_u3.js',
  '/manifest.json',
  '/icons/favicon-fox.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/mascot-fox.png',
  '/icons/mascot-fox-face.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
        )
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function isCacheFirstAsset(url, request) {
  const isFontOrigin =
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com';
  if (isFontOrigin) return true;

  if (request.destination === 'image' || request.destination === 'font') {
    return true;
  }

  return (
    url.pathname.startsWith('/icons/') ||
    /\.(?:png|svg|jpg|jpeg|webp|ico|woff2?|ttf|otf)$/i.test(url.pathname)
  );
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) {
    return cached;
  }

  try {
    const response = await fetch(request);
    if (response && (response.ok || response.type === 'opaque')) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch (err) {
    return cached || new Response('', { status: 503, statusText: 'Offline' });
  }
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch (err) {
    const cached = await caches.match(request);
    if (cached) return cached;

    if (request.mode === 'navigate') {
      const fallback =
        (await caches.match('/index.html')) || (await caches.match('/'));
      if (fallback) return fallback;
    }

    return new Response('Sin conexión — EstudiaPue', {
      status: 503,
      statusText: 'Offline',
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  if (isCacheFirstAsset(url, request)) {
    event.respondWith(cacheFirst(request));
  } else {
    event.respondWith(networkFirst(request));
  }
});
