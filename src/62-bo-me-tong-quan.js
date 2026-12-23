/* ---------- 🌟 Tóm tắt cho bố mẹ (từ 2026-12-19g): CHỈ ĐỌC nhật ký shushi_alog, không ghi khoá nào.
   Mức của từng bài là NHẬN ĐỊNH của máy theo quy tắc đề xuất V2 (TIEU-CHI-NGHIEM-THU 5.1); thiếu bằng chứng thì "Chưa đủ dữ liệu".
   Toán: cần ≥ 2 câu tự nhập/đặt tính đúng không gợi ý + 1 câu lời văn/vận dụng. Tiếng Anh, Tiếng Việt (chọn đáp án, không bắt gõ): đúng ≥ 85%, ≥ 4 từ/câu khác nhau, ≥ 2 ngày. ---------- */
const PS_ST={tt:['✓','Thành thạo','#16a34a'],ht:['◐','Đang hình thành','#c98a00'],ol:['↻','Cần ôn lại','#d9652e'],cn:['!','Chưa nắm vững','#dc3c3d'],cd:['?','Chưa đủ dữ liệu','#7b8189']};
const PS_ERR={nho:['Quên nhớ 1 khi cộng','Cho con dùng que tính: đủ 10 que lẻ thì bó thành 1 chục, đem sang hàng chục.'],nhothua:['Nhớ thừa khi chưa đủ 10','Hỏi con: "Hàng đơn vị cộng ra bao nhiêu, đã đủ 10 chưa?" trước khi nhớ.'],dau:['Nhầm phép cộng với phép trừ','Đọc đề cùng con, hỏi "thêm vào hay bớt đi?" rồi mới chọn phép tính.'],muon:['Quên mượn khi trừ (lấy số lớn trừ số bé)','Dùng que tính: số trên không đủ để bớt thì tháo 1 bó chục ra.'],tra:['Mượn rồi nhưng quên trả 1 ở hàng chục','Nhắc con: đã mượn 1 chục thì hàng chục phải trừ thêm 1.'],nhancong:['Nhầm nhân thành cộng','Cho con xếp 3 nhóm, mỗi nhóm 2 đồ vật, đếm để thấy 2 × 3 = 2 + 2 + 2.'],bang:['Nhớ nhầm bảng nhân','Đọc to bảng nhân cùng con 5 phút mỗi ngày.'],nguoc:['Tìm số nhưng làm ngược phép tính','Vẽ sơ đồ "phần và tổng" cùng con trước khi tính.'],lech:['Tính lệch 1','Nhắc con tính xong thì thử lại bằng phép tính ngược.'],xep:['Xếp sai thứ tự số','Cùng con so sánh hàng trăm trước, rồi hàng chục, hàng đơn vị.'],pheptinh:['Chọn nhầm dấu phép tính','Cho con kể lại đề bằng lời của mình, hỏi "gộp, bớt, lấy nhiều lần hay chia đều?".'],tinh:['Viết đúng phép tính nhưng tính sai','Con đã hiểu đề. Nhắc con tính lại một lần trước khi bấm ✓.'],doicho:['Viết đổi chỗ hai số','Hỏi con: "Mỗi nhóm có mấy? Có mấy nhóm?" rồi mới viết phép nhân.'],laysai:['Lấy nhầm số trong đề','Cho con gạch chân các số trong đề trước khi viết phép tính.']};
const PS_TIP={cn:'Ngồi cùng con làm lại 3–4 câu của bài này, hỏi "Con làm thế nào?". Chỉ hỏi, không nhắc.',ol:'Cho con làm bài Ôn tập 5 phút để nhớ lại.',ht:'Hỏi con giải thích cách làm 1 câu của bài này bằng lời của con.',cd:'Cho con làm thêm bài này vào một ngày khác để có đủ bằng chứng.',tt:'Thỉnh thoảng hỏi con giải thích lại cách làm.'};
let psTyp={};
function psTyped(g){if(psTyp[g]==null){let t=null;try{const q=G[g]();t={typ:!!(q.col||!q.opts||q.num),k:(q.opts||[]).length||4}}catch(e){t={typ:false,k:4}}psTyp[g]=t}return psTyp[g]}
function psUnitOf(e){if(e.g){const u=(ALL.toan||[]).find(u=>!u.test&&(u.gen||[]).some(x=>x.slice(0,14)===e.g));if(u)return u}return Object.values(ALL).flat().find(x=>x.id===e.u&&!x.test)||null}
function psEval(ev,u){const DAY=864e5,s=subOf(u),gFull=g=>(u.gen||[]).find(x=>x.slice(0,14)===g)||g,
  typ=e=>s==='toan'&&e.g&&psTyped(gFull(e.g)).typ,w=e=>{let x=typ(e)?1:(s==='toan'&&e.g?1-1/psTyped(gFull(e.g)).k:2/3);return e.h?x/2:x},
  choice=s!=='toan'||!(u.gen||[]).some(g=>psTyped(g).typ),VDR=/loi-van|hon-kem|tim-so|bieu-thuc|so-sanh-b|chu-so/,needVD=(u.gen||[]).some(g=>VDR.test(g))?1:0,needK=Math.min(2,new Set(u.gen||[]).size),core=E=>{
  const T=E.reduce((a,e)=>a+w(e),0),days=new Set(E.map(e=>dayStr(e.t))).size,L=E.slice(-10),W=L.reduce((a,e)=>a+w(e),0),P=W?L.reduce((a,e)=>a+(e.ok?w(e):0),0)/W:0,er={};
  L.forEach(e=>{if(e.ok)return;let x=null;try{x=errWhy({q:e.q,ans:e.r},e.a)}catch(z){}if(x)er[x.k]=(er[x.k]||0)+1});
  const top=Object.entries(er).sort((a,b)=>b[1]-a[1])[0],tn=E.filter(e=>typ(e)&&e.ok&&!e.h).length,vd=E.filter(e=>e.ok&&VDR.test(e.g||'')).length,
  khac=new Set(E.filter(e=>e.ok&&!e.h).map(e=>s==='toan'?e.g:e.r)).size,d={T,days,P,top,tn,vd,khac,choice,needVD,needK,n:E.length,ok:E.filter(e=>e.ok).length};
  if(T<6||days<2)d.st='cd';else if(P<.5||(top&&top[1]>=3))d.st='cn';
  else if(choice?(P>=.85&&khac>=4):(P>=.85&&tn>=2&&vd>=needVD&&khac>=needK))d.st='tt';else d.st='ht';return d};
 let d=core(ev);
 for(let i=ev.length-1;i>=1;i--)if(ev[i].t-ev[i-1].t>=7*DAY){if(core(ev.slice(0,i)).st==='tt'){const k=ev.slice(i,i+3),sai=k.filter(e=>!e.ok).length;d.ol={nghi:Math.round((ev[i].t-ev[i-1].t)/DAY),k:k.length,sai};if(sai>=2)d.st='ol'}break}
 d.last=ev.length?ev[ev.length-1].t:0;return d}
