const CACHE = 'timer-v1';
const NETWORK_TIMEOUT = 10000;
self.addEventListener('install', e =>
  e.waitUntil(caches.open(CACHE).then(c => c.add('./'))));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  const controller = 'AbortController' in self ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), NETWORK_TIMEOUT) : null;
  e.respondWith(
    fetch(e.request, controller ? { signal: controller.signal } : undefined)
      .then(r => {
        if (timer !== null) clearTimeout(timer);
        if (r.ok) {
          const copy = r.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put('./', copy)));
        }
        return r;
      })
      .catch(() => {
        if (timer !== null) clearTimeout(timer);
        return caches.match('./');
      })
  );
});
