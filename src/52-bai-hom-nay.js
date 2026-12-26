/* ---------- Bài hôm nay ---------- */
let PACK=[];
/* Câu trong bộ đề mà SGK Kết nối tri thức học kì 1 chưa dạy: đề-xi-mét (Bài 55, tập 2) và chắc chắn, có thể, không thể (Bài 66, tập 2; câu 9 của cả 20 đề). PK_KHO: đề có câu 15 nâng cao. Chỉ báo cho bố mẹ, không đổi đề. */
const PK_DM={tx02:[7],tx03:[7],tx04:[7],tx06:[7],tx07:[7],tx08:[7,10],tx09:[7],tx12:[7],tx13:[10],tx19:[10],tx20:[7]},PK_KHO=['tx02','tx04','tx06','tx10','tx12','tx14','tx16','tx20'];
const pkChua=u=>u.pk?[...(PK_DM[u.id]||[]),9].sort((a,b)=>a-b):[],pkNote=u=>'chưa học: câu '+pkChua(u).join(', ')+' (sai không trừ điểm)'+(PK_KHO.includes(u.id)?' · câu 15 khó':'');
const pkFp=u=>JSON.stringify((u.questions||[]).map(q=>[q.q,q.type,q.opts||[],q.ans||'',q.sampleAnswer||'',(q.images||[]).length]));
function pkMap(){if(!PACK.length)return 0;const x=X(),C=(x.custom&&x.custom.v)||[],F={},mp={};let ch=0;PACK.forEach(u=>F[pkFp(u)]=u.id);
 const v=C.map(u=>{if(u.del){if(u.to)mp[u.id]=u.to;return u}const to=F[pkFp(u)];if(!to)return u;mp[u.id]=to;ch=1;return{id:u.id,subject:u.subject,createdAt:u.createdAt,del:1,to,t:Date.now()}});
 const sc=x.screen&&x.screen.v,hit=sc&&(sc.items||[]).some(i=>mp[i]);if(hit){const n=Object.assign({},sc,{items:[...new Set(sc.items.map(i=>mp[i]||i))],at:Object.assign({},sc.at)});for(const k in mp)if(n.at[k]){n.at[mp[k]]=n.at[k];delete n.at[k]}x.screen={v:n,t:Date.now()}}
 ASD.forEach(a=>{const dn=x[a]&&x[a].v;if(dn&&Object.keys(dn).some(k=>mp[k])){const o={};for(const k in dn)o[mp[k]||k]=dn[k];x[a]={v:o,t:Date.now()};ch=1}});
 if(ch){x.custom.v=v}if((ch||hit)&&LW('shushi_x',x)===false)return 0;
 let pr=0;for(const k in mp)if(prog[k]){const a=prog[mp[k]]||[];(prog[k]||[]).forEach((v,j)=>{if(v)a[j]=true});prog[mp[k]]=a;delete prog[k];pr=1}if(pr)CB.set(KEY,JSON.stringify(prog));
 const H=histOf();if(H.some(e=>mp[e.i])){const sn={};LW('shushi_hist',H.filter(e=>{e.i=mp[e.i]||e.i;const k=e.i+'|'+e.t;return sn[k]?0:(sn[k]=1)}))}const A=LS('shushi_alog',[]);if(A.some(e=>mp[e.u])){A.forEach(e=>e.u=mp[e.u]||e.u);LW('shushi_alog',A)}
 if(ch){const M=LS('cb_bs',{});M.s={};LW('cb_bs',M)}return ch||hit?1:0}
function applyCustomUnits(){
 const custom=((X().custom&&X().custom.v)||[]).concat(PACK);
 for(const sk of Object.keys(SUBJ))ALL[sk]=customUnitsForSubject(ALL[sk],custom,sk);
 if(ALL[sub])DATA=ALL[sub];
}
function mergeX(r){const x=X();let ch=0,notice=null;for(const k0 in r){if(X_BIG[k0])continue;const k=k0==='mvOn'?'mathVariantsEnabled':k0;if(k!==k0)r[k]=r[k0];if(r[k]&&(+r[k].t||0)>((x[k]&&+x[k].t)||0)){const previous=x[k];x[k]=r[k];ch=1;if((k==='plan'||k==='wk'||k==='screen'||k==='custom')&&(previous||Date.now()-(+r[k].t||0)<600000)&&(!notice||k==='plan'||k==='screen'))notice={k,e:r[k],previous}}}
 if(ch){LW('shushi_x',x);if(notice)notifyChildUpdate(notice.k,notice.e,notice.previous);if(DATA.length&&!$('#home').classList.contains('hide'))renderMap();ackScreen()}}
