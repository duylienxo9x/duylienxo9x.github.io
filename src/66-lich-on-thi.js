/* ---------- Lịch ôn thi học kì 1 tự động ----------
 X().ex = {d:'2027-01-11', s:{tv:'...'}, off:1} (nhỏ, đi trong x). Không lưu cả lịch: mỗi ngày máy con chọn việc theo ngày thi, đề đã làm và bài còn yếu;
 lịch bên bố mẹ (exRows) là dự kiến, tính bằng cùng hàm exPick. Từ 28 ngày trước ngày thi đến hết ngày thi cuối; ngoài khoảng đó Bài hôm nay như cũ. */
const EX_D='2027-01-11',EX_L={/* đề Toán ít câu chưa học và ít câu nâng cao ra trước */toan:'01 05 11 15 17 18 10 14 16 03 07 08 09 13 19 02 04 06 12 20'.split(' ').map(x=>'tx'+x).concat(['t17','t18','t19','t20','t21']),tv:['vk1','vw1','vk2','vw2','vk3','vw3','vw4'],en:['ke1','ke2']},EX_W={toan:.5,tv:.3,en:.2};
let exReady=0;/* bộ đề de-hk1.json đã tải xong (hoặc tải lỗi) */
const exCfg=()=>(X().ex&&X().ex.v)||{},exOk=v=>/^20\d\d-\d\d-\d\d$/.test(v||''),exDate=s=>{const c=exCfg(),v=(s&&c.s&&exOk(c.s[s])&&c.s[s])||(exOk(c.d)?c.d:EX_D),a=v.split('-');return new Date(+a[0],a[1]-1,+a[2])};
const dNo=t=>{const d=new Date(t);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)},exLeft=(s,t)=>dNo(exDate(s))-dNo(t||Date.now());
const exOn=t=>{if(exCfg().off)return false;const L=PV_SUB.map(s=>exLeft(s,t));return Math.max(...L)>=0&&Math.min(...L)<=28};
const exKey=()=>PV_SUB.map(s=>dNo(exDate(s))).join('.');
const exMin=u=>+u.timeLimit||({w:20,k:30}[u.id[0]==='v'?u.id[1]:'']||(u.id[0]==='k'?15:25));
/* còn đủ giờ làm trọn đề trước khi khoá (đang làm thì được thêm 5 phút); lockAt 0 = không khoá */
const exFit=u=>role()==='parent'||!lockAt()||minsToday()+exMin(u)<=lockAt()+5;
/* các đề đã làm: {id: ngày gần nhất}, lần gần nhất và điểm gần nhất từng môn (tính cả đề bố mẹ giao) */
function exHist(){const o={dn:{},last:{},sc:{},n:{toan:0,tv:0,en:0}},put=(id,t,sc)=>{const u=uById(id);if(!u||!u.test&&!u.custom)return;const s=subOf(u),d=dNo(t);if(d>=(o.last[s]||0)){o.last[s]=d;if(sc!=null)o.sc[s]=sc}if(!o.dn[id])o.n[s]++;o.dn[id]=Math.max(o.dn[id]||0,d)};
 histOf().forEach(e=>put(e.i,e.t,e.s));esAll().slice().sort((a,b)=>a.c-b.c).forEach(e=>put(e.u,+e.c));PV_SUB.forEach(s=>EX_L[s].forEach(id=>{if(!o.dn[id]&&(prog[id]||[])[0]){o.dn[id]=1;o.n[s]++}}));return o}
/* chọn đề cho một ngày: cách ngày một đề, không ra đề sát ngày thi; giữ tỉ lệ EX_W giữa ba môn, môn điểm thấp được tăng phần */
function exPick(H,t){const d=dNo(t),lk=+TL().l;if(Math.max(0,...Object.values(H.last))>d-2)return null;let best=null,bv=-1e9;const cn=s=>Object.keys(H.dn).filter(id=>subOf({id})===s&&H.dn[id]>=dNo(exDate(s))-28).length,N=cn('toan')+cn('tv')+cn('en')+1;
 PV_SUB.forEach(s=>{const n=exLeft(s,t);if(n<2||n>(s==='en'?14:28))return;const u=EX_L[s].filter(id=>!H.dn[id]).map(uById).find(u=>u&&(!lk||exMin(u)<=lk+5));if(!u)return;
  const sc=H.sc[s],v=N*EX_W[s]*(sc==null?1:sc<5?1.4:sc<7?1.2:1)-cn(s);if(v>bv){bv=v;best=u}});return best}
