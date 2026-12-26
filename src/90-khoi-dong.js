/* ---------- khởi động ---------- */
document.addEventListener('click',e=>{const gp=e.target.closest('[data-grp]');if(gp){engrp=gp.dataset.grp;try{CB.set('shushi_engrp',engrp)}catch(x){}renderMap();return}const sb=e.target.closest('[data-sub]');if(sb){const same=sb.dataset.sub===sub&&mapOpen;mapOpen=!same;sub=sb.dataset.sub;try{CB.set('shushi_sub',sub)}catch(x){}DATA=ALL[sub]||[];renderMap();if(mapOpen)$('#subj').scrollIntoView({behavior:'smooth',block:'start'});return}const mv=e.target.closest('[data-math-variant]'),u=e.target.closest('[data-u]'),s=e.target.closest('[data-s]'),g=e.target.closest('[data-go]');
 /* trong Góc bố mẹ, data-u và data-go là mã riêng của từng nút, KHÔNG phải lệnh chuyển màn (trước 22k bấm "Giao bài" rồi Đóng thì trống trơn) */
 if((u||g)&&e.composedPath().includes($('#modal')))return;/* composedPath: nút có thể đã bị vẽ lại, closest không còn thấy #modal */
 if(mv)openMathVariant(mv.dataset.mathVariant);else if(u)vaoBai(u.dataset.u);else if(s)play(+s.dataset.s);else if(g)show(g.dataset.go)});
$('.owl').onclick=()=>speak('Chào '+(kid||'bạn nhỏ')+'! Mình cùng học nhé.','vi');$('.owl').style.cursor='pointer';$('#btnReview').onclick=review;$('#btnGames').onclick=games;$('#btnParent').onclick=()=>adultGate(parentSum);$('#btnStickers').onclick=stickers;$('#btnBadge').onclick=badges;$('#btnBook').onclick=notebook;
tickTime();
/* ---------- ngón tay chỉ nút cần bấm tiếp, kèm lời nhắc (22x) ---------- */
/* Chạy theo nhịp 0,5 giây và chỉ tính lại giờ khi NÚT CẦN CHỈ đổi. Trước 22x hẹn giờ bị đặt lại mỗi khi trang đổi, kể cả đồng hồ phút (5 giây một lần), nên trong bài tay chỉ không bao giờ hiện.
   Chỉ nhắc, không tự bấm thay con. Lời nhắc chỉ nói khi đã yên lặng, tối đa 2 lần mỗi nút (trang chủ, màn chặng 1 lần). */
const FG=document.createElement('div');FG.id='finger';FG.setAttribute('aria-hidden','true');FG.innerHTML='<b></b><i>👆</i>';document.body.appendChild(FG);
let fgEl=null,fgRaf=0,fgC=null,fgT0=0,fgAct=0,fgQ=0,fgOnT=0,fgN=0,fgHome=0,fgChk=null;
const fgVis=e=>e&&e.isConnected&&e.offsetParent!==null&&!e.disabled,fgPlay=()=>!$('#playView').classList.contains('hide')&&$('#modal').classList.contains('hide');
/* câu nhắc: có ghi âm sẵn trong audio/vi, đổi chữ thì phải tạo lại file */
const FGS={tiep:'Con xem xong rồi thì bấm nút Câu tiếp nhé!',hieu:'Con xem xong rồi thì bấm nút Con hiểu rồi nhé!',buoc:'Con bấm vào nút có ngón tay chỉ để xem bước tiếp theo nhé!',tich:'Con điền xong rồi thì bấm nút dấu tích để Cú Bông xem nhé!',traloi:'Con điền xong rồi thì bấm nút Trả lời nhé!',doc:'Con đọc xong rồi thì bấm nút Con đọc xong rồi nhé!',go:'Chưa đúng thứ tự rồi. Con bấm vào thẻ ở trên để gỡ ra, rồi xếp lại nhé!',nay:'Con bấm vào nút có ngón tay chỉ để học bài hôm nay nhé!',bai:'Con bấm vào bài có ngón tay chỉ để học nhé!',chang:'Con bấm vào chặng có ngón tay chỉ để học tiếp nhé!',nut:'Con bấm vào nút có ngón tay chỉ nhé!',bando:'Con học xong bài này rồi. Con bấm vào nút Bản đồ để chọn bài tiếp theo nhé!',de:'Bố mẹ có giao đề kiểm tra cho con. Con bấm vào chỗ có ngón tay chỉ để làm nhé!'};
/* con đã điền đủ mà chưa bấm ✓. Không so với đáp án (tránh lộ số chữ số); vừa kiểm tra xong mà chưa sửa gì thì thôi; đề kiểm tra (data-kt) thì không, vì ✓ là nộp luôn */
function fgAns(){const S=$('#stage'),A=S.querySelector('#nin,#typV,.slr,#ansRow,#typedAnswer');if(!A||S.querySelector('[data-kt]'))return null;
 const v=(A.value!=null?A.value:A.textContent).trim(),b=S.querySelector('[data-nk="✓"],.keys [data-d="ok"],#submitTyped');
 if(!v||!b||A.id==='ansRow'&&[...A.querySelectorAll('.cell')].some(c=>!c.textContent)||A.classList.contains('slr')&&b.textContent!=='✓')return null;
 return{b,v,A}}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-nk="✓"],.keys [data-d="ok"],#submitTyped'))fgChk=fgAns()},true);