function psWhy(d){const L=(ok,t)=>`<li>${ok?'✅':'⬜'} ${t}</li>`,p=Math.round(d.P*100);let h=`<ul style="margin:4px 0;padding-left:4px;list-style:none">`+L(d.T>=6,`Đủ số câu (điểm tin cậy ${d.T.toFixed(1)}/6; câu chọn đáp án tính ít hơn câu tự gõ)`)+L(d.days>=2,`Làm ở ${d.days} ngày (cần ≥ 2)`);
 if(d.st==='cd')return h+'</ul><small>Chưa đủ hai điều trên nên máy chưa nói con giỏi hay yếu.</small>';
 if(d.ol)h+=L(d.ol.sai<2,`Làm lại sau ${d.ol.nghi} ngày nghỉ: sai ${d.ol.sai}/${d.ol.k} câu`);
 h+=L(d.P>=.5,`Đúng ngay lần đầu ${p}% ở 10 câu gần nhất`)+(d.top?L(d.top[1]<3,`Lỗi lặp nhiều nhất: ${esc((PS_ERR[d.top[0]]||[d.top[0]])[0])} (${d.top[1]} lần)`):'');
 if(d.st==='cn'||d.st==='ol')return h+'</ul>';
 h+=L(d.P>=.85,'Đúng từ 85% trở lên');h+=d.choice?L(d.khac>=4,`Đúng ở ≥ 4 từ/câu khác nhau (có ${d.khac})`):L(d.tn>=2,`≥ 2 câu tự gõ/đặt tính đúng không gợi ý (có ${d.tn})`)+(d.needVD?L(d.vd>=1,`≥ 1 câu lời văn/vận dụng đúng (có ${d.vd})`):'')+(d.needK>1?L(d.khac>=2,`≥ 2 dạng câu khác nhau (có ${d.khac})`):'');return h+'</ul>'}
