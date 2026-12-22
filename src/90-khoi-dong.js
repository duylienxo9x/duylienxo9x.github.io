/* ---------- khởi động ---------- */
document.addEventListener('click',e=>{const gp=e.target.closest('[data-grp]');if(gp){engrp=gp.dataset.grp;try{CB.set('shushi_engrp',engrp)}catch(x){}renderMap();return}const sb=e.target.closest('[data-sub]');if(sb){const same=sb.dataset.sub===sub&&mapOpen;mapOpen=!same;sub=sb.dataset.sub;try{CB.set('shushi_sub',sub)}catch(x){}DATA=ALL[sub]||[];renderMap();if(mapOpen)$('#subj').scrollIntoView({behavior:'smooth',block:'start'});return}const mv=e.target.closest('[data-math-variant]'),u=e.target.closest('[data-u]'),s=e.target.closest('[data-s]'),g=e.target.closest('[data-go]');
 /* trong Góc bố mẹ, data-u và data-go là mã riêng của từng nút, KHÔNG phải lệnh chuyển màn (trước 22k bấm "Giao bài" rồi Đóng thì trống trơn) */
 if((u||g)&&e.composedPath().includes($('#modal')))return;/* composedPath: nút có thể đã bị vẽ lại, closest không còn thấy #modal */
 if(mv)openMathVariant(mv.dataset.mathVariant);else if(u)openUnit(u.dataset.u);else if(s)play(+s.dataset.s);else if(g)show(g.dataset.go)});
$('.owl').onclick=()=>speak('Chào '+(kid||'bạn nhỏ')+'! Mình cùng học nhé.','vi');$('.owl').style.cursor='pointer';$('#btnReview').onclick=review;$('#btnGames').onclick=games;$('#btnParent').onclick=()=>adultGate(parentSum);$('#btnStickers').onclick=stickers;$('#btnBadge').onclick=badges;$('#btnBook').onclick=notebook;
tickTime();
/* ---------- ngón tay chỉ nút cần bấm tiếp ---------- */
const FG=document.createElement('div');FG.id='finger';FG.setAttribute('aria-hidden','true');FG.innerHTML='<b></b><i>👆</i>';document.body.appendChild(FG);
let fgEl=null,fgT=null,fgRaf=0;
const fgVis=e=>e&&e.isConnected&&e.offsetParent!==null&&!e.disabled;
function fgTarget(){try{if(lockOn)return null}catch(e){}
 if(!$('#modal').classList.contains('hide')){const b=$('#modalBox');return b.querySelector('.confetti,.bigstk')?b.querySelector('#mOk'):null}
 if(!$('#playView').classList.contains('hide'))return lnRun?null:['#next','#go','#sh','#fxGot'].map(x=>$('#stage').querySelector(x)).find(fgVis)||null;
 if(!$('#unitView').classList.contains('hide'))return $('#stepList').querySelector('.step[data-s]:not(.done)');
 if(!$('#home').classList.contains('hide')&&role()!=='parent'){const t=$('#tdGo');if(t&&!t.dataset.xong)return t;const m=$('#map').querySelector('.isle.next');return m&&m.offsetParent?m:null}
 return null}
function fgHide(){if(FG.classList.contains('on'))FG.classList.remove('on');fgEl=null;cancelAnimationFrame(fgRaf)}
function fgPlace(){if(!fgVis(fgEl))return fgHide();const r=fgEl.getBoundingClientRect();
 if(r.bottom<0||r.top>innerHeight-30)FG.style.visibility='hidden';else{FG.style.visibility='';FG.style.left=Math.round(r.left+r.width/2-20)+'px';FG.style.top=Math.round(Math.min(innerHeight-60,r.bottom-22))+'px'}
 fgRaf=requestAnimationFrame(fgPlace)}
