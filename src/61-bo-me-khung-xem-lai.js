/* ---------- Góc bố mẹ V2 (bản 2026-12-19s): 3 khu Tổng quan / Học tập / Thiết lập. CHỈ sắp lại giao diện: giữ mọi id, khoá dữ liệu, đồng bộ, mật khẩu, sao lưu như cũ.
   data-pt cũ vẫn chạy: sum (Tổng quan), day (→ Tổng quan), rev (Học tập › Bài con làm), all (Thiết lập); mới: learn (Học tập › Kỹ năng), ach (Học tập › Thành tích). ---------- */
const ptabs=t=>{const L=['learn','rev','ach','week'].includes(t),b=(k,n,on,go)=>`<button class="ghost ${on?'on':''}" data-pt="${k}" ${go?'data-go="'+go+'"':''} ${on?'aria-current="page"':''}>${n}</button>`;
 return `<div class="ptabs pvnav" aria-label="Góc bố mẹ">${b('sum','🏠 Tổng quan',t==='sum'||t==='day')}${b('assign','🎯 Giao bài',t==='assign','pvAssign')}${b('learn','📚 Học tập',L)}${b('all','⚙️ Thiết lập',t==='all')}</div>`+(L?`<div class="ptabs pvsub" aria-label="Học tập">${b('learn','🧩 Kỹ năng',t==='learn')}${b('rev','📝 Bài con làm',t==='rev')}${b('ach','🏅 Thành tích',t==='ach')}${b('week','📬 Báo cáo',t==='week')}</div>`:'')};