/* Góc bố mẹ V2: số liệu chung cho Tổng quan và Học tập (chỉ đọc nhật ký, như tab Tóm tắt 19g) */
let lnS='all',lnF='all',lnO='';
const PV_G={tt:['tt'],ht:['ht'],giup:['cn','ol'],cd:['cd']},PV_GN={tt:['✓','Có bằng chứng nắm vững','ok'],ht:['◐','Đang hình thành','mid'],giup:['!','Cần ôn hoặc quan sát thêm','warn'],cd:['?','Chưa đủ dữ liệu','neu']},PV_SUB=['toan','tv','en'];
function psAll(){const A=allLog().filter(e=>e.u!=='on'||e.g),by={};A.forEach(e=>{const u=psUnitOf(e);if(!u)return;(by[u.id]=by[u.id]||{u,ev:[]}).ev.push(e)});
 return {A,S:Object.values(by).map(x=>Object.assign(x,{d:psEval(x.ev,x.u),s:subOf(x.u)})),nd:new Set(A.map(e=>dayStr(e.t))).size}}
function psTip(x){let k=x.d.top&&PS_ERR[x.d.top[0]]?x.d.top[0]:null;if(!k)x.ev.slice(-10).forEach(e=>{if(!e.ok&&!k){try{const r=errWhy({q:e.q,ans:e.r},e.a);if(r&&PS_ERR[r.k])k=r.k}catch(z){}}});return k?PS_ERR[k][1]:PS_TIP[x.d.st]}
const psWhyShort=d=>d.top?`sai ${d.top[1]} lần cùng lỗi "${esc((PS_ERR[d.top[0]]||[d.top[0]])[0])}" trong 10 câu gần nhất`:`đúng ngay ${Math.round(d.P*100)}% ở 10 câu gần nhất, làm trong ${d.days} ngày`;
 
