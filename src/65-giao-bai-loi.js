/* ---------- Giao bài v2 (bản 2026-12-22a) ----------
   - Đề bố mẹ tạo (X.custom), đề biến thể (X.mathVariants), bài tự luận (cb_es) không đi trong payload x (máy chủ bỏ giá trị dài) mà đi qua kho riêng của Code-v5: khoá q…/m…/e…, mới hơn (t) thắng.
   - screen.items/mathVariantIds = bài đang giao, screen.at[id] = lúc giao (giây). Chế độ 'all': bài giao vào ĐẦU "Bài hôm nay", không ẩn bài khác.
   - Máy con báo lại bằng khoá nhỏ: ack (đã nhận danh sách), asd (lúc xong từng bài), tp (Bài hôm nay của con). */
const X_BIG={custom:1,qbank:1,mathVariants:1},X_PRI=['screen','plan','wk','ex','asd','asd1','asd2','asd3','ack','tp','mvOn','tl','ul','kq','kt','bc','bn','bd'];let XT={};
const xtSet=j=>{const x=j&&j.data&&j.data.x;if(x){XT={};for(const k in x)XT[k]=+(x[k]&&x[k].t)||0}};
function xSend(){const x=X(),o={},K=Object.keys(x).filter(k=>!X_BIG[k]&&x[k]);const nm=k=>k==='mathVariantsEnabled'?'mvOn':k,rk=k=>{const i=X_PRI.indexOf(nm(k));return i<0?99:i};
 K.sort((a,b)=>rk(a)-rk(b)).forEach(k=>{if((+x[k].t||0)>(XT[nm(k)]||0))o[nm(k)]=k==='screen'?{v:scSlim(x[k].v),t:x[k].t}:x[k]});return o}
function scSlim(v){const o=Object.assign({},v);['today','games','subjects','lessons','review'].forEach(k=>{if(o[k]!==false)delete o[k]});if(o.mode==='all')delete o.mode;if(!(o.mathVariantIds||[]).length)delete o.mathVariantIds;return o}
const syVer=()=>+(CB.get('cb_sv')||0),secNow=()=>Math.floor(Date.now()/1e3)-1767225600,uById=id=>Object.values(ALL).flat().find(u=>u.id===id);
const nid=p=>{let id;do id=p+Math.random().toString(36).slice(2,8).padEnd(6,'0');while(uById(id));return id};
const customLive=()=>((X().custom&&X().custom.v)||[]).filter(u=>!u.del);
/* danh sách bài đang giao kèm trạng thái; bài cũ (không có lúc giao) tính xong theo sao như trước */
/* giờ con làm xong từng bài giao: máy chủ nhận mỗi khoá tối đa 300 ký tự nên chia ra asd, asd1, asd2, asd3 (22r) */
const ASD=['asd','asd1','asd2','asd3'],asdAll=()=>{const x=X(),o={};ASD.forEach(k=>{const v=(x[k]&&x[k].v)||{};for(const i in v)o[i]=Math.max(o[i]||0,+v[i]||0)});return o};
function gvList(sc){sc=sc||(X().screen&&X().screen.v)||{};const at=sc.at||{},dn=asdAll(),V=mathVariantData();
 return (sc.items||[]).map(id=>{const u=uById(id),a=+at[id]||0;return{id,u,at:a,ok:u?(a?(+dn[id]||0)>=a:done(u)):false}}).concat((sc.mathVariantIds||[]).map(id=>{const v=V.find(x=>x.id===id),a=+at[id]||0;return{id,v,at:a,ok:v?(a?(+dn[id]||0)>=a:!!(v.attempts||[]).length):false}}))}
