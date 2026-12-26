/* ---------- 5 chặng ---------- */
/* Dải hành trình (19j): bé thấy mình đang ở chặng nào của bài, chặng nào xong. Nằm ngoài #playTitle (playTitle được ghi vào nhật ký). */
function tripDraw(i){const T=document.getElementById('trip');if(!T)return;const L=stepsOf(cur).map(x=>[x.ic,x.t.replace(/^(Làm bài kiểm tra)$/,'Kiểm tra').split(' ').slice(0,/^\S+ và /.test(x.t)?3:2).join(' ')]).concat([['⭐','Xong']]);if(L.length<3){T.innerHTML='';return}
 T.innerHTML=L.map((x,k)=>(k?'<span class="ts'+(k<=i?' dn':'')+'"></span>':'')+'<div class="tp'+(k<i?' dn':k===i?' nw':'')+'"><i>'+(k<i?'✓':x[0])+'</i>'+esc(x[1])+'</div>').join('');T.classList.toggle('many',L.length>4);T.classList.toggle('lots',L.length>6);T.setAttribute('aria-label','Chặng '+(i+1)+' trên '+(L.length-1));requestAnimationFrame(()=>{try{fitPlay()}catch(e){}})}
function play(i){
 if(overLimit()){show('home');return showLock()}if(!deDuGio(i))return;ACC={u:cur.id,i,ok:0,n:0};
 const s=stepsOf(cur)[i];$('#playTitle').textContent=s.ic+' '+(s.k==='cquiz'||s.k==='ttest'?cur.title:s.t);/* một tên cho mỗi đề, giống tên ở Bài hôm nay (26b) */show('playView');tripDraw(i);
 QZ=0;$('#btnBack').onclick=()=>askLeave(veBai);
 chuanBi(i,()=>({learn,pick,letter,say,game,ttest,cquiz,abcLearn,abcPick,abcWord,abcOrder,miss,tlearn,tpractice,tchallenge,vlisten,vgap,vorder,vstory,tlv,vlv,vtc,rpick,rans,rsto,rspell})[s.k](i));
}
function learn(i){
 const list=cur.words.concat(cur.extra||[]);let n=0;
 const draw=()=>{const w=list[n];setProg(n,list.length);
  $('#stage').innerHTML=`<div class="ask">Từ ${n+1}/${list.length}</div><div class="pic">${w.pic}</div><div class="word">${esc(w.en)}</div><div class="vi">${esc(w.vi)}</div>
  <div class="row"><button class="big" id="hear">🔊 Nghe</button><button class="ghost" id="hearVi">🇻🇳 Nghĩa</button></div>${micBlock(w.en,()=>{const m=n;setTimeout(()=>{const x=$('#next');if(x&&x.dataset.n==m)x.click()},1100)})}
  <div class="row"><button class="ghost" id="prev" ${n?'':'disabled'}>← Trước</button><button class="big" id="next" data-n="${n}">${n<list.length-1?'Từ tiếp →':'Xong ✓'}</button></div>`;
  $('#hear').onclick=()=>speak(w.en);$('#hearVi').onclick=()=>speak(w.vi,'vi');
  $('#prev').onclick=()=>{micStop();n--;draw();autoMic(speak(list[n].en))};
  $('#next').onclick=()=>{micStop();if(n<list.length-1){n++;draw();autoMic(speak(list[n].en))}else stepDone(i)};
 };draw();autoMic(speak(list[0].en));
}
/* ba từ không có biểu tượng đúng nghĩa trên bàn phím: vẽ riêng (26c) */
const PIC_VE={blanket:'<path d="M14 26q36-14 72 0v52q-36 12-72 0z" fill="#7db7ff" stroke="#1d2a4d" stroke-width="4"/><path d="M14 40q36-14 72 0M14 58q36-14 72 0M38 21v62M62 21v62" fill="none" stroke="#fff" stroke-width="5"/><path d="M16 80v9M28 83v9M40 85v9M52 85v9M64 85v9M76 82v9" stroke="#1d2a4d" stroke-width="3"/>',
 table:'<path d="M8 36l14-14h56l14 14z" fill="#e0a86a" stroke="#1d2a4d" stroke-width="4" stroke-linejoin="round"/><path d="M8 36h84v9H8z" fill="#c98a45" stroke="#1d2a4d" stroke-width="4"/><path d="M16 45v43M84 45v43M30 45v28M70 45v28" stroke="#1d2a4d" stroke-width="6" stroke-linecap="round"/>',
 yogurt:'<path d="M24 34h52l-7 54H31z" fill="#fff" stroke="#1d2a4d" stroke-width="4" stroke-linejoin="round"/><path d="M27 52h46l-3 20H30z" fill="#ff8fb1"/><ellipse cx="50" cy="34" rx="28" ry="8" fill="#fff6e6" stroke="#1d2a4d" stroke-width="4"/><path d="M58 32L74 8" stroke="#8a94ad" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="62" r="6" fill="#e0315a"/>'};
