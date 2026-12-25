// Thử "Nhớ lại từ đã học" (nhDue, nhPick, nhGo trong src/53): lịch hẹn từ vựng Tiếng Anh, chính tả; việc 🧠 trong Bài hôm nay. Chỉ dùng localhost, dữ liệu giả.
// Chạy: node tests/v2/cong-cu/nho-lai-tu.js [thư mục lưu ảnh]
const http=require('http'),fs=require('fs'),path=require('path');
let pw;try{pw=require('playwright')}catch(e){try{pw=require('/opt/node-tools/node_modules/playwright')}catch(z){pw=require('/opt/node22/lib/node_modules/playwright')}}
const ROOT=path.join(__dirname,'../../..'),PORT=8993,SHOT=process.argv[2],T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});fs.createReadStream(f).pipe(r)}).listen(PORT);
let n=0,fail=0;const errs=[],ok=(t,c,x)=>{n++;if(!c)fail++;console.log((c?'Đạt ':'KHÔNG ĐẠT ')+t+(c?'':' '+JSON.stringify(x)))};
(async()=>{const b=await pw.chromium.launch({executablePath:fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined});
const may=async(ngay,ls,o={})=>{const c=await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844},timezoneId:'Asia/Ho_Chi_Minh'});await c.route(/fonts\.|script\.google/,r=>r.abort());
 const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date(ngay+'T18:00:00+07:00')});await p.addInitScript(d=>{if(!localStorage.daNap){for(const k in d)localStorage[k]=JSON.stringify(d[k]);localStorage.daNap=1}},ls||{});await p.goto(`http://localhost:${PORT}/?test=1`);await p.waitForFunction(()=>window.__cb&&__cb.ALL().toan);await p.waitForTimeout(400);return{c,p}};
let z=0;const e=(ngay,q,r,a,o={})=>Object.assign({t:+new Date(ngay+'T17:00:00+07:00')+(z++)*1000,u:'t8',k:'✏️ Luyện tập',g:'cong-nho',q,r:String(r),a:String(a),ok:String(r)===String(a)?1:0,h:0,ms:9000},o);
const KEY='shushi_en_v1',D=864e5,at=d=>+new Date(d+'T17:00:00+07:00'),NG='2026-11-10',DN=[1,1,1,1,1,1,1,1];
const plan=p=>p.evaluate(()=>__cb.getPlan().items.map(x=>x.nh?'nh'+(x.ok?'✓':''):x.lk?'lk:'+x.lk:x.rev?'rev':x.u+(x.ex?'!':''))),due=p=>p.evaluate(()=>{const d=__cb.nhDue();return[Object.keys(d.E),Object.keys(d.V)]});
const PR={u1:DN,u2:DN,vb01:DN,vb02:DN},EN=['pasta','popcorn','pizza','kite','bike','kitten'],VI=['con cua','cái kéo','quả quýt','cặp sách','quét nhà','tưới cây','xếp sách','giúp đỡ'];
const mst=(f)=>{const M={};EN.forEach((w,i)=>M['e:'+w]=f(w,i));VI.forEach((w,i)=>M['v:'+w]=f(w,i));return M},hen=(t,b,d)=>({r:'1',t:at(t),b,d:at(d)});
let m,P,L,t;
const lam=async(p,sai)=>{for(let i=0;i<90;i++){const d=await p.evaluate(sai=>{const s=x=>document.querySelector(x),v=x=>{const e=s(x);return e&&e.offsetParent?e:null};if(!s('#modal').classList.contains('hide')&&v('#mOk'))return 'xong';for(const k of ['#go','#fxStep','#fxGot','#fxOk','#qNext'])if(v(k)){s(k).click();return k}
  const q=__cb.q;if(!q)return;const O=[...document.querySelectorAll('#stage .opt')].filter(x=>!x.disabled);if(s('#stage [data-nk]')){[...q.ans].forEach(c=>s(`[data-nk="${c}"]`).click());s('[data-nk="✓"]').click();return 'gõ'}
  if(O.length){O[sai?q.opts.findIndex(o=>o!==q.ans):q.opts.indexOf(q.ans)].click();return 'chọn'}
  const K=[...document.querySelectorAll('#ansArea button')],nut=x=>K.find(k=>k.textContent.trim()===x);if(nut('✓')){[...q.ans].reverse().forEach(c=>nut(c).click());nut('✓').click();return 'cột'}return 'chờ'},sai);if(d==='xong')return true;await p.clock.runFor(2600)}return false};
