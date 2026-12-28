/* Saves the guides and the shop's own files on the phone, so they open with no internet.
   Change V whenever the site is updated: node guides/make.cjs does it for you. */
const V = 'offgrid-5dc49b27';
const CORE = ['./', 'index.html', 'styles.css', 'catalogue.js', 'info.js', 'guides.js', 'art.js', 'app.js', 'guides/', 'guides/index.html', 'guides/all-guides.pdf', 'img/l/guide.webp', 'brand/logo/icon/favicon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('offgrid-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
const slow = ms => new Promise((_, no) => setTimeout(no, ms));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || (u.origin !== location.origin && !u.hostname.startsWith('fonts.'))) return;
  const net = () => fetch(r).then(x => { if (x.ok || x.type === 'opaque') { const y = x.clone(); e.waitUntil(caches.open(V).then(c => c.put(r, y))); } return x; });
  /* pictures and fonts: saved copy first. Everything else: the web if it answers within 3 seconds, then the saved copy */
  const still = r.destination === 'image' || r.destination === 'font' || u.origin !== location.origin;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => still ? hit || net() : hit ? Promise.race([net(), slow(3000)]).catch(() => hit) : net().catch(() => r.mode === 'navigate' ? Response.redirect(new URL('guides/index.html', self.registration.scope)) : Response.error())));
});
