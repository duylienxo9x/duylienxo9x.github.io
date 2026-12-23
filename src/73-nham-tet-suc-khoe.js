/* ---------- Tính nhẩm từng phép, tuần nghỉ Tết, app có chạy ổn không (23d) ---------- */
/* 1) TÍNH NHẨM. Chương trình Toán 2 yêu cầu cộng, trừ nhẩm trong phạm vi 20 và vận dụng bảng nhân 2, 5. shushi_mst chỉ nhớ theo DẠNG nên không biết con quên đúng phép nào.
   shushi_tn = {'8+5':[hộp, ngày làm gần nhất, ngày hẹn]} (ngày tính bằng dNo). Đúng và không quá lâu thì lên 1 hộp, đúng mà chậm hoặc có gợi ý thì giữ hộp, sai về hộp 0; hẹn theo M_IV như ôn cách quãng.
   Chỉ hỏi phép của bài con đã xong chặng Luyện tập. Hỏi trong việc 🧠, tối đa TN_N phép mỗi ngày. Không báo giờ cho con thấy để con khỏi cuống. */
var TN_N=6,TN_MOI=4,TN_CHAM=15e3;
var TN_B=[['t4','cong-qua10','Cộng qua 10','+'],['t5','tru-qua10','Trừ qua 10','-'],['t28','bang-nhan-2','Bảng nhân 2','×',2],['t29','bang-nhan-5','Bảng nhân 5','×',5],['t32','bang-chia-2','Bảng chia 2',':',2],['t33','bang-chia-5','Bảng chia 5',':',5]];
function tnPhep(b){const R=[];if(b[3]==='+')for(let x=2;x<10;x++)for(let y=11-x;y<10;y++)R.push(x+'+'+y);else if(b[3]==='-')for(let x=11;x<19;x++)for(let y=x-9;y<10;y++)R.push(x+'-'+y);else for(let k=1;k<11;k++)R.push(b[3]==='×'?b[4]+'×'+k:b[4]*k+':'+b[4]);return R}
function tnHoc(b){const u=uById(b[0]);if(!u)return false;const i=stepsOf(u).findIndex(s=>s.k==='tpractice');return i>=0&&!!(prog[u.id]||[])[i]}
/* phép cần hỏi hôm nay: phép đến hẹn trước (hộp thấp trước), rồi tối đa TN_MOI phép chưa hỏi bao giờ, bài vừa học trước */
function tnDue(){const M=LS('shushi_tn',{}),t=dNo(Date.now()),hen=[],moi=[];
 if(Object.values(M).some(m=>m[1]===t))return[];/* hôm nay hỏi rồi */
 TN_B.filter(tnHoc).reverse().forEach(b=>shuf(tnPhep(b)).forEach(p=>{const m=M[p];if(!m)moi.push({b,p});else if(m[2]<=t)hen.push({b,p,m})}));
 hen.sort((x,y)=>x.m[0]-y.m[0]||x.m[2]-y.m[2]);const H=hen.slice(0,TN_N);return H.concat(moi.slice(0,Math.min(TN_MOI,TN_N-H.length)))}
function tnQs(L){return shuf(L.slice()).map(({b,p})=>{const m=p.match(/^(\d+)(\D)(\d+)$/),de=`${m[1]} ${m[2]} ${m[3]} = ?`;let q,k=0;do q=G[b[1]]();while(q.q!==de&&++k<5000);if(q.q!==de)return null;
 return Object.assign(q,{g:b[1],num:1,tn:p,lang:'vi',say:q.say||sayM(q.q),section:'⚡ Tính nhẩm'})}).filter(Boolean)}
function tnAdd(q,ok,ms){const M=LS('shushi_tn',{}),t=dNo(Date.now()),m=M[q.tn]||[0,0,0],b=!ok?0:q._h||ms>TN_CHAM?m[0]:Math.min(m[0]+1,M_IV.length-1);M[q.tn]=[b,t,t+Math.max(1,Math.round(M_IV[b]/864e5))];LW('shushi_tn',M)}
/* thẻ ở Học tập: tính từ nhật ký câu con làm nên máy bố mẹ cũng xem được. Vững = đúng ngay 2 lần gần nhất */
function tnXem(){const F={},R={};TN_B.forEach(b=>tnPhep(b).forEach(p=>F[p]=b[1]));allLog().forEach(e=>{const m=/^(\d+) ([+\-×:]) (\d+) = \?$/.exec(e.q||''),p=m&&m[1]+m[2]+m[3];if(p&&F[p])(R[p]=R[p]||[]).push(e.ok&&!e.h?1:0)});return R}
function tnCard(){const R=tnXem(),hien=p=>p.replace('-','−').replace(/(\D)/,' $1 '),L=TN_B.map(b=>{const P=tnPhep(b),lam=P.filter(p=>R[p]),v=lam.filter(p=>R[p].slice(-2).join('')==='11'),y=lam.filter(p=>!R[p][R[p].length-1]);return{b,P,lam,v,y}}).filter(x=>x.lam.length);if(!L.length)return '';
 return `<div class="pcard" id="tnCard"><h4>⚡ Tính nhẩm từng phép</h4>${L.map(x=>`<p style="margin:0 0 6px"><b>${x.b[2]}:</b> vững ${x.v.length}/${x.P.length} phép${x.y.length?`. Cần luyện: <b>${x.y.slice(0,8).map(hien).join(', ')}</b>${x.y.length>8?' …':''}`:''}</p>`).join('')}<p class="note" style="margin:0">Vững là đúng ngay 2 lần gần nhất. App tự hỏi lại phép con hay quên trong việc 🧠 Nhớ lại. Bố mẹ có thể hỏi miệng các phép cần luyện lúc rảnh.</p></div>`}

