// Chạy offline: mạng trước, hết mạng thì dùng bản đã lưu. Đổi VER khi cập nhật.
const VER = 'cubong-v20261223f';
const AM = 'cubong-am-thanh'; // kho âm thanh (.mp3) riêng, KHÔNG xoá khi đổi VER
const FILES = ['toan.json', 'de-hk1.json', 'tiengviet.json', './', 'index.html', 'units.json', 'manifest.webmanifest', 'huong-dan.html', 'icon-192.png', 'icon-512.png', 'audio/en/index.json', 'audio/vi/index.json', 'audio/vi/manh.json', 'audio/vi/dung-roi.mp3', 'audio/vi/dung-roi-gioi-lam.mp3', 'audio/vi/dung-roi-tuyet-voi.mp3', 'audio/vi/dung-roi-gioi-qua.mp3', 'audio/vi/doc-dung-roi.mp3'];
const laAm = u => { const x = new URL(u); return x.origin === self.location.origin && /\/audio\/.*\.mp3$/.test(x.pathname); };
// Lên bản mới: chuyển âm thanh con đã nghe từ kho bản cũ sang kho riêng rồi mới xoá kho cũ.
async function donKho() {
  const am = await caches.open(AM);
  for (const k of (await caches.keys()).filter(k => k.startsWith('cubong-') && k !== VER && k !== AM)) {
    try {
      const c = await caches.open(k);
      for (const q of await c.keys()) if (laAm(q.url) && !(await am.match(q))) { const r = await c.match(q); if (r && r.status === 200) await am.put(q, r); }
    } catch (err) { /* chuyển lỗi thì vẫn dọn kho cũ như trước */ }
    await caches.delete(k);
  }
}
self.addEventListener('install', e => { e.waitUntil(caches.open(VER).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(donKho()); self.clients.claim(); });
// Âm thanh (23d): lấy trong kho trước nên mạng chậm vẫn nghe ngay; mỗi lần mở app, file nào nghe lại thì hỏi máy chủ một lần ở phía sau, có bản thu lại thì lần nghe sau dùng bản mới.
const daHoi = new Set();
async function traDoan(r, range) { // trình phát xin từng đoạn (Range): Safari cần trả lời 206
  const m = /^bytes=(\d*)-(\d*)$/.exec(range || '');
  if (!m || (!m[1] && !m[2])) return r;
  const b = await r.arrayBuffer(), N = b.byteLength, a = m[1] ? +m[1] : Math.max(0, N - +m[2]), z = m[1] && m[2] ? Math.min(+m[2], N - 1) : N - 1;
  if (a > z) return new Response(null, {status: 416, headers: {'Content-Range': 'bytes */' + N}});
  return new Response(b.slice(a, z + 1), {status: 206, headers: {'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Length': String(z - a + 1), 'Content-Range': `bytes ${a}-${z}/${N}`, 'Accept-Ranges': 'bytes'}});
}
async function amThanh(e) {
  const u = e.request.url, range = e.request.headers.get('range'), am = await caches.open(AM), co = await am.match(u) || await caches.match(u);
  const tai = () => fetch(u, {cache: 'no-cache'}).then(r => { if (r.status !== 200) return r; const c = r.clone(); e.waitUntil(am.put(u, c).catch(() => {})); return r; });
  if (co) { if (!daHoi.has(u)) { daHoi.add(u); e.waitUntil(tai().catch(() => daHoi.delete(u))); } return traDoan(co, range); }
  const r = await tai(); daHoi.add(u);
  return r.status === 200 && range !== 'bytes=0-' ? traDoan(r, range) : r; // Chrome xin 'bytes=0-': trả luôn để vừa tải vừa nghe
}
// Trang và dữ liệu: vẫn mạng trước; quá 5 giây chưa có trả lời mà máy có bản đã lưu thì dùng bản đã lưu.
const CHO = 5000;
function trang(e) {
  const mang = fetch(e.request, {cache: 'no-cache'}).then(r => { const c = r.clone(); e.waitUntil(caches.open(VER).then(x => x.put(e.request, c)).catch(() => {})); return r; });
  const luu = () => caches.match(e.request, {ignoreSearch: e.request.mode === 'navigate'});
  return new Promise((ok, loi) => {
    const t = setTimeout(() => luu().then(r => r && ok(r)), CHO);
    mang.then(r => { clearTimeout(t); ok(r); }, () => { clearTimeout(t); luu().then(r => r ? ok(r) : loi(new TypeError('offline'))); });
  });
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const cung = new URL(e.request.url).origin === self.location.origin;
  if (laAm(e.request.url)) return e.respondWith(amThanh(e));
  if (cung) return e.respondWith(trang(e));
  // khác nguồn (đồng bộ, phông chữ): như cũ, không giới hạn giờ
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { const c = r.clone(); caches.open(VER).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
