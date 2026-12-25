/* ---------- kiểm tra đầu vào: mỗi bài 2 câu; đúng cả 2 là con đã biết, bài đó được đánh dấu xong để không phải học lại ---------- */
function placeQ(u,j){if(sub==='toan'){const gs=shuf(u.gen.slice());for(let t=0;t<12;t++){const g=gs[(j+t)%gs.length],q=G[g]();if(q.col||!q.opts)continue;q.g=g;q.say=q.say||sayM(q.q);return {u,q,txt:q.q,opts:q.opts,ans:q.ans}}return null}
 const W=u.words,a=W[(j*3+RN(0,2))%W.length],o=shuf([a].concat(shuf(W.filter(x=>x.en!==a.en&&x.pic!==a.pic)).slice(0,2)));return {u,q:{q:'Nghe và chọn đúng hình: '+a.en,ans:a.en},say:a.en,opts:o.map(x=>x.en),pics:o.map(x=>x.pic),ans:a.en}}
function placement(s){sub=s;DATA=ALL[s];cur=null;PLAN=null;
 const U=s==='toan'?DATA.filter(u=>!u.test&&u.gen&&u.gen.length):DATA.filter(u=>(u.grp||'lop')==='lop'&&(u.words||[]).length>=3),Q=[];U.forEach(u=>[0,1].forEach(j=>{const x=placeQ(u,j);if(x)Q.push(x)}));
 let k=0,bad=0,stop=false;const R={};
 $('#playTitle').textContent='🧭 Kiểm tra đầu vào';show('playView');$('#btnBack').onclick=()=>{modal('<div class="confetti">🤔</div><h3>Dừng kiểm tra đầu vào?</h3><p>Các bài con đã làm đúng vẫn được ghi lại.</p><div class="row"><button class="big" id="mOk">Làm tiếp</button><button class="ghost" id="mStop">Dừng</button></div>');$('#mOk').onclick=closeModal;$('#mStop').onclick=()=>{closeModal();stop=true;done()}};
 const next=()=>{if(stop)return;if(k>=Q.length)return done();setProg(k,Q.length);const x=Q[k];if(TST)__cb.q={opts:x.opts,ans:x.ans};
  $('#stage').innerHTML=`<div class="ask">Câu ${k+1} · ${esc(x.u.title)}</div>${x.pics?(mute('en')?'<div class="word">'+esc(x.say)+'</div>':''):(x.q.pic?'<div class="mpic">'+x.q.pic+'</div>':'')+'<div class="tq">'+esc(x.txt)+'</div>'}<div class="row"><button class="ghost" id="again">🔊 ${x.pics?'Nghe lại':'Đọc đề'}</button></div><div class="${x.pics?'opts':'topts'}">${x.opts.map((o,j)=>`<button class="opt" data-k="${j}">${x.pics?'<span class="e">'+x.pics[j]+'</span>':esc(o)}</button>`).join('')}</div><div class="heard" id="fb" role="status">Con làm thử nhé, sai cũng không sao!</div>`;
  const say=()=>x.pics?speak(x.say):speak(x.q.say,'vi');$('#again').onclick=say;setTimeout(say,250);
  $('#stage').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(b.disabled)return;$('#stage').querySelectorAll('.opt').forEach(z=>z.disabled=true);b.classList.add('sel');const o=x.opts[+b.dataset.k],ok=o===x.ans;
   logAns(x.q,o,ok,0);const id=x.u.id;R[id]=(R[id]||0)+(ok?1:0);k++;
   if(!Q[k]||Q[k].u!==x.u){if(R[id]>=2)bad=0;else if(++bad>=2)stop=true}
   $('#fb').textContent='Cú Bông ghi lại rồi!';setTimeout(()=>stop?done():next(),500)})};
 const done=()=>{const tested=U.filter(u=>u.id in R),known=tested.filter(u=>R[u.id]>=2),need=tested.filter(u=>R[u.id]<2),rest=U.filter(u=>!(u.id in R));
  known.forEach(u=>{prog[u.id]=prog[u.id]||[];for(let j=0;j<nSteps(u);j++)prog[u.id][j]=true});save();
  const PL=LS('shushi_place',{});PL[s]={t:Date.now(),known:known.map(u=>u.id),need:need.map(u=>u.id)};LW('shushi_place',PL);LW('shushi_plan',null);setProg(1,1);
  const li=a=>a.map(u=>'<li>'+esc(u.title)+'</li>').join('');
  $('#stage').innerHTML=`<div style="font-size:70px">🧭</div><div class="tq">Cú Bông biết con giỏi phần nào rồi!</div>
  ${known.length?`<div class="pcard"><h4>✅ Con đã biết (${known.length} bài, được tính là đã học xong)</h4><ul style="margin:0;padding-left:20px">${li(known)}</ul></div>`:''}
  ${need.length?`<div class="pcard"><h4>📘 Con sẽ học (${need.length} bài)</h4><ul style="margin:0;padding-left:20px">${li(need)}</ul></div>`:''}
  ${rest.length?`<p class="note">Còn ${rest.length} bài sau chưa kiểm tra, con học dần theo thứ tự nhé.</p>`:''}<div class="row"><button class="big" id="plOk">Về trang chủ</button></div>`;
  speak(known.length?'Giỏi lắm! Con đã biết '+known.length+' bài rồi.':'Cú Bông biết rồi. Mình cùng học từ đầu nhé!','vi');$('#plOk').onclick=()=>{show('home');renderMap()}};
 next()}
function placeIntro(s){closeModal();modal(`<div class="confetti">🧭</div><h3>${esc(kid?kid+' ơi!':'Con ơi!')}</h3><p style="font-size:20px">Con làm thử vài câu ${SUBJ[s].name} để Cú Bông biết con đã giỏi phần nào nhé. Bài nào con biết rồi thì không phải học lại.</p><div class="row"><button class="big" id="plGo">▶ Bắt đầu</button><button class="ghost" id="plX">Để sau</button></div>`);
 $('#plGo').onclick=()=>{closeModal();placement(s)};$('#plX').onclick=closeModal;speak('Con làm thử vài câu để Cú Bông biết con đã giỏi phần nào nhé.','vi')}
function logAgain(q,got,ok){if(role()==='parent')return;const s=String(q.q||'').slice(0,70),P=scrPack(q);let key='';
 ['shushi_log','shushi_alog'].forEach(k=>{const A=LS(k,[]),e=A[A.length-1];if(e&&e.q===s&&e.a2==null){e.a2=String(got==null?'':got).slice(0,16);e.ok2=ok?1:0;if(P&&P.c)e.c=P.c;key=e.t+e.u;LW(k,A)}});
 if(key&&P&&P.d)saveDraw(key,P.d)}
