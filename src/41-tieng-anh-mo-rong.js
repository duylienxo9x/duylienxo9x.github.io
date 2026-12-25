/* ---------- Tiếng Anh mở rộng ---------- */
const abcSay=x=>x.w[0].toUpperCase()===x.l?`${x.l} is for ${x.w}`:`${x.l}, as in ${x.w}`;
function abcLearn(i){const Ls=cur.letters;let n=0;
 const draw=()=>{const x=Ls[n];setProg(n,Ls.length);$('#stage').innerHTML=`<div class="ask">Chữ ${n+1}/${Ls.length}</div><div class="letter">${x.l} ${x.l.toLowerCase()}</div><div style="font-size:90px;line-height:1.1">${x.pic}</div><div class="word" style="font-size:34px">${esc(abcSay(x))}</div><div class="vi">${esc(x.vi||'')}</div><div class="row"><button class="big" id="hear">🔊 Nghe</button><button class="ghost" id="slow">🐢 Nghe chậm</button></div><div class="row"><button class="ghost" id="prev" ${n?'':'disabled'}>← Trước</button><button class="big" id="next">${n<Ls.length-1?'Chữ tiếp →':'Xong ✓'}</button></div>`;
  const say=()=>speak(`${x.l}. ${abcSay(x)}.`);$('#hear').onclick=say;$('#slow').onclick=()=>speak(`${x.l}... ${x.l}... ${x.w}`);
  $('#prev').onclick=()=>{n--;draw()};$('#next').onclick=()=>{if(n<Ls.length-1){n++;draw()}else stepDone(i)};say()};
 draw()}
function abcPick(i){const AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),f=c=>c+' '+c.toLowerCase();
 tquiz(i,shuf(cur.letters).map(x=>({q:mute('en')?'Chọn chữ cái '+x.l:'Nghe và chọn đúng chữ cái',say:x.l,lang:'en',show:1,ans:f(x.l),after:x.l,opts:opts(f(x.l),shuf(AZ.filter(c=>c!==x.l)).slice(0,3).map(f))})),null,need23(cur.letters.length))}
function abcWord(i){const Ls=cur.letters.filter(x=>x.w[0].toUpperCase()===x.l),all=DATA.filter(u=>u.kind==='abc').flatMap(u=>u.letters);
 tquiz(i,shuf(Ls).map(x=>{const a=x.pic+' '+x.w;return{q:`Từ nào bắt đầu bằng chữ ${x.l}?`,say:`Which word starts with ${x.l}?`,lang:'en',show:1,pic:`<div class="letter">${x.l} ${x.l.toLowerCase()}</div>`,ans:a,after:x.w,opts:opts(a,shuf(all.filter(y=>y.w[0].toUpperCase()!==x.l)).slice(0,2).map(y=>y.pic+' '+y.w))}}),null,need23(Ls.length))}
function abcOrder(i){const L=cur.letters.map(x=>x.l),S=[];for(let k=0;k+4<=L.length;k+=3)S.push(L.slice(k,k+4).join(' '));const last=L.slice(-4).join(' ');if(!S.includes(last))S.push(last);
 orderGame(i,S.map(s=>({s,pic:'🔤'})),'en','Xếp các chữ cái theo đúng thứ tự')}
function miss(i){const AZ='abcdefghijklmnopqrstuvwxyz'.split(''),W=shuf(cur.words.filter(w=>/^[a-z]+$/i.test(w.en))).slice(0,6);
 tquiz(i,W.map(w=>{const k=RN(0,w.en.length-1),c=w.en[k].toLowerCase(),m=w.en.slice(0,k)+'_'+w.en.slice(k+1);return{q:m,say:w.en,lang:'en',show:1,ans:c,after:w.en,opts:opts(c,shuf(AZ.filter(x=>x!==c)).slice(0,2)),pic:`<div style="font-size:90px">${w.pic}</div>`}}),null,need23(W.length))}

