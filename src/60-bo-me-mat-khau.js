/* ---------- mật khẩu Góc bố mẹ ---------- */
const pwH=(p,salt)=>{let h1=0x811c9dc5,h2=5381;const t=salt+'|'+p;for(let r=0;r<500;r++)for(let i=0;i<t.length;i++){const c=t.charCodeAt(i)^r;h1=Math.imul(h1^c,16777619)>>>0;h2=(Math.imul(h2,33)^c)>>>0}return h1.toString(36)+h2.toString(36)};
const pwGet=()=>LS('shushi_pw',null),pwOk=p=>{const P=pwGet();return!!P&&pwH(p,P.s)===P.h};
function pwSave(p){const s=Math.random().toString(36).slice(2,10);LW('shushi_pw',{s,h:pwH(p,s),t:Date.now()})}
const pwIn=(id,ph)=>`<input id="${id}" type="password" autocomplete="off" maxlength="20" placeholder="${ph}" style="font:800 22px system-ui;width:220px;max-width:90%;text-align:center;border-radius:12px;border:2px solid var(--sky);padding:8px;margin:6px auto;display:block">`;
let pwBad=0,pwWait=0;
function mathGate(title,hard,cb){const a=hard?RN(23,79):RN(12,19),b=RN(6,9);
 modal(`<h3>${title}</h3><p class="note">${hard?'Câu hỏi dành cho người lớn: tính nhẩm hoặc đặt tính ra giấy.':'Để chắc chắn là bố mẹ, hãy tính:'}</p><p style="font-size:26px;font-weight:800">${a} × ${b} = ?</p><input id="agIn" inputmode="numeric" style="font:800 28px monospace;width:140px;text-align:center;border-radius:12px;border:2px solid var(--sky);padding:6px"><div class="row"><button class="big" id="agOk">Tiếp</button><button class="ghost" id="agX">Đóng</button></div><div class="heard" id="agM"></div>`);
 $('#agX').onclick=closeModal;const ok=()=>{+$('#agIn').value===a*b?cb():$('#agM').textContent='Chưa đúng.'};$('#agOk').onclick=ok;$('#agIn').onkeydown=e=>{if(e.key==='Enter')ok()};setTimeout(()=>{const e=$('#agIn');e&&e.focus()},50)}
function pwSet(title,note,done){
 modal(`<h3>${title}</h3><p class="note">${note}</p>${pwIn('pw1','Mật khẩu mới')}${pwIn('pw2','Nhập lại mật khẩu')}<p class="note" style="margin:4px 0">Từ 4 ký tự trở lên, chữ hoặc số. Bố mẹ nhớ giữ kín, đừng cho con thấy.</p><div class="row"><button class="big" id="pwOk">Lưu mật khẩu</button><button class="ghost" id="pwX">Đóng</button></div><div class="heard" id="pwM"></div>`);
 $('#pwX').onclick=closeModal;const go=()=>{const a=$('#pw1').value,b=$('#pw2').value;if(a.trim().length<4)return $('#pwM').textContent='Mật khẩu cần ít nhất 4 ký tự.';if(a!==b)return $('#pwM').textContent='Hai lần nhập chưa giống nhau.';pwSave(a);pwBad=0;toast('Đã lưu mật khẩu Góc bố mẹ.');done()};
 $('#pwOk').onclick=go;$('#pw2').onkeydown=e=>{if(e.key==='Enter')go()};$('#pw1').onkeydown=e=>{if(e.key==='Enter')$('#pw2').focus()};setTimeout(()=>{const e=$('#pw1');e&&e.focus()},50)}
function pwForgot(cb){mathGate('Quên mật khẩu',1,()=>pwSet('Đặt mật khẩu mới','Mật khẩu cũ sẽ bị thay bằng mật khẩu mới.',cb))}
function adultGate(cb){if(role()==='parent')return cb();
 if(!pwGet())return mathGate('Dành cho bố mẹ',0,()=>pwSet('Đặt mật khẩu Góc bố mẹ','Từ nay vào Góc bố mẹ bằng mật khẩu này thay cho phép tính.',cb));
 modal(`<h3>Dành cho bố mẹ</h3><p class="note">Nhập mật khẩu Góc bố mẹ</p>${pwIn('agIn','Mật khẩu')}<div class="row"><button class="big" id="agOk">Vào</button><button class="ghost" id="agX">Đóng</button></div><div class="heard" id="agM"></div><p><button class="ghost" id="agF" style="font-size:15px">Quên mật khẩu?</button></p>`);
 $('#agX').onclick=closeModal;$('#agF').onclick=()=>pwForgot(cb);
 const ok=()=>{const w=Math.ceil((pwWait-Date.now())/1e3);if(w>0)return $('#agM').textContent='Sai nhiều lần. Chờ '+w+' giây rồi thử lại.';
  if(pwOk($('#agIn').value)){pwBad=0;return cb()}$('#agIn').value='';pwBad++;if(pwBad>=5){pwBad=0;pwWait=Date.now()+30e3;$('#agM').textContent='Sai 5 lần. Chờ 30 giây rồi thử lại.'}else $('#agM').textContent='Chưa đúng mật khẩu.'};
 $('#agOk').onclick=ok;$('#agIn').onkeydown=e=>{if(e.key==='Enter')ok()};setTimeout(()=>{const e=$('#agIn');e&&e.focus()},50)}
