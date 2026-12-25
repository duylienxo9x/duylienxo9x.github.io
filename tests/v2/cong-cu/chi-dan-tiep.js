// Thử chỉ bước tiếp theo (25b): xong bài chỉ nút Bản đồ, ôn xong mời làm đề bố mẹ giao, chế độ chỉ hiện bài được chọn.
// Chạy: node tests/v2/cong-cu/chi-dan-tiep.js [thư mục lưu ảnh]
const http=require('http'),fs=require('fs'),path=require('path');
let pw;try{pw=require('playwright')}catch(e){try{pw=require('/opt/node-tools/node_modules/playwright')}catch(z){pw=require('/opt/node22/lib/node_modules/playwright')}}
const ROOT=path.join(__dirname,'../../..'),PORT=8991,SHOT=process.argv[2],T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(PORT);
let n=0,fail=0;const errs=[],ok=(t,c,x)=>{n++;if(!c)fail++;console.log((c?'Đạt ':'KHÔNG ĐẠT ')+t+(c?'':' '+JSON.stringify(x)))};
(async()=>{const b=await pw.chromium.launch({executablePath:fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined});
const may=async(ls={},w=390,h=844)=>{const c=await b.newContext({serviceWorkers:'block',viewport:{width:w,height:h},timezoneId:'Asia/Ho_Chi_Minh'});await c.route(/fonts\.|script\.google/,r=>r.abort());const p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date('2026-11-10T18:00:00+07:00')});
 await p.addInitScript(d=>{for(const k in d)localStorage[k]=JSON.stringify(d[k]);window.NGHE=[];
  /* loa giả: ghi lại câu phát và giờ, mỗi câu dài 3 giây (file nhắc) */
  window.Audio=class{constructor(s){this.src=s||'';this.paused=true;this.ended=false}pause(){this.paused=true;clearTimeout(this.t)}play(){this.paused=false;this.ended=false;NGHE.push([Date.now(),this.src]);this.t=setTimeout(()=>{this.ended=true;this.paused=true;this.onended&&this.onended()},3000);return Promise.resolve()}};
  /* giọng máy giả: mỗi chữ 0,35 giây (từ 22w lời dài được chia đoạn) */
  window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};
  const S={speaking:false,getVoices:()=>[{name:'vi',lang:'vi-VN'},{name:'en',lang:'en-US'}],cancel(){clearTimeout(S.t);S.speaking=false},resume(){},speak(u){S.speaking=true;NGHE.push([Date.now(),'may:'+u.text]);u.onstart&&u.onstart();S.t=setTimeout(()=>{S.speaking=false;u.onend&&u.onend()},u.text.split(/\s+/).length*350)}};Object.defineProperty(window,'speechSynthesis',{value:S,configurable:true})},ls);
 await p.goto(`http://localhost:${PORT}/?test=1`);await p.waitForFunction(()=>window.__cb&&__cb.ALL().toan&&__cb.ALL().en&&__cb.ALL().tv);await p.waitForTimeout(500);await p.evaluate(()=>{__cb.tl=1});await p.mouse.click(2,2);return{c,p}};