const YEAR0=+new Date(2026,8,7);/* ngày khai giảng (thứ Hai) – bố mẹ chỉnh tuần trong Góc bố mẹ */
function wkNow(){const w=X().wk&&X().wk.v,base=w?[+w.w,monday(+w.at)]:[1,monday(YEAR0)];const now=monday(Date.now());return Math.max(1,Math.min(35,base[0]+Math.round((now-base[1])/6048e5)-tetTuan().filter(m=>m>base[1]&&m<=now).length))}
function firstUndone(u){const p=progOf(u.id);for(let k=0;k<nSteps(u);k++)if(!p[k])return k;return -1}
const WHY_REV='🔁 Ôn 6 câu Toán các tuần trước';
function whyOf(u,i){const s=subOf(u),st=(stepsOf(u)[i]||{}).t||'';return s==='toan'?'🔢 Toán: '+u.title+(nSteps(u)>1&&st?' · '+st:''):s==='tv'?'📖 Tiếng Việt: '+u.title.split(' · ')[0]+' · '+st:'🇬🇧 Tiếng Anh: '+(u.lb||'Unit')+' '+u.no+' · '+st}
/* bài ở lớp hôm nay bố mẹ chọn, mỗi môn một bài: X().plan.v={d,u,tv,en} (u là Toán, giữ tên cũ). Chỉ nhận bài học, không nhận đề (22q) */
const CL_K={toan:'u',tv:'tv',en:'en'},clOk=u=>!!u&&!u.test&&!u.custom&&!u.pilot&&(u.grp||'lop')==='lop';
const clName=u=>SUBJ[subOf(u)].name+': '+(subOf(u)==='en'&&!u.kind?'Unit '+u.no+' · ':'')+u.title;
function clPick(s){const v=X().plan&&X().plan.v,u=v&&v.d===dayStr()&&v[CL_K[s]]?uById(v[CL_K[s]]):null;return clOk(u)&&subOf(u)===s?u:null}
/* việc của bài đã chọn: chặng chưa học kế tiếp; đã đủ sao thì làm lại chặng luyện (re). more: chỉ lấy khi còn chặng chưa học */
function clItems(s,more){const u=clPick(s);if(!u)return[];const S=stepsOf(u),mk=(i,o)=>Object.assign({s,u:u.id,i,cl:1,why:whyOf(u,i)+' (bài ở lớp hôm nay)'},o),k=firstUndone(u);
 if(k<0)return more?[]:[mk(Math.max(0,S.findIndex(x=>!/^(tlearn|learn|say|game|vstory)$/.test(x.k))),{re:1})];
 /* học bài mới xong thì luyện tập luôn trong buổi (22d) */
 return S[k].k==='tlearn'&&S[k+1]&&S[k+1].k==='tpractice'&&!(prog[u.id]||[])[k+1]?[mk(k),mk(k+1,{why:whyOf(u,k+1)})]:[mk(k)]}