/* thứ tự nên làm (25c): bài đang làm dở, rồi theo thứ tự bố mẹ giao; đề dài hơn giờ học còn lại thì để sau */
const gvUT=L=>{const r=x=>x.u&&firstUndone(x.u)>0?0:x.u&&!exFit(x.u)&&(x.u.test||x.u.custom)?2:1;return L.filter(x=>!x.ok&&(x.u||x.v)).sort((a,b)=>r(a)-r(b))};
const gvName=x=>x.v?'Đề luyện '+(x.v.number||1)+' · '+x.v.title:x.u?x.u.title:'Bài đang tải';
/* chế độ thật trên máy con: "chỉ bài được chọn" tự về bình thường khi hết ngày, khi đã làm xong hoặc khi máy chưa nhận được bài → con không bao giờ gặp màn trống */
function scMode(sc){const m=sc.mode||'all';if(m==='all'||role()==='parent')return m;if(sc.md&&sc.md!==dayStr())return 'all';if(m==='selected'){const L=gvList(sc).filter(x=>x.u||x.v);if(!L.length||L.every(x=>x.ok))return 'all'}return m}
const scNow=()=>Object.assign({today:true,games:true,subjects:true,lessons:true,review:true,items:[]},(X().screen&&X().screen.v)||{});
function giveIt(id,isV){const sc=scNow(),L=gvList(sc),open=L.filter(x=>!x.ok&&x.id!==id);
 const keep=new Set(open.map(x=>x.id)),old=L.filter(x=>x.ok&&x.id!==id&&secNow()-x.at<172800).slice(-4);old.forEach(x=>keep.add(x.id));
 sc.items=(sc.items||[]).filter(x=>keep.has(x));sc.mathVariantIds=(sc.mathVariantIds||[]).filter(x=>keep.has(x));(isV?sc.mathVariantIds:sc.items).push(id);
 const at={};[...sc.items,...sc.mathVariantIds].forEach(k=>{const t=k===id?secNow():(sc.at||{})[k];if(t)at[k]=t});sc.at=at;
 /* không giới hạn số bài (bố mẹ chốt 22/12); chỉ dừng khi danh sách dài quá mức máy chủ đồng bộ nhận (1500 ký tự, khoảng 45–65 bài) vì gửi sẽ không tới máy con */
 if(JSON.stringify(scSlim(sc)).length>1450){toast('Chưa giao được: danh sách đang có '+open.length+' bài, dài quá mức gửi được sang máy con. Bố mẹ bỏ bớt vài bài rồi giao tiếp nhé.');return false}
 setX('screen',sc);return true}
