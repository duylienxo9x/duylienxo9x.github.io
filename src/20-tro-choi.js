/* ---------- Trò chơi thưởng (không tính sao, không đổi tiến độ) ---------- */
const OWL='<svg viewBox="0 0 100 110"><ellipse cx="50" cy="66" rx="36" ry="40" fill="#b9773f"/><ellipse cx="50" cy="74" rx="24" ry="28" fill="#f3d9b0"/><path d="M18 32 L28 12 L38 30Z M82 32 L72 12 L62 30Z" fill="#b9773f"/><circle cx="36" cy="44" r="15" fill="#fff"/><circle cx="64" cy="44" r="15" fill="#fff"/><circle cx="38" cy="45" r="7" fill="#1d2a4d"/><circle cx="62" cy="45" r="7" fill="#1d2a4d"/><path d="M45 56 L55 56 L50 64Z" fill="#ffc93c"/></svg>';
/* Danh sách trò chơi. Thêm hay bỏ một trò: viết hàm trò rồi thêm/bớt một dòng ở đây (và chữ "8 trò" trên nút Góc trò chơi).
   Thứ tự dòng là thứ tự trong Góc trò chơi; tt: thứ tự trong màn bài; mon: môn; hop: bài nào có trò này; choi: hàm chạy trò. */
const coGen=(u,re)=>(u.gen||[]).some(x=>re.test(x)),chuCai=u=>u.kind==='abc',duHinh=u=>!chuCai(u)&&(u.words||[]).filter(w=>w.pic).length>=2;
const FUN={
 river:{mon:'toan',tt:5,ic:'🦉',t:'Cú Bông qua suối',d:'Tính đúng để cú nhảy qua đá về tổ',hop:u=>coGen(u,/./),choi:()=>river()},
 shop:{mon:'toan',tt:4,ic:'🛒',t:'Cửa hàng Cú Bông',d:'Tính tiền và trả đúng số tiền',hop:u=>coGen(u,/^(cong|tru|dat-tinh|loi-van)/),choi:()=>shop()},
 clock:{mon:'toan',tt:1,ic:'⏰',t:'Một ngày của Cú Bông',d:'Vặn kim đồng hồ chỉ đúng giờ',hop:u=>coGen(u,/^dong-ho$/),choi:()=>clockGame()},
 scale:{mon:'toan',tt:2,ic:'⚖️',t:'Cân thăng bằng',d:'Đặt quả cân cho cân thăng bằng',hop:u=>coGen(u,/^kg-lit$/),choi:()=>scaleGame()},
 hunt:{mon:'toan',tt:3,ic:'🔍',t:'Săn hình',d:'Tìm đúng hình tam giác, tứ giác',hop:u=>coGen(u,/^hinh$/),choi:()=>hunt()},
 bb:{mon:'en',tt:1,ic:'🎈',t:'Bắt bong bóng',d:'Nghe từ, chạm bóng có hình đúng',hop:duHinh,choi:()=>balloons()},
 door:{mon:'en',tt:2,ic:'🚪',t:'Ô cửa bí mật',d:'Mở dần ô cửa, đoán hình là từ gì',hop:duHinh,choi:()=>door()},
 fish:{mon:'en',tt:3,ic:'🎣',t:'Câu cá chữ cái',d:'Nghe từ, câu con cá có chữ cái đầu',hop:u=>chuCai(u)&&(u.letters||[]).length>=3,choi:()=>fish()}};
const funMon=s=>Object.keys(FUN).filter(k=>FUN[k].mon===s);
function funList(u){return u?funMon(subOf(u)).filter(k=>FUN[k].hop(u)).sort((a,b)=>FUN[a].tt-FUN[b].tt):[]}
function funCard(){const F=LS('shushi_fun',{});return funList(cur).map(k=>{const w=F[cur.id+':'+k]||0,f=FUN[k];
 return `<button class="step fun" data-fun="${k}"><span class="ic">${f.ic}</span><strong>Trò chơi: ${f.t}</strong><small>${f.d}</small><span>${w?'🏆 Đã thắng '+w+' lần':'Chơi thêm, không tính sao'}</span></button>`}).join('')}