/* dựng lại kế hoạch giữa ngày: giữ việc đã xong, không giao lại bài ở lớp con vừa luyện */
const lrn=o=>{const u=uById(o.u);return !!u&&(stepsOf(u)[o.i]||{}).k==='tlearn'};
function planKeep(old,L){return old.concat(L.filter(x=>!old.some(o=>planKey(o)===planKey(x)||x.cl&&o.u===x.u&&(x.re||o.cl&&!lrn(o)))))}
/* nt=1 (mùa ôn thi): bỏ các đề, chỉ lấy bài học kì 1; đề do examPlan chia. more=1 (Học tiếp): bài ở lớp đã đủ sao thì tự chọn bài khác */
/* chặng trượt (26a): cb_tr = {'bài:chặng': {n số ngày trượt, d ngày gần nhất}}. Hôm trước vừa trượt thì hôm nay ưu tiên việc khác; trượt từ 2 ngày thì cho học bài mới, một tuần sau thử lại. Không còn việc khác thì vẫn giao */
function truotGhi(id,i){if(role()==='parent')return;const T=LS('cb_tr',{}),k=id+':'+i,d=dNo(Date.now()),x=T[k]||{n:0,d:0};if(x.d!==d)T[k]={n:x.n+1,d};LW('cb_tr',T)}
function truotXoa(id,i){const T=LS('cb_tr',{});if(T[id+':'+i]){delete T[id+':'+i];LW('cb_tr',T)}}
const tamNghi=(u,i)=>{const x=LS('cb_tr',{})[u.id+':'+i];if(!x)return false;const c=dNo(Date.now())-x.d;return c<=1||x.n>=2&&c<7},uNghi=u=>tamNghi(u,firstUndone(u));
/* đề con đã bấm "Để mai làm" mà hôm nay không đủ giờ: không tự mời lại */
const deMai=x=>!!(PSKIP[planKey(x)]&&x.u&&uById(x.u)&&!exFit(uById(x.u)));
/* Tiếng Việt (26a): mỗi ngày một chặng nên xếp chặng quan trọng lên trước; chặng lạ thì theo thứ tự cũ */
const TV_UT=['vlv','vtc','vgap','vstory','vlisten','vorder'];
function tvNext(u){const p=progOf(u.id),r=s=>{const k=TV_UT.indexOf(s.k);return k<0?9:k},h=k=>r(S[k])+(tamNghi(u,k)?20:0),S=stepsOf(u);let b=-1;S.forEach((s,k)=>{if(!p[k]&&(b<0||h(k)<h(b)))b=k});return b}
/* Đọc hiểu, Từ và câu của các tuần trước còn thiếu: mỗi ngày bù một chặng, tuần gần nhất trước */
function tvBu(w,tru){for(const u of (ALL.tv||[]).filter(u=>u.weeks&&u.baseSteps&&u.id!==tru&&u.weeks[0]<w&&u.weeks[0]>=(w>18?19:1)).sort((a,b)=>b.weeks[0]-a.weeks[0])){const k=tvNext(u);if(k>=0&&/^(vlv|vtc)$/.test(stepsOf(u)[k].k))return{s:'tv',u:u.id,i:k,why:whyOf(u,k)}}return null}
/* Tiếng Anh theo tuần học (26a): mùa thi chỉ ôn Unit 1–8; ngày thường vượt trường nhiều nhất 1 Unit, trừ khi con bấm Học tiếp. Hết bài mới thì làm lại chặng điểm thấp nhất */
const enMax=(w,more)=>exOn()&&exLeft('en')>=0?8:more?99:Math.min(16,(w<=18?Math.ceil(w/18*8):8+Math.ceil((w-18)/17*8))+1);
function enItem(w,nt,more){const M=enMax(w,more),no=u=>u.from?Math.max(...u.from.map(x=>+x.slice(1)||0)):+u.no||0,E=(ALL.en||[]).filter(u=>(u.grp||'lop')==='lop'&&(u.test||no(u)<=M)),f=(L=>L.filter(u=>!uNghi(u)).concat(L.filter(uNghi)))(E.filter(u=>firstUndone(u)>=0)),e=!nt&&f.find(u=>u.test&&(u.weeks||[]).includes(w))||f.find(u=>!u.test);
 if(e)return{s:'en',u:e.id,i:firstUndone(e),why:whyOf(e,firstUndone(e))};if(more)return null;const B=LS('shushi_bdg',{}),L=E.filter(u=>!u.test).flatMap(u=>stepsOf(u).map((s,i)=>({u,i,k:s.k}))).filter(x=>/^(pick|letter|rpick|rans|rsto|rspell)$/.test(x.k)).map(x=>Object.assign(x,{d:+B[x.u.id+':'+x.i]||0})).sort((a,b)=>a.d-b.d);if(!L.length)return null;
 const m=L.filter(x=>x.d===L[0].d),x=m[dNo(Date.now())%m.length];return{s:'en',u:x.u.id,i:x.i,re:1,why:whyOf(x.u,x.i)}}
