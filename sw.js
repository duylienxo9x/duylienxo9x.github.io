// Chạy offline: mạng trước, hết mạng thì dùng bản đã lưu. Đổi VER khi cập nhật.
const VER = 'cubong-v20261222k';
const FILES = ['toan.json', 'de-hk1.json', 'tiengviet.json', './', 'index.html', 'units.json', 'manifest.webmanifest', 'huong-dan.html', 'icon-192.png', 'icon-512.png', 'audio/en/index.json', 'audio/vi/index.json', 'audio/vi/dung-roi.mp3', 'audio/vi/dung-roi-gioi-lam.mp3', 'audio/vi/dung-roi-tuyet-voi.mp3', 'audio/vi/dung-roi-gioi-qua.mp3', 'audio/vi/doc-dung-roi.mp3'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VER).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('cubong-') && k !== VER).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { const c = r.clone(); caches.open(VER).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