function fgTarget(){try{if(lockOn)return null}catch(e){}
 if(!$('#modal').classList.contains('hide')){const b=$('#modalBox');return b.querySelector('.confetti,.bigstk')?b.querySelector('#mOk'):null}
 if(!$('#playView').classList.contains('hide')){if(lnRun||micCur)return null;const S=$('#stage'),t=['#qNext','#fxStep','#fxGot','#fxOk','#fin','#next','#go','#sh'].map(x=>S.querySelector(x)).find(fgVis);if(t)return t;
  const m=S.querySelector('.mic'),k=S.querySelector('#skip');if(fgVis(k)&&(!m||fgVis(document.getElementById(m.id+'k'))))return k;/* chưa nói theo thì chưa chỉ nút bỏ qua */
  const L=S.querySelectorAll('#slot .tile'),fb=S.querySelector('#fb');if(L.length&&!S.querySelector('#pool .tile')&&fb&&/^Chưa đúng/.test(fb.textContent))return L[L.length-1];
  const a=fgAns();return a&&fgVis(a.b)&&!(fgChk&&fgChk.A===a.A&&fgChk.v===a.v)?a.b:null}
 if(!$('#unitView').classList.contains('hide'))return $('#stepList').querySelector('.step[data-s]:not(.done),.udone.lai~.step[data-s]')||(uXong&&cur&&uXong===cur.id?$('#unitView .bar [data-go="home"]'):null);
 if(!$('#home').classList.contains('hide')&&role()!=='parent'){const t=$('#tdGo');if(t&&!t.dataset.xong&&fgVis(t))return t;const g=fgGiao();if(g)return g;const m=$('#map').querySelector('.isle.next');return m&&m.offsetParent?m:null}
 return null}
/* chế độ chỉ hiện bài được giao (nút Bài hôm nay bị ẩn): chỉ vào bài chưa làm đầu tiên; bài nằm trong nhóm đang gập thì chỉ nhóm, ở môn khác thì chỉ môn (25b) */
function fgGiao(){const sc=(X().screen&&X().screen.v)||{},m=scMode(sc);if(m==='all')return null;const M=$('#map'),L=m==='tests'?DATA.filter(u=>u.test&&!done(u)).map(u=>({id:u.id,u})):gvUT(gvList(sc));
 for(const x of L){let e=M.querySelector(x.v?`[data-math-variant="${x.id}"]`:`.isle[data-u="${x.id}"]`);if(!e)continue;const d=[...M.querySelectorAll('details:not([open])')].find(d=>d.contains(e));if(d)e=d.querySelector('summary');else e=e.querySelector('.go')||e;e.dataset.giao=laDe({as:x.id,mv:x.v,u:x.u&&x.u.id})?'de':'bai';return e}
 const x=L[0],b=x&&$('#subj').querySelector(`[data-sub="${x.v?'toan':subOf(x.u)}"]:not(.on)`);if(b)b.dataset.giao='nut';return b||null}
