// Tạo mẩu ghi âm đọc đề và lời giải Toán (audio/vi/m/*.mp3 + audio/vi/manh.json) cho máy không có giọng Việt.
// Chạy lại khi thêm dạng bài hoặc sửa câu lời giải: node tests/build-manh-vi.js [--dem]   (--dem: chỉ đếm mẩu còn thiếu, không tải)
// Mở app trên localhost, sinh thử mọi dạng Toán, tách lời giải thành số và cụm từ, chỉ tải cụm chưa có. Cần ffmpeg, playwright, mạng tới translate.googleapis.com.
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),cr=require('crypto'),{execFileSync}=require('child_process');
let pw;try{pw=require('playwright')}catch(e){try{pw=require('/opt/node-tools/node_modules/playwright')}catch(z){pw=require('/opt/node22/lib/node_modules/playwright')}}
const ROOT=path.join(__dirname,'..'),OUT=path.join(ROOT,'audio/vi/m'),IDX=path.join(ROOT,'audio/vi/manh.json'),T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});if(p==='/index.html')return r.end(fs.readFileSync(f,'utf8').replace(',G,solve,',',G,solve,errWhy,viTu,sayM,lsteps,remark,'));fs.createReadStream(f).pipe(r)}).listen(0);
const CAU=require('./cau-doc-toan.js'),NAMES='lan|minh|hoa|nam|mai|an|bình|hà|việt'.split('|'),CUM=['quả táo','viên bi','bông hoa','cái kẹo','quyển vở','quả cam','thứ hai','thứ ba','thứ tư','thứ năm','thứ sáu','thứ bảy','chủ nhật'];
(async()=>{const b=await pw.chromium.launch({executablePath:fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined}),p=await b.newPage();await p.route(/fonts\.|script\.google/,r=>r.abort());
 await p.goto(`http://localhost:${srv.address().port}/?test=1`);await p.waitForFunction(()=>window.__cb&&__cb.viTu&&__cb.ALL&&__cb.ALL().toan);
 const de=CAU.coDinh().concat(await p.evaluate(CAU.deTrongTrang,400));
 const {W,HOA}=await p.evaluate(de=>{const S=new Set(de),lay=t=>{if(t)S.add(String(t))};
  for(const g in __cb.G)for(let i=0;i<400;i++){try{const q=__cb.G[g]();q.g=g;const s=__cb.solve(q);lay(s.hint);s.sol.forEach(lay);lay(q.ans);(q.opts||[]).forEach(o=>{lay(o);if(i<60){const e=__cb.errWhy(q,String(o));if(e)lay(e.t)}});if(i<60&&/^\d+$/.test(q.ans))[1,-1,10,-10].forEach(d=>{const e=__cb.errWhy(q,String(+q.ans+d));if(e)lay(e.t)})}catch(e){}}
  /* lời nhận xét cuối bài và lời app có số thay đổi */
  for(let c=0;c<=10;c++)lay(__cb.remark(c,10,[]));[['25 + 37 = ?','62','52'],['25 + 34 = ?','59','69'],['25 + 14 = ?','39','11'],['52 - 17 = ?','35','45'],['5 × 3 = ?','15','8'],['5 × 3 = ?','15','10'],['34 + 5 = ?','39','38'],['⬜ + 7 = 12','5','19'],['Viết phép tính','5 × 3 = 15','5 + 3 = 8'],['Viết phép tính','5 × 3 = 15','5 × 3 = 12'],['Viết phép tính','5 × 3 = 15','3 × 5 = 15'],['Viết phép tính','5 × 3 = 15','5 × 4 = 20'],['Xếp','1 < 2 < 3','3 < 2 < 1']].forEach(([q,ans,got])=>{const x={q:{q,ans},got,ok:false};lay(__cb.remark(3,6,[x]));lay(__cb.remark(3,6,[x,x]))});
  ['Câu này con chọn','Con được 8 điểm','Con được 7,5 điểm','Cần đúng 4 câu để nhận ngôi sao','Đúng rồi. Đáp án là 14 quả cam','Con đã biết 5 bài rồi','Con chọn 25, chưa đúng','Giỏi lắm','Cú Bông gợi ý nhé'].forEach(lay);
  const A=[...S];return{W:A.map(t=>__cb.viTu(t)),HOA:[...new Set(A.join(' ').match(/(?<![\p{L}])[A-Z]{1,5}(?![\p{L}])/gu)||[])]}},de);
 await b.close();srv.close();
 const M=fs.existsSync(IDX)?JSON.parse(fs.readFileSync(IDX,'utf8')):{},can=new Set();for(let i=0;i<=100;i++)can.add(String(i));for(let i=200;i<=1000;i+=100)can.add(String(i));can.add('linh');
 const SO='một|hai|ba|bốn|năm|sáu|bảy|tám|chín',LE=new RegExp('^('+SO+'|linh|mươi|mười|mốt|lăm)$');
 const tach=s=>{if(!s.length)return;if(s.length>2&&s[1]==='trăm'&&s.slice(2).every(x=>LE.test(x))){can.add(s.slice(0,2).join(' '));can.add(s.slice(2).join(' '));return}const t=s.findIndex((x,i)=>i&&x==='trăm'&&LE.test(s[i-1]));/* số viết bằng chữ nằm giữa câu: tách riêng để không phải ghi từng số */if(t>0){let j=t+1;while(j<s.length&&LE.test(s[j]))j++;if(t>1||j<s.length){tach(s.slice(0,t-1));tach(s.slice(t-1,j));tach(s.slice(j));return}}s.forEach(x=>can.add(x));/* từng từ lẻ: câu ghép kiểu mới vẫn đọc được */for(const c of CUM){const w=c.split(' ');for(let i=0;i+w.length<=s.length;i++)if(w.every((x,j)=>s[i+j]===x)){can.add(c);tach(s.slice(0,i));tach(s.slice(i+w.length));return}}can.add(s.join(' '))};
 W.forEach(w=>{let s=[];const het=()=>{for(let i=0;i<s.length;i+=14)tach(s.slice(i,i+14));s=[]};w.forEach((x,i)=>{if(!x)return het();if(/^\d+$/.test(x)||NAMES.includes(x)&&!/^(bông|cánh|ngày|sáng|bình|việt)$/.test(w[i-1]||'')){het();can.add(x)}else s.push(x)});het()});
 const thieu=[...can].filter(k=>!M[k]);console.log(`Cần ${can.size} mẩu, còn thiếu ${thieu.length}, ${thieu.join('').length} ký tự`);
 if(process.argv.includes('--dem')){if(process.argv.includes('-v'))console.log(thieu.join('\n'));return}
 fs.mkdirSync(OUT,{recursive:true});const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'manh-')),hoa=new Set(HOA.map(x=>x.toLowerCase()).filter(x=>!NAMES.includes(x)));let loi=0,n=0;
 const mot=async k=>{const f=cr.createHash('md5').update(k).digest('hex').slice(0,10)+'.mp3',doc=k.split(' ').map(w=>hoa.has(w)?w.toUpperCase().split('').join(' '):w).join(' ');
  for(let l=0;l<4;l++){try{const raw=path.join(tmp,f);execFileSync('curl',['-sf','-m','20','-o',raw,'https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=vi&q='+encodeURIComponent(doc)]);
   execFileSync('ffmpeg',['-nostdin','-loglevel','error','-y','-i',raw,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5','-ar','24000','-ac','1','-b:a','32k',path.join(OUT,f)]);
   if(fs.statSync(path.join(OUT,f)).size<500)throw 0;M[k]=f;return}catch(e){await new Promise(r=>setTimeout(r,1500*(l+1)))}}loi++;console.log('LỖI: '+k)};
 for(const k of thieu){await mot(k);if(++n%100===0){console.log(n);fs.writeFileSync(IDX,JSON.stringify(M))}}
 fs.writeFileSync(IDX,JSON.stringify(M));console.log(`Xong, lỗi ${loi}`)})();
