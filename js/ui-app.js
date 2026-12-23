/* Ana sayfa, sınavlar ve ayarlar */
(function () {
  "use strict";
  var DE = window.DE, u = DE.u, el = u.el, P = DE.prog, Quiz = DE.Quiz, S = DE.S, TTS = DE.TTS;

  /* ---------- ana sayfa ---------- */
  function greeting() { var h = new Date().getHours(); return h < 11 ? "Guten Morgen!" : h < 18 ? "Guten Tag!" : "Guten Abend!"; }
  function heroText() {
    var t = P.todayXP(), g = S.goal, sk = P.streakNow();
    if (!S.xp) return "Bu Herr Lang. Her doğru cevapta biraz daha uzuyor. İlk derste onu brezeline doğru yürüt.";
    if (t >= g) return "Herr Lang bugünkü brezeli kaptı. Hat burada bitmiyor, istersen bir durak daha git.";
    if (t) return "Herr Lang bugün " + t + " XP uzadı. Brezele " + (g - t) + " XP kaldı.";
    return (sk > 1 ? sk + " gündür aralıksız geliyorsun. " : "") + "Herr Lang'ın bugünkü brezeli " + g + " XP uzakta.";
  }
  /* Herr Lang'a dokununca rastgele bir kelime öğretir */
  function dogWord(d) {
    var t = DE.vocab[Math.floor(Math.random() * DE.vocab.length)], ws = t && (t.words || []).filter(function (a) { return a && a.length >= 5; });
    d.bark(); d.stretch(); u.woof();
    if (!ws || !ws.length) return;
    var w = ws[Math.floor(Math.random() * ws.length)], de = (w[1] ? w[1] + " " : "") + w[2];
    d.say([el("span", { text: w[0] + " " + de }), el("div", { style: "font-weight:500", text: w[4] })], 4200);
    setTimeout(function () { if (document.body.contains(d)) TTS.speak(de, { recOnly: true }); }, 420);
  }
  function viewHome(root) {
    var nx = P.nextLesson(), l = nx && DE.lessons[nx], un = nx && P.unitOf(nx), hi = greeting();
    var h1 = u.title(hi); h1.addEventListener("click", function () { TTS.speak(hi); });
    var d = DE.dog({ p: Math.min(1, P.todayXP() / S.goal), goal: "brezel", label: "Herr Lang, bugünkü ilerlemen: " + P.todayXP() + " / " + S.goal + " XP" });
    d.classList.add("main"); d.setAttribute("title", "Dokun, sana bir kelime söylesin");
    d.addEventListener("click", function () { dogWord(d); }); d.setAttribute("role", "button"); d.setAttribute("tabindex", "0");
    d.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); dogWord(d); } });
    root.appendChild(el("section", { class: "full hero" }, el("div", { class: "hero-in" }, h1,
      el("div", { class: "hero-split" }, el("p", { text: heroText() }),
        l ? el("a", { class: "btn", href: "#/ders/" + nx, text: (P.stepsDone(nx) ? "Devam et: " : "Başla: ") + l.title }) : el("a", { class: "btn", href: "#/sinavlar", text: "Dersler tamam, sınavlara bak" })),
      d)));
    if (P.todayXP() >= S.goal) d.mood("happy", 4000);
    if (!S.xp) setTimeout(function () { if (document.body.contains(d)) d.say("Hallo! Bana dokun.", 5200); }, 900);

    /* zemin: bu ünitenin durakları */
    if (un) {
      var ol = el("ol", { class: "stops" });
      un.lessons.forEach(function (id) {
        var x = DE.lessons[id]; if (!x) return;
        var dn = P.lessonDone(id), now = id === nx;
        ol.appendChild(el("li", { class: dn ? "done" : now ? "now" : "" }, el("a", { href: "#/ders/" + id, "aria-current": now ? "step" : null },
          el("span", { class: "dot", html: dn ? u.icon("check") : "" }), el("span", { text: x.title }))));
      });
      ol.appendChild(el("li", null, el("a", { href: "#/sinav/" + un.id }, el("span", { class: "dot", html: u.icon("flag") }), el("span", { text: "Ünite sınavı" }))));
      root.appendChild(el("section", { class: "full ground" }, el("div", null,
        el("div", { class: "ground-h" }, el("h2", { text: un.title }), el("a", { href: "#/gramer", text: "Bütün hattı gör" })), ol)));
    }

    /* günün kalıbı + bugün */
    var pod = DE.phraseOfDay && DE.phraseOfDay(), two = el("div", { class: "two" }), due = DE.vocabDue ? DE.vocabDue() : 0, A = el("div"), B = el("div");
    if (pod) {
      A.appendChild(el("div", { class: "sect-title" }, el("h2", { text: "Günün kalıbı" }), el("a", { class: "link", href: "#/kalip/" + pod.c.id, text: pod.c.title })));
      A.appendChild(el("div", { class: "quote-b" }, el("div", null, el("div", { class: "de-t", text: pod.it.de }), el("div", { text: pod.it.tr }), u.en(pod.it.en), pod.it.n ? el("div", { class: "n-t", text: pod.it.n }) : null),
        el("div", { class: "row" }, u.sayBtn(pod.it.de), u.sayBtn(pod.it.de, "", { rate: .6 }))));
    }
    B.appendChild(el("div", { class: "sect-title" }, el("h2", { text: "Beş dakikan varsa" })));
    B.appendChild(el("div", { class: "today" },
      due ? tile(u.icon("again"), due + " kelimeyi tekrar et", "Unutmadan hemen önceki an", "#/oyun/tekrar/all") : tile(u.icon("cards"), "Yeni kelimeler öğren", (DE.vocabLearned ? DE.vocabLearned() : 0) + " kelime biliyorsun", "#/kelimeler"),
      tile(u.icon("star"), "der, die, das hız oyunu", "Üst üste kaç tane bilirsin?", "#/oyun/artikel/all"),
      tile(u.icon("chat"), "Kalıp cümleler", "Sokakta gerçekten duyacakların", "#/kaliplar")));
    two.appendChild(A); two.appendChild(B); root.appendChild(two);

    /* ilk hafta bavulu */
    var pack = ["begruessung", "verstehen", "einkaufen", "behoerden", "wohnung", "notfall"].map(function (id) { return DE.phrases.filter(function (c) { return c.id === id; })[0]; }).filter(Boolean);
    if (pack.length) {
      var g = el("div", { class: "words-list" });
      pack.forEach(function (c) { g.appendChild(el("a", { href: "#/kalip/" + c.id, text: c.title })); });
      root.appendChild(el("section", { class: "full suit" }, el("div", null, el("h2", { text: "İlk haftanın bavulu" }), el("p", { text: "Almanya'ya indiğin gün lazım olacak cümleler." }), g)));
    }

    /* dolap */
    var W = DE.wardrobe, nxw = W.next(), n = W.done(), box = el("div", { class: "closet" });
    root.appendChild(el("div", { class: "sect-title" }, el("h2", { text: "Herr Lang'ın dolabı" }),
      el("span", { class: "muted", text: nxw ? nxw.tr + " için " + (nxw.at - n) + " ders kaldı" : "Dolap tamam!" })));
    W.list.forEach(function (w) {
      var open = n >= w.at, b = el("button", { type: "button", class: W.now() === w.id ? "on" : "", disabled: !open, "aria-pressed": open ? String(W.now() === w.id) : null, onclick: function () {
        W.set(w.id); [].forEach.call(box.children, function (c) { c.classList.remove("on"); c.setAttribute("aria-pressed", "false"); });
        if (W.now() === w.id) { b.classList.add("on"); b.setAttribute("aria-pressed", "true"); TTS.speak(w.de, { recOnly: true }); }
      } }, el("span", { html: W.icon(w.id) }), el("b", { text: w.de }), el("span", { class: "small", text: open ? w.tr : w.at + ". derste" }));
      box.appendChild(b);
    });
    root.appendChild(box);

    root.appendChild(el("div", { class: "sect-title" }, el("h2", { text: "Nereye kadar geldin?" })));
    var lv = el("div", { class: "lv-rows" });
    DE.levels.forEach(function (x) {
      var pr = P.levelProgress(x.id);
      lv.appendChild(el("a", { href: "#/gramer/" + x.id, "aria-label": u.lvName(x) + ": " + pr.done + " / " + pr.tot + " ders" }, u.lvl(x), el("div", { class: "bar" }, el("i", { style: "width:" + pr.pct + "%;background:" + x.color })), el("span", { class: "muted", text: pr.done + " / " + pr.tot })));
    });
    root.appendChild(lv);
  }
  function tile(ic, title, sub, href) {
    return el("a", { class: "tile", href: href }, el("span", { class: "emo", html: ic }), el("span", { class: "grow" }, el("b", { text: title }), el("span", { class: "small muted", text: sub })));
  }

  /* ---------- sınavlar ---------- */
  function examDef(id) {
    var un = DE.units.filter(function (x) { return x.id === id; })[0], m = id.match(/^seviye-(\w+)$/), ls = [];
    if (un) return { id: id, title: un.title, sub: un.level + " ünite sınavı", lessons: P.lessonsOf(un), all: un.lessons.length };
    if (m) { DE.units.forEach(function (x) { if (x.level === m[1]) ls = ls.concat(P.lessonsOf(x)); }); return { id: id, title: m[1] + " seviye sonu sınavı", sub: "Seviyedeki tüm konular", lessons: ls, all: ls.length }; }
    if (id === "karisik") { ls = P.allLessonIds().filter(P.lessonDone).map(function (x) { return DE.lessons[x]; }).filter(Boolean); return { id: id, title: "Karışık tekrar sınavı", sub: "Bitirdiğin tüm derslerden", lessons: ls, all: ls.length }; }
    return null;
  }
  function bestChip(id) { var e = S.exams[id]; return e ? el("span", { class: "chip" + (e.best >= 70 ? " good" : ""), text: "En iyi %" + e.best }) : null; }
  function viewExams(root) {
    var all = DE.units.length + DE.levels.length, won = 0; for (var k in S.exams) if (S.exams[k].best >= 70 && k !== "karisik") won++;
    root.appendChild(u.head("Sınavlar", "Her ünitenin ve her seviyenin sonunda 50 soru. Geçtikçe Herr Lang diplomasına yaklaşır: " + won + " / " + all + ".", null, null,
      { p: won / all, goal: "🎓", label: won + " / " + all + " sınav geçildi" }));
    var doneN = P.allLessonIds().filter(P.lessonDone).length;
    if (doneN >= 3) root.appendChild(el("a", { class: "tile", href: "#/sinav/karisik" }, el("span", { class: "emo", html: u.icon("again") }),
      el("span", { class: "grow" }, el("b", { text: "Karışık tekrar sınavı" }), el("span", { class: "small muted", text: "Bitirdiğin " + doneN + " dersten 50 soru" })), bestChip("karisik")));
    DE.levels.forEach(function (lv) {
      root.appendChild(el("div", { class: "sect-title" }, el("h2", null, u.lvl(lv), u.lvName(lv))));
      var box = el("div", { class: "grid wide" });
      DE.units.forEach(function (un) {
        if (un.level !== lv.id) return;
        var d = un.lessons.filter(P.lessonDone).length;
        box.appendChild(el("a", { class: "tile", href: "#/sinav/" + un.id }, el("span", { class: "emo", html: u.icon("exam") }),
          el("span", { class: "grow" }, el("b", { text: un.title }), el("span", { class: "small muted", text: d + " / " + un.lessons.length + " ders bitti" })), bestChip(un.id)));
      });
      box.appendChild(el("a", { class: "tile", href: "#/sinav/seviye-" + lv.id }, el("span", { class: "emo", style: "background:" + lv.color + ";color:" + (lv.fg || "#F0EFE0"), html: u.icon("flag") }),
        el("span", { class: "grow" }, el("b", { text: lv.id + " seviye sonu sınavı" }), el("span", { class: "small muted", text: "Seviyedeki tüm konulardan" })), bestChip("seviye-" + lv.id)));
      root.appendChild(box);
    });
  }
  function viewExam(root, id) {
    var d = examDef(id);
    if (!d) { DE.router.go("/sinavlar"); return; }
    var e = S.exams[id];
    root.appendChild(u.head(d.title, d.sub, "/sinavlar", "Sınavlar", { p: e ? e.best / 100 : 0, goal: "🎓", compact: true, label: e ? "En iyi sonuç %" + e.best : "Henüz girilmedi" }));
    if (!d.lessons.length) { root.appendChild(el("div", { class: "empty", text: id === "karisik" ? "Önce birkaç dersi bitirmelisin." : "Bu sınavın dersleri henüz yüklenmedi." })); return; }
    root.appendChild(el("div", { class: "kpis" },
      el("div", { class: "kpi" }, el("b", { text: "50" }), el("span", { text: "soru" })),
      el("div", { class: "kpi" }, el("b", { text: "%70" }), el("span", { text: "geçme notu" })),
      el("div", { class: "kpi" }, el("b", { text: e ? "%" + e.best : "?" }), el("span", { text: e ? "en iyi (" + e.tries + " deneme)" : "henüz girilmedi" }))));
    var parts = el("table", { class: "sec-tbl" });
    [["Çoktan seçmeli", 18], ["Boşluk doldurma", 12], ["Doğru / Yanlış", 8], ["Cümle kurma", 5], ["Eşleştirme", 2], ["Dinleme", 5]].forEach(function (p, i) {
      parts.appendChild(el("tr", null, el("td", { text: "Bölüm " + (i + 1) + ": " + p[0] }), el("td", { text: p[1] + " soru" })));
    });
    root.appendChild(el("div", { class: "card stack", style: "margin-top:12px" }, el("h3", { text: "Sınavın yapısı" }), parts,
      el("p", { class: "small muted", text: "Sınav sırasında doğru/yanlış gösterilmez; bitirmeden önce „Önceki“ tuşuyla dönüp cevabını değiştirebilirsin. Sonunda bölüm bölüm sonucunu, yanlışlarının açıklamalarını ve tekrar etmen gereken konuları görürsün. Sorular her denemede yeniden karılır." })));
    if (e && (e.wrong || e.last === 100)) {
      var wr = e.wrong || [];
      var when = e.t ? new Date(e.t).toLocaleDateString("tr-TR", { day: "numeric", month: "long" }) : "";
      var wd = el("details", { class: "acc", open: "", style: "margin-top:12px" },
        el("summary", { text: wr.length ? "Son denemedeki yanlışların (" + wr.length + ")" : "Son denemede yanlışın yok" }),
        el("p", { class: "small muted", text: "Son deneme" + (when ? ", " + when : "") + ": %" + e.last + "." }));
      if (wr.length) wd.appendChild(Quiz.revList(wr));
      root.appendChild(wd);
    }
    var ls = el("div", { class: "stack gap-s" });
    d.lessons.forEach(function (l) { ls.appendChild(el("a", { class: "lesson-row", href: "#/ders/" + l.id }, el("span", { class: "num" + (P.lessonDone(l.id) ? " done" : ""), html: P.lessonDone(l.id) ? u.icon("check") : "" }), el("span", { class: "grow", text: l.title }), u.lvl(P.levelOf(l.level)))); });
    var det = el("details", { class: "acc", style: "margin-top:12px" }, el("summary", { text: "Kapsanan konular (" + d.lessons.length + ")" }), ls);
    if (d.lessons.length <= 6) det.setAttribute("open", "");
    root.appendChild(det);
    function start() {
      Quiz.run(root, Quiz.buildExam(d.lessons, 50), { mode: "exam", exit: "/sinav/" + id, retry: start, pass: 70,
        onDone: function (r) {
          var x = S.exams[id] || { best: 0, tries: 0 };
          x.best = Math.max(x.best, r.pct); x.last = r.pct; x.tries++; x.t = Date.now(); if (r.wrong.length) x.wrong = r.wrong; else delete x.wrong; S.exams[id] = x; DE.save();
          if (r.pass) u.celebrate();
          return [];
        } });
    }
    root.appendChild(el("div", { style: "margin-top:18px" }, el("button", { type: "button", class: "btn gold block", text: e ? "Sınava tekrar gir" : "Sınava başla", onclick: start })));
  }

  /* ---------- ayarlar ---------- */
  function seg(opts, cur, on) {
    var s = el("div", { class: "seg" });
    opts.forEach(function (o) {
      s.appendChild(el("button", { type: "button", class: o[0] === cur ? "on" : "", text: o[1], onclick: function () { [].forEach.call(s.children, function (b) { b.classList.remove("on"); }); this.classList.add("on"); on(o[0]); } }));
    });
    return s;
  }
  function field(label, ctl, help) { return el("div", { class: "field" }, el("label", { text: label }), ctl, help ? el("div", { class: "small muted", text: help }) : null); }
  function viewSettings(root) {
    root.appendChild(u.head("Ayarlar", "Görünüm, ses, eşitleme ve yedekleme.", null, null, { compact: true, p: .35, label: "Herr Lang" }));
    var st = S.settings, done = P.allLessonIds().filter(P.lessonDone).length;
    root.appendChild(el("div", { class: "kpis" },
      el("div", { class: "kpi" }, el("b", { text: done + " / " + P.allLessonIds().length }), el("span", { text: "ders tamamlandı" })),
      el("div", { class: "kpi" }, el("b", { text: DE.vocabLearned ? DE.vocabLearned() : 0 }), el("span", { text: "kelime öğrenildi" })),
      el("div", { class: "kpi" }, el("b", { text: (S.streak.best || 0) + " gün" }), el("span", { text: "en uzun seri" }))));

    var card = el("div", { class: "card stack gap-l", style: "margin-top:14px" });
    card.appendChild(field("Tema", seg([["auto", "Otomatik"], ["light", "Açık"], ["dark", "Koyu"]], st.theme, function (v) { st.theme = v; DE.save(); P.applyTheme(); })));
    card.appendChild(field("Günlük hedef", seg([[20, "Rahat, 20 XP"], [40, "Düzenli, 40 XP"], [80, "Yoğun, 80 XP"]], S.goal, function (v) { S.goal = v; DE.save(); P.refreshStats(); })));
    card.appendChild(field("Okuma hızı", seg([[0.75, "Yavaş"], [0.95, "Normal"], [1.1, "Hızlı"]], st.rate, function (v) { st.rate = v; DE.save(); TTS.speak("Guten Tag! Wie geht es Ihnen?"); })));
    var sel = el("select", { class: "inp" }, el("option", { value: "", text: "Kayıtlı erkek ses (önerilen)" }));
    if (TTS.voices.length) { var od = el("option", { value: "@device", text: "Cihaz sesi (otomatik)" }); if (st.voice === "@device") od.selected = true; sel.appendChild(od); }
    TTS.voices.forEach(function (v) { var o = el("option", { value: v.name, text: "Cihaz: " + v.name + " (" + v.lang + ")" }); if (v.name === st.voice) o.selected = true; sel.appendChild(o); });
    sel.addEventListener("change", function () { st.voice = sel.value; DE.save(); TTS.speak("Hallo! So klingt meine Stimme."); });
    card.appendChild(field("Almanca ses", el("div", { class: "row" }, el("div", { class: "grow" }, sel), u.sayBtn("Hallo! Schön, dass du Deutsch lernst.")),
      "Kayıtlı ses, gerçek bir Alman konuşmacının kayıtlarından üretilmiş, sakin ve anlaşılır bir erkek sestir; her cihazda aynı duyulur. Bir cümleyi ilk dinleyişte internet gerekir, sonrasında çevrimdışı da çalar. (Ses: Piper „pavoque“, PAVOQUE derlemi · DFKI, CC BY-NC-SA 4.0)"));
    card.appendChild(field("Konuşma alıştırmaları", el("div", { class: "note " + (DE.Speech.ok ? "tip" : "warn"), text: DE.Speech.ok ? "Mikrofonla telaffuz kontrolü bu tarayıcıda çalışıyor. İlk kullanımda mikrofon izni istenir." : "Bu tarayıcı konuşma tanımayı desteklemiyor. Chrome veya Edge kullanırsan telaffuzun otomatik değerlendirilir; şimdilik kendin değerlendirebilirsin." })));
    card.appendChild(field("İngilizce karşılıklar", seg([[true, "Açık"], [false, "Kapalı"]], st.en !== false, function (v) { st.en = v; DE.save(); }),
      "Kelimelerin ve kalıp cümlelerin altında, Türkçesinin yanında İngilizce karşılığı da gösterilir. Almanca ile İngilizce akraba diller olduğu için (Haus – house, Wasser – water) ezberi kolaylaştırır."));
    card.appendChild(field("Ses efektleri ve havlama", seg([[true, "Açık"], [false, "Kapalı"]], !!st.sfx, function (v) { st.sfx = v; DE.save(); })));
    root.appendChild(card);

    var inst = el("div", { class: "card stack", style: "margin-top:14px" }, el("h3", { text: "Uygulama olarak kur" }),
      el("p", { class: "small muted", text: "Telefonda: tarayıcı menüsünden „Ana ekrana ekle“ / „Uygulamayı yükle“. Bilgisayarda: adres çubuğundaki yükle simgesi. Kurulduktan sonra internetsiz de açılır." }));
    if (DE.installEvt) inst.appendChild(el("button", { type: "button", class: "btn", text: "Şimdi yükle", onclick: function () { DE.installEvt.prompt(); DE.installEvt = null; this.remove(); } }));
    root.appendChild(inst);

    /* Cihazlar arası eşitleme (js/sync.js) */
    var Sy = DE.sync;
    if (Sy && Sy.state.ready) {
      var box = el("div", { class: "stack" }), sc = el("div", { class: "card stack", style: "margin-top:14px" }, el("h3", { text: "Cihazlar arası eşitleme" }), box);
      var draw = function () {
        var s = Sy.state; box.innerHTML = "";
        if (s.user) {
          box.appendChild(el("p", { class: "small", text: "Giriş yapıldı: " + (s.user.email || s.user.name || "Google hesabı") }));
          box.appendChild(el("p", { class: "small muted", text: s.busy ? "Eşitleniyor…" : s.last ? "Son eşitleme: " + new Date(s.last).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }) + ". İlerlemen bu hesapla girdiğin her cihazda aynı." : "İlerlemen bu hesapla girdiğin her cihazda aynı olur." }));
          box.appendChild(el("div", { class: "row wrap" },
            el("button", { type: "button", class: "btn ghost", text: "Şimdi eşitle", onclick: function () { Sy.now(); } }),
            el("button", { type: "button", class: "btn ghost", text: "Çıkış yap", onclick: function () { Sy.signOut(); } })));
        } else {
          box.appendChild(el("p", { class: "small muted", text: "Google hesabınla giriş yap; telefonda ve bilgisayarda ilerlemen (XP, dersler, kelimeler, sınavlar, favoriler) aynı olsun. Verin yalnızca senin hesabınla okunabilir." }));
          var b = el("button", { type: "button", class: "btn", text: s.loaded ? "Google ile giriş yap" : "Hazırlanıyor…", onclick: function () { Sy.signIn(); } });
          if (!s.loaded) b.disabled = true;
          box.appendChild(b);
        }
        if (s.err) box.appendChild(el("div", { class: "note warn", text: s.err }));
      };
      draw(); DE.router.onLeave(Sy.on(draw));
      Sy.prepare().catch(function () { /* hata kutuda gösterilir */ });
      root.appendChild(sc);
    }

    var file = el("input", { type: "file", accept: "application/json,.json", class: "hide" });
    file.addEventListener("change", function () {
      var f = file.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try { var o = JSON.parse(rd.result); if (!o || o.v !== 1) throw new Error("x"); DE.replaceState(o); P.applyTheme(); u.toast("İlerleme yüklendi"); DE.router.render(); }
        catch (e) { alert("Bu dosya geçerli bir Almanca yedeği değil."); }
      };
      rd.readAsText(f);
    });
    root.appendChild(el("div", { class: "card stack", style: "margin-top:14px" }, el("h3", { text: "Yedekleme ve cihaz değiştirme" }),
      el("p", { class: "small muted", text: "İlerlemen bu cihazda saklanır. Başka cihaza taşımak için buradan dışa aktar, diğer cihazda içe aktar." }),
      el("div", { class: "row wrap" },
        el("button", { type: "button", class: "btn ghost", text: "Dışa aktar", onclick: function () {
          var a = el("a", { href: URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })), download: "almanca-ilerleme-" + u.dayStr() + ".json" });
          document.body.appendChild(a); a.click(); a.remove();
        } }),
        el("button", { type: "button", class: "btn ghost", text: "İçe aktar", onclick: function () { file.click(); } }), file,
        el("button", { type: "button", class: "btn ghost", style: "color:var(--red)", text: "İlerlemeyi sıfırla", onclick: function () {
          if (confirm("Tüm ilerlemen (XP, dersler, kelimeler, sınavlar) silinecek. Emin misin?")) { DE.resetState(); P.applyTheme(); DE.router.render(); }
        } }))));
  }

  var R = DE.router;
  R.route(/^\/$/, viewHome, "home");
  R.route(/^\/sinavlar$/, viewExams, "sinavlar");
  R.route(/^\/sinav\/([\w-]+)$/, viewExam, "sinavlar");
  R.route(/^\/ayarlar$/, viewSettings, "ayarlar");
})();
