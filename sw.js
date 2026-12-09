// The page (index.html) and version.json: network first, so a new build is seen at once.
// Everything else (3D engine, models, map tiles): answered from the phone's cache at once, and refreshed
// in the background, so opening the game never waits on the network after the first time.
// Note: waitUntil is called while the fetch event is still being dispatched (Safari rejects a later call).
const CACHE = 'true-form-v3';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('true-form') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin) return;
  const page = req.mode === 'navigate' || /\/(index\.html)?$/.test(u.pathname) || /version\.json$/.test(u.pathname);
  const save = res => { if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)).catch(() => {}); } return res; };
  if (page) { e.respondWith(fetch(req, { cache: 'no-store' }).then(save).catch(() => caches.match(req).then(h => h || Response.error()))); return; }
  const hit = caches.match(req).catch(() => null);
  const net = hit.then(h => fetch(req, h ? { cache: 'no-cache' } : undefined).then(save));
  e.respondWith(hit.then(h => h || net).catch(() => fetch(req)));
  e.waitUntil(net.catch(() => {}));
});
