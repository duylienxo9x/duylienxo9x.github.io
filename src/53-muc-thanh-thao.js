/* ---------- mức thành thạo: mỗi kiến thức (dạng Toán, từ Anh, từ Việt) → đã thạo / đang luyện / cần hỗ trợ ---------- */
const mKey=q=>q.g?'t:'+q.g:(sub==='en'?'e:':'v:')+String(q.after||q.ans||'').slice(0,30);
function mAdd(k,ok,h){if(!k||/:$/.test(k))return;const M=LS('shushi_mst',{}),m=M[k]||(M[k]={r:'',t:0});const b0=mBox(m),nay=dNo(Date.now()),again=dNo(m.t)===nay&&(m.l===nay||m.l==null&&/1$/.test(m.r));/* đúng nhiều lần trong một ngày chỉ lên 1 hộp: từ vựng, chính tả từ 22v, Toán từ 26b */if(!ok)m.l=0;else if(!h&&!again)m.l=nay;/* l: ngày lên hộp gần nhất */m.b=ok?(h||again?b0:Math.min(b0+1,M_IV.length-1)):0;m.r=(m.r+(ok?(h?'h':'1'):'0')).slice(-8);m.t=Date.now();m.d=m.t+M_IV[m.b];LW('shushi_mst',M)}
function mLevel(m){if(!m||!m.r)return 0;const r=m.r,L=r.slice(-5),good=[...L].filter(c=>c==='1').length,n=L.length;
 if(n>=3&&/1{3}$/.test(r)&&good/n>=.8)return 3;if((n>=2&&/00$/.test(r))||(n>=3&&good/n<.5))return 1;return 2}
const M_DUE=[0,0,864e5,3*864e5]; /* (cũ, dùng khi chưa có ngày hẹn) */
/* ôn tập cách quãng (từ 2026-12-19b): mỗi kiến thức có "hộp" b; đúng ngay (không gợi ý) lên 1 hộp, có gợi ý giữ nguyên, sai về hộp 0.
   hộp càng cao hẹn ôn càng xa: 0 ngay, 1 ngày, 2, 4, 7, 14, 30 ngày → dạng đã nhớ hiện thưa dần, dạng hay sai hiện lại nhiều */
const M_IV=[0,1,2,4,7,14,30].map(d=>d*864e5);
const mBox=m=>!m||!m.r?0:m.b!=null?m.b:Math.min(((m.r.match(/1+$/)||[''])[0]).length,M_IV.length-1);
const mDue=m=>m.d!=null?m.d:m.t+M_IV[mBox(m)];
const mErr=m=>{const L=[...(m&&m.r||'').slice(-6)];return L.length?L.filter(c=>c==='0').length/L.length:0};
/* thêm vào các kiến thức con hay sai ở bài khác (chưa có sao) để bài ôn sau tự quay lại */
const mWeak=(p,ok)=>{const M=LS('shushi_mst',{});return Object.keys(M).filter(k=>k[0]===p&&mLevel(M[k])<3&&ok(k.slice(2)))};
function mPick(keys,n){const M=LS('shushi_mst',{}),now=Date.now(),sc=k=>{const m=M[k],lv=mLevel(m);if(!m||!m.r)return 2+Math.random();const late=now-mDue(m),due=late>=0,e=mErr(m)*2;
  if(lv===1)return 6+e+Math.random();if(due)return 3+e+Math.min(1.5,late/Math.max(M_IV[mBox(m)],864e5))+Math.random();return (lv===3?0:1.5)+e+Math.random()*.5};
 return [...new Set(keys)].map(k=>[k,sc(k)]).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0])}
function mSet(keys,n){const M=LS('shushi_mst',{}),K=mPick(keys,n),W=K.filter(k=>M[k]&&(mLevel(M[k])===1||mErr(M[k])>=.5)).slice(0,Math.ceil(n/4)),
  B=K.filter(k=>!W.includes(k)).slice(0,Math.max(0,n-2*W.length)),L=W.concat(W,B);let A=shuf(L);
 for(let t=0;t<30&&A.some((x,j)=>j&&x===A[j-1]);t++)A=shuf(L);return A}
/* ---------- Nhớ lại từ đã học (22v) ----------
 Việc {s:'tv',rev:1,nh:1} trong Bài hôm nay: tối đa 4 từ Tiếng Anh + 4 từ chính tả ĐẾN HẸN theo shushi_mst (tính theo ngày). Chỉ lấy từ đã học (xong chặng Nghe chọn hình / Điền vần)
 và hôm nay chưa hỏi; dưới 3 từ thì để hôm khác. Lịch hẹn vẫn do mAdd. Từ 23d thêm tối đa 6 phép tính nhẩm (src/73), đứng cuối. */
const WHY_NH='🧠 Nhớ lại bài đã học',NH_N=4;
function nhDue(){const M=LS('shushi_mst',{}),t=dNo(Date.now()),E={},V={},due=k=>{const m=M[k];return !m||!m.r||dNo(m.t)<t&&dNo(mDue(m))<=t},did=(u,k)=>{const i=stepsOf(u).findIndex(s=>s.k===k);return i>=0&&!!(prog[u.id]||[])[i]};
 (ALL.en||[]).forEach(u=>{if(did(u,'pick'))(u.words||[]).forEach(w=>{const k='e:'+w.en;if(!E[k]&&due(k))E[k]=w})});
 (ALL.tv||[]).forEach(u=>{if(did(u,'vgap'))(u.gaps||[]).forEach(g=>{const k='v:'+g.w;if(!V[k]&&due(k))V[k]=g})});return{E,V,T:tnDue()}}