/* câu sai trong đề thi thuộc bài nào của lớp (đề Word không ghi dạng câu nên nhận theo lời đề) */
function exTopic(e){const q=String(e.q||''),u=e.u||'';
 if(u[0]==='k')return (ALL.en||[]).find(x=>/^u[1-8]$/.test(x.id)&&x.words.some(w=>w.pic===e.r||w.vi.toLowerCase()===String(e.r).toLowerCase()||(' '+String(e.r).toLowerCase()).includes(' '+w.en)))||null;
 if(u.slice(0,2)!=='tx')return null;let id=/đồng hồ|mấy giờ/i.test(q)?'t12':/tháng|tuần này/i.test(q)?'t82':/tam giác|tứ giác|gấp khúc/i.test(q)?'t11':/ki-lô-gam|\d kg|lít/i.test(q)?'t7':/liền trước|liền sau|\d chục và|hàng chục|hàng đơn vị/i.test(q)?'t1':/được gọi là/i.test(q)?'t2':'';
 if(!id){let m=q.match(/^[^?]*?(\d+) ([+\-−]) (\d+)/),a,b,op;if(m){a=+m[1];b=+m[3];op=m[2]==='+'}else if(m=q.match(/(Tổng|Hiệu) của (\d+) và (\d+)/i)){a=+m[2];b=+m[3];op=/tổng/i.test(m[1])}
  if(m)id=op?(a%10+b%10>9?'t8':'t3'):(a%10<b%10?'t9':'t3')}return id?uById(id):null}
/* bài học kì 1 con còn yếu, yếu nhất đứng trước: chưa nắm vững, cần ôn lại, sai trong đề thi, đang hình thành */
function exWeak(){const {A,S}=psAll(),now=Date.now(),R={},hk=u=>!u.test&&!u.custom&&!u.lvls&&(u.id[0]==='t'||u.id[0]==='v'?(u.grp||'lop')==='lop'&&((u.weeks||[])[0]||99)<=18:/^u[1-8]$/.test(u.id)),get=u=>R[u.id]=R[u.id]||{u,v:0,er:0,last:0};
 S.filter(x=>hk(x.u)).forEach(x=>{const r=get(x.u);r.last=x.d.last;r.v={cn:4,ol:3,ht:1}[x.d.st]||0;if(r.v)r.v+=1-(x.d.P||0)});
 A.filter(e=>!e.ok&&e.t>now-14*864e5).forEach(e=>{const u=exTopic(e);if(!u||!hk(u))return;const r=get(u);if(e.t>r.last)r.er++});
 return Object.values(R).map(r=>{if(r.er)r.v=Math.max(r.v,1.5)+Math.min(r.er,3)*.4;if(r.last&&dNo(r.last)>=dNo(now)-1)r.v-=1;return r}).filter(r=>r.v>.5&&dNo(r.last||1)!==dNo(now)).sort((a,b)=>b.v-a.v).map(r=>{const W=A.filter(e=>!e.ok&&e.u===r.u.id).slice(-12),ST=stepsOf(r.u).map((s,k)=>({k,s})).filter(x=>!/^(tlearn|learn|say|game|vstory)$/.test(x.s.k)),c=x=>W.filter(e=>e.k===(x.s.ic+' '+x.s.t).slice(0,24)).length;
  r.i=subOf(r.u)==='toan'?1:(ST.sort((a,b)=>c(b)-c(a))[0]||{k:0}).k;return r})}
