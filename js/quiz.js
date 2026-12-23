/* Soru motoru: tüm alıştırma ve sınavlar buradan geçer.
   Soru tipleri: mc, tf, fill, order, match (içerik) · listen, tr, speak, free, dlg (otomatik/ders adımları) */
(function () {
  "use strict";
  var DE = window.DE, u = DE.u, el = u.el, TTS = DE.TTS, Speech = DE.Speech;

  function textInput(big) {
    return el(big ? "textarea" : "input", { class: "inp", type: big ? null : "text", autocomplete: "off", autocapitalize: "off", autocorrect: "off", spellcheck: "false", lang: "de" });
  }
  function umlautKeys(inp) {
    var k = el("div", { class: "keys" });
    ["ä", "ö", "ü", "ß"].forEach(function (ch) {
      k.appendChild(el("button", { type: "button", text: ch, tabindex: "-1",
        onpointerdown: function (e) { e.preventDefault(); },
        onclick: function () {
          var s = inp.selectionStart == null ? inp.value.length : inp.selectionStart, e = inp.selectionEnd == null ? s : inp.selectionEnd;
          inp.value = inp.value.slice(0, s) + ch + inp.value.slice(e); inp.focus();
          try { inp.setSelectionRange(s + 1, s + 1); } catch (x) { /* yok say */ }
          inp.dispatchEvent(new Event("input"));
        } }));
    });
    return k;
  }
  function audioBox(text, auto) {
    var main = u.sayBtn(text, "big"), slow = u.sayBtn(text, "", { rate: 0.6 });
    slow.title = "Yavaş dinle";
    if (auto) setTimeout(function () { if (document.body.contains(main)) main.click(); }, 350);
    return el("div", { class: "audio-box" }, el("div", { class: "row" }, main, slow), el("div", { class: "small muted", text: "Büyük düğme normal, küçük düğme yavaş okur" }));
  }

  /* Diyalog oynatıcı (derslerde ve dinleme sorularında) */
  function dialogEl(lines, o) {
    o = o || {};
    var first = lines[0][0], rows = [], body = el("div", { class: "stack gap-s" });
    lines.forEach(function (ln) {
      var alt = ln[0] !== first;
      var row = el("div", { class: "dl" + (alt ? " b" : "") },
        el("div", { class: "who", text: ln[0].charAt(0), title: ln[0] }),
        el("div", { class: "bub", onclick: function () { TTS.speak(ln[1], { alt: alt }); } },
          ln[0].length > 2 ? el("div", { class: "small muted", text: ln[0] }) : null,
          el("div", { class: "de-t", text: ln[1] }), el("div", { class: "tr-t", text: ln[2] })));
      rows.push(row); body.appendChild(row);
    });
    function play(rate) { TTS.seq(lines, function (i) { rows.forEach(function (r, j) { r.classList.toggle("playing", j === i); }); }, rate); }
    var ctl = el("div", { class: "row wrap" },
      el("button", { type: "button", class: "btn small gold", html: u.icon("play") + "Diyaloğu dinle", onclick: function () { play(); } }),
      el("button", { type: "button", class: "btn small ghost", text: "Yavaş dinle", onclick: function () { play(0.65); } }));
    if (o.hidden) {
      body.classList.add("hide");
      ctl.appendChild(el("button", { type: "button", class: "btn small ghost", text: "Metni göster", onclick: function () { this.textContent = body.classList.toggle("hide") ? "Metni göster" : "Metni gizle"; } }));
    }
    return el("div", { class: "dialog" }, o.title ? el("b", { text: o.title }) : null, ctl, body);
  }

  /* ---------- soru çizicileri ---------- */
  var make = {};

  make.mc = function (q, ctx) {
    var sel = -1, locked = false, btns = [];
    var idx = q.o.map(function (_, i) { return i; }); if (!q.keep) idx = u.shuffle(idx);
    var box = el("div", { class: "q" });
    if (q.pre) box.appendChild(q.pre());
    if (q.hint) box.appendChild(el("div", { class: "q-hint", text: q.hint }));
    if (q.big) box.appendChild(el("div", { class: "q-big", text: q.big }));
    if (q.audio) box.appendChild(audioBox(q.audio, true));
    if (q.q) box.appendChild(el("div", { class: "q-text", html: u.fmtQ(q.q) }));
    var opts = el("div", { class: "opts" + (q.oBig ? " emo" : "") + (q.two ? " two" : "") });
    idx.forEach(function (i) {
      var b = el("button", { type: "button", class: "opt", text: q.o[i], onclick: function () {
        if (locked) return; sel = i;
        btns.forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); ctx.changed();
      } });
      b._i = i; btns.push(b); opts.appendChild(b);
    });
    box.appendChild(opts);
    return { el: box, ready: function () { return sel >= 0; }, check: function () { return sel === q.a; },
      given: function () { return sel >= 0 ? q.o[sel] : ""; }, correct: function () { return q.o[q.a]; },
      reveal: function () { locked = true; btns.forEach(function (b) { b.disabled = true; if (b._i === q.a) b.classList.add("ok"); else if (b._i === sel) b.classList.add("bad"); }); } };
  };

  make.tf = function (q, ctx) {
    return make.mc({ q: q.q, hint: "Doğru mu, yanlış mı?", o: ["Doğru", "Yanlış"], a: q.a ? 0 : 1, keep: true, two: true }, ctx);
  };
  make.dlg = function (q, ctx) {
    return make.mc({ pre: function () { return dialogEl(q.lines, { hidden: true }); }, hint: "Diyaloğu dinle ve soruyu cevapla", q: q.q, o: q.o, a: q.a }, ctx);
  };

  function typed(q, ctx, o) {
    var inp = textInput(false), box = el("div", { class: "q" });
    if (o.hint) box.appendChild(el("div", { class: "q-hint", text: o.hint }));
    if (q.big) box.appendChild(el("div", { class: "q-big", text: q.big }));
    if (o.audio) box.appendChild(audioBox(o.audio, true));
    var parts = o.text ? String(o.text).split(/_{3,}/) : [];
    if (parts.length > 1) {
      inp.className = "inp inline";
      box.appendChild(el("div", { class: "q-text" }, el("span", { html: u.fmtQ(parts[0]) }), inp, el("span", { html: u.fmtQ(parts.slice(1).join(" ")) })));
    } else {
      if (o.text) box.appendChild(el("div", { class: "q-text", html: u.fmtQ(o.text) }));
      box.appendChild(inp);
    }
    box.appendChild(umlautKeys(inp));
    inp.addEventListener("input", function () { ctx.changed(); });
    return { el: box, focus: function () { inp.focus(); }, ready: function () { return inp.value.trim() !== ""; },
      check: function () { return o.test(inp.value); }, given: function () { return inp.value.trim(); }, correct: function () { return o.correct; },
      canOverride: !!o.override,
      reveal: function (ok) { inp.disabled = true; inp.classList.add(ok ? "ok" : "bad"); } };
  }
  make.fill = function (q, ctx) {
    return typed(q, ctx, { hint: q.hint || "Boşluğu doldur", text: q.q, correct: q.a[0],
      test: function (v) { return q.a.some(function (a) { return u.same(a, v); }); } });
  };
  make.listen = function (q, ctx) {
    return typed(q, ctx, { hint: "Dinle ve duyduğunu yaz", audio: q.de, correct: q.de, test: function (v) { return u.sim(q.de, v) >= 0.9; } });
  };
  make.tr = function (q, ctx) {
    return typed(q, ctx, { hint: "Almancaya çevir", text: q.q, correct: q.a[0], override: true,
      test: function (v) { return q.a.some(function (a) { return u.sim(a, v) >= 0.93; }); } });
  };

  make.order = function (q, ctx) {
    var m = q.a.trim().match(/^([\s\S]*?)([.!?]*)$/), words = m[1].split(/\s+/), endp = m[2], picked = [], locked = false;
    var idx = words.map(function (_, i) { return i; }), tries = 0, sh;
    do { sh = u.shuffle(idx); tries++; } while (words.length > 2 && tries < 8 && sh.every(function (v, i) { return v === i; }));
    var ans = el("div", { class: "tiles answer" }), bank = el("div", { class: "tiles" }), bankBtns = {};
    function paint() {
      ans.innerHTML = "";
      picked.forEach(function (i, pos) {
        ans.appendChild(el("button", { type: "button", class: "tile-w", text: words[i], onclick: function () { if (locked) return; picked.splice(pos, 1); paint(); } }));
      });
      if (!picked.length) ans.appendChild(el("span", { class: "muted small", text: "Kelimelere dokunarak cümleyi kur" }));
      else if (endp) ans.appendChild(el("b", { text: endp }));
      for (var k in bankBtns) bankBtns[k].classList.toggle("used", picked.indexOf(+k) >= 0);
      ctx.changed();
    }
    sh.forEach(function (i) {
      bankBtns[i] = el("button", { type: "button", class: "tile-w", text: words[i], onclick: function () { if (locked || picked.indexOf(i) >= 0) return; picked.push(i); paint(); } });
      bank.appendChild(bankBtns[i]);
    });
    var box = el("div", { class: "q" }, el("div", { class: "q-hint", text: "Cümleyi doğru sıraya diz" }),
      q.tr ? el("div", { class: "q-text", text: "„" + q.tr + "“" }) : null, ans, bank);
    function built() { return picked.map(function (i) { return words[i]; }).join(" "); }
    setTimeout(paint, 0);
    return { el: box, ready: function () { return picked.length === words.length; },
      check: function () { var s = built(); return u.same(s, q.a) || (q.alt || []).some(function (a) { return u.same(s, a); }); },
      given: built, correct: function () { return q.a; },
      reveal: function (ok) { locked = true; ans.classList.add(ok ? "ok" : "bad"); } };
  };

  make.match = function (q, ctx) {
    var n = q.p.length, rIdx = u.shuffle(q.p.map(function (_, i) { return i; })), pair = {}, selL = -1, locked = false, Lb = [], Rb = {};
    var grid = el("div", { class: "match" });
    function paint() {
      var i, c;
      for (i = 0; i < n; i++) { Lb[i].className = "opt" + (selL === i ? " sel" : ""); Rb[i].className = "opt"; }
      for (i = 0; i < n; i++) if (pair[i] != null) { c = " c" + (i % 6); Lb[i].className += c; Rb[pair[i]].className += c; }
      ctx.changed();
    }
    function mk(i, left) {
      return el("button", { type: "button", class: "opt", text: q.p[i][left ? 0 : 1], onclick: function () {
        if (locked) return; var k;
        if (left) { delete pair[i]; selL = i; }
        else {
          for (k in pair) if (pair[k] === i) delete pair[k];
          if (selL >= 0) { pair[selL] = i; selL = -1; }
        }
        paint();
      } });
    }
    for (var i = 0; i < n; i++) { Lb[i] = mk(i, true); Rb[i] = mk(i, false); }
    for (i = 0; i < n; i++) { grid.appendChild(Lb[i]); grid.appendChild(Rb[rIdx[i]]); }
    var box = el("div", { class: "q" }, el("div", { class: "q-hint", text: "Eşleştir: önce soldan, sonra sağdan seç" }), q.q ? el("div", { class: "q-text", html: u.fmtQ(q.q) }) : null, grid);
    function count() { var c = 0; for (var k in pair) c++; return c; }
    return { el: box, ready: function () { return count() === n; },
      check: function () { for (var i = 0; i < n; i++) if (pair[i] !== i) return false; return true; },
      given: function () { var a = []; for (var i = 0; i < n; i++) if (pair[i] != null) a.push(q.p[i][0] + " → " + q.p[pair[i]][1]); return a.join(" · "); },
      correct: function () { return q.p.map(function (p) { return p[0] + " → " + p[1]; }).join(" · "); },
      reveal: function () { locked = true; for (var i = 0; i < n; i++) { var ok = pair[i] === i; Lb[i].className = "opt " + (ok ? "ok" : "bad"); Lb[i].disabled = true; Rb[i].disabled = true; if (pair[i] != null) Rb[pair[i]].className = "opt " + (ok ? "ok" : "bad"); } } };
  };

  function micErr(e) {
    return e === "nosr" ? "Bu tarayıcı konuşma tanımayı desteklemiyor (Chrome veya Edge önerilir)."
      : (e === "not-allowed" || e === "service-not-allowed") ? "Mikrofon izni gerekli. Adres çubuğundaki kilit simgesinden izin ver."
      : e === "no-speech" ? "Ses algılanmadı. Tekrar dene." : e === "network" ? "Konuşma tanıma için internet gerekli." : "Mikrofon başlatılamadı. Tekrar dene.";
  }
  function micBtn(onHeard, status) {
    var b = el("button", { type: "button", class: "mic", "aria-label": "Konuş", html: u.icon("mic") });
    b.addEventListener("click", function () {
      if (b.classList.contains("live")) { Speech.stop(); return; }
      b.classList.add("live"); status.textContent = "Dinliyorum… şimdi konuş";
      Speech.listen().then(function (alts) { b.classList.remove("live"); onHeard(alts); },
        function (e) { b.classList.remove("live"); status.textContent = micErr(e); });
    });
    return b;
  }

  make.speak = function (q, ctx) {
    var best = 0, tried = false, self = false;
    var status = el("div", { class: "small muted center", text: Speech.ok ? "Önce dinle, sonra mikrofona dokunup tekrar et" : micErr("nosr") });
    var heard = el("div", { class: "heard hide" });
    var mic = micBtn(function (alts) {
      var top = alts[0], s = 0;
      alts.forEach(function (a) { var v = u.sim(q.de, a); if (v > s) { s = v; top = a; } });
      tried = true; if (s > best) best = s;
      var hw = u.norm(top).split(" ");
      heard.classList.remove("hide"); heard.innerHTML = "";
      heard.appendChild(el("div", { class: "small muted", text: "Duyduğum: „" + top + "“" }));
      var line = el("div");
      q.de.split(/\s+/).forEach(function (w) { line.appendChild(el("span", { class: hw.indexOf(u.norm(w)) >= 0 ? "w-ok" : "w-no", text: w + " " })); });
      heard.appendChild(line);
      status.textContent = s >= 0.85 ? "Harika telaffuz! (%" + Math.round(s * 100) + ")" : s >= 0.6 ? "İyi, anlaşılıyor (%" + Math.round(s * 100) + "). İstersen tekrar dene." : "Tam anlaşılmadı (%" + Math.round(s * 100) + "). Dinleyip tekrar dene.";
      ctx.changed();
    }, status);
    var skip = el("button", { type: "button", class: "btn small ghost", text: "Mikrofonsuz, sesli tekrar ettim", onclick: function () { self = true; this.disabled = true; ctx.changed(); } });
    var box = el("div", { class: "q" }, el("div", { class: "q-hint", text: "Dinle ve yüksek sesle tekrar et" }),
      el("div", { class: "ex" }, u.sayBtn(q.de), el("div", { class: "grow" }, el("div", { class: "q-text", text: q.de }), el("div", { class: "tr-t", text: q.tr }))),
      el("div", { class: "audio-box" }, Speech.ok ? mic : null, status, heard, skip));
    setTimeout(function () { if (document.body.contains(box)) TTS.speak(q.de); }, 350);
    return { el: box, ready: function () { return tried || self; }, check: function () { return self || best >= 0.6; },
      given: function () { return ""; }, correct: function () { return q.de; }, reveal: function () { mic.disabled = true; } };
  };

  make.free = function (q, ctx) {
    var box = el("div", { class: "q" }), inp = null, said = false, spoken = "";
    box.appendChild(el("div", { class: "q-hint", text: q.mode === "speak" ? "Serbest konuşma" : "Serbest yazma" }));
    box.appendChild(el("div", { class: "q-text", text: q.prompt }));
    if (q.mode === "speak") {
      var status = el("div", { class: "small muted center", text: "Mikrofona dokun ve Almanca anlat. Takılırsan örnek cevaba bakabilirsin." });
      var heard = el("div", { class: "heard hide" });
      var mic = micBtn(function (alts) { spoken += (spoken ? " " : "") + alts[0]; heard.classList.remove("hide"); heard.textContent = "„" + spoken + "“"; status.textContent = "Devam etmek için tekrar dokunabilirsin."; said = true; ctx.changed(); }, status);
      box.appendChild(el("div", { class: "audio-box" }, Speech.ok ? mic : null, status, heard,
        el("button", { type: "button", class: "btn small ghost", text: "Yüksek sesle söyledim", onclick: function () { said = true; this.disabled = true; ctx.changed(); } })));
    } else {
      inp = textInput(true); inp.placeholder = "Almanca yaz…";
      var cnt = el("span", { class: "small muted", text: "0 kelime" });
      inp.addEventListener("input", function () { cnt.textContent = words() + " kelime"; ctx.changed(); });
      box.appendChild(inp); box.appendChild(el("div", { class: "row" }, umlautKeys(inp), el("span", { class: "grow" }), cnt));
    }
    function words() { var t = inp.value.trim(); return t ? t.split(/\s+/).length : 0; }
    return { el: box, focus: function () { if (inp) inp.focus(); }, ready: function () { return q.mode === "speak" ? said : words() >= 3; },
      check: function () { return true; }, given: function () { return inp ? inp.value.trim() : spoken; }, correct: function () { return q.sample; },
      reveal: function () { if (inp) inp.disabled = true; },
      after: function () {
        var w = el("div", { class: "stack gap-s" }), txt = u.norm(inp ? inp.value : spoken);
        if (q.keys && q.keys.length && (inp || spoken)) {
          var r = el("div", { class: "row wrap" }, el("span", { class: "small", text: "Anahtar kelimeler:" }));
          q.keys.forEach(function (k) { var hit = txt.indexOf(u.norm(k)) >= 0; r.appendChild(el("span", { class: "chip", text: (hit ? "✓ " : "○ ") + k })); });
          w.appendChild(r);
        }
        w.appendChild(el("div", { class: "ex" }, u.sayBtn(q.sample, "small"), el("div", { class: "grow" }, el("div", { class: "small muted", text: "Örnek cevap" }), el("div", { class: "de-t", text: q.sample }))));
        return w;
      } };
  };

  /* ---------- sınav kurucu ---------- */
  function autoListening(lessons, nDict, nMc) {
    var pairs = [], out = [];
    lessons.forEach(function (l) {
      DE.prog.lessonPairs(l).forEach(function (p) { var w = p[0].split(/\s+/).length; if (w >= 2 && w <= 10) pairs.push({ de: p[0], tr: p[1], lid: l.id }); });
    });
    pairs = u.shuffle(pairs);
    pairs.slice(0, nDict).forEach(function (p) { out.push({ t: "listen", de: p.de, tr: p.tr, lid: p.lid }); });
    pairs.slice(nDict, nDict + nMc).forEach(function (p) {
      var ds = u.sample(pairs.filter(function (x) { return x.tr !== p.tr; }), 3).map(function (x) { return x.tr; });
      if (ds.length === 3) out.push({ t: "mc", hint: "Dinle ve anlamını seç", audio: p.de, o: [p.tr].concat(ds), a: 0, lid: p.lid, e: "„" + p.de + "“" });
    });
    return out;
  }
  function balanced(list, n) {
    var by = {}, keys = [], out = [];
    list.forEach(function (q) { if (!by[q.lid]) { by[q.lid] = []; keys.push(q.lid); } by[q.lid].push(q); });
    keys.forEach(function (k) { by[k] = u.shuffle(by[k]); });
    keys = u.shuffle(keys);
    var go = true;
    while (out.length < n && go) { go = false; keys.forEach(function (k) { if (out.length < n && by[k].length) { out.push(by[k].pop()); go = true; } }); }
    return out;
  }
  function buildExam(lessons, total) {
    total = total || 50;
    var want = [["mc", 18, "Çoktan Seçmeli"], ["fill", 12, "Boşluk Doldurma"], ["tf", 8, "Doğru / Yanlış"], ["order", 5, "Cümle Kurma"], ["match", 2, "Eşleştirme"]];
    var pool = {}, listenN = 5;
    lessons.forEach(function (l) { (l.questions || []).forEach(function (q) { if (make[q.t]) (pool[q.t] = pool[q.t] || []).push(Object.assign({ lid: l.id }, q)); }); });
    var parts = want.map(function (w) { return { t: w[0], name: w[2], qs: balanced(pool[w[0]] || [], w[1]) }; });
    var have = parts.reduce(function (s, p) { return s + p.qs.length; }, 0), deficit = total - listenN - have;
    parts.forEach(function (p) {
      if (deficit <= 0 || p.t === "match") return;
      var extra = u.shuffle((pool[p.t] || []).filter(function (q) { return p.qs.indexOf(q) < 0; })).slice(0, deficit);
      p.qs = p.qs.concat(extra); deficit -= extra.length;
    });
    deficit = Math.max(0, deficit);
    var lis = autoListening(lessons, 3 + Math.ceil(deficit / 2), 2 + Math.floor(deficit / 2)), out = [], k = 0;
    parts.forEach(function (p) { if (!p.qs.length) return; k++; p.qs.forEach(function (q) { q.sec = "Bölüm " + k + ": " + p.name; out.push(q); }); });
    if (lis.length) { k++; lis.forEach(function (q) { q.sec = "Bölüm " + k + ": Dinleme"; out.push(q); }); }
    return out;
  }

  /* ---------- çalıştırıcı ---------- */
  var PRAISE = ["Doğru!", "Richtig!", "Super!", "Genau!", "Sehr gut!", "Perfekt!"];
  function mmss(s) { s = Math.floor(s); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }
  var stopPrev = null;

  /* Yanlış cevabı saklanabilir sade bir kayda çevirir (sınav sayfasında sonradan da gösterilir) */
  function wrongItem(r) {
    var q = r.q, qt = q.q || q.tr || q.audio || q.de || (q.t === "match" ? "Eşleştirme" : "");
    return { q: String(qt), g: r.given ? String(r.given) : "", c: String(r.correct || ""), e: q.e ? String(q.e) : "" };
  }
  function revList(items) {
    var lst = el("div", { class: "stack gap-s" });
    items.forEach(function (w, k) {
      lst.appendChild(el("div", { class: "rev bad" }, el("div", { html: "<b>" + (k + 1) + ".</b> " + u.fmtQ(w.q) }),
        el("div", { class: "small muted", text: w.g ? "Senin cevabın: " + w.g : "Boş bırakıldı" }),
        el("div", { class: "small", html: "Doğru cevap: <b>" + u.esc(w.c) + "</b>" }), w.e ? el("div", { class: "small muted", html: u.fmt(w.e) }) : null));
    });
    return lst;
  }

  /* opt: { mode:"practice"|"exam", exit:"/hash", onDone(result) -> [extra buttons], pass:70, title } */
  function run(root, qs, opt) {
    opt = opt || {};
    var exam = opt.mode === "exam", i = 0, res = [], made = [], t0 = Date.now(), R, btn, state, iv = null, finished = false;
    var dog = DE.dog({ p: 0, goal: "brezel", label: "İlerleme" }), run1 = 0, counter = el("span", { class: "cnt" }), timer = exam ? el("span", { class: "chip", text: "0:00" }) : null;
    var sec = el("div", { class: "qz-sec" }), stage = el("div"), foot = el("div", { class: "qz-foot" });
    var wrap = el("div", { class: "qz" },
      el("div", { class: "qz-top" }, el("button", { type: "button", class: "icon-btn", title: "Çık", "aria-label": "Çık", html: u.icon("close"), onclick: quit }), dog, counter, timer),
      sec, stage, foot);
    dog.classList.add("main"); dog.addEventListener("click", function () { dog.bark(); u.woof(); });
    root.innerHTML = ""; root.appendChild(wrap);
    if (!qs.length) { stage.appendChild(el("div", { class: "empty", text: "Bu bölüm için henüz soru yok." })); return; }
    if (exam) iv = setInterval(function () { timer.textContent = mmss((Date.now() - t0) / 1000); }, 1000);
    function key(e) {
      if (e.key !== "Enter" || finished || !document.body.contains(wrap)) return;
      var tg = e.target.tagName; if (tg === "BUTTON" || tg === "TEXTAREA" || tg === "A") return;
      e.preventDefault(); if (state === "fb" || exam || (R && R.ready())) submit();
    }
    if (stopPrev) stopPrev();
    stopPrev = function () { document.removeEventListener("keydown", key); if (iv) clearInterval(iv); stopPrev = null; };
    document.addEventListener("keydown", key);
    DE.router.onLeave(function () { document.removeEventListener("keydown", key); if (iv) clearInterval(iv); });
    var ctx = { changed: function () { if (btn && state === "answer" && !exam) btn.disabled = !R.ready(); }, exam: exam };

    function quit() {
      if (exam && !finished && !confirm("Sınavdan çıkmak istiyor musun? Bu denemenin sonucu kaydedilmez.")) return;
      DE.router.go(opt.exit || "/");
    }
    /* back: sınavda önceki soruya dönüş; sorular saklandığı için verilen cevaplar yerinde durur */
    function show(back) {
      var q = qs[i]; TTS.stop(); Speech.stop();
      dog.set(i / qs.length); dog.mood(""); counter.textContent = i + 1 + " / " + qs.length; sec.textContent = q.sec || "";
      stage.innerHTML = ""; foot.innerHTML = ""; foot.classList.remove("static"); state = "answer";
      stage.classList.remove("stage-in", "stage-back"); if (i || back) { void stage.offsetWidth; stage.classList.add(back ? "stage-back" : "stage-in"); }
      btn = el("button", { type: "button", class: "btn block", text: exam ? (i === qs.length - 1 ? "Sınavı bitir" : "Sonraki") : "Kontrol et", onclick: submit });
      R = made[i] || make[q.t](q, ctx); if (exam) made[i] = R;
      stage.appendChild(R.el);
      foot.appendChild(exam && i ? el("div", { class: "qz-nav" }, el("button", { type: "button", class: "btn ghost", text: "Önceki", "aria-label": "Önceki soru", onclick: function () { i--; show(true); } }), btn) : btn);
      ctx.changed();
      if (R.focus && window.matchMedia && matchMedia("(min-width: 900px)").matches) R.focus();
      window.scrollTo(0, 0);
    }
    function submit() {
      if (state === "fb") { next(); return; }
      if (!exam && !R.ready()) return;
      var q = qs[i], ok = R.ready() ? !!R.check() : false;
      res[i] = { q: q, ok: ok, given: R.given ? R.given() : "", correct: R.correct ? R.correct() : "" };
      if (q.onAnswer) q.onAnswer(ok);
      if (exam) { next(); return; }
      state = "fb"; if (R.reveal) R.reveal(ok);
      var free = q.t === "free"; u.sfx(ok);
      if (ok) DE.prog.addXP(free ? 3 : 2, true);
      /* Herr Lang tepki verir: doğruda uzar ve zıplar, yanlışta başını eğer, seride konuşur */
      if (ok) { if (!free) run1++; dog.set((i + 1) / qs.length); dog.mood("happy", 1500); if (run1 && run1 % 3 === 0) dog.say(run1 + " doğru üst üste!"); }
      else { run1 = 0; dog.mood("sad"); }
      var title = el("b", { class: "t", text: free ? "Güzel! Örnek cevapla karşılaştır" : ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : "Bu olmadı" });
      var fb = el("div", { class: "fb " + (ok ? "ok" : "bad") }, title);
      if (!ok && res[i].correct) fb.appendChild(el("div", { html: "Doğru cevap: <b>" + u.esc(res[i].correct) + "</b>" }));
      if ((q.t === "listen" || q.t === "speak") && q.tr) fb.appendChild(el("div", { class: "small", text: (ok && q.t === "listen" ? "„" + q.de + "“ = " : "Anlamı: ") + q.tr }));
      if (q.e) fb.appendChild(el("div", { class: "small", html: u.fmt(q.e) }));
      if (R.after) fb.appendChild(R.after());
      if (!ok && R.canOverride) fb.appendChild(el("button", { type: "button", class: "btn small ghost", text: "Benim cevabım da doğruydu", onclick: function () {
        res[i].ok = true; fb.className = "fb ok"; title.textContent = "Doğru sayıldı"; dog.set((i + 1) / qs.length); dog.mood("happy", 1500); this.remove(); DE.prog.addXP(2, true);
      } }));
      foot.insertBefore(fb, btn); foot.classList.add("static");
      setTimeout(function () { if (foot.scrollIntoView) foot.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, 30);
      btn.textContent = i === qs.length - 1 ? "Bitir" : "Devam"; btn.disabled = false;
      if (q.sayAfter) TTS.speak(q.sayAfter);
    }
    function next() { i++; if (i >= qs.length) finish(); else show(); }

    function finish() {
      finished = true; if (iv) clearInterval(iv); TTS.stop();
      var scored = res.filter(function (r) { return r.q.t !== "free"; }), okN = scored.filter(function (r) { return r.ok; }).length;
      var pct = scored.length ? Math.round(okN / scored.length * 100) : 100, pass = pct >= (opt.pass || 70);
      var wrong = res.filter(function (r) { return !r.ok && r.q.t !== "free"; }), wItems = wrong.map(wrongItem);
      var result = { pct: pct, ok: okN, n: scored.length, res: res, secs: (Date.now() - t0) / 1000, pass: pass, wrong: wItems };
      if (exam) DE.prog.addXP(okN + (pass ? 20 : 0), true);
      var extra = opt.onDone ? opt.onDone(result) : null;
      if (pct >= 90) u.celebrate();
      wrap.firstChild.remove(); counter.textContent = ""; sec.textContent = ""; stage.innerHTML = ""; foot.innerHTML = ""; foot.classList.add("static");
      var rd = DE.dog({ p: 0, goal: "brezel", label: "Sonuç: %" + pct }); rd.classList.add("main"); rd.addEventListener("click", function () { rd.bark(); rd.stretch(); u.woof(); });
      setTimeout(function () { rd.set(pct / 100); rd.mood(pass ? "happy" : "sad"); rd.say(pct >= 90 ? "Wau! Wau!" : pass ? "Wuff!" : "Hmm…", 3200); }, 450);
      var card = el("div", { class: "result" }, rd,
        el("div", { class: "score", style: "margin-top:16px", text: "%" + pct }),
        el("div", { class: "muted", text: okN + " / " + scored.length + " doğru" + (exam ? ", süre " + mmss(result.secs) : "") }),
        exam ? el("div", { class: "verdict " + (pass ? "ok" : "bad"), text: pass ? "Bestanden! Sınavı geçtin." : "Geçme notu %" + (opt.pass || 70) + ". Bir daha dene." }) : null,
        wItems.length ? el("button", { type: "button", class: "btn ghost", style: "margin-top:12px", text: "Yanlışlarını gör (" + wItems.length + ")", onclick: function () { var d = document.getElementById("yanlislar"); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); } } }) : null,
        el("p", { text: pct >= 90 ? "Ausgezeichnet! Mükemmel iş çıkardın." : pct >= 70 ? "Gut gemacht! Konu oturmuş görünüyor." : pct >= 50 ? "Fena değil. Yanlışlarına göz atıp tekrar dene." : "Bu konu biraz daha tekrar istiyor. Aller Anfang ist schwer!" }));
      stage.appendChild(card);
      if (exam) {
        var secs = {}, names = [], weak = {};
        res.forEach(function (r) { var s = r.q.sec || "Genel"; if (!secs[s]) { secs[s] = [0, 0]; names.push(s); } secs[s][1]++; if (r.ok) secs[s][0]++; else if (r.q.lid) weak[r.q.lid] = (weak[r.q.lid] || 0) + 1; });
        var tb = el("table", { class: "sec-tbl" });
        names.forEach(function (s) { tb.appendChild(el("tr", null, el("td", { text: s }), el("td", { text: secs[s][0] + " / " + secs[s][1] }))); });
        stage.appendChild(el("div", { class: "card", style: "margin-top:12px" }, el("h3", { text: "Bölüm bölüm sonuç" }), tb));
        var wk = Object.keys(weak).sort(function (a, b) { return weak[b] - weak[a]; }).slice(0, 4);
        if (wk.length) {
          var wl = el("div", { class: "stack gap-s" });
          wk.forEach(function (id) { var l = DE.lessons[id]; if (l) wl.appendChild(el("a", { class: "lesson-row", href: "#/ders/" + id }, el("span", { class: "num", text: weak[id] }), el("span", { class: "grow", text: l.title }), el("span", { class: "muted small", text: "tekrar et" }))); });
          stage.appendChild(el("div", { class: "card", style: "margin-top:12px" }, el("h3", { text: "Tekrar etmen gereken konular" }), el("p", { class: "small muted", text: "Soldaki sayı: o konudan yaptığın yanlış sayısı." }), wl));
        }
      }
      if (wItems.length) {
        var det = el("details", { class: "acc", id: "yanlislar", style: "margin-top:12px;scroll-margin-top:80px" }, el("summary", { text: "Yanlışlarını incele (" + wItems.length + ")" }));
        if (exam || wItems.length <= 4) det.setAttribute("open", "");
        det.appendChild(revList(wItems)); stage.appendChild(det);
        if (exam) stage.appendChild(el("p", { class: "small muted", text: "Bu liste sınav sayfasında da kalır; sonra oradan tekrar bakabilirsin." }));
      }
      var acts = el("div", { class: "stack gap-s" });
      (extra || []).forEach(function (b) { acts.appendChild(b); });
      if (opt.retry) acts.appendChild(el("button", { type: "button", class: "btn ghost block", text: "Tekrar dene", onclick: opt.retry }));
      acts.appendChild(el("a", { class: "btn ghost block", href: "#" + (opt.exit || "/"), text: "Geri dön" }));
      foot.appendChild(acts); window.scrollTo(0, 0);
    }
    show();
  }

  DE.Quiz = { revList: revList, run: run, buildExam: buildExam, autoListening: autoListening, dialogEl: dialogEl };
})();
