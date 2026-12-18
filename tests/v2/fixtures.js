/* Bộ dữ liệu giả F0–F10 cho kiểm thử Cú Bông V2.
   TẤT CẢ LÀ DỮ LIỆU GIẢ LẬP, không lấy từ máy của bé.
   Mỗi hàm trả về { khoá: chuỗi } đúng như localStorage lưu (chuỗi JSON hoặc chuỗi thường).
   Hình dạng dữ liệu lấy theo mã bản 2026-12-19e (index.html: logAns, saveDraw, mAdd, setX…). */
'use strict';
const HAN_MUC = 5242499; // ký tự, đo được ở E1 (Chromium) – tên khoá + giá trị
const NGAY = 864e5;
let seed = 12345;
const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
const R = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = a => a[R(0, a.length - 1)];
const GENS = ['cong-nho', 'tru-nho', 'dat-tinh-cong', 'dat-tinh-tru', 'loi-van-nhieu', 'bang-nhan-2', 'so-sanh', 'hon-kem', 'dong-ho', 'ngay-thang'];
const UNITS_T = Array.from({ length: 49 }, (_, i) => 't' + (i + 1));
const UNITS_V = ['v1', 'v2', 'v3', ...Array.from({ length: 8 }, (_, i) => 'v' + (10 + i)), ...Array.from({ length: 8 }, (_, i) => 'v' + (19 + i))];
const UNITS_E = [...Array.from({ length: 16 }, (_, i) => 'u' + (i + 1)), 'a1', 'a2', 'a3', 'a4', ...Array.from({ length: 8 }, (_, i) => 'w' + (i + 1))];
const ALLU = [...UNITS_T, ...UNITS_V, ...UNITS_E];
const day = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

function cau(t) { // một dòng nhật ký như logAns()
  const ok = R(0, 4) ? 1 : 0, a = R(10, 99), r = ok ? a : R(10, 99);
  const e = { t, u: pick(UNITS_T), k: 'Luyện tập', g: pick(GENS), q: 'Tổ Một gấp được 34 ngôi sao. Tổ Hai gấp được nhiều hơn Tổ Một 19 ngôi sao. Hỏi', a: String(a), r: String(r), ok, h: R(0, 9) ? 0 : 1, ms: R(2000, 30000) };
  if (R(0, 4) === 0) e.c = '27,54|+|81|1';
  return e;
}
const nhatKy = (n, now, buoc = 6e4) => Array.from({ length: n }, (_, i) => cau(now - (n - i) * buoc));
function netVe(n, now, toiDa = 6e5) { // như saveDraw(): ≤150 khoá, ≤600K ký tự
  const D = {};
  for (let i = 0; i < n; i++) { const t = now - (n - i) * 6e4; D[t + pick(UNITS_T)] = Array.from({ length: 6 }, () => Array.from({ length: 160 }, () => R(0, 300) + ',' + R(0, 200)).join(' ')).join('|').slice(0, 9000); }
  let K = Object.keys(D).sort((a, b) => parseInt(a) - parseInt(b));
  while (K.length > 150 || (K.length > 1 && JSON.stringify(D).length > toiDa)) delete D[K.shift()];
  return D;
}
function tienDo(nBai) { const p = {}; ALLU.slice(0, nBai).forEach(id => { p[id] = [true, true, true, R(0, 1) === 1, R(0, 2) === 0]; }); return p; }
function diem(nBai) { const s = {}; ALLU.slice(0, nBai).forEach(id => { s[id] = R(5, 10); }); return s; }
function thanhThao(n, now) { const m = {}; for (let i = 0; i < n; i++) m[(i % 3 ? 'e:' : 't:') + 'k' + i] = { r: '11011010', t: now - R(0, 20) * NGAY, b: R(0, 6), d: now + R(0, 14) * NGAY }; return m; }
const J = JSON.stringify;

function coBan(now, o) { // các khoá chung
  return {
    shushi_en_v1: J(tienDo(o.nBai)), shushi_scores: J(diem(o.nBai)),
    shushi_hist: J(Array.from({ length: Math.min(200, o.nBai * 2) }, (_, i) => ({ i: pick(UNITS_T), t: now - i * NGAY / 2, s: R(5, 10), c: R(5, 10), q: 10, h: 0 }))),
    shushi_alog: J(nhatKy(o.alog, now)), shushi_log: J(nhatKy(o.log, now)),
    shushi_mst: J(thanhThao(o.mst, now)), shushi_err: J(Object.fromEntries(GENS.map(g => [g, R(0, 30)]))),
    shushi_mins: J({ d: day(now), s: R(0, 2400) }), shushi_dst: J({ d: day(now), n: R(0, 20) }),
    shushi_x: J({ wk: { v: 17, t: now - NGAY }, tl: { v: { r: 30, l: 45 }, t: now - 3 * NGAY }, bd: { v: { 't8:1': 9, 't9:1': 7 }, t: now - NGAY } }),
    shushi_name: 'Bé (giả lập)', shushi_name_t: String(now - 9 * NGAY), shushi_sub: 't', shushi_engrp: 'lop',
    shushi_bdg: J({ 't8:1': 9, 't9:1': 7, 't26:0': 10 }), shushi_bdgw: J(['g1', 'x1']),
    shushi_fun: J({ 't8:river': 3, 'u1:bb': 2 }), shushi_funs: J({ 't8:river': 3 }),
    ...(o.scr ? { shushi_scr: J(netVe(o.scr, now)) } : {}),
  };
}

