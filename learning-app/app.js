{
/* ---------- data registry ---------- */
const SUBJECTS = window.SUBJECTS || {};
const KIDS = {
  borno: { name: 'Borno', bn: 'বর্ণ', photo: 'data/kids/borno.jpg', cls: 1, color: '#C2410C', soft: '#FFEDD5', ring: '#FB923C', bg: '#FFF7E8' },
  arni: { name: 'Arni', bn: 'অর্নি', photo: 'data/kids/arni.jpg', cls: 4, color: '#6D28D9', soft: '#EDE9FE', ring: '#8B5CF6', bg: '#F5F3FF' },
  borsho: { name: 'Borsho', bn: 'বর্ষ', photo: 'data/kids/borsho.jpg', cls: 0, color: '#0369A1', soft: '#E0F2FE', ring: '#38BDF8', bg: '#F0F9FF' }
};
const WORDS = window.WORDS || [];
const PKEY = 'funlearn.photos';
let PHOTOS = {}; try { PHOTOS = JSON.parse(localStorage.getItem(PKEY)) || {}; } catch (e) {}
function savePhotos() { try { localStorage.setItem(PKEY, JSON.stringify(PHOTOS)); } catch (e) {} }
function wpic(i, size) {
  const x = WORDS[i]; const src = PHOTOS[i] || x.photo || (x.img ? 'data/img/' + x.img + '?v=2' : '');
  if (src) return `<img src="${esc(src)}" alt="" width="${size}" height="${size}" style="width:${size}px;height:${size}px;object-fit:cover;border-radius:${Math.round(size / 5)}px;box-shadow:0 2px 8px rgba(0,0,0,.18);display:block;margin:0 auto">`;
  return x.svg ? `<svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">${x.svg}</svg>` : `<span aria-hidden="true" style="font-size:${Math.round(size * 0.82)}px;line-height:1">${esc(x.e)}</span>`;
}
const MARKS = { tf: 1, mcq: 1, short: 2, broad: 5 };
const TYPE_BN = { tf: 'সত্য/মিথ্যা', mcq: 'বহুনির্বাচনি', short: 'সংক্ষিপ্ত প্রশ্ন', broad: 'বর্ণনামূলক প্রশ্ন' };
const ROUND = 10;
const BN_DIG = '০১২৩৪৫৬৭৮৯';
const bnNum = (n) => String(n).replace(/[0-9]/g, (d) => BN_DIG[d]);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- question normalising ---------- */
function norm(raw, id) {
  if (!Array.isArray(raw)) return Object.assign({ id }, raw, { marks: MARKS[raw.type] });
  const [type, q, ...rest] = raw;
  const o = { id, type, q, marks: MARKS[type] };
  if (type === 'tf') o.ans = rest[0];
  else if (type === 'mcq') { o.ans = String(rest[0]); o.opts = rest.map(String); }
  else { o.model = rest[0]; o.keys = rest.slice(1); }
  return o;
}
function chapterQs(sk, ch) {
  const c = SUBJECTS[sk].chapters[ch];
  if (!c._qs) c._qs = c.q.map((r, i) => norm(r, sk + '.' + ch + '.' + i));
  return c._qs;
}
function findQ(id) {
  if (id.startsWith('w.')) { const w = WORDS[+id.slice(2)]; return w ? { id, q: 'বলা: ' + w.w } : null; }
  const [sk, ch] = id.split('.');
  return SUBJECTS[sk] ? chapterQs(sk, +ch).find((x) => x.id === id) : null;
}

/* ---------- answer checking ---------- */
function clean(s) {
  return String(s || '').toLowerCase()
    .replace(/[০-৯]/g, (d) => BN_DIG.indexOf(d))
    .replace(/[,।.!?;:'"()\-–—]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
function grade(q, text) {
  const a = clean(text);
  if (!a) return { score: 0, found: [], missed: q.keys || [] };
  if (q.start) {
    const ok = a.split(' ').some((w) => w.startsWith(q.start) && w.length > 1);
    return { score: ok ? q.marks : 0, found: ok ? ['“' + q.start + '” দিয়ে শব্দ'] : [], missed: ok ? [] : ['“' + q.start + '” দিয়ে শব্দ'] };
  }
  const found = [], missed = [];
  for (const k of q.keys) {
    const alts = k.split('/').map(clean).filter(Boolean);
    (alts.some((x) => a.includes(x)) ? found : missed).push(k.split('/')[0]);
  }
  const raw = q.marks * found.length / Math.max(1, q.keys.length);
  return { score: Math.round(raw * 2) / 2, found, missed };
}

/* ---------- saved state ---------- */
const KEY = 'funlearn.v1';
let S = { v: 1, t: 0, pin: '1234', pinSet: false, limit: 30, voice: 'rounded', rate: 0.9, kids: {} };
for (const k in KIDS) S.kids[k] = { stars: 0, days: {}, ch: {}, wrong: {}, said: {}, total: { right: 0, asked: 0 } };
try { const l = JSON.parse(localStorage.getItem(KEY)); if (l && l.v === 1) S = merge(S, l); } catch (e) {}
function merge(base, saved) { const o = Object.assign({}, base, saved); o.kids = Object.assign({}, base.kids, saved.kids || {}); return o; }
let db = null, uid = null, saveTimer = null;
function syncPhotos() { savePhotos(); if (db && uid) db.doc('data/users/' + uid + '/funlearnPhotos').set({ json: JSON.stringify(PHOTOS) }).catch(() => {}); }
async function photoFromFile(file) {
  const bmp = await createImageBitmap(file); const s = 420; const c = document.createElement('canvas'); c.width = s; c.height = s;
  const r = Math.min(bmp.width, bmp.height); const ctx = c.getContext('2d');
  ctx.drawImage(bmp, (bmp.width - r) / 2, (bmp.height - r) / 2, r, r, 0, 0, s, s);
  return c.toDataURL('image/jpeg', 0.78);
}
function save() {
  S.t = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { if (db && uid) db.doc('data/users/' + uid + '/funlearn').set({ json: JSON.stringify(S) }).catch(() => {}); }, 1500);
}
(async () => {
  try {
    if (!window.claude) return;
    const user = await claude.use('user'); const d = await claude.use('db');
    if (!user || !d) return;
    uid = await user.id(); db = d;
    const snap = await db.doc('data/users/' + uid + '/funlearn').get();
    if (snap.exists) { const r = JSON.parse(snap.data().json); if (r && r.t > S.t) { S = merge(S, r); render(); } }
    const ps = await db.doc('data/users/' + uid + '/funlearnPhotos').get();
    if (ps.exists) { const got = JSON.parse(ps.data().json || '{}'); let ch = false; for (const k in got) if (!(k in PHOTOS) || got[k] !== PHOTOS[k]) { PHOTOS[k] = got[k]; ch = true; } for (const k in PHOTOS) if (!(k in got)) delete PHOTOS[k]; if (ch) { savePhotos(); render(); } }
  } catch (e) {}
})();

/* ---------- voice ---------- */
let tts = null, dict = null;
(async () => { try { if (window.claude) { tts = await claude.use('tts'); dict = await claude.use('dictation'); render(); } } catch (e) {} })();
const langOf = (t) => (/[\u0980-\u09FF]/.test(String(t)) ? 'bn' : 'en');
const forSpeech = (t) => String(t).replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, '').replace(/_+/g, langOf(t) === 'bn' ? ' খালি ঘর ' : ' blank ').replace(/\s+/g, ' ').trim();
function say(text, lang, opts) {
  const t = forSpeech(text); if (!t) return;
  lang = lang || langOf(t);
  const o = Object.assign({ language: lang, voice: S.voice, rate: S.rate }, opts || {});
  if (tts) { tts.speak(t, o).catch((e) => { if (!e || e.code !== 'viewer_stopped') browserSay(t, lang, o.rate); }); return; }
  browserSay(t, lang, o.rate);
}
function browserSay(t, lang, rate) {
  try {
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t);
    u.lang = lang === 'en' ? 'en-US' : 'bn-BD'; u.rate = rate || 0.9;
    const v = speechSynthesis.getVoices().find((x) => x.lang.replace('_', '-').startsWith(lang === 'en' ? 'en' : 'bn'));
    if (v) u.voice = v; speechSynthesis.speak(u);
  } catch (e) {}
}
const canSpeak = () => !!tts || 'speechSynthesis' in window;

/* ---------- icons ---------- */
const I = {
  back: (c) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>`,
  close: (c) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  star: (s, f) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.1l1.5-7L2 9.3l7-.8z" fill="${f || '#F59E0B'}"/></svg>`,
  speaker: (c) => `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>`,
  mic: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>`,
  lock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,
  cup: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B45309" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/></svg>`,
  owl: (s) => `<svg width="${s}" height="${s}" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="52" r="38" fill="#F59E0B"/><circle cx="48" cy="60" r="24" fill="#FDE68A"/><circle cx="34" cy="44" r="12" fill="#fff"/><circle cx="62" cy="44" r="12" fill="#fff"/><circle cx="35" cy="45" r="5" fill="#1E293B"/><circle cx="61" cy="45" r="5" fill="#1E293B"/><path d="M44 56 L48 62 L52 56 Z" fill="#C2410C"/><path d="M18 22 L28 34 M78 22 L68 34" stroke="#B45309" stroke-width="6" stroke-linecap="round"/></svg>`,
  person: (c, bg) => `<svg width="76" height="76" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="42" fill="${bg}"/><circle cx="42" cy="36" r="16" fill="${c}"/><path d="M16 76 C20 56 64 56 68 76" fill="${c}"/></svg>`
};
const STICKERS = [
  '<circle cx="24" cy="24" r="14" fill="#FBBF24"/><g stroke="#F59E0B" stroke-width="3"><path d="M24 2v6M24 40v6M2 24h6M40 24h6M8 8l4 4M36 36l4 4M8 40l4-4M36 12l4-4"/></g>',
  '<path d="M30 6a18 18 0 1 0 12 30A15 15 0 0 1 30 6z" fill="#6366F1"/>',
  '<circle cx="24" cy="18" r="8" fill="#EC4899"/><circle cx="16" cy="26" r="8" fill="#EC4899"/><circle cx="32" cy="26" r="8" fill="#EC4899"/><circle cx="24" cy="32" r="8" fill="#EC4899"/><circle cx="24" cy="25" r="5" fill="#FBBF24"/>',
  '<ellipse cx="22" cy="24" rx="16" ry="10" fill="#38BDF8"/><path d="M36 24l10-8v16z" fill="#0284C7"/><circle cx="14" cy="21" r="2" fill="#1E293B"/>',
  '<path d="M6 30h36l-6 10H12z" fill="#92400E"/><path d="M24 6v24" stroke="#1E293B" stroke-width="2"/><path d="M24 8l14 18H24z" fill="#F8FAFC" stroke="#94A3B8"/>',
  '<ellipse cx="24" cy="28" rx="14" ry="13" fill="#F59E0B"/><path d="M24 15c4-8 12-8 14-5-5 2-9 4-14 5z" fill="#16A34A"/>',
  '<circle cx="24" cy="26" r="16" fill="#F97316"/><path d="M14 16l-4-8 8 4M34 16l4-8-8 4" fill="#F97316"/><path d="M16 22h4M28 22h4M20 32q4 3 8 0" stroke="#1E293B" stroke-width="2.5" fill="none"/><path d="M12 28l6 1M36 28l-6 1" stroke="#1E293B" stroke-width="2"/>',
  '<path d="M24 4l5 13h14l-11 8 4 14-12-8-12 8 4-14-11-8h14z" fill="#22C55E"/>',
  '<circle cx="24" cy="24" r="18" fill="#DC2626"/><circle cx="24" cy="24" r="10" fill="#15803D"/>',
  '<path d="M8 40V18l16-12 16 12v22z" fill="#A855F7"/><rect x="19" y="26" width="10" height="14" fill="#FDE68A"/>',
  '<path d="M24 42S6 30 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 24-18 24z" fill="#F43F5E"/>',
  '<rect x="6" y="14" width="36" height="22" rx="6" fill="#14B8A6"/><circle cx="16" cy="36" r="5" fill="#1E293B"/><circle cx="34" cy="36" r="5" fill="#1E293B"/><rect x="12" y="18" width="10" height="8" fill="#fff"/><rect x="26" y="18" width="10" height="8" fill="#fff"/>'
];

/* ---------- pictures for class 1 ---------- */
const PIC = {
  dot: (c) => `<svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.1l1.5-7L2 9.3l7-.8z" fill="${c}"/></svg>`,
  ball: (c) => `<svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="${c}"/></svg>`,
  mango: () => `<svg width="34" height="34" viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="28" rx="14" ry="13" fill="#F59E0B"/><path d="M24 15c4-8 12-8 14-5-5 2-9 4-14 5z" fill="#16A34A"/></svg>`
};
function picture(p) {
  if (!p) return '';
  const f = PIC[p.kind] || PIC.dot;
  let h = '';
  for (let i = 0; i < p.n; i++) h += f(p.color || '#F59E0B');
  return `<div class="picture" role="img" aria-label="${p.n}">${h}</div>`;
}

function optHtml(o) {
  const m = String(o).match(/^((?:\p{Extended_Pictographic}|\uFE0F|\u200D)+)\s+(.+)$/u);
  return m ? `<span class="oe" aria-hidden="true">${esc(m[1])}</span><span>${esc(m[2])}</span>` : esc(o);
}
/* ---------- view state ---------- */
const app = document.getElementById('app');
let V = { name: 'home' };
let clock = null;
function go(v) { V = v; stopDict(); window.scrollTo(0, 0); render(); }
function kid() { return S.kids[V.kid]; }
function addTime() {
  if (!V.kid) return;
  const k = kid(); const d = today();
  k.days[d] = (k.days[d] || 0) + 15; save();
}
function minsToday(k) { return Math.floor((S.kids[k].days[today()] || 0) / 60); }
setInterval(() => { if (V.kid && V.name !== 'timeup' && document.visibilityState === 'visible') { addTime(); if (S.limit && minsToday(V.kid) >= S.limit && ['round', 'kid', 'subject'].includes(V.name)) go({ name: 'timeup', kid: V.kid }); } }, 15000);

function kidPic(x, s) { return x.photo ? `<img src="${x.photo}" alt="${esc(x.bn)}" width="${s}" height="${s}" style="width:${s}px;height:${s}px;flex:none;border-radius:50%;object-fit:cover;border:3px solid ${x.ring};background:${x.soft}">` : I.person(x.color, x.soft); }
function subjectsFor(k) { return Object.keys(SUBJECTS).filter((s) => SUBJECTS[s].cls === KIDS[k].cls); }
function chState(k, sk, ch) { const key = sk + '.' + ch; const c = S.kids[k].ch; return c[key] || (c[key] = { seen: {}, best: null, tries: 0 }); }
function chProgress(k, sk, ch) { const qs = chapterQs(sk, ch); const st = chState(k, sk, ch); return { done: qs.filter((q) => q.id in st.seen).length, total: qs.length }; }

/* ---------- screens ---------- */
const R = {};
R.home = () => `
  <div class="col center" style="margin-top:12px">${I.owl(96)}
    <h1>কে পড়বে আজ?</h1><p class="muted">Who is learning today? Tap your picture.</p></div>
  ${Object.keys(KIDS).map((k) => { const x = KIDS[k]; return `
    <button class="kid" data-go="kid" data-kid="${k}" style="border-color:${x.ring};box-shadow:0 6px 0 ${x.soft}">
      ${kidPic(x, 76)}<span class="grow"><b>${x.bn} · ${x.name}</b><span style="color:${x.color};font-weight:700;font-size:18px">${x.cls ? 'Class ' + x.cls : 'প্রথম শব্দ'} · ${I.star(18)} ${S.kids[k].stars}</span></span>
    </button>`; }).join('')}
  <div class="grow"></div>
  <button class="btn alt" data-go="pin">${I.lock} বাবা-মা · Parents</button>`;

R.kid = () => {
  if (!KIDS[V.kid].cls) return R.tiny();
  const k = KIDS[V.kid], st = kid();
  const subs = subjectsFor(V.kid);
  const streak = (() => { let n = 0; const d = new Date(); for (;;) { const s = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); if (st.days[s]) { n++; d.setDate(d.getDate() - 1); } else break; } return n; })();
  const nextSub = subs.find((s) => SUBJECTS[s].chapters.some((c, i) => chProgress(V.kid, s, i).done < chProgress(V.kid, s, i).total)) || subs[0];
  const wrongN = Object.values(st.wrong).filter((n) => n > 0).length;
  return `
  <div class="top"><button class="round" data-go="home" aria-label="Back">${I.back(k.color)}</button>
    ${kidPic(k, 52)}<div class="grow"><h2>হ্যালো, ${k.bn}!</h2><span class="muted small">Class ${k.cls} · ${bnNum(streak)} দিনের ধারা</span></div>
    <span class="pill">${I.star(20)} ${st.stars}</span></div>
  ${nextSub ? `<button class="tile" data-go="chapter" data-sub="${nextSub}" data-ch="0" style="background:${k.color};min-height:0;flex-direction:row;align-items:center;gap:14px">
    ${I.owl(60)}<span class="grow"><span class="small" style="opacity:.9">আজকের পড়া · Today</span><b style="display:block">${esc(SUBJECTS[nextSub].bn)}: ${esc(SUBJECTS[nextSub].chapters[0].title)}</b></span></button>` : ''}
  <div class="grid2">${subs.map((s, i) => { const x = SUBJECTS[s]; const p = chProgress(V.kid, s, 0); const wide = subs.length % 2 && i === subs.length - 1; return `
    <button class="tile ${wide ? 'span2' : ''}" data-go="subject" data-sub="${s}" style="background:${x.color}">
      <span class="mk">${esc(x.mark)}</span><b>${esc(x.bn)}</b><span class="small" style="opacity:.92">${esc(x.en)} · ${bnNum(p.done)}/${bnNum(p.total)}</span></button>`; }).join('')}</div>
  <div class="row">
    <button class="btn alt" data-go="stickers">${I.cup} স্টিকার</button>
    <button class="btn alt" data-go="mistakes" ${wrongN ? '' : 'disabled'}>ভুলগুলো অনুশীলন (${bnNum(wrongN)})</button>
  </div>`;
};

