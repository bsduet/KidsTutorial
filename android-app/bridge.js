/* KidsTutorial Android bridge: gives app.js the same voice API it uses in Claude,
   backed by the phone's own text-to-speech and speech recognition. */
(function () {
  var A = window.KidsAndroid;
  if (!A) return;
  var PITCH = { rounded: 1.0, buttery: 0.85, airy: 1.2, glassy: 1.08 };
  var waits = {}, n = 0;
  function err(code) { var e = new Error(code); e.code = code; return e; }

  function chunks(text, max) {
    var parts = String(text).split(/(?<=[\u0964!?;\n]|[.,:](?=\s))\s*/), out = [], cur = '';
    parts.forEach(function (p) {
      if (p.length > max && cur) { out.push(cur); cur = ''; }
      while (p.length > max) { var cut = p.lastIndexOf(' ', max); if (cut < 20) cut = max; out.push(p.slice(0, cut)); p = p.slice(cut).trim(); }
      if ((cur + ' ' + p).trim().length > max) { if (cur) out.push(cur); cur = p; } else cur = (cur + ' ' + p).trim();
    });
    if (cur) out.push(cur);
    return out.filter(function (x) { return x.trim(); });
  }
  var gen = 0, audio = null;
  function stopAll() { gen++; try { A.stopSpeaking(); } catch (e) {} if (audio) { try { audio.pause(); } catch (e) {} audio = null; } }
  /* phone voice first (Google TTS engine preferred); if the phone has no voice for the language,
     Google's online voice as audio files, split into short pieces */
  function speakNative(list, lang, o) {
    return new Promise(function (res, rej) {
      var last = null;
      for (var i = 0; i < list.length; i++) {
        var id = 'u' + (++n);
        var r = A.speak(list[i], lang, +o.rate || 0.9, PITCH[o.voice] || 1.0, id, i === 0);
        if (r) { if (i === 0) return rej(err(r)); break; }
        last = id;
      }
      waits[last] = function (e) { if (e) rej(err(e)); else res(); };
    });
  }
  function speakOnline(list, lang, o, my) {
    return new Promise(function (res, rej) {
      var i = 0;
      function next() {
        if (my !== gen || i >= list.length) return res();
        var a = audio = new Audio('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + lang + '&q=' + encodeURIComponent(list[i++]));
        a.playbackRate = Math.max(0.6, Math.min(1.2, (+o.rate || 0.9) + 0.1));
        a.onended = next;
        a.onerror = function () { if (i === 1) rej(err('unavailable')); else next(); };
        a.play().catch(function () { rej(err('unavailable')); });
      }
      next();
    });
  }
  var tts = {
    speak: function (text, o) {
      o = o || {}; stopAll(); var my = gen, lang = o.language === 'en' ? 'en' : 'bn';
      var list = chunks(text, 180);
      if (!list.length) return Promise.resolve();
      return speakNative(list, lang, o).catch(function (e) {
        if (e && e.code === 'unavailable' && my === gen) return speakOnline(list, lang, o, my);
        throw e;
      });
    },
    stop: function () { stopAll(); return Promise.resolve(); }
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