const exWhy=(u,i)=>{const n={toan:'Toán',tv:'Tiếng Việt',en:'Tiếng Anh'}[subOf(u)];return u.test||u.custom?'📝 '+(/Tiếng/.test(u.title)?'':n+': ')+u.title:'💪 Ôn thi '+n+': '+u.title.split(' · ')[0]+' · '+((stepsOf(u)[i]||{}).t||'')};
/* việc của hôm nay trong mùa ôn thi; noEx: hôm nay không ra đề */
function examPlan(noEx){const H=exHist(),mk=(u,i,o)=>Object.assign({s:subOf(u),u:u.id,i,why:exWhy(u,i)},(prog[u.id]||[])[i]?{re:1}:{},o),B=buildPlan(1),cap=(role()==='parent'?+TL().l:lockAt()?lockAt()-minsToday():0)||45;let left=cap-5;
 const out=[],add=L=>{L=L.filter(Boolean);if(L.length&&left>=5*L.length){out.push(...L);left-=5*L.length}},e=noEx?null:exPick(H,Date.now()),cl=B.filter(x=>x.cl),of=s=>B.filter(x=>x.s===s&&!x.rev&&!x.cl),rev=B.filter(x=>x.rev);
 if(e&&exFit(e)){out.push(mk(e,0,{ex:1}));left=cap-5-exMin(e)-5*cl.length;out.push(...cl);/* bài ở lớp bố mẹ chọn luôn có mặt, đứng sau đề */PV_SUB.filter(s=>s!==subOf(e)).forEach(s=>add(of(s)));return out}
 const near=PV_SUB.filter(s=>exLeft(s)>=0).sort((a,b)=>exLeft(a)-exLeft(b)),light=near.length&&exLeft(near[0])<=1,W=exWeak().filter(r=>(light?exLeft(subOf(r.u))===exLeft(near[0]):exLeft(subOf(r.u))>=0)&&!B.some(x=>x.u===r.u.id)),a=W[0],b=a&&(W.find(r=>subOf(r.u)!==subOf(a.u))||W[1]),it=r=>[r&&mk(r.u,r.i)];
 out.push(...cl);left-=5*cl.length;add(it(a));if(!light){add(of('toan'));add(of('tv'));add(of('en'))}add(it(b));if(![a,b].some(r=>r&&subOf(r.u)==='toan'))add(rev);return out.length?out:rev}
/* lịch dự kiến cho bố mẹ xem */
const exToday=()=>{const t=X().tp&&X().tp.v;if(role()==='parent'&&t&&t.d===dayStr()&&t.s){const x=t.s.split(',').map(z=>z.split(':')).find(z=>z[0]==='x'&&(uById(z[1])||{}).test);return x?uById(x[1]):null}const x=getPlan().items.find(x=>x.ex);return x?uById(x.u):null};
const exGiven=()=>gvList().filter(x=>!x.ok&&(x.v||x.u&&(x.u.test||x.u.custom)));
function exRows(){const H=exHist(),R=[],d0=new Date();d0.setHours(12,0,0,0);const n=Math.max(...PV_SUB.map(s=>exLeft(s))),t0=dNo(d0),dn=Object.keys(H.dn).filter(id=>H.dn[id]===t0).map(uById);
 exGiven().forEach(x=>{if(x.u)H.dn[x.u.id]=t0;H.last[x.u?subOf(x.u):'toan']=t0});/* đề bố mẹ đã giao: không xếp lại vào ngày sau */
 for(let k=0;k<=n;k++){const d=new Date(d0);d.setDate(d.getDate()+k);const T=PV_SUB.filter(s=>exLeft(s,d)===0),near=PV_SUB.some(s=>exLeft(s,d)===1);let u=k?exPick(H,d):null,x;
  if(!k){u=exGiven().length?null:exToday();if(u&&dn.includes(u))u=null}
  x=T.length?'🏫 Ngày thi '+(T.length===3?'':T.map(s=>SUBJ[s].name).join(', ')):!k&&dn.length?'✅ Đã làm: '+dn.map(u=>u.title).join(', '):u?exWhy(u,0):!k&&exGiven().length?'🎯 Làm đề bố mẹ giao':near?'🌙 Ôn nhẹ, không làm đề':'💪 Bài mới, ôn bài còn yếu';
  if(u){const s=subOf(u);H.dn[u.id]=H.last[s]=dNo(d)}R.push({d,x,b:!!u||T.length>0})}return R}
