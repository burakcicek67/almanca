/* Kelimeler: emoji görselli kartlar, aralıklı tekrar (Leitner) ve oyunlar */
(function () {
  "use strict";
  var DE = window.DE, u = DE.u, el = u.el, Quiz = DE.Quiz, S = DE.S, TTS = DE.TTS;
  var DAY = 86400000, GAP = [0, 0, 1, 3, 7, 14];   /* kutu -> kaç gün sonra tekrar */

  function topic(id) { return DE.vocab.filter(function (t) { return t.id === id; })[0]; }
  /* Kelime satırı: [emoji, artikel, kelime, çoğul/ek bilgi, Türkçe, örnek cümle, örneğin Türkçesi, İngilizce karşılık] */
  function words(t) {
    return (t.words || []).filter(function (a) { return a && a.length >= 5; }).map(function (a) {
      return { emoji: a[0], art: a[1] || "", w: a[2], extra: a[3] || "", tr: a[4], ex: a[5] || "", exTr: a[6] || "", en: a[7] || "", kind: t.kind || "noun", key: t.id + ":" + a[2] };
    });
  }
  function allWords(nounOnly) { var o = []; DE.vocab.forEach(function (t) { if (!nounOnly || (t.kind || "noun") === "noun") o = o.concat(words(t)); }); return o; }
  function full(w) { return (w.art ? w.art + " " : "") + w.w; }
  function box(w) { var v = S.vocab[w.key]; return v ? v.b : 0; }
  function grade(w, ok) {
    var v = S.vocab[w.key] || { b: 0, d: 0 };
    v.b = ok ? Math.min(5, v.b + 1) : 1; v.d = Date.now() + GAP[v.b] * DAY; v.t = Date.now();
    S.vocab[w.key] = v; DE.save();
  }
  function learned(ws) { return ws.filter(function (w) { return box(w) >= 2; }).length; }
  function due() { var now = Date.now(); return allWords().filter(function (w) { var v = S.vocab[w.key]; return v && v.b >= 1 && v.d <= now; }); }
  /* Az bilinenler önce, biraz da rastgelelik */
  function pickWords(ws, n) { return u.shuffle(ws).sort(function (a, b) { return box(a) - box(b); }).slice(0, n); }
  function extraLabel(w) {
    if (!w.extra || w.extra === "–" || w.extra === "-") return "";
    return w.kind === "noun" ? (w.extra === "nur Plural" ? "yalnızca çoğul" : "çoğul: " + w.extra) : w.kind === "adj" ? "↔ " + w.extra : w.extra;
  }
  function wordHtml(w) { return (w.art ? '<span class="art-' + u.esc(w.art) + '">' + u.esc(w.art) + "</span> " : "") + u.esc(w.w); }
  DE.vocabDue = function () { return due().length; };
  DE.vocabLearned = function () { return learned(allWords()); };

  /* ---------- liste ---------- */
  function viewList(root) {
    var d = due().length, all = allWords(), kn = learned(all);
    root.appendChild(u.head("Kelimeler", "Her kelime bir resimle. Şimdiye kadar " + all.length + " kelimenin " + kn + " tanesini öğrendin.", null, null, { p: all.length ? kn / all.length : 0, goal: "📚", label: kn + " / " + all.length + " kelime" }));
    root.appendChild(el("div", { class: "grid wide fit" },
      d ? el("a", { class: "tile", href: "#/oyun/tekrar/all" }, el("span", { class: "emo", html: u.icon("again") }), el("span", { class: "grow" }, el("b", { text: d + " kelimeyi tekrar et" }), el("span", { class: "small muted", text: "Tam unutmak üzereyken sormanın zamanı" })))
        : el("div", { class: "tile" }, el("span", { class: "emo", html: u.icon("check") }), el("span", { class: "grow" }, el("b", { text: "Tekrar edilecek kelime yok" }), el("span", { class: "small muted", text: "Aşağıdan yeni bir konu seç." }))),
      el("a", { class: "tile", href: "#/oyun/artikel/all" }, el("span", { class: "emo", html: u.icon("star") }),
        el("span", { class: "grow" }, el("b", { text: "der, die, das hız oyunu" }), el("span", { class: "small muted", text: "Tüm konulardan karışık" })))));
    root.appendChild(el("div", { class: "sect-title" }, el("h2", { text: "Konular" }), el("span", { class: "muted", text: "Öğrendikçe kutular dolar" })));
    var grid = el("div", { class: "grid" });
    DE.vocab.forEach(function (t) {
      var ws = words(t), n = learned(ws), lv = DE.prog.levelOf(t.level);
      grid.appendChild(el("a", { class: "topic", href: "#/kelime/" + t.id, style: "--fill:" + (ws.length ? Math.round(n / ws.length * 100) : 0) + "%" }, el("span", { class: "emo", text: t.icon }), u.lvl(lv),
        el("b", { text: t.title }), el("span", { class: "small", text: n + " / " + ws.length + " kelime" })));
    });
    if (!DE.vocab.length) grid.appendChild(el("div", { class: "empty", text: "İçerik yüklenemedi." }));
    root.appendChild(grid);
  }

  /* ---------- konu ---------- */
  var GAMES = [
    ["kartlar", "🃏", "Kartlar", "Çevir ve öğren"], ["resim", "🖼️", "Resim testi", "Resme bak, kelimeyi seç"], ["artikel", "🎨", "der, die, das", "Artikel hız oyunu"],
    ["hafiza", "🧠", "Hafıza", "Eşleri bul"], ["dinle", "🎧", "Dinle ve seç", "Duyduğun resmi bul"], ["yaz", "⌨️", "Yaz", "Kelimeyi klavyeyle yaz"]
  ];
  function viewTopic(root, id) {
    var t = topic(id);
    if (!t) { root.appendChild(u.head("Bulunamadı", "", "/kelimeler", "Kelimeler")); return; }
    var ws = words(t), noun = (t.kind || "noun") === "noun";
    root.appendChild(u.head(t.title, ws.length + " kelimenin " + learned(ws) + " tanesi öğrenildi.", "/kelimeler", "Kelimeler", { p: learned(ws) / ws.length, goal: t.icon, compact: true, label: learned(ws) + " / " + ws.length + " kelime" }));
    var games = el("div", { class: "games" });
    GAMES.forEach(function (g) {
      if (g[0] === "artikel" && !noun) return;
      games.appendChild(el("a", { class: "tile", href: "#/oyun/" + g[0] + "/" + id }, el("span", { class: "emo", text: g[1] }), el("span", { class: "grow" }, el("b", { text: g[2] }), el("span", { class: "small muted", text: g[3] }))));
    });
    root.appendChild(games);
    root.appendChild(el("div", { class: "sect-title" }, el("h2", { text: "Tüm kelimeler" }),
      noun ? el("span", { class: "small", html: '<b class="art-der">der</b> &nbsp;<b class="art-die">die</b> &nbsp;<b class="art-das">das</b>' }) : el("span", { class: "muted", text: "Dokun ve dinle" })));
    var peek = el("div", { class: "card peek hide" }), grid = el("div", { class: "wgrid" });
    ws.forEach(function (w) {
      var x = extraLabel(w);
      grid.appendChild(el("button", { type: "button", class: "word " + w.art, onclick: function () {
        TTS.speak(full(w)); peek.innerHTML = ""; peek.classList.remove("hide");
        peek.appendChild(el("div", { class: "row" }, el("span", { style: "font-size:2.4rem", text: w.emoji }),
          el("div", { class: "grow" }, el("b", { html: wordHtml(w) }), el("span", { text: "  " + w.tr }), u.en(w.en), x ? el("div", { class: "small muted", text: x }) : null), u.sayBtn(full(w), "small")));
        if (w.ex) peek.appendChild(el("div", { class: "ex", style: "margin-top:10px" }, u.sayBtn(w.ex, "small"), el("div", { class: "grow" }, el("div", { class: "de-t", text: w.ex }), el("div", { class: "tr-t", text: w.exTr }))));
      } }, el("span", { class: "emo", text: w.emoji }), el("span", { class: "w", html: wordHtml(w) }), el("span", { class: "tr-t", text: w.tr }), u.en(w.en, "span"), x ? el("span", { class: "x", text: x }) : null));
    });
    root.appendChild(peek); root.appendChild(grid);
  }

  /* ---------- oyunlar ---------- */
  function qPic(w, pool) {
    var ds = u.sample(pool.filter(function (x) { return x.w !== w.w && x.tr !== w.tr; }), 3);
    return { t: "mc", hint: "Bu ne?", big: w.emoji, q: "„" + w.tr + "“", o: [full(w)].concat(ds.map(full)), a: 0, sayAfter: full(w), e: w.ex ? w.ex + " (" + w.exTr + ")" : "", onAnswer: function (ok) { grade(w, ok); } };
  }
  function qHear(w, pool) {
    var ds = u.sample(pool.filter(function (x) { return x.emoji !== w.emoji && x.w !== w.w; }), 3);
    return { t: "mc", hint: "Dinle ve doğru resmi seç", audio: full(w), o: [w.emoji].concat(ds.map(function (x) { return x.emoji; })), a: 0, oBig: true, e: full(w) + " = " + w.tr, onAnswer: function (ok) { grade(w, ok); } };
  }
  function qType(w) {
    var acc = [w.w]; if (w.art) acc.push(w.art + " " + w.w);
    return { t: "fill", hint: w.art ? "Almancasını yaz (artikel şart değil)" : "Almancasını yaz", big: w.emoji, q: "„" + w.tr + "“", a: acc, sayAfter: full(w), e: full(w) + (w.ex ? ". " + w.ex : ""), onAnswer: function (ok) { grade(w, ok); } };
  }

  function viewGame(root, game, id) {
    var all = id === "all", t = all ? null : topic(id), back = all ? "/kelimeler" : "/kelime/" + id;
    var pool = all ? allWords(game === "artikel") : t ? words(t) : [];
    if (game === "tekrar") pool = allWords();
    if (pool.length < 4) { DE.router.go("/kelimeler"); return; }
    function again() { viewGame(root, game, id); }
    function doneBtns() { return []; }
    if (game === "resim") Quiz.run(root, pickWords(pool, 10).map(function (w) { return qPic(w, pool); }), { exit: back, retry: again, onDone: doneBtns });
    else if (game === "dinle") Quiz.run(root, pickWords(pool, 10).map(function (w) { return qHear(w, pool); }), { exit: back, retry: again, onDone: doneBtns });
    else if (game === "yaz") Quiz.run(root, pickWords(pool, 8).map(qType), { exit: back, retry: again, onDone: doneBtns });
    else if (game === "tekrar") {
      var d = u.shuffle(due()).slice(0, 15);
      if (!d.length) { DE.router.go("/kelimeler"); return; }
      Quiz.run(root, d.map(function (w, i) { return i % 3 === 0 ? qHear(w, pool) : i % 3 === 1 ? qPic(w, pool) : qType(w); }), { exit: "/kelimeler" });
    }
    else if (game === "kartlar") flash(root, pickWords(pool, 12), back, again);
    else if (game === "artikel") artikel(root, u.sample(pool.filter(function (w) { return /^(der|die|das)$/.test(w.art) && w.extra !== "nur Plural"; }), 15), back, again);
    else if (game === "hafiza") memory(root, u.sample(pool, 6), back, again);
    else DE.router.go("/kelimeler");
  }

  function gameTop(root, back, total) {
    var dog = DE.dog({ p: 0, goal: "brezel", label: "İlerleme" }), cnt = el("span", { class: "cnt" });
    dog.classList.add("main"); dog.addEventListener("click", function () { dog.bark(); u.woof(); });
    var wrap = el("div", { class: "qz" }, el("div", { class: "qz-top" }, el("a", { class: "icon-btn", href: "#" + back, title: "Çık", "aria-label": "Çık", html: u.icon("close") }), dog, cnt));
    root.innerHTML = ""; root.appendChild(wrap);
    return { wrap: wrap, dog: dog, set: function (i) { dog.set(i / total); cnt.textContent = Math.min(i + 1, total) + " / " + total; } };
  }
  function gameEnd(wrap, good, title, sub, back, again) {
    var top = document.querySelector(".qz-top"); if (top) top.remove();
    var d = DE.dog({ p: 0, goal: "brezel", label: "Sonuç" }); d.classList.add("main"); d.addEventListener("click", function () { d.bark(); d.stretch(); u.woof(); });
    setTimeout(function () { d.set(good); d.mood("happy", 5000); d.say(good >= 1 ? "Wau! Hepsi tamam!" : "Wuff!", 3200); }, 400);
    wrap.appendChild(el("div", { class: "result" }, d, el("div", { class: "score txt", style: "margin-top:16px", text: title }), el("div", { class: "muted", text: sub })));
    wrap.appendChild(el("div", { class: "stack gap-s" }, el("button", { type: "button", class: "btn block", text: "Bir tur daha", onclick: again }), el("a", { class: "btn ghost block", href: "#" + back, text: "Geri dön" })));
  }

  function flash(root, deck, back, again) {
    var i = 0, known = 0, total = deck.length, top = gameTop(root, back, total), stage = el("div", { class: "stack" });
    top.wrap.appendChild(stage);
    function show() {
      stage.innerHTML = "";
      if (i >= deck.length) { top.set(total); DE.prog.addXP(known + 3); if (known === total) u.celebrate(); gameEnd(stage, known / total, known + " / " + total, "kelimeyi biliyordun. Bilmediklerin yakında tekrar karşına çıkacak.", back, again); return; }
      var w = deck[i], x = extraLabel(w); top.set(Math.min(i, total - 1));
      var card = el("div", { class: "flash", onclick: function () { if (card.classList.toggle("flip")) { TTS.speak(full(w)); btns.classList.remove("hide"); hint.classList.add("hide"); } } },
        el("div", { class: "flash-in" },
          el("div", { class: "flash-f" }, el("div", { class: "emo", text: w.emoji }), el("div", { class: "w", text: w.tr }), el("div", { class: "small muted", text: "Almancası ne? Çevirmek için dokun" })),
          el("div", { class: "flash-f bk " + w.art }, el("div", { style: "font-size:3rem;line-height:1", text: w.emoji }), el("div", { class: "w", html: wordHtml(w) }), u.en(w.en),
            x ? el("div", { class: "small muted", text: x }) : null, w.ex ? el("div", { style: "font-weight:600", text: w.ex }) : null, w.exTr ? el("div", { class: "small muted", text: w.exTr }) : null)));
      var hint = el("div", { class: "center small muted", text: "Önce kendin söylemeyi dene, sonra kartı çevir." });
      var btns = el("div", { class: "row hide" },
        el("button", { type: "button", class: "btn ghost grow", text: "Bilmiyordum", onclick: function () { grade(w, false); if (deck.length < total + 6) deck.push(w); i++; show(); } }),
        el("button", { type: "button", class: "btn grow", text: "Biliyordum", onclick: function () { grade(w, true); known++; u.sfx(true); top.dog.mood("happy", 900); i++; show(); } }));
      stage.appendChild(card); stage.appendChild(hint); stage.appendChild(btns);
      if (w.ex) stage.appendChild(el("div", { class: "center" }, u.sayBtn(function () { return card.classList.contains("flip") ? w.ex : full(w); }, "small")));
    }
    show();
  }

  function artikel(root, deck, back, again) {
    if (deck.length < 3) { DE.router.go(back); return; }
    var i = 0, ok = 0, combo = 0, bestCombo = 0, lock = false, total = deck.length, top = gameTop(root, back, total), stage = el("div", { class: "stack" });
    top.wrap.appendChild(stage);
    function show() {
      stage.innerHTML = ""; lock = false;
      if (i >= total) { top.set(total); DE.prog.addXP(ok + (bestCombo >= 5 ? 5 : 0)); if (ok === total) u.celebrate(); gameEnd(stage, ok / total, ok + " / " + total, "doğru. En uzun serin: " + bestCombo, back, again); return; }
      var w = deck[i]; top.set(i);
      var word = el("div", { class: "w", text: w.w });
      var card = el("div", { class: "flash-f", style: "position:relative;min-height:250px" }, el("div", { class: "emo", text: w.emoji }), word, el("div", { class: "muted", text: w.tr }), u.en(w.en));
      var cb = el("div", { class: "combo center", text: combo >= 2 ? combo + " tane üst üste!" : "" });
      var btns = el("div", { class: "art-btns" });
      ["der", "die", "das"].forEach(function (a) {
        btns.appendChild(el("button", { type: "button", class: a, text: a, onclick: function () {
          if (lock) return; lock = true;
          var good = a === w.art; grade(w, good); u.sfx(good);
          if (good) { ok++; combo++; if (combo > bestCombo) bestCombo = combo; card.classList.add("pop"); } else { combo = 0; card.classList.add("shake"); }
          word.innerHTML = wordHtml(w); card.classList.add(w.art); top.dog.mood(good ? "happy" : "sad", good ? 900 : 1700); if (good && combo % 5 === 0) top.dog.say(combo + " tane üst üste!");
          [].forEach.call(btns.children, function (b) { if (b.textContent !== w.art) b.classList.add("dim"); });
          cb.textContent = good ? (combo >= 2 ? combo + " tane üst üste!" : "Richtig!") : "Doğrusu: " + w.art + " " + w.w;
          TTS.speak(full(w)); setTimeout(function () { i++; if (document.body.contains(stage)) show(); }, good ? 1000 : 1900);
        } }));
      });
      stage.appendChild(card); stage.appendChild(cb); stage.appendChild(btns);
    }
    show();
  }

  function memory(root, ws, back, again) {
    var cards = [], open = [], got = 0, moves = 0, lock = false, top = gameTop(root, back, ws.length), stage = el("div", { class: "stack" });
    top.wrap.appendChild(stage); top.set(0);
    ws.forEach(function (w) { cards.push({ w: w, pic: true }); cards.push({ w: w, pic: false }); });
    cards = u.shuffle(cards);
    var grid = el("div", { class: "mem" }), info = el("div", { class: "center small muted", text: "Resmi Almanca kelimesiyle eşleştir." });
    cards.forEach(function (c) {
      c.b = el("button", { type: "button", onclick: function () {
        if (lock || c.done || open.indexOf(c) >= 0) return;
        c.b.classList.add("open"); open.push(c); if (!c.pic) TTS.speak(full(c.w));
        if (open.length < 2) return;
        moves++; lock = true;
        var a = open[0], b = open[1];
        if (a.w === b.w) {
          setTimeout(function () { a.done = b.done = true; a.b.className = b.b.className = "got"; open = []; lock = false; got++; top.set(got); top.dog.mood("happy", 900); u.sfx(true); grade(a.w, true); TTS.speak(full(a.w));
            if (got === ws.length) { DE.prog.addXP(10); if (moves <= ws.length + 3) u.celebrate(); info.remove(); gameEnd(stage, 1, moves + " hamle", "ile tüm eşleri buldun!", back, again); } }, 350);
        } else setTimeout(function () { a.b.classList.remove("open"); b.b.classList.remove("open"); open = []; lock = false; }, 1000);
      } }, c.pic ? el("span", { class: "big", text: c.w.emoji }) : el("span", { html: wordHtml(c.w) }));
      grid.appendChild(c.b);
    });
    stage.appendChild(info); stage.appendChild(grid);
  }

  var R = DE.router;
  R.route(/^\/kelimeler$/, viewList, "kelimeler");
  R.route(/^\/kelime\/([\w-]+)$/, viewTopic, "kelimeler");
  R.route(/^\/oyun\/(\w+)\/([\w-]+)$/, viewGame, "kelimeler");
})();
