/* Çevrimdışı destek: önce önbellekten göster, arka planda güncelle (stale-while-revalidate). */
var CACHE = "almanca-v2";   /* v2: ses kayıtlarının bir bölümü yenilendi; eski önbellek (eski kayıtlarla birlikte) silinir */
var SHELL = ["./", "index.html", "css/app.css", "manifest.webmanifest", "data/_init.js",
  "fonts/anybody-latin.woff2", "fonts/anybody-latin-ext.woff2", "fonts/atk-latin.woff2", "fonts/atk-latin-ext.woff2",
  "js/core.js", "js/herr.js", "js/quiz.js", "js/ui-grammar.js", "js/ui-phrases.js", "js/ui-vocab.js", "js/ui-app.js", "js/sync.js", "js/boot.js",
  "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: "reload" }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (cache) {
    return cache.match(req, { ignoreSearch: req.mode === "navigate" }).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) cache.put(req, res.clone());
        else if (res && res.status === 404) cache.delete(req);   /* sunucudan kaldırılan dosya (ör. geri çekilen ses kaydı) önbellekte kalmasın */
        return res;
      });
      if (hit) { net.catch(function () { /* çevrimdışı */ }); return hit; }
      return net.catch(function () { return req.mode === "navigate" ? cache.match("index.html") : Response.error(); });
    });
  }));
});
