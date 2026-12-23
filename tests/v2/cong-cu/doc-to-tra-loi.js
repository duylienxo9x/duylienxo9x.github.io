// Thử "Con đọc to" (ghi âm thật bằng micro giả của Chrome, IndexedDB thật) và "Cú Bông hỏi, con trả lời" (giả lời con nói).
// Chạy: node tests/v2/cong-cu/doc-to-tra-loi.js [thư mục lưu ảnh]
const http=require('http'),fs=require('fs'),path=require('path');
let pw;try{pw=require('playwright')}catch(e){try{pw=require('/opt/node-tools/node_modules/playwright')}catch(z){pw=require('/opt/node22/lib/node_modules/playwright')}}
const ROOT=path.join(__dirname,'../../..'),PORT=8987,SHOT=process.argv[2],T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(PORT);
let n=0,fail=0;const errs=[],ok=(t,c,x)=>{n++;if(!c)fail++;console.log((c?'Đạt ':'KHÔNG ĐẠT ')+t+(c?'':' '+JSON.stringify(x)))};
(async()=>{const exe=fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined;
const b=await pw.chromium.launch({executablePath:exe,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required']});
const may=async(ls={},micro=true,w=390,h=844)=>{const c=await b.newContext({serviceWorkers:'block',viewport:{width:w,height:h},timezoneId:'Asia/Ho_Chi_Minh',permissions:micro?['microphone']:[]});await c.route(/fonts\.|script\.google/,r=>r.abort());const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(([d,micro])=>{for(const k in d)if(!localStorage[k])localStorage[k]=JSON.stringify(d[k]);
  if(!micro)navigator.mediaDevices.getUserMedia=()=>Promise.reject(new DOMException('x','NotAllowedError'));
  /* loa giả cho file có sẵn (nhanh, ghi lại câu đã phát); bản ghi âm (blob:) phát thật */
  const That=window.Audio;window.NGHE=[];window.Audio=function(s){if(String(s||'').startsWith('blob:')){const a=new That(s);window.BAN=a;return a}
   return{src:s||'',paused:true,ended:false,pause(){this.paused=true;clearTimeout(this.t)},play(){this.paused=false;NGHE.push(this.src);this.t=setTimeout(()=>{this.paused=true;this.ended=true;this.onended&&this.onended()},60);return Promise.resolve()}}}},[ls,micro]);
 await p.goto(`http://localhost:${PORT}/?test=1`);await p.waitForFunction(()=>window.__cb&&__cb.ALL().tv&&__cb.ALL().tv.length&&__cb.ALL().en.length);await p.waitForTimeout(400);return p};
const shot=async(p,t)=>{if(SHOT){fs.mkdirSync(SHOT,{recursive:true});await p.waitForTimeout(150);await p.screenshot({path:path.join(SHOT,t+'.png')})}};
const ga=p=>p.evaluate(()=>{const g=__cb.ga();return{n:g.M.length,busy:!!g.busy,mic:g.mic,t:g.M.map(x=>x.t),ti:g.M.map(x=>x.ti),ms:g.M.map(x=>x.ms),w:g.M.map(x=>x.w)}});
const cs=p=>p.evaluate(()=>{const u=__cb.ALL().tv.find(x=>x.id==='v19');return 3+(u.story?1:0)});
const xong=p=>p.waitForFunction(()=>!__cb.ga().busy,null,{timeout:8000});

const doc=async()=>{/* ---------- Tiếng Việt ---------- */
 const p=await may(),i=await cs(p);await p.evaluate(i=>__cb.run('v19',i),i);await p.waitForSelector('#gaGo');await shot(p,'1-doc-to');
 await p.click('#gaGo');await p.waitForSelector('#gaX');await p.waitForTimeout(3600);let g=await ga(p);ok('đang ghi: micCur bật nên tay chỉ, lời nhắc im',g.mic&&g.busy,g);
 ok('thanh báo micro chạy',await p.evaluate(()=>parseInt(document.querySelector('#gaL').style.width)>0));await shot(p,'2-dang-ghi');
 await p.click('#gaX');await xong(p);g=await ga(p);ok('cất 1 bản, đúng tên bài, đúng độ dài',g.n===1&&g.ms[0]>3000&&g.ms[0]<8000&&g.w[0]>100&&!g.mic,g);await shot(p,'3-doc-xong');
 await p.click('#gaNg');await p.waitForFunction(()=>window.BAN&&BAN.currentTime>.2,null,{timeout:5000});ok('con nghe lại được (có tiếng chạy)',true);
 await p.click('#gaNg');await p.waitForTimeout(100);ok('bấm dừng thì dừng, nút về Nghe lại',await p.evaluate(()=>BAN.paused&&/Nghe lại/.test(document.querySelector('#gaNg').textContent)));
 const cu=g.t[0];await p.click('#gaGo');await p.waitForSelector('#gaX');await p.waitForTimeout(3300);await p.click('#gaX');await xong(p);g=await ga(p);ok('đọc lại: bản mới thay bản cũ',g.n===1&&g.t[0]!==cu,g);
 await p.click('#gaGo');await p.waitForSelector('#gaX');await p.waitForTimeout(500);await p.click('#gaX');await xong(p);g=await ga(p);ok('ghi dưới 3 giây: không cất, bản trước còn',g.n===1&&/Ngắn quá/.test(await p.textContent('#gaBox')),g);
 await p.click('#gaGo');await p.waitForSelector('#gaX');await p.waitForTimeout(3300);await p.click('#go');await p.waitForSelector('#stage .opt');await xong(p);g=await ga(p);ok('đang ghi mà bấm sang câu hỏi: vẫn cất, micro tắt',g.n===1&&!g.mic&&g.ms[0]>3000||g.n===2,g);const sl=g.n;
 await p.evaluate(i=>__cb.run('v19',i),i);await p.click('#gaGo');await p.evaluate(()=>__cb.home());await p.waitForTimeout(500);g=await ga(p);ok('rời màn khi micro chưa mở xong: không treo',!g.busy&&!g.mic&&g.n===sl,g);
 await p.reload();await p.waitForFunction(()=>window.__cb&&__cb.ALL().tv&&__cb.ALL().tv.length&&__cb.ga().M.length);ok('mở lại app vẫn còn bản ghi',(await ga(p)).n===sl);
 ok('không có gì về bản ghi trong localStorage (không vào đồng bộ, sao lưu)',await p.evaluate(()=>!JSON.stringify(localStorage).includes('Con đọc to')&&!Object.keys(localStorage).some(k=>/ghi_am/.test(k))));
 await p.evaluate(()=>__cb.parentSum());ok('Tổng quan báo có bản mới',/Con vừa đọc to/.test(await p.textContent('#modalBox')));await p.evaluate(()=>__cb.parentRev());await p.waitForSelector('#gaPm [data-ga]');await p.evaluate(()=>document.querySelector('#gaPm').scrollIntoView());await shot(p,'4-bo-me-nghe');
 await p.evaluate(()=>{window.BAN=null});await p.click('#gaPm [data-ga]');await p.waitForFunction(()=>window.BAN&&BAN.currentTime>.2,null,{timeout:5000});ok('bố mẹ nghe được, hết nhãn Mới',!(await p.$('#gaPm .gar:first-of-type .pvpill')));
 const dl=p.waitForEvent('download',{timeout:4000});await p.click('#gaPm [data-gt]');const d=await dl;ok('tải về được',/^con-doc-.*\.(webm|m4a|ogg)$/.test(d.suggestedFilename()),d.suggestedFilename());
 await p.click('#mOk');await p.waitForTimeout(100);ok('đóng Góc bố mẹ thì tắt tiếng',await p.evaluate(()=>BAN.paused));
 await p.evaluate(()=>__cb.parentRev());await p.click('#gaPm [data-gx]');ok('xoá phải bấm hai lần',(await ga(p)).n===sl);await p.click('#gaPm [data-gx]');await p.waitForFunction(k=>__cb.ga().M.length===k-1,sl);ok('xoá được',true);
 await p.context().close()};
const tuChoi=async()=>{const p=await may({},false),i=await cs(p);await p.evaluate(i=>__cb.run('v19',i),i);await p.click('#gaGo');await p.waitForFunction(()=>/Chưa mở được micro/.test(document.querySelector('#gaBox').textContent));ok('không cho micro: báo rõ, con vẫn làm tiếp được',!(await ga(p)).busy);await p.click('#go');ok('vào câu hỏi',!!(await p.waitForSelector('#stage .opt')));await p.context().close();
 const q=await may({shushi_role:'parent'});await q.evaluate(i=>{__cb.run('v19',i)},i);ok('máy bố mẹ không có nút ghi',!(await q.$('#gaGo')));await q.evaluate(()=>__cb.parentRev());ok('máy bố mẹ báo bản ghi nằm trên máy con',/chỉ nằm trên máy con/.test(await q.textContent('#modalBox')));await q.context().close()};

/* ---------- Tiếng Anh ---------- noi: danh sách lời con nói lần lượt; '' là im lặng */
const giaDict=(p,noi)=>p.evaluate(noi=>{let F=[],E=[];const L=noi.slice();window.LAN=0;__cb.amic=1;__cb.setDict({start(){LAN++;const t=L.length?L.shift():'';this.h=setTimeout(()=>{if(t)F.slice().forEach(f=>f({text:t}));E.slice().forEach(f=>f())},80);return Promise.resolve()},stop(){return Promise.resolve()},onFinal(f){F.push(f);return()=>{F=F.filter(x=>x!==f)}},onEnd(f){E.push(f);return()=>{E=E.filter(x=>x!==f)}}})},noi);
const mo=async(p,id)=>{await p.evaluate(id=>{__cb.open(id)},id);await p.click('#akGo')};
const anh=async()=>{const p=await may();
 const bad=await p.evaluate(()=>{const R=[];for(const [u,Q] of Object.entries(__cb.ASK)){if(!__cb.ALL().en.find(x=>x.id===u))R.push(u);Q.forEach(q=>{if(__cb.askHop(q,q.a)!=='a')R.push([u,q.a]);if(q.b&&__cb.askHop(q,q.b)!=='b')R.push([u,q.b]);if(__cb.askHop(q,'I like cats'))R.push([u,'nhận bừa',q.a]);if(!q.s&&!q.v)R.push([u,'thiếu câu hỏi'])})}return R});
 ok('mọi câu mẫu được nhận đúng, câu lạ không được nhận (16 Unit)',!bad.length,bad);
 const E=JSON.parse(fs.readFileSync(path.join(ROOT,'audio/en/index.json'))),V=JSON.parse(fs.readFileSync(path.join(ROOT,'audio/vi/index.json'))),k=t=>t.replace(/[.!?]+$/,'').toLowerCase();
 const cau=await p.evaluate(()=>({en:Object.values(__cb.ASK).flat().flatMap(q=>[q.s,q.a,q.b]).filter(Boolean),vi:Object.values(__cb.HD).concat(Object.values(__cb.ASK).flat().map(q=>q.v).filter(Boolean))}));
 const thieu=cau.en.filter(t=>!E[k(t)]||!fs.existsSync(path.join(ROOT,'audio/en',E[k(t)]))).concat(cau.vi.flatMap(t=>t.match(/[^.!?]+/g)).map(t=>t.trim()).filter(t=>!V[k(t)]||!fs.existsSync(path.join(ROOT,'audio/vi',V[k(t)]))));ok('mọi câu hỏi, câu mẫu, lời dẫn có tiếng ghi sẵn',!thieu.length,thieu);
 await giaDict(p,['yes she is','','no','he is','yes he is',"no she isn't"]);await mo(p,'u2');
 await p.waitForFunction(()=>/\(2\/3\)/.test(document.querySelector('#stage .ask').textContent),null,{timeout:9000});ok('trả lời đúng ý: khen rồi sang câu 2',true);
 await p.waitForFunction(()=>/💡/.test(document.querySelector('#akF').textContent),null,{timeout:9000});ok('chưa đúng ý lần 1: gợi ý mở đầu, hiện chữ câu hỏi, chưa lộ câu mẫu',await p.evaluate(()=>document.querySelector('#akQ').textContent==='Is he playing with a kitten?'&&!/he is/.test(document.querySelector('#akF').textContent)));
 await p.waitForFunction(()=>document.querySelector('#akF')&&document.querySelector('#akF').textContent==='Yes, he is.',null,{timeout:9000});await shot(p,'5-cau-mau');ok('lần 2 chưa đúng: có câu mẫu và nút Con nói rồi',await p.isVisible('#akK'));
 await p.waitForFunction(()=>/\(3\/3\)/.test(document.querySelector('#stage .ask').textContent),null,{timeout:9000});ok('nói theo câu mẫu thì qua',true);
 await p.waitForSelector('#modal:not(.hide)',{timeout:12000});ok('hết câu: báo xong, không thêm sao, không ghi đúng sai',await p.evaluate(()=>/trả lời giỏi lắm/.test(document.querySelector('#modalBox').textContent)&&!/u2/.test(localStorage.shushi_alog||'')&&!((JSON.parse(localStorage.shushi_progress||localStorage.shushi_prog||'{}')).u2)));
 await p.click('#mOk');
 await giaDict(p,["no I can't",'yes I can','yes']);await mo(p,'u8');await p.waitForFunction(()=>/No, I can't/.test((document.querySelector('#akF')||{}).textContent),null,{timeout:9000});ok('câu hỏi về ý riêng: trả lời No cũng đúng',await p.evaluate(()=>/Đúng ý rồi/.test(document.querySelector('#fb').textContent)));
 await p.evaluate(()=>{__cb.home()});await p.waitForTimeout(700);const l0=await p.evaluate(()=>LAN);await p.waitForTimeout(1500);ok('rời màn: micro không tự bật lại',l0===await p.evaluate(()=>LAN)&&!(await ga(p)).mic);
 await p.evaluate(()=>{__cb.setDict(null)});await mo(p,'u1');await p.waitForTimeout(800);await shot(p,'6-cau-hoi');await p.click('#akM');await p.click('#akK');await p.waitForFunction(()=>/\(2\/3\)/.test(document.querySelector('#stage .ask').textContent),null,{timeout:9000});ok('máy không nghe được giọng nói: con vẫn đi tiếp được',true);
 /* cuối chặng Nói câu nối sang phần hỏi đáp rồi mới nhận sao */
 await p.evaluate(()=>{__cb.home();__cb.run('u6',3)});for(let k=0;k<3;k++){await p.waitForSelector('#skip');await p.click('#skip');await p.evaluate(()=>{const W=__cb.q.order.split(' ');W.forEach(w=>[...document.querySelectorAll('#pool .tile')].find(t=>t.textContent===w).click())});await p.waitForTimeout(2300)}
 ok('chặng Nói câu: ghép xong thì sang Cú Bông hỏi, chưa phát sao',await p.evaluate(()=>/Cú Bông hỏi/.test(document.querySelector('#stage .ask').textContent)&&document.querySelector('#modal').classList.contains('hide')));
 for(let k=0;k<3;k++){await p.click('#akM');await p.click('#akK');await p.waitForTimeout(2300)}ok('trả lời hết thì nhận sao chặng Nói câu',await p.evaluate(()=>!document.querySelector('#modal').classList.contains('hide')&&/ngôi sao|sticker/.test(document.querySelector('#modalBox').textContent)));
 await p.context().close()};
await Promise.all([doc,tuChoi,anh].map(f=>f().catch(e=>ok(f.name,false,e.message.slice(0,400)))));
ok('không có lỗi JavaScript',!errs.length,errs);console.log(`${n-fail}/${n} đạt`);await b.close();srv.close();process.exit(fail?1:0)})();
