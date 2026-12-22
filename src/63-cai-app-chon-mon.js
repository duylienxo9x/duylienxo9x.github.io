/* ---------- nút cài app lên máy ---------- */
let instEv=null;
const isApp=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const UA=navigator.userAgent,isIOS=/iphone|ipad|ipod/i.test(UA)||(/Macintosh/.test(UA)&&'ontouchend' in document),inApp=/Zalo|FBAN|FBAV|Instagram|Line\//i.test(UA);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;renderInstall()});
window.addEventListener('appinstalled',()=>{instEv=null;renderInstall();toast('Đã cài xong! Lần sau bố mẹ mở Cú Bông từ biểu tượng 🦉 trên màn hình nhé.')});
const canInstall=()=>!isApp()&&(instEv||isIOS||inApp);
function renderInstall(){const el=$('#inst');if(!el)return;const hid=LS('shushi_inst_x',0)>Date.now();el.classList.toggle('hide',!canInstall()||hid);
 el.innerHTML='<button class="big" data-inst="1">📲 Cài Cú Bông lên máy (bố mẹ bấm)</button><button class="ghost" id="instX" aria-label="Ẩn nút cài app">✕</button>';
 $('#instX').onclick=()=>{LW('shushi_inst_x',Date.now()+7*864e5);renderInstall()}}
function doInstall(){if(isApp())return modal('<h3>Đã cài rồi 🎉</h3><p>Cú Bông đang chạy như app trên máy này.</p><button class="big" id="mOk">Đóng</button>'),$('#mOk').onclick=closeModal;
 if(instEv){const e=instEv;e.prompt();e.userChoice.then(c=>{if(c.outcome==='accepted'){instEv=null;renderInstall()}});return}
 const step=inApp?['Bấm nút <b>⋯</b> hoặc <b>⋮</b> ở góc trên bên phải.','Chọn <b>Mở bằng trình duyệt</b> (Chrome hoặc Safari).','Trong trình duyệt, bấm lại nút <b>📲 Cài Cú Bông lên máy</b>.']
  :isIOS?['Mở trang này bằng <b>Safari</b>.','Bấm nút <b>Chia sẻ</b> (hình vuông có mũi tên ⬆️) ở thanh dưới.','Kéo xuống, chọn <b>Thêm vào MH chính</b> (Add to Home Screen), rồi bấm <b>Thêm</b>.']
  :['Mở trang này bằng <b>Chrome</b> (điện thoại Android) hoặc <b>Edge / Chrome</b> (máy tính).','Bấm nút <b>⋮</b> ở góc trên bên phải.','Chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>.'];
 modal(`<h3>📲 Cài Cú Bông lên máy</h3><p>${inApp?'Bố mẹ đang mở trong Zalo/Facebook nên chưa cài được. Làm 3 bước:':'Làm 3 bước:'}</p><ol style="text-align:left;font-size:18px">${step.map(s=>'<li>'+s+'</li>').join('')}</ol><p class="note">Cài xong, máy có biểu tượng 🦉 Cú Bông. Con bấm vào là học ngay, chạy được cả khi mất mạng.</p><button class="big" id="mOk">Đã hiểu</button>`);$('#mOk').onclick=closeModal}
document.addEventListener('click',e=>{if(e.target.closest('[data-inst]'))doInstall()});

/* ---------- mở app: hỏi bé làm môn nào trước ---------- */
let askedSubj=false;
function askSubject(){
 if(askedSubj||TST||lockOn||overLimit()||role()==='parent'||$('#home').classList.contains('hide')||!$('#modal').classList.contains('hide'))return;
 if(exOn()&&!exReady){setTimeout(askSubject,400);return}
 const P=getPlan(),left=P.items.filter(x=>!x.ok);
 // Bài hôm nay là luồng mặc định; khi đã hoàn thành thì không bật hộp thoại hỏi lại.
 if(!left.length)return;
 askedSubj=true;
 const sc=(X().screen&&X().screen.v)||{},sm=scMode(sc),ids=sm==='tests'?(ALL[sc.subject||sub]||[]).filter(u=>u.test).map(u=>u.id):sm==='selected'?(sc.items||[]):[];
 const assigned=ids.map(id=>Object.values(ALL).flat().find(u=>u.id===id)).filter(u=>u&&u.test&&!done(u));
 const names=[...new Set(left.map(x=>SUBJ[x.s||subOf({id:x.u||'t'})].name))];
 const todayTxt=left.map(x=>'<li>'+esc(x.why)+'</li>').join('');
 const testHtml=assigned.length?'<section class="pcard" style="text-align:left;margin-top:12px"><h4>📝 Bài kiểm tra bố mẹ giao</h4><ul>'+assigned.map(u=>'<li><b>'+esc(u.title)+'</b> · '+esc(SUBJ[u.subject||subOf(u)].name)+'</li>').join('')+'</ul><button class="ghost" id="askTestGo">▶ Làm bài kiểm tra</button></section>':'';
 const txt=(kid?kid+' ơi, ':'Con ơi, ')+'hôm nay con còn '+left.length+' việc cần hoàn thành. Bài hôm nay là nhiệm vụ chính của con.';
 modal(`<div class="confetti">🦉</div><h3>${esc(kid?kid+' ơi!':'Con ơi!')}</h3><div style="text-align:left"><h4>📅 Bài hôm nay ${names.length?'· '+names.map(esc).join(' và '):''}</h4><p>Con còn ${left.length} việc chưa hoàn thành:</p><ol>${todayTxt}</ol><button class="big" id="askTodayGo">▶ Bắt đầu bài hôm nay</button></div>${testHtml}<div class="row"><button class="ghost" id="askHear">🔊 Nghe Cú Bông nói</button><button class="ghost" id="askLater">Để sau</button></div>`);
 $('#askHear').onclick=()=>speak(txt,'vi');$('#askLater').onclick=closeModal;speak(txt,'vi');
 $('#askTodayGo').onclick=()=>{closeModal();runPlan()};
 const tg=$('#askTestGo');if(tg)tg.onclick=()=>{const u=assigned[0];closeModal();if(u){sub=u.subject||subOf(u);DATA=ALL[sub]||[];cur=u;play(0)}};
}
