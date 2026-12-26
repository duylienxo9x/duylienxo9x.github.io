/* ---------- Lịch ôn thi học kì 1 tự động ----------
 X().ex = {d:'2027-01-11', s:{tv:'...'}, off:1} (nhỏ, đi trong x). Không lưu cả lịch: mỗi ngày máy con chọn việc theo ngày thi, đề đã làm và bài còn yếu;
 lịch bên bố mẹ (exRows) là dự kiến, tính bằng cùng hàm exPick. Từ 28 ngày trước ngày thi đến hết ngày thi cuối; ngoài khoảng đó Bài hôm nay như cũ. */
const EX_D='2027-01-11',EX_L={/* đề Toán ít câu chưa học và ít câu nâng cao ra trước */toan:'01 05 11 15 17 18 10 14 16 03 07 08 09 13 19 02 04 06 12 20'.split(' ').map(x=>'tx'+x).concat(['t17','t18','t19','t20','t21']),tv:['vk1','vw1','vk2','vw2','vk3','vw3','vw4'],en:['ke1','ke2']},EX_W={toan:.5,tv:.3,en:.2};
let exReady=0;/* bộ đề de-hk1.json đã tải xong (hoặc tải lỗi) */
const exCfg=()=>(X().ex&&X().ex.v)||{},exOk=v=>/^20\d\d-\d\d-\d\d$/.test(v||''),exDate=s=>{const c=exCfg(),v=(s&&c.s&&exOk(c.s[s])&&c.s[s])||(exOk(c.d)?c.d:EX_D),a=v.split('-');return new Date(+a[0],a[1]-1,+a[2])};
const dNo=t=>{const d=new Date(t);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)},exLeft=(s,t)=>dNo(exDate(s))-dNo(t||Date.now());
const exOn=t=>{if(exCfg().off)return false;const L=PV_SUB.map(s=>exLeft(s,t));return Math.max(...L)>=0&&Math.min(...L)<=28};
const exKey=()=>PV_SUB.map(s=>dNo(exDate(s))).join('.');
const exMin=u=>{const S=doGet(u);return S&&S.s.kq?2:S&&S.con?Math.ceil(S.con/6e4):exMin0(u)},exMin0=u=>+u.timeLimit||({w:20,k:30}[u.id[0]==='v'?u.id[1]:'']||(u.id[0]==='k'?15:25));
/* còn đủ giờ làm trọn đề trước khi khoá (đang làm thì được thêm 5 phút); lockAt 0 = không khoá */
const exFit=u=>role()==='parent'||!lockAt()||minsToday()+exMin(u)<=lockAt()+5;
/* các đề đã làm: {id: ngày gần nhất}, lần gần nhất và điểm gần nhất từng môn (tính cả đề bố mẹ giao) */
function exHist(){const o={dn:{},last:{},sc:{},n:{toan:0,tv:0,en:0}},put=(id,t,sc)=>{const u=uById(id);if(!u||!u.test&&!u.custom)return;const s=subOf(u),d=dNo(t);if(d>=(o.last[s]||0)){o.last[s]=d;if(sc!=null)o.sc[s]=sc}if(!o.dn[id])o.n[s]++;o.dn[id]=Math.max(o.dn[id]||0,d)};
 histOf().forEach(e=>put(e.i,e.t,diemMay(e)));/* chỉ tính phần app chấm, không tính phần con tự soát (26b) */esAll().filter(e=>!doGet(uById(e.u))).sort((a,b)=>a.c-b.c).forEach(e=>put(e.u,+e.c));PV_SUB.forEach(s=>EX_L[s].forEach(id=>{if(!o.dn[id]&&(prog[id]||[])[0]){o.dn[id]=1;o.n[s]++}}));return o}
