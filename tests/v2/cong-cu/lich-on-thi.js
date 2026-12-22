// Thử Lịch ôn thi học kì 1 tự động (exPick, examPlan, thẻ #pvEx) với ngày giả. Chỉ dùng localhost, dữ liệu giả.
// Chạy: node tests/v2/cong-cu/lich-on-thi.js [thư mục lưu ảnh]
const http=require('http'),fs=require('fs'),path=require('path');
let pw;try{pw=require('playwright')}catch(e){pw=require('/opt/node-tools/node_modules/playwright')}
const ROOT=path.join(__dirname,'../../..'),PORT=8987,SHOT=process.argv[2],T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});fs.createReadStream(f).pipe(r)}).listen(PORT);
let n=0,fail=0;const errs=[],ok=(t,c,x)=>{n++;if(!c)fail++;console.log((c?'Đạt ':'KHÔNG ĐẠT ')+t+(c?'':' '+JSON.stringify(x)))};
(async()=>{const b=await pw.chromium.launch({executablePath:fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined});
const may=async(ngay,ls,o={})=>{const c=await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844},timezoneId:'Asia/Ho_Chi_Minh'});await c.route(/fonts\.|script\.google/,r=>r.abort());if(o.cham)await c.route(/de-hk1/,async r=>{await new Promise(z=>setTimeout(z,1500));r.continue()});if(o.loi)await c.route(/de-hk1/,r=>r.abort());
 const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date(ngay+'T18:00:00+07:00')});await p.addInitScript(d=>{if(!localStorage.daNap){for(const k in d)localStorage[k]=JSON.stringify(d[k]);localStorage.daNap=1}},ls||{});await p.goto(`http://localhost:${PORT}/?test=1`);await p.waitForFunction(()=>window.__cb&&__cb.ALL().toan);if(!o.cham)await p.waitForTimeout(400);return{c,p}};
