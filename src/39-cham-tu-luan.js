/* ---------- app tự chấm câu tự luận (25d) ----------
   Toán: so phép tính và đáp số của con với bài giải mẫu (chamToan). Chữ viết tay máy không đọc được, nên con gõ lại phép tính và đáp số (tlHoiToan).
   Bài viết ra vở (Tiếng Việt) và câu không có phép tính mẫu: Cú Bông cho xem bài mẫu, hỏi từng ý, con tự soát (tlSoat).
   Kết quả: {g: phần điểm 0–1 (nấc 1/4), by: 'm' app chấm | 's' con tự soát, nx: nhận xét}. Bố mẹ sửa được ở Góc bố mẹ (esMark). */
const tlChuan=s=>raPhepTinh(String(s||'')).replace(/[−–]/g,'-').replace(/(\d)\s*[x*]\s*(?=\d)/gi,'$1 × ').replace(/(\d)\s*(?:\(\s*\p{L}+(?:\s+\p{L}+){0,2}\s*\)|\p{L}+(?:\s+\p{L}+){0,2})\s*(?=[-+×=]\s*\d)/gu,'$1 ');
/* mọi phép tính trong chữ, theo thứ tự con viết: n các số, o các dấu, r kết quả con ghi (null nếu chưa ghi). Dấu ":" chỉ tính là chia khi bài mẫu có phép chia.
   Trong ngoặc là một phép riêng. "A = B = C" với A và B bằng nhau là một phép có kết quả C; "44 - 16 = 28 + 18 = 46" (viết nối) là hai phép */
function tlPhep(s,chia){const d=chia?'[-+×:]':'[-+×]',R=[],tach=t=>({n:t.match(/\d+/g).map(Number),o:t.match(new RegExp(d,'g'))||[],r:null});let c=tlChuan(s),cu;const ng=new RegExp('\\(\\s*(\\d+(?:\\s*'+d+'\\s*\\d+)+)\\s*\\)');while((cu=c.match(ng))){const e=tach(cu[1]);R.push(e);c=c.replace(ng,String(tlTinh(e.n,e.o)))}
 for(const m of c.matchAll(new RegExp('(?<!\\d)\\d+(?:\\s*'+d+'\\s*\\d+)+(?:\\s*=\\s*\\d+(?:\\s*'+d+'\\s*\\d+)*)*','g'))){const V=m[0].split('=').map(tach);for(let k=0;k<V.length;k++){const e=V[k],v=e.o.length?tlTinh(e.n,e.o):null,sau=V[k+1];if(v==null)continue;if(sau&&sau.o.length&&tlTinh(sau.n,sau.o)===v&&k+2<V.length)e.r=V[V.length-1].n[0];else if(sau&&sau.o.length&&tlTinh(sau.n,sau.o)===v){R.push(e);break}else if(sau)e.r=sau.n[0];R.push(e);if(sau&&sau.o.length&&e.r!==sau.n[0])break}}
 return R}
