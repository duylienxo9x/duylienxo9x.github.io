/* ---------- Con đọc to (Tiếng Việt) và Cú Bông hỏi, con trả lời (Tiếng Anh) – từ 23a ----------
   Bản ghi giọng con là dữ liệu riêng tư: CHỈ nằm trong IndexedDB của máy con, không đồng bộ, không gửi đi đâu, không nằm trong tệp sao lưu.
   Không chấm phát âm: ghi âm để nghe lại, nhận giọng nói chỉ để biết con đã trả lời đúng ý. */
const GA_CHUAN='Chuẩn lớp 2: khoảng 60–70 tiếng một phút.';
const GA_MAX=60,GA_LAU=240;/* giữ 60 bản gần nhất, mỗi bản tối đa 4 phút */
let gaM=[],gaBusy=0,gaP=null,gaA=null;/* gaM: danh sách (không có tiếng) mới nhất đứng đầu; gaBusy: đang ghi hoặc đang cất */
function gaDb(){return gaP||(gaP=new Promise((res,rej)=>{const r=indexedDB.open('cubong_ghi_am',1);r.onupgradeneeded=()=>{r.result.createObjectStore('m',{keyPath:'t'});r.result.createObjectStore('b')};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}).catch(e=>{gaP=null;throw e}))}
const gaTx=(mode,fn)=>gaDb().then(d=>new Promise((res,rej)=>{const x=d.transaction(['m','b'],mode),q=fn(x.objectStore('m'),x.objectStore('b'));x.oncomplete=()=>res(q&&q.result);x.onerror=x.onabort=()=>rej(x.error)}));
const gaNap=()=>gaTx('readonly',m=>m.getAll()).then(L=>{gaM=(L||[]).sort((a,b)=>b.t-a.t)}).catch(()=>{});
if(window.indexedDB)gaNap();
const gaXoa=T=>gaTx('readwrite',(m,b)=>{T.forEach(t=>{m.delete(t);b.delete(t)})}).then(()=>{gaM=gaM.filter(x=>!T.includes(x.t))});
/* cất bản mới; máy đầy thì bỏ 5 bản cũ nhất rồi thử lại một lần */
async function gaCat(m,blob){const ghi=()=>gaTx('readwrite',(a,b)=>{a.put(m);b.put(blob,m.t)});
 try{await ghi()}catch(e){const cu=gaM.slice(-5).map(x=>x.t);if(!cu.length)throw e;await gaXoa(cu);await ghi()}
 gaM.unshift(m);if(gaM.length>GA_MAX)await gaXoa(gaM.slice(GA_MAX).map(x=>x.t));
 try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}}