// 1. Lịch hẹn
m=await may(NG);L=await m.p.evaluate(()=>{const g=k=>{const x=JSON.parse(localStorage.shushi_mst)[k];return[x.b,Math.round((x.d-x.t)/864e5)]},R=[];const A=(k,o,h)=>{__cb.mAdd(k,o,h);R.push(g(k).join('/'))};A('e:kite',1);A('e:kite',1);A('e:kite',0);A('e:kite',1);A('v:cái kéo',1);A('v:cái kéo',1);A('t:cong-nho',1);A('t:cong-nho',1);return R});
ok('Từ đúng nhiều lần trong ngày chỉ lên 1 hộp, sai về 0, Toán cũng vậy (26b)',L.join()==='1/1,1/1,0/0,1/1,1/1,1/1,1/1,1/1',L);
await m.p.clock.setFixedTime(new Date('2026-11-11T07:00:00+07:00'));L=await m.p.evaluate(()=>{__cb.mAdd('e:kite',1);return JSON.parse(localStorage.shushi_mst)['e:kite'].b});ok('Hôm sau đúng tiếp thì lên hộp 2',L===2,L);await m.c.close();
// 2. Chọn từ
m=await may(NG);ok('Chưa học gì: không có việc 🧠',!(await plan(m.p)).includes('nh'),0);await m.c.close();
m=await may(NG,{[KEY]:PR,shushi_mst:mst(()=>hen('2026-11-09',1,'2026-11-10'))});P=await plan(m.p);ok('Học hôm qua: hôm nay hỏi lại, đúng một việc, trước bài Tiếng Việt',P.filter(x=>x==='nh').length===1&&P.indexOf('nh')<P.findIndex(x=>/^v/.test(x)),P);
L=await due(m.p);ok('Chỉ lấy từ của bài đã học',L[0].length===6&&L[1].length===8,L);
if(SHOT)await m.p.locator('#today').screenshot({path:SHOT+'/bai-hom-nay.png'});
await m.p.evaluate(()=>{const Q=JSON.parse(localStorage.shushi_plan);Q.items.forEach(x=>{if(!x.nh)x.ok=1});localStorage.shushi_plan=JSON.stringify(Q);__cb.runPlan()});await m.p.waitForTimeout(500);await m.p.clock.runFor(600);if(SHOT)await m.p.screenshot({path:SHOT+'/tieng-anh.png'});
for(let i=0;i<20&&!/Chính tả/.test(await m.p.innerText('#stage'));i++){await m.p.evaluate(()=>{const q=__cb.q,O=[...document.querySelectorAll('#stage .opt')];if(O.length&&!O.some(x=>x.classList.contains('ok')))O[q.opts.indexOf(q.ans)].click()});await m.p.clock.runFor(1500)}
if(SHOT)await m.p.screenshot({path:SHOT+'/chinh-ta.png'});ok('Phần chính tả không có Nháp, Gợi ý Toán',!(await m.p.$('#scrBtn')),0);
ok('Làm hết bài',await lam(m.p),await m.p.innerText('#stage'));P=await plan(m.p);ok('Xong thì được đánh dấu',P.includes('nh✓'),P);
L=await m.p.evaluate(()=>{const A=JSON.parse(localStorage.shushi_alog).filter(e=>/^🧠/.test(e.k)),M=JSON.parse(localStorage.shushi_mst);return[A.length,Object.keys(M).filter(k=>M[k].b===2).map(k=>k[0]).sort().join(''),Object.keys(M).length]});ok('8 câu, 4 Anh 4 Việt lên hộp 2, không sinh khoá lạ',L.join()==='8,eeeevvvv,14',L);
L=await due(m.p);ok('Từ vừa hỏi không hỏi lại trong ngày',L[0].length===2&&L[1].length===4,L);
await m.p.evaluate(()=>{localStorage.shushi_x=JSON.stringify({plan:{v:{d:'2026-11-10',u:'',tv:'vb03',en:'u3'},t:1}})});P=await plan(m.p);ok('Đổi bài ở lớp giữa ngày: không giao 🧠 lần hai, vẫn có bài Tiếng Việt',P.filter(x=>/^nh/.test(x)).join()==='nh✓'&&P.some(x=>/^vb03/.test(x)),P);await m.c.close();
m=await may(NG,{[KEY]:PR,shushi_mst:mst(()=>hen('2026-11-09',2,'2026-11-11'))});ok('Chưa đến hẹn: không có việc 🧠',!(await plan(m.p)).includes('nh'),0);await m.c.close();
m=await may(NG,{[KEY]:PR,shushi_mst:mst((w,i)=>hen('2026-11-09',1,i<1?'2026-11-10':'2026-11-12'))});ok('Chỉ 2 từ đến hẹn: để hôm khác',!(await plan(m.p)).includes('nh'),0);await m.c.close();
m=await may(NG,{[KEY]:{vb01:DN,vb02:DN},shushi_mst:{}});await m.p.evaluate(()=>__cb.nhGo());ok('Chỉ có chính tả, làm sai hết vẫn chữa bài xong',/Chính tả/.test(await m.p.innerText('#stage'))&&await lam(m.p,1),await m.p.innerText('#stage'));await m.c.close();
m=await may(NG,{[KEY]:{u1:DN,u2:DN},shushi_mst:{}});await m.p.evaluate(()=>__cb.nhGo());ok('Chỉ có Tiếng Anh, sai hết vẫn xong',await lam(m.p,1),await m.p.innerText('#stage'));await m.c.close();
// 3. Sống chung với 🔧 và mùa ôn thi
const sai=['con __é','củ __ệ','__e nhạc'].map(q=>e('2026-11-08',q,'ngh','ng',{g:'',u:'v12'}));
m=await may(NG,{[KEY]:PR,shushi_mst:mst(()=>hen('2026-11-09',1,'2026-11-10')),shushi_alog:sai});P=await plan(m.p);ok('Có cả 🔧 và 🧠',P.includes('lk:v-ng')&&P.includes('nh'),P);
await m.p.evaluate(()=>{const Q=JSON.parse(localStorage.shushi_plan);Q.items.forEach(x=>{if(x.nh)x.ok=1});Q.src='cu';localStorage.shushi_plan=JSON.stringify(Q)});P=await plan(m.p);ok('Làm 🧠 trước, kế hoạch dựng lại: 🔧 vẫn còn',P.includes('lk:v-ng')&&P.includes('nh✓'),P);await m.c.close();
const M2=mst(()=>hen('2026-12-21',1,'2026-12-22'));
m=await may('2026-12-22',{[KEY]:PR,shushi_mst:M2,shushi_hist:[{i:'tx01',t:+new Date('2026-12-21T10:00:00+07:00'),s:8,c:8,q:10}]});P=await plan(m.p);ok('Mùa ôn thi, ngày không đề: có 🧠',P.includes('nh')&&!P.some(x=>/!$/.test(x)),P);await m.c.close();
m=await may('2026-12-22',{[KEY]:PR,shushi_mst:M2});P=await plan(m.p);ok('Ngày có đề: 🧠 nếu có thì đứng cuối',P.some(x=>/!$/.test(x))&&(!P.includes('nh')||P[P.length-1]==='nh'),P);await m.c.close();
m=await may('2027-01-10',{[KEY]:PR,shushi_mst:M2});P=await plan(m.p);ok('Hôm trước ngày thi: không có 🧠',!P.includes('nh'),P);await m.c.close();
// 4. Bố mẹ
m=await may(NG,{shushi_role:'parent',shushi_x:{tp:{v:{d:NG,s:'u:t8:1:0,h:::1'},t:1}}});L=await m.p.evaluate(()=>__cb.tdParent().L);ok('Máy bố mẹ hiện đúng tên việc 🧠',/Nhớ lại/.test(L[1].why)&&L[1].ok===1,L);await m.c.close();
m=await may(NG,{[KEY]:PR,shushi_mst:{'e:kite':null,'v:cái kéo':{}}});ok('Dữ liệu hỏng không làm mất Bài hôm nay',(await plan(m.p)).length>0,0);await m.c.close();
ok('Không lỗi trang',!errs.length,errs);console.log(`${n-fail}/${n} đạt`);await b.close();srv.close();process.exit(fail?1:0)})();