const plan=p=>p.evaluate(()=>__cb.getPlan().items.map(x=>({u:x.u||'rev',i:x.i,ex:x.ex||0,re:x.re||0,ok:x.ok||0,why:x.why}))),us=L=>L.map(x=>x.u+':'+x.i+(x.ex?'!':'')+(x.re?'r':'')+(x.ok?'✓':''));
// 1. Ngoài mùa ôn thi: không đổi
let m=await may('2026-12-13');ok('Trước 29 ngày: chưa vào mùa ôn',!await m.p.evaluate(()=>__cb.exOn()),0);await m.c.close();
m=await may('2026-12-14');ok('Trước 28 ngày: bắt đầu, có đề Toán của bố mẹ đứng đầu',(await plan(m.p))[0].u==='tx01',us(await plan(m.p)));await m.c.close();
m=await may('2027-01-12');ok('Sau ngày thi: về bình thường',!await m.p.evaluate(()=>__cb.exOn())&&!(await plan(m.p)).some(x=>x.ex),0);await m.c.close();
m=await may('2027-01-11');let P=await plan(m.p);ok('Đúng ngày thi: không ra đề, không có bài học kì 2',!P.some(x=>x.ex)&&P.length<=3,us(P));await m.c.close();
// 2. Làm đều mỗi ngày đến ngày thi
const H=[];const nk=[];let bad=[];for(let k=0;k<20;k++){const d=new Date(Date.UTC(2026,11,22+k)),s=d.toISOString().slice(0,10);m=await may(s,{shushi_hist:H});P=await plan(m.p);const e=P.filter(x=>x.ex);nk.push(s.slice(5)+' '+us(P).join(' '));if(e.length>1)bad.push(s);if(e.length)H.push({i:e[0].u,t:+d+11*36e5,s:8,c:8,q:10,h:0});await m.c.close()}
console.log(nk.join('\n'));const E=H.map(x=>x.i),dem=r=>E.filter(x=>r.test(x)).length;
ok('Mỗi ngày tối đa 1 đề, cách ngày, không trùng đề',!bad.length&&new Set(E).size===E.length&&H.every((x,i)=>!i||x.t-H[i-1].t>=2*864e5),E);
ok('Đủ ba môn, Toán nhiều nhất',dem(/^t/)>=4&&dem(/^v/)>=2&&dem(/^ke/)>=1&&dem(/^t/)>dem(/^v/),E);ok('Hôm trước ngày thi không có đề',!/!/.test(nk[19]),nk[19]);
// 3. Bài còn yếu được ưu tiên, làm lại chặng đã có sao
const t0=+new Date('2026-12-22T18:00:00+07:00'),D=864e5,log=(g,u,o,ng)=>Array.from({length:4},(_,i)=>({t:t0-ng*D+i*6e4,u,k:'✏️ Luyện tập',g,q:'52 − 17 = ?',a:o?'35':'45',r:'35',ok:o,h:0,ms:9e3}));
const yeu={shushi_alog:[...log('tru-nho','t9',0,6),...log('tru-nho','t9',0,3),...log('kg-lit','t7',1,5),...log('kg-lit','t7',1,3)].sort((a,b)=>a.t-b.t),shushi_en_v1:{t9:[true,true,true]},shushi_hist:[{i:'tx01',t:t0-D,s:6,c:9,q:13,h:0}]};
m=await may('2026-12-22',yeu);P=await plan(m.p);ok('Bài yếu (Phép trừ có nhớ) đứng đầu, chưa tự tính xong',P[0].u==='t9'&&P[0].i===1&&P[0].re&&!P[0].ok&&!P.some(x=>x.ex),us(P));
await m.p.evaluate(()=>__cb.runPlan());ok('Bấm học là mở chặng Luyện tập của bài yếu',/Luyện tập/.test(await m.p.innerText('#playTitle')),0);await m.p.evaluate(()=>__cb.stepDone(1));P=await plan(m.p);ok('Làm xong thì đánh dấu xong',P.find(x=>x.u==='t9').ok===1,us(P));
await m.p.reload();await m.p.waitForTimeout(500);ok('Tải lại trang vẫn giữ việc đã xong',(await plan(m.p)).find(x=>x.u==='t9').ok===1,0);
await m.p.evaluate(()=>{const x=JSON.parse(localStorage.shushi_x||'{}');x.ex={v:{d:'2027-01-08'},t:Date.now()};localStorage.shushi_x=JSON.stringify(x)});P=await plan(m.p);ok('Đổi ngày thi giữa buổi: việc đã xong còn nguyên, không chen đề',P.some(x=>x.u==='t9'&&x.ok)&&!P.some(x=>x.ex),us(P));await m.c.close();
ok('Câu sai trong đề Word nhận đúng bài',await (async()=>{m=await may('2026-12-22');const r=await m.p.evaluate(()=>['Kết quả của phép tính 96 - 38 là:','Tổng của 24 và 26 là bao nhiêu?','Hiệu của 57 và 24 là bao nhiêu?','Tháng 9 có bao nhiêu ngày?','Quan sát hình ảnh và cho biết đồng hồ đang chỉ mấy giờ?','Số liền trước của số 24 là số nào?'].map(q=>(__cb.exTopic({u:'tx01',q})||{}).id).join());await m.c.close();return r==='t9,t8,t3,t82,t12,t1'})(),0);
// 4. Làm đề
m=await may('2026-12-22');await m.p.evaluate(()=>__cb.runPlan());ok('Bấm bắt đầu là vào thẳng đề',/Câu 1\/15/.test(await m.p.innerText('#stage')),await m.p.innerText('#stage'));await m.p.evaluate(()=>{const H=JSON.parse(localStorage.shushi_hist||'[]');H.push({i:'tx01',t:Date.now(),s:4,c:5,q:13});localStorage.shushi_hist=JSON.stringify(H)});P=await plan(m.p);ok('Nộp đề là xong việc, kể cả điểm thấp',P[0].ok===1,us(P));
ok('Học tiếp không đưa thêm đề',await m.p.evaluate(()=>{const x=__cb.nextMore();return !x||!x.ex&&!/^(tx|vk|ke|t16)/.test(x.u)}),0);await m.c.close();
m=await may('2026-12-22');await m.p.evaluate(()=>{__cb.tl=1;__cb.addMin(12);__cb.runPlan()});await m.p.waitForTimeout(100);P=await plan(m.p);ok('Còn ít giờ: để đề hôm khác, chuyển sang ôn bài',!P.some(x=>x.ex)&&P.length>0&&!/Câu 1\/15/.test(await m.p.innerText('#stage')),us(P));await m.c.close();
m=await may('2026-12-22',{shushi_x:{tl:{v:{r:0,l:30},t:1}}});P=await plan(m.p);ok('Khoá 30 phút: chọn đề ngắn',P[0].ex===1&&P[0].u!=='tx01',us(P));await m.c.close();
m=await may('2026-12-22',{shushi_x:{tl:{v:{r:0,l:0},t:1}}});P=await plan(m.p);ok('Không khoá giờ: vẫn có đề Toán',P[0].u==='tx01',us(P));await m.c.close();
// 5. Bộ đề tải chậm hoặc lỗi
m=await may('2026-12-22',{},{cham:1});await m.p.evaluate(()=>{__cb.getPlan();__cb.runPlan()});ok('Đề chưa tải xong: không lưu kế hoạch, không đánh dấu xong',!await m.p.evaluate(()=>localStorage.shushi_plan),0);await m.p.waitForTimeout(2200);P=await plan(m.p);ok('Tải xong thì có đề, chưa bị tính xong',P[0].u==='tx01'&&!P[0].ok,us(P));await m.c.close();
m=await may('2026-12-22',{},{loi:1});P=await plan(m.p);ok('Tải đề lỗi: dùng đề khác, không kẹt',P[0].ex===1&&P[0].u!=='tx01',us(P));await m.c.close();
// 6. Bố mẹ giao đề
m=await may('2026-12-22',{shushi_x:{screen:{v:{items:['tx05'],at:{tx05:30000000}},t:1}}});P=await plan(m.p);ok('Bố mẹ giao đề thì đề tự động nhường',P[0].u==='tx05'&&!P.some(x=>x.ex),us(P));await m.c.close();
// 7. Thẻ của bố mẹ
m=await may('2026-12-22',yeu);await m.p.evaluate(()=>__cb.parentAll('assign'));const tx=()=>m.p.innerText('#pvEx');ok('Thẻ lịch: còn 20 ngày, ngày tạm tính',/còn 20 ngày/.test(await tx())&&/tạm tính/.test(await tx())&&await m.p.inputValue('#exD')==='2027-01-11',await tx());
const cao=await m.p.evaluate(()=>{const M=document.querySelector('#modalBox');return{cao:M.scrollHeight/844,ngang:M.scrollWidth>M.clientWidth+1,the:document.querySelector('#pvEx').offsetHeight}});ok('Trang Giao bài không tràn ngang, thẻ lịch gọn',!cao.ngang&&cao.the<330,cao);
if(SHOT){await m.p.locator('#pvEx').screenshot({path:SHOT+'/the-lich.png'})}
await m.p.click('#exAll>summary');if(SHOT)await m.p.locator('#pvEx').screenshot({path:SHOT+'/ca-lich.png'});ok('Cả lịch có ngày thi',/T2 11\/1\s*🏫/.test(await tx()),await tx());
await m.p.fill('#exD','2027-01-06');await m.p.dispatchEvent('#exD','change');ok('Đổi ngày thi: lịch chia lại, hết dòng tạm tính',/còn 15 ngày/.test(await tx())&&!/tạm tính/.test(await tx())&&/T4 6\/1\s*🏫/.test(await tx()),await tx());
await m.p.click('#exSub>summary');await m.p.fill('#exD_tv','2027-01-04');await m.p.dispatchEvent('#exD_tv','change');let x=await m.p.evaluate(()=>JSON.parse(localStorage.shushi_x).ex.v);ok('Đặt ngày riêng cho Tiếng Việt',x.s.tv==='2027-01-04'&&x.d==='2027-01-06'&&/Ngày thi Tiếng Việt/.test(await tx())&&JSON.stringify(x).length<300,x);
await m.p.fill('#exD','2026-12-01');await m.p.dispatchEvent('#exD','change');x=await m.p.evaluate(()=>JSON.parse(localStorage.shushi_x).ex.v);ok('Ngày đã qua thì không nhận',x.d==='2027-01-06',x);
await m.p.click('#exOff');ok('Tắt lịch: app giao bài như cũ',/đang tắt/.test(await tx())&&!await m.p.evaluate(()=>__cb.exOn()),0);await m.p.click('#exOff');ok('Bật lại giữ ngày thi cũ',await m.p.inputValue('#exD')==='2027-01-06',0);
if(SHOT){await m.p.click('#mOk');await m.c.close();m=await may('2026-12-22');await m.p.screenshot({path:SHOT+'/may-con.png'})}
await m.c.close();
// 8. Máy bố mẹ xem kế hoạch máy con gửi sang
m=await may('2026-12-22',{shushi_role:'parent',shushi_x:{tp:{v:{d:'2026-12-22',s:'x:tx03:0:0,x:t9:1:1'},t:1}}});await m.p.evaluate(()=>__cb.parentAll('assign'));ok('Máy bố mẹ hiện đúng đề và bài ôn của con',/Đề thi HK1 số 03/.test(await tx())&&/Đề thi HK1 số 03[\s\S]*Ôn thi Toán: Phép trừ có nhớ/.test(await m.p.innerText('#pvToday')),await m.p.innerText('#pvToday'));
await m.c.close();ok('Không có lỗi JS',!errs.length,errs);console.log(`${n-fail}/${n} đạt`);await b.close();srv.close();process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(1)});