function mergeRemoteProgress(current,incoming,generation,previousGeneration){const out=+generation===+previousGeneration?Object.assign({},current):{};for(const k in incoming)out[k]=(out[k]||0)|(+incoming[k]||0);return out;}
function assignmentProgress(total,bits){
 const n=Math.min(8,Math.max(0,+total||0)),v=(+bits||0);let done=0;
 for(let i=0;i<n;i++)if(v&(1<<i))done++;
 return {done,total:n,started:done>0,complete:n>0&&done===n};
}
function assignedWorkSummary(S){
 const sc=(X().screen&&X().screen.v)||{},mode=(sc.mode||'all')==='all'&&(sc.items||[]).length?'selected':sc.mode||'all';
 if(mode!=='selected'&&mode!=='tests')return '';
 const all=Object.values(ALL).flat(),units=mode==='tests'?all.filter(u=>u.test):all.filter(u=>(sc.items||[]).includes(u.id));
 if(!units.length)return '<div class="pvc"><h4 style="margin:0 0 6px">🎯 Tiến độ bài bố mẹ giao</h4><p class="pvmu" style="margin:0">Bố mẹ chưa chọn bài nào.</p></div>';
 const rows=units.map(u=>{
  const p=assignmentProgress(nSteps(u),remoteProg[u.id]),x=S.find(z=>z.u.id===u.id);
  const started=p.started||!!x,status=!remoteProgReady?'Chưa có dữ liệu đồng bộ':p.complete?'Hoàn thành':started?'Đang làm':'Chưa bắt đầu';
  const result=x?(' · '+x.d.ok+'/'+x.d.n+' câu đúng'):'';
  return {u,p,status,result,hasResult:!!x,started};
 });
 const done=remoteProgReady?rows.filter(x=>x.p.complete).length:0,started=remoteProgReady?rows.filter(x=>x.started&&!x.p.complete).length:0,not=remoteProgReady?rows.filter(x=>!x.started).length:0;
 const summary=remoteProgReady?done+'/'+units.length+' hoàn thành · '+started+' đang làm · '+not+' chưa bắt đầu':'Chưa nhận được tiến độ từ máy con';
 const list=mode==='selected'?'<div style="max-height:220px;overflow:auto;display:grid;gap:7px;margin-top:8px">'+rows.map(x=>'<div style="padding:7px 9px;background:var(--soft);border-radius:10px"><b>'+esc(x.u.title)+'</b><br><small class="pvmu">'+x.status+' · '+x.p.done+'/'+x.p.total+' chặng'+x.result+'</small>'+(x.hasResult?' <button class="pvlink" data-pt="learn" data-ls="all" data-lf="all" data-lo="'+esc(x.u.id)+'">Xem kết quả →</button>':'')+'</div>').join('')+'</div>':'<p class="pvmu" style="margin:6px 0 0">Hiện có '+units.length+' đề kiểm tra Toán. Tiến độ trên tính cả đề con đã hoàn thành trước đó. <button class="pvlink" data-pt="ach">Xem lịch sử bài làm →</button></p>';
 return '<div class="pvc"><h4 style="margin:0 0 6px">🎯 Tiến độ bài bố mẹ giao</h4><b>'+summary+'</b>'+list+(mode==='selected'?'<small class="pvmu" style="display:block;margin-top:7px">Tiến độ hiện tại có tính cả chặng con đã hoàn thành trước khi bố mẹ giao bài.</small>':'')+'</div>';
}
/* 🏠 Tổng quan (thay tab 🌟 Tóm tắt + 📊 Hôm nay): hôm nay, theo môn, 4 nhóm kỹ năng, 1–2 gợi ý có căn cứ, bài hôm nay; tự cập nhật 20 giây khi có mã gia đình */
let sumMore=false;
/* nút Giao đặt ngay cạnh kỹ năng/gợi ý (22d): chỉ gọi giveIt, không đổi chế độ, không ẩn bài khác */
const gxBtn=u=>{const g=gvList().find(x=>x.id===u.id),on=g&&!g.ok;return `<button type="button" class="${on?'ghost':'big'}" data-gx="${esc(u.id)}" ${on?'disabled':''}>${on?'✓ Đã giao':'＋ Giao bài này cho con'}</button>${on&&gvSent()?'<small class="pvmu">'+gvSent()+'</small>':''}`};
function gxOn(redraw){$('#modalBox').querySelectorAll('[data-gx]').forEach(b=>b.onclick=()=>{if(giveIt(b.dataset.gx)){toast(gvSaid('Đã giao. Bài đứng đầu danh sách của con.'));redraw(b.dataset.gx)}})}
function parentSum(again){const keepY=again&&$('#psSum')?$('#modalBox').scrollTop:0;if(!again)clearInterval(watchT);const DAY=864e5,now=Date.now(),{A,S,nd}=psAll(),d0=dayStr();
 const T=A.filter(e=>dayStr(e.t)===d0),W=T.filter(e=>!e.ok),T7=A.filter(e=>e.t>now-7*DAY),m7=Math.round(T7.reduce((a,e)=>a+Math.min(e.ms||0,18e4),0)/6e4),
  lv=remLive&&now-remLive.t<18e4?remLive:null,P=getPlan(),la=lockAt(),grp=k=>S.filter(x=>PV_G[k].includes(x.d.st)).sort((a,b)=>b.d.last-a.d.last),
  G={tt:grp('tt'),ht:grp('ht'),giup:grp('giup'),cd:grp('cd')},nEv=S.filter(x=>x.d.st!=='cd').length;
 const sCard=s=>{const X=S.filter(x=>x.s===s).sort((a,b)=>b.d.last-a.d.last),t=T.filter(e=>{const u=psUnitOf(e);return u&&subOf(u)===s}),c=k=>X.filter(x=>PV_G[k].includes(x.d.st)).length,
   pl=!X.length?['neu','Chưa đủ dữ liệu']:c('giup')?['warn','Cần hỗ trợ: '+c('giup')+' bài']:c('ht')?['mid','Đang hình thành']:c('tt')?['ok','Có bài nắm vững']:['neu','Chưa đủ dữ liệu'];
   return `<button class="pvc pvbtn" data-pt="learn" data-ls="${s}" data-lf="all"><span class="pvsj"><span class="pvic">${SUBJ[s].ic}</span><span><b>${esc(SUBJ[s].name)}</b><br><small class="pvmu">${t.length?'Hôm nay '+t.length+' câu, đúng ngay '+t.filter(e=>e.ok).length:'Hôm nay chưa học'}</small></span></span><span class="pvpill ${pl[0]}">${pl[1]}</span><small class="pvmu">${X.length?'Gần nhất: '+esc(X[0].u.title):'Con chưa làm câu nào của môn này.'}</small></button>`};
 const tip=(x,big)=>`<div class="pvtip"><b>💡 ${esc(psTip(x))}</b><br><small class="pvmu">Cho bài: ${esc(uName(x.u.id))}. 👁 Căn cứ: con ${psWhyShort(x.d)}. 🤖 Máy nhận định: ${PS_ST[x.d.st][1]}.</small><div class="pvact">${gxBtn(x.u)}<button class="pvlink" data-pt="learn" data-ls="${x.s}" data-lf="all" data-lo="${x.u.id}">Xem bằng chứng →</button></div></div>`,
  TP=G.giup.concat(G.ht).slice(0,2),td=tdParent().L,ms=minsShown();
 modal(`<div class="pv2" data-v="sum"><h3>Góc bố mẹ</h3>${ptabs('sum')}${CB.canhBao()}${skLine()}
 <p class="pvmu" style="margin:0">${fam?(role()==='parent'?'📱 Máy bố mẹ · ':'')+'Cập nhật lúc '+hm(now)+(pull.v2===false?'. Để xem từng câu từ máy khác, cần cập nhật Apps Script đồng bộ (bản v2).':''):'Chưa kết nối máy khác: chỉ thấy bài làm trên máy này. <button class="pvlink" data-pt="all" data-go="pvKn">Kết nối thiết bị →</button>'}</p>
 ${lv?`<div class="pvlive">🟢 Con đang học: <b>${esc(uName(lv.u))}</b> · ${esc(lv.k)} ${lv.n}/${lv.of}</div>`:''}
 <div class="pvc" id="psSum"><h4 style="margin:0 0 8px">📅 Hôm nay của ${kid?esc(kid):'con'}</h4><div class="ps3"><div><b>${td.filter(x=>x.ok).length}/${td.length}</b><small class="pvmu">việc xong</small></div><div><b>${ms}${la?'/'+la:''}</b><small class="pvmu">phút học</small></div><div><b>${T.length?T.length-W.length+'/'+T.length:'–'}</b><small class="pvmu">${T.length?'câu đúng ngay':'chưa làm câu nào'}</small></div></div>
 ${W.length||la&&ms>=la-10?`<div class="pvact">${W.length?`<button class="ghost" id="psWr">❌ Xem ${W.length} câu sai</button>`:''}${la&&ms>=la-10?'<button class="ghost" id="ps15">⏰ Cho học thêm 15 phút</button>':''}</div>`:''}</div>
 ${gvWarn()}${esCard()}
 ${wkLine()}
 ${TP.length?'<h4 class="pvh">Nên giúp con</h4>'+tip(TP[0]):'<p class="pvmu" style="margin:0">💡 '+(nEv?'Hiện chưa thấy bài nào cần bố mẹ giúp thêm.':'Chưa đủ dữ liệu để gợi ý. Con làm thêm vài buổi thì gợi ý sẽ hiện ở đây.')+'</p>'}
 ${loiLine()}
 ${role()!=='parent'&&gaMoi()?`<button class="pvlink" data-pt="rev">🎙️ Con vừa đọc to ${gaMoi()} bài, bấm để nghe →</button>`:''}
 <details id="pvSumMore" ${sumMore?'open':''}><summary>Xem thêm: từng môn, kỹ năng, bài hôm nay ▾</summary>
 <div class="pvc"><h4 style="margin:0 0 6px">📅 Bài hôm nay của con</h4>${tdHtml()}<small class="pvmu">Lớp đang học tuần ${wkNow()}. <button class="pvlink" data-pt="assign" data-go="pvWk">Đổi tuần học, giao thêm bài →</button></small></div>
 ${nd<14?`<p class="pvnote">App mới ghi được <b>${nd}</b> ngày học. Cần khoảng 14 ngày thì nhận định mới đáng tin; trước đó nhiều bài sẽ là "Chưa đủ dữ liệu".</p>`:''}
 <p class="pvmu" style="margin:0">${bLevel().ic} Cấp ${esc(bLevel().n)} · 7 ngày qua con làm bài khoảng ${m7} phút · ${S.length} bài có ghi nhận${nEv?', '+nEv+' bài đủ dữ liệu để máy nhận định':''}</p>
 <h4 class="pvh">Tình hình theo môn</h4><div class="pvg">${PV_SUB.filter(s=>SUBJ[s]).map(sCard).join('')}</div>
 ${assignedWorkSummary(S)}
 <h4 class="pvh">Kỹ năng của con <small class="pvmu">· 🤖 máy nhận định theo bằng chứng, có thể sai</small></h4>
 <div class="pvc pvlist">${Object.keys(PV_GN).map(k=>{const L=G[k],n=PV_GN[k];return `<button class="pvrow" data-pt="learn" data-ls="all" data-lf="${k}"><span class="pvpill ${n[2]}">${n[0]} ${n[1]}</span><b>${L.length}</b><small class="pvmu">${L.length?L.slice(0,3).map(x=>esc(x.u.title)).join(' · ')+(L.length>3?' …':''):'Không có'}</small><span aria-hidden="true">›</span></button>`}).join('')}</div>
 ${TP[1]?'<h4 class="pvh">Gợi ý khác</h4>'+tip(TP[1]):''}
 <div class="row"><button class="ghost" data-pt="rev">📝 Xem lại bài con làm →</button></div>
 <p class="pvmu" style="margin:0">👁 Số câu, số phút: máy ghi lại được. 🤖 Mức kỹ năng: nhận định của máy, không phải điểm, có thể sai. ❔ Chưa đủ dữ liệu: máy chưa kết luận.</p>
 </details>
 <div class="row"><button class="big" id="mOk">Đóng</button></div></div>`);
 $('#pvSumMore').ontoggle=e=>{sumMore=e.target.open};if(keepY)$('#modalBox').scrollTop=keepY;gxOn(()=>parentSum(1));
 if($('#psWr'))$('#psWr').onclick=()=>{rvDay=d0;rvAll=false;parentRev()};if($('#ps15'))$('#ps15').onclick=()=>{more15();toast('Đã mở thêm 15 phút cho hôm nay.');parentSum(1)};
 ptabsOn();$('#mOk').onclick=closeModal;esOn(()=>parentSum(1));
 if(!again&&typeof SYNC_URL!=='undefined'&&SYNC_URL&&fam){const up=()=>pull().then(()=>{if(!$('#modal').classList.contains('hide')&&$('#psSum')&&!/^(SELECT|INPUT|TEXTAREA)$/.test(document.activeElement.tagName))parentSum(1)}).catch(()=>{});up();watchT=setInterval(()=>{if(!document.hidden)up()},20000)}}
