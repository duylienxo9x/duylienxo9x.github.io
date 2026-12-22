/* ---------- Toán HK2 tự gõ (22/12/2026). Câu nhiều ô: q.sl = mảng chữ cố định hoặc ô trống {a:đáp án, o:1 nếu là ô dấu}; q.ans là cả phép tính "5 × 3 = 15" (≤ 16 ký tự vì nhật ký cắt 16).
   Nguồn: SGK Toán 2 KNTT tập 2 Bài 37 tr.6 (tổng ↔ phép nhân, tính theo mẫu), Bài 41 tr.16 (từ phép nhân viết phép chia), Bài 50 tr.49 và Bài 53 tr.59–60 (xếp thứ tự); bài toán lời văn dùng lại đề của các dạng loi-van đã có ---------- */
const SLQ=(q,sl,unit,h,s)=>Object.assign(TYQ(q,sl.map(x=>x.a||x).join(' '),unit,h,s),{sl});
const slPT=(a,o,b,r,free)=>[{a:String(a)},free?{a:o,o:1}:o,{a:String(b)},'=',{a:String(r)}];
/* đổi câu lời văn (gõ mỗi đáp số) thành câu con tự viết cả phép tính, tự chọn dấu; ok(a,dấu,b) để lọc số */
const VPT=(g,ok)=>{let q,m,t=0;do{q=G[g]();m=q.sol0.join(' ').match(/(\d+) ([+\-×:]) (\d+) = (\d+)/)}while(ok&&!ok(+m[1],m[2],+m[3])&&++t<400);
 const u=(q.sol0[q.sol0.length-1].match(/Đáp số: \d+ (.+)$/)||[])[1]||'';delete q.opts;SLQ(q,slPT(m[1],m[2],m[3],m[4],1),u,q.hint0,q.sol0);if(m[2]==='+')q.alt=[`${m[3]} + ${m[1]} = ${m[4]}`];q.q+=' Con viết phép tính.';if(q.say)q.say+='. Con viết phép tính';return q};
G['loi-van-nhan2']=()=>VPT('loi-van-nhan',a=>a===2);G['loi-van-nhan5']=()=>VPT('loi-van-nhan',a=>a===5);
G['loi-van-chia2']=()=>VPT('loi-van-chia',(a,o,b)=>b===2);G['loi-van-chia5']=()=>VPT('loi-van-chia',(a,o,b)=>b===5);
G['loi-van-cong3v']=()=>VPT('loi-van-cong3');G['loi-van-tru3v']=()=>VPT('loi-van-tru3');
G['loi-van-cong3k']=()=>VPT('loi-van-cong3',(a,o,b)=>nC(a,b)===0);G['loi-van-tru3k']=()=>VPT('loi-van-tru3',(a,o,b)=>nM(a,b)===0);
G['bang-nhan-5-go']=TG('bang-nhan-5');G['thua-so-tich-go']=TG('thua-so-tich');G['thanh-phan-chia-go']=TG('thanh-phan-chia');G['bang-chia-2-go']=TG('bang-chia-2');G['bang-chia-5-go']=TG('bang-chia-5');
G['nhan-y-nghia-go']=()=>{const a=RN(2,5),k=RN(2,5),[it,e,ct]=pk(OBJ),p=a*k,t=RN(0,2),T=Array(k).fill(a).join(' + ');
 if(t===0)return SLQ({q:`Có ${k} ${ct}, mỗi ${ct} có ${a} ${it}. Con viết phép nhân để tính tất cả số ${it}.`,pic:grpPic(a,k,e),nocol:true},slPT(a,'×',k,p),it,`Số ${it} trong mỗi ${ct} viết trước, số ${ct} viết sau.`,[`Mỗi ${ct} có ${a} ${it} → ${a} được lấy ${k} lần`,`${T} = ${p}`,`Ta viết ${a} × ${k} = ${p}`]);
 if(t===1)return SLQ({q:`Viết tổng ${T} thành phép nhân rồi tính kết quả.`,nocol:true},slPT(a,'×',k,p),'','Số hạng giống nhau viết trước, số lần lấy viết sau.',[`Số ${a} được lấy ${k} lần`,`${T} = ${p}`,`Ta viết ${a} × ${k} = ${p}`]);
 return TYQ({q:`${a} × ${k} = ${T} = ⬜`,say:`${a} nhân ${k} bằng ${T.replace(/\+/g,'cộng')}. Kết quả bằng mấy`,nocol:true},p,'','Cộng lần lượt các số hạng giống nhau.',[`${a} được lấy ${k} lần`,`${T} = ${p}`,`Vậy ${a} × ${k} = ${p}`])};
