// Kiểm thử đồng bộ v4: 2–3 máy giả lập + máy chủ giả lập chạy đúng mã gs-v4.js (và gs-v3.js để thử tương thích).
// Chạy: node tests/v2/cong-cu/sync-v4.js <thư mục repo>
const http=require('http'),fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const pw=require(fs.existsSync('/opt/node-tools/node_modules/playwright')?'/opt/node-tools/node_modules/playwright':'playwright');
const ROOT=path.resolve(process.argv[2]||'.'),PORT=8957;
function may(file){const props=new Map(),cache=new Map();
 const ctx={PropertiesService:{getScriptProperties:()=>({getProperty:k=>props.has(k)?props.get(k):null,setProperty:(k,v)=>{if(String(v).length>9216)throw Error('9KB '+k);props.set(k,String(v))},deleteProperty:k=>props.delete(k)})},
  CacheService:{getScriptCache:()=>({get:k=>cache.has(k)?cache.get(k):null,put:(k,v)=>cache.set(k,v)})},LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock:()=>{}})},
  Utilities:{formatDate:d=>d.toISOString().slice(0,10).replace(/-/g,''),DigestAlgorithm:{SHA_256:1},computeDigest:(a,s)=>[...crypto.createHash('sha256').update(s).digest()],base64Encode:b=>Buffer.from(b.map(x=>x&255)).toString('base64')},
  ContentService:{createTextOutput:s=>({s,setMimeType(){return this}}),MimeType:{JSON:1}},JSON,Date,Math,String,Object,Array};
 vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),ctx);ctx.props=props;return ctx}
let S=may('gs-v4.js');const post=o=>JSON.parse(S.doPost({postData:{contents:JSON.stringify(o)}}).s);
async function gas(route){const r=route.request();let o;
 if(r.method()==='POST')o=S.doPost({postData:{contents:r.postData()||'{}'}});else{const u=new URL(r.url());o=S.doGet({parameter:Object.fromEntries(u.searchParams)})}
 return route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:o.s})}
