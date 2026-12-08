/* Gramer: seviye/ünite listesi ve ders sayfası (Öğren · Dinle · Konuş · Yaz · Test) */
(function () {
  "use strict";
  var DE = window.DE, u = DE.u, el = u.el, P = DE.prog, Quiz = DE.Quiz, S = DE.S;
  var openLevels = null;

  function viewGrammar(root) {
    root.appendChild(u.head("Gramer", "A0'dan C1'e adım adım. Her ders dinleme, konuşma ve yazmayla pekişir; her ünitenin sonunda 50 soruluk sınav var."));
    if (!openLevels) {
      openLevels = {}; var nx = P.nextLesson(), un = nx && P.unitOf(nx);
      openLevels[un ? un.level : "A0"] = true;
    }
    var list = el("div", { class: "stack" });
    DE.levels.forEach(function (lv) {
      var pr = P.levelProgress(lv.id), body = el("div", { class: openLevels[lv.id] ? "" : "hide" });
      var headBtn = el("button", { type: "button", class: "level-head", onclick: function () { openLevels[lv.id] = !body.classList.toggle("hide"); } },
        el("span", { class: "level-badge", style: "background:" + lv.color, text: lv.id }),
        el("span", { class: "grow" }, el("b", { text: lv.name }), el("div", { class: "small muted", text: lv.desc }),
          el("div", { class: "row", style: "margin-top:6px" }, el("div", { class: "bar grow" }, el("i", { style: "width:" + pr.pct + "%" })), el("span", { class: "small muted", text: pr.done + " / " + pr.tot }))));
      DE.units.forEach(function (un) {
        if (un.level !== lv.id) return;
        var ex = S.exams[un.id], box = el("div", { class: "unit" }, el("h3", null, el("span", { text: un.title })));
        un.lessons.forEach(function (id, i) {
          var l = DE.lessons[id];
          if (!l) { box.appendChild(el("div", { class: "lesson-row muted" }, el("span", { class: "num", text: i + 1 }), el("span", { class: "grow", text: "Bu ders hazırlanıyor…" }))); return; }
          var done = P.lessonDone(id), p = P.lp(id), dots = el("span", { class: "dots" });
          P.STEPS.forEach(function (s) { dots.appendChild(el("i", { class: (s[0] === "quiz" ? (p.quiz || 0) >= 70 : p[s[0]]) ? "on" : "" })); });
          box.appendChild(el("a", { class: "lesson-row", href: "#/ders/" + id },
            el("span", { class: "num" + (done ? " done" : ""), text: done ? "✓" : i + 1 }),
            el("span", { class: "grow" }, el("b", { text: l.title }), el("div", { class: "small muted", text: l.summary })), dots));
        });
        box.appendChild(el("a", { class: "exam-row", href: "#/sinav/" + un.id }, el("span", { text: "📝" }), el("span", { class: "grow", text: "Ünite sınavı · 50 soru" }),
          ex ? el("span", { class: "chip", text: "En iyi: %" + ex.best }) : el("span", { class: "muted small", text: "başla →" })));
        body.appendChild(box);
      });
      var lx = S.exams["seviye-" + lv.id];
      body.appendChild(el("div", { class: "unit" }, el("a", { class: "exam-row", style: "margin-top:0", href: "#/sinav/seviye-" + lv.id }, el("span", { text: "🎓" }),
        el("span", { class: "grow", text: lv.id + " seviye sonu sınavı · 50 soru" }), lx ? el("span", { class: "chip", text: "En iyi: %" + lx.best }) : el("span", { class: "muted small", text: "başla →" }))));
      list.appendChild(el("div", { class: "card level", style: "padding:0" }, headBtn, body));
    });
    root.appendChild(list);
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
    root.appendChild(el("div", { class: "page-head" },
      el("a", { class: "back", href: "#/gramer", html: u.icon("back") + "Gramer" }),
      el("div", { class: "row wrap" }, el("span", { class: "chip lvl", style: "background:" + lv.color, text: l.level }), un ? el("span", { class: "chip", text: un.title }) : null, el("span", { class: "chip", text: "⏱ " + (l.minutes || 10) + " dk" })),
      el("h1", { text: l.title }), el("p", { class: "muted", text: l.titleDe || "" })));
    var tabs = el("div", { class: "steps" }), body = el("div"), btns = {}, cur = null;
    P.STEPS.forEach(function (s) {
      btns[s[0]] = el("button", { type: "button", onclick: function () { setTab(s[0]); } }, el("span", { class: "e", text: s[2] }), el("span", { text: s[1] }));
      tabs.appendChild(btns[s[0]]);
    });
    root.appendChild(tabs); root.appendChild(body);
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
      if (k === "learn") {
        body.appendChild(renderSections(l.sections));
        body.appendChild(el("div", { style: "margin-top:22px" }, el("button", { type: "button", class: "btn block", text: "Anladım — dinlemeye geç 🎧", onclick: function () { stepDone("learn"); setTab("listen"); } })));
      } else if (k === "listen") {
        var qs = [], li = l.listening || {};
        if (li.dialog && li.dialog.lines) (li.dialog.qs || []).forEach(function (q) { qs.push({ t: "dlg", lines: li.dialog.lines, q: q.q, o: q.o, a: q.a }); });
        (li.dictation || []).forEach(function (d) { qs.push({ t: "listen", de: d[0], tr: d[1] }); });
        runStep("listen", qs, "speak", "Sıradaki: Konuşma 🗣️");
      } else if (k === "speak") {
        var sp = l.speaking || {}, q2 = (sp.repeat || []).map(function (d) { return { t: "speak", de: d[0], tr: d[1] }; });
        if (sp.task) q2.push({ t: "free", mode: "speak", prompt: sp.task.prompt, sample: sp.task.sample });
        runStep("speak", q2, "write", "Sıradaki: Yazma ✍️");
      } else if (k === "write") {
        var wr = l.writing || {}, q3 = (wr.translate || []).map(function (d) { return { t: "tr", q: d[0], a: d.slice(1) }; });
        if (wr.task) q3.push({ t: "free", mode: "write", prompt: wr.task.prompt, sample: wr.task.sample, keys: wr.task.keys });
        runStep("write", q3, "quiz", "Son adım: Test ✅");
      } else if (k === "quiz") {
        Quiz.run(body, pickQuiz(l), { exit: "/ders/" + id, retry: function () { setTab("quiz"); },
          onDone: function (r) {
            var was = P.lessonDone(id); P.setStep(id, "quiz", r.pct); paintTabs();
            if (r.pass && !was) { P.addXP(20); u.celebrate(); }
            var out = [];
            if (r.pass) {
              var allDone = un && un.lessons.every(function (x) { return !DE.lessons[x] || P.lessonDone(x); });
              if (allDone) out.push(el("a", { class: "btn gold block", href: "#/sinav/" + un.id, text: "Ünite tamam! 50 soruluk sınava gir 📝" }));
              if (nextId) out.push(el("a", { class: "btn block", href: "#/ders/" + nextId, text: "Sonraki ders: " + DE.lessons[nextId].title + " →" }));
            } else out.push(el("button", { type: "button", class: "btn block", text: "Konuyu tekrar oku 📖", onclick: function () { setTab("learn"); } }));
            return out;
          } });
      }
      window.scrollTo(0, 0);
    }
    var p = P.lp(id), start = "learn";
    if (!P.lessonDone(id)) for (var i = 0; i < P.STEPS.length; i++) { var s = P.STEPS[i][0]; if (!(s === "quiz" ? (p.quiz || 0) >= 70 : p[s])) { start = s; break; } }
    setTab(start);
  }

  DE.router.route(/^\/gramer$/, viewGrammar, "gramer");
  DE.router.route(/^\/ders\/([\w-]+)$/, viewLesson, "gramer");
})();