const gaPhut=ms=>{const s=Math.round(ms/1e3);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const gaLoi=ms=>{const s=Math.round(ms/1e3),p=Math.floor(s/60);return (p?p+' phút ':'')+(s%60||!p?s%60+' giây':'').trim()};
/* phát một bản; gán vào audEl để stopSpeech dừng được và lời nhắc không nói chồng lên */
function gaDung(){if(gaA){const a=gaA;gaA=null;try{a.pause()}catch(e){}URL.revokeObjectURL(a.src);a.xong&&a.xong()}}
async function gaPhat(t,xong,dem){gaDung();stopSpeech();let bl;try{bl=await gaTx('readonly',(m,b)=>b.get(t))}catch(e){}if(!bl){xong();return false}
 stopSpeech();const a=gaA=audEl=new Audio(URL.createObjectURL(bl));a.xong=xong;const het=()=>{if(gaA===a)gaDung()};
 a.onended=a.onerror=het;a.onpause=()=>{if(!a.ended)het()};a.ontimeupdate=()=>dem&&dem(a.currentTime*1e3);
 try{await a.play()}catch(e){het();return false}return true}

const gaCo=()=>!!(window.MediaRecorder&&window.indexedDB&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)&&role()!=='parent';
/* khung ghi âm dưới bài đọc. m={u,i,ti,w}: mã bài, chặng, tên bài đọc, số tiếng */
function gaKhung(box,m){if(!box||!gaCo())return;let cu=0;/* bản vừa ghi trong lần đọc này: đọc lại thì thay */
 const con=()=>box.isConnected,ve=(h,cls)=>{if(!con())return false;box.className='gab '+(cls||'');box.innerHTML=h;return true};
 const moi=msg=>{if(!ve(`<button class="big gaR" id="gaGo">🎙️ Con đọc to</button><small ${msg?'':'class="gad0"'}>${msg||'Cú Bông ghi lại giọng con, đọc xong con và bố mẹ cùng nghe nhé.'}</small>`))return;$('#gaGo').onclick=ghi};
 const xong=(t,ms,nho)=>{if(!ve(`<div class="gat">⭐ Con đã đọc to ${gaLoi(ms)}${nho?'. Giọng con hơi nhỏ, lần sau đọc to hơn nhé':''}</div><div class="row"><button class="ghost" id="gaNg">▶ Nghe lại</button><button class="ghost" id="gaGo">🔁 Đọc lại</button></div>`,'ok'))return;
  $('#gaGo').onclick=ghi;$('#gaNg').onclick=e=>{const b=e.currentTarget;if(gaA)return gaDung();b.textContent='⏹ Dừng';gaPhat(t,()=>{b.textContent='▶ Nghe lại'})}};
 async function ghi(){if(gaBusy||lockOn)return;micStop();gaDung();stopSpeech();gaBusy=1;let huy=false,st=null,ket=()=>{};
  const dung=()=>{huy=true;if(micCur===dung)micCur=null;ket()};micCur=dung;/* micCur: tay chỉ và lời nhắc im trong lúc ghi; đổi màn, khoá giờ thì tự dừng */
  ve('<div class="gat">Đang mở micro…</div>');
  try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}
  catch(e){gaBusy=0;if(micCur===dung)micCur=null;return moi('Chưa mở được micro. Con cứ đọc to cho bố mẹ nghe nhé. Bố mẹ bấm Cho phép khi máy hỏi quyền micro.')}
  const tat=()=>st.getTracks().forEach(x=>x.stop());
  if(huy||lockOn||!con()){tat();gaBusy=0;if(micCur===dung)micCur=null;return moi()}
  let rec;try{const k=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(x=>MediaRecorder.isTypeSupported(x));rec=new MediaRecorder(st,Object.assign({audioBitsPerSecond:32000},k?{mimeType:k}:{}))}
  catch(e){tat();gaBusy=0;if(micCur===dung)micCur=null;return moi('Máy này chưa ghi âm được. Con cứ đọc to cho bố mẹ nghe nhé.')}
  const P=[],t0=Date.now();let dinh=-1,an=null,src=null,buf=null;
  try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();src=ac.createMediaStreamSource(st);an=ac.createAnalyser();an.fftSize=1024;buf=new Uint8Array(1024);src.connect(an)}catch(e){an=null}
  ve('<div class="gat"><i class="gad"></i> Con đọc to nhé <b id="gaT">0:00</b></div><div class="gal"><i id="gaL"></i></div><button class="big" id="gaX">⏹ Con đọc xong</button>','rec');
  $('#gaX').onclick=()=>dung();
  const nhip=setInterval(()=>{lastAct=Date.now();/* con đang đọc: vẫn tính là đang học */
   const T=$('#gaT');if(T)T.textContent=gaPhut(Date.now()-t0);
   if(an&&ac.state==='running'){an.getByteTimeDomainData(buf);let v=0;for(const x of buf)v=Math.max(v,Math.abs(x-128)/128);dinh=Math.max(dinh,v);const L=$('#gaL');if(L)L.style.width=Math.min(100,Math.round(v*220))+'%'}
   if(lockOn||document.hidden||!con()||Date.now()-t0>GA_LAU*1e3)dung()},150);
  rec.ondataavailable=e=>{if(e.data&&e.data.size)P.push(e.data)};
  rec.onstop=async()=>{const ms=Date.now()-t0;clearInterval(nhip);tat();try{src&&src.disconnect()}catch(e){}if(micCur===dung)micCur=null;
   const bl=new Blob(P,{type:rec.mimeType||'audio/webm'});
   if(ms<3000||!bl.size){gaBusy=0;return moi('Ngắn quá, Cú Bông chưa kịp nghe. Con đọc lại nhé.')}
   if(dinh>=0&&dinh<.02){gaBusy=0;return moi('Cú Bông chưa nghe thấy giọng con. Con ngồi gần máy hơn rồi đọc lại nhé.')}
   const r=Object.assign({t:t0,ms,n:1},m);
   try{await gaCat(r,bl);if(cu)await gaXoa([cu]).catch(()=>{});cu=r.t;xong(r.t,ms,dinh>=0&&dinh<.08)}catch(e){moi('Máy đầy bộ nhớ nên chưa cất được bản ghi. Bố mẹ xoá bớt bản ghi cũ giúp con nhé.')}finally{gaBusy=0}};
  ket=()=>{if(rec.state!=='inactive')rec.stop()};
  try{rec.start(1000)}catch(e){clearInterval(nhip);tat();gaBusy=0;if(micCur===dung)micCur=null;moi('Máy này chưa ghi âm được. Con cứ đọc to cho bố mẹ nghe nhé.')}}
 moi()}