const tlNhap=(c,chia)=>String(c||'').split(';').map(x=>{const[n,o,r]=x.split('|');return{n:(n||'').split(',').map(v=>v.replace(/_/g,'')).filter(Boolean).map(Number),o,r:/\d/.test(r||'')?+r.replace(/_/g,''):null}}).filter(p=>p.n.length>1&&/^[-+×:]$/.test(p.o||'')&&(p.o!==':'||chia)).map(p=>({n:p.n,o:p.n.slice(1).map(()=>p.o),r:p.r}));
/* nhân, chia trước; cộng, trừ sau */
const tlTinh=(n,o)=>{const T=[n[0]];o.forEach((d,k)=>{const b=n[k+1];if(d==='×')T.push(T.pop()*b);else if(d===':')T.push(T.pop()/b);else T.push(d==='-'?-b:b)});return T.reduce((a,b)=>a+b,0)};
const tlDapSo=s=>{const m=String(s||'').match(/(?:đáp\s*số|(?<!\p{L})đ\s*[./]?\s*s(?!\p{L}))([\s\S]*)$/iu);return m?(tlChuan(m[1]).match(/\d+/g)||[]).map(Number):[]};
/* bài giải mẫu: phải có phép tính đúng và đúng một đáp số, nếu không thì trả null (chấm bằng cách tự soát) */
function tlKhoa(q){const s=String(q.sampleAnswer||q.ans||''),chia=/\d\s*:\s*\d+\s*=/.test(s),E=tlPhep(s,chia).filter(e=>e.r!=null&&tlTinh(e.n,e.o)===e.r),A=tlDapSo(s);if(!E.length||A.length>1)return null;const D=A.length?A[0]:E[E.length-1].r;return E[E.length-1].r===D?{E,D,chia}:null}
/* L: phép tính của con, ds: đáp số con ghi. Chọn đúng phép tính 2/4, tính đúng 1/4, đáp số đúng 1/4. Con tách thành hai phép vẫn đúng */
/* 10 × 2 + 15: tách 10 × 2 thành phép riêng */
const tlTach=e=>{if(!e.o.includes('×')||e.o.every(o=>o==='×'))return[e];const R=[],n=[e.n[0]],o=[];e.o.forEach((d,k)=>{const b=e.n[k+1];if(d==='×'){const a=n.pop();R.push({n:[a,b],o:['×'],r:null});n.push(a*b)}else{o.push(d);n.push(b)}});return R.concat({n,o,r:e.r})};
function chamToan(q,K,L,ds){const goc=new Set((String(q.q||'').match(/\d+/g)||[]).map(Number)),ra=new Set(),can=new Set();K.E.forEach(e=>{e.n.forEach(x=>{if(!ra.has(x)){goc.add(x);can.add(x)}});ra.add(e.r)});
 const that=new Map(),dung=new Set();let dat=false,tinh=true,cong=0;const lap=e=>e.o.length&&e.o.every(o=>o==='×')&&e.n.length===2&&K.E.some(k=>[0,1].some(i=>k.n.filter(y=>y===e.n[i]).length===e.n[1-i]));/* 9 × 3 thay cho 9 + 9 + 9 */
 for(const e of L.flatMap(tlTach)){if(dat)break;const nhan=lap(e),biet=x=>that.has(x)||goc.has(x)||nhan;if(!e.n.every(biet))continue;
  e.n.forEach(x=>{if(!that.has(x))dung.add(x)});if(K.E.length===1&&K.E[0].o.join()==='×'&&e.o.every(o=>o==='+')){const c=e.n.filter(x=>x===K.E[0].n[0]).length;/* 7 + 7 + 7 thay cho 7 × 3 */cong+=c;if(cong===K.E[0].n[1])dung.add(cong)}
  const v=tlTinh(e.n.map(x=>that.has(x)?that.get(x):x),e.o);if(e.r!=null){if(e.r!==tlTinh(e.n,e.o))tinh=false;that.set(e.r,v)}else that.set(v,v);
  if(v===K.D&&[...can].every(x=>dung.has(x)))dat=true}
 const cuoi=L.length?L[L.length-1].r:null,D=ds!=null?ds:cuoi,dsOk=D===K.D;if(dat&&tinh&&cuoi==null&&!dsOk)tinh=false;if(!dat)tinh=false;
 const g=(dat?.5:0)+(tinh?.25:0)+(dsOk?.25:0);let nx;
 if(g===1)nx='Phép tính và đáp số đều đúng.';
 else if(dat&&!tinh){let w=null;const e=L[0];if(L.length===1&&e.n.length===2&&(e.o[0]==='+'||e.o[0]==='-'))try{w=errWhy({q:e.n[0]+' '+e.o[0]+' '+e.n[1]+' = ?',ans:String(K.D)},String(e.r!=null?e.r:D))}catch(x){}nx='Con chọn đúng phép tính rồi, nhưng tính chưa đúng.'+(w?' '+w.t:'')}
 else if(dat)nx='Phép tính đúng rồi, nhưng đáp số con ghi chưa đúng.';
 else if(!L.length)nx=dsOk?'Đáp số đúng, nhưng con chưa viết phép tính.':'Con chưa viết được phép tính.';
 else{const k=K.E[0],e=L[0],cung=x=>x.slice().sort((a,b)=>a-b).join();nx=k.n.length===2&&cung(k.n)===cung(e.n)?(e.o[0]!==k.o[0]?'Con chọn chưa đúng dấu phép tính. Con đọc lại xem đề hỏi gì nhé.':'Hai số bị đổi chỗ. Con xem lại số nào viết trước nhé.'):dsOk?'Đáp số đúng rồi. Con viết phép tính có các số trong đề nhé.':'Phép tính chưa đúng. Con xem lại các số và câu hỏi trong đề nhé.'}
 return{g,by:'m',nx}}
