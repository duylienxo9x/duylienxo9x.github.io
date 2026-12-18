// Code-v4 (thử): thêm thế hệ g do máy chủ cấp (xoá tiến độ không hồi sinh), khoá quản trị (băm),
// mức thành thạo m (gộp theo từng khoá, mới hơn thắng), cài đặt chung x để riêng (huy hiệu > 300 ký tự).
// Vẫn nhận máy cũ (không gửi g): máy cũ chỉ không ghi được sao (p) khi máy chủ đã xoá ít nhất 1 lần.
const MAXV = 8500, DAY = 864e5, TZ = 'Asia/Ho_Chi_Minh', NB = 8, VER = 4;

function doGet(e) {
  const q = (e && e.parameter) || {}, c = code_(q.c);
  if (!c) return out_({ ok: false });
  const P = PropertiesService.getScriptProperties(), v = P.getProperty('p' + c);
  if (!v && !tick_('miss', 60, 216e5)) return out_({ ok: false, slow: 1 });
  const d = v ? JSON.parse(v) : null;
  if (d) d.x = getX_(P, c, d);
  const r = { ok: true, v: VER, g: d ? (+d.g || 0) : 0, data: d };
  if (q.ms !== undefined) { r.m = readM_(P, c, +q.ms || 0); r.mt = Date.now(); }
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
    const a = old ? JSON.parse(old) : { p: {}, s: {}, h: [] }, g = +a.g || 0;
    if (b.op) return out_(admin_(P, c, a, b, now));
    const fresh = (+b.g || 0) === g;                     // máy biết thế hệ hiện tại
    const bd = Object.assign({}, b.d || {});
    if (!fresh) delete bd.p;                             // máy cũ/lạc hậu: không ghi sao
    const m = merge_(a, bd, now);
    m.g = g;
    const x0 = getX_(P, c, a), x = mergeX_(x0, b.x || {}, now);
    if (JSON.stringify(x).length > MAXV) { if (x0.bd) x.bd = x0.bd; else delete x.bd; }   // không để quá 9KB
    P.setProperty('x' + c, JSON.stringify(x));
    m.x = Object.assign({}, x); delete m.x.bd;          // bản sao nhỏ để lùi về Code-v3 vẫn đọc được cài đặt
    while (JSON.stringify(m).length > MAXV && m.h.length) m.h.shift();
    P.setProperty('p' + c, JSON.stringify(m));
    if (fresh && b.m && typeof b.m === 'object') writeM_(P, c, b.m, now);
    let lt = 0;
    if (Array.isArray(b.l) && b.l.length) lt = writeLog_(P, c, b.l, now);
    if (b.live && typeof b.live === 'object') CacheService.getScriptCache().put('v' + c, JSON.stringify(live_(b.live, now)), 21600);
    const r = { ok: true, v: VER, g: g, data: Object.assign({}, m, { x: x }), lt: lt };
    if (b.ms !== undefined) { r.m = readM_(P, c, +b.ms || 0); r.mt = now; }
    return out_(r);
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
  return { p: p, s: s, h: h.slice(-200), n: n, t: now, g: +a.g || 0 };
}

function mergeX_(a, b, now) {
  const o = Object.assign({}, a);
  Object.keys(b).slice(0, 8).forEach(k => {
    const y = b[k], t = +(y && y.t) || 0, v = JSON.stringify(y && y.v !== undefined ? y.v : null);
    if (/^\w{1,12}$/.test(k) && t && t <= now + 6e4 && v.length <= (k === 'bd' ? 4000 : 300) && (!o[k] || t > +o[k].t)) o[k] = { v: JSON.parse(v), t: t };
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

// ---- v4: cài đặt chung để riêng (trước đây nằm trong p) ----
function getX_(P, c, a) { const v = P.getProperty('x' + c); return v ? JSON.parse(v) : ((a && a.x) || {}); }

// ---- v4: mức thành thạo, chia NB ngăn theo khoá; mỗi mục [r, t, b, d, s] (s = giờ máy chủ nhận) ----
function bk_(k) { let h = 0; for (let i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) % 9973; return h % NB; }
function writeM_(P, c, M, now) {
  const by = {};
  Object.keys(M).slice(0, 400).forEach(k => {
    const e = M[k];
    if (!/^[tev]:.{1,40}$/.test(k) || !Array.isArray(e)) return;
    const t = +e[1] || 0;
    if (!t || t > now + 6e4) return;
    (by[bk_(k)] = by[bk_(k)] || {})[k] = [String(e[0] || '').replace(/[^01h]/g, '').slice(-8), t, Math.max(0, Math.min(+e[2] || 0, 6)), +e[3] || 0, now];
  });
  Object.keys(by).forEach(i => {
    const key = 'm' + c + '_' + i, cur = JSON.parse(P.getProperty(key) || '{}');
    Object.keys(by[i]).forEach(k => { if (!cur[k] || by[i][k][1] > cur[k][1]) cur[k] = by[i][k]; });
    let s = JSON.stringify(cur);
    while (s.length > MAXV) {                            // quá chỗ: bỏ mục lâu nhất không đụng tới
      let o = null; Object.keys(cur).forEach(k => { if (!o || cur[k][1] < cur[o][1]) o = k; });
      delete cur[o]; s = JSON.stringify(cur);
    }
    P.setProperty(key, s);
  });
}
function readM_(P, c, since) {
  const o = {};
  for (let i = 0; i < NB; i++) {
    const cur = JSON.parse(P.getProperty('m' + c + '_' + i) || '{}');
    Object.keys(cur).forEach(k => { if (cur[k][4] > since) o[k] = cur[k]; });
  }
  return o;
}

// ---- v4: khoá quản trị: lần xoá đầu tiên đặt khoá (lưu băm); xoá/đổi khoá sau đó phải đúng khoá ----
function hash_(s) { return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'cb4|' + s)); }
function admin_(P, c, a, b, now) {
  const ak = String(b.ak || ''), h0 = P.getProperty('a' + c);
  if (!/^[0-9a-f]{32}$/.test(ak)) return { ok: false, v: VER, deny: 1 };
  if (h0 && h0 !== hash_(ak)) return { ok: false, v: VER, deny: 1 };
  if (b.op === 'reset') {
    if (!h0) P.setProperty('a' + c, hash_(ak));
    a.g = (+a.g || 0) + 1; a.p = {}; a.t = now;
    P.setProperty('p' + c, JSON.stringify(a));
    return { ok: true, v: VER, g: a.g };
  }
  if (b.op === 'rotate' && h0 && /^[0-9a-f]{32}$/.test(String(b.nak || ''))) {
    P.setProperty('a' + c, hash_(String(b.nak)));
    return { ok: true, v: VER, g: +a.g || 0 };
  }
  return { ok: false, v: VER };
}
