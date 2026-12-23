// Thử tay chỉ và lời nhắc bấm tiếp (fgTarget, fgTick trong src/90). Đồng hồ phút (__cb.tl) luôn bật như máy thật: trước 22x nó làm tay chỉ không hiện trong bài.
// Chạy: node tests/v2/cong-cu/tay-chi.js [thư mục lưu ảnh]
const http=require('http'),fs=require('fs'),path=require('path');
let pw;try{pw=require('playwright')}catch(e){try{pw=require('/opt/node-tools/node_modules/playwright')}catch(z){pw=require('/opt/node22/lib/node_modules/playwright')}}
const ROOT=path.join(__dirname,'../../..'),PORT=8994,SHOT=process.argv[2],T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(PORT);
let n=0,fail=0;const errs=[],ok=(t,c,x)=>{n++;if(!c)fail++;console.log((c?'Đạt ':'KHÔNG ĐẠT ')+t+(c?'':' '+JSON.stringify(x)))};
(async()=>{const b=await pw.chromium.launch({executablePath:fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined});
const may=async(ls={},w=390,h=844)=>{const c=await b.newContext({serviceWorkers:'block',viewport:{width:w,height:h},timezoneId:'Asia/Ho_Chi_Minh'});await c.route(/fonts\.|script\.google/,r=>r.abort());const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date('2026-11-10T18:00:00+07:00')});
 await p.addInitScript(d=>{for(const k in d)localStorage[k]=JSON.stringify(d[k]);window.NGHE=[];
  /* loa giả: ghi lại câu phát và giờ, mỗi câu dài 3 giây (file nhắc) */
  window.Audio=class{constructor(s){this.src=s||'';this.paused=true;this.ended=false}pause(){this.paused=true;clearTimeout(this.t)}play(){this.paused=false;this.ended=false;NGHE.push([Date.now(),this.src]);this.t=setTimeout(()=>{this.ended=true;this.paused=true;this.onended&&this.onended()},3000);return Promise.resolve()}};
  /* giọng máy giả: mỗi chữ 0,35 giây (từ 22w lời dài được chia đoạn) */
  window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};
  const S={speaking:false,getVoices:()=>[{name:'vi',lang:'vi-VN'},{name:'en',lang:'en-US'}],cancel(){clearTimeout(S.t);S.speaking=false},resume(){},speak(u){S.speaking=true;NGHE.push([Date.now(),'may:'+u.text]);u.onstart&&u.onstart();S.t=setTimeout(()=>{S.speaking=false;u.onend&&u.onend()},u.text.split(/\s+/).length*350)}};Object.defineProperty(window,'speechSynthesis',{value:S,configurable:true})},ls);
 await p.goto(`http://localhost:${PORT}/?test=1`);await p.waitForFunction(()=>window.__cb&&__cb.ALL().toan&&__cb.ALL().en&&__cb.ALL().tv);await p.waitForTimeout(500);await p.evaluate(()=>{__cb.tl=1});await p.mouse.click(2,2);return{c,p}};