const picVe=w=>{if(PIC_VE[w.en])w.pic='<svg viewBox="0 0 100 100" style="width:1.1em;height:1.1em;vertical-align:middle" aria-hidden="true">'+PIC_VE[w.en]+'</svg>'};
/* done: gọi khi hết câu, thay cho stepDone (dùng khi nối tiếp phần khác) */
function quiz(i,rounds,done){
 let n=0,score=0;const mt=i<0?LIM.test:LIM.practice;
 const next=()=>{if(n>=rounds.length){const can=need23(rounds.length).need;return done?done():i>=0&&score<can?starMiss(i,score,rounds.length,can):stepDone(i)}setProg(n,rounds.length);const r=rounds[n];if(TST)__cb.q={opts:r.opts.map(o=>o.en),ans:r.ans.en};
  $('#stage').innerHTML=`<div class="ask">${r.ask}</div>${mute('en')?'<div class="word">'+esc(r.say)+'</div>':''}<div class="row"><button class="big" id="again">🔊 Nghe lại</button></div><div class="opts">${r.opts.map((o,k)=>`<button class="opt" data-k="${k}"><span class="e">${o.pic}</span>${r.showWord?'<span>'+esc(o.en)+'</span>':''}</button>`).join('')}</div><div class="heard" id="fb" role="status"></div>`;
  $('#again').onclick=()=>speak(r.say);setTimeout(()=>speak(r.say),n?250:300);
  let tried=false,lk=false,wn=0;
  $('#stage').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const o=r.opts[+b.dataset.k];
   if(lk)return;if(!tried)logAns({q:r.ask+': '+r.say,ans:r.ans.en},o.en,o.en===r.ans.en,0);else logAgain({q:r.ask+': '+r.say},o.en,o.en===r.ans.en);if(o.en===r.ans.en){lk=true;b.classList.add('ok');yes();if(!tried)score++;$('#fb').textContent='Đúng rồi! '+r.ans.en;speak(r.ans.en);n++;doiDoc(1400,next)}
   else{tried=true;b.classList.add('no');beep(false);if(++wn>=mt){lk=true;$('#stage').querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(r.opts[+x.dataset.k].en===r.ans.en)x.classList.add('right')});$('#fb').textContent='Đáp án đúng: '+r.ans.en;speak(r.ans.en);n++;return doiDoc(2500,next)}$('#fb').textContent='Chưa đúng, con nghe lại nhé!'+(mt-wn===1?' (còn 1 lần)':'');setTimeout(()=>b.classList.remove('no'),500);speak(r.say)}});
 };next();

}
/* hình của hai từ dễ bị nhìn thành một, không xếp chung một câu */
const PIC_GAN=['zebu ox','driving van','driving road','river sea'],picGan=(a,b)=>PIC_GAN.includes(a+' '+b)||PIC_GAN.includes(b+' '+a);
function pick(i){
 /* thêm một hình của Unit khác (đã học trước; Unit 1 thì lấy Unit 2, 3) để con không đoán được bằng loại trừ (26c) */
 const w=cur.words,U=DATA.filter(u=>/^u\d+$/.test(u.id)&&u.id!==cur.id&&u.words),tr=U.filter(u=>u.no<cur.no),cu=(cur.kind?[]:tr.length?tr:U.slice(0,2)).flatMap(u=>u.words).filter(x=>!w.some(y=>y.pic===x.pic||y.en===x.en||picGan(x.en,y.en))),rounds=shuf(w.concat(w)).slice(0,8).map(a=>({ask:'Nghe và chọn đúng hình',say:a.en,ans:a,opts:shuf([a].concat(shuf(w.filter(x=>x!==a)).slice(0,2),shuf(cu).slice(0,1)))}));
 quiz(i,rounds);
}
function letter(i){
 const L=cur.letter,first=cur.words.every(x=>x.en.startsWith(L)),others=DATA.filter(u=>u.id!==cur.id).flatMap(u=>u.words||[]).filter(w=>first?!w.en.startsWith(L):!w.en.includes(L));
 const w=cur.words,ph=audParts('phonics '+L)?'phonics '+L:'';/* file ghi sẵn: âm của chữ (không phải tên chữ) rồi từ, tạo bằng tests/build-phonics.py */
 $('#stage').innerHTML=`<div class="letter">${L.length>1?L:L.toUpperCase()+' '+L}</div><div class="ask">${first?'Chữ':'Âm'} “${L}” trong ${w.map(x=>'<b>'+esc(x.en)+'</b>').join(', ')}</div><div class="row" style="font-size:60px">${w.map(x=>x.pic).join(' ')}</div><div class="row"><button class="big" id="hear">🔊 ${ph?'Nghe âm và từ':L.length>1?'Nghe âm':'Nghe chữ và từ'}</button></div>${micBlock(w.map(x=>x.en).join(' '),()=>setTimeout(()=>{const x=$('#go');if(x&&x.isConnected)x.click()},1100))}<button class="big" id="go">Chơi tìm chữ ${L} →</button>`;
 const chant=()=>speak(ph?ph:L.length>1?w.map(x=>L+', '+L+', '+x.en).join('. '):L+'. '+w.map(x=>x.en+', '+x.en).join('. '));
 $('#hear').onclick=()=>{micStop();chant()};autoMic(chant());
 $('#go').onclick=()=>{micStop();
  const rounds=shuf(w).map(a=>({ask:first?'Từ nào bắt đầu bằng chữ “'+L+'”?':'Từ nào có “'+L+'”?',say:first?'Which word starts with '+L+'?':'Which word has '+L+'?',ans:a,showWord:true,opts:shuf([a].concat(shuf(others).slice(0,2)))}));
  quiz(i,rounds);
 };
}
function say(i){
 const S=cur.sentences;let n=0;
 const draw=()=>{setProg(n,S.length*2);const s=S[n];
  $('#stage').innerHTML=`<div class="ask">Câu ${n+1}/${S.length}: nghe rồi nói theo</div><div class="pic" style="font-size:110px">${s.pic}</div><div class="word" style="font-size:clamp(28px,6vw,42px)">${esc(s.en)}</div><div class="vi">${esc(s.vi)}</div><div class="row"><button class="big" id="hear">🔊 Nghe câu</button><button class="ghost" id="slow">🐢 Nghe chậm</button></div>${micBlock(s.en,()=>setTimeout(order,900))}<button class="ghost" id="skip">Sang ghép câu →</button>`;
  $('#hear').onclick=()=>speak(s.en);$('#slow').onclick=()=>speak(s.en.split(' ').join(' ... '));$('#skip').onclick=()=>{micStop();order()};autoMic(speak(s.en));
 };
 const order=()=>{setProg(n*2+1,S.length*2);const s=S[n],words=s.en.split(' ');let built=[];
  const pool=shuf(words.map((w,k)=>({w,k})));
  const drawO=()=>{if(TST)__cb.q={order:s.en};$('#stage').innerHTML=`<div class="ask">Ghép các thẻ thành câu đúng</div><div class="pic" style="font-size:90px">${s.pic}</div><div class="tiles slot" id="slot">${built.map(b=>`<button class="tile" data-b="${b.k}">${esc(b.w)}</button>`).join('')}</div><div class="tiles" id="pool">${pool.filter(p=>!built.includes(p)).map(p=>`<button class="tile" data-p="${p.k}">${esc(p.w)}</button>`).join('')}</div><div class="row"><button class="ghost" id="hear">🔊 Nghe câu</button></div><div class="heard" id="fb" role="status"></div>`;
   $('#hear').onclick=()=>speak(s.en);
   $('#pool').querySelectorAll('.tile').forEach(t=>t.onclick=()=>{built.push(pool.find(p=>p.k==t.dataset.p));check()});
   $('#slot').querySelectorAll('.tile').forEach(t=>t.onclick=()=>{built=built.filter(b=>b.k!=t.dataset.b);drawO()});
  };
  const check=()=>{drawO();if(built.length===words.length){const ok=built.map(b=>b.w).join(' ')===s.en;
    if(ok){yes();$('#fb').textContent='Đúng rồi! 🎉';$('#slot').querySelectorAll('.tile').forEach(t=>t.onclick=null);speak(s.en);doiDoc(1800,()=>{n++;n<S.length?draw():ASK[cur.id]?askGo(()=>stepDone(i)):stepDone(i)})}
    else{beep(false);$('#fb').textContent='Chưa đúng thứ tự, bấm thẻ ở trên để gỡ ra nhé.'}}};
  drawO();
 };
 draw();
}
function game(i){
 const w=cur.words.length>4?shuf(cur.words).slice(0,4):cur.words,cards=shuf(w.map(x=>({id:x.en,face:`<span class="e">${x.pic}</span>`})).concat(w.map(x=>({id:x.en,face:esc(x.en)}))));
 let open=[],got=0,lock=false;setProg(0,1);if(TST)__cb.q={cards:cards.map(c=>c.id)};
 $('#stage').innerHTML=`<div class="ask">Lật 2 thẻ: tìm hình đi với chữ</div><div class="mem">${cards.map((c,k)=>`<button class="card" data-k="${k}">?</button>`).join('')}</div>`;
 $('#stage').querySelectorAll('.card').forEach(b=>b.onclick=()=>{const c=cards[+b.dataset.k];if(lock||b.classList.contains('open')||b.classList.contains('got'))return;
  b.classList.add('open');b.innerHTML=c.face;open.push(b);
  if(open.length===2){const[a,d]=open;lock=true;
   if(cards[+a.dataset.k].id===cards[+d.dataset.k].id){yes();speak(c.id);a.className=d.className='card got';open=[];lock=false;got++;setProg(got,w.length);if(got===w.length)setTimeout(()=>stepDone(i),1200)}
   else setTimeout(()=>{open.forEach(x=>{x.className='card';x.textContent='?'});open=[];lock=false},900)}});
}
function review(){
 if(sub==='toan')return treview();if(sub==='tv')return vreview();
 const done=DATA.filter(u=>unitStars(u)>0),pool=(done.some(u=>(u.words||[]).length)?done:DATA.slice(0,1)).flatMap(u=>u.words||[]);
 cur=null;$('#playTitle').textContent='🔁 Ôn tập nhanh';show('playView');QZ=0;$('#btnBack').onclick=()=>askLeave(()=>show('home'));
 const byEn={};DATA.flatMap(u=>u.words||[]).forEach(a=>{if(mWeak('e',x=>x===a.en).length)pool.push(a)});pool.forEach(a=>byEn['e:'+a.en]=a);const pickN=mSet(Object.keys(byEn),8).map(k=>byEn[k]);
 quiz(-1,pickN.map(a=>({ask:'Nghe và chọn đúng hình',say:a.en,ans:a,opts:shuf([a].concat(shuf(pool.filter(x=>x.en!==a.en&&x.pic!==a.pic)).filter((x,k,A)=>A.findIndex(y=>y.pic===x.pic)===k).slice(0,2)))})));
}

