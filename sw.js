// BLO Forms: opens without internet; app page checked online first so updates arrive.
const CACHE = "blo-forms-v40";
const SHELL = ["./", "./index.html", "./manifest.webmanifest"];
// Blank office papers, kept on the phone so forms can be made without internet.
const FORMS = ["./forms/2026/f6-approve.pdf","./forms/2026/f8-shifting.pdf","./forms/2026/f8-correction.pdf","./forms/2026/f6-reject.pdf","./forms/2026/f7-death.pdf","./forms/2026/f7-migration.pdf","./forms/2026/f7-double.pdf","./forms/2026/f7-reject.pdf","./forms/2026/f8-reject.pdf","./forms/2026/form12.pdf","./forms/2026/form15.pdf","./forms/2026/form13.pdf","./forms/2026/form14.pdf","./forms/2026/panchanama.pdf","./forms/declaration-annex4.pdf"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).then(() => Promise.all(FORMS.map(f => c.add(f).catch(() => {}))))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("blo-forms-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.endsWith("supabase.co")) return;
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match("./index.html"))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === "opaque") { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
    return r;
  })));
});
