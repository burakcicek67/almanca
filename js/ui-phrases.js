/* Kalıp cümleler, kısaltmalar, favoriler ve bunların alıştırmaları */
(function () {
  "use strict";
  var DE = window.DE, u = DE.u, el = u.el, Quiz = DE.Quiz, S = DE.S;
  var GROUPS = ["Günlük Hayat", "Yerleşme ve Resmi İşler", "İş Hayatı"];
  var REG = { f: "Resmi", i: "Samimi", s: "Argo" };

  function cat(id) { return DE.phrases.filter(function (c) { return c.id === id; })[0]; }
  function abk(id) { return DE.abbr.filter(function (c) { return c.id === id; })[0]; }
  function favCount() { var n = 0; for (var k in S.favs) n++; return n; }

  function phraseEl(it) {
    var star = el("button", { type: "button", class: "star" + (S.favs[it.de] ? " on" : ""), title: "Favorilere ekle", "aria-label": "Favorilere ekle", html: u.icon("star"), onclick: function () {
      if (S.favs[it.de]) delete S.favs[it.de]; else S.favs[it.de] = 1;
      DE.save(); star.classList.toggle("on", !!S.favs[it.de]);
    } });
    return el("div", { class: "phr" }, u.sayBtn(it.de),
      el("div", { class: "grow" }, el("div", { class: "de-t", text: it.de }), el("div", { class: "tr-t", text: it.tr }), u.en(it.en),
        it.n ? el("div", { class: "n-t", text: it.n }) : null,
        it.r && REG[it.r] ? el("div", { style: "margin-top:6px" }, el("span", { class: "chip " + it.r, text: REG[it.r] })) : null),
      star);
  }
  function abkEl(it) {
    return el("div", { class: "abk" }, el("div", { class: "a", text: it.a }),
      el("div", null, el("div", { html: u.fmt("[[" + it.full + "]]") + ": " + u.esc(it.tr) }), u.en(it.en),
        it.ex ? el("div", { class: "small", style: "margin-top:4px", html: u.fmt("[[" + it.ex + "]]") }) : null,
        it.exTr ? el("div", { class: "small muted", text: it.exTr }) : null,
        it.n ? el("div", { class: "small muted", style: "margin-top:2px", text: it.n }) : null));
  }

  function viewList(root) {
    root.appendChild(u.head("Kalıp cümleler", "Anadili Almanca olanların gerçekten kullandığı cümleler, tepkiler ve kısaltmalar. İlk günden lazım olanlar.", null, null, { compact: true, p: .5, goal: "💬", label: "Herr Lang" }));
    var search = el("input", { class: "search", type: "search", placeholder: "Ara: Almanca, Türkçe ya da İngilizce (ör. fatura, Termin, thanks)…" });
    var results = el("div", { class: "stack gap-s hide", style: "margin-top:14px" }), cats = el("div");
    root.appendChild(search); root.appendChild(results); root.appendChild(cats);
    function en(it, q) { return !!it.en && S.settings.en !== false && u.norm(it.en).indexOf(q) >= 0; }
    search.addEventListener("input", function () {
      var q = u.norm(search.value);
      if (q.length < 2) { results.classList.add("hide"); cats.classList.remove("hide"); return; }
      results.innerHTML = ""; var n = 0;
      DE.phrases.forEach(function (c) { (c.items || []).forEach(function (it) { if (n < 40 && (u.norm(it.de).indexOf(q) >= 0 || u.norm(it.tr).indexOf(q) >= 0 || en(it, q))) { results.appendChild(phraseEl(it)); n++; } }); });
      DE.abbr.forEach(function (c) { (c.items || []).forEach(function (it) { if (n < 50 && (u.norm(it.a).indexOf(q) >= 0 || u.norm(it.full).indexOf(q) >= 0 || u.norm(it.tr).indexOf(q) >= 0 || en(it, q))) { results.appendChild(abkEl(it)); n++; } }); });
      if (!n) results.appendChild(el("div", { class: "empty", text: "Sonuç bulunamadı." }));
      results.classList.remove("hide"); cats.classList.add("hide");
    });
    var fc = favCount();
    if (fc) cats.appendChild(el("a", { class: "tile", style: "margin-top:16px", href: "#/kalip/favoriler" }, el("span", { class: "emo", html: u.icon("star") }),
      el("span", { class: "grow" }, el("b", { text: "Favorilerim" }), el("span", { class: "small muted", text: fc + " kalıp" }))));
    GROUPS.forEach(function (g) {
      var list = DE.phrases.filter(function (c) { return c.group === g; });
      if (!list.length) return;
      cats.appendChild(el("div", { class: "sect-title" }, el("h2", { text: g }), el("span", { class: "small muted", text: list.length + " konu" })));
      var grid = el("div", { class: "grid wide" });
      list.forEach(function (c) {
        grid.appendChild(el("a", { class: "tile", href: "#/kalip/" + c.id }, el("span", { class: "emo", text: c.icon }),
          el("span", { class: "grow" }, el("b", { text: c.title }), el("span", { class: "small muted", text: (c.items || []).length + " kalıp" }))));
      });
      cats.appendChild(grid);
    });
    if (DE.abbr.length) {
      cats.appendChild(el("div", { class: "sect-title" }, el("h2", { text: "Kısaltmalar" }), el("span", { class: "muted", text: "z. B., MfG, KM, vllt…" })));
      var g2 = el("div", { class: "grid wide" });
      DE.abbr.forEach(function (c) {
        g2.appendChild(el("a", { class: "tile", href: "#/kisaltma/" + c.id }, el("span", { class: "emo", text: c.icon }),
          el("span", { class: "grow" }, el("b", { text: c.title }), el("span", { class: "small muted", text: (c.items || []).length + " kısaltma" }))));
      });
      cats.appendChild(g2);
    }
    if (!DE.phrases.length && !DE.abbr.length) cats.appendChild(el("div", { class: "empty", text: "İçerik yüklenemedi." }));
  }

  function viewCat(root, id) {
    var fav = id === "favoriler", c = fav ? { icon: "💙", title: "Favorilerim", desc: "Yıldızladığın kalıplar.", items: [] } : cat(id);
    if (fav) DE.phrases.forEach(function (x) { (x.items || []).forEach(function (it) { if (S.favs[it.de]) c.items.push(it); }); });
    if (!c) { root.appendChild(u.head("Bulunamadı", "", "/kaliplar", "Kalıp cümleler")); return; }
    root.appendChild(u.head(c.title, c.desc, "/kaliplar", "Kalıp cümleler", { compact: true, p: .5, goal: c.icon, label: "Herr Lang" }));
    if (!c.items.length) { root.appendChild(el("div", { class: "empty", text: "Henüz favori yok. Bir kalıbın yanındaki yıldıza dokun." })); return; }
    if (c.items.length >= 4) root.appendChild(el("a", { class: "btn gold block", href: "#/kalip-alistirma/" + id, text: "Bu kalıplarla alıştırma yap" }));
    if (c.tips && c.tips.length) {
      var tips = el("div", { class: "tips", style: "margin-top:16px" });
      c.tips.forEach(function (t) { tips.appendChild(el("div", { class: "note tip", text: t })); });
      root.appendChild(tips);
    }
    var has = {}; c.items.forEach(function (it) { if (it.r) has[it.r] = 1; });
    var list = el("div", { class: "stack gap-s", style: "margin-top:14px" }), filter = "";
    function paint() { list.innerHTML = ""; c.items.forEach(function (it) { if (!filter || (filter === "i" ? (it.r === "i" || it.r === "s") : it.r === filter)) list.appendChild(phraseEl(it)); }); }
    if (has.f && (has.i || has.s)) {
      var seg = el("div", { class: "seg", style: "margin-top:16px" });
      [["", "Tümü"], ["f", "Resmi (Sie)"], ["i", "Samimi (du)"]].forEach(function (o, i) {
        seg.appendChild(el("button", { type: "button", class: i ? "" : "on", text: o[1], onclick: function () {
          filter = o[0]; [].forEach.call(seg.children, function (b) { b.classList.remove("on"); }); this.classList.add("on"); paint();
        } }));
      });
      root.appendChild(seg);
    }
    paint(); root.appendChild(list);
    if (c.dialogs && c.dialogs.length) {
      root.appendChild(el("div", { class: "sect-title" }, el("h2", { text: "Gerçek hayattan diyaloglar" })));
      var dl = el("div", { class: "stack" });
      c.dialogs.forEach(function (d) { if (d.lines && d.lines.length) dl.appendChild(Quiz.dialogEl(d.lines, { title: d.title })); });
      root.appendChild(dl);
    }
  }

  function viewPractice(root, id) {
    var items = [];
    if (id === "favoriler") DE.phrases.forEach(function (x) { (x.items || []).forEach(function (it) { if (S.favs[it.de]) items.push(it); }); });
    else { var c = cat(id); if (c) items = c.items || []; }
    if (items.length < 4) { DE.router.go("/kalip/" + id); return; }
    var pick = u.sample(items, Math.min(10, items.length)), qs = [];
    function others(it, f) { return u.sample(items.filter(function (x) { return x !== it && x.tr !== it.tr && x.de !== it.de; }), 3).map(f); }
    pick.forEach(function (it, i) {
      var m = i % 3;
      if (m === 0) qs.push({ t: "mc", hint: "Dinle ve anlamını seç", audio: it.de, o: [it.tr].concat(others(it, function (x) { return x.tr; })), a: 0, e: "„" + it.de + "“" + (it.n ? " " + it.n : "") });
      else if (m === 1) qs.push({ t: "mc", hint: "Bunu Almanca nasıl söylersin?", q: "„" + it.tr + "“", o: [it.de].concat(others(it, function (x) { return x.de; })), a: 0, e: it.n || "", sayAfter: it.de });
      else qs.push({ t: "speak", de: it.de, tr: it.tr, e: it.n || "" });
    });
    Quiz.run(root, qs, { exit: "/kalip/" + id, retry: function () { viewPractice(root, id); } });
  }

  function viewAbk(root, id) {
    var c = abk(id);
    if (!c) { root.appendChild(u.head("Bulunamadı", "", "/kaliplar", "Kalıp cümleler")); return; }
    root.appendChild(u.head(c.title, c.desc, "/kaliplar", "Kalıp cümleler", { compact: true, p: .5, goal: c.icon, label: "Herr Lang" }));
    if ((c.items || []).length >= 4) root.appendChild(el("a", { class: "btn gold block", href: "#/kisaltma-test/" + id, text: "Kısaltma testi" }));
    var list = el("div", { class: "stack gap-s", style: "margin-top:16px" });
    (c.items || []).forEach(function (it) { list.appendChild(abkEl(it)); });
    root.appendChild(list);
  }
  function viewAbkTest(root, id) {
    var c = abk(id); if (!c || (c.items || []).length < 4) { DE.router.go("/kaliplar"); return; }
    var qs = u.sample(c.items, Math.min(10, c.items.length)).map(function (it, i) {
      var ds = u.sample(c.items.filter(function (x) { return x !== it && x.full !== it.full && x.tr !== it.tr; }), 3);
      return i % 2 ? { t: "mc", hint: "Bu kısaltma ne anlama geliyor?", q: it.a, o: [it.tr].concat(ds.map(function (x) { return x.tr; })), a: 0, e: it.a + " = " + it.full }
        : { t: "mc", hint: "Bu kısaltmanın açılımı hangisi?", q: it.a, o: [it.full].concat(ds.map(function (x) { return x.full; })), a: 0, e: it.full + " = " + it.tr, sayAfter: it.full };
    });
    Quiz.run(root, qs, { exit: "/kisaltma/" + id, retry: function () { viewAbkTest(root, id); } });
  }

  /* Ana sayfadaki "günün kalıbı" için */
  DE.phraseOfDay = function () {
    var all = []; DE.phrases.forEach(function (c) { (c.items || []).forEach(function (it) { all.push({ it: it, c: c }); }); });
    if (!all.length) return null;
    var d = new Date(), seed = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate();
    return all[(seed * 7919) % all.length];
  };
  DE.phraseEl = phraseEl;

  var R = DE.router;
  R.route(/^\/kaliplar$/, viewList, "kaliplar");
  R.route(/^\/kalip\/([\w-]+)$/, viewCat, "kaliplar");
  R.route(/^\/kalip-alistirma\/([\w-]+)$/, viewPractice, "kaliplar");
  R.route(/^\/kisaltma\/([\w-]+)$/, viewAbk, "kaliplar");
  R.route(/^\/kisaltma-test\/([\w-]+)$/, viewAbkTest, "kaliplar");
})();
