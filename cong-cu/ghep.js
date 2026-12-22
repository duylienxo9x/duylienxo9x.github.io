/* Ghép các phần trong src/ thành index.html (app vẫn chạy một file như trước).
   node cong-cu/ghep.js          ghép src/ -> index.html, đổi VER trong sw.js theo APPV
   node cong-cu/ghep.js --kiem   chỉ kiểm tra: index.html, sw.js có khớp src/ không
   node cong-cu/ghep.js --tach   ngược lại: ai đó sửa thẳng index.html thì đưa phần sửa về src/
   Thứ tự ghép là thứ tự tên file. Dòng đầu mỗi file là mốc để --tach tìm chỗ cắt: đừng đổi, hoặc đổi thì ghép ngay. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const GOC = path.resolve(__dirname, '..'), SRC = path.join(GOC, 'src'), INDEX = path.join(GOC, 'index.html'), SW = path.join(GOC, 'sw.js');
const doc = f => fs.readFileSync(f, 'utf8');
const hong = m => { console.error('✕ ' + m); process.exit(1); };
const phan = fs.readdirSync(SRC).filter(f => /^\d\d-.*\.(html|js)$/.test(f)).sort();
const dongDau = f => doc(path.join(SRC, f)).split('\n')[0] + '\n';

function ghep() {
  const html = phan.map(f => { const s = doc(path.join(SRC, f)); if (!s.endsWith('\n')) hong(f + ': thiếu xuống dòng ở cuối file'); return s; }).join('');
  const js = html.slice(html.indexOf('<script>\n') + 9, html.lastIndexOf('</script>'));
  try { new vm.Script(js, { filename: 'app.js' }); } catch (e) { hong('Code ghép lại bị lỗi cú pháp: ' + e.message + '\n' + String(e.stack).split('\n').slice(0, 3).join('\n')); }
  return html;
}
function swMoi(html) {
  const v = (html.match(/const APPV='([^']+)'/) || [])[1]; if (!v) hong('Không thấy APPV trong src/');
  return doc(SW).replace(/const VER = '[^']*';/, `const VER = 'cubong-v${v.replace(/-/g, '')}';`);
}

if (process.argv.includes('--tach')) {
  const html = doc(INDEX), cat = []; let tu = 0;
  for (const f of phan) {
    const d = dongDau(f), i = cat.length ? html.indexOf('\n' + d, tu) + 1 : (html.startsWith(d) ? 0 : -1);
    if (i < 0 || (cat.length && i === 0)) hong(`Không thấy mốc của ${f} trong index.html: ${d.trim().slice(0, 100)}`);
    if (cat.length && html.indexOf('\n' + d, i) >= 0) hong(`Mốc của ${f} xuất hiện hai lần trong index.html`);
    cat.push(i); tu = i;
  }
  let n = 0;
  phan.forEach((f, k) => { const s = html.slice(cat[k], cat[k + 1]), p = path.join(SRC, f); if (doc(p) !== s) { fs.writeFileSync(p, s); n++; console.log('đã cập nhật src/' + f); } });
  console.log(`✓ Đã tách, ${n} file đổi.`);
} else {
  const html = ghep(), sw = swMoi(html);
  if (process.argv.includes('--kiem')) {
    if (doc(INDEX) !== html) hong('index.html không khớp src/. Sửa trong src/ thì chạy: node cong-cu/ghep.js. Sửa thẳng index.html thì chạy: node cong-cu/ghep.js --tach');
    if (doc(SW) !== sw) hong('VER trong sw.js không khớp APPV. Chạy: node cong-cu/ghep.js');
    console.log('✓ index.html và sw.js khớp src/ (' + phan.length + ' phần).');
  } else { fs.writeFileSync(INDEX, html); fs.writeFileSync(SW, sw); console.log('✓ Đã ghép ' + phan.length + ' phần thành index.html.'); }
}