G['chia-y-nghia-go']=()=>{const d=RN(2,5),c=RN(2,5),n=d*c,[it,e,ct]=pk(OBJ),t=RN(0,2);
 if(t===0)return TYQ({q:`Có ${n} ${it} chia đều vào ${d} ${ct}. Mỗi ${ct} có mấy ${it}?`,pic:`<div style="font-size:28px">${e.repeat(n)}</div>`,nocol:true},c,it,'Chia đều thành các phần bằng nhau → làm phép chia.',[`${n} : ${d} = ${c}`,`Mỗi ${ct} có ${c} ${it}`]);
 if(t===1)return TYQ({q:`Có ${n} ${it}, xếp mỗi ${ct} ${c} ${it}. Được mấy ${ct}?`,pic:grpPic(c,d,e),nocol:true},d,ct,`Mỗi ${ct} ${c} ${it}: chia ${n} thành các nhóm, mỗi nhóm ${c}.`,[`${n} : ${c} = ${d}`,`Được ${d} ${ct}`]);
 const x=pk([c,d]),y=n/x;return SLQ({q:`Từ phép nhân ${c} × ${d} = ${n}, con viết phép chia cho ${x}.`,nocol:true},slPT(n,':',x,y),'','Lấy tích chia cho một thừa số thì được thừa số kia.',[`Tích là ${n}, chia cho thừa số ${x}`,`${n} : ${x} = ${y}`])};
const xepQ=L=>{const S=L.slice().sort((x,y)=>x-y);let M;do M=shuf(L.slice());while(M.join()===S.join());return SLQ({q:`Viết các số ${M.join(', ')} theo thứ tự từ bé đến lớn.`,nocol:true},S.flatMap((x,j)=>j?['<',{a:String(x)}]:[{a:String(x)}]),'','So sánh hàng trăm trước; bằng nhau thì so sánh hàng chục, rồi hàng đơn vị. Số bé nhất viết trước.',[`Số bé nhất là ${S[0]}`,`Số lớn nhất là ${S[2]}`,S.join(' < ')])};
G['xep-so-tron']=()=>{let L;do{const h=RN(1,8);L=[h*100+RN(0,9)*10,h*100+RN(0,9)*10,RN(1,9)*100+pk([0,RN(1,9)*10])]}while(new Set(L).size<3);return xepQ(L)};
G['xep-so-3']=()=>{let L;do{const n=RN(101,989);L=[n,Math.random()<.5?Math.floor(n/10)*10+RN(0,9):Math.floor(n/100)*100+RN(1,99),RN(101,999)]}while(new Set(L).size<3);return xepQ(L)};
/* bàn phím máy tính cho ô đặt tính và ô tự gõ ([data-d]) */
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||!$('#modal').classList.contains('hide'))return;const k=/^\d$/.test(e.key)?e.key:({Backspace:'x',Enter:'ok','+':'+','-':'-','*':'×',x:'×',X:'×','/':':',':':':'})[e.key];if(!k||(k==='ok'&&e.target.tagName==='BUTTON'&&!e.target.closest('.keys')))return;const b=document.querySelector(`#stage .keys [data-d="${k}"]`);if(b&&b.offsetParent){e.preventDefault();b.click()}});
/* câu nhiều ô: ✓ khi còn ô trống thì là → sang ô tiếp; chọn dấu xong tự sang ô sau */
function slUI(q,box,onCheck,exam){const B=q.sl.map((x,i)=>x.a?i:-1).filter(i=>i>=0),v={};let c=0,fresh=true;const ops=q.sl.some(x=>x.o);
 box.innerHTML=`<div class="colw"><div class="slr">${q.sl.map((x,i)=>x.a?`<button class="slc" data-sl="${i}" aria-label="${x.o?'Ô dấu':'Ô số'}"></button>`:`<b>${esc(x)}</b>`).join('')}${q.unit?`<b class="slu">(${esc(q.unit)})</b>`:''}</div>
 ${ops?`<div class="keys sop">${['+','-','×',':'].map((d,j)=>`<button data-d="${d}" aria-label="${['cộng','trừ','nhân','chia'][j]}">${d==='-'?'−':d}</button>`).join('')}</div>`:''}<div class="keys">${[1,2,3,4,5,6,7,8,9,0].map(d=>`<button data-d="${d}">${d}</button>`).join('')}<button data-d="x" aria-label="Xoá">⌫</button><button data-d="ok" class="ok"></button></div>
 <div class="row"><button class="ghost" id="hint">💡 Gợi ý</button></div><div class="heard" id="hintT"></div></div>`;
 const C=B.map(i=>box.querySelector(`[data-sl="${i}"]`)),miss=()=>B.findIndex(i=>!v[i]),nxt=()=>{const r=B.findIndex((i,j)=>j>c&&!v[i]);return r<0?miss():r},go=j=>{c=j;fresh=true},
  paint=mk=>{C.forEach((b,j)=>{b.textContent=(v[B[j]]||'').replace('-','−');b.classList.toggle('act',!mk&&j===c);b.classList.toggle('good',mk==='ok');b.classList.toggle('bad',mk==='no'&&v[B[j]]!==q.sl[B[j]].a)});const o=box.querySelector('[data-d="ok"]'),m=miss()<0;o.textContent=m?'✓':'→';o.setAttribute('aria-label',m?'Kiểm tra':'Ô tiếp')};
 hintOn(q,box);C.forEach((b,j)=>b.onclick=()=>{go(j);paint()});paint();
 box.querySelectorAll('[data-d]').forEach(k=>k.onclick=()=>{const d=k.dataset.d,i=B[c],op=q.sl[i].o;
  if(d==='x'){if(!v[i]&&c)go(c-1);v[B[c]]=(v[B[c]]||'').slice(0,-1);fresh=false;return paint()}
  if(d==='ok'){if(miss()>=0){if(v[i])go(nxt());return paint()}const got=q.sl.map((x,j)=>x.a?v[j]:x).join(' '),okk=got===q.ans||(q.alt||[]).includes(got);
   if(exam||okk)box.querySelectorAll(exam?'button':'[data-d],.slc').forEach(x=>x.disabled=true);if(!exam){const w=B.findIndex(j=>v[j]!==q.sl[j].a);if(!okk&&w>=0)go(w);paint(okk?'ok':'no')}return onCheck(okk,got)}
  if(/\d/.test(d)){if(op){const n=B.findIndex((x,j)=>j>c&&!q.sl[x].o);if(n<0)return;go(n)}const t=B[c];v[t]=fresh?d:((v[t]||'')+d).slice(0,4);fresh=false;return paint()}
  let o=op?c:B.findIndex((x,j)=>j>c&&q.sl[x].o);if(o<0)o=B.findIndex(x=>q.sl[x].o);if(o<0)return;v[B[o]]=d;c=o;const n=nxt();go(n<0?o:n);paint()})}
