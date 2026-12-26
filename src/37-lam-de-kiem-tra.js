/* ---------- làm đề kiểm tra và đề riêng ---------- */
function ttest(i){const EX=cur.exam,DO=doGet(cur);let qs=[];/* đề làm dở: lấy lại đúng các câu cũ */
 if(DO)qs=DO.s.qs;
 else if(EX)EX.forEach((s,si)=>s.gen.forEach((g,j)=>{const q=G[g]();q.g=g;q.sec=si;q.lab='abcdef'[j];q.w=s.pts/s.gen.length;qs.push(q)}));
 else{const n=cur.n||10;qs=genUniqueQs(cur,n);if(!qs.length){toast('Chưa thể tạo đủ câu hỏi mới cho đề này. Con thử lại sau nhé.');return}}
 qs.forEach(q=>{q.say=q.say||sayM(q.q);q.lang='vi'});
 let k=0,tm=null,hU=0;const res=[],U=cur;let kq=DO&&DO.s.kq||0;/* đã ghi điểm rồi, chỉ còn chữa bài và nhận sao */const giu=()=>{if(qs.some(q=>Object.values(q).some(v=>typeof v==='function')))return;doSet(U,{nq:qs.length,qs:JSON.parse(JSON.stringify(qs,(a,v)=>a[0]==='_'?undefined:v)),r:res.map(x=>[qs.indexOf(x.q),x.ok,x.got]),hU,kq})};
 if(DO){DO.s.r.forEach(x=>res.push({q:qs[x[0]],ok:x[1],got:x[2]}));k=res.length;hU=DO.s.hU;if(k<qs.length)toast('Con làm tiếp từ câu '+(k+1)+' nhé.')}
 const HL=hintMax(qs.length);$('#btnBack').onclick=()=>{if(k>0&&k<qs.length){modal('<div class="confetti">🤔</div><h3>Con dừng bài kiểm tra?</h3><p>Cú Bông giữ bài cho con. Lần sau mở lại, con làm tiếp từ câu này.</p><div class="row"><button class="big" id="mOk">Làm tiếp</button><button class="ghost" id="mStop">Dừng</button></div>');$('#mOk').onclick=closeModal;$('#mStop').onclick=()=>{closeModal();clearInterval(tm);PLAN=null;veBai()};return}askLeave(()=>{clearInterval(tm);PLAN=null;veBai()})};
 const next=()=>{if(k>=qs.length)return result();setProg(k,qs.length);const q=qs[k];if(TST)__cb.q={opts:q.opts,ans:q.ans,col:!!q.col,typ:!!q.typ,sl:q.sl};
  const sec=EX&&EX[q.sec];const dau=EX&&q.lab==='a'?`Bài ${q.sec+1}. ${sec.title}. `:'';/* đọc liền với đề, nếu đọc riêng thì bị câu đề ngắt mất */
  $('#stage').innerHTML=`${EX?`<div style="text-align:left;background:var(--soft);border-radius:14px;padding:8px 12px"><b>Bài ${q.sec+1}.</b> ${esc(sec.title)} <span style="color:var(--pink);font-weight:800">(${sec.pts} điểm)</span></div><div class="ask">Ý ${q.lab}) · ${k+1}/${qs.length}</div>`:`<div class="ask">Bài kiểm tra · Câu ${k+1}/${qs.length}</div>`}${q.pic&&!q.col?'<div class="mpic">'+q.pic+'</div>':''}<div class="tq">${esc(q.q)}</div><div class="row"><button class="ghost" id="again">🔊 Đọc đề</button>${q.col?'':'<button class="ghost" id="scrBtn">✏️ Nháp</button>'}<button class="ghost" id="hintBtn" ${hU>=HL?'disabled':''}>💡 ${hU>=HL?'Hết lượt gợi ý':'Gợi ý (còn '+(HL-hU)+' lần)'}</button></div><div id="hintBox"></div><div id="scrBox"></div><div id="ansArea" data-kt="1"></div>`;
  /* gợi ý: không trừ điểm, tối đa 10% số câu/ý (làm tròn lên), không tự hiện */
  const showHint=()=>{if(q.hinted||hU>=HL||!hb.isConnected)return;q.hinted=true;hU++;const H=solve(q).hint;hb.remove();$('#hintBox').innerHTML=`<div class="hintbox">💡 <b>${esc(H)}</b>${soDo(q)}<br><small>Bài này con còn ${HL-hU} lần gợi ý.</small></div>`;speak(H,'vi')};
  const hb=$('#hintBtn');hb.onclick=showHint;
  if($('#scrBtn'))$('#scrBtn').onclick=()=>{scratch($('#scrBox'),q);fitScr()};
  $('#again').onclick=()=>speak(q.say,'vi');speak(dau+q.say,'vi');
  const go=(ok,got)=>{clearInterval(tm);res.push({q,ok,got});logAns(q,got,ok,q.hinted?1:0);k++;giu();setTimeout(next,700)};
  if(q.col||q.typ){colUI(q,$('#ansArea'),(ok,got)=>{if(!got)return;go(ok,got)},1);$('#ansArea').querySelector('#hint').remove()}
  else{$('#ansArea').innerHTML=`<div class="topts">${q.opts.map((o,j)=>`<button class="opt" data-k="${j}">${esc(o)}</button>`).join('')}</div>`;
   $('#ansArea').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const o=q.opts[+b.dataset.k];if(b.disabled)return;b.classList.add('sel');$('#ansArea').querySelectorAll('.opt').forEach(x=>x.disabled=true);go(o===q.ans,o)})}};
 const result=()=>{const wr=res.filter(x=>!x.ok),cr=x=>x.ok?1:0,sc=res.filter(x=>x.ok).length,nh=res.filter(x=>x.q.hinted).length;let ten=Math.round(res.reduce((t,x)=>t+cr(x),0)/qs.length*40)/4;
  if(EX)ten=Math.round(res.reduce((t,x)=>t+cr(x)*x.q.w,0)*4)/4;const pass=EX?ten>=5:sc/qs.length>=.7;
  const rank=EX?(ten>=9?'Hoàn thành tốt':ten>=5?'Hoàn thành':'Chưa hoàn thành'):'';
  const tbl=EX?`<table style="width:100%;border-collapse:collapse;text-align:left;font-size:17px"><tr><th>Bài</th><th>Nội dung</th><th>Điểm</th></tr>${EX.map((s,si)=>{const got=res.filter(x=>x.q.sec===si).reduce((t,x)=>t+cr(x)*x.q.w,0);return `<tr><td>${si+1}</td><td>${esc(s.title)}</td><td><b>${Math.round(got*100)/100}</b>/${s.pts}</td></tr>`}).join('')}</table>`:'';
  let S={};try{S=JSON.parse(CB.get('shushi_scores')||'{}')}catch(e){}S[cur.id]=Math.max(S[cur.id]||0,ten);ACC={u:cur.id,i,ten};const HH=histOf();if(!kq)HH.push({i:cur.id,t:Date.now(),s:ten,c:sc,q:qs.length,h:nh});try{CB.set('shushi_scores',JSON.stringify(S));CB.set('shushi_hist',JSON.stringify(HH.slice(-200)))}catch(e){}if(!kq){if(EX&&subOf(cur||{id:'t'})==='toan'&&mathVariantsEnabled())makeMathExamVariant(cur,qs)}kq=1;giu();sync();
  setProg(1,1);
  $('#stage').innerHTML=`<div style="font-size:70px">${ten>=9?'🏆':pass?'🎉':'💪'}</div><div class="tq">Con được ${String(ten).replace('.',',')} điểm</div><p>${EX?'Xếp loại: <b>'+rank+'</b> · đúng '+sc+'/'+qs.length+' ý':'Đúng '+sc+'/'+qs.length+' câu'+(pass?' — Đạt!':'. Cần 7/10 để đạt, mình làm lại nhé.')}${nh?' · dùng gợi ý '+nh+' lần':''}</p><div class="hintbox" id="rmk">${esc(remark(sc,qs.length,res))}</div>${tbl}
  <div id="fixFlow"></div><div class="fix${wr.length?' hide':''}" id="fixAll"><h3 style="text-align:left;margin:14px 0 4px">📝 Cả bài</h3>${res.map((x,j)=>{const s=solve(x.q),st=x.ok?(x.q.hinted?'💡':'✅'):'❌';return `<details ${x.ok?'':'open'}><summary>${st} ${EX?'Bài '+(x.q.sec+1)+x.q.lab+')':'Câu '+(j+1)+'.'} ${esc(x.q.q)}</summary>${x.q.pic&&!x.q.col?'<div class="mpic">'+x.q.pic+'</div>':''}<p style="margin:6px 0">Con trả lời: <b style="color:${x.ok?'var(--green)':'var(--pink)'}">${esc(x.got||'—')}</b> · Đáp án đúng: <b style="color:var(--green)">${esc(x.q.ans)}</b></p><div class="hintbox">Cách làm: ${esc(s.hint)}</div><ol class="steps">${s.sol.map(t=>'<li>'+esc(t)+'</li>').join('')}</ol><button class="ghost" data-fx="${j}">🔊 Nghe cách làm</button></details>`}).join('')}</div>
  <div class="row${wr.length?' hide':''}" id="finRow"><button class="ghost" id="redo">Làm lại</button><button class="big" id="fin">${pass?'Nhận sao ⭐':'Về bài học'}</button></div>`;
  const p0=speak(`Con được ${String(ten).replace('.',',')} điểm. `+remark(sc,qs.length,res)+(wr.length?' Mình cùng chữa các câu sai nhé.':''),'vi');
  if(wr.length)fixFlow($('#fixFlow'),wr,()=>{$('#fixFlow').innerHTML='<div class="hintbox">✅ Con đã chữa xong '+wr.length+' câu sai. Lần sau con nhớ cẩn thận nhé!</div>';$('#fixAll').classList.remove('hide');$('#finRow').classList.remove('hide')},p0);
  $('#stage').querySelectorAll('[data-fx]').forEach(b=>b.onclick=()=>{const s=solve(res[+b.dataset.fx].q);const x=res[+b.dataset.fx];speak((x.ok?'':'Con chọn: '+(x.got||'chưa trả lời')+'. Đáp án đúng là: '+x.q.ans+'. ')+s.hint+'. '+s.sol.join('. '),'vi')});
  $('#redo').onclick=()=>{doDel(U.id);ttest(i)};$('#fin').onclick=()=>{doDel(U.id);pass?stepDone(i):veBai()}};
 next();
}
function saveCustomQuizResult(id,ok,total,expired,points,totalPoints,tl,mien){const m=mayCham(+points||0,+totalPoints||0,tl);
 const H=histOf(),score=Number.isFinite(+points)&&+totalPoints>0?Math.round((+points/+totalPoints)*100)/10:Math.round(ok/Math.max(1,total)*10);if(ACC&&ACC.u===id)Object.assign(ACC,{diem:score,q:total,ghi:'Con đúng '+ok+'/'+total+' câu.'+mienGhi(mien||0)});H.push({i:id,t:Date.now(),s:score,...(m==null?{}:{m}),c:ok,q:total,points:+points||0,totalPoints:+totalPoints||0,expired:expired?1:0});if(ACC&&ACC.u===id&&m!=null){ACC.may=m;ACC.ghi+=' '+diemGhi(m,tl)}H.sort((a,b)=>a.t-b.t);LW('shushi_hist',H.slice(-200));sync();
}
/* màn chuẩn bị trước khi vào đề (26b): tên đề, số câu, giờ, đồ cần lấy. Đồng hồ chỉ chạy khi con bấm bắt đầu. Đề đang làm dở thì vào thẳng */
function chuanBi(i,vao){const u=cur,k=(stepsOf(u)[i]||{}).k;if(k!=='cquiz'&&k!=='ttest'||doGet(u)||TST&&!__cb.cb)return vao();const Q=u.questions||[],n=k==='cquiz'?Q.length:doNq(u)||u.n||10,s=subOf(u),viet=s!=='toan'&&Q.some(q=>q.type==='essay'),chi=viet&&Q.every(q=>q.type==='essay'),ph=+u.timeLimit||0,
  lay=viet?'Con lấy vở và bút nhé.':s==='toan'?'Con lấy giấy nháp và bút nhé.':'';
 setProg(0,1);$('#stage').innerHTML=`<div class="cbi"><div class="cbs"><span><b>${n}</b> ${chi?'bài viết':'câu'}</span><span>${ph?'<b>'+ph+'</b> phút':'Không tính giờ'}</span></div>${lay?`<p>${viet?'📒':'✏️'} ${lay}</p>`:''}<p>Con làm từ từ, đọc kĩ từng câu.</p><div class="row"><button class="big" id="go">Bắt đầu ▶</button></div></div>`;
 speak((lay?lay+' ':'')+'Con làm từ từ, đọc kĩ từng câu.','vi');$('#go').onclick=()=>{stopSpeech();vao()}}
