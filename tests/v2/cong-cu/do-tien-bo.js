// Thử Kiểm tra tháng và Báo cáo tuần (src/72). Chỉ dùng localhost, dữ liệu giả.
// Chạy: node tests/v2/cong-cu/do-tien-bo.js [thư mục lưu ảnh]
const http=require('http'),fs=require('fs'),path=require('path');
let pw;try{pw=require('playwright')}catch(e){try{pw=require('/opt/node-tools/node_modules/playwright')}catch(z){pw=require('/opt/node22/lib/node_modules/playwright')}}
const ROOT=path.join(__dirname,'../../..'),PORT=8996,SHOT=process.argv[2],T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});fs.createReadStream(f).pipe(r)}).listen(PORT);
let n=0,fail=0;const errs=[],ok=(t,c,x)=>{n++;if(!c)fail++;console.log((c?'Đạt ':'KHÔNG ĐẠT ')+t+(c?'':' '+JSON.stringify(x)))};
(async()=>{const b=await pw.chromium.launch({executablePath:fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined});
const may=async(gio,ls,o={})=>{const c=await b.newContext({serviceWorkers:'block',viewport:o.vp||{width:390,height:844},timezoneId:'Asia/Ho_Chi_Minh'});await c.route(/fonts\.|script\.google/,r=>r.abort());
 const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date(gio+':00+07:00')});await p.addInitScript(d=>{if(!localStorage.daNap){for(const k in d)localStorage[k]=typeof d[k]==='string'&&k==='shushi_fam'?d[k]:JSON.stringify(d[k]);localStorage.daNap=1}},ls||{});await p.goto(`http://localhost:${PORT}/?test=1`);await p.waitForFunction(()=>window.__cb&&__cb.ALL().toan&&__cb.ALL().tv&&__cb.ALL().en);await p.waitForTimeout(500);return{c,p}};
const KEY='shushi_en_v1',DN=[1,1,1,1,1,1,1,1],PR={t1:DN,t8:DN,t26:DN,t27:DN,v19:DN,u1:DN,u9:DN};
const plan=p=>p.evaluate(()=>__cb.getPlan().items.map(x=>x.kt?'kt'+(x.ok?'✓':''):x.nh?'nh':x.lk?'lk':x.rev?'rev':x.u+(x.ex?'!':''))),kt=v=>({kt:{v,t:1}}),chu=(p,s='#modalBox')=>p.innerText(s);
/* làm hết bài, sai những câu có số thứ tự trong S */
const lam=async(p,S=[])=>{let cau=0;await p.evaluate(()=>document.querySelector('#go').click());for(let i=0;i<260;i++){const d=await p.evaluate(([S,cau])=>{const s=x=>document.querySelector(x),v=x=>{const e=s(x);return e&&e.offsetParent&&!e.disabled?e:null};if(!s('#modal').classList.contains('hide')&&v('#mOk'))return 'xong';
  for(const k of ['#fin','#fxStep','#fxGot'])if(v(k)){if(k==='#fin'&&window.__giu)return 'cuoi';s(k).click();return k}
  const q=__cb.q,A=s('#ansArea');if(!q||!A||A.dataset.x)return 'chờ';A.dataset.x=1;const sai=S.includes(cau),O=[...A.querySelectorAll('.opt')];
  if(O.length){O[sai?q.opts.findIndex(o=>o!==q.ans):q.opts.indexOf(q.ans)].click();return 'câu'}
  const K=[...A.querySelectorAll('button')],nut=x=>K.find(k=>k.textContent.trim()===x);if(q.sl){const hit=d=>K.find(k=>k.dataset.d===d).click();for(const x of q.sl.filter(x=>x.a))if('+-×:'.includes(x.a))hit(x.a);else{[...(sai?'99':x.a)].forEach(hit);if(x!==q.sl.filter(x=>x.a).pop())hit('ok')}hit('ok');return 'câu'}if(q.col){const c=[...A.querySelectorAll('.cell')];let a=sai?'1':q.ans;[...a].reverse().forEach(z=>nut(z).click());nut('✓').click();return 'câu'}
  [...(sai?'999':q.ans)].forEach(z=>{const b=nut(z);b&&b.click()});(nut('✓')||nut('✓ Trả lời')).click();return 'câu'},[S,cau]);if(d==='câu')cau++;if(d==='xong'||d==='cuoi')return cau;await p.clock.runFor(900)}return -1};
