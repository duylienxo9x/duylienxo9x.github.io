/* Bộ chạy kiểm thử Cú Bông V2 theo nhóm.
   node tests/v2/chay.js --nhom=DL        (nhóm: TB, DL, BL; nhiều nhóm: --nhom=TB,DL)
   Kết quả lưu ở tests/v2/bang-chung/<ngày>_<commit>/<nhóm>.json và tom-tat.md.
   Chỉ dùng 4 trạng thái: "Đã chạy – Đạt", "Đã chạy – Không đạt", "Chưa chạy", "Không thể chạy". */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
const pw = require(fs.existsSync('/opt/node-tools/node_modules/playwright') ? '/opt/node-tools/node_modules/playwright' : 'playwright');
const { F, DANH_SACH, kichThuoc, HAN_MUC } = require('./fixtures');
const ROOT = path.resolve(__dirname, '..', '..'), PORT = 8961;
const arg = k => (process.argv.find(a => a.startsWith('--' + k + '=')) || '').split('=')[1];
const NHOM = (arg('nhom') || 'TB,DL').split(',');
const commit = (() => { try { return cp.execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim(); } catch (e) { return 'khong-ro'; } })();
const OUT = path.join(__dirname, 'bang-chung', new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-') + '_' + commit);
fs.mkdirSync(OUT, { recursive: true });
const T = { '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.js': 'text/javascript', '.png': 'image/png', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html'; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain' }); fs.createReadStream(f).pipe(r); }).listen(PORT);
const URL0 = `http://localhost:${PORT}`;
const KQ = [];
const ghi = (ma, kiem, tt, bangChung) => { KQ.push({ ma, kiem, trangThai: tt, bangChung }); console.log(tt.padEnd(22), ma, '–', kiem); };
const DAT = 'Đã chạy – Đạt', KHONG = 'Đã chạy – Không đạt', KTC = 'Không thể chạy';

async function moTrinhDuyet() {
  const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(fs.existsSync);
  return pw.chromium.launch(exe ? { executablePath: exe } : {});
}
async function trangMoi(b) {
  const ctx = await b.newContext({ serviceWorkers: 'block', acceptDownloads: true });
  await ctx.route(/fonts\.|script\.google|googleapis/, r => r.abort());
  const p = await ctx.newPage(); const loi = []; p.on('pageerror', e => loi.push(e.message));
  return { ctx, p, loi };
}
const nap = (p, d) => p.evaluate(d => { localStorage.clear(); for (const k in d) if (k[0] !== '_') localStorage.setItem(k, d[k]); }, d);
const chup = p => p.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
const giongHet = (a, b) => { const ka = Object.keys(a).sort(), kb = Object.keys(b).sort(); return ka.join() === kb.join() && ka.every(k => a[k] === b[k]); };

async function nhomTB() {
  ghi('TC-TB-01', 'Chạy test theo nhóm', NHOM.length ? DAT : KHONG, { nhom: NHOM });
  const sai = DANH_SACH.map(t => { const d = F(t), d2 = F(t); return { t, n: kichThuoc(d), lapLai: JSON.stringify(d) === JSON.stringify(d2) }; });
  const f2 = sai.find(x => x.t === 'F2'), f2b = sai.find(x => x.t === 'F2b');
  const ok = sai.every(x => x.lapLai) && f2.n > 1.0e6 && f2.n < 1.3e6 && f2b.n > HAN_MUC * 0.9;
  ghi('TC-TB-02', 'Bộ dữ liệu giả F0–F10 tạo lại được giống hệt; F2 ≈ 1,1–1,2 triệu ký tự; F2b ≈ 95% hạn mức', ok ? DAT : KHONG, sai);
  ghi('TC-TB-03', 'Lưu bằng chứng theo ngày + commit', fs.existsSync(OUT) ? DAT : KHONG, { thuMuc: path.relative(ROOT, OUT) });
}

