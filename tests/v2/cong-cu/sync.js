const http=require('http'),fs=require('fs'),path=require('path'),vm=require('vm');const pw=require(require('fs').existsSync('/opt/node-tools/node_modules/playwright')?'/opt/node-tools/node_modules/playwright':'playwright');
const ROOT=process.argv[2],PORT=8956;
// ---- giả lập Apps Script v3 bằng chính mã Code-v3.gs ----
const props=new Map(),cache=new Map();
const ctx={PropertiesService:{getScriptProperties:()=>({getProperty:k=>props.has(k)?props.get(k):null,setProperty:(k,v)=>{if(String(v).length>9216)throw Error('9KB');props.set(k,String(v))},deleteProperty:k=>props.delete(k)})},
 CacheService:{getScriptCache:()=>({get:k=>cache.has(k)?cache.get(k):null,put:(k,v)=>cache.set(k,v)})},LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock:()=>{}})},
 Utilities:{formatDate:(d)=>d.toISOString().slice(0,10).replace(/-/g,'')},ContentService:{createTextOutput:s=>({s,setMimeType(){return this}}),MimeType:{JSON:1}},JSON,Date,Math,String,Object,Array};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'gs-v3.js'),'utf8'),ctx);
let OFF=false;const calls=[];
async function gas(route){const r=route.request();if(OFF)return route.abort();let o;
 if(r.method()==='POST'){o=ctx.doPost({postData:{contents:r.postData()||'{}'}});calls.push('POST')}else{const u=new URL(r.url());o=ctx.doGet({parameter:Object.fromEntries(u.searchParams)});calls.push('GET')}
 return route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:o.s})}
