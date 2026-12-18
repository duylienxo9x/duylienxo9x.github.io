const http=require('http'),fs=require('fs'),path=require('path');const pw=require(require('fs').existsSync('/opt/node-tools/node_modules/playwright')?'/opt/node-tools/node_modules/playwright':'playwright');
const ROOT=process.argv[2],PORT=8957;
const T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript','.png':'image/png','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});fs.createReadStream(f).pipe(r)}).listen(PORT);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const out={};
(async()=>{const exe=['/usr/bin/google-chrome','/usr/bin/chromium'].find(fs.existsSync);const b=await pw.chromium.launch(exe?{executablePath:exe}:{});
 const ctx=await b.newContext({serviceWorkers:'block'});await ctx.route(/fonts\.|script\.google/,r=>r.abort());const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto(`http://localhost:${PORT}/?test=1`);
 // E1 hạn mức + tính nguyên tử của setItem
 out.E1=await p.evaluate(()=>{localStorage.clear();const chunk='x'.repeat(1024*64);let n=0;try{for(;;){localStorage.setItem('fill'+n,chunk);n++}}catch(e){}let tail=0;try{for(;;){localStorage.setItem('t'+tail,'x'.repeat(1024));tail++}}catch(e){}
  let tot=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);tot+=k.length+localStorage.getItem(k).length}
  localStorage.setItem('a','nho');let threw=false;try{localStorage.removeItem('t0');localStorage.setItem('a','y'.repeat(200000))}catch(e){threw=e.name}
  const r={tongKyTu:tot,loi:threw,aSauLoi:localStorage.getItem('a')};localStorage.clear();return r});
 // E1b ký tự tiếng Việt có tính khác không
 out.E1b=await p.evaluate(()=>{const c='ữ'.repeat(1024*64);let n=0;try{for(;;){localStorage.setItem('v'+n,c);n++}}catch(e){}const r=n*1024*64;localStorage.clear();return {kyTuTiengVietToiDa:r}});
 // E2 tạo dữ liệu kiểu F1/F2, đo dung lượng từng khoá + dự báo khoá mới V2
 out.E2=await p.evaluate(()=>{const now=Date.now(),R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const gens=['cong-nho','tru-nho','dat-tinh-cong','loi-van-nhieu','bang-nhan-2','so-sanh','hon-kem','dong-ho','ngay-thang','kg-lit'];
  const mk=(n)=>[...Array(n)].map((_,i)=>({t:now-(n-i)*60000,u:'t'+R(1,36),k:'Luyện tập',g:gens[i%10],q:'Tổ Một gấp được 34 ngôi sao. Tổ Hai gấp được nhiều hơn Tổ Một 19 ngôi sao. Hỏi',a:String(R(10,99)),r:String(R(10,99)),ok:R(0,4)?1:0,h:0,ms:R(2000,30000),...(i%5?{}:{c:'27+54=81|1'})}));
  const sz=o=>JSON.stringify(o).length;const F={};
  F.alog1500=sz(mk(1500));F.log800=sz(mk(800));F.alog600=sz(mk(600));
  const mst={};for(let i=0;i<120;i++)mst[(i%3?'e:':'t:')+'k'+i]={r:'11011010',t:now,b:3,d:now+864e5};F.mst120=sz(mst);
  const prog={};for(let i=1;i<=95;i++)prog['x'+i]=[true,true,true,false,true];F.prog95=sz(prog);
  // dự báo V2
  const kn={};mk(1500).forEach(e=>{(kn[e.g]=kn[e.g]||[]).push([e.t,'ab12cd34',2,'chon',e.ok,e.h,1,4,0])});Object.keys(kn).forEach(k=>kn[k]=kn[k].slice(-60));F.cb_kn_max60=sz(kn);
  const pt={};for(let i=1;i<=95;i++)pt['x'+i]=[0,0,0,0,0];F.cb_pt=sz(pt);
  const tm={};for(let d=0;d<35;d++)tm['2026-12-'+String(d).padStart(2,'0')]={toan:1234,tv:567,en:890};F.cb_tm35=sz(tm);
  return F});
 // E3 bản 19e: shushi_x hỏng có bị ghi đè không
 await p.evaluate(()=>{localStorage.clear();localStorage.setItem('shushi_x','{"wk":{"v":{"w":17,"at":1');});
 await p.reload();await p.waitForFunction(()=>window.__cb&&__cb.ALL&&Object.keys(__cb.ALL()).length===3);
 await p.evaluate(()=>{__cb.tl=1;document.dispatchEvent(new Event('pointerdown'))});await sleep(20000);
 out.E3={shushi_x_sau:await p.evaluate(()=>localStorage.getItem('shushi_x')),ban_giu:await p.evaluate(()=>localStorage.getItem('cb_hong_shushi_x'))};
 // E4 bản 19e: bộ nhớ đầy → ghi có bị nuốt im lặng không
 await p.evaluate(()=>{localStorage.removeItem('shushi_x');const c='x'.repeat(65536);let n=0;try{for(;;){localStorage.setItem('fill'+n,c);n++}}catch(e){}try{for(let t=0;;t++)localStorage.setItem('t'+t,'x'.repeat(64))}catch(e){}});
 const e0=errs.length;await p.evaluate(()=>{__cb.tl=1;document.dispatchEvent(new Event('pointerdown'))});await sleep(20000);
 out.E4={shushi_x_ghiDuoc:await p.evaluate(()=>localStorage.getItem('shushi_x')),loiHienRa:errs.slice(e0)};
 out.loiJS=errs.slice(0,e0);console.log(JSON.stringify(out,null,1));await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
