const CACHE_NAME = 'ibc-yiming-v4';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './styles.css?v=20270102v4',
  './app.js',
  './app.js?v=20270102v4',
  './manifest.json',
  './icon.svg',
  './offline-standalone.html',
  './data/v2_sample.js',
  './data/v2_sample.js?v=20270102v4',
  './data/v2_essentials.js',
  './data/v2_essentials.js?v=20270102v4'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-First strategy: online refreshes always serve latest HTML/JS without stale mismatch; offline falls back to cache seamlessly
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request, { ignoreSearch: true }).then(cached => {
          if (cached) return cached;
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html', { ignoreSearch: true });
          }
          return cached;
        })
      )
  );
});
