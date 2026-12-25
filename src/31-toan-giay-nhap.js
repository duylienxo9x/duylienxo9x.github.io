/* ---------- giấy nháp ---------- */
/* bài lời văn nhiều bước: lấy các phép tính nối nhau trong lời giải (chỉ lấy số, KHÔNG lấy dấu và kết quả). r = số hạng nào là kết quả phép trước (con tự tính ra) */
function lvBuoc(q){let E=[];try{solve(q).sol.forEach(t=>{const m=!/^Thử lại/.test(t)&&t.match(/(?:^|: )(\d+) ([+-]) (\d+) = (\d+)/);if(m)E.push(m)})}catch(e){}
 if(E.length<2)return null;const de=(q.q||'').match(/\d+/g)||[],R=[];
 for(let k=0;k<E.length;k++){const n=[E[k][1],E[k][3]],t=k?E[k-1][4]:null,r=k?n[1]===t?1:n[0]===t?0:-1:-1;if(k&&r<0||n.some((x,j)=>j!==r&&!de.includes(x)))return null;if(r>=0)n[r]='';R.push({n,op:'?',free:true,r})}
 return R}
/* bài làm bằng phép nhân, so sánh, đọc lịch... thì hai số trong đề không phải phép cộng, trừ: không mở đặt tính. Đề không có lời giải thì vẫn cho */
function lvHop(q,a,b){let S=[];try{S=solve(q).sol}catch(e){}if(S.length<2&&/^Đáp án:/.test(S[0]||''))return true;
 return S.some(t=>[...t.matchAll(/(\d+) [+-] (\d+) =/g)].some(m=>m[1]===a&&m[2]===b||m[1]===b&&m[2]===a))}
/* nháp TRỐNG (đề kiểm tra riêng, tự luận): con tự gõ cả hai số, dấu, kết quả; app không lấy số trong đề, không báo đúng sai */
const nhapMoi=()=>({tr:1,n:['',''],op:'?',r:-1,res:['',''],cy:['',''],cc:1,f:0});
/* số cột của nháp trống: vừa hai số con gõ (ít nhất 2 cột). Cột trăm chỉ mọc khi con gõ thêm một chữ số nữa vào kết quả, nên ô thừa không làm con rối và không lộ đáp án */
function nhapCot(p){const k=p.res.findIndex(Boolean),W=Math.max(2,p.n[0].length,p.n[1].length,k<0?0:p.res.length-k);
 while(p.res.length<W){p.res.unshift('');p.cy.unshift('');p.cc++}while(p.res.length>W){p.res.shift();p.cy.shift();p.cc--}return W}
