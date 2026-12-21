const CACHE_NAME = 'wedding-v3';
const ASSETS = [
  './index.html',
  './manifest.json',
  './icon.png',
  './favicon.png',
  './חופה_[cut_133sec].mp3'
];

// התקנה ושמירת הקבצים בזיכרון (Cache)
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
});

// שליפת הקבצים מהזיכרון כשאין אינטרנט
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});