/* chọn đề cho một ngày: cách ngày một đề, không ra đề sát ngày thi; giữ tỉ lệ EX_W giữa ba môn, môn điểm thấp được tăng phần */
function exPick(H,t){const d=dNo(t),lk=+TL().l;/* đề đang làm dở thì làm nốt trước (26a) */if(d===dNo(Date.now())){const x=PV_SUB.filter(s=>exLeft(s)>=1).flatMap(s=>EX_L[s]).map(uById).find(u=>u&&!H.dn[u.id]&&doGet(u));if(x)return x}if(Math.max(0,...Object.values(H.last))>d-2)return null;let best=null,bv=-1e9;const cn=s=>Object.keys(H.dn).filter(id=>subOf({id})===s&&H.dn[id]>=dNo(exDate(s))-28).length,N=cn('toan')+cn('tv')+cn('en')+1;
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
 const out=[],add=L=>{L=L.filter(Boolean);if(L.length&&left>=5*L.length){out.push(...L);left-=5*L.length}},kt=ktPlan(2)/* chỉ khi bố mẹ giao */,e=noEx||kt?null:exPick(H,Date.now()),cl=B.filter(x=>x.cl),of=s=>B.filter(x=>x.s===s&&!x.rev&&!x.cl),rev=B.filter(x=>x.rev);
 if(e&&exFit(e)){out.push(mk(e,0,{ex:1}));left=cap-5-exMin(e)-5*cl.length;out.push(...cl);/* bài ở lớp bố mẹ chọn luôn có mặt, đứng sau đề */PV_SUB.filter(s=>s!==subOf(e)).forEach(s=>add(s==='tv'?of(s).slice(0,1):of(s)));if(subOf(e)!=='tv')add(of('tv').slice(1));add([nhPick()]);/* nhớ lại từ: đứng cuối, chỉ khi còn giờ */return out}
 const near=PV_SUB.filter(s=>exLeft(s)>=0).sort((a,b)=>exLeft(a)-exLeft(b)),light=near.length&&exLeft(near[0])<=1,W=exWeak().filter(r=>(light?exLeft(subOf(r.u))===exLeft(near[0]):exLeft(subOf(r.u))>=0)&&!B.some(x=>x.u===r.u.id)),a=W[0],b=a&&(W.find(r=>subOf(r.u)!==subOf(a.u))||W[1]),it=r=>[r&&mk(r.u,r.i)];
 if(kt){out.push(kt);left-=KT_M}out.push(...cl);left-=5*cl.length;const lk=kt?null:loiPick(s=>light?exLeft(s)===exLeft(near[0]):exLeft(s)>=0);add(it(a));if(lk)add([lk]);/* luyện đúng lỗi đứng sau bài yếu nhất, thay cho bài yếu thứ hai và việc ôn Toán */if(!light){add([nhPick()]);add(of('toan'));add(of('tv').slice(0,1));add(of('en'));add(of('tv').slice(1))}if(!lk)add(it(b));if(!lk&&![a,b].some(r=>r&&subOf(r.u)==='toan'))add(rev);return out.length?out:rev}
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
/* ---------- Lỗi con hay mắc: nhận ra và tự ra bài luyện đúng lỗi (từ 2026-12-22u) ----------
 CHỈ ĐỌC nhật ký allLog(), không ghi khoá nào. Một lỗi (khoá k) chỉ xét trên các câu CÓ THỂ gặp lỗi đó (cơ hội): nho = câu cộng có nhớ, v-ng = câu điền ng/ngh…
 Đang mắc: ≥ 2 lần trong 10 cơ hội tính đến lần sai cuối, lần cuối trong 21 ngày. Từ 3 lần mới gọi là "hay mắc". Đã đỡ: sau đó đúng ≥ 5 câu, ở ≥ 2 ngày, không sai lại.
 Bài hôm nay: tối đa một việc 🔧 mỗi ngày (item {s,rev:1,lk:k}), không hai ngày liền, đứng thay việc ôn Toán; mùa ôn thi chỉ có ở ngày không ra đề. Khoá k không chứa dấu : và dấu phẩy (gửi trong tp). */
const LOI_K='🔧 Gỡ chỗ khó',LOI_T={/* khoá: [tên cho con, dạng bài luyện (trống = lấy dạng con đã sai)] */
 nho:['nhớ 1 khi cộng',['pc2-nho','dat-tinh-cong','cong-nho'],['dt-cong-nho3']],nhothua:['khi nào mới nhớ 1',['cong-kn','cong-nho']],muon:['trừ có nhớ, lấy thêm 1 chục',['lm-tru','dat-tinh-tru','tru-nho'],['dt-tru-nho3']],tra:['nhớ trả 1 ở hàng chục',['lm-tru','dat-tinh-tru','tru-nho'],['dt-tru-nho3']],
 dau:['nhìn đúng dấu cộng, dấu trừ',['cong-qua10','tru-qua10','cong-kn','tru-kn']],lv:['bài toán: cộng hay trừ?',['loi-van-nhieu','loi-van-it','loi-van-nguoc','loi-van-them','loi-van-bot']],lech:['tính cẩn thận, không lệch 1',['cong-qua10','tru-qua10']],
 nguoc:['tìm số còn thiếu'],nhancong:['phép nhân'],bang:['bảng nhân'],xep:['xếp thứ tự số'],pheptinh:['chọn đúng phép tính'],tinh:['tính đúng kết quả'],doicho:['viết đúng thứ tự hai số'],laysai:['lấy đúng số trong đề']};
