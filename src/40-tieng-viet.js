/* ---------- Tiếng Việt: nghe, điền vần, ghép câu, đọc hiểu ---------- */
const viSay=t=>!mute('vi')||!!(VIA&&VIA[akey(t)]&&LS('shushi_rec',1)!==0);/* đọc được từ này: có giọng máy hoặc có ghi âm sẵn */
const vWordQ=(w,o)=>({q:viSay(w.w)?'Nghe và chọn đúng từ':'Nhìn hình và chọn đúng từ',say:w.w,lang:'vi',show:1,ans:w.w,after:w.w,opts:o,pic:!viSay(w.w)&&w.pic?'<div style="font-size:90px">'+w.pic+'</div>':''});
/* che chữ đứng đầu tiếng sau cùng (con __ua), không che nhầm chữ ở cuối tiếng trước */
const gapQ=(w,g)=>{let k=w.indexOf(g);if(!/^[aăâeêioôơuưy]/i.test(g.normalize('NFD')))for(let j=0;j<w.length;j++)if((!j||w[j-1]===' ')&&w.startsWith(g,j))k=j;return w.slice(0,k)+'__'+w.slice(k+g.length)};
function vlisten(i){const W=cur.words,others=DATA.filter(u=>u.id!==cur.id).flatMap(u=>u.words||[]);
 const Q=shuf(W.concat(W)).slice(0,6).map(w=>vWordQ(w,opts(w.w,shuf(W.filter(x=>x.w!==w.w).concat(shuf(others).slice(0,2))).map(x=>x.w))));tquiz(i,Q,null,need23(Q.length))}
function vgap(i){tquiz(i,cur.gaps.map(g=>({q:gapQ(g.w,g.gap),say:g.w,lang:'vi',ans:g.gap,after:g.w,opts:shuf(g.opts.slice()),pic:g.pic?'<div style="font-size:90px">'+g.pic+'</div>':''})),null,need23(cur.gaps.length))}
/* Từ và câu: 3 câu nhận biết loại từ (đổi từ mỗi lần) + các câu của tuần */
const TVC_N={sv:'sự vật',hd:'hoạt động',dd:'đặc điểm'},TVC_W={sv:'cái bàn,quyển sách,con mèo,bông hoa,cô giáo,ngôi nhà,cây bút,bác sĩ,con thuyền,mặt trời,cái trống,học sinh,dòng sông,chiếc ô,quả cam,xe đạp'.split(','),hd:'chạy,nhảy,đọc,viết,hát,múa,vẽ,nấu cơm,quét nhà,tưới cây,bơi,ngủ,gấp áo,đá bóng,trò chuyện,lắng nghe'.split(','),dd:'cao,thấp,xanh,đỏ,tròn,dài,ngắn,ngoan,chăm chỉ,hiền lành,nhanh nhẹn,xinh xắn,ngọt,sạch sẽ,to,nhỏ'.split(',')};
const TVC_Y={sv:'Từ chỉ sự vật gọi tên người, đồ vật, con vật, cây cối.',hd:'Từ chỉ hoạt động cho biết việc làm.',dd:'Từ chỉ đặc điểm cho biết trông như thế nào, tính nết ra sao.'};
function vtc(i){const T=cur.tvc,K=Object.keys(TVC_N),P={};K.forEach(k=>P[k]=shuf(TVC_W[k].slice()));
 const mk=(j)=>{const k=T.g[j%T.g.length];if(j===1){const w=P[k].pop();return{q:'Từ “'+w+'” là từ chỉ gì?',a:TVC_N[k],o:K.map(x=>TVC_N[x]),why:TVC_Y[k]}}return{q:'Từ nào chỉ '+TVC_N[k]+'?',a:P[k].pop(),o:null,k,why:TVC_Y[k]}};
 const G3=[0,1,2].map(mk);G3.forEach(q=>{if(!q.o)q.o=[q.a].concat(K.filter(x=>x!==q.k).map(x=>P[x].pop()))});
 tquiz(i,G3.concat(shuf(T.qs.slice())).map(q=>({q:q.q,say:q.q.replace(/_+/g,' chỗ trống '),lang:'vi',ans:q.a,opts:shuf(q.o.slice()),why:q.why,h1:q.why})),null,need23(3+T.qs.length))}