let funK='';
function funWin(t){const F=LS('shushi_fun',{}),id=cur.id+':'+funK;F[id]=(F[id]||0)+1;LW('shushi_fun',F);beep(1);
 const st=fM===0?3:fM<=2?2:1,B=LS('shushi_funs',{}),old=B[funK]||0;if(st>old){B[funK]=st;LW('shushi_funs',B)}
 modal(`<div class="confetti">${t[0]}</div><h3>${t[1]}</h3><div class="fstars">${[1,2,3].map(k=>`<span class="${k<=st?'on':''}" style="animation-delay:${k*.25}s">⭐</span>`).join('')}</div><p>${st===3?'Không sai câu nào, xuất sắc!':st===2?'Chỉ sai '+fM+' lần, giỏi lắm!':'Con đã cố gắng! Chơi lại để được 3 sao nhé.'}${st>old&&old?'<br>🏆 Kỷ lục mới!':''}<br><small>Con đã thắng trò này ${F[id]} lần.</small></p><div class="row"><button class="big" id="fAg">🔁 Chơi lại</button><button class="ghost" id="fBk">${funHub?'🎮 Góc trò chơi':'Về bài học'}</button></div>`);
 subOf(cur)==='en'?speak('You did it!'):sayV(t[1]);
 $('#fAg').onclick=()=>{closeModal();playFun(funK,funHub)};$('#fBk').onclick=()=>{closeModal();funHub?games():openUnit(cur.id)}}
let fS=0,fM=0,funHub=0,funSay=()=>{},sayN=0;
async function sayV(...p){const id=++sayN;for(const x of p){if(id!==sayN)return;if(x)await speak(x,'vi')}}
document.addEventListener('click',e=>{if(e.target.closest('#fSay'))funSay()});
function fbk(ok,say){if(say==null)say=subOf(cur||{id:'t'})==='toan';if(ok)fS++;else{fS=0;fM++}beep(ok);
 let o=document.getElementById('fbx');if(!o){o=document.createElement('div');o.id='fbx';o.setAttribute('aria-live','polite');document.body.appendChild(o)}
 const m=ok?pk(['Đúng rồi!','Giỏi quá!','Chính xác!','Tuyệt vời!','Hay lắm!']):pk(['Chưa đúng, thử lại nhé!','Ồ, chưa đúng rồi!','Con nghĩ thêm chút nữa nhé!']);
 o.className=ok?'ok':'no';o.innerHTML=`<b>${ok?'✅':'🤔'}</b><span>${m}</span>${ok&&fS>=3?`<i>🔥 ${fS} câu đúng liền!</i>`:''}${ok?['⭐','✨','🎉','⭐','✨','🎉'].map((e,k)=>`<em style="--a:${k*60}deg">${e}</em>`).join(''):''}`;
 void o.offsetWidth;o.classList.add('show');clearTimeout(o._t);o._t=setTimeout(()=>o.classList.remove('show'),ok?1100:1500);
 if(ok)praise();else if(say)sayV(m)}
const funUnit=k=>{const C=Object.values(ALL).flat().filter(u=>funList(u).includes(k)),S=C.filter(u=>(prog[u.id]||[]).some(Boolean));return S.length?S[S.length-1]:C[0]};
function games(){cur=null;$('#playTitle').textContent='🎮 Góc trò chơi';show('playView');$('#btnBack').onclick=()=>show('home');setProg(0,1);
 const B=LS('shushi_funs',{}),card=k=>{const u=funUnit(k),f=FUN[k];if(!u)return'';const b=B[k]||0;
  return `<button class="gcard g-${k}" data-game="${k}"><span class="gi">${f.ic}</span><strong>${f.t}</strong><small>${f.d}</small><span class="gs">${[1,2,3].map(x=>x<=b?'⭐':'☆').join('')}</span><small class="gu">Theo bài: ${esc(u.title)}</small></button>`};
 $('#stage').innerHTML=`<div class="ghub"><p class="gintro">Chọn một trò để chơi. Trả lời đúng hết để được 3 sao!</p><h3>🔢 Toán</h3><div class="ggrid">${funMon('toan').map(card).join('')}</div><h3>🇬🇧 Tiếng Anh</h3><div class="ggrid">${funMon('en').map(card).join('')}</div></div>`;
 speak('Con chọn một trò để chơi nhé. Trả lời đúng hết để được ba sao!','vi');$('#stage').querySelector('.ghub').onclick=e=>{const c=e.target.closest('[data-game]');if(!c)return;cur=funUnit(c.dataset.game);playFun(c.dataset.game,1)}}
