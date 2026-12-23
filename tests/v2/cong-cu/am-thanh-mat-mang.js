// Thử kho âm thanh trong sw.js: đã nghe một lần thì mất mạng, mạng chậm vẫn nghe; trang mở được khi mạng treo. Máy chủ thử trả từng đoạn (206) như GitHub Pages.
// Chạy: node tests/v2/cong-cu/am-thanh-mat-mang.js
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
let pw;try{pw=require('playwright')}catch(e){try{pw=require('/opt/node-tools/node_modules/playwright')}catch(z){pw=require('/opt/node22/lib/node_modules/playwright')}}
const ROOT=path.join(__dirname,'../../..'),PORT=8997,T={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript','.mp3':'audio/mpeg','.png':'image/png'};
let cham=0,treo=false;const log=[];
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';log.push(p+(q.headers.range?' '+q.headers.range:''));if(treo)return;/* mạng treo: không bao giờ trả lời */
 const f=path.join(ROOT,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}
 let b=fs.readFileSync(f);const h={'content-type':T[path.extname(f)]||'text/plain','accept-ranges':'bytes','cache-control':'max-age=0'},m=/^bytes=(\d+)-(\d*)$/.exec(q.headers.range||'');
 setTimeout(()=>{if(m){const a=+m[1],z=m[2]?Math.min(+m[2],b.length-1):b.length-1;r.writeHead(206,Object.assign(h,{'content-range':`bytes ${a}-${z}/${b.length}`,'content-length':z-a+1}));r.end(b.subarray(a,z+1))}else{r.writeHead(200,Object.assign(h,{'content-length':b.length}));r.end(b)}},cham)}).listen(PORT);
let n=0,fail=0;const ok=(t,c,x)=>{n++;if(!c)fail++;console.log((c?'Đạt ':'KHÔNG ĐẠT ')+t+(c?'':' '+JSON.stringify(x)))};
(async()=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cb-')),c=await pw.chromium.launchPersistentContext(dir,{executablePath:fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined,headless:true,args:['--autoplay-policy=no-user-gesture-required']});
const p=await c.newPage(),U='http://localhost:'+PORT+'/do-du-lieu.html';await p.goto(U);
await p.evaluate(()=>navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready));await p.reload();await p.waitForFunction(()=>navigator.serviceWorker.controller);
/* nghe: trả [phát được, số mili giây chờ, độ dài] */
const nghe=f=>p.evaluate(f=>new Promise(r=>{const a=new Audio(f),t=performance.now();const z=setTimeout(()=>r([false,'hết giờ']),4000);a.onplaying=()=>{clearTimeout(z);r([true,Math.round(performance.now()-t),a.duration])};a.onerror=()=>{clearTimeout(z);r([false,'lỗi'])};a.play().catch(()=>{})}),f);
const F=fs.readdirSync(path.join(ROOT,'audio/vi/c')).filter(x=>/mp3$/.test(x)).slice(0,4).map(x=>'audio/vi/c/'+x);let L;
L=await nghe(F[0]);ok('Nghe lần đầu khi có mạng',L[0],L);const dai=L[2];await p.waitForTimeout(800);L=await p.evaluate(f=>caches.open('cubong-am-thanh').then(c=>c.match(f)).then(r=>!!r),F[0]);ok('Nghe xong thì file nằm trong kho âm thanh',L,L);/* bỏ bộ nhớ tạm của trình duyệt để chỉ còn kho của app */const cd=await c.newCDPSession(p);await cd.send('Network.setCacheDisabled',{cacheDisabled:true});await p.reload();await p.waitForFunction(()=>navigator.serviceWorker.controller);
cham=3000;L=await nghe(F[0]);ok('Mạng chậm 3 giây: câu đã nghe phát ngay (dưới 0,5 giây)',L[0]&&L[1]<500,L);cham=0;await p.waitForTimeout(3200);
await c.setOffline(true);await p.reload();L=await nghe(F[0]);ok('Mất mạng: câu đã nghe vẫn phát, đủ độ dài',L[0]&&Math.abs(L[2]-dai)<.1,L);
L=await nghe('audio/vi/dung-roi.mp3');ok('Mất mạng: lời khen có sẵn vẫn phát',L[0],L);L=await nghe(F[1]);ok('Mất mạng: câu chưa nghe thì báo lỗi, không treo',!L[0]&&L[1]==='lỗi',L);await c.setOffline(false);
L=await p.evaluate(async f=>{const g=async h=>{const r=await fetch(f,{headers:h?{Range:h}:{}});return[r.status,(await r.arrayBuffer()).byteLength,r.headers.get('content-range')]};return[await g(),await g('bytes=0-1'),await g('bytes=10-'),await g('bytes=-5'),await g('bytes=99999999-')]},F[0]);const N=L[0][1];
ok('Trả từng đoạn đúng (Safari cần 206)',L[0][0]===200&&L[1].join()===`206,2,bytes 0-1/${N}`&&L[2].join()===`206,${N-10},bytes 10-${N-1}/${N}`&&L[3].join()===`206,5,bytes ${N-5}-${N-1}/${N}`&&L[4][0]===416,L);
/* thu lại cùng tên: kho đang giữ bản cũ (nội dung file khác), nghe một lần rồi nghe lại là có bản mới */
await p.evaluate(async([cu,moi])=>{const k=await caches.open('cubong-am-thanh');await k.put(moi,(await k.match(cu)).clone())},[F[0],F[3]]);
const co=()=>p.evaluate(f=>fetch(f).then(r=>r.arrayBuffer()).then(b=>b.byteLength),F[3]),k1=await co();await p.waitForTimeout(900);const k2=await co(),dung=fs.statSync(path.join(ROOT,F[3])).size;ok('Thu lại cùng tên: lần đầu dùng ngay bản cũ, lần sau có bản mới',k1===N&&k2===dung&&k1!==k2,[k1,k2,N,dung]);
await p.goto('http://localhost:'+PORT+'/?test=1');await p.waitForFunction(()=>window.__cb);treo=true;let t=Date.now();await p.goto('http://localhost:'+PORT+'/?test=1',{waitUntil:'commit',timeout:18000}).catch(()=>{});L=await p.waitForFunction(()=>window.__cb&&Object.keys(__cb.ALL()).length===3,0,{timeout:6000}).then(()=>1,()=>0);t=Date.now()-t;ok('Mạng treo: app vẫn mở bằng bản đã lưu, dưới 16 giây',L&&t<16000,t);
await c.close();srv.closeAllConnections&&srv.closeAllConnections();srv.close();fs.rmSync(dir,{recursive:true,force:true});console.log(`${n-fail}/${n} đạt`);process.exit(fail?1:0)})().catch(e=>{console.log('LỖI',e.message);process.exit(1)});