/* mỗi tuần một bài viết ra vở (26c, bố mẹ đồng ý 26/12): từ thứ sáu tới chủ nhật, thay việc bù Tiếng Việt hôm đó. Mùa ôn thi đã có bài viết trong lịch đề; kiểm tra tháng, nghỉ Tết thì thôi */
function vietTuan(w){if(![5,6,0].includes(new Date().getDay())||tetTuan().includes(monday(Date.now())))return null;const u=(ALL.tv||[]).find(u=>u.lt==='Luyện viết'&&(u.weeks||[]).includes(w)&&firstUndone(u)>=0);return u&&exFit(u)?{s:'tv',u:u.id,i:0,why:'✍️ Bài viết tuần này: '+u.title}:null}
function buildPlan(nt,more){const T=(ALL.toan||[]).filter(u=>nt?!u.test:!u.test||u.weeks),w=nt?Math.min(wkNow(),18):wkNow(),it=[],C={};PV_SUB.forEach(s=>C[s]=clItems(s,more));
 let tu=null;
 if(C.toan.length)it.push(...C.toan);else{const W=T.filter(u=>(u.weeks||[]).includes(w));const ma=u=>firstUndone(u)>=0&&!uNghi(u);tu=W.find(u=>!u.test&&ma(u))||W.find(ma)||T.find(u=>!u.test&&(u.weeks||[99])[0]<=w&&ma(u))||W.find(u=>!u.test&&firstUndone(u)>=0)||W.find(u=>firstUndone(u)>=0)||T.find(u=>!u.test&&(u.weeks||[99])[0]<=w&&firstUndone(u)>=0)||null}
 if(tu&&firstUndone(tu)<0)tu=null;
 if(tu){const k=firstUndone(tu);it.push({s:'toan',u:tu.id,i:k,why:whyOf(tu,k)});
  /* học bài mới xong thì luyện tập luôn trong buổi (22d) */
  const S2=stepsOf(tu);if(S2[k].k==='tlearn'&&S2[k+1]&&S2[k+1].k==='tpractice'&&!(prog[tu.id]||[])[k+1])it.push({s:'toan',u:tu.id,i:k+1,why:whyOf(tu,k+1)})}
 const kt=nt||more?null:ktPlan(1);/* kiểm tra tháng đứng đầu, thay các việc ôn trong ngày (23c) */if(kt)it.unshift(kt);const old=T.filter(u=>!u.test&&(u.weeks||[]).some(x=>x<w&&x>=w-4)&&u.gen);const lk=nt||more||kt||ktToday()?null:loiPick();if(kt);else if(lk)it.push(lk);else if(old.length&&!loiDone())it.push({s:'toan',rev:1,why:WHY_REV});
 const nh=nt||more||kt||ktToday()?null:nhPick();if(nh)it.push(nh);
 if(C.tv.length)it.push(...C.tv);else{const V=(ALL.tv||[]).filter(u=>u.weeks&&u.lt!=='Luyện viết'&&!(nt&&u.test)),v=V.find(u=>u.weeks.includes(w)&&firstUndone(u)>=0)||V.slice().reverse().find(u=>u.weeks[0]<w&&u.weeks[0]>=w-3&&firstUndone(u)>=0);if(v)it.push({s:'tv',u:v.id,i:tvNext(v),why:whyOf(v,tvNext(v))});const bu=kt?null:!nt&&!more&&vietTuan(w)||tvBu(w,v&&v.id);if(bu)it.push(bu)}
 if(C.en.length)it.push(...C.en);else{const e=enItem(w,nt,more);if(e)it.push(e)}
 return it}