/* cặp chữ dễ lẫn: từ quen thuộc lớp 2, phần lớn đã có trong tiengviet.json; "_" là chỗ điền. Luật k/gh/ngh trước e, ê, i: SGK Tiếng Việt KNTT */
const LOI_V={ng:{ngh:'con _é,củ _ệ,_e nhạc,_ỉ hè,suy _ĩ,_ệ thuật',ng:'con _ựa,_ôi sao,_õ nhỏ,_ủ trưa,_ôi trường,bắp _ô,_ày mai'},c:{k:'cái _éo,cái _ẹo,_ể chuyện,thước _ẻ,_iên trì,_ính mắt',c:'con _á,cái _ốc,quả _am,_ây xanh,_ổng trường,_ô giáo'},g:{gh:'cái _ế,_i bài,_ép hình,_é thăm',g:'con _à,_ấu bông,_ấp áo,nhà _ỗ,_ặt lúa'},
 ch:{tr:'cây _e,cái _ống,con _âu,mặt _ăng,bức _anh,_ường học',ch:'quả _uối,con _im,_iếc lá,con _ó,_uông gió,cái _ổi'},s:{s:'quyển _ách,ngôi _ao,hoa _en,dòng _ông,_ân trường,buổi _áng',x:'_e đạp,quả _oài,mùa _uân,_inh đẹp,màu _anh,lì _ì'},l:{l:'quả _ê,chiếc _á,_ắng nghe,cái _ược,cây _úa,con _ợn',n:'ánh _ắng,_ồi cơm,_úi cao,_ước uống,chim _on,cái _ơ'},
 d:{d:'con _ê,cây _ừa,quả _ưa,con _ao,_òng sông',gi:'cơn _ó,cô _áo,_a đình,_úp đỡ,tờ _ấy',r:'_au cải,con _ắn,_ễ cây,con _ùa,cá _ô'}};
const loiEI=f=>({ng:'ngh',c:'k',g:'gh'})[f],loiRule=f=>{const x=loiEI(f);return x?`Trước e, ê, i thì viết ${x}. Trước các chữ còn lại thì viết ${f}.`:'Hai cách viết này dễ lẫn. Con đọc to cả từ, nhìn kĩ và nhớ mặt chữ nhé.'};
/* bước tính của phép trừ có nhớ, lời theo SGK Toán 2 KNTT tập 1, Bài 22 */
G['lm-tru']=()=>{let a,b;do{a=RN(31,95);b=RN(11,a-10)}while(a%10>=b%10);const x=a%10,y=b%10,ta=Math.floor(a/10),tb=Math.floor(b/10),h=Math.random()<.5,r=h?x+10:ta-tb-1;
 return{q:`Tính ${a} - ${b}: `+(h?`${x} không trừ được ${y}, lấy ⬜ trừ ${y}. Số trong ô trống là mấy?`:`hàng đơn vị nhớ 1; ${tb} thêm 1 bằng ${tb+1}, ${ta} trừ ${tb+1} bằng ⬜. Số trong ô trống là mấy?`),num:1,ans:String(r),opts:nopt(r,0,19,2),hint0:h?`${x} bé hơn ${y} nên lấy thêm 1 chục: ${x} thành ${x+10}.`:`Đã lấy thêm 1 chục nên nhớ 1: thêm 1 vào ${tb} chục rồi mới trừ.`,sol0:colSteps(a,b,'-').concat(`Vậy ${a} - ${b} = ${a-b}`)}};