/* 2) NGHỈ TẾT. X().tet = {a:'2027-02-04', b:'2027-02-10'}. Tuần có từ 3 ngày nghỉ (thứ Hai đến thứ Sáu) không tính là tuần học.
   Mặc định theo lịch Hà Nội (ngắn nhất trong các nơi đã công bố, tháng 12/2026); trường nghỉ khác thì bố mẹ sửa ở Giao bài. Chỉ trừ các tuần SAU lần bố mẹ chỉnh tuần gần nhất, nên không trừ hai lần. */
var TET_D={a:'2027-02-04',b:'2027-02-10'};
function tetNgay(s){const a=String(s).split('-');return new Date(+a[0],a[1]-1,+a[2])}
function tetCfg(){const v=X().tet&&X().tet.v,D=/^20\d\d-\d\d-\d\d$/;return v&&D.test(v.a)&&D.test(v.b)&&v.a<=v.b&&tetNgay(v.b)-tetNgay(v.a)<=40*864e5?v:TET_D}
function tetTuan(){const c=tetCfg(),N={},z=tetNgay(c.b);for(const d=tetNgay(c.a);d<=z;d.setDate(d.getDate()+1))if(d.getDay()%6){const m=monday(d);N[m]=(N[m]||0)+1}return Object.keys(N).filter(m=>N[m]>=3).map(Number)}
/* thứ Hai của k tuần học nữa, bỏ qua tuần nghỉ */
function tuanNgay(k){const T=tetTuan(),d=new Date(monday(Date.now()));while(k>0){d.setDate(d.getDate()+7);if(!T.includes(+d))k--}return +d}
function tetHtml(){const c=tetCfg(),con=Math.round((tetNgay(c.b)-Date.now())/864e5);if(con<-7||con>41)return '';const g=s=>s.split('-').slice(1).reverse().map(Number).join('/'),n=tetTuan().length;
 return `<details class="pvas" id="tetBox"><summary>🌸 Nghỉ Tết ${g(c.a)} đến ${g(c.b)}${c===TET_D?' (tạm tính, bố mẹ xem lại)':''} ▾</summary><p class="pvmu" style="margin:6px 0">${n?`App dừng đếm ${n} tuần học để bài không chạy trước lớp.`:'Nghỉ ngắn nên app không dừng tuần học.'} Mỗi nơi nghỉ một khác, bố mẹ sửa theo lịch của trường.</p><label class="exl"><b>Nghỉ từ</b><input type="date" id="tetA" value="${c.a}"></label><label class="exl"><b>Đến hết</b><input type="date" id="tetB" value="${c.b}"></label></details>`}
function tetOn(){if(!$('#tetA'))return;const f=()=>{const a=$('#tetA').value,b=$('#tetB').value;if(!a||!b)return;if(a>b||tetNgay(b)-tetNgay(a)>40*864e5)return toast('Ngày nghỉ Tết chưa hợp lý, bố mẹ xem lại nhé.');setX('tet',{a,b});parentAll(1);$('#tetBox').open=true;toast('Đã lưu ngày nghỉ Tết.')};$('#tetA').onchange=$('#tetB').onchange=f}