/* câu lớp chưa học trong 20 đề HK1 (pkChua): làm đúng thì tính điểm, sai hoặc bỏ trống thì không trừ, tức là bỏ khỏi điểm tối đa (26c, bố mẹ đồng ý 26/12) */
const mienCau=qs=>qs.filter(q=>q.chua&&!q._dung),mienDiem=qs=>mienCau(qs).reduce((a,q)=>a+(+q.points||10/qs.length),0),mienGhi=n=>n?' '+n+' câu lớp chưa học không trừ điểm.':'';
function cquiz(i){
 const u=cur,CH=pkChua(u),qs=(u.questions||[]).map((q,k)=>Object.assign({},q,CH.includes(k+1)?{chua:1}:{},{say:q.say||q.q.replace(/_+/g,' chỗ trống '),after:q.after||q.ans,lang:q.lang||'vi',show:true,pic:q.lang==='en'&&mute('en')&&!audParts(q.say)?'<div class="psg">'+esc(q.say)+'</div>':q.psg&&u.psg?'<div class="psg"><b>'+esc(u.psg.t)+'</b> <span class="psh">(kéo để đọc tiếp)</span><br>'+esc(u.psg.x).replace(/\n/g,'<br>')+'</div>':q.pic}));
 const assessment={expired:false,finished:false,timer:null,onComplete:({ok,total,points,totalPoints,pend})=>{
  if(assessment.finished||assessment.expired)return;assessment.finished=true;clearTimeout(assessment.timer);doDel(u.id);
  if(total>0)saveCustomQuizResult(u.id,ok,total,false,points,totalPoints,assessment.tl,mienCau(qs).length);/* điểm hiện ngay trong hộp xong bài (stepDone), không hiện thêm dòng dưới */
 }};
 activeCustomAssessment=assessment;const DO=doGet(u);let han=0;if(DO){assessment.tiep=DO.s;toast(DO.s.n<qs.length?'Con làm tiếp từ câu '+(DO.s.n+1)+' nhé.':'Con chữa nốt các câu sai nhé.')}
 assessment.luu=s=>doSet(u,s,han?han-Date.now():null);
 /* hết giờ: tự nộp câu tự luận đang viết; câu tự luận app chấm được thì vào điểm, chưa đọc được thì con soát ở trang chủ. 10 phút cuối hiện số phút còn lại, còn 5 phút thì nhắc */
 if(+u.timeLimit>0&&!(DO&&DO.s.n>=qs.length)){han=Date.now()+(DO&&DO.con||Math.max(1,+u.timeLimit)*6e4);const lau=+u.timeLimit>=10;let nhac=0,dem=0;
  const het=()=>{if(assessment.finished||assessment.expired)return;clearInterval(nhip);doDel(u.id);assessment.expired=true;if(assessment.nop)assessment.nop();
   const T=qs.filter(q=>q.type!=='essay'),A=ACC&&ACC.u===u.id?ACC:{ok:0},pd=assessment.pend||0,tl=assessment.tl||{n:0,p:0},cham=qs.length-pd,sot=cham-T.length-tl.n;/* bỏ trống thì 0 điểm, chỉ bài đã nộp chờ soát là chưa tính */
   if(cham)saveCustomQuizResult(u.id,A.ok,cham,true,A.points||0,qs.reduce((a,q)=>a+(+q.points||10/qs.length),0)-(assessment.pendP||0)-mienDiem(qs),assessment.tl,mienCau(qs).length);if(pd&&ACC)ACC.pd=pd;
   toast('Đã hết thời gian.'+(sot>0?' Còn '+sot+' câu tự luận con chưa làm.':''));stepDone(i)};
  const nhip=setInterval(()=>{if(assessment.finished||assessment.expired)return clearInterval(nhip);if(Date.now()>=han)return het();/* máy ngủ quá giờ rồi thức */if(++dem%15===0){const S=doGet(u);if(S)doSet(u,S.s,han-Date.now())}const c=Math.ceil((han-Date.now())/6e4),e=$('#conGio');if(!lau||c>10||c<1)return;
   if(e)e.textContent='⏳ Còn '+c+' phút';else{const x=$('#stage .ask');if(x)x.insertAdjacentHTML('beforeend',' <span id="conGio">⏳ Còn '+c+' phút</span>')}
   if(c<=5&&!nhac){nhac=1;toast('⏳ Còn 5 phút nữa là hết giờ làm bài.');if(!dangDoc()&&!micCur)speak('Còn 5 phút nữa là hết giờ làm bài.','vi')}},1000);
  assessment.timer=setTimeout(het,han-Date.now());assessment.dungGio=()=>{clearTimeout(assessment.timer);clearInterval(nhip);const e=$('#conGio');if(e)e.remove()}}
 if(!u.psg||DO)return tquiz(i,qs,assessment);
 /* đề có bài đọc: cho con đọc trọn bài trước rồi mới vào câu hỏi */
 setProg(0,1);$('#stage').innerHTML=`<div class="ask">📖 Con đọc thầm bài này rồi làm đề nhé</div><div class="rdp full">${qs.find(q=>q.psg).pic}</div><p style="font-size:15px;color:#667">Khi trả lời câu hỏi con vẫn xem lại được bài.</p><div class="row"><button class="big" id="go">Con đọc xong rồi →</button></div>`;
 $('#go').onclick=()=>tquiz(i,qs,assessment);
}
/* Tiếng Việt: đúng ngay lần đầu khoảng 2/3 số câu mới nhận sao (cùng mức 4/6 của Thử thách Toán). Dùng meta.need, không dùng pass vì pass hạ còn 1 lần chọn. */
const need23=n=>({need:Math.round(n*2/3)}),PSKIP={};
function starMiss(i,ok,n,need){QZ=0;ACC=null;truotGhi(cur.id,i);micStop();const had=progOf(cur.id)[i],t=had?'Con vẫn giữ ngôi sao cũ. Làm lại để nhớ kỹ hơn nhé!':'Cần đúng '+need+' câu để nhận ngôi sao. Mình làm lại nhé!';
 /* sai quá nửa ở bài luyện: mời học lại phần giảng trước (26a) */const S=stepsOf(cur),hoc=ok<n/2&&i>0&&/^(tpractice|pick|abcPick)$/.test(S[i].k)&&/^(tlearn|learn|abcLearn)$/.test(S[i-1].k);
 modal(`<div class="confetti">💪</div><h3>${ok<n/2?'Bài này còn khó với con':'Gần được rồi!'}</h3><p>Con đúng ${ok}/${n} câu ngay lần đầu. ${t}</p><div class="row"><button class="big" id="mOk">${hoc?'📘 Học lại cách làm':'Làm lại'}</button><button class="ghost" id="mLater">Để lần sau</button></div>`);speak((ok<n/2?'':'Gần được rồi! ')+(hoc?'Mình học lại cách làm rồi luyện tiếp nhé!':t),'vi');
 $('#mOk').onclick=()=>{closeModal();const bk=$('#btnBack').onclick;play(hoc?i-1:i);$('#btnBack').onclick=bk};
 /* để lần sau: trong Bài hôm nay thì "Học tiếp" chuyển sang việc khác trước, không kẹt ở chặng này */
 $('#mLater').onclick=()=>{closeModal();if(PLAN){PSKIP[PLAN.key]=1;PLAN=null;show('home')}else{PSKIP[cur.id+':'+i]=1;veBai()}}}
