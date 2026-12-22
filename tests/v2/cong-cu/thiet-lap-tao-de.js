// Thử trang Thiết lập (mục gập, giờ học tự lưu) và Tạo đề (ba cách nhập) của Góc bố mẹ.
// Chỉ dùng localhost và dữ liệu giả. Chạy: node tests/v2/cong-cu/thiet-lap-tao-de.js
const http=require('http'),fs=require('fs'),path=require('path');
let pw;try{pw=require('playwright')}catch(e){pw=require('/opt/node-tools/node_modules/playwright')}
const ROOT=path.join(__dirname,'../../..'),PORT=8983,T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});fs.createReadStream(f).pipe(r)}).listen(PORT);
let n=0,fail=0;const errs=[],ok=(t,c,x)=>{n++;if(!c)fail++;console.log((c?'Đạt ':'KHÔNG ĐẠT ')+t+(c?'':' '+JSON.stringify(x)))};
(async()=>{const b=await pw.chromium.launch({executablePath:fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined});
const c=await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844},acceptDownloads:true});await c.route(/fonts\.|script\.google/,r=>r.abort());
const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.goto(`http://localhost:${PORT}/?test=1`);await p.waitForTimeout(600);
const X=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('shushi_x')||'{}')),vis=s=>p.isVisible(s),mo=()=>p.evaluate(()=>[...document.querySelectorAll('.pvsec')].filter(x=>x.open).map(x=>x.id));
const cao=()=>p.evaluate(()=>{const m=document.querySelector('#modalBox');return{cao:m.scrollHeight,ngang:m.scrollWidth>m.clientWidth+1,nho:[...m.querySelectorAll('button,select,.cqup')].filter(e=>e.checkVisibility()&&e.offsetHeight<44&&!e.classList.contains('pvlink')).map(e=>e.outerHTML.slice(0,90)+e.offsetHeight)}});
// Bấm các nút của Góc bố mẹ rồi Đóng: trang chủ phải còn (lỗi màn trống trước 22k)
for(const s of ['[data-pt="assign"]','[data-go="pvKn"]']){await p.evaluate(()=>__cb.parentSum());await p.click(s);await p.waitForTimeout(120);const con=await vis('#home');await p.click('#mOk');ok('Bấm '+s+' rồi Đóng: vẫn thấy trang chủ',con&&await vis('#home')&&await vis('#top'),con)}
await p.evaluate(()=>__cb.parentSum());await p.click('[data-go="pvKn"]');await p.waitForTimeout(150);
ok('Nút Kết nối thiết bị mở đúng mục',(await mo()).join()==='pvKn'&&await vis('#syncCard'),await mo());
await p.check('#roleP');await p.waitForTimeout(100);ok('Đổi vai trò máy: mục không tự gập',(await mo()).join()==='pvKn'&&/máy bố mẹ|Chưa nối/.test(await p.innerText('#pvKn>summary')),await mo());await p.uncheck('#roleP');
await p.click('[data-pt="all"]');let k=await cao();ok('Thiết lập gập hết, vừa một màn hình, không tràn',!(await mo()).length&&k.cao<=844&&!k.ngang,k);
await p.click('#pvHt>summary');await p.selectOption('#tlL','60');let x=await X();
ok('Giờ học tự lưu, chỉ đổi ô vừa chọn',x.tl.v.l===60&&x.tl.v.r===30&&/khoá 60/.test(await p.innerText('#tlSum')),x.tl);
await p.selectOption('#tlR','0');x=await X();ok('Chọn Không nhắc vẫn giữ giờ khoá',x.tl.v.l===60&&x.tl.v.r===0,x.tl);
await p.click('#tlMore');x=await X();ok('Nút +15 phút vẫn chạy',x.ul&&x.ul.v.m>=15,x.ul);
await p.evaluate(()=>{const o=JSON.parse(localStorage.shushi_x);o.tl.v={r:30,l:50};localStorage.shushi_x=JSON.stringify(o)});await p.click('[data-pt="all"]');await p.click('#pvHt>summary');ok('Giờ khoá lạ (50 phút) vẫn hiện đúng',await p.inputValue('#tlL')==='50',await p.inputValue('#tlL'));
await p.click('#pvBm>summary');const [dl]=await Promise.all([p.waitForEvent('download'),p.click('[data-sl]')]);ok('Sao lưu trước khi xoá vẫn tải tệp',/day-du/.test(dl.suggestedFilename()),0);
await p.evaluate(()=>document.querySelectorAll('.pvsec').forEach(d=>d.open=true));k=await cao();ok('Mở hết 5 mục: không tràn ngang',!k.ngang,k);ok('Đủ nút cũ',await p.evaluate(()=>['tlMore','kidName','saveName','vEn','vVi','fgOn','przOn','amicOn','anxOn','recOn','tv','roleP','exp','imp','slFull','slGon','slFile','pwCh','rs'].filter(i=>!document.getElementById(i))).then(a=>!a.length),0);
// Tạo đề
await p.click('[data-pt="assign"]');await p.click('#pvMake');ok('Tạo đề mở ra chỉ hỏi cách nhập',!await vis('#cqPWord')&&!await vis('#cqPText')&&!await vis('#cqPSelf')&&!await vis('#cqTitle'),0);
await p.click('[data-cqway="self"]');k=await cao();ok('Tự soạn: nút đủ to, không tràn',!k.ngang&&!k.nho.length,k);
await p.fill('#cqQuestion','2 + 3 = ?');await p.fill('#cqA','4');await p.fill('#cqB','5');await p.selectOption('#cqAnswer','1');await p.click('#cqAdd');ok('Thiếu giải thích thì báo ngay cạnh nút',/giải thích/.test(await p.innerText('#cqAddMsg')),0);
await p.fill('#cqWhy','2 thêm 3 là 5.');await p.click('#cqAdd');ok('Thêm câu trắc nghiệm',/1 câu/.test(await p.innerText('#cqDraftBox h4'))&&await vis('#cqTitle')&&await p.isDisabled('#cqSave'),0);
await p.selectOption('#cqType','essay');ok('Tự luận chỉ hiện đáp án mẫu',await vis('#cqSampleAnswer')&&!await vis('#cqA')&&!await vis('#cqShortAnswer')&&!await vis('#cqWhy'),0);
await p.fill('#cqSampleAnswer','bỏ dở');await p.selectOption('#cqType','short_answer');await p.fill('#cqQuestion','7 + 8 = ?');await p.fill('#cqShortAnswer','15');await p.click('#cqAdd');
await p.click('[data-cqway="text"]');await p.fill('#cqImportText','Câu 1: 25 + 17 = ?\nA. 32\nB. 42\nĐáp án: B\nGiải thích: Viết 2 nhớ 1.\nCâu 2: Lan có 3 cái kẹo, thêm 4. Hỏi có mấy cái?\nLoại: Tự luận\nĐáp án mẫu: 3 + 4 = 7');await p.click('#cqImportBtn');await p.waitForTimeout(100);
ok('Dán chữ thêm 2 câu vào đề đang soạn',/4 câu/.test(await p.innerText('#cqDraftBox h4')),await p.innerText('#cqDraftBox h4'));
await p.click('[data-cq-edit="0"]');await p.waitForTimeout(60);ok('Sửa câu: mở Tự soạn, câu vẫn trong đề',await vis('#cqPSelf')&&/4 câu/.test(await p.innerText('#cqDraftBox h4'))&&await p.inputValue('#cqQuestion')==='2 + 3 = ?',0);
await p.click('#cqEditNo');await p.click('[data-cq-edit="0"]');await p.fill('#cqQuestion','2 + 3 bằng mấy?');await p.click('#cqAdd');ok('Lưu câu sửa đúng chỗ cũ',/4 câu/.test(await p.innerText('#cqDraftBox h4'))&&/bằng mấy/.test(await p.innerText('#cqDraftList>div:first-child')),0);
await p.click('[data-cq-edit="1"]');await p.click('[data-cq-del="0"]');ok('Xoá câu trước không làm lệch câu đang sửa',await p.innerText('#cqPSelf h4')==='Sửa câu 1'&&await p.inputValue('#cqShortAnswer')==='15',await p.innerText('#cqPSelf h4'));await p.click('#cqEditNo');
await p.click('#cqBank>summary');await p.click('#cqBankSave');ok('Lưu vào ngân hàng câu hỏi',(await X()).qbank.v.length===3,0);
// Word: dùng chính mẫu của app
await p.click('[data-cqway="word"]');await p.click('#cqPWord details>summary');const [m]=await Promise.all([p.waitForEvent('download'),p.click('#cqTemplate')]),f=path.join(require('os').tmpdir(),'mau-cu-bong-'+process.pid+'.docx');await m.saveAs(f);
await p.setInputFiles('#cqWord',f);await p.waitForTimeout(600);const w=await p.innerText('#cqImportMsg');ok('Nhập một file Word',/✓ Đã nhập/.test(w),w);
await p.setInputFiles('#cqWordMultiple',[f]);await p.waitForTimeout(600);ok('Nhập nhiều đề: hiện danh sách chờ',await vis('#cqBulkSave'),await p.innerText('#cqImportMsg'));await p.click('[data-bulk-remove="0"]');fs.unlinkSync(f);
await p.fill('#cqTitle','Đề thử');await p.selectOption('#cqTime','20');await p.click('#cqSave');await p.waitForTimeout(200);x=await X();const u=x.custom.v[0];
ok('Lưu và giao: đủ câu, đúng tên, đúng giờ',u.title==='Đề thử'&&u.timeLimit===20&&u.questions.length>3&&(x.screen.v.items||[]).includes(u.id),u);
ok('Đáp án mẫu bỏ dở không dính vào câu điền đáp án',u.questions[0].type==='short_answer'&&u.questions[0].ans==='15'&&!u.questions[0].sampleAnswer,u.questions[0]);
await p.click('#pvMake');ok('Đề mới bắt đầu lại từ câu hỏi cách nhập',!await vis('#cqPSelf')&&!await vis('#cqDraftBox'),0);
ok('Không có lỗi JS',!errs.length,errs);console.log((n-fail)+'/'+n+' ca đạt');await b.close();srv.close();process.exit(fail?1:0)})().catch(e=>{console.error(e,errs);process.exit(2)});