const fgBD=t=>t.dataset.go==='home';
function fgSay(t){const i=t.id;if(fgBD(t))return FGS.bando;if(t.dataset.de)return FGS.de;if(t.dataset.giao)return FGS[t.dataset.giao];if(i==='qNext')return /hiểu/.test(t.textContent)?FGS.hieu:FGS.tiep;if(i==='fxGot')return FGS.hieu;if(i==='fxStep')return FGS.buoc;if(i==='go'&&$('#stage').querySelector('.rdp'))return FGS.doc;
 if(i==='submitTyped'||t.dataset.nk)return FGS.traloi;if(t.dataset.d)return FGS.tich;if(t.dataset.b)return FGS.go;if(i==='tdGo')return FGS.nay;if(t.classList.contains('isle'))return FGS.bai;if(t.classList.contains('step'))return FGS.chang;return FGS.nut}
const fgBusy=()=>{const on=a=>a&&!a.paused&&!a.ended;try{return dangDoc()||on(audEl)||on(przEl)||!!(window.speechSynthesis&&speechSynthesis.speaking)}catch(e){return false}};
/* chờ bao lâu mới chỉ: bài đọc và lời giải tính theo số chữ, để không giục con khi đang đọc */
function fgWait(t){if(!fgPlay())return 1200;const S=$('#stage'),w=e=>e?e.textContent.trim().split(/\s+/).length:0;
 if(t.id==='go'&&S.querySelector('.rdp'))return Math.max(2e4,w(S.querySelector('.rdp'))*900);
 if(/^(qNext|fxStep|fxGot)$/.test(t.id))return Math.max(6000,Math.min(2e4,w(t.id==='qNext'?S.querySelector('#hintBox'):S.querySelector('.fixq'))*300));
 return S.querySelector('.mic')?12000:6000}
function fgHide(){if(FG.classList.contains('on'))FG.classList.remove('on');fgEl=null;cancelAnimationFrame(fgRaf)}
function fgPlace(){if(!fgVis(fgEl))return fgHide();const r=fgEl.getBoundingClientRect();
 if(r.bottom<0||r.top>innerHeight-30)FG.style.visibility='hidden';else{FG.style.visibility='';FG.style.left=Math.round(r.width>150?r.right-46:r.left+r.width/2-20)+'px'/* nút rộng: chỉ vào góc phải để không che chữ (26b) */;FG.style.top=Math.round(Math.min(innerHeight-60,r.bottom-22))+'px'}
 fgRaf=requestAnimationFrame(fgPlace)}
function fgTick(){if(document.hidden||LS('shushi_fg',1)===0)return fgHide();const t=fgTarget(),now=Date.now(),play=fgPlay(),busy=fgBusy();if(busy)fgQ=now;
 if(!$('#playView').classList.contains('hide'))fgHome=0;
 if(t!==fgC){fgC=t;fgT0=now;fgN=0;fgHide()}
 if(!t||!fgVis(t))return fgHide();
 if(!fgEl){/* đang đọc lời giải thì chờ đọc xong; máy báo "đang đọc" mãi thì chỉ chờ tối đa 1 phút */
  if(now-fgT0<fgWait(t)||fgAct>fgT0&&now-fgAct<5000||play&&busy&&now-fgT0<6e4)return;
  fgEl=t;fgOnT=now;const r=t.getBoundingClientRect();if($('#home').classList.contains('hide')&&(r.bottom>innerHeight-60||r.top<0))t.scrollIntoView({block:'center',behavior:'smooth'});
  FG.classList.add('on');cancelAnimationFrame(fgRaf);fgPlace()}
 /* lời nhắc: đã yên lặng 3 giây; lần hai cách ít nhất 15 giây; đang đếm ngược tự sang chặng thì không cần */
 const out=$('#playView').classList.contains('hide')&&$('#modal').classList.contains('hide');
 if(busy||!fgAct||LS('shushi_fgs',1)===0||(out&&!fgBD(t)?fgHome:fgN)>=(out?1:2)||now-Math.max(fgOnT,fgQ,fgAct)<(fgN?15000:3000)||$('#nxc b'))return;
 fgN++;if(out&&!fgBD(t))fgHome=1;speak(fgSay(t),'vi')}
