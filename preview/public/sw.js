/* Cache only an anonymous offline notice. Never cache API responses or pages. */
const scopePath = new URL('.', self.location.href).pathname;
const offlinePath = new URL('offline.html', self.location.href).pathname;
const CACHE_PREFIX = 'maurus-offline:' + scopePath + ':';
const CACHE = CACHE_PREFIX + 'v1';
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.add(offlinePath)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || request.mode !== 'navigate' || url.pathname.startsWith('/api/')) return;
  event.respondWith(fetch(request).catch(() => caches.open(CACHE).then(cache => cache.match(offlinePath)).then(response => response || Response.error())));
});
