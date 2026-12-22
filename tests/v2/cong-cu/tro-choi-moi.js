// Chơi thật từng trò nhiều ván liền, đếm câu của ván sau trùng ván ngay trước và trùng trong cùng ván.
// Chạy trong thư mục repo:  node tests/v2/cong-cu/tro-choi-moi.js [--van=5] [--moi] [--ro]
//   --moi: máy mới, con chưa học bài nào; --ro: in từng câu của từng ván
const http = require('http'), fs = require('fs'), path = require('path');
let pw; for (const p of ['playwright', '/opt/node-tools/node_modules/playwright']) { try { pw = require(p); break } catch (e) {} }
const VAN = +((process.argv.find(a => a.startsWith('--van=')) || '=5').split('=')[1]), MOI = process.argv.includes('--moi');
const ROOT = path.resolve(__dirname, '../../..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.js': 'text/javascript', '.mp3': 'audio/mpeg', '.png': 'image/png' };
const srv = http.createServer((q, r) => {
  const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, p === '/' ? '/index.html' : p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end() }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'text/plain' }); fs.createReadStream(f).pipe(r)
});
const HOC = ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't10', 't11', 't12', 'u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'a1', 'a2'];
const TRO = ['river', 'shop', 'clock', 'scale', 'hunt', 'bb', 'door', 'fish'];
const wait = ms => new Promise(r => setTimeout(r, ms));

// Chạy trong trang: đọc câu đang hiện, rồi bấm đáp án đúng. Trả về null khi chưa có câu mới.
function buoc(k) {
  const q = __cb.q; if (!q || q === window._cu) return null; window._cu = q;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], T = s => ($(s) || {}).innerText || '';
  const id = {
    river: () => T('#rvq .tq') + '|' + q.ans + '|' + (($('#rvq .mpic') || {}).innerHTML || ''), shop: () => T('#spIt').replace(/\s+/g, ' '), clock: () => T('#ckQ'),
    scale: () => T('#scQ').replace(/^.*?: /, '').split(' nặng')[0] + ' ' + q.need + 'kg', hunt: () => q.T + ':' + (q.ks || []).join(','), bb: () => q.ans, door: () => q.ans, fish: () => q.ans
  }[k]();
  const doi = (r, L, f) => L.forEach(n => { while (r >= n) { f(n); r -= n } });
  setTimeout(() => ({
    river: () => $$('#rvs button').find(b => b.dataset.v === q.ans).click(),
    shop: () => { doi(q.need, [50, 20, 10, 5, 2, 1], n => $('[data-n="' + n + '"]').click()); $('#spPay').click() },
    clock: () => { for (let i = 0; i < q.h % 12; i++) $('[data-c=h1]').click(); for (let i = 0; i < q.m / 15; i++) $('[data-c=m15]').click(); $('#ckOk').click() },
    scale: () => doi(q.need, [5, 2, 1], n => $('[data-w="' + n + '"]').click()),
    hunt: () => $$('.hs').filter(g => g.dataset.k === q.T).forEach(g => g.dispatchEvent(new MouseEvent('click', { bubbles: true }))),
    bb: () => $$('#bb button')[q.opts.indexOf(q.ans)].click(), door: () => $$('#drO [data-k]')[q.opts.indexOf(q.ans)].click(),
    fish: () => $$('#fs button').find(b => b.dataset.c === q.ans).click()
  })[k](), 30);
  return id;
}

async function choi(br, k) {
  const pg = await br.newPage({ viewport: { width: 390, height: 844 } }), err = [], van = [];
  pg.on('pageerror', e => err.push(e.message));
  await pg.route(/fonts\.(googleapis|gstatic)|script\.google/, r => r.abort());
  await pg.goto(`http://localhost:${srv.address().port}/?test=1`);
  await pg.waitForFunction(() => window.__cb && __cb.ALL && (__cb.ALL().en || []).length && (__cb.ALL().toan || []).length);
  await pg.evaluate(({ L, k }) => {
    L.forEach(id => { __cb.prog()[id] = [true] }); __cb.home();
    document.querySelector('#btnGames').click(); document.querySelector('[data-game="' + k + '"]').click();
  }, { L: MOI ? [] : HOC, k });
  for (let v = 0; v < VAN; v++) {
    const cau = [], t0 = Date.now();
    while (!await pg.isVisible('#fAg')) {
      if (Date.now() - t0 > 60000) { err.push('kẹt ở ván ' + (v + 1)); break }
      const st = await pg.evaluate(buoc, k); if (st) cau.push(st); await wait(60);
    }
    van.push(cau); if (err.length) break;
    if (v < VAN - 1) await pg.click('#fAg');
  }
  await pg.close(); return { k, van, err };
}

(async () => {
  await new Promise(r => srv.listen(0, r));
  const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(fs.existsSync), br = await pw.chromium.launch(exe ? { executablePath: exe } : {});
  let loi = 0;
  for (let i = 0; i < TRO.length; i += 4) for (const { k, van, err } of await Promise.all(TRO.slice(i, i + 4).map(k => choi(br, k)))) {
    const trung = van.slice(1).map((c, v) => c.filter(x => van[v].includes(x)).length), trong = van.map(c => c.length - new Set(c).size);
    loi += err.length;
    console.log(`${k.padEnd(6)} trùng ván ngay trước ${trung.reduce((a, b) => a + b, 0)}/${van.slice(1).flat().length} · lặp trong ván ${trong} ${err.length ? '❌ ' + err.join('; ') : ''}`);
    if (process.argv.includes('--ro')) van.forEach((c, v) => console.log('   ván ' + (v + 1) + ': ' + c.map(x => x.replace(/<[^>]*>/g, '').slice(0, 60)).join(' / ')));
  }
  await br.close(); srv.close(); process.exit(loi ? 1 : 0);
})();