/* ---------- Borsho: first words ---------- */
R.tiny = () => {
  const k = KIDS[V.kid], st = kid(); const learned = Object.values(st.said || {}).filter((n) => n > 0).length;
  const card = (go, bg, sh, title, sub, pic) => `<button class="tile" data-go="${go}" style="background:${bg};box-shadow:0 6px 0 ${sh};min-height:0;flex-direction:row;align-items:center;gap:16px;padding:18px">
    <span style="font-size:52px;line-height:1">${pic}</span><span class="grow"><b style="font-size:28px;display:block">${title}</b><span style="opacity:.92">${sub}</span></span></button>`;
  return `
  <div class="top"><button class="round" data-go="home" aria-label="Back">${I.back(k.color)}</button>
    ${kidPic(k, 52)}<div class="grow"><h2>হ্যালো, ${k.bn}!</h2><span class="muted small">${bnNum(learned)}/${bnNum(WORDS.length)}টি শব্দ বলতে পেরেছে</span></div>
    <span class="pill">${I.star(20)} ${st.stars}</span></div>
  ${card('tinyLearn', '#0369A1', '#075985', 'দেখি ও শুনি', 'ছবিতে চাপ দিলে নাম শোনাবে', wpic(0, 60))}
  ${card('tinySay', '#15803D', '#14532D', 'বলি', 'ছবি দেখে নাম বলো, মাইক শুনবে', I.mic)}
  ${card('tinyFind', '#C2410C', '#7C2D12', 'খুঁজি', 'নাম শুনে ঠিক ছবিতে চাপ দাও', wpic(23, 60))}
  <div class="grow"></div>
  <button class="btn alt" data-go="stickers">${I.cup} স্টিকার</button>`;
};
function tinyList() { return shuffle(WORDS.map((_, i) => i)).slice(0, 10); }
R.tinyLearn = () => { const i = V.i || 0; const k = KIDS[V.kid]; return `
  <div class="top"><button class="round" data-go="kid" aria-label="Back">${I.back(k.color)}</button><div class="prog"><i style="width:${Math.round(100 * (i + 1) / WORDS.length)}%;background:${k.color}"></i></div><b>${bnNum(i + 1)}/${bnNum(WORDS.length)}</b></div>
  <button class="card col center" data-sayword="${i}" style="border:3px solid ${k.ring};padding:28px;width:100%" aria-label="${esc(WORDS[i].w)}">${wpic(i, 200)}<b style="font-size:56px;line-height:1.2">${esc(WORDS[i].w)}</b><span class="muted">${I.speaker(k.color)} চাপ দিলে শোনাবে</span></button>
  <div class="row"><button class="btn alt" data-learn="-1" ${i ? '' : 'disabled'}>আগেরটা</button><button class="btn main" data-learn="1">${i < WORDS.length - 1 ? 'পরেরটা' : 'শেষ'}</button></div>`; };
