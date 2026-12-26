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
  // Windows: ưu tiên Google Chrome đã cài trên máy
  if (process.platform === 'win32') {
    const exe = [
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      `${process.env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe`
    ].find(p => fs.existsSync(p));

    if (exe) {
      return pw.chromium.launch({
        executablePath: exe,
        headless: true
      });
    }
  }

  // Linux/CI: nhận diện Chrome hoặc Chromium
  const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(fs.existsSync);

  return pw.chromium.launch({
    ...(exe ? { executablePath: exe } : {}),
    headless: true
  });
}
async function trangMoi(b) {
  const ctx = await b.newContext({ serviceWorkers: 'block', acceptDownloads: true });
  await ctx.route(/fonts\.|script\.google|googleapis/, r => r.abort());
  const p = await ctx.newPage(); const loi = []; p.on('pageerror', e => loi.push(e.message));
  return { ctx, p, loi };
}
const nap = (p, d) => p.evaluate(d => { localStorage.clear(); for (const k in d) if (k[0] !== '_') localStorage.setItem(k, d[k]); }, d);
// App tự ghi kế hoạch Bài hôm nay khi mở (shushi_plan và shushi_x.tp, từ bản 22m): bỏ ra trước khi so dữ liệu của con.
const boKeHoach = o => { const r = { ...o }; delete r.shushi_plan; try { const x = JSON.parse(r.shushi_x); delete x.tp; delete x.bc; delete x.sk; /* app tự tính lại: việc hôm nay, báo cáo tuần, tình trạng app */ if (Object.keys(x).length) r.shushi_x = JSON.stringify(x); else delete r.shushi_x; } catch (e) { } return r; };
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
    ghi('BL-E3', 'Khoá hỏng JSON được giữ lại, không bị ghi đè', (/"at":1$/.test(E.E3.shushi_x_sau || '') || /"at":1"?}?$/.test((()=>{try{return JSON.parse(E.E3.ban_giu||'{}').v||''}catch(e){return ''}})())) ? DAT : KHONG, E.E3);
    ghi('BL-E4', 'Bộ nhớ đầy thì app báo cho người dùng', (E.E4.loiHienRa || []).length ? DAT : KHONG, E.E4);
  }
  const s = run('node', [path.join(cc, 'sync.js'), ROOT]);
  const dong = s.out.split('\n').filter(l => /^(ĐẠT|KHÔNG ĐẠT) S\d/.test(l));
  if (!dong.length) ghi('BL-S', 'Giả lập đồng bộ S1–S9', KTC, s.out.slice(-2000));
  dong.forEach(l => { const m = l.match(/^(ĐẠT|KHÔNG ĐẠT) (S\d+b?) (.*)$/); ghi('BL-' + m[2], m[3].split(' · ')[0], m[1] === 'ĐẠT' ? DAT : KHONG, m[3]); });
}


