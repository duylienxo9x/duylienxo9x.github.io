// Thử ô chọn bài ở lớp ba môn (clPick, clItems, clOpts, planKeep) với ngày giả. Chỉ dùng localhost, dữ liệu giả.
// Chạy: node tests/v2/cong-cu/bai-o-lop.js [thư mục lưu ảnh]
const http=require('http'),fs=require('fs'),path=require('path');
let pw;try{pw=require('playwright')}catch(e){pw=require('/opt/node-tools/node_modules/playwright')}
const ROOT=path.join(__dirname,'../../..'),PORT=8988,SHOT=process.argv[2],T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});fs.createReadStream(f).pipe(r)}).listen(PORT);
let n=0,fail=0;const errs=[],ok=(t,c,x)=>{n++;if(!c)fail++;console.log((c?'Đạt ':'KHÔNG ĐẠT ')+t+(c?'':' '+JSON.stringify(x)))};
(async()=>{const b=await pw.chromium.launch({executablePath:fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined});
const may=async(ngay,ls,o={})=>{const c=await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844},timezoneId:'Asia/Ho_Chi_Minh'});await c.route(/fonts\.|script\.google/,r=>r.abort());if(o.cham)await c.route(/de-hk1/,async r=>{await new Promise(z=>setTimeout(z,1500));r.continue()});if(o.loi)await c.route(/de-hk1/,r=>r.abort());
 const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date(ngay+'T18:00:00+07:00')});await p.addInitScript(d=>{if(!localStorage.daNap){for(const k in d)localStorage[k]=JSON.stringify(d[k]);localStorage.daNap=1}},ls||{});await p.goto(`http://localhost:${PORT}/?test=1`);await p.waitForFunction(()=>window.__cb&&__cb.ALL().toan);if(!o.cham)await p.waitForTimeout(400);return{c,p}};
const plan=p=>p.evaluate(()=>__cb.getPlan().items.map(x=>({u:x.u||'rev',i:x.i,ex:x.ex||0,re:x.re||0,ok:x.ok||0,why:x.why}))),us=L=>L.map(x=>x.u+':'+x.i+(x.ex?'!':'')+(x.re?'r':'')+(x.ok?'✓':''));
const mo=p=>p.evaluate(()=>__cb.parentAll('assign')),ds=(p,s)=>p.evaluate(s=>[...document.querySelectorAll(`[data-cl="${s}"] option`)].map(o=>o.value).filter(Boolean),s),chon=async(p,s,v)=>{await mo(p);await p.selectOption(`[data-cl="${s}"]`,v)},luu=p=>p.evaluate(()=>JSON.parse(localStorage.shushi_x).plan.v);
// 1. Danh sách ở mọi tuần: chỉ bài học, đúng môn
let m=await may('2026-12-22'),bad=[];for(let w=1;w<=35;w++){await m.p.evaluate(w=>{const x=JSON.parse(localStorage.shushi_x||'{}');x.wk={v:{w,at:Date.now()},t:Date.now()};localStorage.shushi_x=JSON.stringify(x)},w);await mo(m.p);
 for(const s of ['toan','tv','en']){const L=await ds(m.p,s),x=await m.p.evaluate(([s,L])=>L.filter(id=>{const u=__cb.ALL()[s].find(u=>u.id===id);return !u||u.test||u.custom||u.pilot||u.grp==='mr'}),[s,L]);if(x.length||new Set(L).size!==L.length||!L.length)bad.push([w,s,x,L.length])}}