R.tinySay = () => {
  const k = KIDS[V.kid]; const wi = V.list[V.i]; const a = V.answered;
  return `
  <div class="top"><button class="round" data-go="kid" aria-label="Close">${I.close(k.color)}</button><div class="prog"><i style="width:${Math.round(100 * (V.i + (a ? 1 : 0)) / V.list.length)}%;background:#15803D"></i></div><b>${bnNum(V.i + 1)}/${bnNum(V.list.length)}</b></div>
  <div class="card col center" style="border:3px solid #86EFAC;padding:24px">${wpic(wi, 190)}
    ${a ? `<b style="font-size:48px">${esc(WORDS[wi].w)}</b>` : '<b style="font-size:24px">এটা কী? বলো তো!</b>'}</div>
  ${a ? `<div class="fb ${a.ok ? 'ok' : 'no'} pop"><span class="t">${a.ok ? 'দারুণ! ঠিক বলেছ!' : 'আবার বলো তো!'}</span>${a.heard ? `<span>শুনেছি: “${esc(a.heard)}”</span>` : ''}</div>` : `
  <div class="col center">
    ${dict ? `<button class="mic ${V.listening ? 'on' : ''}" data-mic style="width:110px;height:110px;border-radius:55px" aria-label="Say the word">${I.mic}</button>
    <b>${V.listening ? 'শুনছি...' : 'মাইকে চাপ দিয়ে বলো'}</b>` : '<p class="muted" style="text-align:center">এখানে মাইক নেই। বর্ষ বললে নিচে বাবা-মা চাপ দিন।</p>'}
    ${V.draft ? `<span>শুনেছি: “${esc(V.draft)}”</span>` : ''}
    ${V.micErr ? `<p class="small" style="color:#B45309;font-weight:700">${esc(V.micErr)}</p>` : ''}
  </div>`}
  <div class="grow"></div>
  ${a ? `${a.ok ? '' : `<button class="btn alt" data-retry>আবার চেষ্টা</button>`}<button class="btn main" data-tnext>${V.i < V.list.length - 1 ? 'পরেরটা' : 'শেষ'}</button>`
    : `<div class="row"><button class="btn alt" data-saywordhint="${wi}">নাম শুনি</button><button class="btn alt" data-parentok style="border-color:#86EFAC">বাবা-মা: ঠিক বলেছে</button></div>`}`;
};
function tinyCheck(text, force) {
  const wi = V.list[V.i]; const x = WORDS[wi]; const a = clean(text);
  const ok = force || [x.w, ...(x.alt || [])].some((w) => a.includes(clean(w)));
  V.answered = { ok, heard: text }; V.results.push(ok);
  const k = kid(); k.said = k.said || {};
  if (ok) { k.said[wi] = (k.said[wi] || 0) + 1; k.wrong['w.' + wi] = 0; say(force ? 'শাবাশ! ' + x.w : 'দারুণ! ' + x.w, 'bn'); }
  else { k.wrong['w.' + wi] = (k.wrong['w.' + wi] || 0) + 1; say('আবার বলো। ' + x.w, 'bn'); }
  save(); render();
}
R.tinyFind = () => {
  const k = KIDS[V.kid]; const wi = V.list[V.i]; const a = V.answered;
  if (V.optFor !== wi) { V.optFor = wi; V.optOrder = shuffle([wi, ...shuffle(WORDS.map((_, j) => j).filter((j) => j !== wi)).slice(0, 2)]); }
  return `
  <div class="top"><button class="round" data-go="kid" aria-label="Close">${I.close(k.color)}</button><div class="prog"><i style="width:${Math.round(100 * (V.i + (a ? 1 : 0)) / V.list.length)}%;background:#C2410C"></i></div><b>${bnNum(V.i + 1)}/${bnNum(V.list.length)}</b></div>
  <button class="card row" data-sayword="${wi}" style="border:3px solid #FDBA74;justify-content:center;width:100%"><span class="speak" style="background:#C2410C">${I.speaker('#fff')}</span><b style="font-size:30px">${a ? esc(WORDS[wi].w) : 'শোনো, কোনটা?'}</b></button>
  <div class="col">${V.optOrder.map((j) => `<button class="opt ${a ? (j === wi ? 'right' : (a.pick === j ? 'wrong' : '')) : ''}" data-findpick="${j}" ${a ? 'disabled' : ''} style="min-height:150px;display:flex;align-items:center;justify-content:center" aria-label="${esc(WORDS[j].w)}">${wpic(j, 120)}</button>`).join('')}</div>
  ${a ? `<button class="btn main" data-tnext>${V.i < V.list.length - 1 ? 'পরেরটা' : 'শেষ'}</button>` : ''}`;
};
function tinyNext() {
  if (V.i < V.list.length - 1) { V.i++; V.answered = null; V.draft = ''; V.micErr = ''; render(); if (V.name === 'tinyFind') { const w = WORDS[V.list[V.i]].w; setTimeout(() => say(w, 'bn'), 300); } return; }
  const got = V.results.filter(Boolean).length; const pct = got / V.results.length; const stars = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : 1;
  const k = kid(); const before = Math.floor(k.stars / 10); k.stars += stars; save();
  V = { name: 'roundDone', kid: V.kid, got, tot: V.results.length, stars, unlocked: Math.floor(k.stars / 10) > before, chDone: false, mode: 'tiny', wrong: [] };
  render();
}

