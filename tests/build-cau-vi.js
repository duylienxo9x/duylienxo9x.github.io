// Ghi âm sẵn CẢ CÂU tiếng Việt của Tiếng Việt, Tiếng Anh, bài học Toán và lời app (audio/vi/c/*.mp3 + audio/vi/index.json) cho máy không có giọng Việt.
// Chạy lại khi thêm bài hoặc sửa câu: node tests/build-cau-vi.js [--dem] [-v]   (--dem: chỉ đếm câu còn thiếu, -v: in ra)
// Câu có số thay đổi (lời giải, nhận xét) không nằm ở đây mà ghép từ mẩu: tests/build-manh-vi.js. Cần ffmpeg, playwright, mạng tới translate.googleapis.com.
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),cr=require('crypto'),{promisify}=require('util'),run=promisify(require('child_process').execFile);
let pw;try{pw=require('playwright')}catch(e){try{pw=require('/opt/node-tools/node_modules/playwright')}catch(z){pw=require('/opt/node22/lib/node_modules/playwright')}}
const ROOT=path.join(__dirname,'..'),OUT=path.join(ROOT,'audio/vi/c'),IDX=path.join(ROOT,'audio/vi/index.json'),IEN=path.join(ROOT,'audio/en/index.json'),T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});if(p==='/index.html')return r.end(fs.readFileSync(f,'utf8').replace(',G,solve,',',G,solve,akey,viCau,viGhi,viManh,lsteps,TVC_N,TVC_W,TVC_Y,'));fs.createReadStream(f).pipe(r)}).listen(0);
/* từ tiếng Anh nằm trong câu tiếng Việt (chỉ xét câu của units.json): đọc bằng giọng Anh rồi nối vào câu */
const CUM=["Yes, she is","No, she isn't","What can you see","What's he doing","Here you are","Can you","Yes, I can","No, I can't","Is she","Doing a quiz","No, he isn't","Answering a question","riding a bike","Yes, I do","No, I don't","Is the blanket","Yes, it is","No, it isn't","He","She"];
(async()=>{const b=await pw.chromium.launch({executablePath:fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined}),p=await b.newPage();await p.route(/fonts\.|script\.google/,r=>r.abort());
 await p.goto(`http://localhost:${srv.address().port}/?test=1`);await p.waitForFunction(()=>window.__cb&&__cb.viGhi&&__cb.ALL&&__cb.ALL().toan&&(__cb.ALL().en||[]).length&&(__cb.ALL().tv||[]).length);await p.waitForTimeout(800);
 const ds=await p.evaluate(()=>{const A=__cb.ALL(),R=new Map(),them=(t,anh)=>{if(!t||__cb.viGhi(t))return;
   __cb.viCau(String(t)).forEach(c=>{if(__cb.viGhi(c))return;/* câu Toán ghép được từ mẩu thì thôi */if(anh==='toan'&&__cb.viManh(c))return;if(!R.has(__cb.akey(c)))R.set(__cb.akey(c),{t:c.replace(/[.!]+$/,''),anh:anh==='anh'})})},
   dung=(a,why,k)=>{them('Đáp án đúng là');them(a,k);them(why,k)};
  for(const u of A.en){(u.words||[]).concat(u.extra||[]).forEach(w=>them(w.vi,'anh'));(u.qa||[]).forEach(q=>them(q.h1,'anh'));(u.stories||[]).forEach(t=>t.qs.forEach(q=>dung(q.a,q.why,'anh')));
   if(u.from)A.en.filter(x=>u.from.includes(x.id)).flatMap(x=>x.words||[]).forEach(w=>them('Từ đúng là '+w.en+', nghĩa là '+w.vi+'.','anh'));
   (u.questions||[]).forEach(q=>{if((q.lang||'vi')==='vi')them(q.say||q.q.replace(/_+/g,' chỗ trống '),'anh');if(!q.type)dung(q.after||q.ans,q.why,'anh');else them(q.why,'anh')})}
  {const S=new Set(Object.values(__cb.HD).concat(Object.values(__cb.AV),Object.values(__cb.ASK).flat().map(q=>q.v).filter(Boolean)));S.forEach(t=>them(t))}
  for(const k in __cb.TVC_N){them('Từ nào chỉ '+__cb.TVC_N[k]+'?');dung(__cb.TVC_N[k],__cb.TVC_Y[k]);__cb.TVC_W[k].forEach(w=>{them('Từ “'+w+'” là từ chỉ gì?');dung(w)})}
  for(const u of A.tv){(u.words||[]).forEach(w=>{them(w.w);them(w.ex)});(u.gaps||[]).forEach(g=>them(g.w));(u.sentences||[]).forEach(s=>them(s.s));
   if(u.story){u.story.f.forEach(f=>them(f.s));them('Xếp tranh theo thứ tự để kể chuyện '+u.story.t)}
   if(u.tvc)u.tvc.qs.forEach(q=>{them(q.q.replace(/_+/g,' chỗ trống '));dung(q.a,q.why)});
   (u.lvls||[]).forEach(l=>{if(l.text)them((l.title?l.title+'. ':'')+l.text);(l.qs||[]).forEach(q=>{them(q.say||q.q.replace(/_+/g,' chỗ trống '));them(q.h1);dung(q.after||q.a,q.why)})});
   (u.questions||[]).forEach(q=>{them(q.say||q.q.replace(/_+/g,' chỗ trống '));if(q.type!=='essay')dung(q.after||q.ans,q.why)})}
  for(const u of A.toan)if(!u.questions){them(u.title,'toan');__cb.lsteps(u).forEach(x=>them(x.s,'toan'))}
  ['Câu này con chọn','Con chọn','Con muốn dừng bài đang làm à?','Tuyệt vời! Con học xong cả bài rồi!','Con đã dùng hết lượt gợi ý. Con tự suy nghĩ nhé.','Mình cùng chữa các câu sai nhé.','Con làm mỗi câu một lần. Làm xong hết, mình cùng xem lại nhé.','Con làm xong bài kiểm tra tháng rồi.','Con đã nộp bài. Bố mẹ sẽ chấm sau nhé.','Gần được rồi! Con vẫn giữ ngôi sao cũ. Làm lại để nhớ kỹ hơn nhé!','Mình làm lại nhé!','Cú Bông biết rồi. Mình cùng học từ đầu nhé!','Con làm thử vài câu để Cú Bông biết con đã giỏi phần nào nhé.','Chào bạn nhỏ! Mình cùng học nhé.','Cú Bông gợi ý nhé.','Chưa đúng rồi.','Mình cùng xem vì sao nhé.','Con làm đúng hết. Lần sau con giữ cẩn thận như vậy nhé.','Xem lại để lần sau không sai nữa nhé.','Con chữa kỹ các câu sai thì lần sau sẽ làm tốt hơn.','Không sao, mình chữa từng câu, hiểu chỗ sai là con đã tiến bộ rồi.'].forEach(t=>them(t));
  return[...R]});
 await b.close();srv.close();
 console.log(`Còn thiếu ${ds.length} câu, ${ds.reduce((a,x)=>a+x[1].t.length,0)} ký tự`);if(process.argv.includes('-v'))ds.forEach(x=>console.log((x[1].anh?'[anh] ':'')+x[1].t));if(process.argv.includes('--dem'))return;
 fs.mkdirSync(OUT,{recursive:true});const doc=f=>JSON.parse(fs.readFileSync(f,'utf8')),V=doc(IDX),E=doc(IEN),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'cau-'));let loi=0,n=0;
 const ANH=CUM.concat(JSON.parse(fs.readFileSync(path.join(ROOT,'units.json'),'utf8')).units.flatMap(u=>(u.words||[]).map(w=>w.en))).sort((x,y)=>y.length-x.length),RE=new RegExp("(?<![\\p{L}'])("+ANH.map(x=>x.replace(/[?.]/g,'\\$&')).join('|')+")(?![\\p{L}'])",'iu');
 const CAT='silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5';
 const tts=async(t,l,out)=>{const raw=out+'.raw';for(let k=0;;k++)try{await run('curl',['-sf','-m','20','-o',raw,'https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl='+l+'&q='+encodeURIComponent(t)]);if(fs.statSync(raw).size<800)throw 0;break}catch(e){if(k>4)throw Error('tts '+t);await new Promise(r=>setTimeout(r,2000*(k+1)))}
  await run('ffmpeg',['-nostdin','-loglevel','error','-y','-i',raw,'-af',CAT+',apad=pad_dur=0.06','-ar','24000','-ac','1',out])};
 /* chữ viết sang lời: phép tính, đơn vị, tên chữ ng/ngh/gh */
 const loi_=t=>t.replace(/[“”"✓]/g,'').replace(/\s*→\s*/g,', ').replace(/(\d)\s*[+]\s*(?=\d)/g,'$1 cộng ').replace(/(\d)\s*[−-]\s*(?=\d)/g,'$1 trừ ').replace(/(\d)\s*×\s*(?=\d)/g,'$1 nhân ').replace(/(\d)\s+:\s+(?=\d)/g,'$1 chia ').replace(/\s*=\s*/g,' bằng ').replace(/⬜/g,'ô trống').replace(/(?<![\p{L}])dm(?![\p{L}])/gu,'đề-xi-mét').replace(/(?<![\p{L}])cm(?![\p{L}])/gu,'xăng-ti-mét').replace(/(?<![\p{L}])km(?![\p{L}])/gu,'ki-lô-mét').replace(/(?<![\p{L}])kg(?![\p{L}])/gu,'ki-lô-gam').replace(/(?<![\p{L}])ngh(?![\p{L}])/gu,'ngờ kép').replace(/(?<![\p{L}])ng(?![\p{L}])/gu,'ngờ').replace(/(?<![\p{L}])gh(?![\p{L}])/gu,'gờ kép');
 const mot=async([k,{t,anh}])=>{const id=cr.createHash('md5').update(k).digest('hex').slice(0,10),W=path.join(tmp,id);
  try{const P=anh?t.split(RE).filter(x=>/[\p{L}\d]/u.test(x)):[t],F=[],toanAnh=anh&&/^[\x20-\x7e]+$/.test(t)&&/^(he|she|i|it|is|there|can|no|yes|let|pass|what|they|the|this|you)(?=[ '])/i.test(t);
   if(toanAnh&&/ /.test(t)){/* câu tiếng Anh chưa có file: để ở audio/en */const f='g-'+id+'.mp3';await tts(t,'en',W+'.wav');await run('ffmpeg',['-nostdin','-loglevel','error','-y','-i',W+'.wav','-b:a','32k',path.join(ROOT,'audio/en',f)]);E[k]=f;return}
   for(let i=0;i<P.length;i++){const o=`${W}_${i}.wav`,en=RE.test(P[i])&&P[i].replace(RE,'').trim()==='',kk=P[i].toLowerCase().trim();
    if(en&&E[kk])await run('ffmpeg',['-nostdin','-loglevel','error','-y','-i',path.join(ROOT,'audio/en',E[kk]),'-af',CAT+',apad=pad_dur=0.06','-ar','24000','-ac','1',o]);else await tts(en?P[i].trim():loi_(P[i]).replace(/^[\s,.]+/,''),en?'en':'vi',o);F.push(o)}
   fs.writeFileSync(W+'.txt',F.map(f=>`file '${f}'\n`).join(''));const f=path.join(OUT,id+'.mp3');await run('ffmpeg',['-nostdin','-loglevel','error','-y','-f','concat','-safe','0','-i',W+'.txt','-ar','24000','-ac','1','-b:a','32k',f]);if(fs.statSync(f).size<500)throw Error('ngắn');V[k]='c/'+id+'.mp3'}catch(e){loi++;console.log('LỖI: '+t+' '+e.message.slice(0,120))}
  finally{fs.readdirSync(tmp).filter(f=>f.startsWith(id)).forEach(f=>fs.unlinkSync(path.join(tmp,f)))}};
 const ghi=()=>{fs.writeFileSync(IDX,JSON.stringify(V,null,/\n/.test(fs.readFileSync(IDX,'utf8').slice(0,300))?1:0));fs.writeFileSync(IEN,JSON.stringify(E,null,/\n/.test(fs.readFileSync(IEN,'utf8').slice(0,300))?1:0))};
 const Q=ds.slice();await Promise.all(Array.from({length:6},async()=>{while(Q.length){await mot(Q.shift());if(++n%200===0){console.log(n);ghi()}}}));ghi();console.log(`Xong ${n}, lỗi ${loi}`)})();