function nhPick(){try{const D=nhDue();return Object.keys(D.E).length+Object.keys(D.V).length+D.T.length>=3?{s:'tv',rev:1,nh:1,why:WHY_NH}:null}catch(e){return null}}
function nhGo(){const D=nhDue(),ke=Object.keys(D.E),kv=Object.keys(D.V),ne=Math.min(ke.length,Math.max(NH_N,2*NH_N-kv.length)),EN=ke.length?mSet(ke,ne).map(k=>D.E[k]):[],TV=kv.length?mSet(kv,Math.min(kv.length,2*NH_N-EN.length)).map(k=>D.V[k]):[];
 const go=s=>{sub=s;DATA=ALL[s];cur=null},A=(ALL.en||[]).flatMap(u=>u.words||[]);go('en');$('#playTitle').textContent=WHY_NH;$('#trip').innerHTML='';show('playView');QZ=0;$('#btnBack').onclick=()=>askLeave(()=>{PLAN=null;show('home')});
 const NQ=tnQs(D.T),tv=()=>{go('tv');if(!TV.length&&!NQ.length)return stepDone(-1);tquiz(-1,TV.map(g=>({section:'✍️ Chính tả',q:gapQ(g.w,g.gap),say:g.w,lang:'vi',show:1,ans:g.gap,after:g.w,opts:shuf(g.opts.slice()),pic:g.pic?'<div style="font-size:90px">'+g.pic+'</div>':''})).concat(NQ))};
 if(!EN.length)return tv();
 quiz(-1,EN.map(a=>({ask:'Nghe và chọn đúng hình',say:a.en,ans:a,opts:shuf([a].concat(shuf(A.filter(x=>x.en!==a.en&&x.pic!==a.pic)).filter((x,k,B)=>B.findIndex(y=>y.pic===x.pic||y.en===x.en)===k).slice(0,2)))})),tv)}
function mInit(){if(CB.get('shushi_mst'))return;const M={};LS('shushi_alog',[]).forEach(e=>{if(!e.g)return;const k='t:'+e.g,m=M[k]||(M[k]={r:'',t:0});m.r=(m.r+(e.ok?(e.h?'h':'1'):'0')).slice(-8);m.t=e.t});LW('shushi_mst',M)}
try{mInit()}catch(e){}
function mName(k){const x=k.slice(2);if(k[0]==='t'){const u=(ALL.toan||[]).find(u=>!u.test&&(u.gen||[]).includes(x));let ex='';try{ex=G[x]().q}catch(e){}return (u?u.title:x)+(ex?' (vd: '+ex.slice(0,28)+')':'')}
 if(k[0]==='e'){const w=(ALL.en||[]).flatMap(u=>u.words||[]).find(w=>w.en===x);return (w&&w.pic&&w.pic[0]!=='<'?w.pic+' ':'')+x+(w&&w.vi?' ('+w.vi+')':'')}return x}
function mCard(){const M=LS('shushi_mst',{}),K=Object.keys(M);if(!K.length)return '';const g=[[],[],[],[]];K.forEach(k=>g[mLevel(M[k])].push(k));
 const SB={t:'🔢 Toán',e:'🔤 Tiếng Anh',v:'📖 Tiếng Việt'},cnt=a=>Object.entries(SB).map(([p,n])=>{const c=a.filter(k=>k[0]===p).length;return c?n+' '+c:''}).filter(Boolean).join(' · ');
 const lst=(a,max)=>a.sort((x,y)=>M[y].t-M[x].t).slice(0,max).map(k=>`<li>${esc(mName(k))} <small style="color:#5b6687">${[...M[k].r.slice(-5)].map(c=>c==='1'?'✓':c==='h'?'½':'✗').join('')}</small></li>`).join('');
 return `<div class="pcard"><h4>🌱 Mức thành thạo của con</h4><p style="margin:0 0 6px">✅ Đã thạo <b>${g[3].length}</b> · 🟡 Đang luyện <b>${g[2].length}</b> · 🆘 Cần hỗ trợ <b>${g[1].length}</b> · 📅 Đến hẹn ôn hôm nay <b>${K.filter(k=>M[k].r&&mDue(M[k])<=Date.now()).length}</b></p>
 ${g[1].length?`<b>🆘 Cần hỗ trợ</b> <small>(${cnt(g[1])})</small><ul style="margin:2px 0 8px;padding-left:20px">${lst(g[1],8)}</ul>`:''}${g[2].length?`<details><summary><b>🟡 Đang luyện</b> <small>(${cnt(g[2])})</small></summary><ul style="margin:2px 0 8px;padding-left:20px">${lst(g[2],15)}</ul></details>`:''}${g[3].length?`<details><summary><b>✅ Đã thạo</b> <small>(${cnt(g[3])})</small></summary><ul style="margin:2px 0 8px;padding-left:20px">${lst(g[3],30)}</ul></details>`:''}
 <p class="note" style="margin:4px 0 0">Tính theo 5 lần làm gần nhất (✓ đúng ngay, ½ có gợi ý, ✗ sai). Đúng 3 lần liền là đã thạo; sai 2 lần liền là cần hỗ trợ. Bài Ôn tập tự đưa phần cần hỗ trợ lên trước (dạng hay sai được hỏi 2 lần); phần con đã nhớ hẹn ôn thưa dần: 1, 2, 4, 7, 14 rồi 30 ngày một lần. Sai thì quay lại ôn ngay. Từ Tiếng Anh, chính tả và phép tính nhẩm đến hẹn được hỏi lại trong việc 🧠 ở Bài hôm nay.</p></div>`}