/* kế hoạch dựng lại giữa ngày: Tiếng Việt đã làm một việc thì giữ đúng việc còn lại của sáng nay, không mất, không thêm (26a) */
function tvGiu(cu,L){const A=cu.filter(x=>x.s==='tv'&&x.u&&!x.as&&!x.cl&&!x.ex);if(clPick('tv')||!A.some(x=>x.ok))return L;return L.filter(x=>x.s!=='tv'||x.cl||x.ex).concat(A.filter(x=>!x.ok))}
function getPlan(){const d=dayStr(),cl=PV_SUB.map(s=>(clPick(s)||{id:''}).id),src=wkNow()+'|'+cl[0]+'|tv'+(cl[1]||cl[2]?'|c'+cl[1]+','+cl[2]:'')+(exOn()?'|x'+exKey():'')+(ktCfg().d===ktD()?'|k':'');let P=LS('shushi_plan',null);
 if(!P||P.d!==d||P.src!==src||!P.items.length){/* đổi giữa ngày: giữ mọi việc đã xong; đã học rồi thì hôm nay không ra đề mới, đề đang chờ thì vẫn giữ */const same=P&&P.d===d,old=same?P.items.filter(x=>x.ok):[],ex0=same&&P.items.some(x=>x.ex&&!x.ok);if(exOn()){P={d,src,items:planKeep(old,tvGiu(same?P.items:[],examPlan(old.length>0&&!ex0)))};if(exReady)LW('shushi_plan',P)}else{/* môn đã học xong phần hôm nay thì không giao thêm, trừ bài bố mẹ vừa chọn */const hs=x=>!x.cl&&!x.nh&&!x.kt&&old.some(o=>!o.nh&&o.s===x.s&&!o.rev===!x.rev&&(o.u!==x.u||!lrn(o)));P={d,src,items:planKeep(old,tvGiu(same?P.items:[],buildPlan().filter(x=>!hs(x))))};LW('shushi_plan',P)}}if(P.items.some(x=>x.kt&&!x.ok)&&!ktToday()&&!ktDue())ktBo(P);/* bố mẹ bỏ giao hoặc tắt */P.items.forEach(x=>{if(x.u&&!x.as&&!x.re&&(prog[x.u]||[])[x.i]||x.kt&&ktToday())x.ok=1});
 if(P.items.some(x=>x.ex&&!x.ok)){const H=histOf();P.items.forEach(x=>{if(x.ex&&H.some(e=>e.i===x.u&&dayStr(e.t)===d))x.ok=1})}
 /* bài bố mẹ giao thêm đứng đầu kế hoạch, không thay bài app tự giao; làm lần lượt các chặng tới khi xong */
 const G=gvList().filter(x=>x.u||x.v).map(x=>{const n=x.u?nSteps(x.u):1,i=x.u?(firstUndone(x.u)>=0?firstUndone(x.u):n-1):-1;return x.v?{s:'toan',as:x.id,mv:1,i:-1,ok:x.ok?1:0,why:'🎯 Bố mẹ giao: '+gvName(x)}:{s:subOf(x.u),as:x.id,u:x.id,i,ok:x.ok?1:0,why:'🎯 Bố mẹ giao: '+x.u.title+(n>1&&!x.ok?' · '+stepsOf(x.u)[i].t:'')}}).filter(x=>!x.ok||(gvList().find(y=>y.id===x.as)||{}).at>=secNow()-86400);
 {const T=gvUT(gvList()).map(x=>x.id),r=g=>g.ok?-1:T.indexOf(g.as);G.sort((a,b)=>r(a)-r(b))}/* cùng thứ tự ưu tiên với trang nhiệm vụ (25c) */
 const gT=G.some(g=>!g.ok&&(g.mv||(uById(g.u)||{}).test||(uById(g.u)||{}).custom)),base=P.items.filter(x=>!x.as&&(x.ok||!((x.ex||x.lk||x.kt&&ktDue()<2)&&gT)&&!G.some(g=>g.u&&g.u===x.u)));/* bố mẹ đang giao đề thì đề tự động nhường */
 P=Object.assign({},P,{items:G.concat(base)});
 if(role()!=='parent'&&fam&&P.items.length){/* máy chủ nhận tối đa 300 ký tự: dài quá thì gộp bớt bài bố mẹ giao thành n:<số bài>, giữ đủ bài app giao */const z=x=>[x.mv?'v':x.as?'a':x.lk?'l':x.kt?'k':x.nh?'h':x.rev?'r':/^(📝|💪)/u.test(x.why)?'x':'u',x.as||x.lk||x.u||'',x.i==null?'':x.i,x.ok?1:0].join(':'),a=P.items.filter(x=>x.as).map(z),b=P.items.filter(x=>!x.as).map(z);let k=a.length,sg;do sg=a.slice(0,k).concat(k<a.length?['n:'+(a.length-k)]:[],b).join(',');while(sg.length>250&&k-->0);const o=X().tp&&X().tp.v;if(!o||o.d!==d||o.s!==sg)setX('tp',{d,s:sg})}
 return P}