/* con chạm hay gõ phím: cất tay chỉ, đợi 5 giây yên mới chỉ lại */
['pointerdown','keydown','input'].forEach(k=>document.addEventListener(k,()=>{fgAct=Date.now();fgHide()},true));
if(TST)Object.assign(__cb,{ASK,AV,HD,askHop,askMo,ga:()=>({M:gaM,busy:gaBusy,mic:!!micCur}),gaXoa,setDict:d=>{dict=d;micErr=0},parentRev,sayM,fg:()=>fgEl,fgSay:()=>fgEl&&fgSay(fgEl),FGS,fam:()=>fam,remLog:()=>remLog,histOf,LS});
setInterval(fgTick,500);
migIds();sync(1);Promise.all(Object.entries(SUBJ).map(([k,s])=>fetch(s.file).then(r=>r.json()).then(j=>{if(k==='en')(j.units||[]).forEach(u=>(u.words||[]).forEach(picVe));ALL[k]=(j.units||[]).map(u=>u.kind==='abc'&&!u.words?Object.assign(u,{words:u.letters.map(x=>({en:x.w,vi:x.vi||'',pic:x.pic}))}):u)}).catch(()=>{ALL[k]=[]}))).then(()=>{applyCustomUnits();DATA=ALL[sub]||[];renderMap();ackScreen();if(role()==='parent'&&$('#modal').classList.contains('hide'))parentSum();esCu();setTimeout(askSubject,600);return fetch('de-hk1.json').then(r=>r.json()).then(j=>{PACK=(j.units||[]).map(u=>Object.assign(u,{custom:true}));const ch=pkMap();applyCustomUnits();if(DATA.length&&!$('#home').classList.contains('hide'))renderMap();ackScreen();if(ch)sync()}).catch(()=>{}).then(()=>{exReady=1;if(exOn()&&DATA.length&&!$('#home').classList.contains('hide'))renderToday()})});
if(TST)Object.assign(__cb,{ktQs,ktGo,ktRes,ktDue,wkCalc,wkAll,wkViec,parentWeek,nhDue,nhPick,nhGo,mAdd,loiOf,loiAll,loiPick,loiQs,loiGo,loiPa,parentLearn,mergeX,giveIt,asdMark,asdAll,gvList,gvLoad,tdParent,getPlan,exRows,exWeak,exHist,exOn,exTopic,nextMore,stepDone,parentAll:p=>{pvPage=p;parentAll()},parentSum,ALL:()=>ALL,open(id){const u=Object.values(ALL).flat().find(x=>x.id===id);sub=subOf(u);DATA=ALL[sub];closeModal();openUnit(id)},run(id,i){const u=Object.values(ALL).flat().find(x=>x.id===id);sub=subOf(u);DATA=ALL[sub];cur=u;play(i)},home(){closeModal();PLAN=null;show('home')},G,solve,review:()=>review(),notebook,parent,stickers,runPlan,placement,doInstall,steps:u=>nSteps(u),badges,bAll,bEarned,overLimit,tick:tickTime,addMin(n){const M=dayMin();M.s+=n*60;LW('shushi_mins',M);tickTime()},sub:s=>{mapOpen=true;sub=s;DATA=ALL[s];renderMap()}});
hi();
function nativeDict(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return null;let rec=null,fin=[],par=[],end=[];
 return{start(){return new Promise((res,rej)=>{try{const m=rec=new R();rec.lang='en-US';rec.interimResults=true;
  /* lượt cũ báo kết thúc muộn thì bỏ qua, kẻo tắt lượt mới */
  rec.onresult=e=>{if(m!==rec)return;for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i],t=r[0].transcript;(r.isFinal?fin:par).slice().forEach(f=>f({text:t}))}};
  rec.onerror=e=>{if(/not-allowed|service-not-allowed|audio-capture/.test(e&&e.error))micErr=1};rec.onend=()=>m===rec&&end.slice().forEach(f=>f());rec.start();res()}catch(e){rej(e)}})},
  stop(){try{rec&&rec.stop()}catch(e){}return Promise.resolve()},
  onFinal(f){fin.push(f);return()=>{fin=fin.filter(x=>x!==f)}},onPartial(f){par.push(f);return()=>{par=par.filter(x=>x!==f)}},onEnd(f){end.push(f);return()=>{end=end.filter(x=>x!==f)}}}}
