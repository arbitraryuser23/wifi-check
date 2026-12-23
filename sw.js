// Lets the page open even when the Wi-Fi is dead. Uses the newest copy when online.
const FILES = ['./', 'manifest.json', 'icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open('wifi-check').then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, {signal: AbortSignal.timeout(3000)}).then(r => {
    const copy = r.clone();
    if (r.ok) e.waitUntil(caches.open('wifi-check').then(c => c.put(e.request, copy)));
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