/* một câu trong nhật ký: can = các lỗi có thể gặp ở câu này, err = lỗi con đã mắc, g = dạng, big = số có ba chữ số */
function loiOf(e){const q=String(e.q||''),A=String(e.a||'').trim().toLowerCase(),R=String(e.r||'').trim().toLowerCase(),N=x=>{const m=x.match(/^(\d+)(?!.*\d)/);return m?+m[1]:null},no={can:[],err:null};let m;
 if(q.includes('__')){const f=Object.keys(LOI_V).find(f=>LOI_V[f][R]);return f?{can:['v-'+f],err:!e.ok&&LOI_V[f][A]?'v-'+f:null}:no}
 if(/^Nghe và chọn đúng hình: /.test(q))return{en:R,can:[],err:!e.ok&&A&&A!==R?'e-'+[A,R].sort().join('|'):null};
 const r=N(R),a=N(A);
 if((m=q.match(/(\d+) ([+\-−]) (\d+)(?! [+\-−×:] \d)/))&&r!=null&&r===(m[2]==='+'?+m[1]+ +m[3]:m[1]-m[3])){const x=+m[1],y=+m[3],op=m[2]==='+'?'+':'-',s=String(x).padStart(4,'0'),t=String(y).padStart(4,'0'),nh=Math.min(x,y)>0&&Math.max(x,y)>9&&[...s].some((d,i)=>op==='+'?+d+ +t[i]>9:+d<+t[i]);
  const can=(op==='+'?(nh?['nho']:['nhothua']):nh?['muon','tra']:[]).concat('dau','lech');let k=null;if(!e.ok&&a!=null){const w=errWhy({q:`${x} ${op} ${y} = ?`,ans:String(r)},String(a));k=w&&can.includes(w.k)?w.k:null}return{can,err:k,g:e.g,big:Math.max(x,y)>99}}
 /* toán lời văn: chọn nhầm cộng với trừ thì (đúng + sai) : 2 chính là số thứ nhất trong đề */
 if(/^loi-van-(them|bot|nhieu|it|nguoc)$/.test(e.g||'')){const n=NUMS(q)[0];return{can:['lv'],err:!e.ok&&a!=null&&r!=null&&a!==r&&a+r===2*n?'lv':null,g:e.g}}
 if(e.ok||!e.g)return{can:[],err:null,g:e.g};let w=null;try{w=errWhy({q,ans:e.r},e.a)}catch(z){}return{can:[],err:w&&w.k!=='lech'&&LOI_T[w.k]?w.k:null,g:e.g}}
/* T: xem như lúc T (báo cáo tuần dùng để biết lỗi nào đã đỡ trong tuần) */
function loiAll(T){const now=T||Date.now(),DAY=864e5,L=allLog().filter(e=>e.t>now-30*DAY&&e.t<=now+6e4).map(e=>({e,o:loiOf(e)})),K={};
 L.forEach(x=>{if(x.o.err)(K[x.o.err]=K[x.o.err]||[]).push(x)});
 return Object.keys(K).map(k=>{const E=K[k],W=k.startsWith('e-')?k.slice(2).split('|'):null,gs=new Set(E.map(x=>x.o.g).filter(Boolean)),op=L.filter(x=>x.o.err===k||(W?W.includes(x.o.en):x.o.can.includes(k)||!x.o.can.length&&!x.o.en&&LOI_T[k]&&!LOI_T[k][1]&&gs.has(x.o.g))),
   last=op.map(x=>x.o.err===k).lastIndexOf(true),w=op.slice(Math.max(0,last-9),last+1),n=w.filter(x=>x.o.err===k).length,af=op.slice(last+1),good=af.filter(x=>x.e.ok),x=op[last].e,pd=[...new Set(op.filter(z=>z.e.k===LOI_K).map(z=>dayStr(z.e.t)))].sort(),
   fix=good.length===af.length&&good.length>=5&&new Set(good.map(z=>dayStr(z.e.t))).size>=2;
  return{k,s:W?'en':k.startsWith('v-')?'tv':'toan',n,of:w.length,t:x.t,e:x,gs:[...gs],big:op[last].o.big,good:good.length,pd,st:n<2||x.t<now-21*DAY?'':fix?'do':n>=3?'hay':'moi',kho:pd.length>=2&&dayStr(x.t)>pd[0]}}).filter(x=>x.st).sort((a,b)=>(a.st==='do')-(b.st==='do')||b.n-a.n||b.t-a.t)}
