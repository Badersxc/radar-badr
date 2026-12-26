/* رادار بدر — service worker: offline fallback + fast repeat visits */
const CACHE = 'radar-badr-v2';
const CORE = ['./', './offline.html', './manifest.webmanifest',
  './assets/styles.css', './assets/app.js', './assets/logo.webp',
  './assets/icons/icon-192.png', './assets/icons/icon-512.png',
  './today/', './offers/', './codes/', './store/'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // network-first so offers stay fresh; cache/offline fallback
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req, {ignoreSearch: true})
      .then(hit => hit || caches.match('./offline.html'))));
    return;
  }
  // static assets: stale-while-revalidate
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