function fgPlan(ms){clearTimeout(fgT);if(LS('shushi_fg',1)===0)return fgHide();
 if(ms==null)ms=!$('#playView').classList.contains('hide')&&$('#modal').classList.contains('hide')?6000:1200;
 fgT=setTimeout(()=>{if(document.hidden)return;const t=fgTarget();if(!t)return fgHide();
  if(t!==fgEl){fgHide();fgEl=t;const r=t.getBoundingClientRect();if($('#home').classList.contains('hide')&&(r.bottom>innerHeight-60||r.top<0))t.scrollIntoView({block:'center',behavior:'smooth'})}
  FG.classList.add('on');cancelAnimationFrame(fgRaf);fgPlace()},ms)}
document.addEventListener('pointerdown',()=>{fgHide();fgPlan(5000)},true);
if(TST)Object.assign(__cb,{sayM,fg:()=>fgEl,fam:()=>fam,remLog:()=>remLog,histOf,LS});
new MutationObserver(R=>{if(R.every(m=>FG.contains(m.target)))return;if(!fgEl||!fgVis(fgEl)||fgTarget()!==fgEl){fgHide();fgPlan()}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
migIds();sync(1);Promise.all(Object.entries(SUBJ).map(([k,s])=>fetch(s.file).then(r=>r.json()).then(j=>{ALL[k]=(j.units||[]).map(u=>u.kind==='abc'&&!u.words?Object.assign(u,{words:u.letters.map(x=>({en:x.w,vi:x.vi||'',pic:x.pic}))}):u)}).catch(()=>{ALL[k]=[]}))).then(()=>{applyCustomUnits();DATA=ALL[sub]||[];renderMap();ackScreen();if(role()==='parent'&&$('#modal').classList.contains('hide'))parentSum();setTimeout(askSubject,600);return fetch('de-hk1.json').then(r=>r.json()).then(j=>{PACK=(j.units||[]).map(u=>Object.assign(u,{custom:true}));const ch=pkMap();applyCustomUnits();if(DATA.length&&!$('#home').classList.contains('hide'))renderMap();ackScreen();if(ch)sync()}).catch(()=>{}).then(()=>{exReady=1;if(exOn()&&DATA.length&&!$('#home').classList.contains('hide'))renderToday()})});
if(TST)Object.assign(__cb,{nhDue,nhPick,nhGo,mAdd,loiOf,loiAll,loiPick,loiQs,loiGo,loiPa,parentLearn,mergeX,giveIt,asdMark,asdAll,gvList,gvLoad,tdParent,getPlan,exRows,exWeak,exHist,exOn,exTopic,nextMore,stepDone,parentAll:p=>{pvPage=p;parentAll()},parentSum,ALL:()=>ALL,open(id){const u=Object.values(ALL).flat().find(x=>x.id===id);sub=subOf(u);DATA=ALL[sub];closeModal();openUnit(id)},run(id,i){const u=Object.values(ALL).flat().find(x=>x.id===id);sub=subOf(u);DATA=ALL[sub];cur=u;play(i)},home(){closeModal();PLAN=null;show('home')},G,solve,review:()=>review(),notebook,parent,stickers,runPlan,placement,doInstall,steps:u=>nSteps(u),badges,bAll,bEarned,overLimit,tick:tickTime,addMin(n){const M=dayMin();M.s+=n*60;LW('shushi_mins',M);tickTime()},sub:s=>{mapOpen=true;sub=s;DATA=ALL[s];renderMap()}});
hi();
function nativeDict(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return null;let rec=null,fin=[],par=[],end=[];
 return{start(){return new Promise((res,rej)=>{try{rec=new R();rec.lang='en-US';rec.interimResults=true;
  rec.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i],t=r[0].transcript;(r.isFinal?fin:par).slice().forEach(f=>f({text:t}))}};
  rec.onerror=e=>{if(/not-allowed|service-not-allowed|audio-capture/.test(e&&e.error))micErr=1};rec.onend=()=>end.slice().forEach(f=>f());rec.start();res()}catch(e){rej(e)}})},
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
function fitScr(){setTimeout(()=>{fitPlay();const b=document.getElementById('scrBox');if(b&&b.firstChild&&document.documentElement.scrollHeight>(window.visualViewport?visualViewport.height:innerHeight)+2)b.scrollIntoView({behavior:'smooth',block:'start'})},80)}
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
