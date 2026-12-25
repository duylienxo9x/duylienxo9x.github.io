// Nháp trống trong đề Toán riêng và lời đọc thành phép tính (23e).
// Chạy: node tests/v2/cong-cu/nhap-trong.js [thư mục lưu ảnh]
const http=require('http'),fs=require('fs'),path=require('path');
let pw;try{pw=require('playwright')}catch(e){try{pw=require('/opt/node-tools/node_modules/playwright')}catch(z){pw=require('/opt/node22/lib/node_modules/playwright')}}
const ROOT=path.join(__dirname,'../../..'),SHOT=process.argv[2],T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript','.mp3':'audio/mpeg'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});if(p==='/index.html')return r.end(fs.readFileSync(f,'utf8').replace(',G,solve,',',G,solve,scratch,raPhepTinh,esAll,esCard,wk:()=>wkNow(),lam:(id,qs)=>{localStorage.removeItem("cb_do");cur=Object.values(ALL).flat().find(u=>u.id===id);sub=subOf(cur);DATA=ALL[sub];show("playView");cur=Object.assign({},cur,{questions:qs,psg:null,timeLimit:0});cquiz(0)},'));fs.createReadStream(f).pipe(r)}).listen(0);
let n=0,fail=0;const errs=[],ok=(t,c,x)=>{n++;if(!c)fail++;console.log((c?'Đạt ':'KHÔNG ĐẠT ')+t+(c?'':' '+JSON.stringify(x)))};
const DE='Lan có 44 quyển truyện. Mai có ít hơn Lan là 14 quyển truyện. Hỏi Mai có bao nhiêu quyển truyện?';
const CAU=[{q:DE,type:'essay',sampleAnswer:'44 - 14 = 30',points:2},{q:'20 + 5 = ?',type:'choice',opts:['25','15'],ans:'25'},{q:'Số liền sau của 9?',type:'short_answer',ans:'10'}];
(async()=>{const b=await pw.chromium.launch({executablePath:fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined});
for(const [may,w,h] of [['may-tinh',1200,930],['dien-thoai',390,844]]){const c=await b.newContext({serviceWorkers:'block',viewport:{width:w,height:h}});await c.route(/fonts\.|script\.google/,r=>r.abort());const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.SpeechRecognition=window.webkitSpeechRecognition=function(){window.SR=this;this.start=()=>this.onstart&&this.onstart();this.stop=()=>this.onend()}});
 await p.goto(`http://localhost:${srv.address().port}/?test=1`);await p.waitForFunction(()=>window.__cb&&(__cb.ALL().toan||[]).some(u=>u.id==='tx01')&&(__cb.ALL().tv||[]).length);
 const lam=(id,q)=>p.evaluate(([id,q])=>__cb.lam(id,q),[id,q]),bam=async s=>{for(const x of s)await p.click('#scrBox '+x)},k=d=>`[data-k="${d}"]`;
 await lam('tx01',CAU);await p.click('#scrBtn');
 let r=await p.evaluate(()=>({o:[...document.querySelectorAll('#scrBox .col span')].map(x=>x.textContent).join(''),ve:!!document.querySelector('#scrBox [data-t=d]'),dau:document.querySelectorAll('#scrBox [data-dau]').length,goi:!!document.querySelector('#hintBtn'),wk:__cb.wk()}));
 ok(may+': nháp mở trống, không có gợi ý',r.o===''&&!r.ve&&!r.goi&&r.dau===(r.wk>=19?4:2),r);
 await bam([k(4),k(4),'[data-dau="-"]',k(1),k(4),'[data-bang]',k(0),k(3)]);
 r=await p.evaluate(()=>[...document.querySelectorAll('#scrBox .col .crow')].map(x=>x.textContent));ok(may+': con tự điền 44 − 14 = 30',r.join('|')==='|44|−14|30',r);
 if(SHOT)await p.screenshot({path:`${SHOT}/${may}.png`,fullPage:true});
 r=await p.evaluate(()=>[...document.querySelectorAll('#scrBox button')].map(x=>[x.textContent,x.getBoundingClientRect().height,x.dataset.cy]).filter(x=>x[1]<48&&x[2]==null));ok(may+': nút đủ lớn',!r.length,r);
 await bam(['#themP',k(3)]);await p.click('#scrX');await p.click('#scrBtn');r=await p.evaluate(()=>document.querySelector('#scrBox .stp').textContent);ok(may+': đóng mở lại vẫn còn, có phép 2',r==='Phép 1: 44 − 14Phép 2: 3',r);
 await p.click('[data-tl=noi]');await p.click('#essayMic');r=await p.evaluate(()=>{const R=t=>{const x=[{transcript:t}];x.isFinal=true;SR.onresult({results:[x]})};R('Số quyển truyện của Mai là. 44 Trừ 14 bằng.');return document.querySelector('#essayAnswer').value});ok(may+': đọc ra phép tính',r==='Số quyển truyện của Mai là: 44 - 14 =',r);
 await p.click('#submitEssay');r=await p.evaluate(()=>{const e=__cb.esAll().slice(-1)[0],d=document.createElement('div');d.innerHTML=__cb.esCard();return{np:e.np,the:[...d.querySelectorAll('.col.mini')].map(x=>x.textContent)}});ok(may+': bố mẹ thấy nháp khi chấm',r.np==='44,14|-|30|__;3,_||_|__'&&r.the[0]==='44−1430'&&r.the[1]==='3',r);
 for(const t of ['choice','short_answer']){await lam('tx01',CAU.filter(x=>x.type===t));await p.click('#scrBtn');r=await p.evaluate(()=>[!!document.querySelector('#scrBox [data-t=d]'),!!document.querySelector('#scrBox [data-dau]')]);ok(may+': câu '+t+' có nháp trống và vẽ tay',r[0]&&r[1],r);await p.click('#scrBox [data-t=d]')}
 const v=await p.evaluate(()=>__cb.ALL().tv.find(u=>u.kind==='cquiz')?.id);if(v){await lam(v,[CAU[0]]);r=await p.evaluate(()=>!!document.querySelector('#scrBtn'));ok(may+': đề Tiếng Việt không có nháp',!r,r)}
 if(may==='may-tinh'){r=await p.evaluate(L=>L.map(([a,b])=>[a,b,__cb.raPhepTinh(a)]).filter(x=>x[1]!==x[2]),[['bốn mươi bốn trừ mười bốn bằng ba mươi','44 - 14 = 30'],['44 trừ đi 14 bằng 30 quyển truyện','44 - 14 = 30 quyển truyện'],['ba mươi lăm cộng với hai mươi mốt bằng','35 + 21 ='],['5 nhân 2 bằng 10','5 × 2 = 10'],['mười chia cho hai bằng năm','10 : 2 = 5'],['một trăm linh năm cộng 20','105 + 20'],['9 cộng 9 cộng 9 bằng 27.','9 + 9 + 9 = 27.'],['44 - 14 = 30','44 - 14 = 30'],['44 - 14 = ba mươi','44 - 14 = 30'],['ba mốt trừ một','31 - 1'],
  ['Mai có số quyển truyện bằng Lan.','Mai có số quyển truyện bằng Lan.'],['từ 3-4 quyển','từ 3-4 quyển'],['Nhân có hai quyển, Chia cho Lan 3 quyển','Nhân có hai quyển, Chia cho Lan 3 quyển'],['Năm nay Lan là học sinh lớp Hai','Năm nay Lan là học sinh lớp Hai'],['Đáp số: 30 quyển truyện','Đáp số: 30 quyển truyện']]);ok('Các cách đọc phép tính',!r.length,r)}
 await c.close()}
ok('Không có lỗi trang',!errs.length,errs);await b.close();srv.close();console.log(`${n-fail}/${n} đạt`);process.exit(fail?1:0)})();
