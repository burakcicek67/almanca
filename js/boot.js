/* Başlatıcı: içerik dosyalarını sırayla yükler, sonra uygulamayı açar. Eksik/bozuk bir dosya diğerlerini etkilemez. */
(function () {
  "use strict";
  var DE = window.DE;
  var PHRASES = ["begruessung", "hoeflichkeit", "verstehen", "kennenlernen", "reaktionen", "einkaufen", "restaurant", "unterwegs", "nachbarn", "freizeit", "umgangssprache", "redewendungen", "notfall",
    "wohnung", "behoerden", "bank-vertraege", "arzt", "bewerbung", "buero", "meetings", "email", "telefon",
    "abk-allgemein", "abk-arbeit", "abk-wohnung", "abk-chat", "abk-alltag"];
  var VOCAB = ["essen", "obst-gemuese", "wohnung", "kueche", "familie", "koerper", "kleidung", "tiere", "stadt", "verkehr", "natur-wetter", "farben",
    "berufe", "buero", "technik", "zeit", "gefuehle", "verben-alltag", "verben-bewegung", "adjektive", "gesundheit", "einkaufen-geld", "behoerden", "freizeit"];
  var files = [];
  DE.units.forEach(function (un) { un.lessons.forEach(function (id) { files.push("data/grammar/" + id + ".js"); }); });
  PHRASES.forEach(function (id) { files.push("data/phrases/" + id + ".js"); });
  VOCAB.forEach(function (id) { files.push("data/vocab/" + id + ".js"); });
  DE.failed = [];

  DE.prog.applyTheme();
  if (window.matchMedia) { var mq = matchMedia("(prefers-color-scheme: dark)"), f = function () { DE.prog.applyTheme(); }; if (mq.addEventListener) mq.addEventListener("change", f); }
  DE.TTS.init();
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); DE.installEvt = e; });

  var left = files.length, bar = document.getElementById("splash-bar");
  function one() {
    left--;
    if (bar) bar.style.width = Math.round((files.length - left) / files.length * 100) + "%";
    if (left === 0) start();
  }
  function start() {
    var sp = document.getElementById("splash"); if (sp) sp.remove();
    window.addEventListener("hashchange", DE.router.render);
    DE.router.render();
  }
  window.addEventListener("error", function (e) { if (e && e.filename && /\/data\//.test(e.filename)) DE.failed.push(e.filename.split("/data/")[1] + ": " + e.message); });
  files.forEach(function (src) {
    var s = document.createElement("script");
    s.src = src; s.async = false;
    s.onload = one; s.onerror = function () { DE.failed.push(src + ": yüklenemedi"); one(); };
    document.head.appendChild(s);
  });

  /* Çevrimdışı destek yalnızca yayınlanmış sitede açılır; yerel önizlemede her zaman güncel dosyalar gelsin. */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
      navigator.serviceWorker.getRegistrations().then(function (rs) { rs.forEach(function (r) { r.unregister(); }); }).catch(function () { /* yok say */ });
      if (window.caches) caches.keys().then(function (ks) { ks.forEach(function (k) { caches.delete(k); }); }).catch(function () { /* yok say */ });
    } else {
      window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () { /* çevrimdışı destek yok */ }); });
      /* İlk ziyarette tüm dersleri önbelleğe al: uygulama ikinci açılışı beklemeden çevrimdışı çalışsın. */
      if (window.caches) navigator.serviceWorker.ready.then(function () { return caches.open("almanca-v2"); }).then(function (cache) {
        files.concat(["icons/icon-180.png", "icons/icon-maskable-512.png"]).forEach(function (src) {
          cache.match(src).then(function (hit) { if (!hit) cache.add(src).catch(function () { /* sonra tekrar denenir */ }); });
        });
      }).catch(function () { /* yok say */ });
    }
  }
})();