ok('35 tuần: ba ô chỉ có bài học, không đề, không trùng, không trống',!bad.length,bad);await m.c.close();
// 2. Tuần 17 như ảnh bố mẹ gửi
m=await may('2026-12-22',{shushi_x:{wk:{v:{w:17,at:+new Date('2026-12-22T12:00:00+07:00')},t:1}}});await mo(m.p);let L=await ds(m.p,'toan');ok('Tuần 17, Toán: đúng các bài SGK tuần 16–18',L.sort().join()==='t12,t50,t51,t52,t53,t82',L);ok('Tuần 17, Tiếng Việt: 3 tuần 16, 17, 18',(await ds(m.p,'tv')).sort().join()==='v16,v17,vb18',await ds(m.p,'tv'));ok('Tiếng Anh: 16 Unit và 2 bài ôn',(await ds(m.p,'en')).length===18,await ds(m.p,'en'));
const cao=await m.p.evaluate(()=>{const M=document.querySelector('#modalBox');return M.scrollWidth>M.clientWidth+1});ok('Không tràn ngang điện thoại',!cao,0);
// 3. Chọn cả ba môn trong mùa ôn thi, ngày có đề
await chon(m.p,'toan','t82');await chon(m.p,'tv','v17');await chon(m.p,'en','u5');if(SHOT){await m.p.locator('#pvWk').screenshot({path:SHOT+'/bai-o-lop.png'});await m.p.setViewportSize({width:1280,height:800});await m.p.locator('#pvWk').screenshot({path:SHOT+'/bai-o-lop-may-tinh.png'});await m.p.setViewportSize({width:390,height:844})}let v=await luu(m.p);ok('Chọn môn sau không xoá môn trước',v.u==='t82'&&v.tv==='v17'&&v.en==='u5',v);
let P=await plan(m.p);ok('Ngày có đề: đề đứng đầu, đủ ba bài ở lớp',P[0].ex===1&&['t82','v17','u5'].every(u=>P.some(x=>x.u===u)),us(P));
await chon(m.p,'tv','');P=await plan(m.p);ok('Bỏ chọn Tiếng Việt: giữ hai môn kia và đề',P[0].ex===1&&!P.some(x=>/Việt.*ở lớp/.test(x.why))&&P.some(x=>x.u==='u5')&&P.some(x=>x.u==='t82'),us(P));await m.c.close();
// 4. Lựa chọn cũ là đề kiểm tra
m=await may('2026-12-22',{shushi_x:{plan:{v:{d:'2026-12-22',u:'t16'},t:1}}});P=await plan(m.p);ok('Lựa chọn cũ là đề: bỏ qua',!P.some(x=>x.u==='t16'),us(P));await m.c.close();
// 5. Ngoài mùa ôn: chọn giữa buổi không mất việc đã xong, không giao thêm môn khác
m=await may('2026-11-10');P=await plan(m.p);const t0=P.find(x=>x.u[0]==='t'),e0=P.find(x=>x.u[0]==='u');await m.p.evaluate(()=>{__cb.runPlan();__cb.stepDone(0)});P=await plan(m.p);ok('Xong chặng đầu',P[0].ok===1,us(P));const n0=P.length;
await chon(m.p,'en','u7');P=await plan(m.p);ok('Chọn Tiếng Anh giữa buổi: việc đã xong còn, Tiếng Anh đổi thành Unit 7, không thêm việc',P[0].u===t0.u&&P[0].ok===1&&P.some(x=>x.u==='u7')&&!P.some(x=>x.u===e0.u)&&P.length===n0,[us(P),n0]);await m.c.close();
// 6. Bài đã đủ sao: vẫn vào Bài hôm nay, làm lại chặng luyện một lần
const pk=await(async()=>{const m=await may('2026-11-10');const k=await m.p.evaluate(()=>{__cb.run('t7',0);__cb.stepDone(0);return Object.keys(localStorage).find(k=>{try{return JSON.parse(localStorage[k]).t7}catch(e){}})});await m.c.close();return k})();
m=await may('2026-11-10',{[pk]:{t7:[3,3,3]}});await chon(m.p,'toan','t7');P=await plan(m.p);let r=P.find(x=>x.u==='t7');ok('Bài đã đủ sao: giao lại chặng Luyện tập',r&&r.i===1&&r.re===1&&!r.ok,us(P));
await m.p.evaluate(()=>{__cb.home();__cb.runPlan();__cb.stepDone(1)});await chon(m.p,'tv','v11');P=await plan(m.p);ok('Luyện lại xong rồi chọn môn khác: không bị giao lại',P.filter(x=>x.u==='t7').length===1&&P.find(x=>x.u==='t7').ok===1,us(P));
const nx=await m.p.evaluate(()=>{const x=__cb.nextMore();return x&&x.u});ok('Học tiếp không lặp bài đã đủ sao',nx!=='t7',nx);await m.c.close();
// 7. Hôm sau hết hiệu lực
m=await may('2026-11-11',{shushi_x:{plan:{v:{d:'2026-11-10',u:'t7',tv:'v12',en:'u7'},t:1}}});ok('Hôm sau tự về tự chọn',!(await plan(m.p)).some(x=>/ở lớp/.test(x.why)||x.u==='u7'),us(await plan(m.p)));await m.c.close();
// 8. Lịch ôn thi không xếp lại đề bố mẹ đã giao
m=await may('2026-12-22',{shushi_x:{screen:{v:{items:['vk1','t25'],at:{vk1:29900000,t25:29900000}},t:1}}});r=await m.p.evaluate(()=>__cb.exRows().map(x=>x.x));ok('Lịch: đề đã giao không hiện lại, hôm sau không có đề',!r.slice(1).some(x=>/Tiếng Việt cuối kì 1 – số 1/.test(x))&&/Bài mới/.test(r[1]),r.slice(0,5));await m.c.close();
// 9. Thông báo ở máy con khi đồng bộ về: nêu đúng bài vừa chọn, bỏ chọn thì im
m=await may('2026-12-22');const bao=v=>m.p.evaluate(v=>{localStorage.removeItem('shushi_kid_notice');__cb.mergeX({plan:{v,t:Date.now()+(window.zz=(window.zz||0)+1)}});return JSON.parse(localStorage.shushi_kid_notice||'null')},v);r=await bao({d:'2026-12-22',u:'t82',tv:'',en:''});const n1=await m.p.innerText('#today');ok('Máy con: báo bài Toán vừa chọn',r&&r.us.join()==='t82'&&/Toán: Xem lịch tháng/.test(n1),[r,n1]);
r=await bao({d:'2026-12-22',u:'t82',tv:'',en:'u5'});ok('Máy con: chọn thêm Tiếng Anh thì chỉ báo Tiếng Anh',r&&r.us.join()==='u5',r);r=await bao({d:'2026-12-22',u:'',tv:'',en:'u5'});ok('Máy con: bỏ chọn thì không báo',!r,r);await m.c.close();
ok('Không lỗi trang',!errs.length,errs);console.log(`${n-fail}/${n} đạt`);await b.close();srv.close();process.exit(fail?1:0)})();
