// India and AP: works without internet after the first visit; the app page is checked online first so updates arrive.
const CACHE = "india-states-v11";
const LOCAL = ["./", "./index.html", "./ap.html", "./world.json", "./ncert.json", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(LOCAL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("india-states-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // book maps never change: keep them after the first view, in their own cache
  if (new URL(req.url).pathname.match(/\/(maps|figs)\//)) {
    e.respondWith(caches.open("india-maps-1").then(c => c.match(req).then(r => r || fetch(req).then(n => { if (n.ok) c.put(req, n.clone()); return n; }))));
    return;
  }
  e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return r; })
    .catch(() => caches.match(req).then(r => r || caches.match("./index.html"))));
});