let exOpen=false,exSub=false;
const exDv=s=>{const d=exDate(s);return dayStr(d)};
function exCard(){const w=wkNow(),c=exCfg(),n=PV_SUB.map(s=>exLeft(s)),hi=Math.max(...n),lo=Math.min(...n.filter(x=>x>=0)),near=new Date(2026,11,1),mx='2027-03-31';if(w>21||Date.now()<+near)return '';
 const on=exOn(),dT=d=>['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1),row=r=>`<li${r.b?'':' class="pvmu"'}><b>${dT(r.d)}</b><span>${esc(r.x)}</span></li>`,inp=(id,v,l)=>`<label class="exl"><b>${l}</b><input type="date" id="${id}" value="${v}" min="${dayStr()}" max="${mx}"></label>`,sub=`<details id="exSub" ${exSub?'open':''}><summary>Mỗi môn thi một ngày ▾</summary>${PV_SUB.map(s=>inp('exD_'+s,exDv(s),SUBJ[s].name+', '+dT(exDate(s)))).join('')}</details>`,off=`<button type="button" class="ghost" id="exOff">${c.off?'Bật lịch ôn thi':'Tắt lịch ôn thi'}</button>`,dt=c.off?'':inp('exD',exDv(),'Thi '+dT(exDate()))+(X().ex?'':'<p class="pvmu" style="margin:0">Ngày tạm tính. Bố mẹ sửa khi trường báo lịch.</p>');let h='';
 if(on){const R=exRows(),H=exHist(),g=exGiven().length,W=exWeak().slice(0,3),lk=+TL().l;
  h=`
  ${g?`<p class="pvnote">Con đang có ${g} đề bố mẹ giao. App chờ con làm xong rồi mới tự ra đề.</p>`:''}${lk&&lk<40?`<p class="pvnote">Giờ học khoá ở ${lk} phút nên app chỉ chọn đề ngắn. Đề Toán 40 phút cần khoảng 45 phút.</p>`:''}
  <ol class="exr">${R.slice(0,3).map(row).join('')}</ol><details id="exAll" ${exOpen?'open':''}><summary>Xem cả lịch, thêm tuỳ chọn ▾</summary><p class="pvmu" style="margin:0 0 6px">App tự ra đề ba môn, khoảng hai ngày một đề. Bố mẹ không cần giao.</p><ol class="exr">${R.slice(3).map(row).join('')}</ol><p class="pvmu" style="margin:4px 0">Đề đã làm: ${PV_SUB.map(s=>SUBJ[s].name+' '+H.n[s]+(H.sc[s]!=null?' (gần nhất '+String(H.sc[s]).replace('.',',')+' điểm)':'')).join(' · ')}</p><p class="pvmu" style="margin:4px 0">${W.length?'Ưu tiên ôn: '+W.map(r=>esc(r.u.title.split(' · ')[0])).join('; '):'Chưa đủ dữ liệu để biết bài nào còn yếu.'} Lịch là dự kiến, tự đổi theo kết quả của con.</p>${sub}${off}</details>`}
 else h=`<p class="pvmu" style="margin:0 0 6px">${c.off?'Lịch ôn thi đang tắt. App giao bài theo tuần học như bình thường.':hi<0?'Ngày thi đã qua, app giao bài theo tuần học như bình thường.':'App bắt đầu tự chia đề từ 28 ngày trước ngày thi.'}</p>`;
 return `<div class="pcard" id="pvEx"><h4>📅 Ôn thi học kì 1${on?lo?`: còn ${lo} ngày`:': hôm nay thi':''}</h4>${on?h.replace('<details',dt+'<details'):h+dt+off}</div>`}
function exCardOn(){const c=()=>{const v=exCfg();return Object.assign({},v,{s:Object.assign({},v.s)})},put=v=>{if(!Object.keys(v.s).length)delete v.s;setX('ex',v);parentAll(1)},bind=(id,f)=>{const e=$('#'+id);if(e)e.onchange=()=>{if(!exOk(e.value)||e.value<dayStr()||e.value>'2027-03-31'){toast('Bố mẹ chọn ngày thi từ hôm nay trở đi nhé.');e.value=e.defaultValue;return}const v=c();f(v,e.value);put(v);toast('Đã đổi ngày thi. Lịch ôn tự chia lại.')}};
 bind('exD',(v,x)=>{v.d=x});PV_SUB.forEach(s=>bind('exD_'+s,(v,x)=>{v.d=v.d||EX_D;if(x===v.d)delete v.s[s];else v.s[s]=x}));
 if($('#exAll'))$('#exAll').ontoggle=e=>{exOpen=e.target.open};if($('#exSub'))$('#exSub').ontoggle=e=>{exSub=e.target.open};
 if($('#exOff'))$('#exOff').onclick=()=>{const v=c();if(v.off)delete v.off;else v.off=1;put(v)}}