function playFun(k,hub){if(!cur||!funList(cur).includes(k))return;funK=k;funHub=hub?1:0;fS=0;fM=0;show('playView');$('#btnBack').onclick=()=>funHub?games():openUnit(cur.id);FUN[k].choi()}
/* Mỗi ván một bộ câu mới: nhớ các câu đã hỏi gần đây của từng trò (chỉ trên máy này, tối đa 60 câu mỗi trò) */
const frOld=k=>LS('shushi_frc',{})[k]||[],frStarted=u=>(prog[u.id]||[]).some(Boolean);
function frAdd(k,key){const M=LS('shushi_frc',{});M[k]=(M[k]||[]).filter(x=>x!==key).concat([key]).slice(-60);LW('shushi_frc',M)}
/* n mục chưa hỏi, rồi đến mục hỏi lâu nhất; luôn có ít nhất 1 mục của bài đang chọn (mine) */
function frPick(k,list,n,key,mine){const old=frOld(k),A=shuf(list).map(x=>({x,r:old.indexOf(key(x)),m:mine&&mine(x)?0:1})).sort((a,b)=>a.r-b.r||a.m-b.m),R=A.slice(0,n),c=A.find(a=>!a.m);if(c&&!R.includes(c))R[R.length-1]=c;return shuf(R.map(a=>a.x))}
/* sinh thử nhiều lần, lấy cái chưa ra gần đây; hết cái mới thì lấy cái ra lâu nhất */
function frNew(k,make,key){const old=frOld(k);let b,br=1e9;for(let i=0;i<60&&br>=0;i++){const x=make(),q=old.indexOf(key(x));if(q<br){b=x;br=q}}frAdd(k,key(b));return b}
/* từ của bài đang chọn + các bài Tiếng Anh con đã học, mỗi từ một lần */
function frWords(k,n){const own=(cur.words||[]).concat(cur.extra||[]),seen=new Set(),all=own.concat((ALL.en||[]).filter(frStarted).flatMap(u=>(u.words||[]).concat(u.extra||[]))).filter(w=>w.pic&&!seen.has(w.en)&&seen.add(w.en));return frPick(k,all,n,w=>w.en,w=>own.includes(w))}
function shop(){
 const N=4,small=!(cur.gen||[]).some(x=>/nho|dat-tinh|loi-van-(nhieu|it)|kn$/.test(x));
 const IT=[['🍎','quả táo'],['🧃','hộp sữa'],['✏️','bút chì'],['📒','quyển vở'],['🍌','nải chuối'],['🧸','gấu bông'],['🎈','bóng bay'],['🍪','gói bánh'],['🖍️','hộp bút màu'],['⚽','quả bóng']];
 const NOTES=[1,2,5,10,20,50];let n=0,need=0,paid=[],it=[];const its=frPick('shopi',IT,6,x=>x[1]);its.forEach(x=>frAdd('shopi',x[1]));
 $('#playTitle').textContent='🛒 Cửa hàng Cú Bông';setProg(0,N);
 $('#stage').innerHTML=`<div class="shop"><div class="ask" id="spQ"></div><div class="row"><button class="ghost fsay" id="fSay">🔊 Nghe đề</button></div><div class="spIt" id="spIt"></div><div class="spTray"><b>Con trả:</b> <span id="spSum">0 nghìn</span><div class="spPaid" id="spPaid"></div></div><div class="spNotes">${NOTES.map(v=>`<button class="bn b${v}" data-n="${v}">${v} nghìn</button>`).join('')}</div><div class="row"><button class="big" id="spPay">💵 Trả tiền</button></div><div class="hintbox hide" id="spH"></div></div>`;
 const draw=()=>{const t=paid.reduce((a,b)=>a+b,0);$('#spSum').textContent=t+' nghìn';$('#spPaid').innerHTML=paid.map((v,k)=>`<button class="bn b${v}" data-k="${k}" aria-label="Lấy lại ${v} nghìn">${v}</button>`).join('')};
 const next=()=>{const two=n>=2,mx=small?(two?9:18):(two?45:89),pr=()=>RN(small?2:5,mx);
  const g=two?its.slice(2*n-2,2*n):[its[n]];it=frNew('shop',()=>g.map(x=>[x[0],x[1],pr()]),L=>String(L.reduce((a,x)=>a+x[2],0)));need=it.reduce((a,x)=>a+x[2],0);paid=[];
  if(TST)__cb.q={need,notes:NOTES};
  $('#spQ').textContent=`Lượt ${n+1}/${N}: Con mua ${it.map(x=>x[1]).join(' và ')}. Con cần trả bao nhiêu tiền?`;funSay=()=>sayV(`Con mua ${it.map(x=>x[1]+' giá '+x[2]+' nghìn').join(' và ')}.`,'Con cần trả bao nhiêu tiền? Con chạm vào các tờ tiền để trả đúng số tiền, rồi bấm Trả tiền.');funSay();
  $('#spIt').innerHTML=it.map(x=>`<div><span>${x[0]}</span><b>${x[2]} nghìn</b></div>`).join(two?'<i>+</i>':'');
  $('#spH').classList.add('hide');draw()};
 $('#stage').querySelector('.spNotes').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;paid.push(+b.dataset.n);beep(1);draw()};
 $('#spPaid').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;paid.splice(+b.dataset.k,1);draw()};
 $('#spPay').onclick=()=>{const t=paid.reduce((a,b)=>a+b,0),H=$('#spH');
  if(t===need){n++;setProg(n,N);fbk(true,0);speak('Đúng rồi! Con trả '+need+' nghìn.','vi');if(n>=N)return setTimeout(()=>funWin(['🛒','Con là người mua hàng giỏi!']),700);H.className='hintbox';H.textContent='✅ Đúng rồi! '+(it.length>1?it.map(x=>x[2]).join(' + ')+' = ':'')+need+' nghìn.';setTimeout(next,1400)}
  else{fbk(false,0);H.className='hintbox';H.textContent=t<need?`Con trả ${t} nghìn, còn thiếu. `+(it.length>1?`Gợi ý: tính ${it.map(x=>x[2]).join(' + ')} trước nhé.`:'Thêm tờ tiền nữa nhé.'):`Con trả ${t} nghìn, nhiều quá rồi. Chạm vào tờ tiền ở hàng "Con trả" để lấy lại.`;sayV('Chưa đúng.',H.textContent)}};
 next();
}
function clockGame(){
 const N=4,EV=[['☀️','thức dậy',[6,7]],['🥣','ăn sáng',[6,7]],['🏫','đi học',[7,7]],['🍚','ăn trưa',[11,12]],['📖','làm bài tập',[3,5]],['⚽','đi đá bóng',[4,5]],['🛁','đi tắm',[6,7]],['🌙','đi ngủ',[8,9]]];
 let n=0,h=12,m=0,t;$('#playTitle').textContent='⏰ Một ngày của Cú Bông';setProg(0,N);
 const ev=frPick('clocke',EV,N,e=>e[1]).sort((a,b)=>EV.indexOf(a)-EV.indexOf(b));
 $('#stage').innerHTML=`<div class="ask" id="ckQ"></div><div class="mpic ck" id="ckC"></div><div class="ckB"><div><b>Kim giờ</b><button data-c="h-1" aria-label="Lùi kim giờ">⟲</button><button data-c="h1" aria-label="Tiến kim giờ">⟳</button></div><div><b>Kim phút</b><button data-c="m-15" aria-label="Lùi kim phút">⟲</button><button data-c="m15" aria-label="Tiến kim phút">⟳</button></div></div><div class="row"><button class="ghost" id="ckSay">🔊 Nghe</button><button class="big" id="ckOk">✅ Xong</button></div><div class="hintbox hide" id="ckH"></div>`;
 const draw=()=>{$('#ckC').innerHTML=clockSVG(h,m)},f=(a,b)=>b?`${a} giờ ${b} phút`:`${a} giờ`;
 const next=()=>{const e=ev[n];frAdd('clocke',e[1]);t=frNew('clock',()=>[RN(e[2][0],e[2][1]),pk([0,15,30])],x=>e[1]+x.join(':'));h=12;m=0;if(TST)__cb.q={h:t[0],m:t[1]};
  $('#ckQ').textContent=`${e[0]} Cú Bông ${e[1]} lúc ${f(t[0],t[1])}. Con vặn kim cho đúng nhé.`;$('#ckH').classList.add('hide');draw();funSay=()=>sayV(`Cú Bông ${e[1]} lúc ${f(t[0],t[1])}.`,'Con bấm nút vặn kim giờ và kim phút cho đúng, rồi bấm Xong.');funSay()};
 $('#stage').querySelector('.ckB').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=b.dataset.c,v=+c.slice(1);
  if(c[0]==='h')h=(h+v+11)%12+1;else{m+=v;if(m>=60){m-=60;h=h%12+1}if(m<0){m+=60;h=(h+10)%12+1}}draw()};
 $('#ckSay').onclick=()=>funSay();
 $('#ckOk').onclick=()=>{const H=$('#ckH');H.className='hintbox';
  if(h===t[0]&&m===t[1]){n++;setProg(n,N);fbk(true);H.textContent='✅ Đúng rồi! Đồng hồ chỉ '+f(h,m)+'.';if(n>=N)return setTimeout(()=>funWin(['⏰','Con xem giờ giỏi quá!']),700);setTimeout(next,1400)}
  else{fbk(false,0);const hh=(m!==t[1]?(t[1]===0?'Giờ đúng thì kim phút chỉ số 12.':t[1]===30?'30 phút thì kim phút chỉ số 6.':'15 phút thì kim phút chỉ số 3.'):'Kim phút đúng rồi, con xem lại kim giờ nhé.');H.textContent=`Đồng hồ đang chỉ ${f(h,m)}. `+hh;sayV('Chưa đúng.',`Đồng hồ đang chỉ ${f(h,m)}.`,hh)}};
 next();
}
function river(){
 let n=0,q;$('#playTitle').textContent='🦉 Cú Bông qua suối';
 const valid=q=>q.opts&&!q.col&&q.opts.length>=2&&q.opts.every(o=>String(o).length<=9);
 const kOf=q=>[String(q.q||'').trim().toLocaleLowerCase('vi'),String(q.ans??''),String(q.pic||'')].join('|'),hk=q=>{let h=7;for(const c of kOf(q))h=(h*31+c.codePointAt(0))>>>0;return h.toString(36)},old=frOld('river'),fresh=q=>valid(q)&&!old.includes(hk(q));
 /* 2 câu dạng khác lấy từ bài Toán con đã học (không lấy bài nâng cao), còn lại theo bài đang chọn */
 const qs=[],seen=new Set(),put=q=>{const k=kOf(q);if(qs.length<5&&!seen.has(k)){qs.push(q);seen.add(k)}},gs=[...new Set((ALL.toan||[]).filter(u=>u.grp!=='mr'&&frStarted(u)).flatMap(u=>u.gen||[]))].filter(g=>!cur.gen.includes(g));
 for(const g of frPick('riverg',gs,gs.length,x=>x).sort((a,b)=>frOld('riverg').indexOf(a)-frOld('riverg').indexOf(b))){if(qs.length>=2)break;const q=genUniqueQs({gen:[g]},1,fresh)[0];if(q){put(q);frAdd('riverg',g)}}
 genUniqueQs(cur,5,fresh).forEach(put);if(qs.length<5)genUniqueQs(cur,5,valid).forEach(put);
 for(let i=0;qs.length<5&&i<30;i++){const a=21+i*3,b=3+i,ans=a+b,q={q:`${a} + ${b} = ?`,ans:String(ans),opts:opts(ans,[ans+10,ans-10,ans+1]),say:sayM(`${a} + ${b} = ?`)};put(q)}
 qs.push(...shuf(qs.splice(0)));const N=qs.length;setProg(0,N);
 $('#stage').innerHTML=`<div class="rv"><div class="rvq" id="rvq"></div><div class="rvn">🪺</div><div class="rvw"></div><div class="rvst" id="rvs"></div><div class="rvo" id="rvo">${OWL}</div></div><div class="rvh hide" id="rvh"></div>`;
 const owl=$('#rvo'),home=()=>{owl.style.left='4%';owl.style.bottom='40%'};
 const next=()=>{q=qs[n];frAdd('river',hk(q));
  if(TST)__cb.q={opts:q.opts.map(String),ans:String(q.ans)};
  $('#rvq').innerHTML=`<small>Câu ${n+1}/${N}</small>${examImageHtml(q)}${q.pic?'<div class="mpic">'+q.pic+'</div>':''}<div class="tq">${esc(q.q)}</div><button id="rvSay">🔊 Nghe đề</button>`;
  $('#rvh').classList.add('hide');
  $('#rvs').innerHTML=q.opts.map(o=>`<button data-v="${esc(String(o))}">${esc(String(o))}</button>`).join('');
  funSay=()=>speak(q.say||sayM(q.q),'vi');$('#rvSay').onclick=()=>funSay();funSay()};
 $('#rvs').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.v===String(q.ans)){$('#rvs').querySelectorAll('button').forEach(x=>x.disabled=true);
   const g=$('.rv').getBoundingClientRect(),r=b.getBoundingClientRect();owl.style.left=(r.left-g.left+r.width/2-35)+'px';owl.style.bottom=(g.bottom-r.top-8)+'px';
   owl.classList.remove('hop');void owl.offsetWidth;owl.classList.add('hop');fbk(true);n++;setProg(n,N);
   setTimeout(()=>{if(n>=N){owl.style.left='calc(97% - 70px)';owl.style.bottom='40%';setTimeout(()=>funWin(['🪺','Cú Bông về tổ rồi!']),600)}else{home();next()}},900)}
  else{b.disabled=true;b.classList.add('no');fbk(false,0);let h='';try{h=solve(q).hint}catch(x){}const H=$('#rvh');H.textContent='Đá chìm rồi! '+(h||'Con đọc lại đề và thử hòn đá khác nhé.');H.classList.remove('hide');sayV('Đá chìm rồi!',h||'Con đọc lại đề và thử hòn đá khác nhé.')}};
 next();
}
function scaleGame(){
 const N=4,IT=[['🍍','quả dứa'],['🍉','quả dưa hấu'],['🐱','chú mèo'],['🎒','cặp sách'],['🍚','bao gạo'],['🐶','chú cún']],W=[1,2,5],its=frPick('scalei',IT,N,x=>x[1]);let n=0,need,on=[],it;
 $('#playTitle').textContent='⚖️ Cân thăng bằng';setProg(0,N);
 $('#stage').innerHTML=`<div class="ask" id="scQ"></div><div class="row"><button class="ghost fsay" id="fSay">🔊 Nghe đề</button></div><div class="sc"><div class="scBeam" id="scB"><div class="scPan"><span id="scL"></span></div><div class="scPan" id="scR"></div></div><div class="scPost"></div></div><div class="row" id="scW">${W.map(w=>`<button class="tile kg" data-w="${w}">${w} kg</button>`).join('')}</div><div class="hintbox hide" id="scH"></div>`;
 const draw=()=>{const r=on.reduce((a,b)=>a+b,0),d=Math.max(-14,Math.min(14,(r-need)*2.5));$('#scB').style.transform=`rotate(${d}deg)`;
  $('#scR').innerHTML=on.map((w,k)=>`<button class="kgw" data-k="${k}" aria-label="Bỏ quả cân ${w} kg">${w}</button>`).join('');
  const H=$('#scH');H.className='hintbox';H.textContent=r===0?'Chạm quả cân để đặt lên đĩa bên phải. Chạm quả cân trên đĩa để lấy xuống.':r<need?`Bên phải mới có ${r} kg, nhẹ hơn. Thêm quả cân nữa.`:r>need?`Bên phải có ${r} kg, nặng quá rồi. Lấy bớt một quả cân.`:'';
  if(r===need){n++;setProg(n,N);fbk(true,0);H.textContent=`⚖️ Thăng bằng rồi! ${on.join(' + ')} = ${need} kg. ${it[1][0].toUpperCase()+it[1].slice(1)} nặng ${need} kg.`;sayV('Thăng bằng rồi!',`${it[1]} nặng ${need} ki lô gam.`);$('#scW').querySelectorAll('button').forEach(b=>b.disabled=true);
   if(n>=N)setTimeout(()=>funWin(['⚖️','Con cân giỏi quá!']),1500);else setTimeout(next,2200)}};
 const next=()=>{it=its[n];frAdd('scalei',it[1]);need=frNew('scale',()=>RN(3,15),String);on=[];if(TST)__cb.q={need};$('#scL').innerHTML=`${it[0]}<b>? kg</b>`;
  $('#scQ').textContent=`Lượt ${n+1}/${N}: ${it[1][0].toUpperCase()+it[1].slice(1)} nặng bao nhiêu ki-lô-gam? Con đặt quả cân cho cân thăng bằng nhé.`;$('#scW').querySelectorAll('button').forEach(b=>b.disabled=false);draw();funSay=()=>sayV(it[1],'Nặng bao nhiêu ki lô gam? Con chạm quả cân để đặt lên đĩa bên phải, đến khi cân thăng bằng thì đúng.');funSay()};
 $('#scW').onclick=e=>{const b=e.target.closest('[data-w]');if(!b||b.disabled)return;on.push(+b.dataset.w);draw();const r=on.reduce((a,c)=>a+c,0);if(r>need){fbk(false,0);sayV('Nặng quá rồi. Con chạm vào quả cân trên đĩa để lấy bớt nhé.')}};
 $('#scR').onclick=e=>{const b=e.target.closest('[data-k]');if(!b||on.reduce((a,c)=>a+c,0)===need)return;on.splice(+b.dataset.k,1);draw()};
 next();
}
function hunt(){
 const N=3,COL=['#ff7a9a','#ffc93c','#7cd67c','#7ab8ff','#c99bff','#ffa86b'],NM={tri:'hình tam giác',quad:'hình tứ giác',circ:'hình tròn'},Ts=frNew('hunt',()=>shuf(['tri','quad',pk(['tri','quad'])]),x=>x.join());let n=0,T,left;
 $('#playTitle').textContent='🔍 Săn hình';setProg(0,N);
 $('#stage').innerHTML=`<div class="ask" id="hnQ"></div><div class="row"><button class="ghost fsay" id="fSay">🔊 Nghe đề</button></div><div class="hn" id="hn"></div><div class="hintbox hide" id="hnH"></div>`;
 const pt=(cx,cy,a,r)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)].map(v=>v.toFixed(1)).join(',');
 const shape=(k,cx,cy,c)=>{const r=RN(24,32),o=Math.random()*6.28;
  if(k==='circ')return `<circle cx="${cx}" cy="${cy}" r="${r-2}" fill="${c}"/>`;
  const A=k==='tri'?[0,2.1+Math.random()*.4,4.2+Math.random()*.4]:pk([[0,1.57,3.14,4.71],[.6,2.54,3.74,5.68],[0,1.3,3.3,4.9]]);
  return `<polygon points="${A.map(a=>pt(cx,cy,a+o,r)).join(' ')}" fill="${c}"/>`};
 const next=()=>{T=Ts[n];const K=[];const cnt=RN(2,4);for(let i=0;i<9;i++)K.push(i<cnt?T:pk(Object.keys(NM).filter(x=>x!==T)));const S=shuf(K);left=cnt;
  if(TST)__cb.q={T,ks:S};
  $('#hnQ').textContent=`Lượt ${n+1}/${N}: Con tìm và chạm vào tất cả ${NM[T]} nhé (có ${cnt} hình).`;
  $('#hn').innerHTML=`<svg viewBox="0 0 300 300">${S.map((k,i)=>{const cx=50+(i%3)*100+RN(-10,10),cy=50+Math.floor(i/3)*100+RN(-10,10);return `<g class="hs" data-i="${i}" data-k="${k}" tabindex="0" role="button" aria-label="hình ${i+1}"><rect x="${cx-46}" y="${cy-46}" width="92" height="92" fill="transparent"/>${shape(k,cx,cy,COL[i%6])}</g>`}).join('')}</svg>`;
  $('#hnH').classList.add('hide');funSay=()=>sayV(`Con tìm và chạm vào tất cả ${NM[T]}.`,`Có ${cnt} hình.`);funSay()};
 $('#hn').onclick=e=>{const g=e.target.closest('.hs');if(!g||g.classList.contains('got'))return;const H=$('#hnH');H.className='hintbox';
  if(g.dataset.k===T){g.classList.add('got');left--;fbk(true,!left);H.textContent=left?`Đúng rồi! Còn ${left} ${NM[T]} nữa.`:'Con tìm đủ rồi!';
   if(!left){n++;setProg(n,N);if(n>=N)return setTimeout(()=>funWin(['🔍','Con là thám tử săn hình!']),700);setTimeout(next,1300)}}
  else{fbk(false,0);g.classList.remove('no');void g.getBBox();g.classList.add('no');const h2=T==='quad'?'Hình tứ giác có 4 cạnh, 4 góc.':'Hình tam giác có 3 cạnh, 3 góc.';H.textContent=`Đây là ${NM[g.dataset.k]}. `+h2;sayV('Chưa đúng.',`Đây là ${NM[g.dataset.k]}.`,h2)}};
 next();
}
function fish(){
 const own=cur.letters||[],L=own.concat((ALL.en||[]).filter(u=>u.id!==cur.id&&u.kind==='abc'&&frStarted(u)).flatMap(u=>u.letters||[])),N=Math.min(6,L.length),ord=frPick('fish',L,N,x=>x.l,x=>own.includes(x)),AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');let n=0,t;
 $('#playTitle').textContent='🎣 Câu cá chữ cái';setProg(0,N);
 $('#stage').innerHTML=`<div class="ask" id="fsQ"></div><div class="row"><span class="fsPic" id="fsP"></span><button class="ghost" id="fsSay">🔊 Nghe lại</button></div><div class="fs" id="fs"></div>`;
 const next=()=>{t=ord[n];frAdd('fish',t.l);const o=shuf([t.l].concat(shuf(AZ.filter(c=>c!==t.l)).slice(0,2)));if(TST)__cb.q={opts:o,ans:t.l};
  $('#fsQ').textContent=`Con nghe từ này. Từ bắt đầu bằng chữ cái nào? Câu con cá đó nhé.`;$('#fsP').textContent=t.pic;
  funSay=async()=>{if(!n)await speak('Con nghe từ tiếng Anh này, rồi câu con cá có chữ cái đầu của từ đó.','vi');speak(t.w)};
  $('#fs').innerHTML=o.map((c,k)=>`<button data-c="${c}" style="top:${18+k*27}%;animation-delay:-${k*1.7+n}s" aria-label="Cá chữ ${c}"><span>🐟</span><b>${c}${c.toLowerCase()}</b></button>`).join('');funSay()};
 $('#fsSay').onclick=()=>speak(t.w);
 $('#fs').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.c===t.l){$('#fs').querySelectorAll('button').forEach(x=>x.disabled=true);b.classList.add('caught');fbk(true);speak(t.l+'. '+t.w);n++;setProg(n,N);setTimeout(()=>n>=N?funWin(['🎣','Con câu được cả rổ cá!']):next(),1500)}
  else{fbk(false);b.classList.remove('no');void b.offsetWidth;b.classList.add('no')}};
 next();
}
function door(){
 const N=5,mine=frWords('door',N),all=(ALL.en||[]).flatMap(u=>(u.words||[]).concat(u.extra||[])).filter(w=>w.pic);let n=0,t,op,tm;
 $('#playTitle').textContent='🚪 Ô cửa bí mật';setProg(0,N);
 $('#stage').innerHTML=`<div class="ask">Ô cửa mở dần. Con đoán xem đằng sau là gì? Chạm 🔊 để nghe từ.</div><div class="row"><button class="ghost fsay" id="fSay">🔊 Nghe đề</button></div><div class="dr" id="dr"><span id="drP"></span><div class="drG" id="drG"></div></div><div class="row"><button class="ghost" id="drMore">🚪 Mở thêm 1 ô</button></div><div class="topts" id="drO"></div>`;
 const open1=()=>{const c=[...$('#drG').children].filter(x=>!x.classList.contains('op'));if(c.length)pk(c).classList.add('op');op++};
 const next=()=>{t=mine[n%mine.length];frAdd('door',t.en);const o=shuf([t].concat(shuf(all.filter(x=>x.pic!==t.pic&&x.en!==t.en)).filter((x,k,A)=>A.findIndex(y=>y.en===x.en)===k).slice(0,2)));op=0;
  if(TST)__cb.q={opts:o.map(x=>x.en),ans:t.en};
  $('#drP').textContent=t.pic;$('#drG').innerHTML=Array.from({length:9},(_,k)=>`<i>${k+1}</i>`).join('');open1();
  $('#drO').innerHTML=o.map((x,k)=>`<div class="drOp"><button class="opt" data-k="${k}">${esc(x.en)}</button><button class="drS" data-s="${k}" aria-label="Nghe từ ${esc(x.en)}">🔊</button></div>`).join('');
  funSay=async()=>{if(!n)await speak('Ô cửa đang mở dần. Con đoán xem phía sau là gì, rồi chạm vào từ đúng. Ba từ là:','vi');for(const x of o){if(!$('#drO'))break;await speak(x.en)}};funSay();
  clearInterval(tm);tm=setInterval(()=>{if(!$('#drG'))return clearInterval(tm);if(op<6)open1()},2500)};
 $('#drMore').onclick=open1;
 $('#drO').onclick=e=>{const sp=e.target.closest('[data-s]');if(sp){const x=$('#drO').querySelectorAll('[data-k]')[+sp.dataset.s];if(x)speak(x.textContent);return}const b=e.target.closest('[data-k]');if(!b||b.disabled)return;const w=b.textContent;
  if(w===t.en){clearInterval(tm);$('#drG').querySelectorAll('i').forEach(i=>i.classList.add('op'));$('#drO').querySelectorAll('[data-k]').forEach(y=>y.disabled=true);b.classList.add('ok');fbk(true);speak(t.en);n++;setProg(n,N);
   setTimeout(()=>{if(n>=N){clearInterval(tm);funWin(['🚪','Con đoán giỏi quá!'])}else next()},1600)}
  else{b.classList.add('no');b.disabled=true;fbk(false);speak(w);open1()}};
 next();
}
function balloons(){
 const N=5,COL=['#ff7a9a','#ffc93c','#7cd67c','#7ab8ff','#c99bff'];let n=0,t;
 const order=frWords('bb',N),all=(ALL.en||[]).flatMap(u=>(u.words||[]).concat(u.extra||[])).filter(w=>w.pic);
 $('#playTitle').textContent='🎈 Bắt bong bóng';setProg(0,N);
 $('#stage').innerHTML=`<div class="ask">Nghe và chạm bóng có hình đúng</div><div class="row"><button class="ghost" id="bbSay">🔊 Nghe lại</button></div><div class="bb" id="bb"></div>`;
 const next=()=>{t=order[n%order.length];frAdd('bb',t.en);
  const o=shuf([t].concat(shuf(all.filter(x=>x.pic!==t.pic&&x.en!==t.en)).filter((x,k,A)=>A.findIndex(y=>y.pic===x.pic)===k).slice(0,2)));
  if(TST)__cb.q={opts:o.map(x=>x.en),ans:t.en};
  $('#bb').innerHTML=o.map((x,k)=>`<button data-k="${k}" aria-label="${esc(x.en)}" style="left:${5+k*32}%;top:${[8,30,16,38,4][(k*2+n)%5]}%;animation-delay:${k*.15}s,${.9+k*.4}s"><span class="ball" style="background:${COL[(k+n)%5]}">${x.pic}</span></button>`).join('');
  $('#bb').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const x=o[+b.dataset.k];
   if(x===t){$('#bb').querySelectorAll('button').forEach(y=>y.disabled=true);b.classList.add('pop');fbk(true);speak(t.en);n++;setProg(n,N);setTimeout(()=>n>=N?funWin(['🎈','Giỏi quá! Con bắt hết bóng rồi!']):next(),900)}
   else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');fbk(false);setTimeout(()=>speak(x.en),250)}};
  funSay=async()=>{if(!n)await speak('Con nghe từ tiếng Anh, rồi chạm vào quả bóng có hình đúng.','vi');speak(t.en)};funSay()};
 $('#bbSay').onclick=()=>speak(t.en);next();
}
document.addEventListener('click',e=>{const f=e.target.closest('[data-fun]');if(f)playFun(f.dataset.fun)});

