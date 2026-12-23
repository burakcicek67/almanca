/* Cihazlar arası eşitleme: Google ile giriş + Firebase Realtime Database (kullanıcı başına tek kayıt: users/<uid>).
   İlerleme cihazda kalmaya devam eder; giriş yapılırsa buluttaki kopyayla ALAN ALAN birleştirilir
   (iki cihazda ayrı ayrı çalışılsa da XP toplanır, dersler ve kelimeler kaybolmaz).
   Veritabanı kuralı: herkes yalnızca kendi kaydını okur/yazar (users/$uid, auth.uid === $uid). */
(function () {
  "use strict";
  var DE = window.DE, S = DE.S;
  /* Firebase web uygulaması ayarları. Bu değerler gizli değildir (her Firebase web uygulamasında
     tarayıcıya açık gider); veriyi koruyan şey veritabanı güvenlik kurallarıdır. */
  var CFG = {
    apiKey: "AIzaSyDqRpQ8lqWhDMVr1vZt2WN4dmw_e2BxB8o",
    authDomain: "almanca-eba06.firebaseapp.com",
    databaseURL: "https://almanca-eba06-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "almanca-eba06",
    appId: "1:765987547223:web:59a34e9776226d39311b12"
  };
  var SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  var FLAG = "almanca.sync", BASE = "almanca.base.";
  var OFFLINE = "İnternet bağlantısı yok; bağlanınca kendiliğinden eşitlenir.";

  var st = { ready: !!CFG, loaded: false, loading: null, user: null, busy: false, last: 0, err: "" };
  var auth = null, db = null, unsub = null, timer = null, slow = null, again = false, pendingReplace = false, remote = null, subs = [];
  function emit() { subs.forEach(function (f) { try { f(st); } catch (e) { /* yok say */ } }); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* depolama kapalı */ } }

  /* ---------- birleştirme ---------- */
  function blank() { return { xp: 0, streak: { last: "", count: 0, best: 0 }, daily: { date: "", xp: 0 }, goal: 40, lessons: {}, exams: {}, vocab: {}, favs: {} }; }
  function pick(s) {
    var b = blank(), o = {};
    for (var k in b) o[k] = s && s[k] != null ? s[k] : b[k];
    return clone(o);
  }
  function prevDay(str) { var d = new Date(str + "T12:00:00"); d.setDate(d.getDate() - 1); return DE.u.dayStr(d); }
  function keys(a, b) { var o = {}, k; for (k in a) o[k] = 1; for (k in b) o[k] = 1; return Object.keys(o); }
  /* L: bu cihaz, R: bulut, B: bu cihazın son eşitlemede gördüğü durum */
  function merge(L, R, B) {
    var o = blank();
    o.xp = Math.max(0, (R.xp || 0) + (L.xp || 0) - (B.xp || 0));
    var ld = L.daily, rd = R.daily, bd = B.daily;
    if (ld.date && ld.date === rd.date) o.daily = { date: ld.date, xp: Math.max(0, (rd.xp || 0) + (ld.xp || 0) - (bd.date === ld.date ? bd.xp || 0 : 0)) };
    else o.daily = clone((ld.date || "") > (rd.date || "") ? ld : rd);
    var a = L.streak, b = R.streak, hi = (a.last || "") >= (b.last || "") ? a : b, lo = hi === a ? b : a, n = hi.count || 0;
    if (hi.last && lo.last === hi.last) n = Math.max(n, lo.count || 0);
    else if (hi.last && lo.last === prevDay(hi.last)) n = Math.max(n, (lo.count || 0) + 1);
    o.streak = { last: hi.last || "", count: n, best: Math.max(a.best || 0, b.best || 0, n) };
    o.goal = L.goal !== B.goal ? L.goal : R.goal;
    keys(L.lessons, R.lessons).forEach(function (id) {
      var x = L.lessons[id] || {}, y = R.lessons[id] || {}, p = {};
      keys(x, y).forEach(function (k) { p[k] = Math.max(x[k] || 0, y[k] || 0); });
      o.lessons[id] = p;
    });
    keys(L.exams, R.exams).forEach(function (id) {
      var x = L.exams[id], y = R.exams[id], z = B.exams[id] || {};
      if (!x || !y) { o.exams[id] = clone(x || y); return; }
      var late = (x.t || 0) >= (y.t || 0) ? x : y;
      o.exams[id] = { best: Math.max(x.best || 0, y.best || 0), last: late.last, tries: Math.max(1, (y.tries || 0) + (x.tries || 0) - (z.tries || 0)), t: late.t };
      if (late.wrong && late.wrong.length) o.exams[id].wrong = clone(late.wrong);   /* son denemenin yanlış listesi */
    });
    keys(L.vocab, R.vocab).forEach(function (k) {
      var x = L.vocab[k], y = R.vocab[k];
      o.vocab[k] = clone(!y ? x : !x ? y : (x.t || x.d || 0) >= (y.t || y.d || 0) ? x : y);
    });
    var k;
    for (k in R.favs) if (!(B.favs[k] && !L.favs[k])) o.favs[k] = 1;   /* bu cihazda silinen favori silinmiş kalsın */
    for (k in L.favs) if (!B.favs[k]) o.favs[k] = 1;                   /* bu cihazda eklenen favori */
    return o;
  }
  function put(state) {   /* birleşmiş durumu uygulamaya yaz (ayarlar cihaza özeldir, dokunulmaz) */
    var b = blank();
    for (var k in b) S[k] = state[k];
    DE.saveQuiet();
    DE.prog.refreshStats();
  }

  /* ---------- Firebase ---------- */
  function script(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = function () { rej(new Error("yüklenemedi")); };
      document.head.appendChild(s);
    });
  }
  function load() {
    if (!CFG) return Promise.reject(new Error("ayar yok"));
    if (st.loading) return st.loading;
    st.loading = script(SDK + "firebase-app-compat.js")
      .then(function () { return script(SDK + "firebase-auth-compat.js"); })
      .then(function () { return script(SDK + "firebase-database-compat.js"); })
      .then(function () {
        var fb = window.firebase; fb.initializeApp(CFG);
        auth = fb.auth(); db = fb.database();
        auth.onAuthStateChanged(onUser);
        auth.getRedirectResult().catch(function (e) { st.err = msg(e); emit(); });
        st.loaded = true; emit();
      });
    st.loading.catch(function () { st.loading = null; });
    return st.loading;
  }
  /* buluttaki kayıt, bu cihazın son eşitlemede gördüğünden farklı mı? */
  function stale(uid) {
    if (!remote) return false;
    var base = lsGet(BASE + uid) || {};
    return remote.epoch !== base.epoch || remote.data !== JSON.stringify(base.state);
  }
  function onUser(usr) {
    if (unsub) { unsub(); unsub = null; }
    remote = null;
    st.user = usr ? { uid: usr.uid, email: usr.email || "", name: usr.displayName || "" } : null;
    if (usr) {
      lsSet(FLAG, { on: 1 });
      var ref = db.ref("users/" + usr.uid);
      var cb = ref.on("value", function (snap) {
        remote = snap.val();
        if (!st.busy && stale(usr.uid)) run();     /* başka cihaz yazdı: birleştir */
      }, function (e) { st.err = msg(e); emit(); });
      unsub = function () { ref.off("value", cb); };
      run();
    }
    emit();
  }
  function msg(e) {
    var c = (e && e.code) || "", all = c + " " + ((e && e.message) || "");
    if (/popup-closed|cancelled-popup/.test(c)) return "";
    if (/network|unavailable|offline|disconnect/i.test(all)) return OFFLINE;
    if (/unauthorized-domain/.test(c)) return "Bu adres giriş için yetkili değil.";
    if (/permission[-_]denied/i.test(all)) return "Buluttaki kayda erişim izni yok.";
    return "Eşitlenemedi (" + (c || (e && e.message) || "bilinmeyen hata") + ").";
  }

  /* replace: buluttaki kaydı bu cihazdakiyle DEĞİŞTİR (sıfırlama / yedekten yükleme) */
  function run(replace) {
    if (!st.user || !db) return Promise.resolve();
    if (st.busy) { again = true; if (replace) pendingReplace = true; return Promise.resolve(); }
    st.busy = true; st.err = ""; emit();
    var uid = st.user.uid, ref = db.ref("users/" + uid), mine = pick(S), res = null;
    var base = lsGet(BASE + uid) || {};
    /* Çevrimdışıyken işlem bağlantı gelene kadar bekler; kullanıcıya nedenini söyle */
    clearTimeout(slow);
    slow = setTimeout(function () { if (st.busy) { st.err = OFFLINE; emit(); } }, navigator.onLine === false ? 0 : 12000);
    /* İşlev sunucudaki güncel değerle yeniden çağrılabilir: her çağrıda baştan hesaplanır (yan etkisiz) */
    return ref.transaction(function (d) {
      var R = null, out, epoch;
      try { R = d && d.data ? pick(JSON.parse(d.data)) : null; } catch (e) { R = null; }
      if (replace || !R) { out = mine; epoch = replace || !d ? Date.now() : d.epoch || Date.now(); }
      else if (base.epoch && d.epoch !== base.epoch) { out = R; epoch = d.epoch; }          /* başka cihazda sıfırlanmış/yüklenmiş: onu al */
      else { out = merge(mine, R, base.state ? pick(base.state) : blank()); epoch = d.epoch || Date.now(); }
      var json = JSON.stringify(out);
      res = { out: out, epoch: epoch };
      if (d && d.data === json && d.epoch === epoch) return d;                             /* değişiklik yok: aynısını doğrula */
      return { data: json, epoch: epoch, updated: window.firebase.database.ServerValue.TIMESTAMP };
    }, undefined, false).then(function (t) {
      if (!t.committed || !res) throw new Error("tamamlanamadı");
      var r = res, now = pick(S), same = JSON.stringify(now) === JSON.stringify(mine);
      var fin = same ? r.out : merge(now, r.out, mine);   /* eşitleme sürerken kazanılanları koru */
      lsSet(BASE + uid, { epoch: r.epoch, state: r.out });
      if (JSON.stringify(fin) !== JSON.stringify(now)) { put(fin); if (/^#?\/?$|^#\/ayarlar$/.test(location.hash)) DE.router.render(); }
      if (!same) again = true;
      st.last = Date.now(); st.err = "";
    }).catch(function (e) { st.err = msg(e); }).then(function () {
      clearTimeout(slow);
      st.busy = false; emit();
      if (again || (st.user && st.user.uid === uid && !st.err && stale(uid))) { var rep = pendingReplace; again = false; pendingReplace = false; return run(rep); }
    });
  }
  function soon(ms) { if (!st.user) return; clearTimeout(timer); timer = setTimeout(function () { run(); }, ms == null ? 4000 : ms); }

  DE.onSave = function () { soon(); };
  DE.onReplace = function () { if (st.user) { clearTimeout(timer); run(true); } };
  window.addEventListener("online", function () { soon(500); });
  document.addEventListener("visibilitychange", function () { if (st.user) { clearTimeout(timer); run(); } });

  DE.sync = {
    state: st,
    merge: merge, pick: pick, blank: blank,
    on: function (f) { subs.push(f); return function () { subs = subs.filter(function (g) { return g !== f; }); }; },
    prepare: function () { return load().catch(function (e) { st.err = "Giriş bileşeni yüklenemedi; internet bağlantını kontrol et."; emit(); throw e; }); },
    signIn: function () {
      if (!auth) return;
      var p = new window.firebase.auth.GoogleAuthProvider();
      st.err = ""; emit();
      auth.signInWithPopup(p).catch(function (e) {
        if (/popup-blocked|operation-not-supported/.test((e && e.code) || "")) return auth.signInWithRedirect(p);
        st.err = msg(e); emit();
      });
    },
    signOut: function () { try { localStorage.removeItem(FLAG); } catch (e) { /* yok say */ } if (auth) auth.signOut(); },
    now: function () { clearTimeout(timer); return run(); }
  };

  /* Daha önce giriş yapılmış cihazda açılışta kendiliğinden bağlan */
  if (CFG && (lsGet(FLAG) || {}).on) setTimeout(function () { load().catch(function () { /* çevrimdışı */ }); }, 1200);
})();