const xem=p=>p.evaluate(()=>{const e=__cb.fg();return{on:document.querySelector('#finger').classList.contains('on'),id:e&&(e.id||(e.dataset.nk||e.dataset.d||'')||e.className),noi:NGHE.filter(x=>/nhac-/.test(x[1])).map(x=>x[1].replace(/.*nhac-|\.mp3/g,''))}});
const cho=(p,s)=>p.clock.runFor(s*1000),xoa=p=>p.evaluate(()=>{NGHE.length=0}),bai=(p,id,i)=>p.evaluate(([id,i])=>__cb.run(id,i),[id,i]);
const saiHet=async p=>{for(let i=0;i<4&&!(await p.$('#qNext'));i++){await p.evaluate(()=>{const q=__cb.q,O=[...document.querySelectorAll('#stage .opt')].filter(x=>!x.disabled&&!x.dataset.da);const o=O.find(x=>q.opts[+x.dataset.k]!==q.ans);o.dataset.da=1;o.click()});await cho(p,1)}};
let m,r;
// 1. Trả lời sai, app hiện "Câu tiếp"
m=await may();const en=await m.p.evaluate(()=>__cb.ALL().tv.find(u=>u.gaps).id);
const toan=await m.p.evaluate(()=>__cb.ALL().toan.find(u=>u.gen&&!u.test&&u.gen.includes('so-sanh'))?.id||'t1');
await bai(m.p,toan,2);await cho(m.p,20);await xoa(m.p);
await saiHet(m.p);await cho(m.p,8);r=await xem(m.p);ok('Đang đọc lời giải: chưa chỉ, chưa nhắc chồng tiếng',!r.on&&!r.noi.length,r);
await cho(m.p,14);for(let i=0;i<20&&!(await xem(m.p)).noi.length;i++)await cho(m.p,1);/* lời giải dài ngắn tuỳ câu */r=await xem(m.p);ok('Đọc xong, con chưa bấm: tay chỉ vào Câu tiếp',r.on&&r.id==='qNext',r);ok('Có lời nhắc bấm Câu tiếp',r.noi[0]==='cau-tiep',r);if(SHOT)await m.p.screenshot({path:SHOT+'/cau-tiep.png'});
await cho(m.p,90);r=await xem(m.p);ok('Chỉ nhắc 2 lần, tay chỉ vẫn còn',r.on&&r.noi.length===2,r);
await m.p.click('#qNext');await cho(m.p,1);r=await xem(m.p);ok('Bấm rồi thì tay chỉ mất, sang câu mới không chỉ khi con chưa trả lời',!r.on,r);await cho(m.p,30);r=await xem(m.p);ok('Câu chưa trả lời: không chỉ đáp án',!r.on,r);await m.c.close();
// 2. Điền số mà chưa bấm ✓
m=await may();const go=await m.p.evaluate(()=>{const u=__cb.ALL().toan.find(u=>u.gen&&!u.test&&u.gen.every(g=>Array.from({length:30},()=>__cb.G[g]()).every(q=>q.typ&&!q.sl)));return u&&u.id});const cot=await m.p.evaluate(()=>{const u=__cb.ALL().toan.find(u=>u.gen&&!u.test&&u.gen.some(g=>__cb.G[g]().col));return u&&u.id});
for(const[id,ten]of[[go,'Ô tự gõ'],[cot,'Đặt tính']]){if(!id){console.log('Bỏ qua '+ten+': không có bài chỉ dùng dạng này');continue}
 for(let i=0;i<60;i++){await bai(m.p,id,1);if(id!==cot||await m.p.$('#ansRow'))break}await cho(m.p,16);r=await xem(m.p);ok(ten+': chưa điền thì không chỉ ✓',!r.on,r);await xoa(m.p);
 for(let i=0;i<3;i++)await m.p.evaluate(()=>document.querySelector('.keys [data-d="7"]').click());await cho(m.p,22);r=await xem(m.p);ok(ten+': điền xong chưa bấm thì chỉ ✓ và nhắc',r.id==='ok'&&r.noi[0]==='dau-tich',r);if(SHOT)await m.p.screenshot({path:SHOT+'/dau-tich-'+id+'.png'});
 await m.p.evaluate(()=>document.querySelector('.keys [data-d="ok"]').click());await cho(m.p,1);const q=await m.p.evaluate(()=>!!document.querySelector('#qNext'));if(!q){await cho(m.p,30);r=await xem(m.p);ok(ten+': vừa kiểm tra sai, chưa sửa thì không giục bấm ✓',r.id!=='ok',r)}}
// 3. Đề kiểm tra: ✓ là nộp luôn nên không giục
const kt=await m.p.evaluate(()=>__cb.ALL().toan.filter(u=>u.test).map(u=>u.id));let gap=0;for(const id of kt.slice(0,12)){await bai(m.p,id,0);
 for(let j=0;j<25&&!gap;j++){gap=await m.p.evaluate(()=>{if(document.querySelector('[data-kt] .keys'))return 1;const o=document.querySelector('[data-kt] .opt:not([disabled])');if(o)o.click();return 0});if(!gap)await cho(m.p,1)}if(gap)break}
