/* Gramer: seviye/ünite listesi ve ders sayfası (Öğren · Dinle · Konuş · Yaz · Test) */
(function () {
  "use strict";
  var DE = window.DE, u = DE.u, el = u.el, P = DE.prog, Quiz = DE.Quiz, S = DE.S;
  var curLevel = null;

  /* Bütün gramer tek bir hat: seviyeler bölge, üniteler hat parçası, dersler durak */
  function viewGrammar(root, want) {
    var ids = P.allLessonIds(), doneN = ids.filter(P.lessonDone).length, nx = P.nextLesson(), un0 = nx && P.unitOf(nx);
    root.appendChild(u.head("Gramer", "A0'dan C1'e tek bir hat, " + ids.length + " durak. Herr Lang şimdiye kadar " + doneN + " durak uzadı.", null, null, { p: doneN / ids.length, goal: "🏁", label: doneN + " / " + ids.length + " ders bitti" }));
    if (want) curLevel = want;
    if (!curLevel) curLevel = un0 ? un0.level : "A0";
    var pick = el("div", { class: "lv-pick", role: "group", "aria-label": "Seviye seç" }), body = el("div", { class: "line-w" }), btns = {};
    DE.levels.forEach(function (lv) {
      btns[lv.id] = el("button", { type: "button", style: "background:" + lv.color + ";color:" + (lv.fg || "#F0EFE0"), text: lv.id, onclick: function () { curLevel = lv.id; paint(true); } });
      pick.appendChild(btns[lv.id]);
    });
    root.appendChild(pick); root.appendChild(body); paint(false);

    function paint(anim) {
      var lv = P.levelOf(curLevel), pr = P.levelProgress(lv.id);
      for (var k in btns) { btns[k].classList.toggle("on", k === lv.id); btns[k].setAttribute("aria-pressed", String(k === lv.id)); }
      if (btns[lv.id] && pick.scrollWidth > pick.clientWidth) pick.scrollLeft = btns[lv.id].offsetLeft - 60;
      body.innerHTML = "";
      var line = el("div", { class: "line" + (anim ? " stage-in" : ""), style: "--ln:" + lv.color });
      line.appendChild(el("div", { class: "lv-info" }, el("h2", { text: u.lvName(lv) }), el("p", { class: "muted", text: lv.desc + " " + pr.done + " / " + pr.tot + " durak geçildi." })));
      DE.units.forEach(function (un) {
        if (un.level !== lv.id) return;
        var ex = S.exams[un.id], box = el("div", { class: "unit" }, el("h3", { text: un.title }));
        un.lessons.forEach(function (id, i) {
          var l = DE.lessons[id];
          if (!l) { box.appendChild(el("div", { class: "lesson-row muted" }, el("span", { class: "num", text: i + 1 }), el("span", { class: "grow", text: "Bu ders hazırlanıyor…" }))); return; }
          var done = P.lessonDone(id), p = P.lp(id), dots = el("span", { class: "dots", title: P.stepsDone(id) + " / 5 adım" });
          P.STEPS.forEach(function (s) { dots.appendChild(el("i", { class: (s[0] === "quiz" ? (p.quiz || 0) >= 70 : p[s[0]]) ? "on" : "" })); });
          box.appendChild(el("a", { class: "lesson-row" + (id === nx ? " now" : ""), href: "#/ders/" + id },
            done ? el("span", { class: "num done", style: "color:" + (lv.fg || "#F0EFE0"), html: u.icon("check") }) : el("span", { class: "num", text: i + 1 }),
            el("span", { class: "grow" }, el("b", { text: l.title }), id === nx ? el("span", { class: "here", text: "Buradasın" }) : null, el("div", { class: "small muted", text: l.summary })), dots));
        });
        box.appendChild(el("a", { class: "exam-row", href: "#/sinav/" + un.id }, el("span", { class: "num", html: u.icon("flag") }), el("span", { class: "grow", text: "Ünite sınavı, 50 soru" }),
          ex ? el("span", { class: "chip" + (ex.best >= 70 ? " good" : ""), text: "En iyi %" + ex.best }) : null));
        line.appendChild(box);
      });
      var lx = S.exams["seviye-" + lv.id];
      line.appendChild(el("a", { class: "exam-row last", href: "#/sinav/seviye-" + lv.id }, el("span", { class: "num", html: u.icon("flag") }),
        el("span", { class: "grow", text: "Son durak: " + lv.id + " seviye sınavı" }), lx ? el("span", { class: "chip", text: "En iyi %" + lx.best }) : null));
      body.appendChild(line);
    }
  }

  function renderSections(secs) {
    var box = el("div", { class: "lesson-body" });
    (secs || []).forEach(function (s) {
      if (s.k === "p") box.appendChild(el("p", { html: u.fmt(s.t) }));
      else if (s.k === "h") box.appendChild(el("h3", { text: s.t }));
      else if (s.k === "tip" || s.k === "warn" || s.k === "rule") box.appendChild(el("div", { class: "note " + s.k, html: u.fmt(s.t) }));
      else if (s.k === "table") {
        var t = el("table", { class: "tbl" });
        if (s.h) { var hr = el("tr"); s.h.forEach(function (c) { hr.appendChild(el("th", { text: c })); }); t.appendChild(el("thead", null, hr)); }
        var tb = el("tbody");
        (s.r || []).forEach(function (r) { var tr = el("tr"); r.forEach(function (c) { tr.appendChild(el("td", { html: u.fmt(c) })); }); tb.appendChild(tr); });
        t.appendChild(tb); box.appendChild(el("div", { class: "tbl-wrap" }, t));
      } else if (s.k === "ex") {
        var lst = el("div", { class: "ex-list" });
        (s.items || []).forEach(function (x) { lst.appendChild(el("div", { class: "ex" }, u.sayBtn(x[0], "small"), el("div", { class: "grow" }, el("div", { class: "de-t", text: x[0] }), el("div", { class: "tr-t", text: x[1] })))); });
        box.appendChild(lst);
      } else if (s.k === "dialog" && s.lines && s.lines.length) box.appendChild(Quiz.dialogEl(s.lines, { title: s.title }));
    });
    return box;
  }

  function pickQuiz(l) {
    var by = {}, out = [], want = [["mc", 4], ["fill", 2], ["tf", 2], ["order", 1], ["match", 1]];
    (l.questions || []).forEach(function (q) { (by[q.t] = by[q.t] || []).push(q); });
    want.forEach(function (w) { out = out.concat(u.sample(by[w[0]] || [], w[1])); });
    return out;
  }

  function viewLesson(root, id) {
    var l = DE.lessons[id];
    if (!l) { root.appendChild(u.head("Ders bulunamadı", "Bu ders henüz yüklenmemiş olabilir.", "/gramer", "Gramer")); return; }
    var lv = P.levelOf(l.level), un = P.unitOf(id), ids = P.allLessonIds(), pos = ids.indexOf(id);
    var nextId = null; for (var k = pos + 1; k < ids.length; k++) if (DE.lessons[ids[k]]) { nextId = ids[k]; break; }
    var band = el("div", { class: "band" }, el("div", { class: "band-in" },
      el("a", { class: "back", href: "#/gramer/" + l.level, html: u.icon("back") + "Gramer" }), u.title(l.title),
      el("div", { class: "row wrap" }, u.lvl(lv), el("span", { text: (l.titleDe ? l.titleDe + ", " : "") + (l.minutes || 10) + " dakika" }))));
    root.appendChild(band);
    var tabs = el("div", { class: "steps" }), lane = el("div", { class: "read-lane" }), tabsW = el("div", { class: "steps-w" }, tabs, lane), body = el("div"), btns = {}, cur = null, reader = null;
    P.STEPS.forEach(function (s) {
      btns[s[0]] = el("button", { type: "button", onclick: function () { setTab(s[0]); } }, el("span", { class: "e", html: u.icon(s[2]) }), el("span", { text: s[1] }));
      tabs.appendChild(btns[s[0]]);
    });
    root.appendChild(tabsW); root.appendChild(body);
    /* Okurken Herr Lang sayfayla birlikte uzar */
    function onScroll() {
      if (!reader) return;
      var r = body.getBoundingClientRect(), top = tabsW.offsetHeight + 60, room = r.height - (window.innerHeight - top);
      reader.set(room <= 0 ? 1 : Math.max(0, Math.min(1, (top - r.top) / room)));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    DE.router.onLeave(function () { window.removeEventListener("scroll", onScroll); });
    function paintTabs() {
      var p = P.lp(id);
      P.STEPS.forEach(function (s) { var d = s[0] === "quiz" ? (p.quiz || 0) >= 70 : p[s[0]]; btns[s[0]].className = (d ? "done " : "") + (cur === s[0] ? "on" : ""); });
    }
    function nextBtn(k, label) { return el("button", { type: "button", class: "btn block", text: label, onclick: function () { setTab(k); } }); }
    function stepDone(k) { var first = !P.lp(id)[k]; P.setStep(id, k); if (first) P.addXP(10); paintTabs(); }
    function runStep(k, qs, nextK, nextLabel) {
      Quiz.run(body, qs, { exit: "/ders/" + id, retry: function () { setTab(k); },
        onDone: function () { stepDone(k); return [nextBtn(nextK, nextLabel)]; } });
    }
    function setTab(k) {
      cur = k; DE.TTS.stop(); DE.Speech.stop(); body.innerHTML = ""; paintTabs();
      lane.innerHTML = ""; reader = null; lane.classList.toggle("hide", k !== "learn"); band.classList.toggle("slim", k !== "learn");
      if (k === "learn") {
        reader = DE.dog({ p: 0, goal: "brezel", label: "Okuma ilerlemesi" }); reader.classList.add("main"); reader.addEventListener("click", function () { this.bark(); u.woof(); }); lane.appendChild(reader);
        body.appendChild(renderSections(l.sections));
        body.appendChild(el("div", { class: "lesson-next" }, el("button", { type: "button", class: "btn block", text: "Anladım, dinlemeye geç", onclick: function () { stepDone("learn"); setTab("listen"); } })));
      } else if (k === "listen") {
        var qs = [], li = l.listening || {};
        if (li.dialog && li.dialog.lines) (li.dialog.qs || []).forEach(function (q) { qs.push({ t: "dlg", lines: li.dialog.lines, q: q.q, o: q.o, a: q.a }); });
        (li.dictation || []).forEach(function (d) { qs.push({ t: "listen", de: d[0], tr: d[1] }); });
        runStep("listen", qs, "speak", "Sıradaki: konuşma");
      } else if (k === "speak") {
        var sp = l.speaking || {}, q2 = (sp.repeat || []).map(function (d) { return { t: "speak", de: d[0], tr: d[1] }; });
        if (sp.task) q2.push({ t: "free", mode: "speak", prompt: sp.task.prompt, sample: sp.task.sample });
        runStep("speak", q2, "write", "Sıradaki: yazma");
      } else if (k === "write") {
        var wr = l.writing || {}, q3 = (wr.translate || []).map(function (d) { return { t: "tr", q: d[0], a: d.slice(1) }; });
        if (wr.task) q3.push({ t: "free", mode: "write", prompt: wr.task.prompt, sample: wr.task.sample, keys: wr.task.keys });
        runStep("write", q3, "quiz", "Son adım: test");
      } else if (k === "quiz") {
        Quiz.run(body, pickQuiz(l), { exit: "/ders/" + id, retry: function () { setTab("quiz"); },
          onDone: function (r) {
            var was = P.lessonDone(id); P.setStep(id, "quiz", r.pct); paintTabs();
            var out = [];
            if (r.pass && !was) {
              P.addXP(20); u.celebrate();
              var w = DE.wardrobe.justUnlocked();
              if (w) { DE.wardrobe.set(w.id); out.push(el("div", { class: "gift" }, el("span", { html: DE.wardrobe.icon(w.id) }), el("span", null, el("b", { text: "Herr Lang'a yeni bir şey geldi: " + w.de }), el("div", { text: w.tr + " artık üzerinde. Dolabı ana sayfada." })))); }
            }
            if (r.pass) {
              var allDone = un && un.lessons.every(function (x) { return !DE.lessons[x] || P.lessonDone(x); });
              if (allDone) out.push(el("a", { class: "btn gold block", href: "#/sinav/" + un.id, text: "Ünite tamam! 50 soruluk sınava gir" }));
              if (nextId) out.push(el("a", { class: "btn block", href: "#/ders/" + nextId, text: "Sonraki ders: " + DE.lessons[nextId].title }));
            } else out.push(el("button", { type: "button", class: "btn block", text: "Konuyu tekrar oku", onclick: function () { setTab("learn"); } }));
            return out;
          } });
      }
      window.scrollTo(0, 0);
    }
    var p = P.lp(id), start = "learn";
    if (!P.lessonDone(id)) for (var i = 0; i < P.STEPS.length; i++) { var s = P.STEPS[i][0]; if (!(s === "quiz" ? (p.quiz || 0) >= 70 : p[s])) { start = s; break; } }
    setTab(start);
  }

  DE.router.route(/^\/gramer(?:\/(\w+))?$/, viewGrammar, "gramer");
  DE.router.route(/^\/ders\/([\w-]+)$/, viewLesson, "gramer");
})();