/* 📚 Học tập › 🧩 Kỹ năng: lọc theo môn và mức; mỗi bài có căn cứ (psWhy), câu sai gần nhất làm bằng chứng, lỗi hay gặp, gợi ý; tiến độ theo tuần; so với tuần trước; mức thành thạo ôn tập */
function parentLearn(){const {S}=psAll(),D=LS('shushi_scr',{}),now=Date.now(),DAY=864e5,opt=(v,n,c)=>`<option value="${v}" ${v===c?'selected':''}>${n}</option>`,
 X=S.filter(x=>(lnS==='all'||x.s===lnS)&&(lnF==='all'||PV_G[lnF].includes(x.d.st))).sort((a,b)=>b.d.last-a.d.last);
 const tb=X.map(x=>{const f=(a,b)=>x.ev.filter(e=>e.t>now-a*DAY&&e.t<=now-b*DAY),p=f(14,7),c=f(7,0),ok=L=>L.length>=3&&new Set(L.map(e=>dayStr(e.t))).size>=2;
  return ok(p)&&ok(c)?[x,p.filter(e=>e.ok).length/p.length,c.filter(e=>e.ok).length/c.length]:null}).filter(Boolean);
 const card=x=>{const d=x.d,W=x.ev.filter(e=>!e.ok).slice(-3).reverse(),ld=dayStr(d.last);
  return `<details class="pvsk" data-u="${esc(x.u.id)}" ${x.u.id===lnO?'open':''}><summary><span class="pvdot" style="background:${PS_ST[d.st][2]}">${PS_ST[d.st][0]}</span><span><b>${esc(uName(x.u.id))}</b><br><small class="pvmu">👁 ${d.n} câu, đúng ngay ${d.ok}, trong ${d.days} ngày, lần cuối ${new Date(d.last).toLocaleDateString('vi-VN')}</small></span><span class="pvpill">${PS_ST[d.st][1]}</span></summary>
  <div class="pvdet"><div><b>🤖 Vì sao máy nói "${PS_ST[d.st][1]}"</b>${psWhy(d)}</div>
  ${d.top?`<p style="margin:0"><b>⚠️ Lỗi hay gặp:</b> ${esc((PS_ERR[d.top[0]]||[d.top[0]])[0])} (${d.top[1]} lần trong 10 câu gần nhất)</p>`:''}
  <div><b>👁 Bằng chứng: ${W.length?'câu sai gần nhất (con chọn gì, nháp)':'con chưa sai câu nào ở bài này'}</b>${W.map(e=>revItem(e,D)).join('')}</div>
  <p class="pvtip"><b>💡 Bố mẹ có thể:</b> ${esc(psTip(x))}</p><div class="pvact">${gxBtn(x.u)}</div>
  <button class="pvlink" data-rd="${ld}">📝 Xem cả buổi làm ngày ${ld.split('-').reverse().slice(0,2).join('/')} →</button></div></details>`};
 const wk=wkNow(),ws=lnS==='toan'||lnS==='tv'?lnS:null,U=ws?(ALL[ws]||[]).filter(u=>!u.test&&(u.weeks||[]).length):[],
  wkH=ws?[wk-2,wk-1,wk,wk+1].filter(w=>w>=1).map(w=>{const L=U.filter(u=>u.weeks.includes(w));return `<div class="pvwk ${w===wk?'now':''}"><b>Tuần ${w}${w===wk?' · lớp đang học':''}</b>${L.length?L.map(u=>{const s=unitStars(u),n=nSteps(u);return `<div>${s>=n?'✅':s?'◐':'○'} ${esc(u.title)} <small class="pvmu">⭐ ${s}/${n}</small></div>`}).join(''):'<div class="pvmu">Không có bài</div>'}</div>`}).join(''):'';
 modal(`<div class="pv2" data-v="learn"><h3>Góc bố mẹ</h3>${ptabs('learn')}
 <div class="pvfil"><label>Môn <select id="lnS">${opt('all','Tất cả môn',lnS)}${PV_SUB.filter(s=>SUBJ[s]).map(s=>opt(s,SUBJ[s].ic+' '+SUBJ[s].name,lnS)).join('')}</select></label><label>Mức <select id="lnF">${opt('all','Tất cả mức',lnF)}${Object.keys(PV_GN).map(k=>opt(k,PV_GN[k][0]+' '+PV_GN[k][1],lnF)).join('')}</select></label></div>
 ${lnS==='all'&&lnF==='all'?loiCard():''}
 <p class="pvmu" style="margin:0">Mỗi bài là một kỹ năng. Mức là 🤖 nhận định tạm thời của máy. Bấm vào bài để xem căn cứ và câu con đã làm. Bài con chưa làm câu nào không hiện ở đây.</p>
 ${X.length?X.map(card).join(''):`<div class="pvc"><p style="margin:0">${S.length?'Không có bài nào ở mức này.':'❔ Chưa đủ dữ liệu: con chưa làm câu nào được ghi lại.'}</p></div>`}
 <h4 class="pvh">📅 Tiến độ theo tuần học${ws?' · '+esc(SUBJ[ws].name):''}</h4>${ws?`<div class="pvg">${wkH}</div><p class="pvmu" style="margin:0">⭐ là số sao con đã nhận trên số chặng của bài (máy ghi lại). Đổi tuần học ở Thiết lập.</p>`:`<p class="pvmu" style="margin:0">Chọn môn Toán hoặc Tiếng Việt để xem tiến độ theo tuần học. Tiếng Anh học theo Unit, không chia tuần.</p>`}
 <h4 class="pvh">📈 So với tuần trước</h4><div class="pvc">${tb.length?tb.map(([x,a,b])=>`<p style="margin:2px 0">${b>a+.1?'↗':b<a-.1?'↘':'→'} ${esc(uName(x.u.id))}: ${Math.round(a*100)}% → <b>${Math.round(b*100)}%</b> đúng ngay</p>`).join(''):'<p class="pvmu" style="margin:0">❔ Chưa đủ dữ liệu: chưa có bài nào con làm đủ ở cả 2 tuần để so.</p>'}</div>
 ${lnS==='all'||lnS==='toan'?tnCard():''}${mCard()}
 <div class="row"><button class="big" id="mOk">Đóng</button></div></div>`);
 ptabsOn();gxOn(id=>{lnO=id;parentLearn()});$('#mOk').onclick=closeModal;paintDraws($('#modalBox'),D);
 $('#lnS').onchange=e=>{lnS=e.target.value;parentLearn()};$('#lnF').onchange=e=>{lnF=e.target.value;parentLearn()};
 $('#modalBox').querySelectorAll('[data-rd]').forEach(b=>b.onclick=()=>{rvDay=b.dataset.rd;rvAll=true;parentRev()});
 if(lnO){const o=[...$('#modalBox').querySelectorAll('details[data-u]')].find(z=>z.dataset.u===lnO);lnO='';if(o)setTimeout(()=>o.scrollIntoView({block:'start'}),40)}}