/* khuyến cáo khi con bị giao nhiều: từ 3 bài, hoặc từ 2 bài mà lâu hơn giờ học một ngày. Phút là ước tính: đề theo thời gian của đề, bài học 5 phút một chặng */
function gvLoad(){const O=gvList().filter(x=>!x.ok),l=+TL().l,m=O.reduce((a,x)=>a+(!x.u?25:x.u.test||x.u.custom?exMin(x.u):5*Math.max(1,nSteps(x.u)-unitStars(x.u))),0);return{n:O.length,m,l,many:O.length>=3||O.length>1&&l>0&&m>l}}
/* máy bố mẹ chưa nối mã gia đình: bài giao chỉ nằm trên máy này, không báo "Đã giao" (26b) */
const gvChua=()=>role()==='parent'&&!fam,gvNut=()=>gvChua()?'⏳ Chưa gửi':'✓ Đã giao';
const gvSaid=t=>{if(gvChua())return'⚠️ Chưa gửi được sang máy con, vì máy này chưa nối với máy của con.';const g=gvLoad();return g.many?`${t} ⚠️ Con đang có ${g.n} bài chưa làm, khoảng ${g.m} phút.`:t};
const gvWarn=()=>{const g=gvLoad();return g.many?`<p class="pvnote" id="gvWarn">⚠️ <b>Con đang bị giao nhiều: ${g.n} bài chưa làm</b>, khoảng ${g.m} phút${g.l&&g.m>g.l?` (giờ học mỗi ngày ${g.l} phút)`:''}. Con làm hết mới tới bài ở lớp. <button type="button" class="pvlink" data-pt="assign" data-go="gvGiven">Bỏ bớt →</button></p>`:''};
function ungive(id){const sc=scNow();sc.items=(sc.items||[]).filter(x=>x!==id);sc.mathVariantIds=(sc.mathVariantIds||[]).filter(x=>x!==id);if(sc.at){sc.at=Object.assign({},sc.at);delete sc.at[id]}setX('screen',sc)}
function asdMark(id){if(role()==='parent')return;const L=gvList();if(!L.some(x=>x.id===id))return;const o={},v=asdAll();L.forEach(x=>{if(v[x.id])o[x.id]=v[x.id]});o[id]=secNow()+1;const C=[{}];Object.keys(o).forEach(k=>{let c=C[C.length-1];if(JSON.stringify(c).length>270)C.push(c={});c[k]=o[k]});ASD.forEach((k,i)=>{const n=C[i]||{},c=(X()[k]&&X()[k].v)||{};if(JSON.stringify(n)!==JSON.stringify(c))setX(k,n)})}
function ackScreen(){const e=X().screen;if(role()==='parent'||!fam||!e||!DATA.length)return;if((X().ack&&X().ack.v)===e.t||gvList().some(x=>!x.u&&!x.v))return;setX('ack',e.t)}
/* bài tự luận: app chấm ngay khi con nộp (src/39), bố mẹ xem và sửa được. st: null chưa soát, 1 đạt, 0 cần sửa */
const esAll=()=>LS('cb_es',[]);
function esPut(r){const L=esAll().filter(x=>x.id!==r.id);L.push(r);L.sort((a,b)=>(+a.c||0)-(+b.c||0));LW('cb_es',L.slice(-40))}
/* g: phần điểm 0–1, by: 'm' app chấm, 's' con tự soát, không có = bố mẹ chấm; nx nhận xét (25d) */
function esCham(id,k){const r=esAll().find(x=>x.id===id);if(!r||!k||r.st!=null)return;/* bố mẹ đã chấm trước thì giữ */Object.assign(r,{g:k.g,by:k.by,nx:String(k.nx||'').slice(0,200),st:k.g>=.75?1:0,seen:1,t:(+r.t||0)+1});/* t chỉ nhích 1: bố mẹ chấm ở máy khác (t mới hơn) luôn thắng khi đồng bộ */esPut(r);sync()}
function esAdd(q,got){if(role()==='parent'){toast('Máy bố mẹ: bài làm thử, không lưu vào mục bài tự luận.');return}const P=scrPack(q),r={id:Date.now().toString(36),c:Date.now(),t:Date.now(),u:cur?cur.id:'',n:cur?String(cur.title).slice(0,60):'',q:String(q.q||'').slice(0,600),a:String(got||'').slice(0,2000),r:String(q.sampleAnswer||q.ans||'').slice(0,1500),p:+q.points||0,st:null};if(q._lai)r.l=1;if(P&&P.d)r.d=P.d;if(P&&P.c)r.np=P.c;/* nháp đặt tính; r.c là giờ nộp */esPut(r);sync();return r.id}
function esMark(id,st,loi){const r=esAll().find(x=>x.id===id);if(!r)return;r.st=st;r.g=st?1:0;delete r.by;delete r.nx;if(loi)r.m=loi;else delete r.m;r.t=Date.now();delete r.seen;esPut(r);sync()}
/* đổi khi có bài mới, bài vừa chấm: để trang Giao bài đang mở tự vẽ lại */
const esDau=()=>esAll().reduce((a,r)=>a+(+r.t||0),0);
const esWait=()=>esAll().filter(x=>x.st==null);
/* lời nhắn bố mẹ đang gõ dở, giữ lại khi trang vẽ lại */
const esNh={};
function esItem(r,act){return `<div class="wrong"><small class="pvmu">${r.l?'🔁 Con làm lại · ':''}${esc(r.n||'Bài kiểm tra')} · ${hm(r.c)} ngày ${new Date(r.c).toLocaleDateString('vi-VN')}${r.p?' · '+String(r.p).replace('.',',')+' điểm':''}</small><br><b>${esc(r.q)}</b><div class="hintbox"><b>Bài trả lời của con:</b><br>${esc(r.a)}</div>${r.d?`<canvas class="rvd" data-dr="es${esc(r.id)}"></canvas>`:''}${r.np?`<div class="rvs"><small>✏️ Nháp của con</small>${colMini(r.np)}</div>`:''}${r.r?`<p style="margin:4px 0">Đáp án mẫu: <b style="color:var(--okc)">${esc(r.r)}</b></p>`:''}${r.by?`<p style="margin:4px 0"><b>${r.by==='m'?'🤖 App chấm':'🙋 Con tự soát theo hướng dẫn'}: ${tlDiem(r.g*(+r.p||1))}/${tlDiem(+r.p||1)} điểm.</b> ${esc(r.nx||'')}</p>`:act&&r.st!=null?`<p style="margin:4px 0"><b>Bố mẹ đã chấm: ${r.st?'✅ Đạt':'✏️ Cần sửa'}</b></p>`:''}${r.m?'<p style="margin:4px 0">💬 Bố mẹ nhắn: '+esc(r.m)+'</p>':''}${act?`<input class="esm" data-em="${esc(r.id)}" maxlength="160" value="${esc(esNh[r.id]||'')}" placeholder="Nhắn con một câu (không bắt buộc)" aria-label="Lời nhắn cho con"><div class="row" style="justify-content:flex-start"><button class="big essayReviewYes" data-es="${esc(r.id)}">✓ Đạt</button><button class="ghost essayReviewNo" data-es="${esc(r.id)}">Cần sửa</button></div>`:`<b>${r.st==null?'⏳ Con chưa soát bài':r.st?'✅ Đạt':'✏️ Cần sửa'}</b>`}</div>`}
/* thẻ chờ chấm thu còn một dòng để Tổng quan vừa một màn; đang chấm dở thì giữ mở */
let esMo=false;
function esCard(){const W=esWait(),A=esAll().filter(r=>r.by&&dayStr(r.c)===dayStr()).reverse(),y=A.filter(r=>!r.st).length,L=A.concat(W);return L.length?`<details class="pcard" id="esCard" ${esMo?'open':''} style="border:2px solid var(--sun,#ffc93c)"><summary><span>✍️ ${A.length?'App đã chấm '+A.length+' bài tự luận hôm nay'+(y?' · '+y+' bài chưa đạt':''):W.length+' bài tự luận con chưa soát'}</span><i>Xem</i></summary><small class="pvmu">App chấm và cho điểm. Bố mẹ chỉ bấm khi muốn sửa kết quả.</small>${L.slice(0,5).map(r=>esItem(r,1)).join('')}</details>`:''}
function esOn(redraw){const B=$('#modalBox'),D={};esAll().forEach(r=>{if(r.d)D['es'+r.id]=r.d});paintDraws(B,D);{const c=$('#esCard');if(c)c.ontoggle=()=>{esMo=c.open}}B.querySelectorAll('.esm').forEach(e=>e.oninput=()=>{esNh[e.dataset.em]=e.value});B.querySelectorAll('.essayReviewYes,.essayReviewNo').forEach(b=>b.onclick=()=>{const lo=b.closest('.wrong').querySelector('.esm');esMark(b.dataset.es,b.classList.contains('essayReviewYes')?1:0,lo?lo.value.trim():'');delete esNh[b.dataset.es];toast('Đã chấm. Kết quả sẽ hiện trên máy của con.');redraw()})}
function esKid(){const W=esWait().slice(-3),L=esAll().filter(x=>x.st!=null&&!x.by&&!x.seen).slice(-4);return(W.length?'<section class="esk" id="esCho" role="status"><b>✍️ Con còn bài tự luận chưa soát</b>'+W.map(r=>'<p>'+esc(r.q.slice(0,90))+'</p><button class="big" data-soat="'+esc(r.id)+'">✓ Soát bài để có điểm</button>').join('')+'</section>':'')+(L.length?'<section class="esk" id="esKid" role="status"><b>✍️ Bố mẹ đã xem bài của con</b>'+L.map(r=>'<p>'+(r.st?'✅ Đạt: ':'✏️ Cần sửa: ')+esc(r.q.slice(0,90))+'</p>'+(r.m?'<p>💬 Bố mẹ nhắn: '+esc(r.m)+'</p>':'')+(r.st?'':'<button class="big" data-lai="'+esc(r.id)+'">✏️ Làm lại câu này</button>')).join('')+'<button class="ghost" id="esSeen">Con biết rồi</button></section>':'')}
/* con làm lại câu bố mẹ chấm "Cần sửa": mở đúng câu đó (có hình, nháp như trong đề); nộp xong app chấm thành một bài mới */
function esLai(id){const r=esAll().find(x=>x.id===id);if(!r)return;const u=Object.values(ALL).flat().find(x=>x.id===r.u),g=((u&&u.questions)||[]).find(x=>String(x.q||'').slice(0,600)===r.q),q=Object.assign({type:'essay',q:r.q,sampleAnswer:r.r,points:r.p},g||{},{section:'✏️ Con làm lại',show:true,lang:'vi',_lai:1});q.say=q.say||q.q.replace(/_+/g,' chỗ trống ');delete q._scr;
 if(u){sub=subOf(u);DATA=ALL[sub]||DATA}cur=u||null;PLAN=null;ACC=null;$('#playTitle').textContent='✏️ Làm lại: '+(r.n||'câu tự luận');show('playView');QZ=0;$('#btnBack').onclick=()=>askLeave(()=>show('home'));
 tquiz(-1,[q],{expired:false,finished:false,onComplete(){LW('cb_es',esAll().map(x=>x.id===id?Object.assign(x,{seen:1}):x));cur=null/* xong thì về trang chủ, không rủ sang chặng khác */}})}
