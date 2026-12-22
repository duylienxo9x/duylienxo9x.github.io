// Chạy offline: mạng trước, hết mạng thì dùng bản đã lưu. Đổi VER khi cập nhật.
const VER = 'cubong-v20261222x';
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
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { const c = r.clone(); if (!laAm(e.request.url)) caches.open(VER).then(x => x.put(e.request, c)); else if (r.status === 200) caches.open(AM).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
