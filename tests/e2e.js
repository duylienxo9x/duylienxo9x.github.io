// Kiểm thử tự động app Cú Bông: bot tự bấm qua mọi bài, mọi chặng, kiểm nội dung Toán và tìm lỗi.
// Chạy trong thư mục repo:  node tests/e2e.js [--quick] [--only=t1,u2] [--shots=/tmp/e2e]
// Cần Playwright (npm i -D playwright, hoặc có sẵn trong máy) và Chrome/Chromium.
// Kết quả: in báo cáo, ghi tests/e2e-report.json; mã thoát 1 nếu có lỗi.
const http = require('http'), fs = require('fs'), path = require('path');
let pw; for (const p of ['playwright', '/opt/node-tools/node_modules/playwright']) { try { pw = require(p); break } catch (e) {} }
if (!pw) { console.error('Thiếu Playwright: npm i -D playwright'); process.exit(2) }
const arg = k => (process.argv.find(a => a.startsWith('--' + k + '=')) || '').split('=')[1];
const QUICK = process.argv.includes('--quick'), ONLY = arg('only') ? arg('only').split(',') : null, SHOTS = arg('shots');
const ROOT = path.resolve(__dirname, '..'), PORT = 8700 + Math.floor(Math.random() * 200);
const TYPES = { '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.js': 'text/javascript', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html'; const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'text/plain' }); fs.createReadStream(f).pipe(r) }).listen(PORT);
const bugs = [], info = [], bug = (where, what) => { bugs.push({ where, what }); console.log('  ❌ ' + where + ': ' + what) };
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(fs.existsSync);
  const browser = await pw.chromium.launch(exe ? { executablePath: exe } : {});
  const errs = [];
  const newPage = async (vp, theme) => {
    const pg = await browser.newPage({ viewport: vp, colorScheme: theme || 'light' });
    pg.on('pageerror', e => errs.push(e.message));
    pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()) });
    await pg.route(/fonts\.(googleapis|gstatic)|script\.google/, r => r.abort());
    await pg.goto(`http://localhost:${PORT}/?test=1`); await pg.waitForFunction(() => window.__cb && __cb.ALL && Object.keys(__cb.ALL()).length === 3 && (__cb.ALL().en || []).length);
    return pg;
  };
  const flushErr = where => { while (errs.length) bug(where, 'Lỗi JavaScript: ' + errs.shift()) };

  // ---------- 1. Bộ sinh đề Toán ----------
  console.log('1) Bộ sinh đề Toán');
  let pg = await newPage({ width: 390, height: 844 });
  const gen = await pg.evaluate(N => { const out = [], G = __cb.G;
    for (const g in G) { const seen = {}; for (let k = 0; k < N; k++) { let q; try { q = G[g](); q.g = g } catch (e) { out.push([g, 'sinh đề lỗi: ' + e.message]); break }
      const t = JSON.stringify(q.col || q.typ ? [q.q, q.ans] : [q.q, q.ans, q.opts]);
      const err = !q.q ? 'thiếu đề' : q.ans == null ? 'thiếu đáp án' : /undefined|NaN|null|\[object/.test(t) ? 'có chữ undefined/NaN: ' + t
        : q.sl && (q.sl.map(x => x.a || x).join(' ') !== q.ans || q.ans.length > 16 || !q.sl.some(x => x.a)) ? 'câu nhiều ô không khớp đáp án: ' + t
        : q.typ && !q.sl && !/^\d+$/.test(q.ans) ? 'câu tự gõ đáp án không phải số: ' + t
        : !q.col && !q.typ && (!Array.isArray(q.opts) || !q.opts.includes(q.ans)) ? 'đáp án không nằm trong lựa chọn: ' + t
        : !q.col && !q.typ && new Set(q.opts).size !== q.opts.length ? 'lựa chọn bị trùng: ' + t
        : !q.col && !q.typ && q.opts.length < 3 ? 'ít hơn 3 lựa chọn: ' + t : '';
      if (err && !seen[err.slice(0, 30)]) { seen[err.slice(0, 30)] = 1; out.push([g, err]) }
      try { const s = __cb.solve(q); if (!s || !s.hint || !Array.isArray(s.sol) || !s.sol.length) out.push([g, 'lời giải trống: ' + q.q]);
        else if (/undefined|NaN/.test(s.hint + s.sol.join())) out.push([g, 'lời giải có undefined/NaN: ' + q.q + ' → ' + s.sol.join(' | ')]) } catch (e) { out.push([g, 'solve lỗi: ' + e.message + ' · ' + q.q]) }
      if (out.length > 40) return out } }
    return out.concat([['_', Object.keys(G).length]]) }, QUICK ? 60 : 300);
  const nG = gen.pop()[1]; info.push(nG + ' dạng Toán × ' + (QUICK ? 60 : 300) + ' đề');
  gen.forEach(([g, e]) => bug('Toán/' + g, e)); console.log('  ' + nG + ' dạng đã kiểm');

  // ---------- 2. Nội dung JSON ----------
  console.log('2) Nội dung JSON');
  const cont = await pg.evaluate(() => { const out = [], A = __cb.ALL(), ids = {};
    Object.entries(A).forEach(([s, L]) => L.forEach(u => { if (ids[u.id]) out.push([u.id, 'trùng id']); ids[u.id] = 1;
      const pics = {}; (u.words || []).forEach(w => { const k = w.pic; if (k && pics[k] && pics[k] !== (w.en || w.w)) out.push([u.id, 'hai từ cùng hình ' + k + ': ' + pics[k] + ' / ' + (w.en || w.w)]); pics[k] = w.en || w.w });
      if (s === 'toan' && !u.test && (!u.gen || !u.gen.length)) out.push([u.id, 'bài Toán không có dạng bài (gen)']);
      (u.gen || []).forEach(g => { if (!__cb.G[g]) out.push([u.id, 'dạng không tồn tại: ' + g]) });
      (u.exam || []).forEach(x => (x.gen || []).forEach(g => { if (!__cb.G[g]) out.push([u.id, 'đề dùng dạng không tồn tại: ' + g]) })) }));
    return out });
  cont.forEach(([u, e]) => bug('Nội dung/' + u, e));

  // ---------- 3. Bot làm từng chặng ----------
  console.log('3) Bot làm từng chặng của mọi bài');
  const units = await pg.evaluate(() => Object.values(__cb.ALL()).flat().map(u => ({ id: u.id, n: __cb.steps(u) })));
  // một nước đi của bot; trả về mô tả, 'END' khi xong chặng
  const tick = acc => pg.evaluate(acc => {
    const vis = e => e && e.offsetParent !== null && !e.disabled, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    const M = $('#modal'), mt = M.classList.contains('hide') ? '' : $('#modalBox').innerText;
    if (mt) { if (/ngôi sao|sticker|ôn xong|Gần được rồi|Bài hôm nay|điểm/i.test(mt) && $('#mOk')) return 'END:' + mt.replace(/\s+/g, ' ').slice(0, 60);
      const b = $('#mOk') || $('#modalBox button'); if (b) { b.click(); return 'modal:' + mt.slice(0, 30) } }
    if ($('#playView').classList.contains('hide') && !$('#unitView').classList.contains('hide')) return 'END:chưa đạt, về bài học';
    const st = $('#stage'), txt = st.innerText;
    if (/\bundefined\b|\bNaN\b|\[object /.test(txt)) return 'BUG:hiện chữ lạ trên màn: ' + txt.replace(/\s+/g, ' ').slice(0, 120);
    if (document.documentElement.scrollWidth > innerWidth + 2) return 'BUG:tràn ngang ' + document.documentElement.scrollWidth + 'px';
    for (const id of ['#qNext', '#fxStep', '#fxGot', '#fxOk', '#fin', '#next', '#go', '#sh', '#skip']) { const b = $(id); if (vis(b)) { b.click(); return 'click ' + id } }
    { const b = $('#tlBo') || $('[data-muc]') || ($('#tlSoat') && $('#tlOk')); if (vis(b)) { b.click(); return 'chấm tự luận' } }
    { const v = $('#essayVo'), b = vis(v) ? v : $('#essayPaper'); if (vis(b)) { b.click(); return 'làm trên giấy' } }
    const said = $$('#stage button.ghost').find(b => vis(b) && /Con nói rồi/.test(b.textContent)); if (said) { said.click(); return 'nói rồi' }
    const mic = $$('#stage button.mic').find(vis); if (mic && !mic.dataset.t) { mic.dataset.t = 1; mic.click(); return 'mic' }
    const q = (window.__cb || {}).q || {};
    const opts = $$('#stage .opt').filter(vis);
    if (opts.length && q.opts) { const ok = Math.random() < acc; const want = opts.find(b => q.opts[+b.dataset.k] === q.ans), wrong = opts.filter(b => b !== want);
      const b = ok || !wrong.length ? want : wrong[Math.floor(Math.random() * wrong.length)]; if (!b) return 'BUG:không có nút đáp án đúng (' + q.ans + ')'; b.click(); return ok ? 'đúng' : 'sai' }
    const keys = $$('#stage [data-d]').filter(vis);
    if (keys.length && q.sl) { const ok = Math.random() < acc, B = q.sl.filter(x => x.a), hit = d => keys.find(k => k.dataset.d === d).click();
      [...document.querySelectorAll('#stage .slc')][0].click();
      B.forEach((x, j) => { if (x.o) return hit(x.a); const a = !ok && j === B.length - 1 ? String(+x.a + 1) : x.a; a.split('').forEach(hit); hit('ok') }); return 'viết phép tính ' + (ok ? 'đúng' : 'sai') }
    if (keys.length && (q.col || q.typ)) { const ok = Math.random() < acc, a = ok ? String(q.ans) : String(+q.ans + 1);
      (q.typ ? a.split('') : a.split('').reverse()).forEach(d => keys.find(k => k.dataset.d === d).click()); keys.find(k => k.dataset.d === 'ok').click(); return (q.typ ? 'tự gõ ' : 'đặt tính ') + (ok ? 'đúng' : 'sai') }
    const nk = $$('#stage [data-nk]').filter(vis);
    if (nk.length && q.num) { const ok = Math.random() < acc, a = ok ? String(q.ans) : String(+q.ans + 1);
      a.split('').forEach(d => nk.find(k => k.dataset.nk === d).click()); nk.find(k => k.dataset.nk === '✓').click(); return 'tự gõ ' + (ok ? 'đúng' : 'sai') }
    const ti = $('#typedAnswer'); if (vis(ti) && vis($('#submitTyped'))) { const ok = Math.random() < acc; ti.value = ok ? String(q.ans) : 'zz'; $('#submitTyped').click(); return 'gõ chữ ' + (ok ? 'đúng' : 'sai') }
    const pool = $$('#pool .tile').filter(vis);
    if (pool.length && q.order) { const slot = $$('#slot .tile').map(t => t.textContent), need = q.order.split(' ')[slot.length];
      if (slot.join(' ') !== q.order.split(' ').slice(0, slot.length).join(' ')) { $$('#slot .tile')[slot.length - 1].click(); return 'gỡ thẻ' }
      const t = pool.find(t => t.textContent === need); if (!t) return 'BUG:thiếu thẻ "' + need + '"'; t.click(); return 'xếp ' + need }
    const sc = $$('#stage .scard').filter(vis);
    if (sc.length && q.story) { const n = $$('#stage .sslot.on').length, ok = Math.random() < acc, want = sc.find(b => +b.dataset.k === q.story[n]), wr = sc.filter(b => b !== want);
      const b = ok || !wr.length ? want : wr[0]; if (!b) return 'BUG:thiếu tranh số ' + (n + 1); b.click(); return 'xếp tranh' }
    const cards = $$('#stage .card'); if (cards.length && q.cards) { const open = cards.filter(c => c.classList.contains('open'));
      if (open.length === 1) { const id = q.cards[+open[0].dataset.k], m = cards.find(c => c !== open[0] && !c.classList.contains('got') && q.cards[+c.dataset.k] === id); m.click(); return 'lật cặp' }
      const c = cards.find(c => !c.classList.contains('got') && !c.classList.contains('open')); if (c) { c.click(); return 'lật' } }
    return 'chờ' }, acc);
  const playStep = async (where, start, acc = 0.75) => {
    try { await pg.evaluate(start) } catch (e) { bug(where, 'không mở được: ' + e.message.split('\n')[0]); return 'BUG' } let last = '', same = 0;
    for (let k = 0; k < 400; k++) { await sleep(k ? 60 : 150); let a; try { a = await tick(acc) } catch (e) { a = 'BUG:bot lỗi ' + e.message }
      if (a.startsWith('END')) return a; if (a.startsWith('BUG:')) { bug(where, a.slice(4)); return 'BUG' }
      const h = await pg.evaluate(() => document.querySelector('#stage').innerHTML.length + '|' + document.querySelector('#progBar').style.width);
      if (a === 'chờ') { same = h === last ? same + 1 : 0; if (same > 60) { bug(where, 'bị kẹt, bé không biết bấm gì tiếp (màn: ' + (await pg.evaluate(() => document.querySelector('#stage').innerText.replace(/\s+/g, ' ').slice(0, 100))) + ')'); return 'STUCK' } } else same = 0;
      last = h; flushErr(where) }
    bug(where, 'quá 400 thao tác chưa xong chặng'); return 'LONG' };
  let nStep = 0, nEnd = 0;
  for (const u of units) { if (ONLY && !ONLY.includes(u.id)) continue; if (QUICK && !/^(t1|t4|t17|u1|a1|w1|v1)$/.test(u.id)) continue;
    for (let i = 0; i < u.n; i++) { const r = await playStep(u.id + '/chặng ' + (i + 1), `__cb.run('${u.id}',${i})`); nStep++; if (r.startsWith('END')) nEnd++;
      if (SHOTS && r !== 'BUG' && i === 0) await pg.screenshot({ path: path.join(SHOTS, u.id + '.png') }); await pg.evaluate(() => __cb.home()) }
    flushErr(u.id); process.stdout.write('.') }
  console.log('\n  ' + nEnd + '/' + nStep + ' chặng bot làm xong'); info.push(nEnd + '/' + nStep + ' chặng làm xong');

  // ---------- 4. Luồng chính ----------
  console.log('4) Ôn tập, Bài hôm nay, Góc bố mẹ, sticker, cài app');
  for (const s of ['en', 'toan', 'tv']) { await pg.evaluate(s => __cb.sub(s), s); await playStep('Ôn tập ' + s, '__cb.review()'); await pg.evaluate(() => __cb.home()) }
  for (let k = 0; k < 3; k++) { const r = await playStep('Bài hôm nay việc ' + (k + 1), `document.querySelector('#tdGo') ? document.querySelector('#tdGo').click() : __cb.runPlan()`, 1); if (/Xong bài hôm nay/.test(r)) break; await pg.evaluate(() => { const b = document.querySelector('#mOk'); b && b.click() }) }
  await pg.evaluate(() => __cb.home());
  for (const [n, f] of [['Tóm tắt bố mẹ', '__cb.parentSum()'], ['Góc bố mẹ', '__cb.parent()'], ['Xem lại bài', "__cb.parent();document.querySelector('[data-pt=rev]').click();document.querySelector('[data-rf=\"1\"]').click()"], ['Sticker', '__cb.stickers()'], ['Cài app', '__cb.doInstall()']]) {
    await pg.evaluate(f); await sleep(300); const t = await pg.evaluate(() => document.querySelector('#modalBox').innerText);
    if (!t || /undefined|NaN|\[object/.test(t)) bug(n, 'nội dung lỗi: ' + t.slice(0, 100)); flushErr(n); await pg.evaluate(() => __cb.home()) }
  { await pg.evaluate(() => __cb.notebook()); await sleep(200); const t = await pg.evaluate(() => document.querySelector('#stage').innerText);
    if (!/Sổ tay|từ/.test(t) || /undefined|NaN|\[object/.test(t)) bug('Sổ tay từ', 'nội dung lỗi: ' + t.slice(0, 100)); flushErr('Sổ tay từ'); await pg.evaluate(() => __cb.home()) }
  const miss = await pg.evaluate(() => [...new Set(window.__cb.miss || [])]);
  info.push('câu Tiếng Anh chưa có file ghi âm (dùng giọng máy): ' + miss.length + (miss.length ? ' (vd: ' + miss.slice(0, 5).join(' | ') + ')' : ''));
  await pg.close();

  // ---------- 5. Giao diện các khổ màn ----------
  console.log('5) Giao diện điện thoại / máy tính, sáng / tối');
  for (const [vp, th] of [[{ width: 360, height: 740 }, 'light'], [{ width: 390, height: 844 }, 'dark'], [{ width: 1280, height: 800 }, 'light']]) {
    const p2 = await newPage(vp, th);
    for (const s of ['en', 'toan', 'tv']) { await p2.evaluate(s => __cb.sub(s), s); await sleep(200);
      const r = await p2.evaluate(() => { const o = []; if (document.documentElement.scrollWidth > innerWidth + 2) o.push('tràn ngang ' + document.documentElement.scrollWidth + 'px');
        const td = document.querySelector('#today'); if (td && td.getBoundingClientRect().top > innerHeight * 0.6) o.push('thẻ Bài hôm nay nằm quá thấp (y=' + Math.round(td.getBoundingClientRect().top) + ')');
        [...document.querySelectorAll('#home button, #top button')].filter(b => b.offsetParent && b.getBoundingClientRect().height < 44).slice(0, 3).forEach(b => o.push('nút nhỏ hơn 44px: "' + b.textContent.trim().slice(0, 20) + '" ' + Math.round(b.getBoundingClientRect().height) + 'px'));
        return o });
      r.forEach(e => bug(`Giao diện ${vp.width}px ${th} ${s}`, e));
      if (SHOTS) await p2.screenshot({ path: path.join(SHOTS, `home-${vp.width}-${th}-${s}.png`), fullPage: true }) }
    flushErr('Giao diện ' + vp.width); await p2.close() }

  await browser.close(); srv.close();
  const rep = { time: new Date().toISOString(), checked: info, bugs };
  fs.writeFileSync(path.join(__dirname, 'e2e-report.json'), JSON.stringify(rep, null, 1));
  console.log('\n==== KẾT QUẢ: ' + (bugs.length ? bugs.length + ' lỗi' : 'không thấy lỗi') + ' · đã kiểm: ' + info.join(', '));
  process.exit(bugs.length ? 1 : 0);
})().catch(e => { console.error(e); srv.close(); process.exit(2) });