R.subject = () => {
  const x = SUBJECTS[V.sub];
  return `
  <div class="top"><button class="round" data-go="kid" aria-label="Back">${I.back(x.color)}</button>
    <div class="grow"><h2>${esc(x.bn)}</h2><span class="muted small">${esc(x.en)} · Class ${x.cls}</span></div></div>
  <div class="col list">${x.chapters.map((c, i) => { const p = chProgress(V.kid, V.sub, i); const st = chState(V.kid, V.sub, i); return `
    <a href="#" data-go="chapter" data-ch="${i}"><span class="badge" style="background:${x.color}">${bnNum(i + 1)}</span>
      <span class="grow col" style="gap:4px"><b style="font-size:19px">${esc(c.title)}</b>
      <span class="bar"><i style="width:${Math.round(100 * p.done / p.total)}%;background:${x.color}"></i></span>
      <span class="small muted">${bnNum(p.done)}/${bnNum(p.total)} প্রশ্ন${st.best ? ' · সেরা স্কোর ' + bnNum(st.best.pct) + '%' : ''}</span></span></a>`; }).join('')}</div>
  <p class="note">আরও অধ্যায় শিগগির আসছে · More chapters coming</p>`;
};

R.chapter = () => {
  const x = SUBJECTS[V.sub], c = x.chapters[V.ch];
  const p = chProgress(V.kid, V.sub, V.ch), st = chState(V.kid, V.sub, V.ch);
  const left = p.total - p.done;
  return `
  <div class="top"><button class="round" data-go="kid" aria-label="Back">${I.back(x.color)}</button>
    <div class="grow"><h2>${esc(x.bn)} · অধ্যায় ${bnNum(V.ch + 1)}</h2><span class="muted small">${esc(c.title)}</span></div></div>
  ${(c.reading || []).map((r, i) => `<div class="card col"><div class="row"><b class="grow" style="font-size:20px">${esc(r.title)}</b>
    ${canSpeak() ? `<button class="speak" data-say-read="${i}" style="background:${x.color}" aria-label="Read aloud">${I.speaker('#fff')}</button>` : ''}</div>
    <p class="reading">${esc(r.text)}</p></div>`).join('')}
  <div class="card col">
    <div class="row"><b class="grow">অগ্রগতি · Progress</b><span>${bnNum(p.done)}/${bnNum(p.total)}</span></div>
    <div class="bar"><i style="width:${Math.round(100 * p.done / p.total)}%;background:${x.color}"></i></div>
    <p class="small muted">প্রতি খেলায় ${bnNum(ROUND)}টি প্রশ্ন। সব প্রশ্ন শেষ হলে অধ্যায়ের স্কোর দেখাবে।</p>
  </div>
  ${left ? `<button class="btn main" data-go="start">${p.done ? 'চালিয়ে যাও · Continue' : 'শুরু করো · Start'} (${bnNum(Math.min(ROUND, left))}টি প্রশ্ন)</button>`
    : `<button class="btn main" data-go="chapterDone">অধ্যায়ের স্কোর দেখো</button><button class="btn alt" data-go="retake">আবার পুরো অধ্যায় খেলো</button>`}
  ${st.best ? `<p class="note">সেরা স্কোর: ${bnNum(st.best.score)}/${bnNum(st.best.total)} (${bnNum(st.best.pct)}%)</p>` : ''}`;
};

function startRound(list, mode) {
  V = { name: 'round', kid: V.kid, sub: V.sub, ch: V.ch, list, i: 0, mode, results: [], answered: null };
  render();
  autoSay();
}
function autoSay() { const q = cur(); if (q && KIDS[V.kid].cls === 1) setTimeout(() => sayQ(q), 300); }
function cur() { return V.list ? V.list[V.i] : null; }
function sayQ(q) {
  let t = q.say || q.q; const lang = langOf(q.q);
  if (q.type === 'mcq' && !q.noSayOpts) { const o = (V.optOrder || q.opts).map(forSpeech).filter(Boolean); if (o.length) t += (lang === 'bn' ? '। উত্তরগুলো হলো: ' : '. Is it ') + o.slice(0, -1).join(', ') + (lang === 'bn' ? ', নাকি ' : ', or ') + o[o.length - 1] + '?'; }
  if (q.type === 'tf') t += lang === 'bn' ? '। সত্য, নাকি মিথ্যা?' : '. True or false?';
  say(t, lang);
}

