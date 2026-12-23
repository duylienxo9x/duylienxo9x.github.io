/* ---------- âm thanh ---------- */
let ac=null;
function beep(ok){if(!ok)return;/* 19j: sai không phát âm chê */try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const notes=ok?[660,880,1100]:[300,220];notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.type='triangle';g.gain.setValueAtTime(.18,ac.currentTime+i*.12);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+i*.12+.25);o.connect(g).connect(ac.destination);o.start(ac.currentTime+i*.12);o.stop(ac.currentTime+i*.12+.3)})}catch(e){}}
/* Giọng khen tiếng Việt ghi âm sẵn (audio/vi): máy không có giọng Việt (Chrome trên Windows) vẫn nghe được "Đúng rồi!" */
const PRZ=['dung-roi','dung-roi','dung-roi-gioi-lam','dung-roi-tuyet-voi','dung-roi-gioi-qua'];let przEl=null,przP=null,przT=0;
function praise(f){if(LS('shushi_prz',1)===0)return;przT=Date.now();try{if(przEl){przEl.onended=przEl.onerror=null;przEl.pause()}const a=przEl=new Audio('audio/vi/'+(f||PRZ[Math.floor(Math.random()*PRZ.length)])+'.mp3');
 przP=new Promise(r=>{a.onended=a.onerror=()=>r();setTimeout(r,2600);a.play().catch(()=>r())})}catch(e){przP=null}}
function yes(f){beep(true)}
let lastU=null,voices=[],speechSeq=0;
function stopSpeech(){
 speechSeq++;
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
 [audEl,przEl].forEach(a=>{if(a)try{a.onended=a.onerror=null;a.pause();a.currentTime=0}catch(e){}});
 try{if(ttsApi&&typeof ttsApi.stop==='function')ttsApi.stop();else if(ttsApi&&typeof ttsApi.cancel==='function')ttsApi.cancel()}catch(e){}
 return speechSeq;
}
function loadVoices(){try{voices=speechSynthesis.getVoices()||[]}catch(e){}}
const mute=l=>!ttsApi&&!(window.speechSynthesis&&voices.some(v=>v.lang.toLowerCase().startsWith(l)));
try{loadVoices();speechSynthesis.onvoiceschanged=loadVoices}catch(e){}
const VPREF={en:/natural|neural|online|google us english|google uk english|samantha|aria|jenny|ava|allison|libby|sonia|guy|daniel|karen/i,vi:/natural|online|hoaimy|namminh|google|linh/i};
function pickVoice(code){const n=v=>v.lang.replace('_','-').toLowerCase(),c=code.toLowerCase(),k=c.slice(0,2);let sv='';try{sv=CB.get('shushi_v_'+k)||''}catch(e){}
 const L=voices.filter(v=>n(v).startsWith(k));if(!L.length)return null;const f=L.find(v=>v.name===sv);if(f)return f;
 const sc=v=>(VPREF[k]&&VPREF[k].test(v.name)?4:0)+(n(v)===c?2:0)+(v.localService?0:1);return L.slice().sort((a,b)=>sc(b)-sc(a))[0]}