const T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript','.png':'image/png','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});fs.createReadStream(f).pipe(r)}).listen(PORT);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R=[];const ok=(n,c,d)=>{R.push((c?'ĐẠT ':'KHÔNG ĐẠT ')+n+(d?' · '+d:''));};
(async()=>{const exe=['/usr/bin/google-chrome','/usr/bin/chromium'].find(fs.existsSync);const b=await pw.chromium.launch(exe?{executablePath:exe}:{});
 const dev=async(init,arg)=>{const c=await b.newContext({serviceWorkers:'block'});await c.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());await c.route(/script\.google\.com/,gas);
  const p=await c.newPage();await p.goto(`http://localhost:${PORT}/?test=1`);await p.evaluate(init,arg);await p.reload();await p.waitForFunction(()=>window.__cb&&__cb.ALL&&Object.keys(__cb.ALL()).length===3);return p};
 const vis=p=>p.evaluate(()=>{document.dispatchEvent(new Event('visibilitychange'))});
 const ls=(p,k)=>p.evaluate(k=>localStorage.getItem(k),k);
 const FAM='4815162342',now=Date.now();
 const A=await dev(([F,n])=>{localStorage.setItem('shushi_fam',F);localStorage.setItem('shushi_en_v1',JSON.stringify({t1:[true,true],u1:[true]}));
   localStorage.setItem('shushi_mst',JSON.stringify({'t:cong-nho':{r:'111',t:n,b:3,d:n+4*864e5}}));
   const L=[{t:n-60000,u:'t1',k:'Luyện tập',g:'so-sanh',q:'15 ⬜ 15',a:'=',r:'=',ok:1,h:0,ms:3000}];localStorage.setItem('shushi_log',JSON.stringify(L));localStorage.setItem('shushi_alog',JSON.stringify(L))},[FAM,now]);
 await vis(A);await sleep(2500);
 ok('S1 Máy A gửi tiến độ lên máy chủ',!!props.get('p'+FAM),'máy chủ có '+(props.get('p'+FAM)||'').slice(0,60));
 ok('S1b Hàng đợi câu trả lời của A được xoá sau khi gửi',JSON.parse(await ls(A,'shushi_log')||'[]').length===0);
 const B=await dev(F=>{localStorage.setItem('shushi_fam',F)},FAM);await vis(B);await sleep(2500);
 const pb=JSON.parse(await ls(B,'shushi_en_v1')||'{}');ok('S2 Máy B nhận sao từ A',pb.t1&&pb.t1[0]&&pb.t1[1]&&pb.u1&&pb.u1[0],JSON.stringify(pb));
 ok('S3 Máy B nhận mức thành thạo/lịch ôn từ A',!!await ls(B,'shushi_mst')&&(await ls(B,'shushi_mst')).includes('cong-nho'),'shushi_mst trên B = '+await ls(B,'shushi_mst'));
 // xoá tiến độ trên A (giống nút Xoá tiến độ: prog={} rồi save)
 await A.evaluate(()=>localStorage.setItem('shushi_en_v1','{}'));await A.reload();await A.waitForFunction(()=>window.__cb&&__cb.ALL&&Object.keys(__cb.ALL()).length===3);await vis(A);await sleep(2500);
 ok('S4 Xoá tiến độ có giữ được khi đã có mã gia đình',(await ls(A,'shushi_en_v1'))==='{}','sau đồng bộ A có lại: '+await ls(A,'shushi_en_v1'));
 // mất mạng khi đang học
 OFF=true;await A.evaluate(n=>{const L=JSON.parse(localStorage.getItem('shushi_log')||'[]');L.push({t:n,u:'t2',k:'Thử thách',g:'hon-kem',q:'83 nhiều hơn 54 bao nhiêu?',a:'29',r:'29',ok:1,h:0,ms:5000});localStorage.setItem('shushi_log',JSON.stringify(L))},now);
 await vis(A);await sleep(2000);ok('S5 Mất mạng: câu trả lời vẫn nằm trong hàng đợi',JSON.parse(await ls(A,'shushi_log')).length===1);
 OFF=false;await vis(A);await sleep(2500);const logs=[...props.keys()].filter(k=>k.startsWith('l'+FAM)).map(k=>props.get(k)).join('');
 ok('S6 Có mạng lại: câu trả lời lên máy chủ, hàng đợi trống',logs.includes('83 nhiều hơn')&&JSON.parse(await ls(A,'shushi_log')).length===0);
 // cài đặt chung: máy chạy giờ sai (nhanh 1 ngày) ghi đè
 await B.evaluate(n=>{const x=JSON.parse(localStorage.getItem('shushi_x')||'{}');x.tl={v:{r:30,l:45},t:n+864e5};localStorage.setItem('shushi_x',JSON.stringify(x))},now);await vis(B);await sleep(2000);
 await A.evaluate(n=>{const x=JSON.parse(localStorage.getItem('shushi_x')||'{}');x.tl={v:{r:20,l:30},t:n};localStorage.setItem('shushi_x',JSON.stringify(x))},now);await vis(A);await sleep(2000);
 const sx=JSON.parse(props.get('p'+FAM)).x;ok('S7 Cài đặt mới nhất (máy A, giờ đúng) thắng máy giờ sai',sx.tl&&sx.tl.v.l===30,'máy chủ giữ tl = '+JSON.stringify(sx.tl&&sx.tl.v)+' (máy B nhanh 1 ngày gửi, nhưng máy chủ chặn t > now+60s?)');
 // mã 6 số và mã sai
 const g=ctx.doGet({parameter:{c:'123'}});ok('S8 Máy chủ từ chối mã không đủ 6/10 số',JSON.parse(g.s).ok===false);
 const g2=JSON.parse(ctx.doGet({parameter:{c:FAM,since:'0'}}).s);ok('S9 Ai có mã đều đọc được nhật ký câu trả lời (không cần gì khác)',Array.isArray(g2.log)&&g2.log.length>0,g2.log.length+' câu đọc được chỉ bằng mã');
 console.log(R.join('\n'));console.log('calls',calls.length);await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