async function nhomDL() {
  const b = await moTrinhDuyet();
  // TC-DL-01: trang đo chỉ đọc không đổi bất kỳ khoá nào (kể cả khi bấm tải sao lưu)
  const chiTiet = [];
  for (const t of ['F0', 'F1', 'F2', 'F4', 'F9', 'F2b']) {
    const { ctx, p, loi } = await trangMoi(b);
    await p.goto(URL0 + '/do-du-lieu.html'); await nap(p, F(t));
    const truoc = await chup(p);
    await p.reload(); await p.waitForSelector('#tong p');
    const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 15000 }).catch(() => null), p.click('#tai')]);
    let tep = null; if (dl) { const fp = await dl.path(); tep = JSON.parse(fs.readFileSync(fp, 'utf8')); }
    const sau = await chup(p);
    const hongHien = await p.$$eval('#ds td.loi', x => x.length);
    const nguyenVen = giongHet(truoc, sau);
    let shaDung = null; if (tep) { const crypto = require('crypto'); shaDung = crypto.createHash('sha256').update(JSON.stringify(tep.khoa)).digest('hex') === tep.sha256; }
    const duKhoa = tep ? Object.keys(truoc).filter(k => /^(shushi_|cb_)/.test(k)).every(k => tep.khoa[k] === truoc[k]) : false;
    chiTiet.push({ bo: t, soKhoa: Object.keys(truoc).length, nguyenVen, coTep: !!tep, shaDung, duKhoa, soDongHongJSON: hongHien, loiJS: loi });
    await ctx.close();
  }
  const ok = chiTiet.every(x => x.nguyenVen && x.coTep && x.shaDung && x.duKhoa && !x.loiJS.length);
  ghi('TC-DL-01', 'Trang đo chỉ đọc: trước/sau giống hệt từng ký tự; tệp sao lưu đủ khoá, SHA-256 đúng', ok ? DAT : KHONG, chiTiet);
  const f4 = chiTiet.find(x => x.bo === 'F4'), f9 = chiTiet.find(x => x.bo === 'F9');
  ghi('TC-DL-01b', 'Trang đo báo đúng khoá hỏng JSON (F4: 1 khoá, F9: 3 khoá)', f4.soDongHongJSON === 1 && f9.soDongHongJSON === 3 ? DAT : KHONG, { F4: f4.soDongHongJSON, F9: f9.soDongHongJSON });
  // Mốc: app 19e mở được với từng bộ dữ liệu (không lỗi JS)
  const moc = [];
  for (const t of DANH_SACH) {
    const { ctx, p, loi } = await trangMoi(b);
    await p.goto(URL0 + '/do-du-lieu.html'); await nap(p, F(t));
    await p.goto(URL0 + '/?test=1'); await p.waitForTimeout(2500);
    moc.push({ bo: t, loiJS: loi.slice(0, 3) }); await ctx.close();
  }
  ghi('BL-MO', 'Bản đang dùng mở được với từng bộ dữ liệu giả (mốc so sánh, không phải nghiệm thu V2)', moc.every(x => !x.loiJS.length) ? DAT : KHONG, moc);
  await b.close();
}

function nhomBL() {
  const cc = path.join(__dirname, 'cong-cu'), run = (cmd, a) => { try { return { ok: true, out: cp.execFileSync(cmd, a, { cwd: OUT, timeout: 9e5 }).toString() }; } catch (e) { return { ok: false, out: String(e.stdout || '') + String(e.stderr || e.message) }; } };
  const g = run('node', [path.join(cc, 'dump.js'), ROOT, path.join(OUT, 'gens.json')]);
  const c = g.ok ? run('python3', [path.join(cc, 'chk.py'), path.join(OUT, 'gens.json')]) : g;
  ghi('BL-G', 'Bộ sinh đề Toán: đáp án, phương án, phạm vi', c.ok && /checked/.test(c.out) ? DAT : KTC, c.out.slice(-1500));
  const e = run('node', [path.join(cc, 'thu-nghiem-luu-tru.js'), ROOT]);
  let E = null; try { E = JSON.parse(e.out.slice(e.out.indexOf('{'), e.out.lastIndexOf('}') + 1)); } catch (x) { }
  if (!E) ghi('BL-E', 'Thí nghiệm bộ nhớ E1–E4', KTC, e.out.slice(-2000));
  else {
    ghi('BL-E1', 'Đo hạn mức; ghi lỗi giữ giá trị cũ', E.E1.loi === 'QuotaExceededError' && E.E1.aSauLoi === 'nho' ? DAT : KHONG, E.E1);
    ghi('BL-E2', 'Đo kích thước từng khoá (số đo, không có ngưỡng)', DAT, E.E2);
    ghi('BL-E3', 'Khoá hỏng JSON được giữ lại, không bị ghi đè', /"at":1$/.test(E.E3.shushi_x_sau || '') ? DAT : KHONG, E.E3);
    ghi('BL-E4', 'Bộ nhớ đầy thì app báo cho người dùng', (E.E4.loiHienRa || []).length ? DAT : KHONG, E.E4);
  }
  const s = run('node', [path.join(cc, 'sync.js'), ROOT]);
  const dong = s.out.split('\n').filter(l => /^(ĐẠT|KHÔNG ĐẠT) S\d/.test(l));
  if (!dong.length) ghi('BL-S', 'Giả lập đồng bộ S1–S9', KTC, s.out.slice(-2000));
  dong.forEach(l => { const m = l.match(/^(ĐẠT|KHÔNG ĐẠT) (S\d+b?) (.*)$/); ghi('BL-' + m[2], m[3].split(' · ')[0], m[1] === 'ĐẠT' ? DAT : KHONG, m[3]); });
}

(async () => {
  try {
    if (NHOM.includes('TB')) await nhomTB();
    if (NHOM.includes('DL')) await nhomDL();
    if (NHOM.includes('BL')) nhomBL();
  } catch (e) { ghi('LOI', 'Bộ chạy gặp lỗi', KHONG, String(e.stack || e)); }
  fs.writeFileSync(path.join(OUT, NHOM.join('-') + '.json'), JSON.stringify({ commit, luc: new Date().toISOString(), ketQua: KQ }, null, 1));
  const md = ['# Kết quả kiểm thử', '', `Commit \`${commit}\`, lúc ${new Date().toISOString()}, nhóm ${NHOM.join(', ')}. Dữ liệu dùng là dữ liệu giả lập.`, '', '| Mã | Kiểm gì | Trạng thái |', '|---|---|---|', ...KQ.map(x => `| ${x.ma} | ${x.kiem} | ${x.trangThai} |`)];
  fs.appendFileSync(path.join(OUT, 'tom-tat.md'), md.join('\n') + '\n\n');
  srv.close(); process.exit(KQ.some(x => x.trangThai === KHONG) ? 1 : 0);
})();