const xem=p=>p.evaluate(()=>{const e=__cb.fg();return{on:document.querySelector('#finger').classList.contains('on'),id:e&&(e.id||(e.dataset.nk||e.dataset.d||'')||e.className),noi:NGHE.filter(x=>/nhac-/.test(x[1])).map(x=>x[1].replace(/.*nhac-|\.mp3/g,''))}});
const cho=(p,s)=>p.clock.runFor(s*1000),xoa=p=>p.evaluate(()=>{NGHE.length=0}),bai=(p,id,i)=>p.evaluate(([id,i])=>__cb.run(id,i),[id,i]);
const N=Date.parse('2026-11-10T17:00:00+07:00'),AT=Math.floor(N/1e3)-1767225600,giao=(items,o)=>({shushi_x:{screen:{v:Object.assign({items,at:Object.fromEntries(items.map(i=>[i,AT]))},o),t:N}}});
const mo=p=>p.evaluate(()=>{const b=document.querySelector('#modalBox'),t=q=>(b.querySelector(q)||{}).textContent||'';return{an:document.querySelector('#modal').classList.contains('hide'),ok:t('#mOk'),bk:t('#mBk'),nxc:!!b.querySelector('#nxc b'),chu:b.textContent}});
const man=p=>p.evaluate(()=>['home','unitView','playView'].find(x=>!document.querySelector('#'+x).classList.contains('hide'))+'|'+document.querySelector('#playTitle').textContent);
const anh=(p,t)=>SHOT?p.screenshot({path:SHOT+'/'+t+'.png'}):0,cham=p=>p.mouse.click(2,2);
let m,r,x;
// 1. Học xong cả bài, không có đề giao
m=await may({shushi_en_v1:{t1:[true,true]}});await m.p.evaluate(()=>{__cb.run('t1',2);__cb.anx=1;__cb.stepDone(2)});x=await mo(m.p);ok('Không có đề giao: nút Tiếp tục như cũ',x.ok==='Tiếp tục'&&!x.nxc,x);
await m.p.click('#mOk');await cho(m.p,9);r=await xem(m.p);ok('Xong bài: tay chỉ nút Bản đồ, có lời',r.on&&/ghost/.test(r.id)&&r.noi[0]==='ban-do',r);ok('Có dòng nhắc trên màn',await m.p.evaluate(()=>/Bản đồ/.test(document.querySelector('.udone')?.textContent)),0);await anh(m.p,'xong-bai');
await cho(m.p,60);r=await xem(m.p);ok('Chỉ nói 1 lần',r.noi.length===1,r);
await m.p.click('#unitView [data-go="home"]');await cho(m.p,9);r=await xem(m.p);ok('Về bản đồ: chỉ việc tiếp theo, có lời',r.id==='tdGo'&&r.noi[1]==='bai-hom-nay',r);
await xoa(m.p);await m.p.evaluate(()=>__cb.open('t1'));await cho(m.p,15);r=await xem(m.p);ok('Mở lại bài cũ đã xong: không giục về bản đồ',!r.on&&!r.noi.length,r);await m.c.close();
// 2. Bài còn chặng: vẫn sang chặng tiếp như cũ
const de=await(async()=>{m=await may();const d=await m.p.evaluate(()=>__cb.ALL().toan.filter(u=>u.test&&!u.custom).slice(0,2).map(u=>u.id));const rg=await m.p.evaluate(()=>__cb.ALL().tv.find(u=>u.lt==='Luyện viết').id);await m.c.close();return d.concat(rg)})();
m=await may(giao([de[0]]));await cho(m.p,9);r=await xem(m.p);x=await m.p.textContent('#tdGo');ok('Trang chủ có đề giao: nút và lời nói rõ là đề',/Làm đề bố mẹ giao/.test(x)&&r.id==='tdGo'&&r.noi[0]==='de-bo-me',[x,r]);await anh(m.p,'trang-chu-co-de');
await m.p.evaluate(()=>{__cb.run('t1',0);__cb.anx=1;__cb.stepDone(0)});x=await mo(m.p);ok('Giữa bài: vẫn mời chặng tiếp, tự sang như cũ',/Chặng tiếp/.test(x.ok)&&x.nxc,x);await m.p.click('#mBk');
// 3. Ôn tập xong, còn đề giao
await m.p.evaluate(()=>{__cb.sub('toan');__cb.review();__cb.stepDone(-1)});await xoa(m.p);x=await mo(m.p);ok('Ôn xong: mời làm đề, không tự mở',/Làm đề bố mẹ giao/.test(x.ok)&&!x.nxc,x);await cham(m.p).catch(()=>{});await cho(m.p,12);r=await xem(m.p);ok('Tay chỉ nút làm đề, có lời',r.id==='mOk'&&r.noi[0]==='de-bo-me',r);await anh(m.p,'on-xong-co-de');
await m.p.click('#mOk');await cho(m.p,1);r=await man(m.p);ok('Bấm là vào đề',/^playView\|.*kiểm tra/i.test(r),r);
await m.p.evaluate(()=>__cb.stepDone(0));x=await mo(m.p);ok('Làm đề xong: tính vào kế hoạch, sang việc tiếp',/Bài hôm nay: xong/.test(x.chu)&&/Việc tiếp theo/.test(x.ok),x);
await m.p.evaluate(()=>{__cb.home();__cb.sub('toan');__cb.review();__cb.stepDone(-1)});x=await mo(m.p);ok('Đề đã làm thì không mời lại',x.ok==='Tiếp tục',x);await m.c.close();
m=await may(giao([de[2]]));await m.p.evaluate(()=>{__cb.sub('toan');__cb.review();__cb.stepDone(-1)});x=await mo(m.p);ok('Bài luyện viết không gọi là đề kiểm tra',x.ok==='Tiếp tục',x);await m.c.close();
m=await may(giao([de[0]]));await m.p.evaluate(()=>{__cb.sub('toan');__cb.review();__cb.stepDone(-1)});await m.p.click('#mBk');r=await man(m.p);ok('Về bản đồ: ra trang chủ',/^home/.test(r),r);await m.c.close();
// 4. Đã đủ bài mà mới có đề giao
m=await may(Object.assign({shushi_en_v1:{t1:[true,true]}},giao([de[0]])));await m.p.evaluate(()=>{__cb.run('t1',2);__cb.stepDone(2)});x=await mo(m.p);ok('Học xong cả bài, còn đề giao: mời làm đề',/Làm đề bố mẹ giao/.test(x.ok),x);await m.c.close();
// 5. Chỉ hiện bài được chọn
m=await may(giao([de[0]],{mode:'selected'}));await cho(m.p,9);r=await xem(m.p);x=await m.p.evaluate(()=>{const e=__cb.fg();return e&&e.closest('[data-u]')?.dataset.u});ok('Chỉ hiện bài được chọn: tay chỉ đúng đề',x===de[0]&&r.noi[0]==='de-bo-me',[x,r]);await anh(m.p,'chi-hien-de');await m.c.close();
const hai=await(async()=>{m=await may();const x=await m.p.evaluate(()=>__cb.ALL().tv.find(u=>!u.test&&__cb.steps(u)>1).id);await m.c.close();return x})();
m=await may(Object.assign({shushi_en_v1:{t1:[true,true,true]}},giao(['t1'],{mode:'selected'})));await m.p.evaluate(()=>__cb.open('t1'));await cho(m.p,9);r=await xem(m.p);x=await m.p.textContent('.udone');ok('Bài đã có sao, bố mẹ giao làm lại: chỉ vào ô làm bài, không báo xong rồi',/step/.test(r.id)&&/làm lại/.test(x)&&r.noi[0]==='chon-chang',[x,r]);await m.c.close();
// 6. Trang nhiệm vụ một tầng
for(const[w,h,t]of[[1366,768,'may-tinh'],[390,844,'dien-thoai']]){const g=giao(['tx14','tx15','tx17','tx18',hai],{mode:'selected'});g.shushi_x.asd={v:{tx14:AT+9,tx15:AT+9},t:N};m=await may(Object.assign({shushi_en_v1:{tx14:[true],tx15:[true]}},g),w,h);await m.p.waitForFunction(()=>document.querySelector('.nvc[data-u=tx17]'));await cho(m.p,9);await anh(m.p,'nhiem-vu-'+t);
 x=await m.p.evaluate(()=>({nhom:document.querySelectorAll('#map details').length,cho:[...document.querySelectorAll('.nvc')].map(e=>e.dataset.u),xong:[...document.querySelectorAll('.nvd [data-u]')].map(e=>e.dataset.u),khung:document.querySelector('#today').offsetHeight,ngang:document.documentElement.scrollWidth>innerWidth,day:document.querySelector('.nvc.next').getBoundingClientRect().bottom<innerHeight,nut:[...document.querySelectorAll('#map button')].filter(b=>b.offsetHeight<48).length}));
 ok('Trang nhiệm vụ '+t+': một tầng, chưa làm ở trên, đã xong ở dưới, cả hai môn, thấy ngay không phải cuộn',!x.nhom&&x.cho.join()==='tx17,tx18,'+hai&&x.xong.join()==='tx14,tx15'&&!x.khung&&!x.ngang&&x.day&&!x.nut,x);
 r=await xem(m.p);ok('Tay chỉ bài kế tiếp',await m.p.evaluate(()=>__cb.fg()?.closest('[data-u]')?.dataset.u)==='tx17'&&r.noi[0]==='de-bo-me',r);
 await m.p.click('.nvc.next');await cho(m.p,1);r=await man(m.p);ok('Bấm 1 lần là vào đề',/^playView/.test(r),r);
 await m.p.click('#btnBack');await cho(m.p,1);r=await man(m.p);ok('Quay lại: về thẳng trang nhiệm vụ',/^home/.test(r),r);
 await m.p.click('.nvc[data-u="'+hai+'"]');await cho(m.p,1);r=await man(m.p);ok('Bài nhiều chặng, khác môn: mở đúng màn chặng',/^unitView/.test(r),r);await m.p.evaluate(()=>__cb.home());
 await m.p.click('.nvc.next');await m.p.evaluate(()=>__cb.stepDone(0));x=await mo(m.p);ok('Xong đề: mời ngay đề kế tiếp',/Làm đề/.test(x.ok)&&/18/.test(x.chu),x);await m.c.close()}
