/* KidsTutorial Web: content + online layer.
   1) Before app.js starts: if the parents have edited content in the admin panel, the last downloaded copy
      (localStorage) replaces the built-in question banks, so the app works offline with the newest content.
   2) After start: loads Firebase in the background, checks for a newer content version, downloads it and
      offers a one-tap update. Also lets a parent sign in once on a phone so progress syncs to Firebase. */
(function () {
  var CKEY = 'kt.content';
  var SUBJECTS = window.SUBJECTS = window.SUBJECTS || {};
  var WORDS = window.WORDS = window.WORDS || [];

  function apply(c) {
    if (!c) return;
    if (c.subjects && c.subjects.length) {
      Object.keys(SUBJECTS).forEach(function (k) { delete SUBJECTS[k]; });
      c.subjects.forEach(function (s) { SUBJECTS[s.id] = s; });
    }
    if (!c.words || !c.words.length) return;
    if (c.subjects && c.subjects.length) { WORDS.length = 0; c.words.forEach(function (w) { WORDS.push(w); }); return; }
    // Book content not uploaded yet: keep the built-in words and add the parents' new ones.
    c.words.forEach(function (w) { var i = WORDS.findIndex(function (x) { return x.w === w.w; }); if (i >= 0) WORDS[i] = Object.assign({}, WORDS[i], w); else WORDS.push(w); });
  }
  try { var cached = JSON.parse(localStorage.getItem(CKEY)); if (cached && cached.v) apply(cached); } catch (e) {}

  /* ---------- Firebase (loaded lazily) ---------- */
  var fbP = null;
  function loadScript(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function firebaseReady() {
    if (!window.KT_FIREBASE) return Promise.reject(new Error('no-config'));
    if (!fbP) fbP = loadScript('vendor/firebase-app-compat.js')
      .then(function () { return Promise.all([loadScript('vendor/firebase-auth-compat.js'), loadScript('vendor/firebase-firestore-compat.js')]); })
      .then(function () {
        if (!firebase.apps.length) { firebase.initializeApp(window.KT_FIREBASE); if (window.KT_EMULATOR) { firebase.auth().useEmulator('http://localhost:9099', { disableWarnings: true }); firebase.firestore().useEmulator('localhost', 8080); } }
        return new Promise(function (res) { var off = firebase.auth().onAuthStateChanged(function () { off(); res(firebase); }); });
      });
    return fbP;
  }

  /* Download all content from Firestore and turn it into the shape app.js uses. */
  function download(fb) {
    var db = fb.firestore();
    return Promise.all([db.collection('subjects').get(), db.collection('chapters').get(), db.collection('words').get()]).then(function (r) {
      var subs = [], chs = {};
      r[1].forEach(function (d) { var c = d.data(); (chs[c.sk] = chs[c.sk] || [])[c.i] = { title: c.title, reading: c.reading && c.reading.length ? c.reading : undefined, q: c.q || [] }; });
      r[0].forEach(function (d) { var s = d.data(); s.id = d.id; var c = chs[d.id] || []; for (var i = 0; i < c.length; i++) if (!c[i]) c[i] = { title: '…', q: [] }; while (c.length && !c[c.length - 1].q.length) c.pop(); s.chapters = c; subs.push(s); });
      subs.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
      var words = [];
      r[2].forEach(function (d) { var w = d.data(); w.id = d.id; words.push(w); });
      words.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
      return { subjects: subs.filter(function (s) { return s.chapters.length; }), words: words };
    });
  }

  function banner() {
    if (document.getElementById('kt-update')) return;
    var b = document.createElement('button');
    b.id = 'kt-update'; b.type = 'button';
    b.textContent = '✨ নতুন পড়া এসেছে · আপডেট করতে চাপ দাও';
    b.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:50;max-width:calc(100% - 32px);padding:12px 18px;border-radius:18px;border:0;background:#16A34A;color:#fff;font-weight:800;box-shadow:0 6px 18px rgba(0,0,0,.25)';
    b.onclick = function () { location.reload(); };
    document.body.appendChild(b);
  }

  function checkContent() {
    return firebaseReady().then(function (fb) {
      return fb.firestore().doc('meta/content').get().then(function (m) {
        if (!m.exists) return;
        var v = m.data().v || 0, have = 0;
        try { have = (JSON.parse(localStorage.getItem(CKEY)) || {}).v || 0; } catch (e) {}
        if (v === have) return;
        return download(fb).then(function (c) {
          c.v = v;
          try { localStorage.setItem(CKEY, JSON.stringify(c)); } catch (e) { return; }
          banner();
        });
      });
    }).catch(function () {});
  }

  /* ---------- parents: sign in so progress syncs ---------- */
  var KT = window.KT = {
    online: function () { return !!window.KT_FIREBASE; },
    user: function () { try { return window.firebase && firebase.apps.length ? firebase.auth().currentUser : null; } catch (e) { return null; } },
    signIn: function () {
      return firebaseReady().then(function (fb) {
        var p = new fb.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
        return fb.auth().signInWithPopup(p).catch(function (e) {
          if (e && /popup|operation-not-supported|web-storage/.test(e.code || '')) return fb.auth().signInWithRedirect(p);
          throw e;
        });
      }).then(function () { location.reload(); });
    },
    signOut: function () { return firebaseReady().then(function (fb) { return fb.auth().signOut(); }).then(function () { location.reload(); }); },
    ready: firebaseReady
  };

  /* app.js asks window.claude for 'user' and 'db' to sync progress. Give it the family's Firestore doc
     when a parent (admin) is signed in on this phone. */
  var base = window.claude;
  window.claude = {
    use: function (name) {
      if (name === 'user' || name === 'db') {
        return firebaseReady().then(function (fb) {
          var u = fb.auth().currentUser; if (!u) return null;
          if (name === 'user') return { id: function () { return Promise.resolve('family'); } };
          var db = fb.firestore();
          return { doc: function (path) { var r = db.doc(path); return { get: function () { return r.get(); }, set: function (d) { return r.set(d); } }; } };
        }).catch(function () { return null; });
      }
      return base ? base.use(name) : Promise.resolve(null);
    }
  };

  if (window.KT_FIREBASE) setTimeout(checkContent, 800);
})();