function scratch(box,q,trong){const s=q.q||'',gk=/gấp khúc/.test(s);
 /* các phép đặt tính của đề: chuỗi "a ± b ± c" tính lần lượt; đề tìm số ⬜ đổi sang phép tìm; gấp khúc cộng 3 số; còn lại 2 số đầu, bé tự đổi dấu */
 let st=null,m;
 if(m=s.match(/^⬜ ([+-]) (\d+) = (\d+)/))st=[{n:[m[3],m[2]],op:m[1]==='+'?'-':'+'}];
 else if(m=s.match(/^(\d+) ([+-]) ⬜ = (\d+)/))st=[{n:m[2]==='+'?[m[3],m[1]]:[m[1],m[3]],op:'-'}];
 else if((m=[...s.matchAll(/(?:^|: )(\d+(?: [+-] \d+)+)/g)]).length){st=[];m.forEach(y=>{const t=y[1].split(' ');for(let k=1;k<t.length;k+=2)st.push({n:[k===1?t[0]:'',t[k+1]],op:t[k],r:k===1?-1:0})})}
 else if(gk){const n=(s.match(/\d+(?= cm| dm| m\b)/g)||s.match(/\d+/g)||[]).slice(0,4);if(n.length>1){st=[];for(let k=1;k<n.length;k++)st.push({n:[k===1?n[0]:'',n[k]],op:'+',r:k===1?-1:0})}}
 if(q.nocol)st=null;
 if(trong)st=[nhapMoi()];
 const free=!trong&&!q.nocol&&!st&&!/⬜|chục|×|\d : \d|chia|mỗi|quy luật/.test(s)&&(s.match(/\d+/g)||[]).length>=2;
 if(free){const n=s.match(/\d+/g).slice(0,2);st=lvBuoc(q)||(lvHop(q,n[0],n[1])?[{n,op:'?',free:true}]:null)}
 const R=q._scr||(q._scr={S:[]});if(R.st)st=R.st;else R.st=st;
 box.innerHTML=`<div class="scr"><div class="tabs">${st?'<button class="ghost on" data-t="c">🔢 Đặt tính</button>':''}${trong&&q.type==='essay'?'':`<button class="ghost${st?'':' on'}" data-t="d">✍️ Vẽ tay</button>`}<button class="ghost" id="scrX">✖ Đóng nháp</button></div><div id="scrB"></div><p class="note" style="margin:0">Giấy nháp không chấm điểm. Tính xong con ${trong&&q.type!=='choice'?'ghi vào bài làm':'chọn đáp án'} ở dưới nhé.</p></div>`;
 const B=box.querySelector('#scrB'),tabs=box.querySelectorAll('[data-t]');
 tabs.forEach(t=>t.onclick=()=>{tabs.forEach(x=>x.classList.toggle('on',x===t));t.dataset.t==='c'?colPad():drawPad()});
 box.querySelector('#scrX').onclick=()=>{box.innerHTML=''};
 let si=0,tmr=null;
 const val=x=>x.res?x.res.join('').replace(/^0+(?=\d)/,''):'',xong=x=>!!x.res&&/^ *\d+$/.test(x.res.map(d=>d||' ').join(''));/* ô bên trái được để trống: 20 - 14 = 6 */
 /* kết quả con viết ở phép trước chuyển sang phép sau; con sửa phép trước thì phép sau tính lại */
 const noi=()=>{for(let k=1;k<st.length;k++){const p=st[k],r=p.r??0;if(r<0)continue;const a=xong(st[k-1])?val(st[k-1]):'';if(p.n[r]!==a){p.n[r]=a;p.res=null}}};
 const prep=k=>{const p=st[k];
  const nums=p.n.map(x=>x||'0'),W=Math.max(...nums.map(x=>x.length)),r=p.op!=='-'?nums.reduce((t,x)=>t+ +x,0):nums.reduce((t,x,j)=>j?t-x:+x,0),RW=Math.max(W,String(Math.abs(r)).length);
  p.L=String(Math.abs(r)).length;if(!p.res||p.res.length!==RW){p.res=Array(RW).fill('');p.cy=Array(RW).fill('');p.cc=RW-1}};
 /* ô đang gõ: f = 0 số thứ nhất, 1 số thứ hai, 2 kết quả */
 let nhac='';/* con gõ thừa số vì quên bấm dấu hoặc ＝: nhắc và rung nút, không điền thay con */
 function trongPad(){const p=st[si],W=nhapCot(p),SO=Math.max(2,p.n[0].length,p.n[1].length),TOI=wkNow()>=19?999:100,RMAX=TOI>100?4:3,DAU=wkNow()>=19?['+','-','×',':']:['+','-'],ky=o=>({'+':'＋','-':'−'})[o]||o,ten={'+':'cộng','-':'trừ','×':'nhân',':':'chia'};
  const hang=(k,o)=>`<div class="crow">${o}${p.n[k].padStart(W,' ').split('').map((d,j)=>d===' '&&(j<W-SO||p.n[k]&&p.f!==k)?'<span></span>':`<span class="cell${p.f===k&&j===W-1?' act':''}" data-h="${k}">${d.trim()}</span>`).join('')}</div>`;
  const viec=p.f===0?'Con gõ số thứ nhất, rồi chọn dấu.':p.f===1?(p.op==='?'?'Con chọn dấu của phép tính.':'Con gõ số thứ hai, rồi bấm ＝.'):'Con viết kết quả, từ hàng đơn vị sang trái.';
  B.innerHTML=`<div class="colw">${st.length>1?`<div class="row stp" style="gap:6px;flex-wrap:wrap">${st.map((x,k)=>`<button class="ghost${k===si?' on':''}" data-st="${k}">Phép ${k+1}${x.n[0]?': '+x.n[0]+(x.op==='?'?'':' '+ky(x.op)+' '+x.n[1]):''}</button>`).join('')}</div>`:''}<p class="viec" style="margin:0;font-weight:700">${nhac||viec}</p>
   <div class="col"><div class="crow cy"><span></span>${p.cy.map((v,k)=>k<W-1&&k>=W-SO?`<button data-cy="${k}" aria-label="Ghi nhớ">${v}</button>`:'<span></span>').join('')}</div>${hang(0,'<span class="op"></span>')}${hang(1,`<span class="op">${p.op==='?'?'':ky(p.op)}</span>`)}<div class="cline"></div><div class="crow"><span class="op"></span>${p.res.map((d,k)=>`<span class="cell${p.f===2&&k===p.cc?' act':''}" data-c="${k}">${d}</span>`).join('')}</div></div>
   <div class="row dau" style="gap:8px">${DAU.map(o=>`<button class="ghost${p.op===o?' on':''}" data-dau="${o}" aria-label="Dấu ${ten[o]}">${ky(o)}</button>`).join('')}<button class="ghost" data-bang="1" aria-label="Dấu bằng">＝</button></div>
   <div class="keys">${[1,2,3,4,5,6,7,8,9,0].map(d=>`<button data-k="${d}">${d}</button>`).join('')}<button data-k="x" aria-label="Xoá">⌫</button><button data-k="c" aria-label="Xoá hết">🧽</button></div>
   ${st.length<4?'<div class="row"><button class="ghost" id="themP">📄 Thêm một phép tính nữa</button></div>':''}</div>`;
  const on=(s,f)=>B.querySelectorAll(s).forEach(b=>b.onclick=()=>{QZ=1;nhac='';f(b.dataset);trongPad()});
  if(nhac)B.querySelectorAll(p.f?'[data-bang]':'[data-dau]').forEach(b=>b.animate&&b.animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],450));
  on('[data-st]',d=>{si=+d.st});on('[data-h]',d=>{p.f=+d.h});on('[data-c]',d=>{p.f=2;p.cc=+d.c});on('[data-cy]',d=>{p.cy[+d.cy]=p.cy[+d.cy]?'':'1'});
  on('[data-dau]',d=>{p.op=d.dau;if(p.f===0&&p.n[0])p.f=1});on('[data-bang]',()=>{p.f=2;p.cc=W-1});on('#themP',()=>{st.push(nhapMoi());si=st.length-1});
  on('[data-k]',({k:d})=>{if(d==='c')return Object.assign(p,nhapMoi());
   if(p.f<2){if(d==='x')p.n[p.f]=p.n[p.f].slice(0,-1);else{const m=(p.n[p.f]==='0'?'':p.n[p.f])+d;if(+m>TOI)nhac=p.f?'Con xong số thứ hai chưa? Bấm ＝ rồi viết kết quả.':'Con xong số thứ nhất chưa? Chọn dấu rồi gõ số thứ hai.';else p.n[p.f]=m}return}
   if(d==='x'){if(!p.res[p.cc]&&p.cc<W-1)p.cc++;p.res[p.cc]='';return}
   if(p.cc<0){if(W>=RMAX)return;p.res.unshift(d);p.cy.unshift('');return}/* gõ tiếp sau ô ngoài cùng: mọc thêm một cột bên trái */
   p.res[p.cc]=d;if(p.cc>0||/[+×?]/.test(p.op))p.cc--})}
 function colPad(){if(trong)return trongPad();clearTimeout(tmr);noi();prep(si);const p=st[si],nums=p.n,RW=p.res.length,res=p.res,cy=p.cy;
  const row=(n,o)=>`<div class="crow">${o||'<span class="op"></span>'}${n.padStart(RW,' ').split('').map(d=>`<span>${d.trim()}</span>`).join('')}</div>`;
  const ob=p.op!=='×'?`<button class="opb" id="opb" aria-label="Đổi dấu">${p.op==='-'?'−':p.op==='?'?'?':'+'}</button>`:`<span class="op">${p.op}</span>`;
  const chips=st.length>1?`<div class="row stp" style="gap:6px;flex-wrap:wrap">${st.map((x,k)=>`<button class="ghost${k===si?' on':''}" data-st="${k}" ${k>si&&(x.r??0)>=0&&!xong(st[k-1])?'disabled':''}>Phép ${k+1}: ${x.n.some(v=>!v)?x.free?(x.n[0]||x.n[1])+' và kết quả phép '+k:'? '+x.op+' '+x.n[1]:x.free&&x.op==='?'?x.n.join(' và '):x.n[0]+' '+x.op+' '+x.n[1]}${xong(x)?' = '+val(x):''}</button>`).join('')}</div>`:'';
  const pick=p.free?`<div class="opPick"><p style="margin:4px 0;font-weight:700">${p.op==='?'?(st.length>1?'Phép '+(si+1)+' là':'Bài này làm')+' phép cộng hay phép trừ? Con chọn nhé:':'Con đã chọn phép '+(p.op==='+'?'cộng':'trừ')+'. Muốn đổi thì chọn lại:'}</p><div class="row" style="gap:10px"><button class="ghost${p.op==='+'?' on':''}" data-op="+" style="font-size:26px;min-width:110px${p.op==='+'?';background:#0b6fb0;color:#fff;outline:3px solid #1d2a4d':''}">＋ Cộng</button><button class="ghost${p.op==='-'?' on':''}" data-op="-" style="font-size:26px;min-width:110px${p.op==='-'?';background:#0b6fb0;color:#fff;outline:3px solid #1d2a4d':''}">− Trừ</button></div></div>`:'';
  B.innerHTML=`<div class="colw">${chips}${pick}<div class="col"><div class="crow cy"><span></span>${cy.map((v,k)=>k<RW-1?`<button data-cy="${k}" aria-label="Ghi nhớ">${v}</button>`:'<span></span>').join('')}</div>${nums.map((n,k)=>row(n,k===nums.length-1?ob:'')).join('')}<div class="cline"></div><div class="crow"><span class="op"></span>${res.map((d,k)=>`<span class="cell ${k===p.cc?'act':''}" data-c="${k}">${d}</span>`).join('')}</div></div>
   ${p.op==='?'?'':'<p class="note" style="margin:0">Bấm vào dấu <b>'+(p.op==='-'?'−':'+')+'</b> để đổi cộng ↔ trừ. Bấm ô nhỏ phía trên để ghi nhớ 1.</p>'}${si<st.length-1?'<p class="note" style="margin:0">Viết xong kết quả, Cú Bông chuyển sang phép tính tiếp theo.</p>':''}
   <div class="keys">${[1,2,3,4,5,6,7,8,9,0].map(d=>`<button data-k="${d}">${d}</button>`).join('')}<button data-k="x" aria-label="Xoá">⌫</button><button data-k="c" aria-label="Xoá hết">🧽</button></div></div>`;
  B.querySelectorAll('[data-st]').forEach(c=>c.onclick=()=>{si=+c.dataset.st;colPad()});
  B.querySelectorAll('.cell').forEach(c=>c.onclick=()=>{p.cc=+c.dataset.c;colPad()});
  B.querySelectorAll('[data-cy]').forEach(c=>c.onclick=()=>{cy[+c.dataset.cy]=cy[+c.dataset.cy]?'':'1';colPad()});
  const o=B.querySelector('#opb');if(o)o.onclick=()=>{if(p.op==='?'){const k=B.querySelector('.opPick');k&&k.animate&&k.animate([{transform:'scale(1)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],400);return}p.op=p.op==='+'?'-':'+';p.res=null;colPad()};
  B.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>{if(p.op!==b.dataset.op){p.op=b.dataset.op;p.res=null}colPad()});
  B.querySelectorAll('[data-k]').forEach(k=>k.onclick=()=>{const d=k.dataset.k;if(p.op==='?'){const o=B.querySelector('.opPick')||B.querySelector('#opb');if(o){o.animate&&o.animate([{transform:'scale(1)'},{transform:'scale(1.5)'},{transform:'scale(1)'}],400)}return}
   if(d==='c'){res.fill('');cy.fill('');p.cc=RW-1;return colPad()}
   if(d==='x'){if(!res[p.cc]&&p.cc<RW-1)p.cc++;res[p.cc]='';return colPad()}
   res[p.cc]=d;if(p.cc>0)p.cc--;colPad();
   if(si<st.length-1&&(res.every(Boolean)||xong(p)&&val(p).length===p.L))tmr=setTimeout(()=>{si++;colPad()},900)})}
 function drawPad(){clearTimeout(tmr);B.innerHTML='<canvas></canvas><div class="row"><button class="ghost" id="clr">🧽 Xoá bảng</button></div>';const cv=B.querySelector('canvas'),r=cv.getBoundingClientRect();R.w=Math.round(r.width);R.h=Math.round(r.height);const V=bangVe(cv,R.S,trong?()=>{QZ=1}:null);B.querySelector('#clr').onclick=()=>V.xoa()}
 st?colPad():drawPad();
}
/* giấy nháp lưu lại cho bố mẹ xem: đặt tính gọn trong nhật ký (e.c), nét vẽ tay chỉ lưu trên máy (shushi_scr) */
function paintStrokes(g,S){S.forEach(s=>{if(!s.length)return;g.beginPath();g.moveTo(s[0][0],s[0][1]);if(s.length<2)g.lineTo(s[0][0]+.1,s[0][1]);s.slice(1).forEach(p=>g.lineTo(p[0],p[1]));g.stroke()})}
/* rút bớt điểm thừa trên nét (Douglas–Peucker, lệch tối đa e px) để bài viết dài vẫn lưu đủ; vẫn quá dài thì thưa dần nét dài nhất, chỉ bỏ nét cuối khi không thưa được nữa */
function netRut(P,e){if(P.length<3)return P;const giu=new Uint8Array(P.length);giu[0]=giu[P.length-1]=1;const ngan=[[0,P.length-1]];
 while(ngan.length){const[a,b]=ngan.pop(),[x0,y0]=P[a],dx=P[b][0]-x0,dy=P[b][1]-y0,L=dx*dx+dy*dy;let m=0,k=-1;for(let i=a+1;i<b;i++){const t=L?Math.max(0,Math.min(1,((P[i][0]-x0)*dx+(P[i][1]-y0)*dy)/L)):0,u=P[i][0]-x0-t*dx,v=P[i][1]-y0-t*dy,d=u*u+v*v;if(d>m){m=d;k=i}}if(m>e*e){giu[k]=1;ngan.push([a,k],[k,b])}}
 return P.filter((_,i)=>giu[i])}
function netGon(S,max){let r='',L=S;const ghi=()=>(r=L.map(x=>x.map(p=>p.join(',')).join(' ')).join('|')).length<=max;for(const e of [.8,1.2,1.8,2.6,4]){L=S.map(x=>netRut(x,e));if(ghi())return r}
 for(;;){let k=0;L.forEach((x,i)=>{if(x.length>L[k].length)k=i});const x=L[k];if(x.length<9)break;L[k]=x.filter((_,i)=>i%2===0||i===x.length-1);if(ghi())return r}
 return r.slice(0,r.lastIndexOf('|',max))}
function scrPack(q){const R=q&&q._scr;if(!R)return null;
 const c=(R.st||[]).filter(p=>p.tr?p.n.some(Boolean)||p.res.some(Boolean):p.res&&p.res.some(Boolean)).map(p=>p.tr?[p.n.map(x=>x||'_').join(','),p.op==='?'?'':p.op,p.res.map(x=>x||'_').join('').replace(/^_+(?=.)/,''),p.cy.map(x=>x||'_').join('')].join('|'):[p.n.map(x=>x||'0').join(','),p.op,p.res.map(x=>x||'_').join(''),(p.cy||[]).map(x=>x||'_').join('')].join('|')).join(';').slice(0,90);
 const S=(R.S||[]).filter(x=>x.length),d=S.length?{w:R.w,h:R.h,s:netGon(S,q.type==='essay'?14000:9000)}:null;
 return c||d?{c,d}:null}
function saveDraw(key,d){const D=LS('shushi_scr',{});D[key]=d;let K=Object.keys(D).sort((a,b)=>parseInt(a)-parseInt(b));while(K.length>150||(K.length>1&&JSON.stringify(D).length>6e5))delete D[K.shift()];LW('shushi_scr',D)}
function colMini(c){return c.split(';').map(x=>{const[ns,op,res,cy]=x.split('|'),n=(ns||'').replace(/_/g,' ').split(','),r=(res||'').replace(/_/g,' '),W=Math.max(r.length,...n.map(v=>v.length)),cl=v=>v.padStart(W,' ').split('').map(d=>`<span>${esc(d.trim())}</span>`).join('');
 return `<div class="col mini">${/1/.test(cy||'')?`<div class="crow cy"><span></span>${cl((cy||'').replace(/_/g,' '))}</div>`:''}${n.map((v,k)=>`<div class="crow"><span class="op">${k===n.length-1?(op==='-'?'−':esc(op||'')):''}</span>${cl(v)}</div>`).join('')}<div class="cline"></div><div class="crow"><span class="op"></span>${cl(r)}</div></div>`}).join('')}
function paintDraws(box,D){box.querySelectorAll('canvas.rvd').forEach(cv=>{const d=D[cv.dataset.dr];if(!d)return;
 const S=String(d.s||'').split('|').map(t=>t.split(' ').map(p=>p.split(',').map(Number)).filter(p=>p.length===2&&p.every(v=>!isNaN(v)))),P=S.flat();if(!P.length)return cv.remove();
 /* cắt sát phần con viết cho gọn */
 const x0=Math.min(...P.map(p=>p[0]))-12,y0=Math.min(...P.map(p=>p[1]))-12,bw=Math.max(...P.map(p=>p[0]))+12-x0,bh=Math.max(...P.map(p=>p[1]))+12-y0,k=Math.min(1,260/bw,200/bh),dp=window.devicePixelRatio||1,w=Math.max(40,bw*k),h=Math.max(30,bh*k);
 cv.style.width=w+'px';cv.style.height=h+'px';cv.width=w*dp;cv.height=h*dp;const g=cv.getContext('2d');g.scale(k*dp,k*dp);g.translate(-x0,-y0);g.lineWidth=3;g.lineCap='round';g.lineJoin='round';g.strokeStyle='#1d2a4d';paintStrokes(g,S)})}
function colHTML(a,b,op,show){const r=op==='+'?a+b:a-b,L=Math.max(String(a).length,String(b).length,String(r).length),pad=(x)=>String(x).padStart(L,' ').split('');
 const row=(d,o)=>`<div class="crow"><span class="op">${o||''}</span>${d.map(x=>`<span>${x.trim()}</span>`).join('')}</div>`;
 return `<div class="col">${row(pad(a))}${row(pad(b),op)}<div class="cline"></div>${row(show?pad(r):Array(L).fill('?'))}</div>`}
function colHint(a,b,op){if(a>99||b>99)return colHint3(a,b,op);const ua=a%10,ub=b%10,ta=Math.floor(a/10),tb=Math.floor(b/10);
 if(op==='+'){const s=ua+ub,c=s>=10?1:0;return `Hàng đơn vị: ${ua} cộng ${ub} bằng ${s}${c?', viết '+(s%10)+', nhớ 1':', viết '+s}. Hàng chục: ${ta} cộng ${tb} bằng ${ta+tb}${c?', thêm 1 bằng '+(ta+tb+1):''}, viết ${ta+tb+c}.`}
 const c=ua<ub?1:0;return `Hàng đơn vị: ${c?ua+' không trừ được '+ub+', lấy 1'+ua+' trừ '+ub+' bằng '+(10+ua-ub)+', viết '+(10+ua-ub)+', nhớ 1':ua+' trừ '+ub+' bằng '+(ua-ub)+', viết '+(ua-ub)}. Hàng chục: ${c?tb+' thêm 1 bằng '+(tb+1)+', '+ta+' trừ '+(tb+1)+' bằng '+(ta-tb-1):ta+' trừ '+tb+' bằng '+(ta-tb)}, viết ${ta-tb-c}.`}
function colQ(a,b,op){const r=op==='+'?a+b:a-b,s=op==='+'?' cộng ':' trừ ';return{q:`Đặt tính rồi tính: ${a} ${op} ${b}`,say:`Đặt tính rồi tính: ${a}${s}${b}`,ans:String(r),col:{a,b,op},pic:colHTML(a,b,op,false),showPic:colHTML(a,b,op,true),hint:colHint(a,b,op)}}
G['dat-tinh-cong']=()=>{let a,b;do{a=RN(15,89);b=RN(5,99-a)}while(a%10+b%10<10||b<10&&Math.random()<.5);return colQ(a,b,'+')};
G['dat-tinh-tru']=()=>{let a,b;do{a=RN(21,99);b=RN(5,a-10)}while(a%10>=b%10);return colQ(a,b,'-')};
G['dat-tinh-kn']=()=>Math.random()<.5?(()=>{let a,b;do{a=RN(10,89);b=RN(10,99-a)}while(a%10+b%10>9);return colQ(a,b,'+')})():(()=>{let a,b;do{a=RN(20,99);b=RN(10,a-1)}while(a%10<b%10);return colQ(a,b,'-')})();