/* 📚 Học tập › 🏅 Thành tích: huy hiệu, lịch sử làm bài, điểm kiểm tra, bảng sao (chuyển từ tab Tiến độ & cài đặt cũ) */
function parentAch(){let SC={};try{SC=JSON.parse(CB.get('shushi_scores')||'{}')}catch(e){}const k=Object.keys(SC),H=histOf().slice(-10).reverse(),all=Object.values(ALL).flat();
 modal(`<div class="pv2" data-v="ach"><h3>Góc bố mẹ</h3>${ptabs('ach')}
 <div class="pvg2"><div>${badgeCard(bLevel(),bCount(bAll()),bEarned())}</div>
 <div class="pvc"><h4 style="margin:0 0 6px">📋 Lịch sử làm bài (10 lần gần nhất)</h4>${H.length?'<table style="width:100%;font-size:15px;text-align:left"><tr><th>Ngày</th><th>Bài</th><th>Điểm</th></tr>'+H.map(x=>{const u=all.find(y=>y.id===x.i),dt=new Date(x.t);return '<tr><td>'+dt.getDate()+'/'+(dt.getMonth()+1)+' '+dt.getHours()+':'+String(dt.getMinutes()).padStart(2,'0')+'</td><td>'+esc(u?u.title:x.i)+'</td><td><b>'+esc(vn(x.s))+'</b> ('+esc(x.c)+'/'+esc(x.q)+')</td></tr>'}).join('')+'</table>':'<p class="pvmu" style="margin:0">❔ Chưa có lần làm bài nào.</p>'}
 ${k.length?'<p style="margin:8px 0 0"><b>Điểm kiểm tra cao nhất:</b> '+k.map(x=>{const u=(ALL.toan||[]).find(y=>y.id===x);return esc(u?u.title.replace('Kiểm tra: ',''):x)+': '+SC[x]}).join(' · ')+'</p>':''}</div></div>
 <details class="pvc"><summary><b>⭐ Bảng sao từng bài</b></summary><table><tr><th>Bài</th><th>Sao</th></tr>${all.map(u=>`<tr><td>${SUBJ[subOf(u)].ic} ${u.no}. ${esc(u.title)}</td><td>${unitStars(u)}/${nSteps(u)}</td></tr>`).join('')}</table></details>
 <p class="pvmu" style="margin:0">Sao và huy hiệu ghi nhận cố gắng của con. Mức hiểu từng kỹ năng xem ở mục 🧩 Kỹ năng.</p>
 <div class="row"><button class="big" id="mOk">Đóng</button></div></div>`);
 ptabsOn();$('#mOk').onclick=closeModal}
/* 📊 Hôm nay (cũ) gộp vào Tổng quan; tuần học, bài hôm nay, biệt danh, máy bố mẹ chuyển sang Thiết lập */
function parent(){parentSum()}

