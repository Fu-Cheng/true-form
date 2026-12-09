// The page (index.html) and version.json: network first, so a new build is seen at once.
// Everything else (3D engine, models, map tiles): answered from the phone's cache at once, and refreshed
// in the background (cheap when unchanged), so opening the game never waits on the network after the first time.
const CACHE = 'true-form-v2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('true-form') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin) return;
  const page = req.mode === 'navigate' || /\/(index\.html)?$/.test(u.pathname) || /version\.json$/.test(u.pathname);
  if (page) {
    e.respondWith(fetch(req, { cache: 'no-store' }).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return res; }).catch(() => caches.match(req)));
    return;
  }
  e.respondWith(caches.open(CACHE).then(x => x.match(req, { ignoreSearch: false }).then(hit => {
    const net = fetch(req, { cache: 'no-cache' }).then(res => { if (res.ok) x.put(req, res.clone()); return res; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  })));
});