const planKey=t=>t.as?'a'+t.as:t.lk?'lk'+t.lk:t.kt?'kt':t.nh?'nh':t.rev?'rev':(t.re?'re':'')+t.u+':'+t.i;
function planMark(i){const P=getPlan(),t=P.items.find(x=>planKey(x)===PLAN.key);if(!t)return false;if(t.as)return t.mv?i<0:!!(cur&&t.u===cur.id);if(t.rev?i<0:(cur&&t.u===cur.id&&t.i===i)){t.ok=1;planSave(P);return true}return false}
function planSave(P){LW('shushi_plan',Object.assign({},P,{items:P.items.filter(x=>!x.as)}))}
/* danh sách của con: có bài bố mẹ giao thì chia hai nhóm; chỉ đổi cách hiện, thứ tự làm vẫn theo getPlan (22r) */
function tdKid(L){const li=x=>`<li class="${x.ok?'ok':x.as?'viec':''}"${x.as&&!x.ok?` role="button" tabindex="0" data-viec="${esc(planKey(x))}"`:''}>${x.ok?'✅':'⬜'} <span>${esc(x.as?x.why.replace(/^🎯 Bố mẹ giao: /u,''):x.why)}</span></li>`,G=L.filter(x=>x.as),B=L.filter(x=>!x.as),h=(t,A)=>`<h3 class="tdg">${t} <small>${A.filter(x=>x.ok).length}/${A.length}</small></h3>`;if(!G.length)return `<ol>${B.map(li).join('')}</ol>`;
 const show=G.length>5?G.filter(x=>!x.ok).concat(G.filter(x=>x.ok)).slice(0,5):G;
 return h('🎯 Bố mẹ giao',G)+`<ol>${show.map(li).join('')}</ol>${G.length>5?`<small class="tdmore">… và ${G.length-5} bài nữa</small>`:''}`+(B.length?h('📅 Bài hôm nay',B)+`<ol>${B.map(li).join('')}</ol>`:'')}