/* 3) APP CÓ CHẠY ỔN KHÔNG. cb_sk = {n:{ngày:[lỗi, câu không ra tiếng]}, l:[8 lỗi gần nhất {t,k,m}]}, giữ 14 ngày có mở app. Chỉ máy con ghi; gửi sang máy bố mẹ bản tóm tắt ngắn X().sk, không có tên con hay nội dung bài. */
var skT=0;
function skNgay(){const S=LS('cb_sk',{});S.n=S.n||{};S.l=S.l||[];const d=dayStr();if(!S.n[d])S.n[d]=[0,0];Object.keys(S.n).sort().slice(0,-14).forEach(k=>delete S.n[k]);return S}
function skGhi(k,m){try{if(role()==='parent')return;/* chưa chạm vào app thì trình duyệt không cho phát tiếng: không phải lỗi */if(k==='a'&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;
 const S=skNgay(),d=dayStr();S.n[d][k==='a'?1:0]++;S.l.push({t:Date.now(),k,m:String(m||'').replace(/https?:\/\/\S+\//g,'').slice(0,120)});S.l=S.l.slice(-8);LW('cb_sk',S);skGui()}catch(e){}}
function skTom(S,tu){const K=Object.keys(S.n||{}).filter(d=>d>=tu),c=i=>K.reduce((a,d)=>a+S.n[d][i],0);return{d:K.length,e:c(0),a:c(1)}}
const skTu=()=>dayStr(Date.now()-6*864e5);
/* gửi: mỗi ngày một lần, có lỗi mới thì cách nhau ít nhất 10 phút */
function skGui(){if(role()==='parent'||!fam||Date.now()-skT<6e5)return;const S=skNgay(),x=Object.assign(skTom(S,skTu()),{n:dayStr()}),l=S.l.filter(z=>z.k==='e').pop();if(x.e&&l)x.m=l.m.slice(0,60);const o=X().sk&&X().sk.v;if(JSON.stringify(o)===JSON.stringify(x))return;skT=Date.now();setX('sk',x)}
function skXem(){if(role()!=='parent')return Object.assign(skTom(LS('cb_sk',{}),skTu()),{n:dayStr()});const v=X().sk&&X().sk.v;return v&&v.n>=skTu()?v:null}
const skNoi=s=>[s.e?s.e+' lần gặp lỗi':'',s.a?s.a+' câu không ra tiếng':''].filter(Boolean).join(', ');
/* Tổng quan: chỉ hiện khi có chuyện */
function skLine(){const s=skXem();return s&&(s.e||s.a>=3)?`<p class="pvnote" id="skLine">🩺 7 ngày qua app ${role()==='parent'?'trên máy con ':''}có ${skNoi(s)}. <button class="pvlink" data-pt="all" data-go="pvTn">Xem →</button></p>`:''}
function skCard(){const s=skXem(),L=role()==='parent'?(s&&s.m?[{k:'e',m:s.m}]:[]):(LS('cb_sk',{}).l||[]).slice().reverse();
 return `<div class="pcard" id="skCard" style="margin-top:8px"><h4>🩺 App có chạy ổn không</h4><p style="margin:0">${!s||!s.d?(role()==='parent'?'Chưa nhận được thông tin từ máy con.':'Chưa có ngày nào được ghi.'):`7 ngày qua, con mở app ${s.d} ngày: `+(s.e||s.a?'có '+skNoi(s)+'.':'✅ không gặp lỗi, không câu nào mất tiếng.')}</p>${L.length?`<details><summary>Chi tiết để báo cho người sửa app ▾</summary><p class="note" style="margin:4px 0;user-select:text">Bản ${APPV}<br>${L.map(x=>(x.t?new Date(x.t).toLocaleString('vi-VN')+' · ':'')+(x.k==='a'?'không ra tiếng: ':'lỗi: ')+esc(x.m)).join('<br>')}</p></details>`:''}</div>`}
/* bỏ qua lỗi không phải của app: tiện ích trình duyệt, thao tác bị ngắt giữa chừng, mất mạng */
const skBo=m=>/ResizeObserver|^Script error|AbortError|NotAllowedError|interrupted|Failed to fetch|NetworkError|Load failed|offline/i.test(m);
addEventListener('error',e=>{if(!e.message||skBo(e.message)||e.filename&&!e.filename.startsWith(location.origin))return;skGhi('e',e.message+' ('+(e.lineno||0)+':'+(e.colno||0)+')')});
addEventListener('unhandledrejection',e=>{const r=e.reason,m=r&&(r.name||'')+' '+(r.message||'')||String(r);if(!skBo(m))skGhi('e',m.trim())});
/* xin trình duyệt đừng tự xoá tiến độ của con khi máy đầy (Firefox hỏi người dùng nên bỏ qua) */
setTimeout(()=>{try{if(role()==='parent')return;LW('cb_sk',skNgay());skGui();if(Object.keys(prog).length&&!/Firefox/.test(navigator.userAgent)&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}},8000);
if(TST)Object.assign(__cb,{tnDue,tnQs,tnAdd,tnCard,wkNow,tetTuan,tuanNgay,skGhi,skXem,skLine,skCard,parentAllPage:p=>{pvPage=p;parentAll()}});
