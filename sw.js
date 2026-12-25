// Lets the game work offline once it has been opened.
// Change the version number when you upload a new index.html, so phones pick it up.
const CACHE = "learn-adventure-v3";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  // "reload" = always fetch fresh copies from the internet, never from an old browser cache
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const tagOf = r => (r && (r.headers.get("etag") || r.headers.get("last-modified"))) || "";

function tellGame() {
  self.clients.matchAll().then(list => list.forEach(c => c.postMessage({ type: "update-ready" })));
}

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

  // Everything else: show the saved copy instantly, and check with the server for a newer one in the background
  const isGamePage = e.request.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("index.html");
  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const saved = await cache.match(e.request, { ignoreSearch: true });
      const fresh = fetch(e.request, { cache: "no-cache" })
        .then(async res => {
          if (res && res.ok) {
            const changed = saved && isGamePage && tagOf(saved) && tagOf(res) && tagOf(saved) !== tagOf(res);
            await cache.put(e.request, res.clone());
            if (changed) tellGame();          // the game then shows "A new version is ready"
          }
          return res;
        })
        .catch(() => saved);
      if (saved) e.waitUntil(fresh);         // keep working in the background after the saved copy is shown
      return saved || fresh;
    })
  );
});