/* con gõ hoặc nói: đọc thẳng được đủ phép tính và kết quả thì chấm luôn */
function tlDoc(K,chu){const L=tlPhep(chu,K.chia),A=tlDapSo(chu);return{L,ds:A.length===1?A[0]:null,du:L.length>0&&(L[L.length-1].r!=null||A.length===1)}}
/* B: {chu, giay (viết tay hoặc làm trên giấy), np, box, het (hết giờ, không hỏi thêm), nop(f): cách nộp ngay khi hết giờ}. xong(kq); kq null = chưa chấm được, con soát sau */
function tlCham(q,B,xong){const K=tlKhoa(q);let roi=false;const ve=()=>{if(!B.d)return;/* con nhìn lại chữ mình viết tay để gõ hoặc soát */B.box.insertAdjacentHTML('afterbegin','<canvas class="rvd" data-dr="tl"></canvas>');paintDraws(B.box,{tl:B.d})};const tra=k=>{if(roi)return;roi=true;B.nop&&B.nop(null);xong(k)};
 if(K){const D=tlDoc(K,B.chu),N=tlNhap(B.np,K.chia),L=D.L.length?D.L:N;if(!B.giay&&D.du)return tra(chamToan(q,K,D.L,D.ds));
  if(B.het){/* hết giờ: chỉ lấy khi nháp đã đủ và đúng, còn lại để con soát sau */const k=chamToan(q,K,L,D.ds);return tra(k.g===1?k:null)}
  B.nop&&B.nop(()=>{const[l,d]=tlHai(K);if(l.length&&d!=null)return tra(chamToan(q,K,l,d));const k=chamToan(q,K,L,D.ds);tra(k.g===1?k:null)});tlHoiToan(q,K,L,D.ds,B.box,tra);return ve()}
 if(B.het)return tra(null);B.nop&&B.nop(()=>tra(null));tlSoat(q,B.box,tra);ve()}
/* hai ô con đang gõ */
const tlHai=K=>[tlPhep($('#tlPt').value,K.chia),/\d/.test($('#tlDs').value)?+$('#tlDs').value.match(/\d+/)[0]:null];
function tlHoiToan(q,K,L,ds,box,tra){const cu=L.map(e=>e.n.map((x,k)=>(k?' '+e.o[k-1]+' ':'')+x).join('')+(e.r!=null?' = '+e.r:'')).join('; ').replace(/-/g,'−'),D=ds!=null?ds:L.length&&L[L.length-1].r!=null?L[L.length-1].r:'';
 box.innerHTML=`<div class="tlk" id="tlHoi"><p><b>🦉 Con gõ lại phép tính và đáp số trong bài con vừa làm, Cú Bông chấm ngay nhé.</b></p>
 <label>Phép tính<input id="tlPt" inputmode="none" autocomplete="off" value="${esc(cu)}" placeholder="Ví dụ: 5 + 3 = 8"></label><label>Đáp số<input id="tlDs" inputmode="none" autocomplete="off" value="${esc(D)}" placeholder="Chỉ gõ số"></label>
 <div class="keys tlp">${[1,2,3,'+',4,5,6,'−',7,8,9,'=',0].concat(K.chia||wkNow()>=19?['×',':']:[]).map(d=>`<button data-tk="${d}">${d}</button>`).join('')}<button data-tk="x" aria-label="Xoá">⌫</button><button data-tk=";" class="tlt">Phép tiếp</button></div>
 <div class="row"><button class="big" id="tlOk">✓ Chấm bài</button><button class="ghost" id="tlBo">Con chưa làm được câu này</button></div><div class="heard" id="tlLoi" role="status"></div></div>`;
 let o=$('#tlPt');const den=x=>{o=x;box.querySelectorAll('input').forEach(i=>i.classList.toggle('on',i===x))};box.querySelectorAll('input').forEach(i=>i.onfocus=()=>den(i));den(cu&&D===''?$('#tlDs'):o);
 box.querySelectorAll('[data-tk]').forEach(b=>b.onclick=()=>{const d=b.dataset.tk;if(o.id==='tlDs'&&/[^\dx]/.test(d))return;const v=o.value.trimEnd();if(d===';'){if(/\d$/.test(v))o.value=v+'; ';return}
  if(o.id==='tlPt'&&/\d/.test(d)){/* kết quả đã đủ chữ số mà con gõ tiếp thì sang phép tính mới */const m=v.match(/([^;=]+)=\s*(\d+)$/),e=m&&tlPhep(m[1],K.chia).pop();if(e&&m[2].length>=String(tlTinh(e.n,e.o)).length){o.value=(v+'; '+d).slice(0,60);return}}o.value=d==='x'?o.value.replace(/\s*\S\s*$/,''):/\d/.test(d)?(o.value+d).slice(0,60):(v+' '+d+' ').slice(0,60)});
 const doc=()=>tlHai(K);
 $('#tlOk').onclick=()=>{const[l,d]=doc();if(!l.length||d==null){const t=!l.length?'Con gõ phép tính trước nhé.':'Con gõ đáp số nữa nhé.';den(!l.length?$('#tlPt'):$('#tlDs'));$('#tlLoi').textContent=t;return speak(t,'vi')}tra(chamToan(q,K,l,d))};
 $('#tlBo').onclick=()=>{const[l,d]=doc();tra(chamToan(q,K,l,d))};speak('Con gõ lại phép tính và đáp số trong bài con vừa làm, Cú Bông chấm ngay nhé.','vi')}