const PV_GO={sum:()=>parentSum(),day:()=>parentSum(),assign:()=>parentAll(),rev:()=>parentRev(),learn:()=>parentLearn(),ach:()=>parentAch(),week:()=>{wkSel='';parentWeek()},all:()=>parentAll()};
function ptabsOn(){$('#modalBox').querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{clearInterval(watchT);const d=b.dataset;if(d.ls)lnS=d.ls;if(d.lf)lnF=d.lf;if(d.lo)lnO=d.lo;if(d.pt==='assign')pvPage='assign';if(d.pt==='all'){pvPage='set';pvOpen.clear();if(d.go)pvOpen.add(d.go)}(PV_GO[d.pt]||parentAll)();if(d.go)setTimeout(()=>{const x=$('#'+d.go);x&&x.scrollIntoView({block:'start'})},40)})}
const allLog=()=>{const seen=new Set();return LS('shushi_alog',[]).concat(remLog).filter(e=>{const k=e.t+e.u;if(e.es||seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>a.t-b.t)};
const secs=ms=>ms<6e4?Math.max(1,Math.round(ms/1e3))+' giây':Math.round(ms/6e4)+' phút';
function revItem(e,D){const dr=D[e.t+e.u],ok2=e.a2!=null;
 return `<div class="wrong">${e.ok?'✅':ok2&&e.ok2?'🔁':'❌'} ${hm(e.t)}${e.ms?' · nghĩ '+secs(e.ms):''}<br><b>${esc(e.q)}</b>${e.essay?'<div class="hintbox"><b>Bài trả lời của con:</b><br>'+esc(e.essay)+'</div>':''}<br>Con chọn: <b style="color:${e.ok?'#1a7f4b':'#c93b66'}">${esc(e.a||'—')}</b>${ok2?' → lần 2: <b style="color:'+(e.ok2?'#1a7f4b':'#c93b66')+'">'+esc(e.a2||'—')+'</b>':''}${e.ok?'':' · Đúng: <b style="color:#1a7f4b">'+esc(e.r)+'</b>'}${e.h?' · 💡 có xem gợi ý':''}${e.c||dr?`<div class="rvs"><small>✏️ Nháp của con</small>${e.c?colMini(e.c):''}${dr?`<canvas class="rvd" data-dr="${esc(e.t+e.u)}"></canvas>`:''}</div>`:''}</div>`}
let rvDay='',rvAll=false;
function parentRev(again){clearInterval(watchT);const all=allLog(),days=[...new Set(all.map(e=>dayStr(e.t)).concat(gaNgay()))].sort().reverse();if(!days.includes(rvDay))rvDay=days[0]||dayStr();
 const L=all.filter(e=>dayStr(e.t)===rvDay),W=L.filter(e=>!e.ok),D=LS('shushi_scr',{}),di=days.indexOf(rvDay),G=[];
 L.forEach(e=>{const g=G[G.length-1];if(g&&g.u===e.u&&g.k===e.k&&e.t-g.end<15*6e4){g.L.push(e);g.end=e.t}else G.push({u:e.u,k:e.k,L:[e],end:e.t})});
 const fd=d=>{const[y,m,x]=d.split('-');return ['CN','T2','T3','T4','T5','T6','T7'][new Date(+y,m-1,+x).getDay()]+' '+x+'/'+m},cnt=d=>all.filter(e=>dayStr(e.t)===d).length,gaN=d=>{const n=gaNgay().filter(x=>x===d).length;return n?' · 🎙️ '+n:''};
 modal(`<h3>Góc bố mẹ</h3>${ptabs('rev')}
 <div class="pcard rvf"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><button class="ghost" id="rvP" aria-label="Ngày trước" ${di>=0&&di<days.length-1?'':'disabled'}>◀</button><select id="rvD" aria-label="Chọn ngày" style="font:inherit;max-width:62%">${days.map(d=>`<option value="${d}" ${d===rvDay?'selected':''}>${fd(d)} · ${cnt(d)} câu${gaN(d)}</option>`).join('')||'<option>Chưa có bài</option>'}</select><button class="ghost" id="rvN" aria-label="Ngày sau" ${di>0?'':'disabled'}>▶</button></div>
 <p style="margin:6px 0 0">${L.length?`Con làm <b>${L.length}</b> câu trong <b>${G.length}</b> lượt bài, đúng ngay lần đầu <b>${L.length-W.length}</b>, sai <b>${W.length}</b>.`:'Chưa có bài nào được ghi lại.'}</p>
 <div class="row" style="justify-content:flex-start;margin-top:6px"><button class="ghost ${rvAll?'':'on'}" data-rf="0">❌ Câu sai (${W.length})</button><button class="ghost ${rvAll?'on':''}" data-rf="1">📋 Tất cả (${L.length})</button></div></div>
 ${gaThe(rvDay)}
 ${G.slice().reverse().map(g=>{const X=rvAll?g.L:g.L.filter(e=>!e.ok);if(!X.length)return '';return `<div class="pcard"><h4>${esc(uName(g.u))}</h4><p class="note" style="margin:0 0 4px">${esc(g.k)} · ${hm(g.L[0].t)}–${hm(g.end)} · đúng ngay ${g.L.filter(e=>e.ok).length}/${g.L.length} câu</p>${X.slice().reverse().map(e=>revItem(e,D)).join('')}</div>`}).join('')||(L.length?'<div class="pcard"><p style="margin:0">Ngày này con không sai câu nào 🎉</p></div>':'')}
 ${(E=>E.length?'<div class="pcard"><h4>✍️ Bài tự luận</h4>'+E.map(r=>esItem(r,1)).join('')+'</div>':'')(esAll().filter(r=>dayStr(r.c)===rvDay).reverse())}
 <p class="note">✏️ Nháp đặt tính lưu kèm từng câu. Nét vẽ tay chỉ lưu trên máy con làm bài (khoảng 150 câu gần nhất) để máy không đầy. Lịch sử giữ khoảng 1.500 câu gần nhất.</p>
 <div class="row"><button class="big" id="mOk">Đóng</button></div>`);
 ptabsOn();$('#mOk').onclick=closeModal;paintDraws($('#modalBox'),D);gaBam(()=>parentRev(1));esOn(()=>parentRev(1));
 $('#rvD').onchange=e=>{rvDay=e.target.value;parentRev(1)};if(di>=0){$('#rvP').onclick=()=>{rvDay=days[di+1];parentRev(1)};$('#rvN').onclick=()=>{rvDay=days[di-1];parentRev(1)}}
 $('#modalBox').querySelectorAll('[data-rf]').forEach(b=>b.onclick=()=>{rvAll=b.dataset.rf==='1';parentRev(1)});
 if(!again&&SYNC_URL&&fam)pull().then(()=>{if(!$('#modal').classList.contains('hide')&&$('#rvD')&&!gaA)parentRev(1)})}
const hm=t=>{const d=new Date(t);return d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')};
const uName=id=>{const u=Object.values(ALL).flat().find(x=>x.id===id);return u?SUBJ[subOf(u)].ic+' '+u.title:id==='on'?'Ôn tập':id};
let remLog=[],remLive=null,remT=0,remoteProg={},remoteProgReady=false,remoteProgGen=-1;
let customDraft={subject:'toan',title:'',difficulty:'Vừa',timeLimit:40,question:'',questionType:'choice',points:0.5,shortAnswer:'',sampleAnswer:'',images:[],a:'',b:'',c:'',d:'',answer:0,why:'',questions:[],importText:'',sourceUrl:'',importStatus:'',importedExams:[]};
let activeCustomAssessment=null;function stopCustomAssessment(){if(activeCustomAssessment){activeCustomAssessment.expired=true;clearTimeout(activeCustomAssessment.timer);activeCustomAssessment=null}}
/* mã gia đình (từ 19b): mã mới 10 chữ số ngẫu nhiên (crypto) → khó dò hơn mã 6 số cũ; mã cũ vẫn dùng được.
   Apps Script bản cũ chỉ nhận 6 số: thử trước, máy chủ chưa nhận 10 số thì tạm tạo mã 6 số như cũ */
const famFmt=c=>c.length===10?c.slice(0,5)+' '+c.slice(5):c.slice(0,3)+' '+c.slice(3);
function famRnd(n){const a=new Uint32Array(n);(window.crypto||{}).getRandomValues?crypto.getRandomValues(a):a.forEach((_,i)=>a[i]=Math.random()*1e9);return [...a].map((x,i)=>i?x%10:1+x%9).join('')}
function famNew(){const c=famRnd(10);return fetch(SYNC_URL+'?c='+c).then(r=>r.json()).then(j=>j&&j.ok?c:famRnd(6)).catch(()=>famRnd(6))}
function pull(lite){if(!SYNC_URL||!fam)return Promise.resolve();return fetch(SYNC_URL+'?c='+fam+'&since='+remT+'&ms='+syMs()+(lite?'&lite=1':'')).then(r=>r.json()).then(j=>{syV4(j);if(j.data){xtSet(j);if(j.data.x)mergeX(j.data.x);if(role()!=='parent')applyRemote(j.data);else{if(+j.g&&+j.g!==remoteProgGen){remoteProg={};remoteProgGen=+j.g;remoteProgReady=false}if(j.data.p&&typeof j.data.p==='object'){remoteProg=mergeRemoteProgress(remoteProg,j.data.p,+j.g||remoteProgGen,remoteProgGen);remoteProgGen=+j.g||remoteProgGen;remoteProgReady=true}const H=histOf(),s=new Set(H.map(x=>x.i+'|'+x.t));(j.data.h||[]).forEach(x=>{if(!s.has(x.i+'|'+x.t))H.push(x)});H.sort((a,b)=>a.t-b.t);LW('shushi_hist',H.slice(-200))}}
 if(Array.isArray(j.log)){const s=new Set(remLog.map(e=>e.t+e.u));j.log.forEach(e=>{if(!s.has(e.t+e.u))remLog.push(e)});remLog=remLog.slice(-400);if(remLog.length)remT=Math.max(remT,remLog[remLog.length-1].t)}
 if('live' in j)remLive=j.live;if('log' in j)pull.v2=true;syBlobs(j);pvLive()}).catch(()=>{})}