const T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});fs.createReadStream(f).pipe(r)}).listen(PORT);
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),R=[],ok=(n,c,d)=>R.push((c?'ĐẠT       ':'KHÔNG ĐẠT ')+n+(d?' · '+d:''));
(async()=>{const exe=['/usr/bin/google-chrome','/usr/bin/chromium'].find(fs.existsSync);const b=await pw.chromium.launch(exe?{executablePath:exe}:{});const errs=[];
 const dev=async(init,arg)=>{const c=await b.newContext({serviceWorkers:'block'});await c.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());await c.route(/script\.google\.com/,gas);
  const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(`http://localhost:${PORT}/?test=1`);await p.evaluate(init,arg);await p.reload();await p.waitForFunction(()=>window.__cb&&__cb.ALL&&Object.keys(__cb.ALL()).length===3);return p};
 const sy=p=>p.evaluate(()=>__cb.sync(1)),ls=(p,k)=>p.evaluate(k=>localStorage.getItem(k),k),J=async(p,k)=>JSON.parse(await ls(p,k)||'null');
 const FAM='4815162342',now=Date.now(),pr=()=>JSON.parse(S.props.get('p'+FAM));
 const A=await dev(([F,n])=>{localStorage.setItem('shushi_fam',F);localStorage.setItem('shushi_en_v1',JSON.stringify({t1:[true,true],u1:[true]}));
   localStorage.setItem('shushi_mst',JSON.stringify({'t:cong-nho':{r:'111',t:n,b:3,d:n+4*864e5},'e:cat':{r:'10',t:n-5000}}))},[FAM,now]);
 await sy(A);
 const B=await dev(F=>{localStorage.setItem('shushi_fam',F);localStorage.setItem('shushi_en_v1',JSON.stringify({t9:[true]}))},FAM);await sy(B);await sy(A);
 const pa=await J(A,'shushi_en_v1');ok('TC-DB-02 Bài của A sang B và ngược lại',pa.t9&&pa.t9[0]&&(await J(B,'shushi_en_v1')).t1[1],JSON.stringify(pa));
 const mb=await J(B,'shushi_mst')||{};ok('TC-DB-03 / BL-S3 Mức thành thạo sang máy B (đủ hộp, ngày hẹn)',mb['t:cong-nho']&&mb['t:cong-nho'].b===3&&mb['t:cong-nho'].d===now+4*864e5&&mb['e:cat']&&mb['e:cat'].r==='10',JSON.stringify(mb));
 ok('TC-DB-03b Mục cũ không có hộp b/d vẫn giữ đúng hộp, hẹn',mb['e:cat']&&mb['e:cat'].b===0&&mb['e:cat'].d===now-5000,JSON.stringify(mb['e:cat']));
 const s1=JSON.stringify(pr())+[...S.props.keys()].filter(k=>k.startsWith('m')).map(k=>S.props.get(k).replace(/,\d{13}\]/g,']')).join('');
 await sy(A);await sy(A);await sy(A);const s2=JSON.stringify(pr())+[...S.props.keys()].filter(k=>k.startsWith('m')).map(k=>S.props.get(k).replace(/,\d{13}\]/g,']')).join('');
 ok('TC-DB-04 Gửi cùng dữ liệu 3 lần như 1 lần',s1.replace(/"t":\d+/g,'')===s2.replace(/"t":\d+/g,''));
 // mst cập nhật trên B thắng bản cũ trên A
 await B.evaluate(n=>{const M=JSON.parse(localStorage.getItem('shushi_mst'));M['t:cong-nho']={r:'1110',t:n+1000,b:0,d:n+1000};localStorage.setItem('shushi_mst',JSON.stringify(M))},now);await sy(B);await sy(A);
 ok('TC-DB-03c Lần làm mới hơn (máy B) thắng',(await J(A,'shushi_mst'))['t:cong-nho'].r==='1110');
 // huy hiệu dài
 await A.evaluate(n=>{const x=JSON.parse(localStorage.getItem('shushi_x')||'{}'),v={};for(let i=0;i<60;i++)v['t'+i+':'+i]=9;x.bd={v,t:n};localStorage.setItem('shushi_x',JSON.stringify(x))},now);await sy(A);await sy(B);
 const xb=await J(B,'shushi_x');ok('TC-DB-15 Huy hiệu > 300 ký tự sang máy B',xb&&xb.bd&&Object.keys(xb.bd.v).length===60,'độ dài '+JSON.stringify(xb&&xb.bd||{}).length);
 // xoá tiến độ trên A
 const rA=await A.evaluate(()=>__cb.rsDo());await sleep(300);await sy(A);
 ok('TC-DB-19 Xoá hết có khoá: thành công, thế hệ g tăng',rA===1&&pr().g===1&&Object.keys(pr().p).length===0,'g='+pr().g+' p='+JSON.stringify(pr().p));
 await sy(B);await sy(A);
 ok('TC-DB-05 / BL-S4 Máy B đồng bộ sau khi xoá: không hồi sinh',Object.keys(pr().p).every(k=>!pr().p[k])&&JSON.stringify(await J(A,'shushi_en_v1'))==='{}','máy chủ p='+JSON.stringify(pr().p)+' A='+await ls(A,'shushi_en_v1'));
 const snap=await J(B,'cb_snap');ok('TC-DB-06 Sao cũ của máy B được cất vào bản chụp cục bộ',snap&&snap.prog&&snap.prog.t1&&JSON.stringify(await J(B,'shushi_en_v1'))==='{}',await ls(B,'shushi_en_v1'));
 ok('TC-DB-03d Xoá tiến độ không xoá mức thành thạo',!!(await J(B,'shushi_mst'))['t:cong-nho']);
 // máy B làm tiếp sau khi xoá: sao mới lên máy chủ
 await B.evaluate(()=>{localStorage.setItem('shushi_en_v1',JSON.stringify({t2:[true]}))});await B.reload();await B.waitForFunction(()=>window.__cb&&__cb.ALL&&Object.keys(__cb.ALL()).length===3);await sy(B);
 ok('TC-DB-05b Học tiếp sau khi xoá: sao mới vẫn lên máy chủ',pr().p.t2===1,JSON.stringify(pr().p));
 // máy C không có khoá
 const C=await dev(F=>{localStorage.setItem('shushi_fam',F)},FAM);const rC=await C.evaluate(()=>__cb.rsDo());
 ok('TC-DB-18 Xoá hết không có khoá: máy chủ từ chối, máy C không xoá',rC===0&&pr().g===1&&pr().p.t2===1);
 // máy cũ (không gửi g) và g giả
 post({c:FAM,d:{p:{t1:3}}});ok('Tương thích: máy app cũ (không gửi g) không làm hồi sinh sao',!pr().p.t1,JSON.stringify(pr().p));
 post({c:FAM,g:99,d:{p:{t1:3}}});ok('TC-DB-28 Máy gửi g giả lớn hơn: bỏ qua',!pr().p.t1&&pr().g===1);
 post({c:FAM,d:{s:{t5:8}}});ok('Tương thích: máy app cũ vẫn gửi được điểm',pr().s.t5===8);
 // đổi khoá
 const ak=await ls(A,'cb_ak'),nak='ab'.repeat(16);ok('TC-DB-29 Đổi khoá quản trị: khoá cũ hết hiệu lực',post({c:FAM,op:'rotate',ak,nak}).ok&&!post({c:FAM,op:'reset',ak}).ok&&post({c:FAM,op:'reset',ak:nak}).ok);
 // dung lượng mst lớn
 await A.evaluate(n=>{const M={};for(let i=0;i<600;i++)M['e:tu'+i]={r:'1101',t:n+i,b:2,d:n+2*864e5};localStorage.setItem('shushi_mst',JSON.stringify(M))},now+5000);
 for(let i=0;i<3;i++)await sy(A);const mk=[...S.props.keys()].filter(k=>k.startsWith('m'+FAM));
 ok('TC-DB-22 Mức thành thạo 600 mục: mỗi phần ≤ 9KB, gửi theo lô',mk.every(k=>S.props.get(k).length<=8500)&&mk.reduce((n,k)=>n+Object.keys(JSON.parse(S.props.get(k))).length,0)>=600,mk.map(k=>S.props.get(k).length).join(','));
 // app mới gặp máy chủ cũ v3
 S=may('gs-v3.js');const D=await dev(F=>{localStorage.setItem('shushi_fam',F);localStorage.setItem('shushi_en_v1',JSON.stringify({t3:[true]}))},'1234567890');await sy(D);
 const E=await dev(F=>{localStorage.setItem('shushi_fam',F)},'1234567890');await sy(E);
 ok('Tương thích: app mới + máy chủ cũ (v3) vẫn đồng bộ sao như trước',(await J(E,'shushi_en_v1')).t3);
 const rD=await D.evaluate(()=>__cb.rsDo());ok('Tương thích: máy chủ cũ, nút Xoá vẫn xoá trên máy này và báo rõ',rD===2&&(await ls(D,'shushi_en_v1'))==='{}',await D.evaluate(()=>(document.querySelector('#rsq')||{}).textContent||'(chưa mở Góc bố mẹ)'));
 ok('Không có lỗi JavaScript',!errs.length,errs.slice(0,3).join(' | '));
 console.log(R.join('\n'));await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