/* tự soát có hướng dẫn. Nghe viết: đếm chữ sai so với bài mẫu. Viết đoạn: 4 ý. Câu khác: so với bài mẫu */
const TL_YEU=['Con viết đủ 4 câu trở lên','Con viết đúng điều đề bài hỏi','Đầu câu viết hoa, cuối câu có dấu chấm','Con đọc lại rồi, không còn chữ sai'],TL_THIEU=['viết đủ 4 câu trở lên','viết đúng điều đề bài hỏi','viết hoa đầu câu, chấm cuối câu','đọc lại bài và sửa chữ sai'];
function tlSoat(q,box,tra){const s=String(q.sampleAnswer||q.ans||''),nv=s.match(/^Đoạn cần viết:\s*([\s\S]*?)(?:\s*·\s*Chấm:|$)/),vd=!nv&&/^Chấm:/.test(s),mau=nv?nv[1]:vd?(s.match(/Ví dụ:\s*([\s\S]*)$/)||[])[1]||'':s;
 const chon=nv?[['Không sai chữ nào hoặc sai 1 chữ',1],['Sai 2 đến 3 chữ',.75],['Sai 4 đến 5 chữ',.5],['Sai nhiều hơn 5 chữ',.25]]:[['Đúng hết',1],['Đúng một phần',.5],['Chưa đúng',0]];
 const it=(s.match(/đủ (\d)/)||[])[1]||4,socau=t=>t.replace('4 câu',it+' câu'),YEU=TL_YEU.map(socau);
 const loi=nv?'Con so từng chữ trong vở với bài mẫu. Con viết sai hoặc thiếu mấy chữ?':vd?'Con đọc lại bài của mình, rồi bấm vào những ý con đã làm được nhé.':'Con so bài của mình với bài mẫu nhé.';
 const theMau=`<div class="hintbox tlm"><b>${vd?'Bài tham khảo':'Bài mẫu'}</b><br>${esc(mau)}</div>`;
 box.innerHTML=`<div class="tlk" id="tlSoat"><p><b>🦉 ${loi}</b></p>${vd?'':theMau}<div class="tls">${vd?YEU.map((t,k)=>`<button class="ghost" data-yeu="${k}" aria-pressed="false">⬜ ${t}</button>`).join(''):chon.map((c,k)=>`<button class="ghost" data-muc="${k}">${c[0]}</button>`).join('')}</div>${vd?'<div class="row"><button class="big" id="tlOk">✓ Chấm bài</button></div><div class="heard" id="tlNhac" role="status"></div>':''}</div>`;
 speak(loi,'vi');
 box.querySelectorAll('[data-muc]').forEach(b=>b.onclick=()=>{const c=chon[+b.dataset.muc];tra({g:c[1],by:'s',nx:(nv?'Nghe viết: ':'')+c[0]+'.'})});
 box.querySelectorAll('[data-yeu]').forEach(b=>b.onclick=()=>{const k=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',k);b.classList.toggle('on',k);b.textContent=(k?'✅ ':'⬜ ')+YEU[+b.dataset.yeu]});
 if(vd)$('#tlOk').onclick=()=>{const C=[...box.querySelectorAll('[data-yeu]')].map(b=>b.getAttribute('aria-pressed')==='true');/* chưa bấm ý nào: thường là con quên bấm, hỏi lại một lần (26b) */if(!C.some(Boolean)&&!box.dataset.hoi){box.dataset.hoi=1;const t='Con chưa bấm ý nào. Ý nào con làm được rồi thì con bấm vào nhé.';$('#tlNhac').textContent=t;return speak(t,'vi')}const th=TL_THIEU.map(socau).filter((_,k)=>!C[k]);tra({g:C.filter(Boolean).length/4,by:'s',nx:th.length?'Cần làm thêm: '+th.join('; ')+'.':'Đủ cả 4 ý.'})}}
/* phần điểm con tự soát trong một lần làm đề h (26b): {p, t} điểm được và điểm tối đa; null nếu không có. Lấy từ bài tự luận đã lưu nên máy bố mẹ cũng tính được */
function tuSoat(h){const M={};esAll().forEach(r=>{if(r.u===h.i&&r.by==='s'&&+r.p>0&&+r.c<=h.t+6e4&&+r.c>h.t-7*864e5)M[r.q]=r});const L=Object.values(M);return L.length?{p:L.reduce((a,r)=>a+r.g*r.p,0),t:L.reduce((a,r)=>a+ +r.p,0)}:null}
/* điểm riêng phần app chấm, thang 10: dùng khi app chọn đề và nhận xét. Đề chỉ có bài viết con tự soát thì null */
function diemMay(h){const S=tuSoat(h);if(!S)return h.s;const u=uById(h.i),T=((u&&u.questions)||[]).reduce((a,q)=>a+(+q.points||0),0),co=T-S.t;return co>0?Math.max(0,Math.min(10,(h.s/10*T-S.p)/co*10)):null}
/* dòng nói rõ điểm gồm phần nào */
function diemGhi(h){const S=tuSoat(h);if(!S)return'';const m=diemMay(h);return(m==null?'Bài viết':'App chấm '+vn(Math.round(m*10)/10)+'/10, bài viết')+' con tự soát '+tlDiem(S.p)+'/'+tlDiem(S.t)+' điểm.'}
const tlDiem=x=>String(Math.round(x*100)/100).replace('.',',');
/* thẻ kết quả cho con: điểm, nhận xét, bài giải mẫu */
function tlKetQua(q,k,p){const s=String(q.sampleAnswer||q.ans||''),toan=k.by==='m';return `<div class="hintbox tlkq"><b>${k.g===1?'🎉':k.g>=.5?'👍':'💪'} Con được ${tlDiem(k.g*p)}/${tlDiem(p)} điểm</b><p>${esc(k.nx)}</p>${toan&&k.g<1?`<p>Bài giải mẫu:<br>${esc(s.replace(/^Bài giải:\s*/,'')).replace(/(Đáp số:)/,'<br>$1')}</p>`:!toan&&/Ví dụ:/.test(s)?`<p>Bài tham khảo:<br>${esc(s.replace(/^[\s\S]*?Ví dụ:\s*/,''))}</p>`:''}${toan?'<small>Làm trên lớp, con nhớ viết cả câu lời giải nhé.</small>':''}</div>`}
const tlNoi=k=>k.g===1?'Con làm đúng hết rồi!':k.g>=.5?'Con làm được một phần rồi. Con xem bài mẫu nhé.':'Câu này chưa đúng. Con xem bài mẫu nhé.';
/* bài nộp lúc hết giờ hoặc bài cũ còn chờ: con mở từ trang chủ, soát nốt để có điểm */
function esCau(r){const u=Object.values(ALL).flat().find(x=>x.id===r.u),g=((u&&u.questions)||[]).find(x=>String(x.q||'').slice(0,600)===r.q);return[u,Object.assign({type:'essay',q:r.q,points:r.p},g||{},{sampleAnswer:r.r})]}
function esSoat(id){const r=esAll().find(x=>x.id===id);if(!r||r.st!=null)return;const[u,q]=esCau(r);if(u){sub=subOf(u);DATA=ALL[sub]||DATA}cur=null;PLAN=null;ACC=null;$('#playTitle').textContent='✍️ Soát bài tự luận';show('playView');setProg(1,1);QZ=0;$('#btnBack').onclick=()=>show('home');
 $('#stage').innerHTML=`<div class="ask">${esc(r.n||'Bài tự luận')}</div>${examImageHtml(q)}<div class="tq">${esc(r.q)}</div>${r.a?`<div class="hintbox">Bài của con: ${esc(r.a)}</div>`:''}${r.d?'<canvas class="rvd" data-dr="es"></canvas>':''}<div id="ansArea"></div><div class="heard" id="fb" role="status"></div>`;if(r.d)paintDraws($('#stage'),{es:r.d});
 tlCham(q,{chu:r.a,giay:true,np:r.np,box:$('#ansArea')},k=>{esCham(r.id,k);$('#ansArea').innerHTML=tlKetQua(q,k,+r.p||1)+'<div class="row"><button class="big" id="go">Về trang chủ</button></div>';speak(tlNoi(k),'vi');$('#go').onclick=()=>show('home')})}
/* bài cũ còn chờ bố mẹ mà con đã gõ đủ phép tính: app chấm luôn khi mở máy con */
function esCu(){if(role()==='parent')return;esWait().forEach(r=>{const K=tlKhoa({sampleAnswer:r.r});if(!K)return;const D=tlDoc(K,r.a);if(D.du)esCham(r.id,chamToan({q:r.q},K,D.L,D.ds))})}
