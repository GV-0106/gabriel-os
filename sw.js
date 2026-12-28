// Guarda la app en el teléfono para abrirla sin internet. No toca los datos ni las peticiones a Supabase.
const V = "gos-app-5613f2ef464b", FILES = ["app.css","app.js","fira-Medium.woff","fira-Regular.woff","fira-SemiBold.woff","icon-180.png","icon-maskable.png","icon.png","index.html","manifest.webmanifest"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(V).then((c) => c.addAll([...FILES, "config.js"].map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith("gos-app-") && n !== V).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url), base = new URL("./", self.location).pathname; if (e.request.method !== "GET" || u.origin !== location.origin || !u.pathname.startsWith(base)) return;
  const f = u.pathname.slice(base.length) || "index.html";
  if (f === "config.js") return e.respondWith(caches.open(V).then(async (c) => { try { const r = await fetch(e.request, { cache: "no-store", signal: AbortSignal.timeout(3000) }); if (r.ok) { c.put(f, r.clone()); return r; } } catch {} return (await c.match(f)) || Response.error(); }));
  if (FILES.includes(f)) e.respondWith(caches.open(V).then(async (c) => (await c.match(f)) || fetch(e.request)));
});