function hintOn(q,box){let hn=0;box.querySelector('#hint').onclick=()=>{if(!hn&&box.hintGate&&!box.hintGate())return;const s=solve(q),t=hn++?s.sol.slice(0,-1).join('. '):s.hint;box.querySelector('#hintT').textContent=t;speak(t,'vi');if(hn>1&&box.onHint)box.onHint()};}
/* ô tự gõ đáp án (typ): giống bàn phím đặt tính, gõ từ trái sang phải */
function typUI(q,box,onCheck,exam){if(q.sl)return slUI(q,box,onCheck,exam);const r=String(q.ans);let v='';
 box.innerHTML=`<div class="colw"><div style="display:flex;align-items:center;justify-content:center;gap:10px;margin:6px 0"><span id="typV" aria-live="polite" style="display:inline-flex;align-items:center;justify-content:center;min-width:${Math.max(3,r.length)+1}ch;height:56px;padding:0 10px;font-size:34px;font-weight:800;border:3px solid #3db4f2;border-radius:12px;background:#fff;color:#1d2a4d"></span>${q.unit?`<b style="font-size:24px">${esc(q.unit)}</b>`:''}</div>
 <div class="keys">${[1,2,3,4,5,6,7,8,9,0].map(d=>`<button data-d="${d}">${d}</button>`).join('')}<button data-d="x" aria-label="Xoá">⌫</button><button data-d="ok" class="ok" aria-label="Kiểm tra">✓</button></div>
 <div class="row"><button class="ghost" id="hint">💡 Gợi ý</button></div><div class="heard" id="hintT"></div></div>`;
 const V=box.querySelector('#typV'),paint=c=>{V.textContent=v;V.style.borderColor=c||'#3db4f2'};paint();
 hintOn(q,box);
 box.querySelectorAll('[data-d]').forEach(k=>k.onclick=()=>{const d=k.dataset.d;
  if(d==='x'){v=v.slice(0,-1);paint();return}
  if(d==='ok'){const got=v,okk=got===r;if(!got)return;if(exam){box.querySelectorAll('button').forEach(x=>x.disabled=true);onCheck(okk,got);return}paint(okk?'#2bb673':'#e5487a');if(okk)box.querySelectorAll('[data-d]').forEach(x=>x.disabled=true);onCheck(okk,got);return}
  if(v.length<5){v=(v==='0'?'':v)+d;paint()}});
}
function colHint3(a,b,op){const dg=(x,k)=>Math.floor(x/10**k)%10,N=['đơn vị','chục','trăm'],L=Math.max(String(a).length,String(b).length),out=[];let c=0;
 for(let k=0;k<L;k++){const x=dg(a,k),y=dg(b,k),has=b>=10**k;
  if(op==='+'){if(!has){const s=x+c;out.push(`Hàng ${N[k]}: hạ ${x}${c?', thêm 1 bằng '+s:''}, viết ${s}`);c=0;continue}
   const s=x+y+c;out.push(`Hàng ${N[k]}: ${x} cộng ${y}${c?' bằng '+(x+y)+', thêm 1':''} bằng ${s}, viết ${k===L-1?s:s%10}${s>=10&&k<L-1?', nhớ 1':''}`);c=s>=10?1:0}
  else{const t=has?y+c:c;if(!has&&!c){out.push(`Hàng ${N[k]}: hạ ${x}, viết ${x}`);continue}
   if(!has){const r=x-1,last=k===L-1&&r===0;out.push(`Hàng ${N[k]}: ${x} trừ 1 (đã nhớ) bằng ${r}${last?', không cần viết 0':', viết '+r}`);c=0;continue}
   const pre=c&&has?`${y} thêm 1 bằng ${t}; `:'';if(x<t){out.push(`Hàng ${N[k]}: ${pre}${x} không trừ được ${t}, lấy 1${x} trừ ${t} bằng ${10+x-t}, viết ${10+x-t}, nhớ 1`);c=1}
   else{const r=x-t,last=k===L-1&&r===0;out.push(`Hàng ${N[k]}: ${pre}${x} trừ ${t} bằng ${r}${last?', không cần viết 0':', viết '+r}`);c=0}}}
 return out.join('. ')+'.'}
