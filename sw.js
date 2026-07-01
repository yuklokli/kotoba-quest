/* Kotoba Quest service worker — offline support.
   Strategy: network-first for the HTML page (so new words show when online),
   cache-first for icons/manifest. Bump CACHE to force a refresh. */
const CACHE = "kotoba-quest-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-180.png"
];

self.addEventListener("install", e=>{
  e.waitUntil(
    caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())
  );
});

self.addEventListener("activate", e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener("fetch", e=>{
  const req = e.request;
  if(req.method!=="GET") return;
  const isHTML = req.mode==="navigate" || (req.headers.get("accept")||"").includes("text/html");

  if(isHTML){
    // network-first, fall back to cached page when offline
    e.respondWith(
      fetch(req).then(res=>{
        const copy=res.clone();
        caches.open(CACHE).then(c=>c.put(req, copy));
        return res;
      }).catch(()=> caches.match(req).then(hit=> hit || caches.match("./index.html")))
    );
  } else {
    // cache-first for static assets
    e.respondWith(
      caches.match(req).then(hit=> hit || fetch(req).then(res=>{
        const copy=res.clone();
        caches.open(CACHE).then(c=>c.put(req, copy));
        return res;
      }))
    );
  }
});