/* Ôn tập Tiếng Anh sau mỗi 4 Unit */
function rpick(i){const w=DATA.filter(u=>cur.from.includes(u.id)).flatMap(u=>u.words||[]);quiz(i,shuf(w.slice()).slice(0,8).map(a=>({ask:'Nghe và chọn đúng hình',say:a.en,ans:a,opts:shuf([a].concat(shuf(w.filter(x=>x!==a&&x.pic!==a.pic)).slice(0,3)))})))}
function rspell(i){const AZ='abcdefghijklmnopqrstuvwxyz'.split(''),W=shuf(DATA.filter(u=>cur.from.includes(u.id)).flatMap(u=>u.words||[]).filter(w=>/^[a-z]+$/.test(w.en))).slice(0,8);
 tquiz(i,W.map(w=>{const k=RN(0,Math.min(w.en.length,4)-1),c=w.en[k];return{q:w.en.slice(0,k)+'_'+w.en.slice(k+1),say:w.en,lang:'en',show:1,ans:c,after:w.en,opts:opts(c,shuf(AZ.filter(x=>x!==c)).slice(0,2)),why:'Từ đúng là '+w.en+', nghĩa là '+w.vi+'.',pic:'<div style="font-size:90px">'+w.pic+'</div>'}}),null,need23(W.length))}
function rans(i){tquiz(i,shuf(cur.qa.slice()).map(q=>({q:q.q,say:q.q,lang:'en',show:1,ans:q.a,after:q.a,opts:shuf(q.o.slice()),h1:q.h1,pic:'<div style="font-size:90px">'+q.pic+'</div>'})),null,need23(cur.qa.length))}
function rsto(i){tquiz(i,cur.stories.flatMap(t=>t.qs.map(q=>({section:'🎧 '+t.t,q:q.q,say:t.x,lang:'en',show:1,ans:q.a,opts:shuf(q.o.slice()),why:q.why,pic:mute('en')&&!audParts(t.x)?'<div class="psg">'+esc(t.x)+'</div>':''}))),null,need23(cur.stories.reduce((a,t)=>a+t.qs.length,0)))}
function vorder(i){orderGame(i,cur.sentences,'vi')}
function orderGame(i,S,lang,title){let n=0;
 const draw=()=>{setProg(n,S.length);const s=S[n],words=s.s.split(' ');let built=[];const pool=shuf(words.map((w,k)=>({w,k})));
  const d=()=>{if(TST)__cb.q={order:s.s};$('#stage').innerHTML=`<div class="ask">${title||'Nghe rồi xếp các thẻ thành câu đúng'} (${n+1}/${S.length})</div><div style="font-size:80px">${s.pic||'📖'}</div><div class="tiles slot" id="slot">${built.map(b=>`<button class="tile" data-b="${b.k}">${esc(b.w)}</button>`).join('')}</div><div class="tiles" id="pool">${pool.filter(p=>!built.includes(p)).map(p=>`<button class="tile" data-p="${p.k}">${esc(p.w)}</button>`).join('')}</div><div class="row"><button class="ghost" id="hear">🔊 Nghe câu</button></div><div class="heard" id="fb" role="status"></div>`;
   $('#hear').onclick=()=>speak(s.s,lang);
   $('#pool').querySelectorAll('.tile').forEach(t=>t.onclick=()=>{built.push(pool.find(p=>p.k==t.dataset.p));d();if(built.length===words.length){if(built.map(b=>b.w).join(' ')===s.s){yes();$('#fb').textContent='Đúng rồi! 🎉';$('#slot').querySelectorAll('.tile').forEach(t=>t.onclick=null);speak(s.s,lang);doiDoc(1800,()=>{n++;n<S.length?draw():stepDone(i)})}else{beep(false);$('#fb').textContent='Chưa đúng thứ tự, bấm thẻ ở trên để gỡ ra nhé.'}}});
   $('#slot').querySelectorAll('.tile').forEach(t=>t.onclick=()=>{built=built.filter(b=>b.k!=t.dataset.b);d()})};
  d();speak(s.s,lang)};
 draw();
}
function vreview(){const d=DATA.filter(u=>unitStars(u)>0),W=(d.some(u=>(u.words||[]).length)?d:DATA.slice(0,1)).flatMap(u=>u.words||[]);cur=null;$('#playTitle').textContent='🔁 Ôn tập Tiếng Việt';show('playView');QZ=0;$('#btnBack').onclick=()=>askLeave(()=>show('home'));
 const byW={};DATA.flatMap(u=>u.words||[]).forEach(w=>{if(mWeak('v',x=>x===w.w).length)W.push(w)});W.forEach(w=>byW['v:'+w.w]=w);tquiz(-1,mSet(Object.keys(byW),8).map(k=>byW[k]).map(w=>vWordQ(w,opts(w.w,shuf(W.filter(x=>x.w!==w.w)).map(x=>x.w)))))}

