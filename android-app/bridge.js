/* KidsTutorial Android bridge: gives app.js the same voice API it uses in Claude,
   backed by the phone's own text-to-speech and speech recognition. */
(function () {
  var A = window.KidsAndroid;
  if (!A) return;
  var PITCH = { rounded: 1.0, buttery: 0.85, airy: 1.2, glassy: 1.08 };
  var waits = {}, n = 0;
  function err(code) { var e = new Error(code); e.code = code; return e; }

  var tts = {
    speak: function (text, o) {
      o = o || {};
      var id = 'u' + (++n);
      return new Promise(function (res, rej) {
        var r = A.speak(String(text), o.language === 'en' ? 'en' : 'bn', +o.rate || 0.9, PITCH[o.voice] || 1.0, id);
        if (r) { rej(err(r)); return; }
        waits[id] = function (e) { if (e) rej(err(e)); else res(); };
      });
    },
    stop: function () { A.stopSpeaking(); return Promise.resolve(); }
  };

  var cbs = { partial: [], final: [], state: [] }, starting = null, state = 'idle';
  var dictation = {
    start: function (o) {
      return new Promise(function (res, rej) {
        starting = { res: res, rej: rej };
        A.startListening(o && o.language === 'en' ? 'en' : 'bn');
      });
    },
    stop: function () { A.stopListening(); return Promise.resolve(); },
    onPartial: function (f) { cbs.partial.push(f); },
    onFinal: function (f) { cbs.final.push(f); },
    onState: function (f) { cbs.state.push(f); }
  };

  window.__kt = {
    ttsDone: function (id, e) { var w = waits[id]; delete waits[id]; if (w) w(e); },
    dict: function (type, d) {
      if (type === 'error') { if (starting) { starting.rej(err(d.code)); starting = null; } return; }
      if (type === 'state') {
        if (d.state === 'listening' && starting) { starting.res(); starting = null; }
        if (d.state === state) return;
        state = d.state;
      }
      (cbs[type] || []).forEach(function (f) { try { f(d); } catch (e) {} });
    },
    back: function () {
      var b = document.querySelector('.top button[aria-label="Back"],.top button[aria-label="Close"],button[aria-label="Back"],button[aria-label="Close"],.top > button[data-go]');
      if (b) { b.click(); return true; }
      return false;
    }
  };

  window.claude = {
    use: function (name) {
      if (name === 'tts') return Promise.resolve(tts);
      if (name === 'dictation') return Promise.resolve(A.dictationAvailable() ? dictation : null);
      return Promise.resolve(null);
    }
  };
})();