if(gap){await m.p.evaluate(()=>{for(let i=0;i<3;i++)document.querySelector('.keys [data-d="7"]').click()});await cho(m.p,40);r=await xem(m.p);ok('Đề kiểm tra: không giục nộp',!r.on,r)}else ok('Tìm được đề kiểm tra có ô điền',0,kt);await m.c.close();
// 4. Xếp thẻ sai, bài đọc, học từ
m=await may();const tv=await m.p.evaluate(()=>{const u=__cb.ALL().tv.find(u=>u.sentences&&u.words&&u.gaps);return u.id});let k=await m.p.evaluate(id=>{for(let i=0;i<6;i++){__cb.run(id,i);if(document.querySelector('#pool'))return i}return -1},tv);await cho(m.p,16);
for(let i=0;i<20&&await m.p.$('#pool .tile');i++)await m.p.evaluate(()=>{const P=[...document.querySelectorAll('#pool .tile')],w=__cb.q.order.split(' '),j=document.querySelectorAll('#slot .tile').length;(P.find(x=>x.textContent!==w[j])||P[0]).click()});
await xoa(m.p);await cho(m.p,14);r=await xem(m.p);ok('Xếp sai: chỉ thẻ để gỡ, có lời',/tile/.test(r.id)&&r.noi[0]==='go-the',[k,r]);
const doc=await m.p.evaluate(()=>{for(const u of __cb.ALL().tv)for(let i=0;i<__cb.steps(u);i++){__cb.run(u.id,i);if(document.querySelector('.rdp'))return document.querySelector('.rdp').textContent.trim().split(/\s+/).length}return 0});await xoa(m.p);
await cho(m.p,15);r=await xem(m.p);ok('Con đang đọc bài ('+doc+' chữ): chưa giục',doc&&!r.on,r);await cho(m.p,Math.max(20,doc*.9));r=await xem(m.p);ok('Đủ giờ đọc: chỉ nút, nhắc bấm Con đọc xong rồi',r.id==='go'&&r.noi[0]==='doc-xong',r);await m.c.close();
// 5. Màn xong chặng, màn chặng, trang chủ
m=await may();await cho(m.p,15);r=await xem(m.p);ok('Trang chủ: chỉ vào bài hôm nay, nhắc 1 lần',r.on&&r.noi.length===1,r);await cho(m.p,120);r=await xem(m.p);ok('Trang chủ không nhắc mãi',r.noi.length===1,r);
await m.p.evaluate(id=>__cb.open(id),toan);await cho(m.p,8);r=await xem(m.p);ok('Màn chặng: chỉ chặng chưa học',/step/.test(r.id),r);
const abc=await m.p.evaluate(()=>__cb.ALL().en.find(u=>u.kind==='abc').id);await bai(m.p,abc,0);await xoa(m.p);await cho(m.p,25);r=await xem(m.p);ok('Bài chữ cái: chỉ Chữ tiếp khi đồng hồ phút đang chạy',r.id==='next',r);
for(let i=0;i<40&&await m.p.evaluate(()=>document.querySelector('#modal').classList.contains('hide'));i++){await m.p.evaluate(()=>document.querySelector('#next').click());await cho(m.p,.2)}
await xoa(m.p);await cho(m.p,15);r=await xem(m.p);ok('Xong chặng: chỉ nút Chặng tiếp, có lời',r.id==='mOk'&&r.noi[0]==='bam-nut',r);if(SHOT)await m.p.screenshot({path:SHOT+'/xong-chang.png'});await m.c.close();
// 6. Công tắc
m=await may({shushi_fgs:0});await bai(m.p,abc,0);await cho(m.p,40);r=await xem(m.p);ok('Tắt lời nhắc: vẫn có tay chỉ, không có tiếng',r.on&&!r.noi.length,r);await m.c.close();
m=await may({shushi_fg:0});await bai(m.p,abc,0);await cho(m.p,40);r=await xem(m.p);ok('Tắt tay chỉ: tắt cả lời',!r.on&&!r.noi.length,r);await m.c.close();
m=await may({},1366,768);await bai(m.p,toan,2);await cho(m.p,20);await saiHet(m.p);await cho(m.p,30);r=await xem(m.p);ok('Máy tính: chỉ đúng nút Câu tiếp',r.id==='qNext',r);if(SHOT)await m.p.screenshot({path:SHOT+'/may-tinh.png'});
r=await m.p.evaluate(async()=>{const j=await(await fetch('audio/vi/index.json')).json(),k=t=>t.trim().replace(/[.!?]+$/,'').toLowerCase();const L=[];for(const t of Object.values(__cb.FGS)){const f=j[k(t)];if(!f||!(await fetch('audio/vi/'+f)).ok)L.push(t)}return L});ok('Mọi câu nhắc có file ghi âm',!r.length,r);await m.c.close();
ok('Không lỗi trang',!errs.length,errs);console.log(`${n-fail}/${n} đạt`);await b.close();srv.close();process.exit(fail?1:0)})();