/* ---------- Góc bố mẹ: nghe lại ---------- */
const gaNgay=()=>gaM.map(x=>dayStr(x.t)),gaMoi=()=>gaM.filter(x=>x.n).length;
function gaThe(day){if(role()==='parent')return '<div class="pcard"><h4>🎙️ Con đọc to</h4><p class="note" style="margin:0">Bản ghi giọng đọc chỉ nằm trên máy con. Bố mẹ mở Góc bố mẹ trên máy con để nghe.</p></div>';
 const L=gaM.filter(x=>dayStr(x.t)===day);if(!gaM.length)return '';
 return `<div class="pcard" id="gaPm"><h4>🎙️ Con đọc to</h4>${L.map(x=>{const v=x.w&&x.ms>=1e4?Math.round(x.w/(x.ms/6e4)):0;return `<div class="gar"><button class="ghost" data-ga="${x.t}" aria-label="Nghe con đọc ${esc(x.ti)}">▶ Nghe</button><span><b>${esc(x.ti)}</b>${x.n?' <span class="pvpill mid">Mới</span>':''}<br><small>${hm(x.t)} · ${gaLoi(x.ms)}${v?' · khoảng '+v+' tiếng/phút nếu con đọc cả bài':''}</small></span><a class="ghost" role="button" tabindex="0" data-gt="${x.t}" aria-label="Tải về máy">⬇</a><button class="ghost" data-gx="${x.t}" aria-label="Xoá bản ghi">🗑</button></div>`}).join('')||'<p style="margin:0">Ngày này con chưa ghi bài đọc nào.</p>'}
 <p class="note" style="margin:6px 0 0">${GA_CHUAN} Bản ghi chỉ nằm trên máy này, giữ ${GA_MAX} bản gần nhất, không gửi đi đâu và không nằm trong tệp sao lưu.</p></div>`}
function gaBam(ve){const B=$('#gaPm');if(!B)return;
 B.querySelectorAll('[data-ga]').forEach(b=>b.onclick=()=>{const t=+b.dataset.ga,x=gaM.find(y=>y.t===t);if(b.dataset.on)return gaDung();
  b.dataset.on=1;b.textContent='⏹ Dừng';gaPhat(t,()=>{delete b.dataset.on;b.textContent='▶ Nghe'},ms=>{if(b.dataset.on)b.textContent='⏹ '+gaPhut(ms)});
  if(x&&x.n){delete x.n;gaTx('readwrite',m=>{m.put(x)}).catch(()=>{});const p=b.parentNode.querySelector('.pvpill');p&&p.remove()}});
 B.querySelectorAll('[data-gt]').forEach(b=>b.onclick=async()=>{const t=+b.dataset.gt,x=gaM.find(y=>y.t===t),bl=await gaTx('readonly',(m,s)=>s.get(t)).catch(()=>null);if(!bl||!x)return;
  const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='con-doc-'+dayStr(t)+'-'+hm(t).replace(':','h')+(/mp4/.test(bl.type)?'.m4a':/ogg/.test(bl.type)?'.ogg':'.webm');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)});
 B.querySelectorAll('[data-gx]').forEach(b=>b.onclick=()=>{if(!b.dataset.hoi){b.dataset.hoi=1;b.textContent='Xoá?';setTimeout(()=>{if(b.isConnected){delete b.dataset.hoi;b.textContent='🗑'}},4000);return}gaDung();gaXoa([+b.dataset.gx]).then(ve)})}