const loiEn=k=>k.slice(2).split('|'),loiVk=k=>Object.keys(LOI_V[k.slice(2)]||{}).join(' / ');
/* tên ngắn cho con */
const loiName=k=>k.startsWith('v-')?'viết đúng '+loiVk(k):k.startsWith('e-')?'phân biệt '+loiEn(k).join(' và '):(LOI_T[k]||['bài con hay sai'])[0];
const loiWhy=k=>LOI_K+': '+loiName(k)+' (6 câu)';
/* tên lỗi và cách giúp, cho bố mẹ */
const loiPa=k=>k.startsWith('v-')?['Nhầm '+loiVk(k)+' khi viết',loiEI(k.slice(2))?'Nhắc con luật: '+loiRule(k.slice(2)):'Đọc cho con viết 3–4 từ có các chữ này, rồi cùng con sửa.']:k.startsWith('e-')?['Nhầm hai từ '+loiEn(k).join(' và '),'Chỉ vào hình, đọc to hai từ cùng con vài lần.']:k==='lv'?['Toán lời văn: chọn nhầm cộng với trừ','Cho con kể lại đề bằng lời của mình, hỏi "số cần tìm nhiều hơn hay ít hơn?" rồi mới tính.']:PS_ERR[k]||[k,''];
/* câu luyện */
function loiQs(x){const k=x.k,n=6;
 if(x.s==='tv'){const f=k.slice(2),F=LOI_V[f],O=Object.keys(F),P={},R=loiRule(f);O.forEach(o=>P[o]=shuf(F[o].split(',')));
  return shuf([...Array(n)].map((_,j)=>{const g=O[j%O.length],m=P[g].pop(),w=m.replace("_",g);return{q:m.replace('_','__'),say:w,lang:'vi',show:1,ans:g,after:w,opts:shuf(O.slice()),h1:R,why:`Từ đúng là “${w}”. ${R}`}}))}
 const c=LOI_T[k]||[],gs=((x.big&&c[2])||c[1]||[]).filter(g=>G[g]),ev=x.gs.map(g=>G[g]?g:Object.keys(G).find(z=>z.slice(0,14)===g)).filter(Boolean),D=gs.length?gs:ev,out=[],seen=new Set(),chk=['nho','muon','tra'].includes(k);if(!D.length)return out;
 for(let t=0;out.length<n&&t<300;t++){const g=D[out.length%D.length],q=G[g]();q.g=g;q.say=q.say||sayM(q.q);q.lang='vi';const id=(q.lq||q.q)+'|'+q.ans;if(seen.has(id)||chk&&!/^(pc2-nho|lm-tru)$/.test(g)&&!loiOf({q:q.q,r:q.ans,ok:1,g}).can.includes(k))continue;seen.add(id);out.push(q)}return out}
const loiWords=k=>loiEn(k).map(w=>(ALL.en||[]).flatMap(u=>u.words||[]).find(a=>a.en.toLowerCase()===w));
const loiCo=x=>x.s==='en'?loiWords(x.k).every(Boolean):x.s==='tv'||loiQs(x).length>=4;
/* việc luyện lỗi hôm nay (hoặc null). ok(s): môn được phép; lỗi lâu chưa luyện đứng trước để các lỗi thay phiên nhau */
const loiPlan=()=>{const P=LS('shushi_plan',null);return P&&P.d===dayStr()?P.items||[]:[]},loiDone=()=>loiPlan().some(x=>x.lk&&x.ok);
function loiPick(ok){try{const T=loiPlan(),y=dayStr(Date.now()-864e5);if(T.some(x=>x.ok&&x.rev&&!x.nh||x.ex)||allLog().filter(e=>e.k===LOI_K&&dayStr(e.t)===y).length>=3)return null;
 const x=loiAll().filter(x=>x.st!=='do'&&(!ok||ok(x.s))).sort((a,b)=>(a.pd[a.pd.length-1]||'').localeCompare(b.pd[b.pd.length-1]||'')||b.n-a.n).find(loiCo);return x?{s:x.s,rev:1,lk:x.k,why:loiWhy(x.k)}:null}catch(e){return null}}