let pdevAll=false;/* máy bố mẹ: ẩn phần học của con, bấm nút mới hiện */
function renderToday(){const el=$('#today');if(!el)return;if(!(ALL.toan||[]).length&&!(ALL.en||[]).length){el.innerHTML='';return}
 $('#home').classList.toggle('pdev',role()==='parent'&&!pdevAll);wkUpd();nhacDraw();
 if(role()==='parent'){el.innerHTML='<h2>👨‍👩‍👧 Máy của bố mẹ</h2><small>Máy này chỉ để theo dõi, không tính sao cho bé.</small><button class="big" id="tdWatch">📊 Xem bài con làm</button><button class="ghost" id="tdAll">'+(pdevAll?'Ẩn các bài học của con':'📚 Xem các bài học của con')+'</button>';$('#tdWatch').onclick=()=>parentSum();$('#tdAll').onclick=()=>{pdevAll=!pdevAll;renderToday()};return}
 const P=getPlan(),n=P.items.filter(x=>x.ok).length,N=P.items.length,all=N&&n>=N,more=all?nextMore():null,de=laDe(P.items.find(x=>!x.ok&&!PSKIP[planKey(x)])||P.items.find(x=>!x.ok)),notice=LS('shushi_kid_notice',null);
 const assigned=notice&&notice.kind==='plan'?(notice.us||[]).map(uById).filter(Boolean).map(clName).join('; '):'',customAssigned=notice&&notice.kind==='custom'&&notice.unitId?Object.values(ALL).flat().find(u=>u.id===notice.unitId):null,sc=(X().screen&&X().screen.v)||{},assignedCount=(sc.items||[]).length;
 const ntTitle=notice&&notice.kind==='custom'?'Bố mẹ vừa giao bài kiểm tra riêng!':notice&&notice.kind==='plan'?'Bố mẹ vừa giao bài học mới!':notice&&notice.kind==='screen'?'Bố mẹ vừa giao nhiệm vụ học tập!':'Bố mẹ vừa cập nhật chương trình học!';
 const ntDesc=notice&&notice.kind==='custom'?(customAssigned?'Bài mới: '+customAssigned.title+' · '+(customAssigned.questions||[]).length+' câu.':'Con có một bài kiểm tra riêng mới.'):notice&&notice.kind==='plan'?(assigned?'Bài mới: '+assigned+'.':'Con có bài mới trong chương trình học.'):notice&&notice.kind==='screen'?(scMode(sc)==='tests'?'Hôm nay con chỉ cần hoàn thành các bài kiểm tra được giao.':gvList(sc).some(x=>!x.ok)?'Bài mới: '+gvList(sc).filter(x=>!x.ok).slice(0,3).map(gvName).join(', ')+'.':'Bố mẹ đã cập nhật bài học cho con.'):'Chương trình học đã được cập nhật. Tuần học hiện tại: '+wkNow()+'.';
 const ntHtml=(notice?'<section id="kidNotice" role="status" aria-live="polite"><b>🔔 '+esc(ntTitle)+'</b><p>'+esc(ntDesc)+'</p><div class="knActions"><button class="big" id="kidNoticeGo">'+(notice.kind==='custom'?'▶ Làm bài ngay':notice.kind==='screen'?'▶ Làm ngay':'▶ Học ngay')+'</button><button class="ghost" id="kidNoticeLater">Để sau</button></div></section>':'')+esKid();
 el.innerHTML=ntHtml+`<div id="todayPlan"><h2>${all?'🎉 Con xong bài hôm nay rồi!':P.items.some(x=>x.as)?'📋 Việc của con hôm nay':'📅 Bài hôm nay'}</h2><small>Tuần học ${wkNow()} · ${n}/${N} việc</small><div class="meter"><i style="width:${N?Math.round(n/N*100):0}%"></i></div>${tdKid(P.items)}${N?`<button class="big" id="tdGo" ${all?'data-xong="1"':de?'data-de="1"':''}>${more?'▶ Học tiếp: '+esc(more.why.replace(/^\S+ /,'')):all?'🔁 Học thêm: ôn lại':de?'📝 Làm đề bố mẹ giao':n?'▶ Học tiếp':'▶ Bắt đầu học'}</button>${more?'<button class="ghost" id="tdRev">🔁 Ôn lại</button>':''}`:'<small>Chưa có bài cho tuần này. Con chọn bài ở dưới nhé.</small>'}</div>`;
 applyKidScreenSettings();
 const go=$('#kidNoticeGo'),later=$('#kidNoticeLater');
 if(go)go.onclick=()=>{LW('shushi_kid_notice',null);renderToday();if(notice.kind==='custom'){const u=Object.values(ALL).flat().find(x=>x.id===notice.unitId);if(u){sub=subOf(u);DATA=ALL[sub]||[];cur=u;play(0)}else renderMap()}else if(notice.kind==='screen'&&scMode((X().screen&&X().screen.v)||{})==='tests'){renderMap()}else runPlan()};
 if(later)later.onclick=()=>{const seen=LS('shushi_kid_notice_seen',{});seen[notice.id]=1;LW('shushi_kid_notice_seen',seen);LW('shushi_kid_notice',null);renderToday()};
 {const b=$('#esSeen');if(b)b.onclick=()=>{LW('cb_es',esAll().map(x=>x.st!=null?Object.assign(x,{seen:1}):x));renderToday()};el.querySelectorAll('[data-soat]').forEach(b=>b.onclick=()=>esSoat(b.dataset.soat));el.querySelectorAll('[data-lai]').forEach(b=>b.onclick=()=>esLai(b.dataset.lai))}
 el.querySelectorAll('[data-viec]').forEach(b=>{b.onclick=()=>runPlan(b.dataset.viec);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}}});
 if($('#tdGo'))$('#tdGo').onclick=()=>more?goMore(more):all?review():runPlan();if($('#tdRev'))$('#tdRev').onclick=review}
/* Xong Bài hôm nay: chặng mới kế tiếp theo đúng cách chọn của buildPlan, KHÔNG ghi vào kế hoạch ngày (22f) */
function nextMore(){if(overLimit())return null;const L=buildPlan(exOn(),1).filter(x=>x.u);return L.find(x=>!PSKIP[planKey(x)])||null}
function goMore(t){const u=uById(t.u);if(!u)return show('home');PLAN=null;closeModal();sub=subOf(u);DATA=ALL[sub];cur=u;play(t.i)}
/* đề bố mẹ giao (đề kiểm tra, đề riêng, đề luyện) chưa làm; con đã bấm "Để sau" thì không mời lại (25b) */
const laDe=x=>{if(!x||!x.as)return false;const u=x.u&&uById(x.u);return !!(x.mv||u&&(u.test||u.custom)&&u.lt!=='Luyện viết')};
const deCho=()=>{if(role()==='parent'||overLimit())return null;const moi=scMode((X().screen&&X().screen.v)||{})==='selected';
 return gvUT(gvList()).find(x=>{if(PSKIP['a'+x.id]||PSKIP[x.id+':0'])return false;const d=laDe({as:x.id,mv:x.v,u:x.u&&x.u.id});return d?!!x.v||exFit(x.u):moi})||null};/* chỉ ĐỀ mới xét giờ học còn lại; bài học thường làm từng chặng nên luôn mời được */
