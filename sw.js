const CACHE = "pause-40267cd4d22a";
const FILES = ["./","manifest.webmanifest","icon.svg","icon-180.png","icon-192.png","icon-512.png","assets/instrument-serif-latin-ext-400-normal-C2je3j2s.woff2","assets/instrument-serif-latin-ext-400-italic-C9HzH3YL.woff2","assets/instrument-serif-latin-400-italic-DKMiL14s.woff2","assets/instrument-serif-latin-400-normal-DnYpCC2O.woff2","assets/figtree-latin-ext-wght-normal-DCwSJGxG.woff2","assets/figtree-latin-wght-normal-D_ZTVpCC.woff2","assets/instrument-serif-latin-ext-400-normal-CFCUzsTy.woff","assets/instrument-serif-latin-ext-400-italic-D7-lnxEk.woff","assets/instrument-serif-latin-400-italic-u__WvvIK.woff","assets/instrument-serif-latin-400-normal-BVbkICAY.woff","assets/index-DMLz8rr_.css","assets/index-DzbybEPD.js"];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("pause-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = req.mode === "navigate" ? await cache.match("./") : await cache.match(req);
      return hit || fetch(req);
    }),
  );
});
