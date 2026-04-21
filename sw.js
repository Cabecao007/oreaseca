const CACHE = 'rotomagus-v2';
const FILES = [
  '/oreaseca/',
  '/oreaseca/index.html',
  '/oreaseca/manifest.json',
  '/oreaseca/icon-192.png',
  '/oreaseca/icon-512.png',
  '/oreaseca/icon-180.png'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