m=await may(giao(['t1',hai],{mode:'selected'}));r=await m.p.evaluate(()=>{const T=document.querySelector('#today'),a=T.offsetHeight;__cb.addMin(30);__cb.run('t1',2);[0,1,2].forEach(i=>__cb.stepDone(i));return a});x=await mo(m.p);ok('Xong bài học, đã học 30 phút: vẫn mời bài giao kế tiếp',!r&&x.ok==='▶ Làm bài bố mẹ giao',x);
r=await m.p.evaluate(()=>{localStorage.shushi_role='"parent"';__cb.home();return[document.querySelector('#tdWatch')?.offsetHeight>0,!!document.querySelector('.nv')]});ok('Đổi sang máy bố mẹ: còn nút Xem bài con làm, không hiện trang nhiệm vụ',r[0]&&!r[1],r);await m.c.close();
m=await may(giao([de[0]]));await m.p.click('#today [data-viec]');await cho(m.p,1);r=await man(m.p);ok('Bài hôm nay: chạm dòng bố mẹ giao là vào đề',/^playView/.test(r),r);await m.p.evaluate(()=>{__cb.sub('toan')});x=await m.p.evaluate(()=>document.querySelectorAll('#map details details').length);ok('Bản đồ Toán: không còn nhóm lồng nhóm',!x,x);await m.c.close();
m=await may(giao([de[2]],{mode:'selected'}));await cho(m.p,9);r=await xem(m.p);ok('Giao bài luyện viết: không gọi là đề kiểm tra',r.on&&r.noi[0]==='chon-bai',r);await m.c.close();
m=await may(giao([de[0]]));await m.p.evaluate(()=>{__cb.addMin(40);__cb.sub('toan');__cb.review();__cb.stepDone(-1)});x=await mo(m.p);ok('Sắp hết giờ học: không mời làm đề dài',x.ok==='Tiếp tục',x);await m.c.close();
m=await may(giao([],{mode:'tests',subject:'toan'}));await cho(m.p,9);r=await xem(m.p);x=await m.p.evaluate(()=>{const e=__cb.fg();return e&&e.tagName});ok('Chỉ hiện đề: nhóm có đề chưa làm mở sẵn, tay chỉ vào đề',x==='BUTTON'&&r.noi[0]==='de-bo-me',[x,r]);await m.c.close();
m=await may(Object.assign({shushi_role:'parent'},giao([de[0]])));await cho(m.p,9);r=await xem(m.p);ok('Máy bố mẹ: không chỉ, không nói',!r.noi.length,r);await m.c.close();
m=await may(Object.assign({shushi_en_v1:{t1:[true,true]}}),1366,768);await m.p.evaluate(()=>{__cb.run('t1',2);__cb.stepDone(2)});await m.p.click('#mOk');await cho(m.p,9);r=await xem(m.p);ok('Máy tính: chỉ nút Bản đồ',r.on&&r.noi[0]==='ban-do',r);await anh(m.p,'xong-bai-may-tinh');await m.c.close();
ok('Không lỗi trang',!errs.length,errs);console.log(`${n-fail}/${n} đạt`);await b.close();srv.close();process.exit(fail?1:0)})();
