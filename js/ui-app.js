/* Ana sayfa, sınavlar ve ayarlar */
(function () {
  "use strict";
  var DE = window.DE, u = DE.u, el = u.el, P = DE.prog, Quiz = DE.Quiz, S = DE.S, TTS = DE.TTS;

  /* ---------- ana sayfa ---------- */
  function viewHome(root) {
    var nx = P.nextLesson(), l = nx && DE.lessons[nx], started = S.xp > 0;
    root.appendChild(el("div", { class: "hero stack" },
      el("h1", { text: started ? "Willkommen zurück! 👋" : "Hallo! Almancaya hoş geldin 👋" }),
      el("p", { text: started ? "Kaldığın yerden devam edelim. Her gün biraz, düzenli olarak — en iyi yöntem bu." : "A0'dan C1'e gramer, anadili konuşurların kalıp cümleleri ve resimli kelimeler. İlk dersle başlayalım." }),
      l ? el("div", null, el("a", { class: "btn", href: "#/ders/" + nx, text: (P.stepsDone(nx) ? "Devam et: " : "Başla: ") + l.title + " →" })) : el("div", null, el("a", { class: "btn", href: "#/sinavlar", text: "Tüm dersler tamam — sınavlara göz at →" }))));
    root.appendChild(el("div", { class: "kpis", style: "margin-top:14px" },
      el("div", { class: "card flat kpi" }, el("b", null, "🔥 ", el("span", { "data-stat": "streak" })), el("span", { text: "günlük seri" })),
      el("div", { class: "card flat kpi" }, el("b", null, "⭐ ", el("span", { "data-stat": "xp" })), el("span", { text: "toplam XP" })),
      el("div", { class: "card flat kpi" }, el("b", { "data-stat": "today" }), el("span", { text: "bugünkü hedef" }), el("div", { class: "bar", style: "margin-top:6px" }, el("i", { "data-goalbar": "1" })))));

    var pod = DE.phraseOfDay && DE.phraseOfDay();
    if (pod) {
      root.appendChild(el("div", { class: "sect-title" }, el("h2", { text: "Günün kalıbı" }), el("a", { class: "small muted", href: "#/kalip/" + pod.c.id, text: pod.c.title + " →" })));
      root.appendChild(DE.phraseEl(pod.it));
    }
    var due = DE.vocabDue ? DE.vocabDue() : 0;
    root.appendChild(el("div", { class: "sect-title" }, el("h2", { text: "Bugün ne yapalım?" })));
    root.appendChild(el("div", { class: "grid wide" },
      tile("📘", "Gramer", nx && l ? l.level + " · " + l.title : "Tüm seviyeler", "#/gramer"),
      tile("💬", "Kalıp Cümleler", "Gerçek hayatta duyacakların", "#/kaliplar"),
      tile("🧩", "Kelimeler", due ? due + " kelime tekrar bekliyor" : (DE.vocabLearned ? DE.vocabLearned() : 0) + " kelime öğrenildi", due ? "#/oyun/tekrar/all" : "#/kelimeler"),
      tile("📝", "Sınavlar", "50 soruluk ünite ve seviye sınavları", "#/sinavlar")));

    var pack = ["begruessung", "verstehen", "einkaufen", "behoerden", "wohnung", "notfall"].map(function (id) { return DE.phrases.filter(function (c) { return c.id === id; })[0]; }).filter(Boolean);
    if (pack.length) {
      root.appendChild(el("div", { class: "sect-title" }, el("h2", { text: "🧳 İlk hafta hayatta kalma paketi" })));
      var g = el("div", { class: "grid" });
      pack.forEach(function (c) { g.appendChild(el("a", { class: "card tap topic", href: "#/kalip/" + c.id }, el("span", { class: "emo", text: c.icon }), el("b", { text: c.title }))); });
      root.appendChild(g);
    }
    root.appendChild(el("div", { class: "sect-title" }, el("h2", { text: "Seviye ilerlemen" })));
    var lv = el("div", { class: "card flat stack" });
    DE.levels.forEach(function (x) {
      var pr = P.levelProgress(x.id);
      lv.appendChild(el("a", { class: "row", href: "#/gramer" }, el("span", { class: "chip lvl", style: "background:" + x.color, text: x.id }),
        el("div", { class: "bar grow" }, el("i", { style: "width:" + pr.pct + "%;background:" + x.color })), el("span", { class: "small muted", style: "min-width:3.2em;text-align:right", text: pr.done + "/" + pr.tot })));
    });
    root.appendChild(lv);
  }
  function tile(emo, title, sub, href) {
    return el("a", { class: "card tap tile", href: href }, el("span", { class: "emo", text: emo }), el("span", { class: "grow" }, el("b", { text: title }), el("div", { class: "small muted", text: sub })));
  }

  /* ---------- sınavlar ---------- */
  function examDef(id) {
    var un = DE.units.filter(function (x) { return x.id === id; })[0], m = id.match(/^seviye-(\w+)$/), ls = [];
    if (un) return { id: id, title: un.title, sub: un.level + " · Ünite sınavı", lessons: P.lessonsOf(un), all: un.lessons.length };
    if (m) { DE.units.forEach(function (x) { if (x.level === m[1]) ls = ls.concat(P.lessonsOf(x)); }); return { id: id, title: m[1] + " Seviye Sonu Sınavı", sub: "Seviyedeki tüm konular", lessons: ls, all: ls.length }; }
    if (id === "karisik") { ls = P.allLessonIds().filter(P.lessonDone).map(function (x) { return DE.lessons[x]; }).filter(Boolean); return { id: id, title: "Karışık Tekrar Sınavı", sub: "Bitirdiğin tüm derslerden", lessons: ls, all: ls.length }; }
    return null;
  }
  function bestChip(id) { var e = S.exams[id]; return e ? el("span", { class: "chip", style: e.best >= 70 ? "background:var(--ok-bg);border-color:transparent;color:var(--green)" : "", text: "En iyi: %" + e.best }) : el("span", { class: "muted small", text: "50 soru →" }); }
  function viewExams(root) {
    root.appendChild(u.head("Sınavlar", "Bağlantılı konular birleşir: her ünite ve her seviye için 50 soruluk sınav. Çoktan seçmeli, boşluk doldurma, doğru/yanlış, cümle kurma, eşleştirme ve dinleme bölümleri var."));
    var doneN = P.allLessonIds().filter(P.lessonDone).length;
    if (doneN >= 3) root.appendChild(el("a", { class: "card tap tile", href: "#/sinav/karisik" }, el("span", { class: "emo", text: "🎲" }),
      el("span", { class: "grow" }, el("b", { text: "Karışık Tekrar Sınavı" }), el("div", { class: "small muted", text: "Bitirdiğin " + doneN + " dersten 50 soru" })), bestChip("karisik")));
    DE.levels.forEach(function (lv) {
      root.appendChild(el("div", { class: "sect-title" }, el("h2", null, el("span", { class: "chip lvl", style: "background:" + lv.color + ";margin-right:8px", text: lv.id }), lv.name.split("· ")[1] || lv.name)));
      var box = el("div", { class: "stack gap-s" });
      DE.units.forEach(function (un) {
        if (un.level !== lv.id) return;
        var d = un.lessons.filter(P.lessonDone).length;
        box.appendChild(el("a", { class: "card flat tap tile", href: "#/sinav/" + un.id }, el("span", { class: "emo", text: "📝" }),
          el("span", { class: "grow" }, el("b", { text: un.title }), el("div", { class: "small muted", text: d + " / " + un.lessons.length + " ders tamamlandı" })), bestChip(un.id)));
      });
      box.appendChild(el("a", { class: "card flat tap tile", href: "#/sinav/seviye-" + lv.id }, el("span", { class: "emo", text: "🎓" }),
        el("span", { class: "grow" }, el("b", { text: lv.id + " Seviye Sonu Sınavı" }), el("div", { class: "small muted", text: "Seviyedeki tüm konulardan" })), bestChip("seviye-" + lv.id)));
      root.appendChild(box);
    });
  }
  function viewExam(root, id) {
    var d = examDef(id);
    if (!d) { DE.router.go("/sinavlar"); return; }
    root.appendChild(u.head(d.title, d.sub, "/sinavlar", "Sınavlar"));
    if (!d.lessons.length) { root.appendChild(el("div", { class: "empty", text: id === "karisik" ? "Önce birkaç dersi bitirmelisin." : "Bu sınavın dersleri henüz yüklenmedi." })); return; }
    var e = S.exams[id];
    root.appendChild(el("div", { class: "kpis" },
      el("div", { class: "card flat kpi" }, el("b", { text: "50" }), el("span", { text: "soru" })),
      el("div", { class: "card flat kpi" }, el("b", { text: "%70" }), el("span", { text: "geçme notu" })),
      el("div", { class: "card flat kpi" }, el("b", { text: e ? "%" + e.best : "—" }), el("span", { text: e ? "en iyi (" + e.tries + " deneme)" : "henüz girilmedi" }))));
    var parts = el("table", { class: "sec-tbl" });
    [["Çoktan seçmeli", 18], ["Boşluk doldurma", 12], ["Doğru / Yanlış", 8], ["Cümle kurma", 5], ["Eşleştirme", 2], ["Dinleme", 5]].forEach(function (p, i) {
      parts.appendChild(el("tr", null, el("td", { text: "Bölüm " + (i + 1) + " · " + p[0] }), el("td", { text: p[1] + " soru" })));
    });
    root.appendChild(el("div", { class: "card flat stack", style: "margin-top:12px" }, el("h3", { text: "Sınavın yapısı" }), parts,
      el("p", { class: "small muted", text: "Sınav sırasında doğru/yanlış gösterilmez. Sonunda bölüm bölüm sonucunu, yanlışlarının açıklamalarını ve tekrar etmen gereken konuları görürsün. Sorular her denemede yeniden karılır." })));
    var ls = el("div", { class: "stack gap-s" });
    d.lessons.forEach(function (l) { ls.appendChild(el("a", { class: "lesson-row", href: "#/ders/" + l.id }, el("span", { class: "num" + (P.lessonDone(l.id) ? " done" : ""), text: P.lessonDone(l.id) ? "✓" : "·" }), el("span", { class: "grow", text: l.title }), el("span", { class: "chip", text: l.level }))); });
    var det = el("details", { class: "acc", style: "margin-top:12px" }, el("summary", { text: "Kapsanan konular (" + d.lessons.length + ")" }), ls);
    if (d.lessons.length <= 6) det.setAttribute("open", "");
    root.appendChild(det);
    function start() {
      Quiz.run(root, Quiz.buildExam(d.lessons, 50), { mode: "exam", exit: "/sinav/" + id, retry: start, pass: 70,
        onDone: function (r) {
          var x = S.exams[id] || { best: 0, tries: 0 };
          x.best = Math.max(x.best, r.pct); x.last = r.pct; x.tries++; x.t = Date.now(); S.exams[id] = x; DE.save();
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
    root.appendChild(u.head("Ayarlar ve İlerleme", "Görünüm, ses ve yedekleme."));
    var st = S.settings, done = P.allLessonIds().filter(P.lessonDone).length;
    root.appendChild(el("div", { class: "kpis" },
      el("div", { class: "card flat kpi" }, el("b", { text: done + " / " + P.allLessonIds().length }), el("span", { text: "ders tamamlandı" })),
      el("div", { class: "card flat kpi" }, el("b", { text: DE.vocabLearned ? DE.vocabLearned() : 0 }), el("span", { text: "kelime öğrenildi" })),
      el("div", { class: "card flat kpi" }, el("b", { text: "🔥 " + (S.streak.best || 0) }), el("span", { text: "en uzun seri" }))));

    var card = el("div", { class: "card flat stack gap-l", style: "margin-top:14px" });
    card.appendChild(field("Tema", seg([["auto", "Otomatik"], ["light", "Açık"], ["dark", "Koyu"]], st.theme, function (v) { st.theme = v; DE.save(); P.applyTheme(); })));
    card.appendChild(field("Günlük hedef", seg([[20, "Rahat · 20 XP"], [40, "Düzenli · 40 XP"], [80, "Yoğun · 80 XP"]], S.goal, function (v) { S.goal = v; DE.save(); P.refreshStats(); })));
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
    card.appendChild(field("Ses efektleri", seg([[true, "Açık"], [false, "Kapalı"]], !!st.sfx, function (v) { st.sfx = v; DE.save(); })));
    root.appendChild(card);

    var inst = el("div", { class: "card flat stack", style: "margin-top:14px" }, el("h3", { text: "📱 Uygulama olarak kur" }),
      el("p", { class: "small muted", text: "Telefonda: tarayıcı menüsünden „Ana ekrana ekle“ / „Uygulamayı yükle“. Bilgisayarda: adres çubuğundaki yükle simgesi. Kurulduktan sonra internetsiz de açılır." }));
    if (DE.installEvt) inst.appendChild(el("button", { type: "button", class: "btn", text: "Şimdi yükle", onclick: function () { DE.installEvt.prompt(); DE.installEvt = null; this.remove(); } }));
    root.appendChild(inst);

    /* Cihazlar arası eşitleme (js/sync.js) */
    var Sy = DE.sync;
    if (Sy && Sy.state.ready) {
      var box = el("div", { class: "stack" }), sc = el("div", { class: "card flat stack", style: "margin-top:14px" }, el("h3", { text: "☁️ Cihazlar arası eşitleme" }), box);
      var draw = function () {
        var s = Sy.state; box.innerHTML = "";
        if (s.user) {
          box.appendChild(el("p", { class: "small", text: "Giriş yapıldı: " + (s.user.email || s.user.name || "Google hesabı") }));
          box.appendChild(el("p", { class: "small muted", text: s.busy ? "Eşitleniyor…" : s.last ? "Son eşitleme: " + new Date(s.last).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }) + " ✓ — ilerlemen bu hesapla girdiğin her cihazda aynı." : "İlerlemen bu hesapla girdiğin her cihazda aynı olur." }));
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
        try { var o = JSON.parse(rd.result); if (!o || o.v !== 1) throw new Error("x"); DE.replaceState(o); P.applyTheme(); u.toast("İlerleme yüklendi ✓"); DE.router.render(); }
        catch (e) { alert("Bu dosya geçerli bir Almanca yedeği değil."); }
      };
      rd.readAsText(f);
    });
    root.appendChild(el("div", { class: "card flat stack", style: "margin-top:14px" }, el("h3", { text: "💾 Yedekleme ve cihaz değiştirme" }),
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
