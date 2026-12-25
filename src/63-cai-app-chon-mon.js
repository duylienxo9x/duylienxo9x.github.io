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

/* ---------- mở app: con còn mấy việc, việc nào nên làm trước (25c) ----------
   Không còn bảng che màn hình: lời nhắn nằm ở đầu trang (#hello, #nhacT), nút 🔊 đọc lại, tay chỉ (src/90) chỉ vào việc nên làm. */
function viecCon(){const sc=(X().screen&&X().screen.v)||{},m=scMode(sc);
 if(m==='selected'){const L=gvUT(gvList(sc));return{n:L.length,ten:L[0]?gvName(L[0]):''}}
 if(m==='tests'){const L=(ALL[sc.subject||sub]||[]).filter(u=>u.test&&!done(u));return{n:L.length,ten:L[0]?L[0].title:''}}
 if(sc.today===false&&!gvList(sc).some(x=>!x.ok&&(x.u||x.v)))return{n:0,ten:''};
 const L=getPlan().items.filter(x=>!x.ok),t=L.find(x=>!PSKIP[planKey(x)]&&!(x.ex&&uById(x.u)&&!exFit(uById(x.u)))&&!(x.kt&&!ktFit()))||L[0];return{n:L.length,ten:t?t.why.replace(/^🎯 Bố mẹ giao: |^\S+ /u,''):''}}
const viecNoi=n=>(n>15?'Con còn nhiều việc hôm nay.':'Con còn '+n+' việc hôm nay.')+' Con bấm vào chỗ có ngón tay chỉ để làm trước nhé!';/* có ghi âm sẵn, đổi chữ thì phải tạo lại file */
let nhacN=0,nhacRun=0;const hiLai=()=>DATA.length?nhacDraw():hi();/* đổi tên con: vẽ lại cả lời nhắn */
function nhacDraw(){const h=$('#hello'),t=$('#nhacT'),b=$('#nhacDoc');if(role()==='parent'){nhacN=0;t.classList.add('hide');b.classList.add('hide');return hi()}
 const v=viecCon();nhacN=v.n;t.classList.toggle('hide',!v.n);b.classList.toggle('hide',!v.n);if(!v.n)return hi();
 h.textContent=(kid?kid+' ơi, con':'Con')+' còn '+v.n+' việc!';t.textContent='👉 Làm trước: '+v.ten}
$('#nhacDoc').onclick=()=>speak(viecNoi(nhacN),'vi');
let askedSubj=false;
function askSubject(){
 if(askedSubj||TST&&!__cb.mo||lockOn||overLimit()||role()==='parent'||$('#home').classList.contains('hide')||!$('#modal').classList.contains('hide'))return;
 if(exOn()&&!exReady){setTimeout(askSubject,400);return}
 if(!nhacN)return;askedSubj=true;
 /* trình duyệt chưa cho phát tiếng khi con chưa chạm: tay chỉ sẽ nói sau lần chạm đầu; đọc được rồi thì tay chỉ không nói lặp */
 nhacRun=1;speak(viecNoi(nhacN),'vi').then(r=>{nhacRun=0;if(r)fgHome=1});
}