if(!window.claude){dict=nativeDict();
 if('serviceWorker' in navigator&&location.protocol==='https:'){
  const hadController=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();setInterval(()=>{if(!document.hidden)r.update()},300000)}).catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
   window._upd=1;if(!hadController||window._swNoticeShown)return;window._swNoticeShown=1;
   const d=document.createElement('div');d.id='swUpdateNotice';d.setAttribute('role','status');d.setAttribute('aria-live','polite');
   d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:10000;background:#1d2a4d;color:#fff;padding:14px 16px;border-radius:16px;box-shadow:0 6px 20px #0005;text-align:center;font:700 16px/1.4 system-ui';
   d.innerHTML='<div>✨ Cú Bông đã có phiên bản mới.</div><button id="swUpdateReload" style="margin-top:8px;background:#ffc93c;color:#1d2a4d;font:800 16px system-ui;border-radius:12px;padding:10px 18px;min-height:44px">Tải bản mới</button><button id="swUpdateLater" style="margin:8px 0 0 8px;background:#ffffff22;color:#fff;font:700 15px system-ui;border-radius:12px;padding:10px 16px;min-height:44px">Để sau</button>';
   document.body.appendChild(d);d.querySelector('#swUpdateReload').onclick=()=>location.reload();d.querySelector('#swUpdateLater').onclick=()=>d.remove();
  });
 }
 if(navigator.serviceWorker){setInterval(()=>{if(!document.hidden&&role()!=='parent'&&fam)pull(1).then(()=>{if(role()!=='parent')applyKidScreenSettings()})},5000);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&role()!=='parent'&&fam)pull().then(()=>applyKidScreenSettings())})}
}
if(window.claude&&claude.use){
 claude.use('tts').then(t=>{if(t)ttsApi=t}).catch(()=>{});
 claude.use('dictation').then(d=>{if(d)dict=d}).catch(()=>{});
}
}
/* mở giấy nháp mà màn vẫn dài: cuộn để giấy nháp + đáp án nằm gọn trong màn */
function fitScr(){setTimeout(()=>{fitPlay();const b=document.getElementById('scrBox');if(b&&b.firstChild&&document.documentElement.scrollHeight>(window.visualViewport?visualViewport.height:innerHeight)+2){const q=document.querySelector('#stage .tq');b.style.scrollMarginTop=(q?q.offsetHeight+8:0)+'px';b.scrollIntoView({behavior:'smooth',block:'start'})}},80)}
/* Vừa màn hình (19d): chọn mức co nhỏ nhất để màn làm bài không phải vuốt; vẫn dài thì giữ mức 3. */
let fitB=0;
function fitPlay(){const V=document.getElementById('playView');if(!V||fitB)return;fitB=1;const H=(window.visualViewport?visualViewport.height:innerHeight)+2;
 const C=['fit1','fit2','fit3'];C.forEach(c=>V.classList.remove(c));
 if(!V.classList.contains('hide'))for(let k=0;k<C.length&&document.documentElement.scrollHeight>H;k++)V.classList.add(C[k]);
 requestAnimationFrame(()=>{fitB=0})}
if(window.ResizeObserver)new ResizeObserver(()=>fitPlay()).observe(document.getElementById('stage'));
addEventListener('resize',()=>fitPlay());
/* Thẻ "Học tiếp" nghiêng nhẹ theo ngón tay (áo nổi 2.5D) */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const tl=e=>{const c=e.target.closest&&e.target.closest('.isle.next');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateX(${(-y*10).toFixed(1)}deg) rotateY(${(x*12).toFixed(1)}deg)`};
 const un=e=>{const c=e.target.closest&&e.target.closest('.isle.next');if(c&&!(e.relatedTarget&&c.contains(e.relatedTarget)))c.style.transform=''};
 document.addEventListener('pointermove',tl,{passive:true});['pointerleave','pointerout','pointerup','pointercancel'].forEach(k=>document.addEventListener(k,un,{passive:true}));
}
</script>
</body>
</html>