/* kho dữ liệu lớn (Code-v5) */
let blBusy=0;const blErr={};
function blLocal(){const o={},ok=/^\w{1,11}$/;((X().custom&&X().custom.v)||[]).forEach(u=>{if(ok.test(u.id))o['q'+u.id]={t:+u.t||+u.createdAt||1,v:u}});
 mathVariantData().forEach(v=>{if(ok.test(v.id)){const A=v.attempts||[];o['m'+v.id]={t:Math.max(+v.createdAt||1,A.length?+A[A.length-1].at||0:0),v}}});esAll().forEach(r=>{if(ok.test(r.id)){const v=Object.assign({},r);delete v.seen;o['e'+r.id]={t:+r.t||1,v}}});return o}
function blPut(k,v){if(!v||!v.id)return;if(k[0]==='e')return esPut(v);const f=k[0]==='q'?'custom':'mathVariants',x=X(),L=((x[f]&&x[f].v)||[]).filter(u=>u.id!==v.id);L.push(v);L.sort((a,b)=>(+a.createdAt||0)-(+b.createdAt||0));x[f]={v:f==='custom'?L:L.slice(-20),t:Date.now()};LW('shushi_x',x)}
async function syBlobs(j){if(!j||!j.ok)return;if(j.v)CB.set('cb_sv',String(j.v));if(!(j.v>=5)||!j.bi||blBusy||!fam)return;blBusy=1;const F=fam;let ch=0;
 try{const L=blLocal(),B=j.bi,M=LS('cb_bs',{});if(M.f!==F){M.f=F;M.g={};M.s={}}
  for(const k in B){const lt=L[k]?L[k].t:0;if(B[k].t<=lt||(k[0]!=='q'&&(M.g[k]||0)>=B[k].t))continue;const r=await fetch(SYNC_URL+'?c='+F+'&bk='+k).then(r=>r.json()).catch(()=>null);if(fam!==F)return;if(r&&r.ok&&r.d){blPut(k,JSON.parse(r.d));M.g[k]=r.t;ch=1}}
  for(const k of Object.keys(L).sort((a,b)=>(L[b].v.del||0)-(L[a].v.del||0))){if(L[k].t<=(B[k]?B[k].t:0)||M.s[k]===L[k].t||blErr[k]&&blErr[k].t===L[k].t)continue;const r=await fetch(SYNC_URL,{method:'POST',body:JSON.stringify({c:F,op:'blob',k,t:L[k].t,d:JSON.stringify(L[k].v)})}).then(r=>r.json()).catch(()=>null);if(fam!==F)return;if(r&&r.ok){M.s[k]=L[k].t;delete blErr[k];ch=1;if(L[k].v.del)for(const z in blErr)if(blErr[z].full)delete blErr[z]}else if(r&&(r.big||r.full||r.bad)){blErr[k]={t:L[k].t,big:!!r.big,full:!!r.full};ch=1}}
  LW('cb_bs',M);
  if(ch){pkMap();applyCustomUnits();if(DATA.length&&!$('#home').classList.contains('hide'))renderMap();pvLive()}ackScreen()
 }catch(e){}finally{blBusy=0}}