R.round = () => {
  const q = cur(); const sk = q.id.split('.')[0]; const x = SUBJECTS[sk];
  const a = V.answered; const big = KIDS[V.kid].cls === 1;
  if (!V.optOrder || V.optFor !== q.id) { V.optOrder = q.type === 'mcq' ? (q.keepOrder ? q.opts : shuffle(q.opts)) : null; V.optFor = q.id; }
  let body = '';
  if (q.type === 'tf') {
    body = `<div class="opts">${[[true, 'সত্য ✓'], [false, 'মিথ্যা ✗']].map(([v, l]) => `<button class="opt ${a ? (v === q.ans ? 'right' : (a.pick === v ? 'wrong' : '')) : ''}" data-tf="${v}" ${a ? 'disabled' : ''}>${l}</button>`).join('')}</div>`;
  } else if (q.type === 'mcq') {
    body = `<div class="opts">${V.optOrder.map((o, i) => `<button class="opt ${(big && o.length < 4) || /^\p{Extended_Pictographic}/u.test(o) && o.length < 5 ? 'big' : ''} ${a ? (o === q.ans ? 'right' : (a.pick === o ? 'wrong' : '')) : ''}" data-opt="${i}" ${a ? 'disabled' : ''}>${optHtml(o)}</button>`).join('')}</div>`;
  } else {
    body = `<div class="col">
      <label for="ans" class="small" style="font-weight:700">তোমার উত্তর · পড়ে দেখো, দরকার হলে ঠিক করো</label>
      <textarea id="ans" ${a ? 'readonly' : ''} placeholder="${dict ? 'মাইকে চাপ দিয়ে বলো, বা এখানে লেখো' : 'এখানে লেখো, অথবা কি-বোর্ডের মাইক চেপে বলো'}">${esc(V.draft || '')}</textarea>
      ${a ? '' : `<div class="row">${dict ? `<button class="mic ${V.listening ? 'on' : ''}" data-mic aria-label="Speak your answer">${I.mic}</button><span class="grow small" style="font-weight:700">${V.listening ? 'শুনছি... থামাতে আবার চাপ দাও' : 'মাইকে চাপ দিয়ে বলো'}</span>` : '<span class="grow small muted">ফোনের কি-বোর্ডে মাইক চিহ্নে চাপ দিয়েও বলা যাবে।</span>'}
        <button class="btn main" style="width:auto" data-check>${langOf(q.q) === 'en' ? 'Check' : 'যাচাই করো'}</button></div>${V.micErr ? `<p class="small" style="color:#B45309;font-weight:700">${esc(V.micErr)}</p>` : ''}`}
    </div>`;
  }
  let fb = '';
  if (a) {
    if (q.type === 'tf' || q.type === 'mcq') {
      fb = a.score ? `<div class="fb ok pop"><span class="t">দারুণ! ঠিক হয়েছে।</span>${q.why ? `<span>${esc(q.why)}</span>` : ''}</div>`
        : `<div class="fb no pop"><span class="t">প্রায় হয়েছে!</span><span>সঠিক উত্তর: <b>${esc(q.type === 'tf' ? (q.ans ? 'সত্য' : 'মিথ্যা') : q.ans)}</b>${q.why ? ' · ' + esc(q.why) : ''}</span></div>`;
    } else {
      const g = a.g;
      fb = `<div class="card col pop" style="border-color:#0D9488">
        <div class="row"><b class="grow" style="font-size:20px">${g.score >= q.marks ? 'চমৎকার!' : g.score > 0 ? 'ভালো হয়েছে!' : 'আবার চেষ্টা করো'}</b><b style="font-size:20px">${bnNum(g.score)} / ${bnNum(q.marks)}</b></div>
        <div class="chips">${g.found.map((f) => `<span class="y">✓ ${esc(f)}</span>`).join('')}${g.missed.map((f) => `<span class="n">বাদ গেছে: ${esc(f)}</span>`).join('')}</div>
        <p class="small"><b>বইয়ের উত্তর:</b> ${esc(q.model)}</p></div>`;
    }
  }
  const last = V.i === V.list.length - 1;
  return `
  <div class="top"><button class="round" data-go="chapter" aria-label="Close">${I.close(x.color)}</button>
    <div class="prog"><i style="width:${Math.round(100 * (V.i + (a ? 1 : 0)) / V.list.length)}%;background:${x.color}"></i></div>
    <b>${bnNum(V.i + 1)}/${bnNum(V.list.length)}</b></div>
  <div class="qcard" style="border-color:${x.soft || '#E2E8F0'}">
    <div class="qmeta" style="color:${x.color}"><span>${esc(x.bn)}</span><span>${TYPE_BN[q.type]} · ${bnNum(q.marks)} নম্বর</span></div>
    ${q.emoji ? `<div class="emo" aria-hidden="true">${esc(q.emoji)}</div>` : ''}
    <div class="row" style="align-items:flex-start"><p class="qtext grow ${big ? 'big' : ''}">${esc(q.q)}</p>
      ${canSpeak() ? `<button class="speak" data-sayq style="background:${x.color}" aria-label="Read the question">${I.speaker('#fff')}</button>` : ''}</div>
    ${picture(q.pic)}
  </div>
  ${body}${fb}
  ${a ? `<button class="btn main" data-next>${last ? 'শেষ · Finish' : 'পরের প্রশ্ন · Next'}</button>` : ''}`;
};

function answer(pick) {
  const q = cur(); let score = 0, g = null;
  if (q.type === 'tf') score = pick === q.ans ? 1 : 0;
  else if (q.type === 'mcq') score = pick === q.ans ? 1 : 0;
  else { g = grade(q, pick); score = g.score; }
  V.answered = { pick, score, g };
  const k = kid();
  k.total.asked++; if (score >= q.marks) k.total.right++;
  if (score < q.marks) k.wrong[q.id] = (k.wrong[q.id] || 0) + 1; else if (k.wrong[q.id]) k.wrong[q.id] = 0;
  if (V.mode === 'chapter') { const [sk, ch] = q.id.split('.'); chState(V.kid, sk, +ch).seen[q.id] = score; }
  V.results.push({ q, score });
  save(); render();
  if (q.type === 'tf' || q.type === 'mcq') { const en = langOf(q.q) === 'en'; say(score ? (en ? 'Well done!' : 'দারুণ! ঠিক হয়েছে।') : (en ? 'Almost! The answer is ' + forSpeech(q.type === 'tf' ? (q.ans ? 'true' : 'false') : q.ans) + '.' : 'প্রায় হয়েছে! সঠিক উত্তর ' + forSpeech(q.type === 'tf' ? (q.ans ? 'সত্য' : 'মিথ্যা') : q.ans) + '।')); }
}
function next() {
  if (V.i < V.list.length - 1) { V.i++; V.answered = null; V.draft = ''; V.micErr = ''; render(); autoSay(); return; }
  const got = V.results.reduce((s, r) => s + r.score, 0), tot = V.results.reduce((s, r) => s + r.q.marks, 0);
  const pct = tot ? got / tot : 0; const stars = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : 1;
  const k = kid(); const before = Math.floor(k.stars / 10); k.stars += stars; const unlocked = Math.floor(k.stars / 10) > before;
  save();
  let chDone = false;
  if (V.mode === 'chapter') { const p = chProgress(V.kid, V.sub, V.ch); chDone = p.done >= p.total; if (chDone) finishChapter(); }
  V = { name: 'roundDone', kid: V.kid, sub: V.sub, ch: V.ch, got, tot, stars, unlocked, chDone, mode: V.mode, wrong: V.results.filter((r) => r.score < r.q.marks).map((r) => r.q) };
  render();
}
function chapterSummary(k, sk, ch) {
  const st = chState(k, sk, ch); const by = {}; let score = 0, total = 0;
  for (const q of chapterQs(sk, ch)) { if (!(q.id in st.seen)) continue; const b = by[q.type] || (by[q.type] = { got: 0, tot: 0 }); b.got += st.seen[q.id]; b.tot += q.marks; score += st.seen[q.id]; total += q.marks; }
  return { by, score, total, pct: total ? Math.round(100 * score / total) : 0 };
}
function finishChapter() {
  const st = chState(V.kid, V.sub, V.ch); const s = chapterSummary(V.kid, V.sub, V.ch);
  st.tries++; if (!st.best || s.pct >= st.best.pct) st.best = { score: s.score, total: s.total, pct: s.pct, date: today() };
  save();
}