function F(ten, now = Date.UTC(2026, 11, 18, 8)) {
  seed = 12345 + ten.charCodeAt(1) * 7 + (ten.charCodeAt(2) || 0);
  switch (ten) {
    case 'F0': return {}; // máy mới
    case 'F1': return coBan(now, { nBai: 20, alog: 300, log: 20, mst: 30, scr: 30 }); // dùng vài tuần
    case 'F2': return { ...coBan(now, { nBai: 95, alog: 1500, log: 1500, mst: 120, scr: 400 }), shushi_fam: '4829173650' }; // trần thật của 19e (log không gửi được nên đầy 1500)
    case 'F2b': { // F2 + khoá đệm để chạm ~95% hạn mức (thử lỗi đầy bộ nhớ)
      const d = F('F2', now); let tong = Object.entries(d).reduce((m, [k, v]) => m + k.length + v.length, 0); let i = 0;
      while (tong < HAN_MUC * 0.95) { const v = 'x'.repeat(Math.min(65536, Math.floor(HAN_MUC * 0.95 - tong))); const k = 'zz_dem_' + (i++); d[k] = v; tong += k.length + v.length; }
      return d;
    }
    case 'F3': return { ...coBan(now, { nBai: 40, alog: 900, log: 0, mst: 80, scr: 60 }), shushi_fam: '4829173650' }; // 3 tuần học đều, đã đồng bộ
    case 'F4': { const d = F('F1', now); d.shushi_x = '{"wk":{"v":{"w":17,"at":1'; return d; } // 1 khoá hỏng JSON
    case 'F5': { const d = F('F1', now); d.shushi_mst = '{"t:k0":{"r":"1101'; d.shushi_alog = d.shushi_alog.slice(0, -5000); return d; } // nhiều khoá hỏng
    case 'F6': { const d = coBan(now, { nBai: 15, alog: 0, log: 0, mst: 0, scr: 0 }); ['shushi_alog', 'shushi_log', 'shushi_mst', 'shushi_bdg', 'shushi_bdgw', 'shushi_fun', 'shushi_funs', 'shushi_mins', 'shushi_dst'].forEach(k => delete d[k]); return d; } // máy cũ (trước 18m)
    case 'F7': return { ...coBan(now, { nBai: 30, alog: 500, log: 200, mst: 50, scr: 20 }), shushi_fam: '4829173650', shushi_synct: String(now - 3 * NGAY) }; // có mã, hàng đợi chưa gửi
    case 'F8': return { shushi_role: J('parent'), shushi_fam: '4829173650', shushi_pw: J({ s: 'abc12345', h: 'giaLap' }) }; // máy bố mẹ
    case 'F9': { const d = F('F2', now); for (const k of ['shushi_alog', 'shushi_scr', 'shushi_en_v1']) d[k] = d[k].slice(0, Math.floor(d[k].length / 2)); return d; } // khoá lớn bị cắt cụt
    case 'F10A': return { ...F('F7', now), _ghiChu: 'Máy A, đồng hồ CHẬM 2 ngày' };
    case 'F10B': return { ...F('F7', now + 2 * NGAY), _ghiChu: 'Máy B, đồng hồ NHANH 2 ngày' };
    default: throw Error('Không có bộ ' + ten);
  }
}
const DANH_SACH = ['F0', 'F1', 'F2', 'F2b', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10A', 'F10B'];
const kichThuoc = d => Object.entries(d).reduce((m, [k, v]) => m + k.length + String(v).length, 0);
module.exports = { F, DANH_SACH, kichThuoc, HAN_MUC };

if (require.main === module) {
  for (const t of DANH_SACH) { const d = F(t); const n = kichThuoc(d); console.log(t.padEnd(5), String(Object.keys(d).length).padStart(3), 'khoá', String(n).padStart(9), 'ký tự', (100 * n / HAN_MUC).toFixed(1) + '%'); }
}