/* id cũ dài (tcustom_…, mv-…) bị cắt khi đồng bộ nhật ký → đổi sang id ngắn, giữ sao/lịch sử. Mọi máy đổi ra cùng một id. */
function migIds(){const x=X(),mp={},h=s=>{let a=5381;for(let i=0;i<s.length;i++)a=(a*33+s.charCodeAt(i))%2176782336;return a.toString(36).padStart(6,'0')};
 ((x.custom&&x.custom.v)||[]).forEach(u=>{if(u.id.length>8)mp[u.id]=u.id[0]+'c'+h(u.id)});((x.mathVariants&&x.mathVariants.v)||[]).forEach(v=>{if(v.id.length>8)mp[v.id]='m'+h(v.id)});
 if(!Object.keys(mp).length)return;x.custom&&x.custom.v.forEach(u=>u.id=mp[u.id]||u.id);x.mathVariants&&x.mathVariants.v.forEach(v=>v.id=mp[v.id]||v.id);
 const sc=x.screen&&x.screen.v;if(sc){['items','mathVariantIds'].forEach(k=>{if(sc[k])sc[k]=sc[k].map(i=>mp[i]||i)});x.screen.t=Date.now()}
 if(LW('shushi_x',x)===false)return;for(const k in mp)if(prog[k]){prog[mp[k]]=prog[k];delete prog[k]}CB.set(KEY,JSON.stringify(prog));const H=histOf();H.forEach(e=>{for(const k in mp)if(e.i===k||e.i===k.slice(0,12))e.i=mp[k]});LW('shushi_hist',H);const A=LS('shushi_alog',[]);A.forEach(e=>{if(mp[e.u])e.u=mp[e.u]});LW('shushi_alog',A)}
