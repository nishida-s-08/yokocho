/* Newest copy when online, last copy when not. Nothing else. */
const C = 'yokocho', FILES = ['./', 'app.js', 'style.css', 'light.bin', 'pottaone-a.woff2', 'yujiboku-a.woff2', 'delagothicone-a.woff2', 'ykscript-a.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok && r.status === 200) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(u.pathname, k))); } return r; })
    .catch(() => caches.open(C).then(async c => await c.match(u.pathname) || Response.error())));
});