function runPlan(key){if(exOn()&&!exReady){toast('Đang tải đề, con chờ một chút nhé.');return show('home')}const P=getPlan(),kk=key?P.items.findIndex(x=>!x.ok&&planKey(x)===key):-1,k0=kk>=0?kk:P.items.findIndex(x=>!x.ok&&!PSKIP[planKey(x)]),k1=P.items.findIndex(x=>!x.ok&&!deMai(x)),k=k0>=0?k0:k1>=0?k1:P.items.findIndex(x=>!x.ok);if(k<0){PLAN=null;return show('home')}const t=P.items[k];
 if(t.ex&&uById(t.u)&&!exFit(uById(t.u))){/* không đủ giờ làm trọn đề: để hôm khác, hôm nay ôn bài */toast('Hôm nay không đủ giờ làm trọn đề. Con ôn bài trước, đề để hôm khác nhé.');const Q=LS('shushi_plan',P),ok=Q.items.filter(x=>x.ok);Q.items=planKeep(ok,examPlan(1));LW('shushi_plan',Q);return runPlan()}
 PLAN={k,key:planKey(t)};
 if(t.mv){openMathVariant(t.as);const b=$('#btnBack').onclick;$('#btnBack').onclick=e=>{if(!QZ)PLAN=null;b&&b(e)};return}
 if(t.kt){if(ktFit())return ktGo();/* sắp hết giờ học: để ngày mai */toast('Hôm nay sắp hết giờ. Bài kiểm tra tháng để hôm khác nhé.');ktBo(LS('shushi_plan',P));return runPlan()}
 if(t.lk)return loiGo(t);
 if(t.nh)return nhGo();
 if(t.rev){const w=wkNow(),T=(ALL.toan||[]).filter(u=>!u.test&&u.gen&&(u.weeks||[]).some(x=>x<w&&x>=w-4)),g=mPick(T.flatMap(u=>u.gen).map(x=>'t:'+x),6).map(x=>x.slice(2));
  sub='toan';DATA=ALL.toan;cur=null;$('#playTitle').textContent='🔁 Ôn tuần trước';show('playView');QZ=0;$('#btnBack').onclick=()=>askLeave(()=>{PLAN=null;show('home')});
  return tquiz(-1,g.map(x=>{const q=G[x]();q.g=x;q.say=q.say||sayM(q.q);q.lang='vi';return q}))}
 const u=Object.values(ALL).flat().find(x=>x.id===t.u);if(!u){t.ok=1;planSave(P);return runPlan()}
 sub=subOf(u);DATA=ALL[sub];cur=u;play(Math.min(t.i,nSteps(u)-1));const bb=$('#btnBack').onclick;$('#btnBack').onclick=e=>{if(!QZ)PLAN=null;bb&&bb(e)}}
function logAns(q,got,ok,hn){QZ=1;if(role()==='parent')return;if(ACC&&cur&&ACC.u===cur.id&&ACC.ten==null&&q.type!=='essay'){ACC.n++;if(ok)ACC.ok++}const e={t:Date.now(),u:cur?cur.id:'on',k:($('#playTitle').textContent||'').slice(0,24),g:String(q.g||'').slice(0,14),q:String(q.lq||q.q||'').slice(0,70),a:String(got==null?'':got).slice(0,16),r:String(q.ans==null?'':q.ans).slice(0,16),ok:ok?1:0,h:hn?1:0,ms:Math.min(6e5,Date.now()-qT0)};if(q.type==='essay')e.essay=String(got==null?'':got).slice(0,2000);if(q.type==='essay')e.es=1;/* tự luận chờ bố mẹ chấm: không tính đúng/sai */
 const P=scrPack(q);if(P&&P.c)e.c=P.c;if(P&&P.d)saveDraw(e.t+e.u,P.d);if(!e.es){if(q.tn)tnAdd(q,ok,e.ms);else mAdd(mKey(q),ok,hn);
 const Q=LS('shushi_log',[]);Q.push(e);LW('shushi_log',Q.slice(-1500))}const A=LS('shushi_alog',[]);A.push(e);LW('shushi_alog',A.slice(-1500));
 if(!ok&&q.g){const E=LS('shushi_err',{});E[q.g]=(E[q.g]||0)+1;LW('shushi_err',E)}
 if(Date.now()-lastSend>8000)sync(1);else sync()}