R.roundDone = () => `
  <div class="col center dark" style="background:#1E3A8A;margin:-20px -16px -28px;padding:36px 20px 28px;min-height:100vh;gap:16px">
    <span class="muted" style="font-weight:700">খেলা শেষ · Round finished</span>
    <h1>${V.stars === 3 ? 'অসাধারণ!' : V.stars === 2 ? 'খুব ভালো!' : 'চেষ্টা চালিয়ে যাও!'}</h1>
    <div class="stars">${[1, 2, 3].map((i) => I.star(i === 2 ? 100 : 76, i <= V.stars ? '#FBBF24' : '#3B5BB5')).join('')}</div>
    <b style="font-size:21px">${bnNum(V.got)} / ${bnNum(V.tot)} নম্বর · ${bnNum(V.stars)}টি তারা</b>
    ${V.unlocked ? `<div class="card row" style="color:#1E293B;text-align:left;width:100%">${I.owl(64)}<span><b style="font-size:20px">নতুন স্টিকার পেয়েছ!</b><br><span class="small muted">A new sticker is in your shelf.</span></span></div>` : ''}
    ${V.wrong.length ? `<div class="col" style="background:#1D4ED8;border-radius:22px;padding:14px;width:100%;text-align:left;gap:6px"><span class="small muted">পরে আবার অনুশীলন করবে</span>${V.wrong.slice(0, 4).map((q) => `<span style="font-weight:700">${esc(q.q.length > 60 ? q.q.slice(0, 58) + '…' : q.q)}</span>`).join('')}</div>` : ''}
    <div class="grow"></div>
    ${V.chDone ? `<button class="btn main" data-go="chapterDone">অধ্যায়ের স্কোর দেখো</button>` : V.mode === 'chapter' ? `<button class="btn main" data-go="start">পরের খেলা · Next round</button>` : ''}
    <button class="btn alt" data-go="kid" style="background:transparent;color:#fff;border-color:#93C5FD">বিষয়গুলোতে ফিরে যাও</button>
  </div>`;

R.chapterDone = () => {
  const x = SUBJECTS[V.sub]; const s = chapterSummary(V.kid, V.sub, V.ch); const stars = s.pct >= 90 ? 3 : s.pct >= 60 ? 2 : 1;
  const wrong = chapterQs(V.sub, V.ch).filter((q) => q.id in chState(V.kid, V.sub, V.ch).seen && chState(V.kid, V.sub, V.ch).seen[q.id] < q.marks).length;
  return `
  <div class="col center dark" style="background:#134E4A;margin:-20px -16px -28px;padding:32px 20px 26px;min-height:100vh;gap:12px">
    <span class="muted" style="font-weight:700">${esc(x.bn)} · অধ্যায় ${bnNum(V.ch + 1)} শেষ!</span>
    <h1>শাবাশ, ${KIDS[V.kid].bn}!</h1>
    <div class="score"><b>${bnNum(s.score)}</b><span style="font-weight:700">${bnNum(s.total)}-এর মধ্যে · ${bnNum(s.pct)}%</span></div>
    <div class="stars">${[1, 2, 3].map((i) => I.star(42, i <= stars ? '#FBBF24' : '#2F6F6A')).join('')}</div>
    <div class="card" style="width:100%;color:#1E293B;text-align:left;padding:6px 16px"><table class="tbl">${['tf', 'mcq', 'short', 'broad'].filter((t) => s.by[t]).map((t) => `<tr><td>${TYPE_BN[t]}</td><td>${bnNum(s.by[t].got)}/${bnNum(s.by[t].tot)}</td></tr>`).join('')}</table></div>
    ${wrong ? `<span class="muted">ভুল হওয়া ${bnNum(wrong)}টি প্রশ্ন আবার অনুশীলনে আসবে</span>` : ''}
    <div class="grow"></div>
    <button class="btn main" data-go="retake">আবার পুরো অধ্যায় খেলো</button>
    <button class="btn alt" data-go="kid" style="background:transparent;color:#fff;border-color:#5EEAD4">বিষয়গুলোতে ফিরে যাও</button>
  </div>`;
};

R.stickers = () => { const n = Math.floor(kid().stars / 10); return `
  <div class="top"><button class="round" data-go="kid" aria-label="Back">${I.back('#B45309')}</button><h2 class="grow">আমার স্টিকার</h2><span class="pill">${I.star(20)} ${kid().stars}</span></div>
  <p class="muted">প্রতি ১০টি তারায় একটি নতুন স্টিকার। পরের স্টিকারের জন্য আর ${bnNum(10 - (kid().stars % 10))}টি তারা।</p>
  <div class="shelf">${STICKERS.map((s, i) => `<div class="${i < n ? '' : 'locked'}"><svg width="56" height="56" viewBox="0 0 48 48" aria-hidden="true">${s}</svg></div>`).join('')}</div>`; };

R.timeup = () => `
  <div class="col center" style="margin-top:40px">${I.owl(120)}<h1>আজকের সময় শেষ!</h1>
  <p class="muted">Time's up for today. খুব ভালো খেলেছ, ${KIDS[V.kid].bn}! কাল আবার দেখা হবে।</p></div>
  <div class="grow"></div><button class="btn alt" data-go="home">ঠিক আছে</button>
  <button class="btn alt" data-go="pin">${I.lock} বাবা-মা: আরও সময় দিন</button>`;

R.pin = () => `
  <div class="top"><button class="round" data-go="home" aria-label="Back">${I.back('#334155')}</button><h2 class="grow">বাবা-মায়ের পিন</h2></div>
  <p class="muted center" style="text-align:center">${S.pinSet ? 'Enter your PIN' : 'প্রথমবার: পিন হলো ১২৩৪। ভেতরে গিয়ে বদলে নিন।'}</p>
  <div class="dots">${[0, 1, 2, 3].map((i) => `<i class="${(V.pin || '').length > i ? 'f' : ''}"></i>`).join('')}</div>
  ${V.bad ? '<p class="center" style="text-align:center;color:#B45309;font-weight:700">ভুল পিন, আবার চেষ্টা করুন</p>' : ''}
  <div class="pinpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map((d) => d === '' ? '<span></span>' : `<button data-pin="${d}" aria-label="${d === '⌫' ? 'Delete' : d}">${d === '⌫' ? d : bnNum(d)}</button>`).join('')}</div>`;

