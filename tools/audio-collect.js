/* Geliştirme aracı (yayındaki uygulama bunu yüklemez).
   Uygulamanın sesli okuyabileceği tüm Almanca metinleri toplar, her biri için ses dosyası anahtarını ve
   seslendirme motoruna verilecek "okunuş" metnini üretir. Kullanım: tools/make-audio.ps1 içindeki açıklamaya bak. */
(function () {
  "use strict";
  var DE = window.DE;

  /* ---- 1) Metinleri topla ---- */
  function collect() {
    var map = {};
    function add(raw, spoken) {
      if (raw == null) return;
      raw = String(raw).replace(/\s+/g, " ").trim();
      if (!raw || !/[A-Za-zÄÖÜäöüß0-9]/.test(raw)) return;
      if (!map[raw]) map[raw] = { k: DE.TTS.key(raw), raw: raw, pre: spoken || null };
      else if (spoken && !map[raw].pre) map[raw].pre = spoken;
    }
    function chips(o) {
      if (typeof o === "string") { o.replace(/\[\[(.+?)\]\]/g, function (_, g) { add(g.replace(/\*\*/g, "")); return ""; }); }
      else if (o && typeof o === "object") { for (var k in o) chips(o[k]); }
    }
    Object.keys(DE.lessons).forEach(function (id) {
      var l = DE.lessons[id];
      chips(l);
      (l.sections || []).forEach(function (s) {
        if (s.k === "ex") (s.items || []).forEach(function (x) { add(x[0]); });
        if (s.k === "dialog") (s.lines || []).forEach(function (x) { add(x[1]); });
      });
      var li = l.listening || {}, sp = l.speaking || {}, wr = l.writing || {};
      (li.dictation || []).forEach(function (x) { add(x[0]); });
      if (li.dialog) (li.dialog.lines || []).forEach(function (x) { add(x[1]); });
      (sp.repeat || []).forEach(function (x) { add(x[0]); });
      if (sp.task) add(sp.task.sample);
      (wr.translate || []).forEach(function (x) { add(x[1]); });
      if (wr.task) add(wr.task.sample);
      (l.questions || []).forEach(function (q) { if (q.t === "order") add(q.a); });
    });
    DE.phrases.forEach(function (p) {
      chips(p);
      (p.items || []).forEach(function (it) { add(it.de); });
      (p.dialogs || []).forEach(function (d) { (d.lines || []).forEach(function (x) { add(x[1]); }); });
    });
    DE.abbr.forEach(function (a) {
      chips(a);
      (a.items || []).forEach(function (it) {
        var full = String(it.full || "").replace(/\*\*/g, "");
        add(full);
        if (it.ex) add(String(it.ex).replace(/\*\*/g, ""));
      });
    });
    DE.vocab.forEach(function (v) {
      chips(v);
      (v.words || []).forEach(function (w) { add((w[1] ? w[1] + " " : "") + w[2]); add(w[5]); });
    });
    ["Guten Tag! Wie geht es Ihnen?", "Hallo! So klingt meine Stimme.", "Hallo! Schön, dass du Deutsch lernst."].forEach(function (t) { add(t); });
    return Object.keys(map).map(function (r) { return map[r]; });
  }

  /* ---- 2) Okunuş: motorun yanlış okuduğu yazımları düzelt (kurallar tools/audio-lex.js içinde) ---- */
  function spoken(e) {
    var SAY = window.AUDIO_SAY || {}, LEX = window.AUDIO_LEX || [];
    var t = SAY.hasOwnProperty(e.raw) ? SAY[e.raw] : e.raw;
    t = t.replace(/(\d)\s*–\s*(\d)/g, "$1 bis $2").replace(/\s*\/\s*/g, ", ").replace(/[„“”"‚‘’«»]/g, "").replace(/…|\.\.\./g, ", ").replace(/\s·\s/g, ", ")
      .replace(/\s*\(\s*/g, ", ").replace(/[)\[\]]/g, "").replace(/\s[–—]\s/g, ", ").replace(/[–—]/g, "-");
    LEX.forEach(function (r) { t = t.replace(r[0], r[1]); });
    t = t.replace(/\s+/g, " ").replace(/\s+([,.!?;:])/g, "$1").replace(/,\s*([,.!?;:])/g, "$1").replace(/([.!?:;])\s*,/g, "$1").replace(/^[,\s]+/, "").replace(/[,\s]+$/, "").trim();
    return t;
  }

  /* Listeyi tools\tts-bin\work\list.tsv olarak kaydeder: anahtar <TAB> okunuş */
  function save() {
    var all = collect(), lines = all.map(function (e) { return e.k + "\t" + spoken(e); });
    return post("list.tsv", lines.join("\n") + "\n").then(function (st) { return { status: st, count: all.length }; });
  }
  function post(name, text) { return fetch("/__save/" + name, { method: "POST", body: text }).then(function (r) { return r.status; }); }

  window.AudioCollect = { collect: collect, spoken: spoken, post: post, save: save };
})();