let m,P,L,t;
// 1. Lịch
m=await may('2026-11-10T18:00',{[KEY]:PR});ok('Chưa tới tuần 17: không tự giao',!(await plan(m.p)).includes('kt'),0);await m.c.close();
m=await may('2026-12-23T18:00',{[KEY]:PR});P=await plan(m.p);ok('Mùa ôn thi: không tự giao',!P.includes('kt'),P);await m.p.evaluate(()=>__cb.parentWeek());ok('Thẻ báo sau khi thi mới giao',/thi học kì 1 xong/.test(await chu(m.p)),0);
await m.p.click('#ktG');P=await plan(m.p);ok('Bố mẹ giao trong mùa ôn thi: đứng đầu, hôm đó không ra đề',P[0]==='kt'&&!P.some(x=>/!$/.test(x)),P);await m.p.click('#ktX');P=await plan(m.p);ok('Bỏ giao thì hết',!P.includes('kt'),P);await m.c.close();
m=await may('2027-01-13T18:00',{[KEY]:PR});P=await plan(m.p);ok('Thi xong: tự giao, đứng đầu, thay việc ôn',P[0]==='kt'&&!P.some(x=>/^(rev|lk|nh)$/.test(x))&&P.length>1,P);
await m.p.evaluate(()=>{localStorage.shushi_x=JSON.stringify({kq:{v:{off:1},t:1}});localStorage.removeItem('shushi_plan')});ok('Tắt tự giao',!(await plan(m.p)).includes('kt'),0);await m.c.close();
for(const[d,k,w]of[['2027-01-29','270113',0],['2027-02-01','270113',0],['2027-02-04','270113',1]]){m=await may(d+'T18:00',{[KEY]:PR,shushi_x:kt(k+'.ffff.34')});P=await plan(m.p);ok(`Làm 13/1, ngày ${d}: ${w?'giao':'chưa giao'}`,P.includes('kt')===!!w,P);await m.c.close()}
m=await may('2027-01-13T18:00',{[KEY]:PR,shushi_mins:{d:'2027-01-13',s:40*60}});ok('Còn 5 phút học: để hôm khác',!(await plan(m.p)).includes('kt'),0);await m.c.close();
m=await may('2027-01-13T18:00',{[KEY]:PR});await plan(m.p);await m.p.evaluate(()=>{localStorage.shushi_x=JSON.stringify({kq:{v:{off:1},t:1}})});ok('Tắt giữa ngày: gỡ khỏi Bài hôm nay',!(await plan(m.p)).includes('kt'),0);
await m.p.evaluate(()=>{localStorage.removeItem('shushi_x');localStorage.removeItem('shushi_plan');__cb.getPlan();__cb.ALL().en.length=0;__cb.ktGo()});P=await plan(m.p);ok('Thiếu dữ liệu bài: gỡ việc, không chặn việc khác',!P.includes('kt')&&P.length>0,P);await m.c.close();
m=await may('2027-01-13T18:00',{[KEY]:PR});await plan(m.p);await m.p.evaluate(()=>__cb.giveIt('t18'));P=await plan(m.p);ok('Tự giao thì nhường đề bố mẹ giao',P[0]==='t18'&&!P.includes('kt'),P);await m.c.close();
// 2. Đề: cùng dạng, không lặp từ giữa hai lần
m=await may('2027-02-10T18:00',{[KEY]:PR});L=await m.p.evaluate(()=>[0,1,2,3,4].map(i=>__cb.ktQs(i).map(q=>({s:q.s,g:q.g||'',a:q.after||'',m:q.moi,o:(q.opts||[]).length,i:(q.opts||[]).includes(q.ans)||!q.opts}))));
ok('Mỗi lần đủ 16 câu so sánh, cùng dạng cùng thứ tự',L.every(Q=>Q.filter(q=>!q.m).length===16&&Q.slice(0,16).map(q=>q.s+q.g).join()===L[0].slice(0,16).map(q=>q.s+q.g).join()),L[0]);
ok('Có câu mới học, nhiều nhất 4',L.every(Q=>Q.length>16&&Q.length<=20),L.map(Q=>Q.length));t=L.flatMap(Q=>Q.slice(8,16).map(q=>q.s+q.a));ok('5 lần liền không lặp từ',new Set(t).size===40,t);ok('Câu chọn nào cũng có đáp án trong các lựa chọn',L.flat().every(q=>q.i),0);
// 3. Làm bài
await m.p.evaluate(()=>{window.__giu=1;__cb.getPlan();__cb.runPlan()});await m.p.clock.runFor(500);if(SHOT)await m.p.screenshot({path:SHOT+'/con-bat-dau.png'});
t=await lam(m.p,[0,9]);L=await m.p.evaluate(()=>__cb.ktRes());
ok('Làm hết bài, sai câu 1 và câu 10',t>16&&L.length===1&&L[0].c===14&&L[0].g.map(x=>x.join('/')).join()==='1/2,2/2,2/2,2/2,3/4,4/4',[t,L]);
if(SHOT)await m.p.screenshot({path:SHOT+'/con-xong.png'});P=await plan(m.p);ok('Được đánh dấu xong dù chưa bấm Tiếp tục',P.includes('kt✓'),P);
await m.p.evaluate(()=>{window.__giu=0;document.querySelector('#fin').click()});await m.p.clock.runFor(300);ok('Bấm tiếp thì sang việc sau của Bài hôm nay',/việc/.test(await chu(m.p)),await chu(m.p));
L=await m.p.evaluate(()=>JSON.parse(localStorage.shushi_alog).filter(e=>/^📏/.test(e.k)).length);ok('Nhật ký ghi đủ câu',L===t,[L,t]);L=await m.p.evaluate(()=>Object.keys(JSON.parse(localStorage.shushi_mst)).map(k=>k[0]).sort().join('').replace(/(.)\1+/g,'$1'));ok('Mức thành thạo ghi đúng môn (e, t, v)',L==='etv',L);await m.c.close();
m=await may('2027-02-10T18:00',{[KEY]:PR,shushi_x:kt('270113.ffff.34')});await m.p.evaluate(()=>{window.__giu=1;__cb.ktGo()});t=await lam(m.p,[...Array(20).keys()]);ok('Sai hết vẫn chữa bài xong, không nói thua lần trước',t>16&&!/lần trước/.test(await chu(m.p,'#stage')),t);await m.c.close();
m=await may('2027-02-10T18:00',{[KEY]:PR});await m.p.evaluate(()=>{__cb.ktGo();document.querySelector('#go').click()});await m.p.evaluate(()=>document.querySelector('#ansArea .opt').click());await m.p.clock.runFor(900);await m.p.click('#btnBack');await m.p.click('#mStop');L=await m.p.evaluate(()=>__cb.ktRes().length);ok('Bỏ dở: không ghi kết quả, lần sau làm lại',L===0,L);await m.c.close();
// 4. Thẻ so sánh cho bố mẹ
for(const[v,re]of[['270113.0fff.12,270210.ffff.34',/Tiến bộ rõ: 12\/16 → 16\/16/],['270113.ffff.34,270210.7fff.34',/Gần như lần trước: 16\/16 → 15\/16/],['270113.ffff.34,270210.00ff.00',/Thấp hơn lần trước/],['270210.ffff.34',/Lần đầu: đúng 16\/16/]]){m=await may('2027-02-15T18:00',{shushi_role:'parent',shushi_x:kt(v)});await m.p.evaluate(()=>__cb.parentWeek());t=await chu(m.p);ok('Thẻ so sánh '+v,re.test(t),t);await m.c.close()}
m=await may('2027-02-15T18:00',{shushi_x:kt('hỏng,270210.zz.1')});ok('Dữ liệu hỏng thì bỏ qua',(await m.p.evaluate(()=>__cb.ktRes().length))===0,0);await m.c.close();
// 5. Báo cáo tuần. Tuần 1/2–7/2, tuần trước 25/1–31/1
let z=0;const e=(ngay,u,g,q,r,a)=>({t:+new Date(ngay+'T17:00:00+07:00')+(z++)*1000,u,k:'✏️ Luyện tập',g,q,r:String(r),a:String(a),ok:String(r)===String(a)?1:0,h:0,ms:20000}),A=[];
for(const d of['2027-01-25','2027-01-27','2027-01-29'])for(let i=0;i<8;i++)A.push(e(d,'t26','nhan-y-nghia',`${i+2} được lấy 3 lần. Phép nhân là?`,'x'+i,i<3?'x'+i:'sai'),e(d,'t8','cong-nho',`${27+i} + ${35+i} = ?`,62+2*i,62+2*i));
for(const d of['2027-02-01','2027-02-03','2027-02-04','2027-02-05'])for(let i=0;i<5;i++)A.push(e(d,'t26','nhan-y-nghia',`${i+2} được lấy 4 lần. Phép nhân là?`,'x'+i,'x'+i),e(d,'t9','tru-nho',`${52+i} - ${27} = ?`,25+i,i<4&&i<3?35-2*i:25+i));
m=await may('2027-02-08T07:00',{[KEY]:PR,shushi_alog:A});L=await m.p.evaluate(()=>JSON.parse(localStorage.shushi_x||'{}').bc);ok('Máy con tự gửi báo cáo tuần trước',L&&L.v.w==='2027-02-01'&&L.v.n===40&&L.v.a===48&&L.v.d===4,L);
ok('Bài tiến bộ là Phép nhân, bài yếu là Phép trừ có nhớ',L.v.u.some(x=>x[0]==='t26')&&!L.v.u.some(x=>x[0]==='t9')&&L.v.y[0][0]==='t9',L.v);ok('Gọn dưới 300 ký tự',JSON.stringify(L.v).length<300,JSON.stringify(L.v).length);const bc=L;
await m.p.evaluate(()=>__cb.parentSum());t=await chu(m.p);ok('Tổng quan có thẻ báo cáo mới',/Báo cáo tuần 1\/2–7\/2/.test(t)&&/Mới/.test(t),t);if(SHOT)await m.p.locator('#modalBox').screenshot({path:SHOT+'/tong-quan.png'});
await m.p.click('#psWk [data-pt=week]');t=await chu(m.p);ok('Báo cáo đủ ba phần và một việc nên làm',/Con tiến bộ[\s\S]*Phép nhân[\s\S]*Còn yếu[\s\S]*Phép trừ có nhớ[\s\S]*Một việc nên làm/.test(t),t);await m.p.evaluate(()=>__cb.parentSum());ok('Xem rồi thì thu còn một dòng',/Xem lại/.test(await chu(m.p))&&!/Mới\n/.test(await chu(m.p)),0);await m.c.close();
m=await may('2027-02-08T07:00',{shushi_role:'parent',shushi_x:{bc,kt:{v:'270113.0fff.12,270205.ffff.34',t:1}}});await m.p.evaluate(()=>__cb.parentWeek());t=await chu(m.p);ok('Máy bố mẹ đọc được báo cáo từ máy con',/4\/7/.test(t)&&/Phép trừ có nhớ/.test(t)&&/Tiến bộ rõ/.test(t),t);
if(SHOT){await m.p.setViewportSize({width:390,height:1750});await m.p.locator('#modalBox').screenshot({path:SHOT+'/bao-cao-dien-thoai.png'})}
L=await m.p.evaluate(()=>{const b=document.querySelector('.pvsub'),x=document.querySelector('#modalBox');return[b.scrollWidth-b.clientWidth,x.scrollWidth-x.clientWidth]});ok('Không tràn ngang trên điện thoại',L.every(x=>x<=1),L);
L=await m.p.evaluate(()=>Object.keys(JSON.parse(localStorage.cb_bc)));ok('Máy bố mẹ giữ lại báo cáo cũ',L.join()==='2027-02-01',L);await m.c.close();
m=await may('2027-02-08T07:00',{shushi_role:'parent',shushi_x:{bc}},{vp:{width:1280,height:900}});await m.p.evaluate(()=>__cb.parentWeek());if(SHOT)await m.p.screenshot({path:SHOT+'/bao-cao-may-tinh.png'});await m.c.close();
m=await may('2027-02-08T07:00',{shushi_role:'parent'});await m.p.evaluate(()=>__cb.parentWeek());ok('Chưa có báo cáo: nói rõ lí do',/Chưa nhận được báo cáo/.test(await chu(m.p)),0);await m.c.close();
m=await may('2027-02-08T07:00',{[KEY]:PR,shushi_alog:A.slice(48,54)});L=await m.p.evaluate(()=>{const C=__cb.wkAll();__cb.parentWeek();return C});t=await chu(m.p);ok('Ít bài: không kết luận',/chưa đủ để nhận xét/.test(t),t);await m.c.close();
m=await may('2027-02-08T07:00',{[KEY]:PR,shushi_alog:A.map((x,i)=>x.u==='t9'?Object.assign({},x,{t:x.t-7*864e5+3,ok:0,a:'1'}):x).concat([0,1,2].map(i=>e('2027-02-06','t9','tru-nho','52 - 27 = ?',25,25)))});L=await m.p.evaluate(()=>JSON.parse(localStorage.shushi_x).bc.v);ok('Tuần này đúng hết thì không ghi còn yếu',!L.y.some(x=>x[0]==='t9'),L);await m.c.close();
m=await may('2027-02-07T19:00',{[KEY]:PR,shushi_alog:A});await m.p.evaluate(()=>__cb.parentSum());ok('Tối Chủ nhật: đã có báo cáo tuần này',/Báo cáo tuần 1\/2–7\/2/.test(await chu(m.p)),0);await m.c.close();
m=await may('2027-02-08T07:00',{[KEY]:PR,shushi_alog:[{t:1},{u:'t8',t:+new Date('2027-02-03T10:00:00+07:00')}],cb_bc:[1]});ok('Nhật ký hỏng không làm mất Bài hôm nay',(await plan(m.p)).length>0,0);await m.c.close();
ok('Không lỗi trang',!errs.length,errs);console.log(`${n-fail}/${n} đạt`);await b.close();srv.close();process.exit(fail?1:0)})();