/* ---------- Tiếng Anh: Cú Bông hỏi, con trả lời ----------
   s: câu hỏi Tiếng Anh; v: lời mời bằng tiếng Việt (Unit mà sách chỉ có câu kể, không có câu hỏi); p: hình; c: chú thích hình
   a: câu trả lời mẫu; b: câu mẫu khi con trả lời "No" (câu hỏi về ý riêng của con); f: gợi ý mở đầu câu; k: từ phải có (| là cách máy hay nghe thành)
   Mẫu câu lấy từ phần sentences/qa của chính Unit đó trong units.json (Tiếng Anh 2 – Global Success). */
const AV={thich:'Con rất thích món này. Con nói điều đó bằng Tiếng Anh nhé.',khen:'Món này ngon quá. Con khen bằng Tiếng Anh nhé.',thay:'Con nhìn thấy gì? Con nói bằng Tiếng Anh nhé.',ru:'Con rủ bạn cùng ngắm nhé. Con nói bằng Tiếng Anh nào.',lam:'Các bạn đang làm gì? Con nói bằng Tiếng Anh nhé.',dau:'Món này ở đâu? Con nói bằng Tiếng Anh nhé.',xin:'Con muốn lấy món này. Con nhờ bạn đưa giúp bằng Tiếng Anh nhé.'};
const ASK={
u1:[{v:AV.thich,p:'🍕',a:'I like pizza.',f:'I like …',k:'pizza|pisa'},{v:AV.khen,p:'🍿',a:'The popcorn is yummy.',f:'The popcorn is …',k:'yummy|popcorn|pop corn'},{v:AV.thich,p:'🍝',a:'I like pasta.',f:'I like …',k:'pasta'}],
u2:[{s:'Is she flying a kite?',p:'🪁',a:'Yes, she is.',f:'Yes, …',k:'yes'},{s:'Is he playing with a kitten?',p:'🐱',a:'Yes, he is.',f:'Yes, …',k:'yes'},{s:'Is she riding a bike?',p:'🪁',a:"No, she isn't.",f:'No, …',k:"no|know|isn't"}],
u3:[{v:AV.thay,p:'🌊',a:'I can see the sea.',f:'I can see …',k:'sea|the see|i can see the c'},{v:AV.ru,p:'⛵',a:"Let's look at the sail!",f:"Let's look at …",k:'sail|sale|sell'},{v:AV.ru,p:'🏖️',a:"Let's look at the sand!",f:"Let's look at …",k:'sand|send'}],
u4:[{s:'What can you see?',p:'🌈',a:'I can see a rainbow.',f:'I can see a …',k:'rainbow|rain bow'},{s:'What can you see?',p:'🏞️',a:'I can see a river.',f:'I can see a …',k:'river'},{s:'What can you see?',p:'🛣️',a:'I can see a road.',f:'I can see a …',k:'road|rode'}],
u5:[{s:"What's he doing?",p:'📝',a:"He's doing a quiz.",f:"He's doing a …",k:'quiz|kiz|quizz'},{s:"What's she doing?",p:'🙋‍♀️',a:"She's answering a question.",f:"She's answering …",k:'question|answering'},{s:"What's she doing?",p:'🟥',c:'Bạn đang tô màu',a:"She's colouring a square.",f:"She's colouring …",k:'square|colouring|coloring'}],
u6:[{s:'Is there a box?',p:'📦',a:'Yes, there is.',f:'Yes, …',k:'yes'},{s:'Is there a fox?',p:'🐂',a:"No, there isn't.",f:'No, …',k:"no|know|isn't"},{s:'Is there an ox?',p:'🐂',a:'Yes, there is.',f:'Yes, …',k:'yes'}],
u7:[{s:'Pass me the jam, please.',p:'🫙',c:'Cú Bông xin lọ mứt',a:'Here you are.',f:'Here …',k:'here|hear'},{v:AV.xin,p:'🧃',a:'Pass me the juice, please.',f:'Pass me …',k:'juice|jews'},{v:AV.xin,p:'🍮',a:'Pass me the jelly, please.',f:'Pass me …',k:'jelly'}],
u8:[{s:'Can you draw a van?',p:'🚐',a:'Yes, I can.',b:"No, I can't.",f:'Yes, I … / No, I …',k:'yes'},{s:'Can you draw a volleyball?',p:'🏐',a:'Yes, I can.',b:"No, I can't.",f:'Yes, I … / No, I …',k:'yes'},{s:'Can you draw a village?',p:'🏘️',a:'Yes, I can.',b:"No, I can't.",f:'Yes, I … / No, I …',k:'yes'}],
u9:[{s:'What do you want?',p:'🥛',c:'sữa chua',a:'I want some yogurt.',f:'I want some …',k:'yogurt|yoghurt'},{s:'What do you want?',p:'🍠',a:'I want some yams.',f:'I want some …',k:'yams|yam|jams|yums'},{s:'What do you want?',p:'🪀',a:'I want some yo-yos.',f:'I want some …',k:'yoyos|yoyo|yo yo|yo yos|yo-yo|yo-yos'}],
u10:[{s:'Do you like the zoo?',p:'🦁',c:'sở thú',a:'Yes, I do.',b:"No, I don't.",f:'Yes, I … / No, I …',k:'yes'},{s:'Do you like the zebra?',p:'🦓',a:'Yes, I do.',b:"No, I don't.",f:'Yes, I … / No, I …',k:'yes'},{s:'Do you like the zebu?',p:'🐄',a:'Yes, I do.',b:"No, I don't.",f:'Yes, I … / No, I …',k:'yes'}],
u11:[{v:AV.lam,p:'🛝',a:"They're sliding.",f:"They're …",k:'sliding|slide|slighting'},{v:AV.lam,p:'🚗',a:"They're driving cars.",f:"They're driving …",k:'driving|cars|car'},{v:AV.lam,p:'🚲',a:"They're riding bikes.",f:"They're riding …",k:'riding|bikes|bike|writing'}],
u12:[{v:AV.dau,p:'🍰',c:'ở trên bàn',a:'The cake is on the table.',f:'The cake is on …',k:'table'},{v:AV.dau,p:'🍇',c:'ở trên bàn',a:'The grapes are on the table.',f:'The grapes are on …',k:'table'}],
u13:[{s:'What number is it?',p:'11',a:"It's eleven.",f:"It's …",k:'eleven|11'},{s:'What number is it?',p:'13',a:"It's thirteen.",f:"It's …",k:'thirteen|13|30|thirty'},{s:'What number is it?',p:'15',a:"It's fifteen.",f:"It's …",k:'fifteen|15|50|fifty'}],
u14:[{s:'How old is your brother?',p:'👦',c:'19 tuổi',a:"He's nineteen.",f:"He's …",k:'nineteen|19|90|ninety'},{s:'How old is your sister?',p:'👧',c:'16 tuổi',a:"She's sixteen.",f:"She's …",k:'sixteen|16|60|sixty'},{s:'How old is your brother?',p:'👦',c:'18 tuổi',a:"He's eighteen.",f:"He's …",k:'eighteen|18|80|eighty'}],
u15:[{s:'Where are the shoes?',p:'👟',c:'ở đằng kia 👉',a:'Over there.',f:'Over …',k:'there|their'},{s:'Where are the shorts?',p:'🩳',c:'ở đằng kia 👉',a:'Over there.',f:'Over …',k:'there|their'},{s:'Where are the shirts?',p:'👕',c:'ở đằng kia 👉',a:'Over there.',f:'Over …',k:'there|their'}],
u16:[{v:'Đồ vật này ở đâu? Con nói bằng Tiếng Anh nhé.',p:'🫖',c:'ở trên bàn',a:'The teapot is on the table.',f:'The teapot is on …',k:'table'},{v:'Cái chăn ở đâu? Con nói bằng Tiếng Anh nhé.',p:'⛺',c:'ở trong lều',a:'The blanket is in the tent.',f:'The blanket is in …',k:'tent|10|ten'},{s:'Is the blanket near the tent?',p:'⛺',c:'Cái chăn ở trong lều',a:"No, it isn't. It's in the tent.",f:"No, it isn't. It's …",k:"no|know|isn't"}]};
/* lời app nói ở phần này; ghi sẵn bằng tests/build-cau-vi.js */
const HD={mo:'Bây giờ Cú Bông hỏi, con trả lời bằng Tiếng Anh nhé!',lai:'Con xem gợi ý rồi trả lời lại nhé.',mau:'Con nghe Cú Bông trả lời, rồi nói theo nhé.',nut:'Con nói to rồi bấm nút Con nói rồi nhé.',het:'Con trả lời giỏi lắm!'};
/* con đã nói đúng ý chưa: 'a' đúng câu mẫu, 'b' trả lời No cho câu hỏi về ý riêng, '' chưa đúng */
function askHop(q,nghe){const h=' '+String(nghe).toLowerCase().replace(/’/g,"'").replace(/[^a-z0-9' -]/g,' ').replace(/\s+/g,' ').trim()+' ',co=k=>k.split('|').some(x=>h.includes(' '+x+' '));
 if(q.b)return co("no|nope|can't|cannot|don't")?'b':co('yes|yeah|yep|i can|i do')?'a':'';
 return q.k==='yes'?co('no|not')?'':co('yes|yeah|yep')?'a':'':co(q.k)?'a':''}
/* nghe một lượt; trả về chữ nghe được, null khi con rời màn hoặc bấm dừng */
function askNghe(b,h,giay){return new Promise(res=>{let t='',xong=false;micStop();h.textContent='Cú Bông đang nghe… 👂';b.classList.add('on');
 const stop=v=>{if(xong)return;xong=true;clearTimeout(tm);try{offP&&offP();offF&&offF();offE&&offE()}catch(e){}b.classList.remove('on');if(micCur===stop)micCur=null;try{dict&&dict.stop()}catch(e){}res(typeof v==='string'?v:null)};
 const offP=dict.onPartial?dict.onPartial(({text})=>{if(b.isConnected)h.textContent='“'+text+'”';if(b.hop&&b.hop(t+' '+text))stop(t+' '+text)}):null,offF=dict.onFinal(({text})=>{t+=' '+text;if(b.hop&&b.hop(t)||!dict.onEnd)stop(t)}),offE=dict.onEnd?dict.onEnd(()=>setTimeout(()=>stop(t),200)):null,tm=setTimeout(()=>stop(t),giay*1e3);
 micCur=stop;dict.start().catch(e=>{if(e&&e.code==='not_granted')dict=null;micErr=1;stop('')})})}
function askGo(xong){const Q=ASK[cur.id]||[];let n=0;
 const cau=()=>{if(n>=Q.length)return xong();const q=Q[n],m=n;setProg(n,Q.length);let luot=0,ban=0,daMau=0;
  $('#stage').innerHTML=`<div class="ask">🙋 Cú Bông hỏi, con trả lời (${n+1}/${Q.length})</div><div class="pic" style="font-size:110px">${q.p}</div>${q.c?`<div class="vi">${esc(q.c)}</div>`:''}<div class="word askq" id="akQ">${q.v?esc(q.v):mute('en')&&!audParts(q.s)?esc(q.s):'👂 …'}</div>
  <div class="row"><button class="big" id="again">🔊 Nghe câu hỏi</button><button class="mic" id="akM">🎤 Con trả lời</button></div><div class="heard" id="fb" role="status"></div><div class="word askq hide" id="akF"></div><div class="row"><button class="ghost hide" id="akS">🔊 Nghe câu mẫu</button><button class="ghost hide" id="akK">✅ Con nói rồi</button></div>`;
  const b=$('#akM'),h=$('#fb'),F=$('#akF'),K=$('#akK'),con=()=>b.isConnected&&n===m,hoi=()=>speak(q.s||q.v,q.s?'en':'vi'),hienQ=()=>{if(q.s)$('#akQ').textContent=q.s},
   tuDong=()=>!!dict&&!micErr&&(!TST||__cb.amic)&&LS('shushi_amic',1)!==0,duoc=()=>con()&&!lockOn&&!document.hidden&&$('#modal').classList.contains('hide');
  const mau=x=>{F.textContent=x;F.classList.remove('hide');$('#akS').classList.remove('hide');$('#akS').onclick=()=>{micStop();speak(x)}};
  /* xong câu: luôn cho con nghe lại câu mẫu đầy đủ rồi sang câu */
  const qua=(v,loi)=>{if(!con()||ban===9)return;ban=9;QZ=1;micStop();b.disabled=true;K.classList.add('hide');hienQ();const x=v==='b'?q.b:q.a;mau(x);h.textContent=loi;yes();speak(x);n++;doiDoc(1600,cau)};
  b.hop=t=>luot<2&&askHop(q,t);
  /* lượt 0: tự trả lời; lượt 1: có gợi ý mở đầu; lượt 2: nói theo câu mẫu, nói gì cũng qua */
  const nghe=async()=>{if(ban||!duoc())return;if(!dict||micErr){hienQ();h.textContent='Con nói to câu trả lời nhé.';return K.classList.remove('hide')}
   stopSpeech();ban=1;const t=await askNghe(b,h,luot>1?6:8);if(ban===9)return;ban=0;if(!con()||t===null)return;
   if(micErr){hienQ();h.textContent='Không mở được micro. Con nói to câu trả lời rồi bấm nút Con nói rồi nhé.';K.classList.remove('hide');return}
   const v=askHop(q,t);if(v)return qua(v,'Đúng ý rồi! 🎉');if(luot>1&&t.trim())return qua('a','Con nói theo tốt lắm! 👍');
   const nh=t.trim()?'Cú Bông nghe được: “'+t.trim()+'”. ':'Cú Bông chưa nghe thấy. ';luot=Math.min(2,luot+1);hienQ();
   if(luot===1){h.textContent=nh+HD.lai;F.textContent='💡 '+q.f;F.classList.remove('hide');if(!t.trim())K.classList.remove('hide');/* máy không nghe được thì con không bị kẹt */if(!await noi(HD.lai,'vi')||!await noi(q.s||q.v,q.s?'en':'vi'))return}
   else if(!daMau){daMau=1;h.textContent=nh+HD.mau;mau(q.a);K.classList.remove('hide');if(!await noi(HD.mau,'vi')||!await noi(q.a,'en'))return}
   else{h.textContent=nh+HD.nut;if(tuDong())speak(HD.nut,'vi');return}
   if(tuDong()&&duoc())nghe()};
  /* đọc xong mà con vẫn ở câu này, chưa tự bấm gì khác */
  const noi=async(t,l)=>{const r=await speak(t,l);return con()&&!ban&&r!==undefined};
  b.onclick=()=>{if(ban===1)return micStop();nghe()};K.onclick=()=>{if(!con())return;qua('a','Câu mẫu của Cú Bông đây, con nghe nhé! 👂')};$('#again').onclick=()=>{if(ban===9)return;micStop();hoi()};
  (async()=>{if(m===0&&!await noi(HD.mo,'vi'))return;if(await noi(q.s||q.v,q.s?'en':'vi')&&tuDong()&&duoc())nghe()})()};
 cau()}
/* thẻ ở trang Unit: con luyện lại bất cứ lúc nào, không tính sao */
const askCard=()=>cur&&ASK[cur.id]?`<button class="step fun" id="akGo"><span class="ic">🙋</span><strong>Cú Bông hỏi, con trả lời</strong><small>Nghe câu hỏi rồi tự nói câu trả lời</small><span>Luyện thêm, không tính sao</span></button>`:'';
function askMo(){const u=cur;$('#playTitle').textContent='🙋 Cú Bông hỏi, con trả lời';show('playView');QZ=0;ACC=null;$('#btnBack').onclick=()=>askLeave(()=>openUnit(u.id));
 askGo(()=>{QZ=0;micStop();modal(`<div class="confetti">🎉</div><h3>${HD.het}</h3><p>Con đã trả lời hết các câu hỏi của Unit ${u.no}.</p><div class="row"><button class="big" id="mOk">Về bài học</button></div>`);speak(HD.het,'vi');$('#mOk').onclick=()=>{closeModal();openUnit(u.id)}})}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#akGo')&&cur)askMo()});