/* ô đặt tính: điền từ phải sang trái bằng bàn phím số */
function colUI(q,box,onCheck,exam){if(q.typ)return typUI(q,box,onCheck,exam);const {a,b,op}=q.col,r=String(op==='+'?a+b:a-b),L=Math.max(String(a).length,String(b).length,r.length),pad=x=>String(x).padStart(L,' ').split('');
 const v=Array(L).fill('');let pos=L-1;
 const row=(d,o)=>`<div class="crow"><span class="op">${o||''}</span>${d.map(x=>`<span>${x.trim()}</span>`).join('')}</div>`;
 box.innerHTML=`<div class="colw"><div class="col"><div class="crow cy"><span></span>${Array(L).fill(0).map((_,k)=>k<L-1?`<button data-cy="${k}" aria-label="Ghi nhớ">${''}</button>`:'<span></span>').join('')}</div>${row(pad(a))}${row(pad(b),op)}<div class="cline"></div><div class="crow" id="ansRow"><span class="op"></span>${v.map((_,k)=>`<span class="cell" data-c="${k}"></span>`).join('')}</div></div>
 <div class="keys">${[1,2,3,4,5,6,7,8,9,0].map(d=>`<button data-d="${d}">${d}</button>`).join('')}<button data-d="x" aria-label="Xoá">⌫</button><button data-d="ok" class="ok" aria-label="Kiểm tra">✓</button></div>
 <div class="row"><button class="ghost" id="hint">💡 Gợi ý</button></div><div class="heard" id="hintT"></div></div>`;
 const cells=[...box.querySelectorAll('.cell')],paint=()=>cells.forEach((c,k)=>{c.textContent=v[k];c.classList.toggle('act',k===pos)});paint();
 cells.forEach(c=>c.onclick=()=>{pos=+c.dataset.c;paint()});
 box.querySelectorAll('[data-cy]').forEach(c=>c.onclick=()=>{c.textContent=c.textContent?'':'1'});
 let hn=0;box.querySelector('#hint').onclick=()=>{if(!hn&&box.hintGate&&!box.hintGate())return;const t=hn++?q.hint:solve(q).hint;box.querySelector('#hintT').textContent=t;speak(t,'vi');if(hn>1&&box.onHint)box.onHint()};
 box.querySelectorAll('[data-d]').forEach(k=>k.onclick=()=>{const d=k.dataset.d;
  if(d==='x'){if(!v[pos]&&pos<L-1)pos++;v[pos]='';paint();return}
  if(d==='ok'){const got=v.join('').trim(),okk=got===r;if(exam){if(!got)return;box.querySelectorAll('button').forEach(x=>x.disabled=true);onCheck(okk,got);return}cells.forEach((c,j)=>{const want=r.padStart(L,' ')[j].trim();c.classList.toggle('good',okk);c.classList.toggle('bad',!okk&&v[j]!==want)});onCheck(okk,got);return}
  v[pos]=d;if(pos>0)pos--;paint()});
}
