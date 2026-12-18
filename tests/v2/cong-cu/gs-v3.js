const MAXV = 8500, DAY = 864e5, TZ = 'Asia/Ho_Chi_Minh';

function doGet(e) {
  const q = (e && e.parameter) || {}, c = code_(q.c);
  if (!c) return out_({ ok: false });
  const P = PropertiesService.getScriptProperties(), v = P.getProperty('p' + c);
  if (!v && !tick_('miss', 60, 216e5)) return out_({ ok: false, slow: 1 });
  const r = { ok: true, data: v ? JSON.parse(v) : null };
  if (q.since !== undefined) {
    r.log = v ? readLog_(P, c, +q.since || 0) : [];
    r.live = JSON.parse(CacheService.getScriptCache().get('v' + c) || 'null');
  }
  return out_(r);
}

function doPost(e) {
  let b;
  try { b = JSON.parse((e.postData && e.postData.contents) || '{}'); } catch (x) { return out_({ ok: false }); }
  const c = code_(b.c);
  if (!c) return out_({ ok: false });
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(8000)) return out_({ ok: false, busy: 1 });
  try {
    const P = PropertiesService.getScriptProperties(), old = P.getProperty('p' + c), now = Date.now();
    if (!old && !tick_('new', 30, 216e5)) return out_({ ok: false, slow: 1 });
    const a = old ? JSON.parse(old) : { p: {}, s: {}, h: [] };
    const m = merge_(a, b.d || {}, now);
    m.x = mergeX_(a.x || {}, b.x || {}, now);
    while (JSON.stringify(m).length > MAXV && m.h.length) m.h.shift();
    P.setProperty('p' + c, JSON.stringify(m));
    let lt = 0;
    if (Array.isArray(b.l) && b.l.length) lt = writeLog_(P, c, b.l, now);
    if (b.live && typeof b.live === 'object') CacheService.getScriptCache().put('v' + c, JSON.stringify(live_(b.live, now)), 21600);
    return out_({ ok: true, data: m, lt: lt });
  } finally { lock.releaseLock(); }
}

// v3: nhận mã 10 số (mã mới, khó dò) và mã 6 số cũ
function code_(x) { x = String(x || '').replace(/\D/g, ''); return x.length === 6 || x.length === 10 ? x : null; }

function merge_(a, b, now) {
  const p = Object.assign({}, a.p), s = Object.assign({}, a.s);
  Object.keys(b.p || {}).forEach(k => p[k] = (p[k] || 0) | ((+b.p[k] || 0) & 255));
  Object.keys(b.s || {}).forEach(k => s[k] = Math.max(s[k] || 0, Math.min(+b.s[k] || 0, 10)));
  const h = (a.h || []).slice(), seen = {};
  h.forEach(x => seen[x.i + '|' + x.t] = 1);
  (b.h || []).forEach(x => {
    if (x && !seen[x.i + '|' + x.t]) { h.push({ i: String(x.i).slice(0, 12), t: +x.t, s: +x.s, c: +x.c, q: +x.q, h: +x.h || 0 }); seen[x.i + '|' + x.t] = 1; }
  });
  h.sort((x, y) => x.t - y.t);
  let n = a.n || null;
  if (b.n && b.n.v && +b.n.t <= now + 6e4 && (!n || (+b.n.t || 0) > (+n.t || 0))) n = { v: String(b.n.v).slice(0, 20), t: +b.n.t || 0 };
  return { p: p, s: s, h: h.slice(-200), n: n, t: now };
}

function mergeX_(a, b, now) {
  const o = Object.assign({}, a);
  Object.keys(b).slice(0, 8).forEach(k => {
    const y = b[k], t = +(y && y.t) || 0, v = JSON.stringify(y && y.v !== undefined ? y.v : null);
    if (/^\w{1,12}$/.test(k) && t && t <= now + 6e4 && v.length <= 300 && (!o[k] || t > +o[k].t)) o[k] = { v: JSON.parse(v), t: t };
  });
  return o;
}

function dk_(c, t) { return 'l' + c + '_' + Utilities.formatDate(new Date(t), TZ, 'yyyyMMdd'); }

function writeLog_(P, c, l, now) {
  const by = {}; let lt = 0;
  l.slice(-120).forEach(x => {
    const t = +(x && x.t) || 0;
    if (!t || t > now + 6e4 || t < now - 8 * DAY) return;
    const k = dk_(c, t);
    (by[k] = by[k] || []).push({
      t: t, u: String(x.u || '').slice(0, 8), k: String(x.k || '').slice(0, 24), g: String(x.g || '').slice(0, 14),
      q: String(x.q || '').slice(0, 70), a: String(x.a || '').slice(0, 16), r: String(x.r || '').slice(0, 16),
      ok: x.ok ? 1 : 0, h: x.h ? 1 : 0, ms: Math.min(Math.max(+x.ms || 0, 0), 6e5)
    });
    lt = Math.max(lt, t);
  });
  Object.keys(by).forEach(k => {
    const cur = JSON.parse(P.getProperty(k) || '[]'), seen = {};
    cur.forEach(e => seen[e.t + e.u] = 1);
    by[k].forEach(e => { if (!seen[e.t + e.u]) { cur.push(e); seen[e.t + e.u] = 1; } });
    cur.sort((x, y) => x.t - y.t);
    while (JSON.stringify(cur).length > MAXV) { const i = cur.findIndex(e => e.ok); cur.splice(i >= 0 ? i : 0, 1); }
    P.setProperty(k, JSON.stringify(cur));
  });
  for (let d = 15; d <= 21; d++) P.deleteProperty(dk_(c, now - d * DAY));
  return lt;
}

function readLog_(P, c, since) {
  const now = Date.now(), out = [];
  for (let d = 7; d >= 0; d--) {
    const t = now - d * DAY;
    if (t + DAY <= since) continue;
    JSON.parse(P.getProperty(dk_(c, t)) || '[]').forEach(e => { if (e.t > since) out.push(e); });
  }
  return out.slice(-300);
}

function live_(v, now) {
  return { t: Math.min(+v.t || now, now), u: String(v.u || '').slice(0, 8), k: String(v.k || '').slice(0, 24), n: +v.n || 0, of: +v.of || 0 };
}

function tick_(kind, max, win) {
  const C = CacheService.getScriptCache(), k = 'z' + kind + Math.floor(Date.now() / win), n = +(C.get(k) || 0) + 1;
  C.put(k, String(n), Math.min(21600, Math.ceil(win / 1000)));
  return n <= max;
}

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
