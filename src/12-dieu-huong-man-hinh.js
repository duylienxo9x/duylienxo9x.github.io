/* ---------- điều hướng ---------- */
function show(v){if(nhacRun&&v!=='home'){nhacRun=0;stopSpeech()}/* con bấm vào bài khi lời chào chưa đọc xong */micStop();gaDung();lnStop();clearInterval(nxT);{const t=document.getElementById('trip');if(t)t.innerHTML=''}if(v!=='playView')QZ=0;['home','unitView','playView'].forEach(x=>$('#'+x).classList.toggle('hide',x!==v));$('#top').classList.toggle('hide',v!=='home');window.scrollTo(0,0);if(v==='home'){uXong='';if(window._upd&&!window._rl&&!gaBusy){/* đang cất bản ghi âm thì chưa tải lại */window._rl=1;return location.reload()}renderMap()}}
let mapG={},ISL=[],bankViewMode='topic',bankViewWeek=0;
document.addEventListener('click',e=>{const b=e.target.closest('[data-isl]');if(!b)return;mapG[sub]=ISL[+b.dataset.isl];renderMap();const y=document.getElementById('islands');if(y){const h=y.nextElementSibling;if(h)h.scrollIntoView({behavior:'smooth',block:'start'})}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-bank-view]');if(!b)return;bankViewMode=b.dataset.bankView==='week'?'week':'topic';renderMap()});
document.addEventListener('change',e=>{const x=e.target.closest('[data-bank-week]');if(!x)return;bankViewWeek=+x.value||1;renderMap()});
document.addEventListener('change',e=>{const x=e.target.closest('[data-math-variants-toggle]');if(!x)return;setX('mathVariantsEnabled',!!x.checked);renderMap()});
function applyKidScreenSettings(){
 if(role()==='parent'){$('#today').classList.remove('hide');return}
 const v=(X().screen&&X().screen.v)||{},mode=scMode(v);
 const show=(id,k)=>{const el=$(id);if(el)el.classList.toggle('hide',v[k]===false)};
 show('#todayPlan','today');show('#btnGames','games');show('#subj','subjects');show('#map','lessons');show('#btnReview','review');
 if(gvList(v).some(x=>!x.ok&&(x.u||x.v))){const t=$('#todayPlan');if(t)t.classList.remove('hide')}/* bố mẹ có giao bài thì luôn hiện Bài hôm nay */
 if(mode==='tests'||mode==='selected'){
  ['#todayPlan','#btnGames','#btnReview'].forEach(id=>{const el=$(id);if(el)el.classList.add('hide')});
  ['#subj','#map'].forEach(id=>{const el=$(id);if(el)el.classList.remove('hide')});if(mode==='selected')$('#subj').classList.add('hide');
 }
 {const T=$('#today'),P=$('#todayPlan');T.classList.toggle('hide',!!P&&P.classList.contains('hide')&&T.children.length===1)}/* không để lại khung xanh trống */
}
function assignedSubjectForMode(current,mode,chosen,assignedSubject,variantIds){
 if(mode==='tests')return assignedSubject&&ALL[assignedSubject]&&(ALL[assignedSubject]||[]).some(u=>u.test)?assignedSubject:(Object.keys(SUBJ).find(k=>(ALL[k]||[]).some(u=>u.test))||current);
 if(mode==='selected'){const hasItems=k=>(ALL[k]||[]).some(u=>chosen.includes(u.id))||(k==='toan'&&(variantIds||[]).length>0);return hasItems(current)?current:(Object.keys(SUBJ).find(hasItems)||current)}
 return current;
}
/* trang chủ con (22f): danh sách bài gập lại, bấm môn mới mở. Chỉ ẩn bằng CSS (lớp mshut), không đụng .hide của applyKidScreenSettings */
let mapOpen=false;
function mapShut(){const v=(X().screen&&X().screen.v)||{};return !mapOpen&&role()!=='parent'&&scMode(v)==='all'&&v.today!==false&&v.subjects!==false&&getPlan().items.length>0}
/* "Chỉ hiện bài được chọn": mọi bài nằm một tầng, cả ba môn chung một trang; bài chưa làm ở trên, bài tiếp theo to nhất, bài xong thu nhỏ ở dưới (25b) */
function nvHtml(L){const C=gvUT(L),D=L.filter(x=>x.ok),at=x=>x.v?`data-math-variant="${esc(x.id)}"`:`data-u="${x.id}"`,mon=x=>SUBJ[x.v?'toan':subOf(x.u)],n=x=>x.u&&nSteps(x.u)>1?` · xong ${Math.min(unitStars(x.u),nSteps(x.u))}/${nSteps(x.u)} chặng`:'';
 return `<section class="nv"><h2>${C.length?'🎯 Nhiệm vụ của con':'🎉 Con làm xong hết bài được giao rồi!'}</h2><p>Xong ${D.length}/${L.length} bài</p><div class="meter"><i style="width:${Math.round(D.length/L.length*100)}%"></i></div></section>`
 +C.map((x,k)=>`<button class="isle nvc${k?'':' next'}" ${at(x)}><span class="ball" style="background:${x.u?x.u.color:'#FFE9A8'}">${x.u?x.u.sticker:'🔁'}</span><span><b>${mon(x).ic} ${mon(x).name}</b><strong>${esc(gvName(x))}</strong><small>${esc(x.u&&x.u.vi||'')}${n(x)}</small><span class="go">▶ Làm bài</span></span></button>`).join('')
 +(D.length?`<div class="nvd"><h3>✅ Đã xong</h3>${D.map(x=>`<button class="ghost" ${at(x)}>⭐ ${esc(gvName(x))}</button>`).join('')}</div>`:'')}
function renderMap(){
 applyKidScreenSettings();
 const shut=Object.values(ALL).some(L=>L.length)&&mapShut();$('#home').classList.toggle('mshut',shut);
 const screenCfg=(X().screen&&X().screen.v)||{},viewMode=scMode(screenCfg),chosen=Array.isArray(screenCfg.items)?screenCfg.items:[],chosenVariantIds=Array.isArray(screenCfg.mathVariantIds)?screenCfg.mathVariantIds:[];
 // Trong chế độ giới hạn, tự chuyển tới môn có nội dung được giao nếu môn đang mở không có bài phù hợp.
 if(role()!=='parent'){const target=assignedSubjectForMode(sub,viewMode,chosen,screenCfg.subject,chosenVariantIds);if(target!==sub){sub=target;DATA=ALL[sub]||DATA}}
 const assignedVariants=sub==='toan'?mathVariantData().filter(v=>v.sourceKind==='exam'&&chosenVariantIds.includes(v.id)):[];
 $('#starTotal').textContent='⭐ '+(Object.values(ALL).flat().reduce((s,u)=>s+unitStars(u),0)+bBonus());$('#btnBadge').textContent=bLevel().ic+' Huy hiệu';if(overLimit())setTimeout(tickTime,50);
 const visibleSubjects=viewMode==='tests'?[sub]:viewMode==='selected'?Object.entries(SUBJ).filter(([k])=>(ALL[k]||[]).some(u=>chosen.includes(u.id))||(k==='toan'&&assignedVariants.length>0)).map(([k])=>k):Object.keys(SUBJ);$('#subj').innerHTML=visibleSubjects.map(k=>`<button class="${k===sub&&!shut?'on':''}" data-sub="${k}" aria-expanded="${k===sub&&!shut}">${SUBJ[k].ic} ${SUBJ[k].name}</button>`).join('');$('#subj').classList.toggle('hide',viewMode==='tests'||(viewMode==='selected'&&(role()!=='parent'||visibleSubjects.length<=1)));
 $('#btnBook').classList.toggle('hide',sub!=='tv'||viewMode==='tests'||viewMode==='selected');$('#btnReview').textContent='🔁 Ôn tập '+SUBJ[sub].name;
 const L=SUBJ[sub].label,wk=sub==='toan'||sub==='tv'?wkNow():0;
 const card=(u,nx)=>{const s=unitStars(u),n=nSteps(u),cw=wk&&(u.weeks||[]).includes(wk);
  const base=`<button class="isle${nx?' next':''}" data-u="${u.id}" style="border-color:${s>=n?'var(--green)':'transparent'}"><span class="ball" style="background:${u.color}">${u.sticker}</span><span><b>${u.lb||L} ${u.no}${u.sgk?' · SGK '+esc(u.sgk):''}${cw?' · 📍 tuần này':''}</b><strong>${esc(u.title)}</strong><small>${esc(u.vi||'')}</small><span class="st">${'⭐'.repeat(Math.min(s,n))}${'☆'.repeat(Math.max(0,n-s))}</span>${nx?'<span class="go">▶ Học tiếp</span>':''}</span></button>`;
  if(sub!=='toan')return base;
  const variants=mathVariantData().filter(v=>v.sourceKind==='exam'&&v.parentId===u.id&&(role()==='parent'||chosenVariantIds.includes(v.id)));if(!variants.length)return base;
  const links=variants.map(v=>`<button type="button" data-math-variant="${esc(v.id)}">🔁 Đề biến thể ${v.number||1} <small>${(v.attempts||[]).length?'· '+v.attempts.length+' lượt':'· Chưa làm'}</small></button>`).join('');
  return `<div class="math-card-wrap">${base}${links?`<div class="math-variants" aria-label="Đề biến thể của ${esc(u.title)}">${links}</div>`:''}</div>`;
 };
 const variantParentIds=new Set(assignedVariants.map(v=>v.parentId));
 const viewData=viewMode==='tests'?DATA.filter(u=>u.test):viewMode==='selected'?DATA.filter(u=>chosen.includes(u.id)||(sub==='toan'&&variantParentIds.has(u.id))):DATA;
 let main=viewData.filter(u=>!u.test&&(u.grp||'lop')==='lop');const tests=viewData.filter(u=>u.test),extra=viewData.filter(u=>!u.test&&(u.grp||'lop')!=='lop');
 const topicView=sub==='toan'&&viewMode==='all',weekOptions=topicView?[...new Set(DATA.filter(u=>!u.test&&(u.grp||'lop')==='lop').flatMap(u=>u.weeks||[]))].sort((a,b)=>a-b):[];
 if(topicView&&bankViewMode==='week'){if(!weekOptions.includes(bankViewWeek))bankViewWeek=weekOptions.includes(wk)?wk:(weekOptions[0]||1);main=main.filter(u=>(u.weeks||[]).includes(bankViewWeek))}
 const gOf=u=>topicView&&bankViewMode==='week'?`Tuần ${bankViewWeek}`:(u.chap||(sub==='en'?(u.no<=8?'Học kì 1':'Học kì 2'):'Bài học'));
 let nx=null;if(wk){const T=main.filter(u=>(u.weeks||[]).includes(wk));nx=T.find(u=>!done(u))||null}
 if(!nx)nx=main.find(u=>!done(u))||null;
 const curG=nx?gOf(nx):gOf(main[main.length-1]||{});
 const groups=[];main.forEach(u=>{const g=gOf(u);let G=groups.find(x=>x.g===g);if(!G)groups.push(G={g,u:[]});G.u.push(u)});
 const sum=a=>a.reduce((t,u)=>t+Math.min(unitStars(u),nSteps(u)),0)+'/'+a.reduce((t,u)=>t+nSteps(u),0);
 const pickG=mapG[sub]&&groups.some(x=>x.g===mapG[sub])?mapG[sub]:curG;
 const isl=groups.length>1?`<div class="islands" id="islands">${groups.map((G,k)=>`${k?'<span class="sea"></span>':''}<button class="iland${G.g===pickG?' on':''}${G.u.every(done)?' ok':''}" data-isl="${k}" aria-label="${esc(G.g)}">${G.g===curG?'<span class="owlm">'+OWL+'</span>':''}<span class="ib"><i>${G.u[0].sticker||'🏝️'}</i></span><small>${esc(G.g.replace(/^Chủ đề (\d+):\s*/,'$1. '))}</small><small>⭐ ${sum(G.u)}</small></button>`).join('')}</div>`:'';
 ISL=groups.map(G=>G.g);aboutDraw(groups,main,tests,extra,L);
 groups.sort((a,b)=>(b.g===pickG)-(a.g===pickG));
 const bankNav=topicView?`<div class="bank-nav"><b>📚 Ngân hàng Toán</b><button class="ghost ${bankViewMode==='topic'?'on':''}" data-bank-view="topic">Theo chủ đề</button><button class="ghost ${bankViewMode==='week'?'on':''}" data-bank-view="week">Theo tuần</button>${bankViewMode==='week'?`<label for="bankWeek">Tuần học</label><select id="bankWeek" data-bank-week>${weekOptions.map(n=>`<option value="${n}" ${n===bankViewWeek?'selected':''}>Tuần ${n}</option>`).join('')}</select>`:''}${role()==='parent'?``:''}</div>`:'';
 let html=bankNav+isl+groups.map(G=>G.g===pickG?`<h3 class="hk">${G.g===curG?'📍':'🏝️'} ${esc(G.g)}</h3>`+G.u.map(u=>card(u,u===nx)).join(''):`<details class="chap"><summary>${G.u.every(done)?'✅':'📘'} ${esc(G.g)} <small>⭐ ${sum(G.u)}</small></summary><div class="map">${G.u.map(u=>card(u,false)).join('')}</div></details>`).join('');
 if(topicView&&bankViewMode==='week'&&!main.length)html+='<div class="pcard"><h3>📭 Tuần này chưa có bài học</h3><p>Bố mẹ có thể chọn tuần khác hoặc chuyển về xem theo chủ đề.</p></div>';
 if(tests.length){/* đề Toán gom theo cấp (trường lv trong toan.json), cấp xếp theo số */
  const LV=[];tests.forEach(u=>{const g=u.lv||'';let G=LV.find(x=>x.g===g);if(!G)LV.push(G={g,u:[]});G.u.push(u)});LV.sort((a,b)=>(parseInt(a.g.replace(/\D+/,''))||99)-(parseInt(b.g.replace(/\D+/,''))||99));
  /* mỗi cấp là một nhóm ngay trên trang, không nằm trong một nhóm khác nữa: mở 1 lần là thấy đề (25b) */
  const nest=LV.length>1||LV[0].g,mo=G=>viewMode==='tests'&&G.u.includes(tests.find(u=>!done(u)))?' open':'';
  html+=nest?`<h3 class="hk">📝 Kiểm tra và đề thi (${tests.length}) <small>⭐ ${sum(tests)}</small></h3>`+LV.map(G=>`<details class="chap"${mo(G)}><summary>${G.u.every(done)?'✅':'📂'} ${esc(G.g||'Đề khác')} <small>(${G.u.length} ${G.u.every(u=>u.lt==='Luyện viết')?'bài':'đề'}) ⭐ ${sum(G.u)}</small></summary><div class="map">${G.u.map(u=>card(u,false)).join('')}</div></details>`).join('')
   :`<details class="chap"${viewMode==='tests'?' open':''}><summary>📝 Kiểm tra và đề thi (${tests.length}) <small>⭐ ${sum(tests)}</small></summary><div class="map">${tests.map(u=>card(u,false)).join('')}</div></details>`}
 if(extra.length)html+=`<details class="chap"><summary>${sub==='en'?'🌟 Học thêm: bảng chữ cái, từ vựng':'🚀 Thử thách thêm'} <small>⭐ ${sum(extra)}</small></summary><div class="map">${extra.map(u=>card(u,false)).join('')}</div></details>`;
 if(viewMode==='selected'||viewMode==='tests'){
  if(viewMode==='selected'&&role()!=='parent'&&gvList(screenCfg).some(x=>x.u||x.v))html=nvHtml(gvList(screenCfg).filter(x=>x.u||x.v));else{
  const taskItems=viewMode==='selected'?Object.values(ALL).flat().filter(u=>chosen.includes(u.id)):(ALL[screenCfg.subject||sub]||[]).filter(u=>u.test);
  const variantTasks=sub==='toan'?assignedVariants:[];
  const finished=taskItems.length>0&&taskItems.every(done);
  const status=taskItems.length?(finished?'<div class="pcard"><h3>🎉 Tuyệt vời! Con đã hoàn thành tất cả bài được giao.</h3><p>Con có thể báo bố mẹ và nghỉ ngơi nhé!</p></div>':'<div class="pcard"><h3>🎯 Nhiệm vụ của con</h3><p>Hoàn thành '+taskItems.filter(done).length+'/'+taskItems.length+' bài được giao để báo bố mẹ là xong nhé!</p></div>'):variantTasks.length?'<div class="pcard"><h3>🎯 Đề luyện Toán bố mẹ giao</h3><p>Con có '+variantTasks.length+' đề luyện bổ sung. Hãy chọn từng đề bên dưới để bắt đầu.</p></div>':'<div class="pcard"><h3>📭 Chưa có bài trong nhiệm vụ này</h3><p>Bố mẹ hãy chọn bài cụ thể hoặc chuyển về chế độ hiển thị tất cả.</p></div>';
  if(viewMode==='selected'&&!chosen.length&&!variantTasks.length)html='<div class="pcard"><h3>🎯 Hôm nay chưa có bài được giao</h3><p>Bố mẹ hãy chọn bài trong Góc bố mẹ nhé.</p></div>';
  else if(!viewData.length&&!variantTasks.length)html='<div class="pcard"><h3>📭 Môn này chưa có bài thuộc nhiệm vụ</h3><p>Con có thể chọn môn khác ở phía trên.</p></div>';
  html=status+html}
 }
 $('#map').innerHTML=html||'<p>Môn này đang được soạn bài.</p>';
 {const I=document.getElementById('islands'),o=I&&I.querySelector('.on');if(o)I.scrollLeft=o.offsetLeft-I.clientWidth/2+o.offsetWidth/2}
 renderToday();renderInstall();
}
/* Ô "Về chương trình" (từ 19n): dựng từ dữ liệu thật (chặng, đảo, Học thêm) để luôn khớp app; kiểu nổi 2.5D nhẹ. */
function aboutDraw(groups,main,tests,extra,L){const enr=main.filter(u=>u.kind==='enr').length;main=main.filter(u=>u.kind!=='enr');L=sub==='en'?L:L.toLowerCase();const S=SUBJ[sub],rg=a=>{const n=a.filter(u=>u.kind!=='enr').map(u=>u.no).filter(x=>x!=null);return n.length?(n[0]===n[n.length-1]?n[0]:n[0]+'–'+n[n.length-1]):''};
 const chips=a=>'<ol class="abs">'+a.map((s,i)=>`<li><i>${s.ic}</i><b>${i+1}. ${esc(s.t)}</b><small>${esc(s.d)}</small></li>`).join('')+'</ol>';
 const isl=groups.length>1?(groups.length<=4?groups.map(G=>`<span>🏝️ ${esc(G.g)} · ${L} ${rg(G.u)}</span>`).join(''):`<span>🏝️ ${groups.length} đảo, mỗi đảo một chủ đề</span>`):'';
 let h=`<div class="abk"><span class="abi">${sub==='en'?'📗':sub==='toan'?'📘':'📕'}</span><div><small>Theo sách</small><b>${esc(S.book)}</b><small>${main.length} ${L} trên bản đồ${(n=>n?' · '+n+' đề kiểm tra':'')(tests.filter(u=>u.lt!=='Luyện viết').length)}${(n=>n?' · '+n+' bài luyện viết':'')(tests.filter(u=>u.lt==='Luyện viết').length)}</small></div></div>`;
 if(isl)h+=`<div class="abx">${isl}</div>`;
 h+=`<h4>Mỗi ${L} ${main.every(u=>stepsOf(u)===S.steps)?'':'thường '}có ${S.steps.length} chặng</h4>`+chips(S.steps);
 if(sub==='tv'&&main.some(u=>u.story))h+=`<p class="abn">Bài có truyện thêm chặng ${STEP_STORY.ic} ${STEP_STORY.t}.</p>`;
 {const T=main.filter(u=>u.tvc);if(sub==='tv'&&T.length)h+=`<p class="abn">Tuần ${rg(T)} có thêm chặng ${STEP_TVC.ic} ${STEP_TVC.t}.</p>`;if(enr)h+=`<p class="abn">Có ${enr} bài Ôn tập sau mỗi 4 Unit: ${STEPS_ENR.map(s=>s.t).join(' · ')}.</p>`}
 if(sub==='en'&&extra.length){const A=extra.filter(u=>u.kind==='abc'),W=extra.filter(u=>u.kind==='voc');
  h+=`<h4>🌟 Học thêm <em>ngoài sách giáo khoa</em></h4><div class="abx">${A.length?`<span>🔤 ${A.length} bài Bảng chữ cái (A–Z)</span>`:''}${W.length?`<span>🃏 ${W.length} chủ đề từ vựng: ${W.map(u=>esc(u.title)).join(', ')}</span>`:''}</div><p class="abn">Bài chữ cái: ${STEPS_ABC.map(s=>s.t).join(' · ')}. Bài từ vựng: ${STEPS_VOC.map(s=>s.t).join(' · ')}.</p>`}
 else if(extra.length)h+=`<h4>🚀 Thử thách thêm</h4><div class="abx"><span>${extra.length} bài luyện thêm ngoài bài chính</span></div>`;
 h+=`<p class="abn">${esc(S.tip)}${sub!=='en'?' Tuần học tính từ ngày khai giảng, bố mẹ chỉnh trong Góc bố mẹ.':''}</p>`;
 $('#subjNote').innerHTML=h}
/* đề, bài chỉ có 1 chặng: con bấm thẻ là vào làm ngay, xong hoặc quay lại thì về trang chủ, không qua màn chỉ có một ô (25b) */
const motO=u=>!!u&&role()!=='parent'&&nSteps(u)===1;
function vaoBai(id){const u=uById(id);if(!u)return;if(subOf(u)!==sub){sub=subOf(u);DATA=ALL[sub]||[]}if(motO(u)){PLAN=null;cur=u;return play(0)}openUnit(id)}
const veBai=()=>motO(cur)?show('home'):openUnit(cur.id);
function openUnit(id){
 cur=DATA.find(u=>u.id===id);if(!cur)return;
 $('#unitTitle').textContent=(cur.lb||SUBJ[subOf(cur)].label)+' '+cur.no+': '+cur.title;
 const p=prog[cur.id]||[];
 $('#stepList').innerHTML=(role()!=='parent'&&gvList().some(x=>!x.ok&&x.u&&x.u.id===cur.id)&&firstUndone(cur)<0?'<div class="udone lai" role="status">🎯 Bố mẹ giao con làm lại bài này. Con bấm vào ô bên dưới để làm nhé.</div>':role()!=='parent'&&firstUndone(cur)<0?'<div class="udone" role="status">🎉 Con học xong bài này rồi! Con bấm nút <b>← Bản đồ</b> ở trên để chọn bài tiếp theo nhé.</div>':'')+stepsOf(cur).map((s,i)=>`<button class="step ${p[i]?'done':''}" data-s="${i}"><span class="ic">${s.ic}</span><strong>${i+1}. ${s.t}</strong><small>${s.d}</small><span>${p[i]?'⭐ Xong rồi':'Chưa học'}</span></button>`).join('')+askCard()+funCard();
 show('unitView');
}
function setProg(n,of){stopSpeech();$('#progBar').style.width=Math.round(n/of*100)+'%';LIVE={t:Date.now(),u:cur?cur.id:'on',k:($('#playTitle').textContent||'').slice(0,24),n,of};qT0=Date.now()}
/* bấm "← Quay lại" giữa bài (đã trả lời ít nhất 1 câu, chưa nhận sao) thì hỏi trước để không mất bài (từ 19b) */
let QZ=0;
function askLeave(go){if(!QZ){stopCustomAssessment();return go()}if($('#essayMic'))micStop();modal('<div class="confetti">🤔</div><h3>Con dừng bài đang làm?</h3><p>'+($('.tlk')?'Câu tự luận con vừa nộp đã được giữ, con soát tiếp ở trang chủ. ':'')+(activeCustomAssessment&&activeCustomAssessment.luu?'Cú Bông giữ bài cho con. Lần sau mở lại, con làm tiếp từ câu này.':'Phần đang làm dở sẽ không được lưu.')+'</p><div class="row"><button class="big" id="mOk">Làm tiếp</button><button class="ghost" id="mStop">Dừng</button></div>');speak('Con muốn dừng bài đang làm à?','vi');$('#mOk').onclick=closeModal;$('#mStop').onclick=()=>{closeModal();QZ=0;PLAN=null;stopCustomAssessment();go()}}
let nxT=null,uXong='';/* bài vừa học xong cả các chặng: tay chỉ mời về Bản đồ (25b) */
function stepDone(i){QZ=0;micStop();lnStop();clearInterval(nxT);stopCustomAssessment();
 if(cur&&i>=0){prog[cur.id]=prog[cur.id]||[];if(!prog[cur.id][i])starToday();prog[cur.id][i]=true;save();truotXoa(cur.id,i);if(done(cur))asdMark(cur.id)}
 /* điểm của lần làm này: đề dùng điểm có trọng số (diem), chặng khác tính theo số câu; lời khen theo điểm (26a) */const AC=cur&&i>=0&&ACC&&ACC.u===cur.id&&ACC.i===i?ACC:{},DM=AC.ten!=null?AC.ten:AC.diem!=null?AC.diem:AC.n>=3?Math.round(AC.ok/AC.n*20)/2:null,MY=AC.may!=null&&AC.may>=0?AC.may:DM,/* đề có bài con tự soát: nhận xét theo phần app chấm (26b) */thap=MY!=null&&MY<5,GH=AC.ghi||'';
 const PD=ACC&&ACC.pd||0,BR=cur&&i>=0&&ACC&&ACC.u===cur.id&&ACC.i===i&&(ACC.ten!=null||ACC.n>=3||ACC.q>=3)?bRecord(cur.id+':'+i,DM):null;ACC=null;
 const all=cur&&unitStars(cur)>=nSteps(cur);if(cur&&i>=0&&firstUndone(cur)<0)uXong=cur.id;const lg=cur?subOf(cur):sub,inPlan=PLAN&&planMark(i);
 const DK=!inPlan&&(i<0||firstUndone(cur)<0)?deCho():null,/* ôn xong hoặc xong cả bài mà còn đề bố mẹ giao: mời làm đề (25b) */nk=cur&&!inPlan&&!DK?firstUndone(cur):-1,P=inPlan?getPlan():null,pn0=P?P.items.findIndex(x=>!x.ok&&!PSKIP[planKey(x)]):-1,pn=pn0>=0?pn0:P?P.items.findIndex(x=>!x.ok&&!deMai(x)):-1;/* cùng cách chọn với runPlan */
 const MR=inPlan&&pn<0?nextMore():null,auto=(!TST||__cb.anx)&&LS('shushi_anx',1)!==0&&(inPlan?pn>=0:nk>=0);
 const btn=inPlan?(pn>=0?'<button class="big" id="mOk"'+(laDe(P.items[pn])?' data-de="1">📝 Làm đề bố mẹ giao ▶':'>Việc tiếp theo ▶')+'</button>':'<button class="big" id="mOk">Xong bài hôm nay 🎉</button><button class="big" id="mFun">🎮 Chơi 1 trò thưởng</button>'+(MR?'<button class="ghost" id="mMore">▶ Học tiếp: '+esc(MR.why.replace(/^\S+ /,''))+'</button>':'')):DK?'<button class="big" id="mOk"'+(laDe({as:DK.id,mv:DK.v,u:DK.u&&DK.u.id})?' data-de="1">📝 Làm đề bố mẹ giao ▶':'>▶ Làm bài bố mẹ giao')+'</button><button class="ghost" id="mBk">Về bản đồ</button>':nk>=0?`<button class="big" id="mOk">▶ Chặng tiếp: ${esc(stepsOf(cur)[nk].t)}</button><button class="ghost" id="mBk">Về bài học</button>`:'<button class="big" id="mOk">Tiếp tục</button>';
 modal(`${all?stickerSVG(cur,true,'bigstk'):'<div class="confetti flip"><span>⭐</span></div>'}<h3>${thap?'Con làm xong rồi!':all?'Con nhận sticker mới!':'Giỏi lắm'+(kid?', '+esc(kid):'')+'!'}</h3>${thap?'<p id="mThap">Bài này còn khó với con. Mai mình luyện lại nhé.</p>':''}<p>${all?'Con đã học xong cả '+nSteps(cur)+' chặng của '+(cur.lb||SUBJ[subOf(cur)].label)+' '+cur.no+'.':i>=0?'Con được thêm 1 ngôi sao.':'Con ôn xong rồi.'}${inPlan?'<br>Bài hôm nay: xong '+P.items.filter(x=>x.ok).length+'/'+P.items.length+' việc.':''}${DK?'<br>Bài bố mẹ giao tiếp theo: <b>'+esc(gvName(DK))+'</b>.':''}</p>${GH?'<p id="mGhi">'+esc(GH+(BR||DM==null?'':' '+vn(DM)+'/10 điểm.'))+'</p>':''}${PD?'<p id="mPd">'+(BR?'Điểm dưới đây chỉ là phần máy chấm. ':'')+'✍️ Còn <b>'+PD+' câu tự luận</b> chưa có điểm. Con soát ở trang chủ nhé.</p>':''}${bNote(BR)}<div class="row">${btn}</div>${auto?'<div class="nxc" id="nxc">Tự sang sau <b>5</b> giây</div>':''}`);
 beep(true);thap?speak('Con làm xong rồi! Mai mình luyện lại nhé.'+bSay(BR),'vi'):lg==='en'?speak(all?'Amazing! You finished the unit!':'Well done!'):speak((all?'Tuyệt vời! Con học xong cả bài rồi!':'Giỏi lắm!')+bSay(BR),'vi');if(lg==='en'&&!thap&&bSay(BR))setTimeout(()=>speak(bSay(BR),'vi'),1800);
 $('#mOk').onclick=()=>{closeModal();if(inPlan)return pn>=0?runPlan():(PLAN=null,show('home'));if(DK)return runPlan('a'+DK.id);if(nk>=0)return play(nk);PLAN=null;cur&&i>=0?veBai():show('home')};
 if($('#mBk'))$('#mBk').onclick=()=>{closeModal();if(DK){PLAN=null;return show('home')}veBai()};
 if($('#mMore'))$('#mMore').onclick=()=>goMore(MR);
 if($('#mFun'))$('#mFun').onclick=()=>{closeModal();PLAN=null;show('home');games()};
 if(auto){let t=5;const c=$('#nxc');c.onclick=()=>{clearInterval(nxT);c.textContent='Đã dừng tự sang. Con bấm nút khi sẵn sàng nhé.'};
  nxT=setInterval(()=>{if(lockOn||$('#modal').classList.contains('hide')||!c.isConnected)return clearInterval(nxT);if(Date.now()-lastAct<1500&&t>3)return;t--;const e=c.querySelector('b');if(e)e.textContent=t;if(t<=0){clearInterval(nxT);const b=$('#mOk');b&&b.click()}},1000)}
}
function modal(h){gaDung();const b=$('#modalBox');b.innerHTML=h;b.classList.toggle('wide',h.includes('pvnav'));$('#modal').classList.remove('hide')}
function closeModal(){gaDung();$('#modal').classList.add('hide');clearInterval(watchT);clearInterval(nxT);if(['home','unitView','playView'].every(x=>$('#'+x).classList.contains('hide')))show('home')/* không bao giờ để màn trống */}

