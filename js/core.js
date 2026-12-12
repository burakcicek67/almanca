/* Çekirdek: yardımcılar, ilerleme kaydı, sesli okuma, konuşma tanıma, yönlendirme */
(function () {
  "use strict";
  var DE = window.DE;

  /* ---------- DOM yardımcıları ---------- */
  function add(n, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(n, x); }); return; }
    n.appendChild(typeof c === "object" ? c : document.createTextNode(String(c)));
  }
  function el(tag, props) {
    var n = document.createElement(tag), k, i;
    if (props) for (k in props) {
      var v = props[k];
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k === "html") n.innerHTML = v;
      else if (k === "style") n.style.cssText = v;
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (i = 2; i < arguments.length; i++) add(n, arguments[i]);
    return n;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  /* Mini biçimlendirme: **kalın**, [[Almanca]] -> tıklanınca okunan çip */
  function fmt(s) {
    return esc(s)
      .replace(/\[\[(.+?)\]\]/g, function (_, g) { return '<button type="button" class="de" data-say="' + g.replace(/\*\*/g, "") + '">' + g + "</button>"; })
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  }
  function fmtQ(s) {
    return esc(s).replace(/\[\[(.+?)\]\]/g, "$1").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/_{3,}/g, '<span class="blank"></span>');
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sample(a, n) { return shuffle(a).slice(0, n); }
  function dayStr(d) { d = d || new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  var ICONS = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    book: '<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    cards: '<rect x="3" y="6" width="13" height="15" rx="2.5"/><path d="M8 3h10.5A2.5 2.5 0 0 1 21 5.5V17"/>',
    exam: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 3h6v3H9z"/><path d="M9 13l2 2 4-4.5"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M19.4 14.5a1.7 1.7 0 0 0 .3 1.9 2 2 0 1 1-2.8 2.8 1.7 1.7 0 0 0-2.9 1.2 2 2 0 0 1-4 0 1.7 1.7 0 0 0-2.9-1.2 2 2 0 1 1-2.8-2.8 1.7 1.7 0 0 0-1.2-2.9 2 2 0 0 1 0-4 1.7 1.7 0 0 0 1.2-2.9 2 2 0 1 1 2.8-2.8 1.7 1.7 0 0 0 2.9-1.2 2 2 0 0 1 4 0 1.7 1.7 0 0 0 2.9 1.2 2 2 0 1 1 2.8 2.8 1.7 1.7 0 0 0 1.2 2.9 2 2 0 0 1 0 4 1.7 1.7 0 0 0-1.5 1z"/>',
    play: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>',
    slow: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9.5a3.5 3.5 0 0 1 0 5"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    flame: '<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3.500 2-4.500 0 2 1 3 2 3 0-4 0-6 2-9.500z"/>',
    star: '<path d="M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17.100 6.700 20l1.100-6-4.400-4.200 6-.8z"/>',
    ear: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4.500" height="7" rx="2"/><rect x="16.500" y="13" width="4.500" height="7" rx="2"/>',
    pen: '<path d="M4 20l1-4.500L16 4.500a2 2 0 0 1 3 0l.5.5a2 2 0 0 1 0 3L8.500 19z"/><path d="M14 6.500l3.500 3.500"/>',
    flag: '<path d="M6 21V4"/><path d="M6 5c4-2.500 7 2 12 0v8c-5 2-8-2.500-12 0"/>',
    again: '<path d="M4 12a8 8 0 0 1 14-5.300L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.300L4 15"/><path d="M4 20v-5h5"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="M5 12.500l4.500 4.500L19 7"/>'
  };
  function icon(name, cls) { return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + "</svg>"; }

  /* ---------- ilerleme kaydı ---------- */
  var KEY = "almanca.v1";
  function defaults() {
    return { v: 1, xp: 0, streak: { last: "", count: 0, best: 0 }, daily: { date: "", xp: 0 }, goal: 40,
      lessons: {}, exams: {}, vocab: {}, favs: {}, settings: { theme: "auto", rate: 0.95, voice: "", sfx: true, en: true } };
  }
  function load() {
    var d = defaults();
    try {
      var o = JSON.parse(localStorage.getItem(KEY));
      if (o && o.v === 1) { for (var k in o) d[k] = o[k]; var s = defaults().settings; for (k in s) if (!(k in d.settings)) d.settings[k] = s[k]; }
    } catch (e) { /* bozuk kayıt: sıfırdan başla */ }
    return d;
  }
  var S = load();
  function saveQuiet() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* depolama dolu/kapalı */ } }
  function save() { saveQuiet(); if (DE.onSave) DE.onSave(); }   /* onSave: js/sync.js buluta eşitler */
  function addXP(n, quiet) {
    if (!n) return;
    var t = dayStr();
    if (S.daily.date !== t) S.daily = { date: t, xp: 0 };
    var before = S.daily.xp;
    S.xp += n; S.daily.xp += n;
    if (S.streak.last !== t) {
      var y = new Date(); y.setDate(y.getDate() - 1);
      S.streak.count = S.streak.last === dayStr(y) ? S.streak.count + 1 : 1;
      S.streak.last = t;
      if (S.streak.count > S.streak.best) S.streak.best = S.streak.count;
    }
    save(); refreshStats();
    if (before < S.goal && S.daily.xp >= S.goal) { toast("Günlük hedef tamam. Herr Lang brezeli kaptı!"); celebrate(); }
    else if (!quiet) toast("+" + n + " XP");
  }
  function streakNow() {
    if (!S.streak.last) return 0;
    var y = new Date(); y.setDate(y.getDate() - 1);
    return (S.streak.last === dayStr() || S.streak.last === dayStr(y)) ? S.streak.count : 0;
  }
  function todayXP() { return S.daily.date === dayStr() ? S.daily.xp : 0; }
  function refreshStats() {
    var a = document.querySelectorAll("[data-stat]");
    for (var i = 0; i < a.length; i++) {
      var k = a[i].getAttribute("data-stat");
      a[i].textContent = k === "streak" ? streakNow() : k === "xp" ? S.xp : k === "today" ? todayXP() + " / " + S.goal : "";
    }
    var b = document.querySelectorAll("[data-goalbar]");
    for (i = 0; i < b.length; i++) b[i].style.width = Math.min(100, Math.round(todayXP() / S.goal * 100)) + "%";
  }
  function applyTheme() {
    var t = S.settings.theme;
    if (t === "auto") t = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "dark" ? "#1c2c5c" : "#F0EFE0");
  }

  /* ---------- geri bildirim: bildirim, konfeti, ses ---------- */
  function toast(msg) {
    var old = document.querySelector(".toast"); if (old) old.remove();
    var t = el("div", { class: "toast", text: msg }); document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2300);
  }
  /* Kutlama: paletin renklerinde sosisler ve toplar; emoji yok */
  function celebrate() {
    var tone = ["#83D7EA", "#4688BD", "#304B8E", "#F0EFE0"], i;
    for (i = 0; i < 34; i++) (function (i) {
      var c = el("div", { class: "confetti " + (i % 3 ? "long" : "dot") });
      c.style.cssText = "left:" + Math.random() * 100 + "vw;background:" + tone[i % 4] + ";--r:" + Math.round(Math.random() * 900 - 450) + "deg;--s:" + (.7 + Math.random() * .9).toFixed(2) +
        ";animation-duration:" + (1.5 + Math.random() * 1.5).toFixed(2) + "s;animation-delay:" + (Math.random() * .35).toFixed(2) + "s";
      document.body.appendChild(c); setTimeout(function () { c.remove(); }, 3600);
    })(i);
  }
  var actx = null;
  function sfx(ok) {
    if (!S.settings.sfx) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var notes = ok ? [660, 880] : [220, 180];
      notes.forEach(function (f, i) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = ok ? "sine" : "triangle"; o.frequency.value = f; o.connect(g); g.connect(actx.destination);
        var t = actx.currentTime + i * .11; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .16);
        o.start(t); o.stop(t + .18);
      });
    } catch (e) { /* ses yok */ }
  }

  /* Herr Lang'ın havlaması */
  function woof() {
    if (!S.settings.sfx) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      [0, .17].forEach(function (d) {
        var t = actx.currentTime + d, o = actx.createOscillator(), f = actx.createBiquadFilter(), g = actx.createGain();
        o.type = "sawtooth"; o.frequency.setValueAtTime(340, t); o.frequency.exponentialRampToValueAtTime(120, t + .1);
        f.type = "lowpass"; f.frequency.value = 900; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + .12);
        o.connect(f); f.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + .13);
      });
    } catch (e) { /* ses yok */ }
  }

  /* ---------- sesli okuma (TTS) ---------- */
  var TTS = {
    /* Varsayılan ses: kayıtlı erkek ses (audio/de/ altındaki dosyalar; Piper · Pavoque). Dosyası olmayan metinler ve
       ayarlardan cihaz sesi seçilirse tarayıcının kendi Almanca sesi (speechSynthesis) kullanılır. */
    synth: "speechSynthesis" in window, ok: true, voices: [], gen: 0, miss: {}, el: null, url: "", fin: null,
    recOn: function () { return !S.settings.voice; },
    /* Kayıtlı sesi çalar; çalabildiyse true, dosya yoksa/çalınamadıysa false döner. */
    rec: function (text, o) {
      var k = TTS.key(text), g = TTS.gen;
      if (TTS.miss[k] || !window.fetch || !window.Audio) return Promise.resolve(false);
      return fetch("audio/de/" + k.slice(0, 2) + "/" + k + ".mp3").then(function (r) {
        if (!r.ok) { if (r.status === 404) TTS.miss[k] = 1; throw new Error("ses yok"); }
        return r.blob();
      }).then(function (blob) {
        if (g !== TTS.gen) return true;
        return new Promise(function (res) {
          var a = TTS.el || (TTS.el = new Audio()), done = false;
          var fin = function (ok) { if (done) return; done = true; if (TTS.fin === stopFin) TTS.fin = null; res(ok); };
          var stopFin = function () { fin(true); };
          if (TTS.url) URL.revokeObjectURL(TTS.url);
          TTS.url = URL.createObjectURL(blob); a.src = TTS.url;
          a.playbackRate = Math.max(0.5, Math.min(1.5, ((o && o.rate) || S.settings.rate) / 0.95));
          a.onended = function () { fin(true); }; a.onerror = function () { fin(false); };
          TTS.fin = stopFin;
          var p = a.play(); if (p && p.catch) p.catch(function () { fin(false); });
        });
      }).catch(function () { return false; });
    },
    init: function () {
      if (!TTS.synth) return;
      var ld = function () { TTS.voices = speechSynthesis.getVoices().filter(function (v) { return /^de([-_]|$)/i.test(v.lang); }); };
      ld(); if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", ld);
    },
    rank: function (v) { var n = v.name.toLowerCase(), r = 0; if (/natural|neural|premium|enhanced/.test(n)) r += 4; if (/google/.test(n)) r += 3; if (/de[-_]de/i.test(v.lang)) r += 2; if (!v.localService) r += 1; return r; },
    pick: function (alt) {
      var vs = TTS.voices.slice().sort(function (a, b) { return TTS.rank(b) - TTS.rank(a); });
      if (!vs.length) return null;
      var main = null;
      if (S.settings.voice && S.settings.voice !== "@device") main = vs.filter(function (v) { return v.name === S.settings.voice; })[0];
      main = main || vs[0];
      if (!alt) return main;
      return vs.filter(function (v) { return v !== main; })[0] || main;
    },
    /* Metnin kayıtlı ses dosyası anahtarı (tools/audio-collect.js aynı işlevi kullanır) */
    key: function (t) {
      t = String(t).replace(/\s+/g, " ").trim();
      var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
      for (var i = 0, c; i < t.length; i++) { c = t.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
      h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
      h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
      return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
    },
    clean: function (t) { return String(t).replace(/\s*\/\s*/g, ", ").replace(/[„“”"]/g, "").replace(/…|\.\.\./g, ", ").replace(/\s·\s/g, ", ").replace(/[()]/g, ""); },
    utter: function (text, o) {
      o = o || {};
      if (!TTS.recOn()) return TTS.device(text, o);
      var g = TTS.gen;
      return TTS.rec(text, o).then(function (played) { if (!played && !o.recOnly && g === TTS.gen) return TTS.device(text, o); });
    },
    device: function (text, o) {
      return new Promise(function (res) {
        if (!TTS.synth) return res();
        var u = new SpeechSynthesisUtterance(TTS.clean(text));
        u.lang = "de-DE"; var v = TTS.pick(o.alt), main = TTS.pick(false);
        if (v) { u.voice = v; u.lang = v.lang; }
        u.rate = o.rate || S.settings.rate; u.pitch = o.alt && v === main ? 0.8 : 1;
        var done = false, fin = function () { if (!done) { done = true; res(); } };
        u.onend = fin; u.onerror = fin; setTimeout(fin, 4000 + text.length * 220);
        speechSynthesis.speak(u);
      });
    },
    halt: function () {
      TTS.gen++;
      if (TTS.synth) speechSynthesis.cancel();
      if (TTS.el) { try { TTS.el.pause(); } catch (e) { /* yok say */ } }
      if (TTS.fin) TTS.fin();
    },
    speak: function (text, o) { TTS.halt(); return TTS.utter(text, o); },
    /* Diyalog: satırları sırayla, iki farklı sesle okur. lines: [konuşan, de, tr]; onLine(i) vurgulama için */
    seq: function (lines, onLine, rate) {
      TTS.halt();
      var g = TTS.gen;
      var first = lines.length ? lines[0][0] : "";
      var i = 0;
      function step() {
        if (g !== TTS.gen || i >= lines.length) { if (onLine) onLine(-1); return Promise.resolve(); }
        if (onLine) onLine(i);
        var ln = lines[i++];
        return TTS.utter(ln[1], { alt: ln[0] !== first, rate: rate }).then(step);
      }
      return step();
    },
    stop: function () { TTS.halt(); }
  };
  /* İngilizce karşılık satırı (ayarlardan kapatılabilir); karşılık yoksa hiçbir şey eklenmez */
  function enEl(t, tag) {
    if (!t || S.settings.en === false) return null;
    return el(tag || "div", { class: "en-t" }, el("span", { class: "en-b", text: "EN" }), " " + t);
  }
  function sayBtn(text, cls, o) {
    var b = el("button", { type: "button", class: "say " + (cls || ""), "aria-label": "Dinle", title: "Dinle", html: icon(o && o.rate ? "slow" : "play") });
    b.addEventListener("click", function (e) {
      e.stopPropagation(); b.classList.add("playing");
      TTS.speak(typeof text === "function" ? text() : text, o).then(function () { b.classList.remove("playing"); });
    });
    return b;
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-say]") : null;
    if (!t) return;
    t.classList.add("playing");
    TTS.speak(t.getAttribute("data-say")).then(function () { t.classList.remove("playing"); });
  });

  /* ---------- konuşma tanıma ---------- */
  var SRC = window.SpeechRecognition || window.webkitSpeechRecognition, curRec = null;
  var Speech = {
    ok: !!SRC,
    listen: function () {
      return new Promise(function (res, rej) {
        if (!SRC) return rej("nosr");
        TTS.stop();
        var r = new SRC(), done = false; curRec = r;
        r.lang = "de-DE"; r.interimResults = false; r.maxAlternatives = 5;
        r.onresult = function (e) { done = true; var a = []; for (var i = 0; i < e.results[0].length; i++) a.push(e.results[0][i].transcript); res(a); };
        r.onerror = function (e) { if (!done) { done = true; rej(e.error || "error"); } };
        r.onend = function () { if (!done) { done = true; rej("no-speech"); } };
        try { r.start(); } catch (e) { rej("error"); }
      });
    },
    stop: function () { try { if (curRec) curRec.abort(); } catch (e) { /* yok say */ } curRec = null; }
  };

  /* ---------- metin karşılaştırma ---------- */
  function norm(s) {
    return String(s).toLowerCase().replace(/ß/g, "ss").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue")
      .replace(/[.,!?;:"„“”'’‚‘()…\-–—]/g, " ").replace(/\s+/g, " ").trim();
  }
  function lev(a, b) {
    var m = a.length, n = b.length, i, j, prev = [], cur;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur = [i];
      for (j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function sim(a, b) { a = norm(a); b = norm(b); if (!a && !b) return 1; var L = Math.max(a.length, b.length); return L ? 1 - lev(a, b) / L : 0; }
  function same(a, b) { return norm(a) === norm(b); }

  /* ---------- içerik yardımcıları ---------- */
  function lessonsOf(unit) { return unit.lessons.map(function (id) { return DE.lessons[id]; }).filter(Boolean); }
  function unitOf(lid) { for (var i = 0; i < DE.units.length; i++) if (DE.units[i].lessons.indexOf(lid) >= 0) return DE.units[i]; return null; }
  function levelOf(id) { for (var i = 0; i < DE.levels.length; i++) if (DE.levels[i].id === id) return DE.levels[i]; return DE.levels[0]; }
  function allLessonIds() { var a = []; DE.units.forEach(function (u) { a = a.concat(u.lessons); }); return a; }
  var STEPS = [["learn", "Öğren", "book"], ["listen", "Dinle", "ear"], ["speak", "Konuş", "mic"], ["write", "Yaz", "pen"], ["quiz", "Test", "flag"]];
  function lp(id) { return S.lessons[id] || {}; }
  function lessonDone(id) { return (lp(id).quiz || 0) >= 70; }
  function stepsDone(id) { var p = lp(id), n = 0; STEPS.forEach(function (s) { if (s[0] === "quiz" ? (p.quiz || 0) >= 70 : p[s[0]]) n++; }); return n; }
  function setStep(id, step, val) { var p = S.lessons[id] = S.lessons[id] || {}; if (step === "quiz") p.quiz = Math.max(p.quiz || 0, val); else p[step] = 1; p.t = Date.now(); save(); }
  function nextLesson() {
    var ids = allLessonIds(), i;
    for (i = 0; i < ids.length; i++) if (DE.lessons[ids[i]] && stepsDone(ids[i]) > 0 && !lessonDone(ids[i])) return ids[i];
    for (i = 0; i < ids.length; i++) if (DE.lessons[ids[i]] && !lessonDone(ids[i])) return ids[i];
    return null;
  }
  function levelProgress(lv) {
    var tot = 0, done = 0;
    DE.units.forEach(function (u) { if (u.level === lv) u.lessons.forEach(function (id) { tot++; if (lessonDone(id)) done++; }); });
    return { tot: tot, done: done, pct: tot ? Math.round(done / tot * 100) : 0 };
  }
  /* Bir dersteki tüm [Almanca, Türkçe] çiftleri (otomatik dinleme soruları için) */
  function lessonPairs(l) {
    var out = [], seen = {};
    function push(de, tr) { if (de && tr && !seen[de]) { seen[de] = 1; out.push([de, tr]); } }
    (l.sections || []).forEach(function (s) {
      if (s.k === "ex") (s.items || []).forEach(function (x) { push(x[0], x[1]); });
      if (s.k === "dialog") (s.lines || []).forEach(function (x) { push(x[1], x[2]); });
    });
    if (l.listening) (l.listening.dictation || []).forEach(function (x) { push(x[0], x[1]); });
    if (l.speaking) (l.speaking.repeat || []).forEach(function (x) { push(x[0], x[1]); });
    return out;
  }

  /* ---------- yönlendirme ---------- */
  var routes = [], leaveFns = [];
  function route(re, fn, nav) { routes.push({ re: re, fn: fn, nav: nav }); }
  function onLeave(fn) { leaveFns.push(fn); }
  function go(h) { if (location.hash === "#" + h) render(); else location.hash = h; }
  var NAV = ["home", "gramer", "kaliplar", "kelimeler", "sinavlar", "ayarlar"], prev = null;
  var calm = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  function path() { return decodeURIComponent(location.hash.replace(/^#/, "")) || "/"; }
  function find(h) { for (var i = 0; i < routes.length; i++) { var m = h.match(routes[i].re); if (m) return { r: routes[i], m: m }; } return null; }
  /* Sayfalar vagon gibi geçer: ileri giderken soldan çıkar, geri dönerken sağdan. Herr Lang iki sayfada da varsa yürüyerek taşınır. */
  function render() {
    var h = path(), hit = find(h), cur;
    if (!hit) { location.hash = "/"; return; }
    cur = { n: NAV.indexOf(hit.r.nav), d: h.split("/").length + (h === "/" ? -1 : 0), h: h };
    var back = prev && (cur.n < prev.n || (cur.n === prev.n && cur.d < prev.d));
    var move = prev && prev.h !== h && document.startViewTransition && !calm.matches && document.visibilityState === "visible";
    prev = cur;
    if (!move) { draw(h, hit); return; }
    document.documentElement.setAttribute("data-go", back ? "back" : "fwd");
    var done = false, once = function () { if (done) return; done = true; if (path() === h) draw(h, hit); };
    var vt = document.startViewTransition(once);
    if (vt.ready) vt.ready.catch(function () { /* hızlı geçişte iptal edilebilir */ });
    setTimeout(function () { if (!done) { try { vt.skipTransition(); } catch (e) { /* yok say */ } once(); } }, 300);   /* tarayıcı takılırsa sayfa animasyonsuz açılsın */
  }
  function draw(h, hit) {
    TTS.stop(); Speech.stop();
    leaveFns.forEach(function (f) { try { f(); } catch (e) { /* yok say */ } }); leaveFns = [];
    var root = document.getElementById("view"), links = document.querySelectorAll("[data-nav]"), j;
    root.innerHTML = ""; root.setAttribute("data-at", hit.r.nav);
    for (j = 0; j < links.length; j++) {
      var on = links[j].getAttribute("data-nav") === hit.r.nav;
      links[j].classList.toggle("on", on); if (on) links[j].setAttribute("aria-current", "page"); else links[j].removeAttribute("aria-current");
    }
    try { hit.r.fn(root, hit.m[1], hit.m[2]); }
    catch (e) { console.error(e); root.appendChild(el("div", { class: "empty" }, "Bir şeyler ters gitti: " + e.message)); }
    window.scrollTo(0, 0); refreshStats(); pill();
  }
  /* Menüdeki işaret, seçilen başlığa doğru esneyerek gider */
  function pill() {
    [].forEach.call(document.querySelectorAll(".nav-pill"), function (p) {
      var a = p.parentNode.querySelector("a.on");
      if (!a || !a.offsetWidth) { p.style.opacity = 0; return; }
      var x = a.offsetLeft, w = a.offsetWidth, ox = parseFloat(p.style.left);
      p.style.opacity = 1;
      if (isNaN(ox) || ox === x || calm.matches) { p.style.left = x + "px"; p.style.width = w + "px"; return; }
      var ow = parseFloat(p.style.width) || w, l = Math.min(x, ox), r = Math.max(x + w, ox + ow);
      p.style.left = l + "px"; p.style.width = r - l + "px"; clearTimeout(p._t);
      p._t = setTimeout(function () { p.style.left = x + "px"; p.style.width = w + "px"; }, 190);
    });
  }
  window.addEventListener("resize", pill);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(pill);

  /* Başlık harfleri kelimenin uzunluğuna göre genişler: kısa başlık upuzun, uzun başlık dar */
  function title(text, tag) {
    var n = text.length, w = n <= 8 ? 150 : n <= 13 ? 132 : n <= 20 ? 114 : n <= 32 ? 98 : 80;
    return el(tag || "h1", { class: "big-t" + (n > 32 ? " long" : ""), style: "--w:" + w + "%", text: text });
  }
  /* Sayfa başlığı. dog: { p, goal, label } verilirse Herr Lang başlığın zemininde durur; gövdesi o bölümün ilerlemesidir. */
  function head(text, sub, backHref, backText, dog) {
    var d = dog && DE.dog ? DE.dog(dog) : null;
    if (d) { d.classList.add("main"); d.addEventListener("click", function () { d.bark(); d.stretch(); woof(); }); }
    return el("div", { class: "band" + (d ? " has-dog" : "") }, el("div", { class: "band-in" },
      backHref ? el("a", { class: "back", href: "#" + backHref, html: icon("back") + esc(backText || "Geri") }) : null,
      title(text), sub ? el("p", { text: sub }) : null, d));
  }
  /* Seviye rozeti: renk A0'dan C1'e doğru derinleşir */
  function lvl(lv, cls) { return el("span", { class: "lvl " + (cls || ""), style: "background:" + lv.color + ";color:" + (lv.fg || "#F0EFE0"), text: lv.id }); }
  function lvName(lv) { return lv.name.split("· ")[1] || lv.name; }

  DE.S = S; DE.save = save; DE.saveQuiet = saveQuiet;
  DE.u = { el: el, esc: esc, fmt: fmt, fmtQ: fmtQ, shuffle: shuffle, sample: sample, dayStr: dayStr, icon: icon, norm: norm, sim: sim, same: same,
    toast: toast, celebrate: celebrate, sfx: sfx, sayBtn: sayBtn, head: head, title: title, lvl: lvl, lvName: lvName, woof: woof, en: enEl };
  DE.TTS = TTS; DE.Speech = Speech;
  DE.prog = { addXP: addXP, streakNow: streakNow, todayXP: todayXP, refreshStats: refreshStats, applyTheme: applyTheme, STEPS: STEPS, lp: lp,
    lessonDone: lessonDone, stepsDone: stepsDone, setStep: setStep, nextLesson: nextLesson, levelProgress: levelProgress,
    lessonsOf: lessonsOf, unitOf: unitOf, levelOf: levelOf, allLessonIds: allLessonIds, lessonPairs: lessonPairs };
  DE.router = { route: route, go: go, render: render, onLeave: onLeave, pill: pill };
  DE.replaceState = function (o) { for (var k in S) delete S[k]; var d = defaults(); for (k in d) S[k] = d[k]; for (k in o) S[k] = o[k]; saveQuiet(); if (DE.onReplace) DE.onReplace(); };
  DE.resetState = function () { DE.replaceState({}); };
})();