/* màn luyện: nhắc lại câu con từng sai, rồi làm 6 câu; cách chấm, chữa bài như bài Ôn tập */
function loiGo(t){const x=loiAll().find(x=>x.k===t.lk)||{k:t.lk,s:t.s,gs:[]},T=x.s==='toan',f=x.k.slice(2);sub=x.s;DATA=ALL[sub];cur=null;const Q=x.s==='en'?[]:loiQs(x);
 $('#playTitle').textContent=LOI_K;$('#trip').innerHTML='';show('playView');QZ=0;$('#btnBack').onclick=()=>askLeave(()=>{PLAN=null;show('home')});
 if(x.s==='en'?!loiCo(x):!Q.length)return stepDone(-1);
 const e=x.e,w=e&&T?(errWhy({q:e.q,ans:e.r},e.a)||{}).t:'',tip=T?(w||(x.k==='lv'?'Con tìm xem bên cần tìm nhiều hơn hay ít hơn, rồi mới chọn cộng hay trừ.':solve(Q[0]).hint)):x.s==='tv'?loiRule(f):'Con nghe kĩ rồi nhìn hình nhé.',cau=e?(x.s==='en'?'':e.q.length>=70?e.q.replace(/\s\S*$/,' …'):e.q):'';
 setProg(0,1);$('#stage').innerHTML=`<div class="tq">🔧 ${esc(loiName(x.k)[0].toUpperCase()+loiName(x.k).slice(1))}</div>${x.s==='en'?'<div class="row" style="font-size:56px">'+loiWords(x.k).map(a=>`<span>${a.pic}<br><b style="font-size:24px">${esc(a.en)}</b></span>`).join('')+'</div>':e?`<p style="margin:6px 0">Lần trước: <b>${esc(cau)}</b><br>Con trả lời <b style="color:#c93b66">${esc(e.a||'—')}</b> · Đáp án đúng <b style="color:#1a7f4b">${esc(e.r)}</b></p>`:''}<div class="hintbox">💡 <b>${esc(tip)}</b></div><div class="row"><button class="ghost" id="hear">🔊 Nghe lại</button><button class="big" id="go">Luyện 6 câu →</button></div>`;
 const hear=()=>speak('Mình cùng luyện: '+loiName(x.k).replace(/ \/ /g,', ')+'. '+tip,'vi');$('#hear').onclick=hear;hear();
 $('#go').onclick=()=>{stopSpeech();if(x.s!=='en')return tquiz(-1,Q);const W=loiWords(x.k),o=shuf((ALL.en||[]).flatMap(u=>u.words||[]).filter(a=>!W.some(b=>b.en===a.en||b.pic===a.pic)))[0];quiz(-1,shuf([0,1,0,1,0,1]).map(j=>({ask:'Nghe và chọn đúng hình',say:W[j].en,ans:W[j],opts:shuf(W.concat(o))})))}}
/* Góc bố mẹ: thẻ ở Học tập, một dòng dẫn tới thẻ ở Tổng quan */
function loiCard(){const L=loiAll(),A=L.filter(x=>x.st!=='do'),F=L.filter(x=>x.st==='do').slice(0,3),row=x=>{const p=loiPa(x.k);return `<div class="wrong"><b>${SUBJ[x.s].ic} ${esc(p[0])}</b> <span class="pvpill ${x.st==='hay'?'warn':'neu'}">${x.st==='hay'?'Hay mắc':'Mới thấy, chưa chắc'}</span><br><small class="pvmu">👁 ${x.n} lần trong ${x.of} câu gần nhất có thể gặp lỗi này. Gần nhất: ${esc(x.e.q)} → con trả lời ${esc(x.e.a)}, đúng là ${esc(x.e.r)}.</small><br>💡 ${esc(p[1])}${x.pd.length?`<br><small class="pvmu">🔧 App đã cho con luyện ${x.pd.length} ngày.${x.kho?' Con vẫn còn sai, bố mẹ nên ngồi làm cùng con một lần.':''}</small>`:''}</div>`};
 return `<div class="pvc" id="pvLoi"><h4 style="margin:0 0 6px">🔧 Lỗi con hay mắc</h4>${A.length?A.slice(0,4).map(row).join('')+'<p class="pvmu" style="margin:6px 0 0">App tự thêm 6 câu luyện đúng lỗi vào Bài hôm nay, nhiều nhất một lần mỗi ngày, không vào ngày làm đề. Bố mẹ không cần giao.</p>':'<p class="pvmu" style="margin:0">Chưa thấy lỗi nào lặp lại từ 2 lần.</p>'}${F.map(x=>`<p style="margin:6px 0 0">✅ Đã đỡ: ${esc(loiPa(x.k)[0])} <small class="pvmu">(${x.good} câu đúng liền sau đó)</small></p>`).join('')}</div>`}
const loiLine=()=>{const x=loiAll().filter(x=>x.st!=='do');return x.length?`<p class="pvmu" id="psLoi" style="margin:0">🔧 ${x[0].st==='hay'?'Lỗi hay mắc':'Lỗi mới thấy lặp lại'}: <b>${esc(loiPa(x[0].k)[0])}</b>. <button class="pvlink" data-pt="learn" data-ls="all" data-lf="all">Xem ${x.length>1?'cả '+x.length+' lỗi':'chi tiết'} →</button></p>`:''};