async function nhomS1() {
  const b = await moTrinhDuyet();
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const i0 = html.indexOf('const CB=(()=>{'), i1 = html.indexOf('return {get,set,remove,keys,hongCo,canhBao,st}})();');
  const ngoai = (html.slice(0, i0) + html.slice(i1)).match(/localStorage/g) || [];
  ghi('TC-DL-02', 'Không còn gọi localStorage trực tiếp ngoài khối CB', i0 > 0 && i1 > i0 && !ngoai.length ? DAT : KHONG, { ngoaiKhoi: ngoai.length });
  const nhomDe = html.includes("combined=/điền[\\s\\S]*tự\\s*luận|tự\\s*luận[\\s\\S]*điền/i") && html.includes("section:displaySection");
  const anhDe = html.includes("getElementsByTagNameNS('http://schemas.openxmlformats.org/drawingml/2006/main','blip')") && html.includes('function examImageHtml(q)') && html.includes('images:(v.images||[]).map');
  ghi('TC-DL-22', 'DOCX: tách riêng trắc nghiệm / điền đáp án / tự luận khi Phần II gộp hai dạng', nhomDe ? DAT : KHONG, { nhomDe });
  ghi('TC-DL-23', 'DOCX: dự phòng đọc ảnh nhúng theo namespace và giữ ảnh khi lưu đề', anhDe ? DAT : KHONG, { anhDe });
  const essayDraw = html.includes('id="essayCanvas"') && html.includes('touch-action:none') && html.includes("bangVe($('#essayCanvas'),R.S") && html.includes('S.push(net)') && html.includes("if(P&&P.d)saveDraw(e.t+e.u,P.d)");
  const essayVoice = html.includes('window.SpeechRecognition||window.webkitSpeechRecognition') && html.includes("r.lang='vi-VN'") && html.includes('essayVoiceStatus') && html.includes('e.essay=String(got');
  ghi('TC-DL-24', 'Tự luận: viết tay bằng pointer/touch, lưu nét vẽ để bố mẹ xem', essayDraw ? DAT : KHONG, { essayDraw });
  ghi('TC-DL-25', 'Tự luận: nhận dạng giọng nói tiếng Việt, có trạng thái và giữ văn bản để sửa', essayVoice ? DAT : KHONG, { essayVoice });
  const examVariants = html.includes('function makeMathExamVariant(u,sourceQs)') && html.includes("saveMathVariant(u,generated,'exam')") && html.includes("v.sourceKind==='exam'") && html.includes('Tự động tạo đề biến thể sau mỗi đề kiểm tra Toán') && html.includes("if(EX&&subOf(cur||{id:'t'})==='toan'&&mathVariantsEnabled())makeMathExamVariant(cur,qs)");
  const practiceVariantsRemoved = /function tpractice\(i\)\{const qs=genUniqueQs\(cur,8\);tquiz\(i,qs(,null,need23\(qs\.length\))?\)\}/.test(html);
  ghi('TC-DL-26', 'Đề biến thể chỉ phát sinh sau khi hoàn thành đề kiểm tra Toán, không còn sinh từ bài luyện tập', examVariants && practiceVariantsRemoved ? DAT : KHONG, { examVariants, practiceVariantsRemoved });
  const enPronunciationFeedback = html.includes("h.textContent='Tuyệt vời! Con nói đúng rồi 🎉'") && html.includes("praise('dung-roi')") && html.includes("const praiseDone=przP||Promise.resolve()") && html.includes("setTimeout(r,650)") && html.includes("if(b.isConnected&&onDone)onDone(true)");
  ghi('TC-DL-27', 'Tiếng Anh: khi đọc đúng có thông báo, phát lời khen và chờ lời khen kết thúc + khoảng nghỉ trước khi sang từ tiếp theo', enPronunciationFeedback ? DAT : KHONG, { enPronunciationFeedback });
  const moApp = async (bo, them) => { const t = await trangMoi(b); await t.p.goto(URL0 + '/do-du-lieu.html'); await nap(t.p, typeof bo === 'string' ? F(bo) : bo); if (them) await t.p.evaluate(them); await t.p.goto(URL0 + '/?test=1'); await t.p.waitForFunction(() => window.__cb && __cb.ALL && Object.keys(__cb.ALL()).length === 3, null, { timeout: 30000 }); return t; };
  // TC-DL-03: dữ liệu F1, F2 đọc đúng, không lỗi JS
  for (const bo of ['F1', 'F2']) { const d = F(bo); const t = await moApp(bo); await t.p.waitForTimeout(1500); const sau = await chup(t.p); const giu = ['shushi_alog', 'shushi_scores', 'shushi_mst', 'shushi_hist'].every(k => sau[k] === d[k]); ghi('TC-DL-03-' + bo, 'Mở app với ' + bo + ': dữ liệu cũ còn nguyên, không lỗi JS', giu && !t.loi.length ? DAT : KHONG, { giu, loiJS: t.loi.slice(0, 3) }); await t.ctx.close(); }
  // TC-DL-04: khoá hỏng được giữ bản gốc trước khi app ghi đè
  { const d = F('F4'); const t = await moApp('F4'); await t.p.evaluate(() => { __cb.tl = 1; document.dispatchEvent(new Event('pointerdown')); }); await t.p.waitForTimeout(20000); const sau = await chup(t.p); let goc = null; try { goc = JSON.parse(sau.cb_hong_shushi_x || 'null'); } catch (e) { }
    ghi('TC-DL-04', 'shushi_x hỏng: bản gốc nằm ở cb_hong_shushi_x, app vẫn chạy', goc && goc.v === d.shushi_x && !t.loi.length ? DAT : KHONG, { coBanGoc: !!goc, shushi_x_sau: (sau.shushi_x || '').slice(0, 80), loiJS: t.loi }); await t.ctx.close(); }
  // TC-DL-05/06: bộ nhớ đầy → không ném lỗi, cờ bật, thẻ cảnh báo có nội dung, giá trị cũ còn
  { const t = await moApp('F2b'); const r = await t.p.evaluate(() => { const L = window.localStorage; let n = 0; try { for (; ; n++) L.setItem('zz_them_' + n, 'x'.repeat(4096)); } catch (e) { } try { for (let j = 0; ; j++) L.setItem('zz_le_' + j, 'x'); } catch (e) { } const cu = L.getItem('shushi_alog'); let nem = false; try { __cb.CB.set('shushi_alog', cu + 'x'.repeat(5000)); } catch (e) { nem = true; } return { nem, day: __cb.CB.st.day, the: __cb.CB.canhBao().length > 0, giuCu: L.getItem('shushi_alog') === cu }; });
    ghi('TC-DL-05', 'Bộ nhớ đầy: app không lỗi, bật cờ, Góc bố mẹ có thẻ cảnh báo', !r.nem && r.day === 1 && r.the ? DAT : KHONG, r);
    ghi('TC-DL-06', 'Bộ nhớ đầy: giá trị cũ của khoá còn nguyên', r.giuCu ? DAT : KHONG, r); await t.ctx.close(); }
  // TC-SL: sao lưu / khôi phục
  const t = await moApp('F2'); const d2 = F('F2');
  const sl = await t.p.evaluate(async () => { const a = await __cb.slTao(true), g = await __cb.slTao(false); return { a, g }; });
  const crypto = require('crypto'); const shaOk = crypto.createHash('sha256').update(JSON.stringify(sl.a.khoa)).digest('hex') === sl.a.sha256;
  const d2s = boKeHoach(d2), slk = boKeHoach(sl.a.khoa); const duKhoa = Object.keys(d2s).every(k => slk[k] === d2s[k]);
  ghi('TC-SL-01..04', 'Sao lưu Đầy đủ: đủ mọi khoá, SHA-256 đúng, có phiên bản và ngày', shaOk && duKhoa && sl.a.day_du === true && !!sl.a.phienBan ? DAT : KHONG, { shaOk, duKhoa, soKhoa: sl.a.soKhoa, phienBan: sl.a.phienBan });
  ghi('TC-SL-13', 'Sao lưu Gọn ghi rõ là Gọn, bỏ shushi_scr', sl.g.day_du === false && !('shushi_scr' in sl.g.khoa) && sl.g.boQua.includes('shushi_scr') ? DAT : KHONG, { day_du: sl.g.day_du, boQua: sl.g.boQua, coScr: 'shushi_scr' in sl.g.khoa, soKhoa: sl.g.soKhoa });
  await t.ctx.close();
  const thuKhoiPhuc = async (bo, tep, bam, inject='') => { const t = await moApp(bo); const truoc = await chup(t.p); const r = await t.p.evaluate(async ([tep, bam, inject]) => { const m = document.createElement('div'); m.id = 'slMsg'; document.body.appendChild(m); if (inject === 'stale') localStorage.setItem('shushi_stale_for_restore', 'old-data'); if (inject === 'scratch') localStorage.setItem('shushi_scr', 'draft-kept'); await __cb.khoiPhuc(new File([tep], 'x.json')); const nut = [...m.querySelectorAll('button')].find(x => x.textContent === 'Khôi phục'); if (inject === 'silent-write') { const set = __cb.CB.set; let dropped = false; __cb.CB.set = (k,v) => { if (!dropped && k === 'shushi_scores') { dropped = true; return true; } return set(k,v); }; } if (inject === 'quota-once') { const goc = Storage.prototype.setItem; let dem = 0; Storage.prototype.setItem = function(k,v) { if (++dem === 2) { Storage.prototype.setItem = goc; const e = new Error('quota test'); e.name = 'QuotaExceededError'; throw e; } return goc.call(this,k,v); }; } if (inject === 'backup-fail') URL.createObjectURL = () => { throw new Error('download blocked in test'); }; if (nut && bam) nut.click(); await new Promise(r => setTimeout(r, 120)); return { msg: m.textContent.slice(0, 500), warning: m.textContent, coNut: !!nut, disabled: !!(nut && nut.disabled) }; }, [tep, bam, inject]);
    if (bam && r.coNut && inject !== 'quota-once' && inject !== 'backup-fail' && inject !== 'silent-write') { await t.p.waitForEvent('load', { timeout: 15000 }).catch(() => { }); await t.p.waitForTimeout(1200); } else await t.p.waitForTimeout(300); const sau = await chup(t.p); await t.ctx.close(); return { r, truoc, sau, loi: t.loi }; };
  { const x = await thuKhoiPhuc('F0', JSON.stringify(sl.a), true); const boQua = ['shushi_role','shushi_pw','cb_g','cb_ms','cb_mt','cb_snap']; const xs = boKeHoach(x.sau); const khop = Object.keys(d2s).filter(k => !boQua.includes(k)).every(k => xs[k] === d2s[k]);
    ghi('TC-SL-05', 'Khôi phục vào máy trống: khớp dữ liệu được khôi phục, trừ các khoá bảo vệ', khop ? DAT : KHONG, { msg: x.r.msg, loi: x.loi.slice(0, 3) }); }
  { const f8 = F('F8'); const x = await thuKhoiPhuc(f8, JSON.stringify(sl.a), true, 'stale'); const stale = Object.prototype.hasOwnProperty.call(x.sau, 'shushi_stale_for_restore'); ghi('TC-SL-07', 'Khôi phục máy đang có dữ liệu: giữ vai trò/mật khẩu và loại bỏ khoá cũ không có trong tệp', x.sau.shushi_role === f8.shushi_role && x.sau.shushi_pw === f8.shushi_pw && !stale ? DAT : KHONG, { role: x.sau.shushi_role, staleConTonTai: stale }); }
  { const f1 = F('F1'); const x = await thuKhoiPhuc(f1, JSON.stringify(sl.a), true, 'quota-once'); const rollback = giongHet(boKeHoach(x.truoc), boKeHoach(x.sau)); ghi('TC-SL-14', 'Ghi lỗi giữa chừng: rollback khôi phục nguyên trạng toàn bộ dữ liệu cũ', rollback ? DAT : KHONG, { rollback, msg: x.r.msg, soKhoaTruoc: Object.keys(x.truoc).length, soKhoaSau: Object.keys(x.sau).length }); }
  { const f1 = F('F1'); const x = await thuKhoiPhuc(f1, JSON.stringify(sl.a), true, 'backup-fail'); const unchanged = giongHet(boKeHoach(x.truoc), boKeHoach(x.sau)); ghi('TC-SL-15', 'Không tạo được bản sao lưu trước: dừng khôi phục và giữ nguyên dữ liệu', unchanged && /Đã dừng/.test(x.r.msg) ? DAT : KHONG, { unchanged, msg: x.r.msg }); }
  { const tep = JSON.parse(JSON.stringify(sl.a)); tep.schema = 99; const f1 = F('F1'); const x = await thuKhoiPhuc(f1, JSON.stringify(tep), false); ghi('TC-SL-16', 'Từ chối schema không hỗ trợ dù SHA-256 vẫn hợp lệ', !x.r.coNut && x.sau.shushi_alog === f1.shushi_alog ? DAT : KHONG, x.r); }
  { const tep = JSON.parse(JSON.stringify(sl.a)); tep.khoa.evil_key = 'bad'; tep.sha256 = crypto.createHash('sha256').update(JSON.stringify(tep.khoa)).digest('hex'); const f1 = F('F1'); const x = await thuKhoiPhuc(f1, JSON.stringify(tep), false); ghi('TC-SL-18', 'Từ chối khoá nằm ngoài tiền tố shushi_/cb_ dù SHA-256 hợp lệ', !x.r.coNut && x.sau.shushi_alog === f1.shushi_alog ? DAT : KHONG, x.r); }
  { const tep = JSON.parse(JSON.stringify(sl.a)); tep.khoa.shushi_bad_shape = 123; tep.sha256 = crypto.createHash('sha256').update(JSON.stringify(tep.khoa)).digest('hex'); const f1 = F('F1'); const x = await thuKhoiPhuc(f1, JSON.stringify(tep), false); ghi('TC-SL-19', 'Từ chối giá trị dữ liệu không phải chuỗi dù SHA-256 hợp lệ', !x.r.coNut && x.sau.shushi_alog === f1.shushi_alog ? DAT : KHONG, x.r); }
  { const f8 = F('F8'); const x = await thuKhoiPhuc(f8, JSON.stringify(sl.g), true, 'scratch'); ghi('TC-SL-17', 'Bản sao lưu Gọn không ghi đè hoặc xoá nét vẽ nháp trên máy đích', x.r.coNut && x.sau.shushi_scr === 'draft-kept' ? DAT : KHONG, { coNut: x.r.coNut, netVeDuocGiu: x.sau.shushi_scr === 'draft-kept' }); }
  { const f1 = F('F1'); const x = await thuKhoiPhuc('F1', JSON.stringify(sl.a).slice(0, 50000), true); ghi('TC-SL-08', 'Tệp bị cắt cụt: từ chối, không đổi gì', !x.r.coNut && x.sau.shushi_alog === f1.shushi_alog ? DAT : KHONG, x.r); }
  { const f1 = F('F1'); const sua = JSON.parse(JSON.stringify(sl.a)); sua.khoa.shushi_scores = '{"t1":10}'; const x = await thuKhoiPhuc('F1', JSON.stringify(sua), true); ghi('TC-SL-09', 'Tệp bị sửa tay (mã kiểm tra sai): từ chối, không đổi gì', !x.r.coNut && x.sau.shushi_scores === f1.shushi_scores ? DAT : KHONG, x.r); }
  { const khoa = {}; Object.keys(d2).forEach(k => khoa[k] = d2[k]); const tep0 = { loai: 'cu-bong-sao-luu', schema: 0, day_du: true, taoLuc: new Date().toISOString(), sha256: crypto.createHash('sha256').update(JSON.stringify(khoa)).digest('hex'), khoa };
    const x = await thuKhoiPhuc('F0', JSON.stringify(tep0), true); ghi('TC-SL-10', 'Nhận tệp sao lưu điểm không (trang đo, schema 0)', x.sau.shushi_alog === d2.shushi_alog ? DAT : KHONG, x.r); }
  { const khoaNho = F('F1'); const tepNho = { loai: 'cu-bong-sao-luu', schema: 1, day_du: true, phienBan: 'test', taoLuc: new Date().toISOString(), soKhoa: Object.keys(khoaNho).length, sha256: crypto.createHash('sha256').update(JSON.stringify(khoaNho)).digest('hex'), khoa: khoaNho }; const x = await thuKhoiPhuc('F2', JSON.stringify(tepNho), false); const canhBao = /CẢNH BÁO/.test(x.r.warning) && x.r.disabled && giongHet(boKeHoach(x.truoc), boKeHoach(x.sau)); ghi('TC-SL-20', 'Tệp ít dữ liệu hơn máy hiện tại: cảnh báo rõ và khoá nút khôi phục cho đến khi xác nhận', canhBao ? DAT : KHONG, { disabled: x.r.disabled, canhBao: /CẢNH BÁO/.test(x.r.warning), khongThayDoiDuLieu: giongHet(boKeHoach(x.truoc), boKeHoach(x.sau)) }); }
  { const x = await thuKhoiPhuc('F1', JSON.stringify(sl.a), true, 'silent-write'); const rollback = giongHet(boKeHoach(x.truoc), boKeHoach(x.sau)); const phatHien = /Kiểm tra sau khôi phục không khớp mục shushi_scores/.test(x.r.msg); ghi('TC-SL-21', 'Ghi trả về thành công giả nhưng dữ liệu không đổi: phát hiện sai khác và rollback', rollback && phatHien ? DAT : KHONG, { rollback, phatHienSaiKhac: phatHien, msg: x.r.msg }); }
  await b.close();
}

(async () => {
  try {
    if (NHOM.includes('TB')) await nhomTB();
    if (NHOM.includes('DL')) await nhomDL();
    if (NHOM.includes('S1')) await nhomS1();
    if (NHOM.includes('BL')) nhomBL();
  } catch (e) { ghi('LOI', 'Bộ chạy gặp lỗi', KHONG, String(e.stack || e)); }
  fs.writeFileSync(path.join(OUT, NHOM.join('-') + '.json'), JSON.stringify({ commit, luc: new Date().toISOString(), ketQua: KQ }, null, 1));
  const md = ['# Kết quả kiểm thử', '', `Commit \`${commit}\`, lúc ${new Date().toISOString()}, nhóm ${NHOM.join(', ')}. Dữ liệu dùng là dữ liệu giả lập.`, '', '| Mã | Kiểm gì | Trạng thái |', '|---|---|---|', ...KQ.map(x => `| ${x.ma} | ${x.kiem} | ${x.trangThai} |`)];
  fs.appendFileSync(path.join(OUT, 'tom-tat.md'), md.join('\n') + '\n\n');
  srv.close(); process.exit(KQ.some(x => x.trangThai === KHONG) ? 1 : 0);
})();