/* ---------- Tiếng Việt: xếp tranh kể chuyện, sổ tay từ mới ---------- */
function vstory(i){const S=cur.story,F=S.f,N=F.length,deck=shuf(F.map((f,k)=>k));let got=[];setProg(0,N);
 const draw=msg=>{if(TST)__cb.q={story:F.map((f,k)=>k)};
  $('#stage').innerHTML=`<div class="ask">Xếp tranh theo thứ tự để kể chuyện “${esc(S.t)}”</div>
  <div class="sslots">${F.map((f,k)=>`<div class="sslot${got[k]!=null?' on':''}"><b>${k+1}</b>${got[k]!=null?`<span class="e">${F[got[k]].pic}</span><small>${esc(F[got[k]].s)}</small>`:''}</div>`).join('')}</div>
  <div class="heard" id="fb" role="status">${msg||(got.length?'':'Tranh nào kể chuyện xảy ra đầu tiên? Bấm vào tranh để nghe rồi chọn.')}</div>
  <div class="spool">${deck.filter(k=>!got.includes(k)).map(k=>`<button class="scard" data-k="${k}"><span class="e">${F[k].pic}</span><small>${esc(F[k].s)}</small></button>`).join('')}</div>`;
  $('#stage').querySelectorAll('.scard').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;
   if(k===got.length){got.push(k);yes();setProg(got.length,N);speak(F[k].s,'vi');if(got.length<N)return draw('Đúng rồi! Tiếp theo là tranh nào?');return fin()}
   beep(false);b.classList.add('shake');speak(F[k].s,'vi');$('#fb').textContent=`Chưa đúng. Tranh số ${got.length+1} kể chuyện gì xảy ra ${got.length?'tiếp theo':'đầu tiên'}?`;setTimeout(()=>b.classList.remove('shake'),500)})};
 const fin=()=>{if(TST)__cb.q={};$('#stage').innerHTML=`<div class="ask">🎉 Con xếp đúng rồi! Giờ con kể lại chuyện “${esc(S.t)}” nhé.</div>
  <ol class="sfull">${F.map(f=>`<li><span class="e">${f.pic}</span> ${esc(f.s)}</li>`).join('')}</ol>
  <p class="note">Nhìn tranh, con tự kể bằng lời của mình cho bố mẹ nghe.</p>
  <div class="row"><button class="ghost" id="hearAll">🔊 Nghe cả chuyện</button><button class="big" id="next">Xong ▶</button></div>`;
  $('#hearAll').onclick=()=>speak(F.map(f=>f.s).join(' '),'vi');$('#next').onclick=()=>stepDone(i);speak(F.map(f=>f.s).join(' '),'vi')};
 draw();speak('Xếp tranh theo thứ tự để kể chuyện '+S.t,'vi')}
function notebook(){const U=(ALL.tv||[]),L=U.filter(u=>(prog[u.id]||[]).some(Boolean)),seen={},n=U.reduce((t,u)=>t+(u.words||[]).length,0);let c=0;
 cur=null;$('#playTitle').textContent='📒 Sổ tay từ mới';show('playView');$('#btnBack').onclick=()=>show('home');setProg(1,1);
 const rows=L.map(u=>{const W=(u.words||[]).filter(w=>!seen[w.w]&&(seen[w.w]=1));c+=W.length;return W.length?`<h3 class="nbh">${esc((u.lb?u.lb+' '+u.no+' · ':'')+u.title.split(' · ')[0])}</h3><div class="nbg">${W.map(w=>`<button class="nb" data-w="${esc(w.w)}" data-x="${esc(w.ex||'')}"><span class="e">${w.pic||'📖'}</span><span><b>${esc(w.w)}</b>${w.ex?`<small>${esc(w.ex)}</small>`:''}</span></button>`).join('')}</div>`:''}).reverse().join('');
 $('#stage').innerHTML=`<div class="ask">${c?`Con đã có ${c} từ trong sổ tay. Bấm vào từ để nghe.`:'Sổ tay đang trống. Con học một bài Tiếng Việt để có từ mới nhé!'}</div>${rows}<p class="note">Học thêm bài để mở thêm từ (cả sổ có khoảng ${n} từ).</p>`;
 $('#stage').querySelectorAll('.nb').forEach(b=>b.onclick=()=>speak(b.dataset.w+'. '+b.dataset.x,'vi'))}
