/* Herr Lang: uygulamanın dackel'i. Gövdesi her ekranda bir ilerleme çubuğudur: p = 0..1 arttıkça uzar.
   DE.dog({ p, goal, label, big, compact, main }) -> öğe; öğe.set(p), .mood(ad), .bark(), .say(metin), .hop() */
(function () {
  "use strict";
  var DE = window.DE, u = DE.u, el = u.el, S = DE.S;
  var REAR = 24, HEAD = 60, MIN = 26, LONG = 78;          /* çizim birimi: sağrı, baş payı, en kısa gövde, rahat gövde */

  var BREZEL = '<svg class="brezel" viewBox="0 0 64 56" aria-hidden="true"><path d="M17 47 43 20c8-9 18-2 16 9-2 14-14 22-27 22S7 43 5 29C3 18 13 11 21 20l26 27"/><g><circle cx="13" cy="39" r="1.7"/><circle cx="26" cy="49" r="1.7"/><circle cx="40" cy="49" r="1.7"/><circle cx="52" cy="38" r="1.7"/><circle cx="55" cy="23" r="1.7"/><circle cx="9" cy="23" r="1.7"/></g></svg>';

  /* Dolap: bitirilen ders sayısıyla açılır */
  var WEAR = [
    { id: "atki", tr: "Atkı", de: "der Schal", at: 1 },
    { id: "gozluk", tr: "Gözlük", de: "die Brille", at: 4 },
    { id: "sapka", tr: "Şapka", de: "der Hut", at: 9 },
    { id: "kulaklik", tr: "Kulaklık", de: "der Kopfhörer", at: 20 },
    { id: "tac", tr: "Taç", de: "die Krone", at: 63 }
  ];
  var WEAR_SVG = {
    atki: '<g class="w-atki"><path class="a" d="M-7 29c6 6 15 8 23 6l1 8c-10 3-21 0-28-7z"/><path class="b" d="M-5 37c-2 8-4 14-9 20l9 3c4-7 6-13 7-20z"/></g>',
    gozluk: '<g class="w-goz"><circle cx="27" cy="13" r="6.6"/><path d="M20 12 6 10M33.500 13l4 1.500"/></g>',
    sapka: '<g class="w-sapka"><path class="c" d="M6 4C6-9 11-14 18-13c8 1 11 6 11 15z"/><path class="d" d="M6 1.500 29.500-.5 29.700 4 6 6z"/><path class="c" d="M-3 6c11 2 25 1 38-4l1 3.500C23 12 8 13-3 9.500z"/><path class="e" d="M9-1C3-9 2-17 5-23c5 5 8 12 8 21z"/></g>',
    kulaklik: '<g class="w-kul"><path d="M5 18C1-6 24-9 27 2"/><rect x="0" y="12" width="12" height="17" rx="6"/></g>',
    tac: '<g class="w-tac"><path d="M5 5 2-11l8 6 5-11 6 10 8-7-1 16z"/></g>'
  };

  function doneN() { return DE.prog.allLessonIds().filter(DE.prog.lessonDone).length; }
  function wearing() {
    var w = S.settings.wear, it = WEAR.filter(function (x) { return x.id === w; })[0];
    return it && doneN() >= it.at ? w : "";
  }

  function svg() {
    return '<svg aria-hidden="true"><g class="all">' +
      '<g class="rear"><path class="tail" d="M9 47C0 42-5 33-4 20"/><g class="leg l1"><path d="M11 52v26h14c0-4-3-6-6-6V52z"/></g></g>' +
      '<g class="leg l3 far"><path d="M25 52v26h13c0-4-3-6-6-6V52z"/></g>' +
      '<g class="front"><g class="leg l4 far"><path d="M1 52v26h13c0-4-3-6-6-6V52z"/></g></g>' +
      '<circle class="coat" cx="24" cy="48" r="17"/>' +
      '<g transform="translate(24 0)"><rect class="coat mid" x="0" y="31" width="1" height="34"/></g>' +
      '<g class="front"><circle class="coat" cx="0" cy="48" r="17"/>' +
        '<g class="leg l2"><path d="M-12 52v26h14c0-4-3-6-6-6V52z"/></g>' +
        '<g class="head"><path class="coat" d="M-14 46C-8 36-4 28 2 16 6 4 22-2 33 5l22 8c6 2 6 11-1 12l-24 4C22 33 18 45 14 56z"/>' +
          '<path class="point" d="M36 18c7 0 14-1 20-4 3 4 2 10-3 11l-20 3.500c-3-4-1-10 3-10.500z"/>' +
          '<path class="jaw" d="M30 27c6 1 12 0 17-2-1 6-8 9-15 8z"/>' +
          '<circle class="nose" cx="56" cy="14" r="4.200"/>' +
          '<g class="eye"><circle class="ew" cx="27" cy="13" r="3.900"/><circle class="ep" cx="28.200" cy="13.200" r="2.200"/></g><path class="lid" d="M23 13.500c2 2 6 2 8 0"/>' +
          '<g class="wear"></g>' +
          '<path class="ear" d="M15 8C3 8-3 22-2 36c1 8 11 8 13 0 2-9 9-13 10-20 0-5-2-8-6-8z"/>' +
        "</g></g></g></svg>";
  }

  function dog(o) {
    o = o || {};
    var n = el("div", { class: "dog" + (o.big ? " big" : "") + (o.compact ? " compact" : "") + (o.cls ? " " + o.cls : ""), html: svg() });
    if (o.label) { n.setAttribute("role", "img"); n.setAttribute("aria-label", o.label); }
    var goal = o.goal ? el("div", { class: "dog-goal", html: o.goal === "brezel" ? BREZEL : u.esc(o.goal) }) : null;
    if (goal) n.appendChild(goal);
    var all = n.querySelector(".all"), p = o.p || 0, bub = null, bubT = null, moodT = null, shown = false;

    function layout() {
      var w = n.clientWidth; if (!w) return;
      var k = parseFloat(getComputedStyle(n).getPropertyValue("--k")) || 1, gw = goal ? goal.offsetWidth : 0;
      var max = Math.max(MIN, (w - gw - 4) / k - REAR - HEAD), lo = Math.max(MIN, Math.min(LONG, max * .34)), len = lo + (max - lo) * Math.max(0, Math.min(1, p));
      all.setAttribute("transform", "scale(" + k + ")");
      n.style.setProperty("--len", len.toFixed(1));
      n.style.setProperty("--nose", ((REAR + len + 30) * k).toFixed(0) + "px");
      n.classList.toggle("far-right", (REAR + len) * k > w * .55);
      if (!shown) { shown = true; n.classList.add("still"); void n.offsetWidth; requestAnimationFrame(function () { n.classList.remove("still"); }); }
    }
    if (window.ResizeObserver) new ResizeObserver(layout).observe(n); else setTimeout(layout, 0);

    n.set = function (v) {
      var up = v > p; p = v; layout();
      if (up) { n.classList.add("walk"); setTimeout(function () { n.classList.remove("walk"); }, 700); }
      if (goal) n.classList.toggle("there", v >= 1);
    };
    if (goal && p >= 1) n.classList.add("there");
    n.mood = function (m, ms) {
      clearTimeout(moodT); n.classList.remove("happy", "sad");
      if (m) { void n.offsetWidth; n.classList.add(m); if (ms) moodT = setTimeout(function () { n.classList.remove(m); }, ms); }
    };
    n.say = function (t, ms) {
      if (bub) bub.remove(); clearTimeout(bubT);
      bub = el("div", { class: "dog-say", role: "status" }, t); n.appendChild(bub);
      bubT = setTimeout(function () { if (bub) bub.remove(); bub = null; }, ms || 2600);
    };
    n.bark = function () { n.classList.remove("bark"); void n.offsetWidth; n.classList.add("bark"); setTimeout(function () { n.classList.remove("bark"); }, 620); };
    n.stretch = function () {            /* dokununca bir an esner, sonra yerine döner */
      var keep = p; p = Math.min(1, p + .22); layout(); n.classList.add("walk");
      setTimeout(function () { p = keep; layout(); n.classList.remove("walk"); }, 520);
    };
    n.dress = function () { var w = wearing(); n.querySelector(".wear").innerHTML = w ? WEAR_SVG[w] : ""; n.classList.toggle("has-hat", w === "sapka" || w === "tac"); };
    n.dress();
    return n;
  }

  DE.dog = dog;
  DE.wardrobe = { list: WEAR, done: doneN, now: wearing,
    set: function (id) { S.settings.wear = wearing() === id ? "" : id; DE.saveQuiet(); [].forEach.call(document.querySelectorAll(".dog"), function (d) { if (d.dress) d.dress(); }); },
    icon: function (id) {
      var vb = { atki: "-18 22 46 46", gozluk: "3 -2 34 34", sapka: "-8 -27 48 48", kulaklik: "-10 -14 48 48", tac: "-4 -22 44 44" };
      return '<svg viewBox="' + vb[id] + '" aria-hidden="true">' + WEAR_SVG[id] + "</svg>"; },
    /* yeni açılan bir giysi var mı? (ders bitirme anında) */
    justUnlocked: function () { var n = doneN(); return WEAR.filter(function (w) { return w.at === n; })[0] || null; },
    next: function () { var n = doneN(); return WEAR.filter(function (w) { return w.at > n; })[0] || null; } };
})();
