/* ---------- giờ học mỗi ngày (nhắc, khoá) & huy hiệu theo khung điểm ---------- */
const TL=()=>Object.assign({r:30,l:45},X().tl&&X().tl.v);/* bố mẹ chỉnh trong Góc bố mẹ: r = nhắc nghỉ (phút), l = khoá (phút, 0 = không khoá) */
let lastAct=Date.now(),lastTick=Date.now(),lockOn=false,ACC=null;
['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{lastAct=Date.now()},{passive:true,capture:true}));
function dayMin(){const d=dayStr(),M=LS('shushi_mins',{});return M&&M.d===d?M:{d,s:0}}
const minsToday=()=>Math.floor(dayMin().s/60);
function extraToday(){const u=X().ul&&X().ul.v;return u&&u.d===dayStr()?+u.m||0:0}
function lockAt(){const l=+TL().l;return l>0?l+extraToday():0}
const overLimit=()=>role()!=='parent'&&(!TST||__cb.tl)&&lockAt()>0&&minsToday()>=lockAt();
function tickTime(){const now=Date.now(),dt=Math.min(15,(now-lastTick)/1e3);lastTick=now;if(role()==='parent'||TST&&!__cb.tl)return;
 const M=dayMin(),r=X().mins&&X().mins.v;if(r&&r.d===M.d&&+r.s>M.s)M.s=+r.s;/* máy khác của bé đã học: cộng dồn */
 if(!document.hidden&&!lockOn&&now-lastAct<12e4)M.s+=dt;/* chỉ đếm khi bé đang dùng (có chạm trong 2 phút) */
 const m=M.s/60,T=TL(),L=lockAt(),free=$('#modal').classList.contains('hide');
 if(T.r>0&&m>=T.r&&M.w!==1&&(!L||m<L)&&free&&!lockOn){M.w=1;remind(L?Math.max(1,Math.ceil(L-m)):0)}
 LW('shushi_mins',M);const x=X();if(!x.mins||now-(+x.mins.t||0)>6e4||x.mins.v.d!==M.d){x.mins={v:{d:M.d,s:Math.round(M.s)},t:now};LW('shushi_x',x)}
 $('#timer').textContent='⏱ '+Math.floor(m)+(L?'/'+L:'')+' phút';
 if(L&&m>=L){if($('#playView').classList.contains('hide')||m>=L+(dangDe()?75:5)&&(free||now-lastAct>6e4)){if(!lockOn||($('#lock')&&$('#lock').style.display==='none'&&free))showLock()}}
 else if(lockOn)hideLock()}
function remind(left){micStop();const t=(kid?kid+' ơi, con':'Con')+' học được '+TL().r+' phút rồi, giỏi quá! Mình nghỉ mắt một chút nhé: nhìn ra xa, chớp mắt, đứng dậy vươn vai.'+(left?' Hôm nay con còn khoảng '+left+' phút học nữa.':'');
 modal(`<div class="confetti">🦉</div><h3>Nghỉ mắt một chút nhé!</h3><p style="font-size:20px">${esc(t)}</p><div class="row"><button class="ghost" id="mSay">🔊 Nghe lại</button><button class="big" id="mOk">Vâng ạ</button></div>`);
 $('#mOk').onclick=closeModal;$('#mSay').onclick=()=>speak(t,'vi');speak(t,'vi')}
function showLock(){lockOn=true;micStop();gaDung();let d=$('#lock');if(!d){d=document.createElement('div');d.id='lock';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');document.body.appendChild(d)}
 const m=minsToday(),t='Hôm nay '+(kid?kid:'con')+' đã học '+m+' phút rồi. Con học chăm lắm! Mắt con cần nghỉ ngơi. Cú Bông cũng đi nghỉ đây, ngày mai mình học tiếp nhé!';
 d.innerHTML=`<div class="lockbox"><div style="font-size:84px;line-height:1">🌙🦉</div><h2>Hôm nay con học đủ rồi!</h2><p>${esc(t)}</p><p style="font-size:18px">⭐ Hôm nay con có thêm <b>${todayStars()}</b> ngôi sao.</p><div class="row"><button class="big" id="lkSay">🔊 Nghe Cú Bông</button></div><div class="row"><button class="ghost" id="lkPar">👨‍👩‍👧 Bố mẹ mở thêm giờ</button></div></div>`;
 d.style.display='grid';try{speechSynthesis.cancel()}catch(e){}
 $('#lkSay').onclick=()=>speak(t,'vi');$('#lkPar').onclick=()=>{d.style.display='none';adultGate(unlockMenu)};speak(t,'vi')}
function hideLock(){lockOn=false;const d=$('#lock');if(d)d.style.display='none'}
function unlockMenu(){const m=minsToday();modal(`<h3>Mở thêm giờ hôm nay</h3><p>Hôm nay con đã học ${m} phút (giới hạn ${lockAt()} phút).</p><div class="row">${[10,15,30].map(n=>`<button class="big" data-ul="${n}">+${n} phút</button>`).join('')}</div><div class="row"><button class="ghost" id="ulX">Thôi, để con nghỉ</button></div>`);
 $('#modalBox').querySelectorAll('[data-ul]').forEach(b=>b.onclick=()=>{const n=+b.dataset.ul,base=Math.max(0,m-(+TL().l||0));setX('ul',{d:dayStr(),m:base+n});closeModal();hideLock();tickTime();toast('Đã mở thêm '+n+' phút cho hôm nay.')});
 $('#ulX').onclick=()=>{closeModal();showLock()}}
function todayStars(){const S=LS('shushi_dst',{});return S.d===dayStr()?S.n||0:0}
function starToday(){const d=dayStr(),S=LS('shushi_dst',{});LW('shushi_dst',{d,n:(S.d===d?S.n||0:0)+1})}
setInterval(tickTime,5000);

/* huy hiệu: mỗi chặng có câu hỏi được chấm thang 10 (đúng ngay lần đầu, bài kiểm tra dùng điểm thật).
   Đếm số bài (chặng) đạt từng khung; đủ mốc thì nhận huy hiệu và sao thưởng. Điểm tốt nhất của mỗi chặng được giữ. */
const BANDS=[{k:'g',n:'Giỏi',ic:'🥈',lo:7,lab:'7–8 điểm',st:2,c:'#4a90d9'},{k:'x',n:'Xuất sắc',ic:'🥇',lo:9,lab:'9–10 điểm',st:3,c:'#f0a020'}];
const BMS=[1,3,5,10,15,20,30,40,50,75,100];
const LVL=[[0,'Cú non','🥚'],[5,'Cú tập bay','🐣'],[15,'Cú chăm học','🦉'],[30,'Cú giỏi giang','📚'],[50,'Cú thông thái','🎓'],[80,'Cú siêu sao','🌟'],[120,'Cú vô địch','🏆']];
function bAll(){const B=Object.assign({},LS('shushi_bdg',{})),r=X().bd&&X().bd.v||{},S=scoresOf();
 for(const k in r)B[k]=Math.max(B[k]||0,+r[k]||0);
 for(const id in S){const k=id+':0';B[k]=Math.max(B[k]||0,+S[id]||0)}/* điểm bài kiểm tra đã có */
 return B}
function bCount(B){const c={g:0,x:0};Object.values(B).forEach(s=>{if(s>=9)c.x++;else if(s>=7)c.g++});return c}
function bEarned(){const E=new Set(LS('shushi_bdgw',[])),c=bCount(bAll());BANDS.forEach(b=>BMS.forEach(n=>{if(c[b.k]>=n)E.add(b.k+n)}));return E}
const bBonus=()=>[...bEarned()].reduce((t,k)=>t+(BANDS.find(b=>b.k===k[0])||{st:0}).st,0);
const bPts=()=>{const c=bCount(bAll());return c.g+2*c.x};
function bLevel(p){p=p==null?bPts():p;let i=0;LVL.forEach((l,j)=>{if(p>=l[0])i=j});return{i,n:LVL[i][1],ic:LVL[i][2],p,nx:LVL[i+1]?LVL[i+1][0]:null,lo:LVL[i][0]}}
function bRecord(k,s){if(role()==='parent')return null;const before=bEarned(),lv0=bLevel().i,B=LS('shushi_bdg',{});
 if(s>(B[k]||0)){B[k]=s;LW('shushi_bdg',B);const x=X();x.bd={v:bAll(),t:Date.now()};LW('shushi_x',x)}
 const E=bEarned(),nw=[...E].filter(e=>!before.has(e));LW('shushi_bdgw',[...E]);
 return{s,nw:nw.map(e=>({b:BANDS.find(b=>b.k===e[0]),n:+e.slice(1)})),up:bLevel().i>lv0?bLevel():null}}
function minsShown(){const r=X().mins&&X().mins.v,d=dayStr();return Math.max(role()==='parent'?0:minsToday(),r&&r.d===d?Math.floor(r.s/60):0)}
const tlSum=()=>{const T=TL();return (+T.r?'Nhắc '+(+T.r)+' phút':'Không nhắc')+', '+(+T.l?'khoá '+(+T.l)+' phút':'không khoá')};
function timeCard(){const T=TL(),L=lockAt(),o=(a,v,f)=>(a.includes(+v)?a:a.concat(+v).sort((x,y)=>x-y)).map(n=>`<option value="${n}" ${n==v?'selected':''}>${f(n)}</option>`).join('');
 return `<div class="pcard"><h4>⏰ Giờ học mỗi ngày</h4><p style="margin:0 0 6px">Hôm nay con đã học <b>${minsShown()}</b> phút${L?' / '+L+' phút'+(extraToday()?' (đã mở thêm '+extraToday()+' phút)':''):''}. Chỉ đếm lúc con đang dùng app.</p>
 <div class="row" style="justify-content:flex-start"><label>Nhắc nghỉ mắt sau <select id="tlR" style="font:inherit">${o([0,15,20,25,30,40],T.r,n=>n?n+' phút':'Không nhắc')}</select></label> <label>Khoá app sau <select id="tlL" style="font:inherit">${o([0,30,40,45,60,75,90],T.l,n=>n?n+' phút':'Không khoá')}</select></label></div>
 <div class="row" style="justify-content:flex-start"><button class="ghost" id="tlMore">+15 phút hôm nay</button></div><div class="heard" id="tlMsg" role="status">Đổi là tự lưu.</div><p class="note" style="margin:0">Hết giờ, Cú Bông nói lời chào và khoá app đến hôm sau. Nếu con đang làm dở một chặng thì được làm nốt (tối đa 5 phút), đang làm đề kiểm tra thì chờ con xong đề. Bố mẹ mở thêm bằng nút “Bố mẹ mở thêm giờ” trên màn khoá. Cài đặt tự đồng bộ sang máy con nếu dùng mã gia đình.</p></div>`}
function more15(){const m=minsShown(),base=Math.max(0,m-(+TL().l||0));setX('ul',{d:dayStr(),m:Math.max(extraToday(),base)+15});hideLock();tickTime()}
function timeOn(){if(!$('#tlR'))return;const sv=(k,e)=>{setX('tl',Object.assign(TL(),{[k]:+e.target.value}));$('#tlMsg').textContent='Đã tự lưu ✓ '+tlSum()+'.';const m=$('#tlSum');if(m)m.textContent=tlSum();tickTime()};$('#tlR').onchange=e=>sv('r',e);$('#tlL').onchange=e=>sv('l',e);
 $('#tlMore').onclick=()=>{more15();$('#tlMsg').textContent='Đã mở thêm 15 phút cho hôm nay ✓'}}
function bNote(R){if(!R)return '';const bd=R.s>=9?BANDS[1]:R.s>=7?BANDS[0]:null;
 return `<div class="bnote">Chặng này con được <b>${vn(R.s)}</b> điểm ${bd?bd.ic:''}${R.nw.map(x=>`<div class="bnew">🎖️ Huy hiệu mới: <b>${x.b.ic} ${x.b.n} ${x.n} bài</b> · +${x.b.st} ⭐</div>`).join('')}${R.up?`<div class="bnew">${R.up.ic} Con lên cấp <b>${esc(R.up.n)}</b>!</div>`:''}</div>`}
function bSay(R){if(!R||!(R.nw.length||R.up))return '';return (R.nw.length?' Con nhận huy hiệu mới!':'')+(R.up?' Con lên cấp '+R.up.n+'!':'')}
function badgeCard(L,c,E){return `<div class="pcard" style="text-align:center"><div style="font-size:56px;line-height:1.1">${L.ic}</div><h4 style="margin:4px 0">Cấp ${L.i+1}: ${esc(L.n)}</h4>${L.nx!=null?`<div class="meter"><i style="width:${Math.round((L.p-L.lo)/(L.nx-L.lo)*100)}%"></i></div><p class="note" style="margin:4px 0">${L.p}/${L.nx} điểm cấp độ. Còn ${L.nx-L.p} điểm nữa lên cấp ${esc(LVL[L.i+1][1])}.</p>`:'<p class="note">Cấp cao nhất rồi!</p>'}
 <p style="margin:6px 0">${BANDS.map(b=>`${b.ic} ${b.n} (${b.lab}): <b>${c[b.k]}</b> bài`).join(' · ')}</p></div>
 ${BANDS.map(b=>`<h4 style="text-align:left;margin:10px 0 4px">${b.ic} ${b.n} · ${b.lab} · mỗi huy hiệu +${b.st} ⭐</h4><div class="bgrid">${BMS.map(n=>{const g=E.has(b.k+n);return `<div class="bdg ${g?'got':''}" style="--bc:${b.c}"><span>${g?b.ic:'🔒'}</span><b>${n} bài</b>${g?'':`<small>còn ${n-c[b.k]}</small>`}</div>`}).join('')}</div>`).join('')}`}
function badges(){const L=bLevel(),c=bCount(bAll()),E=bEarned(),t='Con đang ở cấp '+L.n+'. Mỗi chặng con làm đúng nhiều được 7 hoặc 8 điểm là bài Giỏi, 9 hoặc 10 điểm là bài Xuất sắc. Đủ số bài thì con nhận huy hiệu và sao thưởng.';
 modal(`<h3>🎖️ Huy hiệu của ${esc(kid||'con')}</h3>${badgeCard(L,c,E)}<p class="note">Mỗi chặng có câu hỏi được chấm thang 10 điểm (tính câu đúng ngay lần đầu; bài kiểm tra tính điểm thật). Làm lại được điểm cao hơn thì tính điểm cao hơn. Huy hiệu đã nhận thì giữ mãi.</p><div class="row"><button class="ghost" id="mSay">🔊 Nghe</button><button class="big" id="mOk">Đóng</button></div>`);
 $('#mOk').onclick=closeModal;$('#mSay').onclick=()=>speak(t,'vi')}

