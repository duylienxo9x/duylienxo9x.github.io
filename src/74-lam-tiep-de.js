/* ---------- đề đang làm dở: giữ câu đang làm, điểm, giờ còn lại (26a) ----------
   cb_do = {id đề: {t lúc lưu, nq số câu, at lúc bố mẹ giao, con giờ còn lại (ms), s trạng thái}}. Chỉ nằm trên máy con. Bố mẹ giao lại, đề đổi câu hỏi hoặc quá 7 ngày thì làm từ đầu.
   Đồng hồ của đề chỉ chạy khi con đang mở đề. */
const doNq=u=>u.kind==='cquiz'?(u.questions||[]).length:u.exam?u.exam.reduce((a,s)=>a+s.gen.length,0):0;
/* dấu nhận dạng đề: bố mẹ sửa câu hỏi thì bài dở cũ bỏ */
const doH=u=>u.kind==='cquiz'?(u.questions||[]).reduce((a,q)=>[...String(q.q||'')+(q.ans||'')].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,a),7):0;
const doAt=id=>+((gvList().find(x=>x.id===id)||{}).at)||0;
function doGet(u){if(role()==='parent'||!u)return null;const S=LS('cb_do',{})[u.id];return S&&S.s&&(!doNq(u)||S.nq===doNq(u))&&S.h===doH(u)&&Date.now()-S.t<7*864e5&&!(doAt(u.id)>S.at)?S:null}
function doSet(u,s,con){if(role()==='parent')return;const A=LS('cb_do',{}),cu=A[u.id];A[u.id]={t:Date.now(),nq:doNq(u)||s.nq||0,h:doH(u),at:cu?Math.max(cu.at,doAt(u.id)):doAt(u.id),con:con==null?null:Math.max(6e4,Math.round(con)),s};const K=Object.keys(A).sort((a,b)=>A[b].t-A[a].t);K.slice(4).forEach(k=>delete A[k]);LW('cb_do',A)}
function doDel(id){if(role()==='parent')return;const A=LS('cb_do',{});if(A[id]){delete A[id];LW('cb_do',A)}}
/* con đang trong đề (cả lúc xem điểm, chữa bài): giờ khoá không cắt ngang */
const dangDe=()=>!$('#playView').classList.contains('hide')&&(!!activeCustomAssessment||!!$('#stage [data-kt]')||!!$('#stage #fin'));
/* hôm nay không đủ giờ làm trọn đề thì hỏi trước, để con khỏi bị khoá giữa chừng */
let deOk='';
function deDuGio(i){const u=cur,k=(stepsOf(u)[i]||{}).k;if(k!=='cquiz'&&k!=='ttest'||deOk===u.id+dayStr()||exFit(u))return true;
 const con=Math.max(0,lockAt()-minsToday());modal(`<div class="confetti">⏰</div><h3>Để mai mình làm đề nhé?</h3><p>Đề này cần khoảng ${exMin(u)} phút. Hôm nay con còn ${con} phút học.</p><div class="row"><button class="big" id="mOk">Để mai làm</button><button class="ghost" id="mVan">Con làm luôn</button></div>`);speak('Hôm nay không đủ giờ làm hết đề. Để mai mình làm nhé?','vi');
 $('#mOk').onclick=()=>{closeModal();PSKIP[PLAN?PLAN.key:u.id+':'+i]=1;PLAN=null;show('home')};$('#mVan').onclick=()=>{closeModal();deOk=u.id+dayStr();cur=u;play(i)};return false}