function toast(t){toast.s=toast.s||{};if(toast.s[t])return;toast.s[t]=1;let d=document.getElementById('toast');if(!d){d=document.createElement('div');d.id='toast';d.onclick=()=>d.style.display='none';d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;background:#1d2a4d;color:#fff;padding:12px 16px;border-radius:16px;font-size:16px;z-index:20;text-align:center';document.body.appendChild(d)}d.textContent=t;d.style.display='block';clearTimeout(d._t);d._t=setTimeout(()=>d.style.display='none',5000)}
/* Chrome trên Windows không có giọng Việt: hiện nút mở app bằng Edge (Edge có giọng Việt) */
function edgeTip(){if(!/Windows/.test(navigator.userAgent)||/Edg\//.test(navigator.userAgent))return false;if(document.getElementById('edgeTip'))return true;
 const d=document.createElement('div');d.id='edgeTip';d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;background:#1d2a4d;color:#fff;padding:14px 16px;border-radius:16px;font-size:17px;z-index:21;text-align:center;box-shadow:0 6px 20px #0005';
 d.innerHTML='Trình duyệt này chưa có giọng đọc tiếng Việt nên Cú Bông chưa đọc được. Mở bằng Microsoft Edge để nghe tiếng Việt nhé.<div class="row" style="justify-content:center;margin-top:10px;gap:10px"><a class="big" id="edgeGo" href="microsoft-edge:'+location.href.split('#')[0].split('?')[0]+'" style="text-decoration:none;display:inline-block;padding:12px 20px;border-radius:16px">🔊 Mở bằng Edge</a><button class="ghost" id="edgeNo" style="background:#ffffff26;color:#fff">Để sau</button></div>';
 document.body.appendChild(d);d.querySelector('#edgeNo').onclick=()=>d.remove();return true}
/* trả true khi đọc xong, false khi máy không đọc được. nhanh=1: có mẩu ghi âm thay thế nên không báo lỗi, không chờ lâu */
function synth(text,lang,run,nhanh){return new Promise(r=>{try{const s=window.speechSynthesis;if(!s||run!==speechSeq)return r(false);
 const code=lang==='vi'?'vi-VN':'en-US',u=new SpeechSynthesisUtterance(text);u.lang=code;u.rate=lang==='vi'?.88:.8;u.volume=1;
 if(!voices.length)loadVoices();const v=pickVoice(code);if(v)u.voice=v;
 if(!v&&voices.length&&lang==='vi'){if(edgeTip())return r(false);toast('Máy này chưa có giọng đọc tiếng Việt nên Cú Bông không đọc đề được. Máy tính: dùng trình duyệt Microsoft Edge (có sẵn giọng Việt) hoặc cài giọng tiếng Việt trong Windows. Điện thoại: tải giọng Tiếng Việt trong Dịch vụ lời nói của Google.');return r(false)}
 let ended=false,started=false;const done=v=>{if(ended)return;ended=true;r(v===true)};
 u.onstart=()=>{started=true};u.onend=()=>done(true);u.onerror=()=>done(false);lastU=u;
 const bo=()=>{if(ended)return;if(run===speechSeq)try{s.cancel()}catch(e){}done(started)};
 if(nhanh)setTimeout(()=>{if(!started)bo()},3500);setTimeout(bo,8000+text.split(/\s+/).length*900);
 setTimeout(()=>{if(run!==speechSeq)return done();try{s.resume();s.speak(u)}catch(e){done()}},30);
 setTimeout(()=>{if(run===speechSeq&&!ended&&!started&&!s.speaking){toast(lang==='vi'?'Máy chưa đọc được tiếng Việt.':'Máy chưa phát được giọng đọc. Bố mẹ vào Cài đặt > Chuyển văn bản thành giọng nói, chọn "Dịch vụ lời nói của Google" và tải giọng Tiếng Anh nhé.');done()}},5000)
}catch(e){r(false)}})}
/* Tiếng Anh: ưu tiên file ghi âm sẵn (audio/en, giọng AI Kokoro), thiếu thì dùng giọng của máy */
let AUD=null,audEl=null;fetch('audio/en/index.json').then(r=>r.json()).then(j=>{AUD=j}).catch(()=>{});let VIA=null;fetch('audio/vi/index.json').then(r=>r.json()).then(j=>{VIA=j}).catch(()=>{});let VIM=null;fetch('audio/vi/manh.json').then(r=>r.json()).then(j=>{VIM=j}).catch(()=>{});
const akey=t=>String(t).replace(/’/g,"'").trim().replace(/[.!?]+$/,'').trim().replace(/\s+/g,' ').toLowerCase();
function audParts(text){if(!AUD||LS('shushi_rec',1)===0)return null;const k=akey(text);if(AUD[k])return [AUD[k]];
 let P=k.split(/\s*\.\.\.\s*|\.\s+/).map(akey).filter(Boolean).flatMap(x=>AUD[x]?[x]:x.split(/,\s+/).map(akey));if(P.length<2&&/^([a-z] )+[a-z]$/.test(k))P=k.split(' ');
 return P.length>1&&P.every(x=>AUD[x])?P.map(x=>AUD[x]):null}
/* du=1: phải phát đủ mọi file mới tính là đọc xong */
function playAud(files,rate,run,base='audio/en/',du){return new Promise(res=>{let n=0,ended=false;const done=v=>{if(ended)return;ended=true;res(v)};
 const a=audEl=new Audio();const nx=()=>{if(run!==speechSeq||a!==audEl)return done(false);if(n>=files.length)return done(true);a.src=base+files[n++];a.playbackRate=rate;a.play().catch(()=>done(!du&&n>1))};
 a.onended=()=>{if(run!==speechSeq)return done(false);setTimeout(nx,files.length>1?180:0)};a.onerror=()=>done(!du&&n>1);nx()})}
/* Chuyển ký hiệu phép tính thành lời trước khi đưa cho TTS tiếng Việt.
   Nhiều giọng đọc bỏ qua ký hiệu +, −, ×, ÷ và = nếu gửi nguyên văn. */
function mathSpeechText(text){
 let s=String(text==null?'':text);
 /* (?=\d): giữ số sau lại để đọc đủ chuỗi "7 + 3 + 2". "Bước 1: 37" là dấu hai chấm của câu, không phải phép chia. */
 s=s.replace(/(\d+)\s*[+＋]\s*(?=\d)/g,'$1 cộng ')
  .replace(/(\d+)\s*[−-]\s*(?=\d)/g,'$1 trừ ')
  .replace(/(\d+)\s*[×xX*]\s*(?=\d)/g,'$1 nhân ')
  .replace(/(\d+)(?:\s*÷\s*|\s+:\s+|:)(?=\d)/g,'$1 chia ')
  .replace(/(\d+)\s*[=＝]\s*(?=\d)/g,'$1 bằng ')
  .replace(/\s*→\s*/g,', ').replace(/[“”✓]/g,'');
 return s.replace(/\s+/g,' ').trim();
}
/* ---------- đọc lời giải bằng mẩu ghi âm sẵn (22w): máy không có giọng Việt vẫn nghe được từng bước ----------
   audio/vi/manh.json: {cụm từ: file}. Số 0-100 và "một trăm".."chín trăm" có mẩu riêng, ghép thành mọi số tới 1000.
   Thêm cụm từ mới: tests/build-manh-vi.js */
const viSo=n=>{if(n>1000)return null;if(n<=100||n===1000)return[String(n)];const r=n%100;return[String(n-r)].concat(r?r<10?['linh',String(r)]:[String(r)]:[])};
/* đổi câu thành danh sách từ; '' là chỗ nghỉ */
function viTu(text){const D={cm:'xăng-ti-mét',dm:'đề-xi-mét',km:'ki-lô-mét',kg:'ki-lô-gam',m:'mét',l:'lít','+':'cộng','−':'trừ','-':'trừ','×':'nhân','=':'bằng','>':'lớn hơn','<':'bé hơn','⬜':'ô trống','✓':''};
 return mathSpeechText(text).normalize('NFC').replace(/(\d),(\d+)(?= điểm)/g,'$1 phẩy $2').replace(/(\d)\/(?=\d)/g,'$1 trên ').replace(/\p{Extended_Pictographic}|\uFE0F/gu,x=>x==='✓'?x:' ').replace(/[“”"'‘’*]/g,'').replace(/[+×=<>⬜✓]/g,' $& ').replace(/[.,;:!?()…·\[\]/–—]+/g,' | ').split(/\s+/).filter(Boolean)
  .flatMap((w,k,A)=>{if(w==='|')return[''];if(/^\d+$/.test(w)&&w.length<5){const n=viSo(+w);return n||[w]}
   const c=w.toLowerCase();if((c==='m'||c==='l')&&(w!==c||!/^\d+$/.test(A[k-1]||'')&&!/^(mấy|nhiêu|là)$/.test(A[k-1]||'')))return[c];return(D[c]??c).split(' ')})}
/* ghép câu từ các mẩu dài nhất có thể; thiếu một từ thì trả null để dùng cách khác */
function viManh(text,M=VIM){if(!M)return null;const W=viTu(text),R=[];
 for(let k=0;k<W.length;){if(!W[k]){if(R.length&&R[R.length-1])R.push('');k++;continue}
  let n=W.indexOf('',k);n=Math.min(n<0?W.length:n,k+24);while(n>k&&!M[W.slice(k,n).join(' ')])n--;if(n===k)return null;R.push(M[W.slice(k,n).join(' ')]);k=n}
 while(R.length&&!R[R.length-1])R.pop();return R.length?R:null}
function playManh(files,run){return new Promise(res=>{const A=[];let n=0;const nap=k=>{if(k<files.length&&files[k]&&!A[k]){const a=A[k]=new Audio('audio/vi/m/'+files[k]);a.preload='auto';a.playbackRate=1.1}};
 const nx=()=>{if(run!==speechSeq)return res(false);if(n>=files.length)return res(true);for(let j=0;j<5;j++)nap(n+j);const a=A[n];if(!files[n++])return setTimeout(nx,240);
  audEl=a;a.onended=nx;a.onerror=()=>res(false);a.play().catch(()=>res(false))};nx()})}
/* câu dài chia đoạn ngắn: giọng máy của Chrome tự tắt giữa chừng khi một đoạn đọc quá khoảng 15 giây */
function viDoan(t){const S=(String(t).match(/[^.!?…\n]+[.!?…\n]*/g)||[]).map(x=>x.trim()).filter(x=>/[\p{L}\d]/u.test(x)),R=[];
 S.forEach(x=>{const k=R.length-1;if(k>=0&&R[k].length+x.length<130)R[k]+=' '+x;else R.push(x)});return R}
/* cả câu đã ghi sẵn: chia câu, mỗi câu lấy file audio/vi; câu tiếng Anh nằm trong lời tiếng Việt lấy audio/en; "Đáp án đúng là: ..." tách ở dấu hai chấm. Thiếu một câu thì trả null */
const viCau=t=>(String(t).match(/[^.!?…\n]+[.!?…\n]*/g)||[]).map(x=>x.replace(/[“”"]/g,'').trim()).filter(x=>/[\p{L}\d]/u.test(x));
const viFile=d=>{const k=akey(d),f=VIA&&(VIA[k]||VIA[akey(mathSpeechText(d))]);return f?'audio/vi/'+f:AUD&&(k.length>2||k==='ox')&&/^[\x20-\x7e]+$/.test(k)&&AUD[k]?'audio/en/'+AUD[k]:null};
function viGhi(text){const U=viCau(text).flatMap(d=>viFile(d)?[d]:d.split(/:\s+/)),R=[];
 for(let k=0;k<U.length;){let n=Math.min(4,U.length-k),f;while(n&&!(f=viFile(U.slice(k,k+n).join(' '))))n--;if(!n)return null;R.push(f);k+=n}return R.length?R:null}
let viHong=false;/* giọng Việt của máy không chạy được: lần sau dùng luôn mẩu ghi âm */
async function speakVi(text,run){const co=!voices.length||!!pickVoice('vi-VN'),rec=LS('shushi_rec',1)!==0;
 for(const d of viDoan(text)){if(run!==speechSeq)return false;const M=rec?viManh(d):null;
  if(!M&&rec&&(!window.speechSynthesis||!co||viHong)){/* máy không có giọng Việt: đọc từng câu bằng bản ghi cả câu hoặc mẩu ghép */const C=viCau(d).map(c=>({f:viGhi(c),m:viManh(c)}));
   if(C.length&&C.every(c=>c.f||c.m)){let het=true;for(const c of C){if(run!==speechSeq)return false;if(!(c.f&&await playAud(c.f,1,run,'',1)||c.m&&await playManh(c.m,run)))het=false}if(het)continue;return false}}
  if(M&&(!window.speechSynthesis||!co||viHong)&&await playManh(M,run))continue;if(run!==speechSeq)return false;
  if(await synth(mathSpeechText(d),'vi',run,!!M))continue;if(run!==speechSeq)return false;
  if(M&&!viHong){viHong=true;if(await playManh(M,run))continue}return false}
 return true}
/* trả true khi đã đọc xong thật; đang đọc hay không thì hỏi dangDoc() */
let docRun=0;const dangDoc=()=>docRun>0&&docRun===speechSeq;
async function speak(text,lang='en'){const run=docRun=stopSpeech();try{const r=await speakRun(text,lang,run);if(r===false&&run===speechSeq)skGhi('a',lang==='vi'?'Tiếng Việt':'Tiếng Anh');return r}finally{if(docRun===run)docRun=0}}
async function speakRun(text,lang,run){
 const spoken=lang==='vi'?mathSpeechText(text):String(text);
 if(lang==='vi'&&VIA&&LS('shushi_rec',1)!==0){const f=VIA[akey(text)]||VIA[akey(spoken)];if(f&&await playAud([f],1,run,'audio/vi/'))return true;if(run!==speechSeq)return;const C=viGhi(text);if(C&&await playAud(C,1,run,'',1))return true}
 if(run!==speechSeq)return;
 if(lang==='en'){const ch=/\.\.\./.test(text),f=audParts(text),c=!f&&ch?audParts(text.replace(/\s*\.\.\.\s*/g,' ')):null;/* nghe chậm: thiếu file từng từ thì phát chậm file cả câu */if(TST&&!f&&!c)(__cb.miss=__cb.miss||[]).push(String(text));if((f||c)&&await playAud(f||c,c?.65:ch?.75:1,run))return true}
 if(run!==speechSeq)return;
 if(ttsApi&&(typeof ttsApi.stop==='function'||typeof ttsApi.cancel==='function')){try{await ttsApi.speak(spoken,{language:lang==='vi'?'vi':'en',rate:lang==='vi'?.88:.8,voice:'airy'});return true}catch(e){if(e&&e.code==='not_granted')ttsApi=null}}
 if(run===speechSeq)return lang==='vi'?speakVi(text,run):synth(spoken,lang,run);
}
/* sang câu tiếp sau khi trả lời: chờ ít nhất min ms, và chờ Cú Bông đọc xong (tối đa 9 giây) để lời đọc không bị cắt ngang. Con rời màn thì thôi */
function doiDoc(min,fn){const t0=Date.now(),e=$('#fb'),k=()=>{if(!e||!e.isConnected||$('#playView').classList.contains('hide'))return;if(!$('#modal').classList.contains('hide'))return setTimeout(k,300);if((!TST||__cb.doi)&&dangDoc()&&Date.now()-t0<9000)return setTimeout(k,120);fn()};setTimeout(k,min)}
const norm=s=>s.toLowerCase().replace(/[^a-z' ]/g,' ').replace(/\s+/g,' ').trim();
function matchSpeech(heard,target){const h=norm(heard).split(' '),t=norm(target).split(' ').filter(Boolean);let hit=t.filter(w=>h.includes(w)).length;return hit/Math.max(1,t.length)>=.6}

/* Nút nói: dùng nhận giọng nói nếu có, nếu không thì bé tự bấm "Con nói rồi".
   Từ 19c: autoMic() tự bật micro sau khi Cú Bông đọc mẫu; im lặng/chưa đúng thì nhắc 1 lần, đọc mẫu, nghe lại; vẫn chưa được mới hiện "Con nói rồi". */
let micCur=null,micErr=0,micCue=0;
function micStop(){const m=micCur;micCur=null;if(m)try{m()}catch(e){}}
function micBlock(target,onDone){
 const id='m'+Math.random().toString(36).slice(2,7);
 setTimeout(()=>{
  const b=document.getElementById(id),h=document.getElementById(id+'h'),k=document.getElementById(id+'k');
  if(!b)return;let fired=false;
  const ok=v=>{if(fired||!b.isConnected)return;fired=true;micStop();onDone&&onDone(v)};
  k.onclick=()=>{micStop();yes();k.classList.add('hide');h.textContent='Giỏi lắm! ⭐';ok(false)};
  if(!dict){b.textContent='🎤 Con nói to theo nhé';b.onclick=()=>{h.textContent='Con nói thật to: “'+target+'”';k.classList.remove('hide')};return}
  const listen=(round,auto)=>{if(!b.isConnected||fired||lockOn||!dict)return;micStop();
   let text='',done=false;h.textContent=round?'Cú Bông nghe lại nhé… 👂':'Cú Bông đang nghe… 👂';b.classList.add('on');
   const offP=dict.onPartial?dict.onPartial(({text:t})=>{if(b.isConnected)h.textContent='“'+t+'”'}):null;
   const offF=dict.onFinal(({text:t})=>{text+=' '+t;if(matchSpeech(text,target)||!dict.onEnd)finish()});
   const offE=dict.onEnd?dict.onEnd(()=>setTimeout(finish,200)):null;
   const tm=setTimeout(finish,auto?7000:6000);
   const stop=()=>{if(done)return false;done=true;clearTimeout(tm);try{offP&&offP();offF&&offF();offE&&offE()}catch(e){}b.classList.remove('on');if(micCur===stop)micCur=null;try{dict&&dict.stop()}catch(e){}return true};
   micCur=stop;
   async function finish(){if(!stop()||!b.isConnected||fired)return;const t=text.trim();
    if(matchSpeech(text,target)){fired=true;micStop();h.textContent='Tuyệt vời! Con nói đúng rồi 🎉';przP=null;praise('dung-roi');const praiseDone=przP||Promise.resolve();Promise.resolve(praiseDone).then(()=>new Promise(r=>setTimeout(r,650))).then(()=>{if(b.isConnected&&onDone)onDone(true)});return}
    if(micErr){h.textContent='Không mở được micro. Con nói to theo rồi bấm nút bên cạnh nhé.';return k.classList.remove('hide')}
    if(auto&&!round){const m=t?'Gần đúng rồi! Con đọc lại nhé.':'Cú Bông chưa nghe thấy. Con đọc to lên nhé!';h.textContent=t?'Cú Bông nghe được: “'+t+'”. Con đọc lại nhé!':m;
     await speak(m,'vi');if(!b.isConnected||fired||lockOn)return;await speak(target);if(!b.isConnected||fired)return;return setTimeout(()=>listen(1,true),300)}
    h.textContent=t?'Cú Bông nghe được: “'+t+'”. Thử lại nhé!':'Cú Bông chưa nghe rõ, con thử lại nhé!';k.classList.remove('hide');
    if(auto)speak('Con đọc to rồi bấm nút Con nói rồi nhé.','vi')}
   dict.start().catch(e=>{stop();if(e&&e.code==='not_granted')dict=null;micErr=1;h.textContent='Không mở được micro. Con nói to theo rồi bấm nút bên cạnh nhé.';k.classList.remove('hide')});
  };
  b.onclick=()=>listen(0,false);b._auto=()=>listen(0,true);
 });
 return `<div class="row"><button class="mic" id="${id}">🎤 Bấm rồi nói</button><button class="ghost hide" id="${id}k">✅ Con nói rồi</button></div><div class="heard" id="${id}h"></div>`;
}
/* Tự bật micro sau khi lời đọc mẫu (p) xong. Tắt được trong Góc bố mẹ (shushi_amic). */
function autoMic(p){if(!dict||(TST&&!__cb.amic)||micErr||LS('shushi_amic',1)===0)return;const b=$('#stage button.mic');if(!b)return;
 Promise.resolve(p).then(async()=>{if(!b.isConnected)return;if(Date.now()-micCue>120000){micCue=Date.now();await speak('Đến lượt con đọc nhé!','vi')}
  setTimeout(()=>{if(b.isConnected&&!lockOn&&$('#modal').classList.contains('hide')&&b._auto&&!b.classList.contains('on'))b._auto()},350)})}