R.parent = () => {
  const k = V.view || 'arni'; const st = S.kids[k];
  const week = (() => { let s = 0; const d = new Date(); for (let i = 0; i < 7; i++) { const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); s += st.days[key] || 0; d.setDate(d.getDate() - 1); } return s; })();
  const pct = st.total.asked ? Math.round(100 * st.total.right / st.total.asked) : 0;
  const weak = Object.entries(st.wrong).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([id]) => findQ(id)).filter(Boolean);
  const chs = [];
  for (const sk of subjectsFor(k)) SUBJECTS[sk].chapters.forEach((c, i) => { const p = chProgress(k, sk, i); const b = chState(k, sk, i).best; chs.push(`<tr><td>${esc(SUBJECTS[sk].bn)} · অ. ${bnNum(i + 1)}</td><td>${b ? bnNum(b.pct) + '%' : bnNum(p.done) + '/' + bnNum(p.total)}</td></tr>`); });
  return `
  <div class="top"><button class="round" data-go="home" aria-label="Back">${I.back('#334155')}</button><h2 class="grow">Parent corner</h2></div>
  <div class="row" style="background:#E2E8F0;border-radius:16px;padding:4px;gap:6px">${Object.keys(KIDS).map((x) => `<button class="btn" data-pview="${x}" style="min-height:44px;font-size:17px;border-radius:12px;${x === k ? 'background:#fff' : 'background:transparent;color:#475569'}">${KIDS[x].bn}${KIDS[x].cls ? ' · ক্লাস ' + bnNum(KIDS[x].cls) : ''}</button>`).join('')}</div>
  <div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:10px">
    ${[[Math.round(week / 60) + ' মি.', 'এই সপ্তাহে'], [pct + '%', 'সঠিক'], [st.stars, 'তারা']].map(([a, b]) => `<div class="card" style="padding:12px"><b style="font-size:23px;line-height:1.1;display:block">${bnNum(a)}</b><span class="small muted">${b}</span></div>`).join('')}
  </div>
  ${KIDS[k].cls ? `<div class="card"><b>অধ্যায়ের স্কোর</b><table class="tbl">${chs.join('')}</table></div>` : `<div class="card col" style="gap:8px"><b>যে শব্দগুলো বলতে পেরেছে (${bnNum(Object.values(st.said || {}).filter((n) => n > 0).length)}/${bnNum(WORDS.length)})</b><div class="chips">${WORDS.map((w, i) => `<span class="${(st.said || {})[i] ? 'y' : 'n'}">${esc(w.w)}</span>`).join('')}</div></div>
  <div class="card col" style="gap:10px"><b>নিজের তোলা ছবি দিন</b><span class="small muted">যেকোনো শব্দে চাপ দিয়ে ফোনে ছবি তুলুন বা গ্যালারি থেকে বেছে নিন। বর্ষ তখন নিজের জিনিস দেখেই শিখবে।</span>
    <div class="shelf">${WORDS.map((w, i) => `<label style="display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;font-size:14px;font-weight:700">${wpic(i, 64)}<span>${esc(w.w)}${PHOTOS[i] ? ' ✓' : ''}</span><input type="file" accept="image/*" data-photo="${i}" style="position:absolute;opacity:0;width:1px;height:1px"></label>`).join('')}</div>
    ${Object.keys(PHOTOS).length ? `<button class="btn alt" data-clearphotos>নিজের ছবিগুলো মুছে আগের ছবি ফেরত আনুন</button>` : ''}
  </div>`}
  <div class="card col" style="gap:6px"><b>বেশি ভুল হচ্ছে</b>${weak.length ? weak.map((q) => `<span class="small">• ${esc(q.q)}</span>`).join('') : '<span class="small muted">এখনও কিছু নেই</span>'}</div>
  <div class="card col" style="gap:4px"><b>Settings</b>
    <label class="fl">প্রতিদিনের সময়সীমা<select id="lim">${[0, 15, 20, 30, 45, 60].map((m) => `<option value="${m}" ${S.limit === m ? 'selected' : ''}>${m ? bnNum(m) + ' মিনিট' : 'সীমা নেই'}</option>`).join('')}</select></label>
    <label class="fl">কণ্ঠ (Voice)<select id="voice">${[['rounded', 'কণ্ঠ ১ · নরম'], ['buttery', 'কণ্ঠ ২ · উষ্ণ'], ['airy', 'কণ্ঠ ৩ · হালকা'], ['glassy', 'কণ্ঠ ৪ · পরিষ্কার']].map(([v, l]) => `<option value="${v}" ${S.voice === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    <label class="fl">পড়ার গতি<select id="rate">${[[0.75, 'ধীরে'], [0.9, 'স্বাভাবিক (ধীর)'], [1, 'স্বাভাবিক'], [1.1, 'একটু দ্রুত']].map(([v, l]) => `<option value="${v}" ${S.rate === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    <div class="row"><button class="btn alt" data-testvoice="bn">বাংলা শুনুন</button><button class="btn alt" data-testvoice="en">English</button></div>
    <label class="fl">নতুন পিন (৪ অঙ্ক)<input id="np" inputmode="numeric" maxlength="4" pattern="[0-9]*" placeholder="••••"></label>
    <button class="btn alt" data-savepin>পিন সেভ করুন</button>
    ${V.msg ? `<p class="small" style="color:#166534;font-weight:700">${esc(V.msg)}</p>` : ''}
    <button class="btn alt" data-resettime>আজকের সময় আবার শুরু করুন (${KIDS[k].bn})</button>
  </div>
  ${window.KT && KT.online() ? `<div class="card col" style="gap:8px"><b>অনলাইন · Firebase</b>
    ${KT.user() ? `<span class="small">এই ফোনে যুক্ত: <b>${esc(KT.user().email || '')}</b>। অগ্রগতি অনলাইনে সেভ হচ্ছে, অ্যাডমিন প্যানেল থেকেও দেখা যাবে।</span><button class="btn alt" data-ktsignout>এই ফোন থেকে লগআউট</button>`
      : `<span class="small muted">বাবা-মা একবার Google দিয়ে লগইন করলে বাচ্চাদের অগ্রগতি অনলাইনে সেভ হবে, ফোন বদলালেও হারাবে না।</span><button class="btn alt" data-ktsignin>Google দিয়ে যুক্ত করুন</button>`}
    ${V.ktErr ? `<p class="small" style="color:#B91C1C">${esc(V.ktErr)}</p>` : ''}
    <a class="btn main" href="admin.html" style="text-decoration:none;color:#1E293B;font-size:17px;line-height:1.25;padding:10px 16px;text-align:center;display:flex;align-items:center;justify-content:center">✏️ অ্যাডমিন প্যানেল · প্রশ্ন ও পড়া এডিট</a>
  </div>` : ''}
  <p class="note">${window.KT && KT.user() ? 'অগ্রগতি এই ফোনে এবং অনলাইনে সেভ থাকে।' : 'অগ্রগতি এই ফোনের ব্রাউজারে সেভ থাকে।'} কোনো বিজ্ঞাপন নেই।</p>
  ${window.PHOTO_CREDITS ? `<details class="card small"><summary style="font-weight:700;cursor:pointer">ছবির কৃতজ্ঞতা · Photo credits</summary><div class="col" style="gap:4px;margin-top:8px">${window.PHOTO_CREDITS.map((c) => `<span>${esc(c.w)}: <a href="${esc(c.page)}" style="color:#1D4ED8">${esc(c.title)}</a>, ${esc(c.artist)}, ${esc(c.license)}</span>`).join('')}</div></details>` : ''}`;
};

/* ---------- render + events ---------- */
function render() {
  const k = V.kid ? KIDS[V.kid] : null;
  document.body.style.background = (V.name === 'parent' || V.name === 'pin') ? '#F8FAFC' : (k ? k.bg : '#FFF7E8');
  app.innerHTML = (R[V.name] || R.home)();
}
function stopDict() { if (dict && V.listening) { V.listening = false; dict.stop().catch(() => {}); } }
let dictBound = false;
function bindDict() {
  if (!dict || dictBound) return; dictBound = true;
  let base = '';
  dict.onPartial(({ text }) => { const t = document.getElementById('ans'); if (t && V.listening) t.value = (V.draft ? V.draft + ' ' : '') + text; });
  dict.onFinal(({ text }) => { V.draft = ((V.draft || '') + ' ' + text).trim(); const t = document.getElementById('ans'); if (t) t.value = V.draft; if (V.name === 'tinySay' && !V.answered && V.listening) { const x = WORDS[V.list[V.i]]; const a = clean(V.draft); if ([x.w, ...(x.alt || [])].some((w) => a.includes(clean(w)))) stopDict(); } });
  dict.onState(({ state }) => { const was = V.listening; V.listening = state === 'listening'; if (was !== V.listening && V.name === 'round') { const t = document.getElementById('ans'); if (t) V.draft = t.value; render(); }
    if (was !== V.listening && V.name === 'tinySay' && !V.answered) { if (!V.listening && state === 'idle' && V.draft) tinyCheck(V.draft); else render(); } });
}
app.addEventListener('input', (e) => { if (e.target.id === 'ans') V.draft = e.target.value; });
app.addEventListener('change', async (e) => {
  if (e.target.dataset && e.target.dataset.photo != null && e.target.files[0]) { const i = e.target.dataset.photo; try { PHOTOS[i] = await photoFromFile(e.target.files[0]); syncPhotos(); V.msg = WORDS[i].w + ': নতুন ছবি বসেছে।'; } catch (err) { V.msg = 'ছবিটি খোলা গেল না।'; } return render(); }
  const id = e.target.id; if (id === 'lim') { S.limit = +e.target.value; save(); } if (id === 'voice') { S.voice = e.target.value; save(); } if (id === 'rate') { S.rate = +e.target.value; save(); } });
app.addEventListener('click', (e) => {
  const b = e.target.closest('button,a'); if (!b) return;
  if (b.tagName === 'A') e.preventDefault();
  const d = b.dataset;
  if (d.go) {
    const g = d.go;
    if (g === 'home') return go({ name: 'home' });
    if (g === 'kid') { const kk = d.kid || V.kid; if (S.limit && minsToday(kk) >= S.limit) return go({ name: 'timeup', kid: kk }); return go({ name: 'kid', kid: kk }); }
    if (g === 'subject') return go({ name: 'subject', kid: V.kid, sub: d.sub });
    if (g === 'chapter') return go({ name: 'chapter', kid: V.kid, sub: d.sub || V.sub, ch: d.ch != null ? +d.ch : V.ch });
    if (g === 'start') { const st = chState(V.kid, V.sub, V.ch); const pool = shuffle(chapterQs(V.sub, V.ch).filter((q) => !(q.id in st.seen))); if (!pool.length) return go({ name: 'chapterDone', kid: V.kid, sub: V.sub, ch: V.ch }); return startRound(pool.slice(0, ROUND), 'chapter'); }
    if (g === 'retake') { const st = chState(V.kid, V.sub, V.ch); st.seen = {}; save(); return go({ name: 'chapter', kid: V.kid, sub: V.sub, ch: V.ch }); }
    if (g === 'chapterDone') return go({ name: 'chapterDone', kid: V.kid, sub: V.sub, ch: V.ch });
    if (g === 'mistakes') { const ids = Object.entries(kid().wrong).filter(([, n]) => n > 0).map(([id]) => findQ(id)).filter(Boolean); if (ids.length) startRound(shuffle(ids).slice(0, ROUND), 'mistakes'); return; }
    if (g === 'stickers') return go({ name: 'stickers', kid: V.kid });
    if (g === 'tinyLearn') { go({ name: 'tinyLearn', kid: V.kid, i: 0 }); return say(WORDS[0].w, 'bn'); }
    if (g === 'tinySay') return go({ name: 'tinySay', kid: V.kid, list: tinyList(), i: 0, results: [] });
    if (g === 'tinyFind') { go({ name: 'tinyFind', kid: V.kid, list: tinyList(), i: 0, results: [] }); const w = WORDS[V.list[0]].w; return setTimeout(() => say(w, 'bn'), 300); }
    if (g === 'pin') return go({ name: 'pin', kid: V.name === 'timeup' ? V.kid : null, from: V.name, pin: '' });
  }
  if (d.pin != null) {
    if (d.pin === '⌫') V.pin = (V.pin || '').slice(0, -1); else V.pin = (V.pin || '') + d.pin;
    V.bad = false;
    if (V.pin.length === 4) {
      if (V.pin === S.pin) { if (V.from === 'timeup' && V.kid) { S.kids[V.kid].days[today()] = 0; save(); return go({ name: 'kid', kid: V.kid }); } return go({ name: 'parent', view: 'arni' }); }
      V.pin = ''; V.bad = true;
    }
    return render();
  }
  if (d.pview) { V.view = d.pview; V.msg = ''; return render(); }
  if ('savepin' in d) { const v = (document.getElementById('np').value || '').replace(/[০-৯]/g, (x) => BN_DIG.indexOf(x)); if (/^\d{4}$/.test(v)) { S.pin = v; S.pinSet = true; save(); V.msg = 'নতুন পিন সেভ হয়েছে।'; } else V.msg = '৪টি অঙ্ক দিন।'; return render(); }
  if ('clearphotos' in d) { PHOTOS = {}; syncPhotos(); V.msg = 'আগের ছবি ফিরে এসেছে।'; return render(); }
  if ('resettime' in d) { S.kids[V.view || 'arni'].days[today()] = 0; save(); V.msg = 'আজকের সময় আবার শুরু হলো।'; return render(); }
  if (d.testvoice) return say(d.testvoice === 'bn' ? 'আসসালামু আলাইকুম, বর্ণ আর অর্নি! চলো আজ মজা করে পড়ি।' : 'Hello Borno and Arni! Let us learn something new today.', d.testvoice);
  if (d.sayword != null) return say(WORDS[+d.sayword].w, 'bn', { rate: 0.8 });
  if (d.saywordhint != null) return say('এটা ' + WORDS[+d.saywordhint].w + '। বলো তো, ' + WORDS[+d.saywordhint].w, 'bn', { rate: 0.8 });
  if (d.learn != null) { const n = (V.i || 0) + +d.learn; if (n >= WORDS.length) return go({ name: 'kid', kid: V.kid }); V.i = Math.max(0, n); render(); return say(WORDS[V.i].w, 'bn', { rate: 0.8 }); }
  if ('ktsignin' in d) { V.ktErr = ''; KT.signIn().catch((e) => { V.ktErr = 'লগইন হয়নি: ' + ((e && e.code) || 'আবার চেষ্টা করুন'); render(); }); return; }
  if ('ktsignout' in d) { KT.signOut(); return; }
  if ('parentok' in d) { stopDict(); return tinyCheck(V.draft || '', true); }
  if ('retry' in d) { V.answered = null; V.results.pop(); V.draft = ''; return render(); }
  if ('tnext' in d) return tinyNext();
  if (d.findpick != null) { const j = +d.findpick, wi = V.list[V.i]; const ok = j === wi; V.answered = { pick: j }; V.results.push(ok); const k = kid(); k.said = k.said || {}; if (!ok) k.wrong['w.' + wi] = (k.wrong['w.' + wi] || 0) + 1; save(); render(); return say(ok ? 'দারুণ! ' + WORDS[wi].w : 'এটা ' + WORDS[wi].w, 'bn'); }
  if (d.tf != null) return answer(d.tf === 'true');
  if (d.opt != null) return answer(V.optOrder[+d.opt]);
  if ('sayq' in d) return sayQ(cur());
  if (d.sayRead != null) { const r = SUBJECTS[V.sub].chapters[V.ch].reading[+d.sayRead]; return say(r.text.replace(/\n/g, langOf(r.text) === 'bn' ? '। ' : '. ')); }
  if ('mic' in d) {
    bindDict();
    if (V.listening) { stopDict(); return; }
    const t = document.getElementById('ans'); V.draft = V.name === 'tinySay' ? '' : (t ? t.value : V.draft);
    const lang = V.name === 'tinySay' ? 'bn' : langOf(cur().q); V.micErr = '';
    dict.start({ language: lang }).catch((err) => { V.listening = false; if (err && err.code === 'unavailable') V.micErr = lang === 'bn' ? 'এই ফোনে বাংলা মাইক চালু হয়নি। কি-বোর্ডের মাইক চেপে বাংলায় বলো।' : 'English dictation is not available here. Use the keyboard mic.'; else if (err && err.code === 'not_granted') V.micErr = 'মাইক ব্যবহারের অনুমতি দেওয়া হয়নি।'; render(); });
    return;
  }
  if ('check' in d) { const t = document.getElementById('ans'); stopDict(); return answer(t ? t.value : ''); }
  if ('next' in d) return next();
});
render();
}
