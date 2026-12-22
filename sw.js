// Lets the game work offline once it has been opened.
// Change the version number when you upload a new index.html, so phones pick it up.
const CACHE = "learn-adventure-v1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;

  // The on/off switch is NEVER served from the saved copy: always ask the internet
  if (url.pathname.endsWith("status.json")) {
    e.respondWith(
      fetch(e.request, { cache: "no-store" }).catch(() => new Response("", { status: 503 }))
    );
    return;
  }

  // Everything else: show the saved copy instantly and refresh it in the background
  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const saved = await cache.match(e.request, { ignoreSearch: true });
      const fresh = fetch(e.request)
        .then(res => { if (res && res.ok) cache.put(e.request, res.clone()); return res; })
        .catch(() => saved);
      return saved || fresh;
    })
  );
});
