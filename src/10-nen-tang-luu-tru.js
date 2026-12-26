<script>
{
const $=s=>document.querySelector(s);
/* ---------- S1 lưu trữ an toàn (V2): mọi đọc/ghi bộ nhớ đi qua CB ----------
   CB.get: khoá JSON mà hỏng thì giữ nguyên bản gốc ở cb_hong_<khoá> trước khi app ghi đè.
   CB.set: bộ nhớ đầy thì không ném lỗi, bật cờ CB.st.day để Góc bố mẹ báo. Không đổi cấu trúc khoá shushi_*. */
const APPV='2026-12-26c';
const CB=(()=>{const L=window.localStorage,CHUOI=/^shushi_(fam|name|name_t|sub|engrp|synct|v_.*)$/,st={day:0,loi:[],hong:[]},tot={};
 const laJSON=k=>/^shushi_/.test(k)&&!CHUOI.test(k);
 function giu(k,v){const hk='cb_hong_'+k;try{if(L.getItem(hk)==null)L.setItem(hk,JSON.stringify({t:Date.now(),v}))}catch(e){st.day=1}if(!st.hong.includes(k))st.hong.push(k)}
 function get(k){let v=null;try{v=L.getItem(k)}catch(e){return null}
  if(v!=null&&v!==''&&tot[k]!==v&&laJSON(k)){try{JSON.parse(v);tot[k]=v}catch(e){giu(k,v)}}return v}
 function set(k,v){try{L.setItem(k,v);tot[k]=undefined;return true}catch(e){st.day=1;st.loi.push({k,t:Date.now(),n:e&&e.name});if(st.loi.length>20)st.loi.shift();try{console.error('CB: không ghi được '+k+' ('+(e&&e.name)+')')}catch(x){}return false}}
 function keys(){const K=[];try{for(let i=0;i<L.length;i++)K.push(L.key(i))}catch(e){}return K}
 function hongCo(){return keys().filter(k=>/^cb_hong_/.test(k))}
 function canhBao(){const H=hongCo();if(!st.day&&!H.length)return '';
  return `<div class="pcard" style="border:2px solid #e5533d"><b>⚠️ Cần bố mẹ chú ý</b>${st.day?'<p class="note" style="margin:4px 0">Bộ nhớ trên máy này đã đầy, một số dữ liệu mới <b>chưa lưu được</b>. Bố mẹ bấm “Sao lưu” bên dưới (tab Tiến độ &amp; cài đặt) rồi báo lại để xử lý.</p>':''}${H.length?`<p class="note" style="margin:4px 0">Có ${H.length} phần dữ liệu bị hỏng. App đã <b>giữ lại bản gốc</b> để có thể cứu, không xoá. Bố mẹ bấm “Sao lưu Đầy đủ” rồi báo lại.</p>`:''}</div>`}
 function remove(k){try{L.removeItem(k);return true}catch(e){st.day=1;st.loi.push({k,t:Date.now(),n:e&&e.name});return false}}
 return {get,set,remove,keys,hongCo,canhBao,st}})();
const TST=/[?&]test=1/.test(location.search);if(TST)window.__cb={CB};/* chế độ kiểm thử tự động: ?test=1 */
const KEY='shushi_en_v1';
const STEPS_EN=[
 {k:'learn',ic:'🃏',t:'Học từ mới',d:'Nhìn hình, nghe và nói theo'},
 {k:'pick',ic:'👂',t:'Nghe chọn hình',d:'Nghe từ rồi bấm đúng hình'},
 {k:'letter',ic:'🔤',t:'Chữ cái',d:'Học âm và chữ của bài'},
 {k:'say',ic:'🗣️',t:'Nói câu',d:'Nghe, nói theo và ghép câu'},
 {k:'game',ic:'🎮',t:'Trò chơi lật thẻ',d:'Tìm cặp hình và chữ'}
];
const STEPS_T=[{k:'tlearn',ic:'📘',t:'Cùng học',d:'Nghe Cú Bông giảng, rồi con thử 1 câu'},{k:'tpractice',ic:'✏️',t:'Luyện tập',d:'Đúng 5/8 câu để nhận sao'},{k:'tchallenge',ic:'🏆',t:'Thử thách',d:'Đúng 4/6 câu để nhận sao'}];
const STEP_STORY={k:'vstory',ic:'🖼️',t:'Xếp tranh kể chuyện',d:'Xếp tranh đúng thứ tự rồi kể lại'};const STEPS_V=[{k:'vlisten',ic:'👂',t:'Nghe chọn từ',d:'Nghe đọc rồi chọn đúng từ'},{k:'vgap',ic:'🔤',t:'Điền vần',d:'Chọn vần hoặc chữ còn thiếu'},{k:'vorder',ic:'🧩',t:'Ghép câu',d:'Nghe câu rồi xếp lại cho đúng'}];
/* 22c: chặng Từ và câu (u.tvc) luôn đứng CUỐI để không lệch sao đã lưu; bài ôn Tiếng Anh kind 'enr' */
const STEP_TVC={k:'vtc',ic:'🏷️',t:'Từ và câu',d:'Từ chỉ sự vật, hoạt động, đặc điểm; mẫu câu và dấu câu',x:1};
const STEPS_ENR=[{k:'rpick',ic:'👂',t:'Nghe chọn hình',d:'Từ của cả 4 Unit trộn lẫn'},{k:'rans',ic:'💬',t:'Hỏi và đáp',d:'Nhìn hình, chọn câu trả lời đúng'},{k:'rsto',ic:'🎧',t:'Nghe đoạn ngắn',d:'Nghe 3–5 câu rồi trả lời'},{k:'rspell',ic:'✏️',t:'Viết từ',d:'Nghe từ, chọn chữ cái còn thiếu',x:1}];
const STEPS_ABC=[{k:'abcLearn',ic:'🔤',t:'Học chữ cái',d:'Xem chữ, nghe tên chữ và từ mẫu'},{k:'abcPick',ic:'👂',t:'Nghe chọn chữ',d:'Nghe tên chữ rồi chọn đúng'},{k:'abcWord',ic:'🖼️',t:'Chữ và hình',d:'Chọn từ bắt đầu bằng chữ cái'},{k:'abcOrder',ic:'🧩',t:'Xếp thứ tự',d:'Xếp chữ cái theo thứ tự A B C'},{k:'game',ic:'🎮',t:'Lật thẻ',d:'Tìm cặp hình và chữ'}];
const STEPS_VOC=[{k:'learn',ic:'🃏',t:'Học từ mới',d:'Nhìn hình, nghe và nói theo'},{k:'pick',ic:'👂',t:'Nghe chọn hình',d:'Nghe từ rồi bấm đúng hình'},{k:'miss',ic:'✍️',t:'Điền chữ thiếu',d:'Nghe từ, chọn chữ cái còn thiếu'},{k:'say',ic:'🗣️',t:'Nói câu',d:'Nghe, nói theo và ghép câu'},{k:'game',ic:'🎮',t:'Trò chơi lật thẻ',d:'Tìm cặp hình và chữ'}];
const SUBJ={en:{name:'Tiếng Anh',ic:'🇬🇧',file:'units.json',steps:STEPS_EN,label:'Unit',book:'Tiếng Anh 2 – Global Success',tip:'Từ và câu được đọc mẫu bằng giọng tiếng Anh ghi sẵn.'},
 toan:{name:'Toán',ic:'🔢',file:'toan.json',steps:STEPS_T,label:'Bài',book:'Toán 2 – Kết nối tri thức',tip:'Đề bài được đọc to bằng tiếng Việt.'},
 tv:{name:'Tiếng Việt',ic:'📖',file:'tiengviet.json',steps:STEPS_V,label:'Bài',book:'Tiếng Việt 2 – Kết nối tri thức',tip:'Mỗi tuần một bài luyện vần, chữ dễ lẫn và từ theo chủ điểm (câu luyện tự soạn, không chép sách). Từ đã học vào Sổ tay từ.'}};
const subOf=u=>u.id[0]==='t'?'toan':u.id[0]==='v'?'tv':'en',stepsOf=u=>u.kind==='abc'?STEPS_ABC:u.kind==='voc'?STEPS_VOC:u.kind==='enr'?STEPS_ENR:u.kind==='cquiz'?[{k:'cquiz',ic:'📝',t:u.lt||'Bài kiểm tra riêng · '+(u.difficulty||'Vừa'),d:(u.questions||[]).length+' câu'+(u.timeLimit?' · '+u.timeLimit+' phút':' · không giới hạn thời gian')}]:u.lvls?(u.id[0]==='t'?[STEPS_T[0]]:u.baseSteps?STEPS_V.concat(u.story?[STEP_STORY]:[]):[]).concat(u.lvls.map(L=>({k:u.id[0]==='t'?'tlv':'vlv',ic:L.ic||'🧪',t:L.t,d:L.d}))).concat(u.tvc?[STEP_TVC]:[]):u.test?[{k:'ttest',ic:'📝',t:'Làm bài kiểm tra',d:u.exam?u.exam.length+' bài, thang 10 điểm, chấm như bài thi thật (từ 5 điểm: Hoàn thành, từ 9: Hoàn thành tốt)':(u.n||10)+' câu, làm một lượt như thi thật, đúng từ 7/10 là đạt'}]:u.story?STEPS_V.concat(STEP_STORY):SUBJ[subOf(u)].steps,nSteps=u=>stepsOf(u).length,done=u=>unitStars(u)>=nSteps(u)||stepsOf(u).some(s=>s.x)&&stepsOf(u).every((s,k)=>s.x||(prog[u.id]||[])[k]);/* chặng thêm sau (x:1) không làm mất sticker đã có */
let ALL={},sub='en',engrp='lop';try{engrp=CB.get('shushi_engrp')||'lop'}catch(e){}try{sub=CB.get('shushi_sub')||'en'}catch(e){}if(!SUBJ[sub])sub='en';
let DATA=[],prog={},cur=null,ttsApi=null,dict=null,warned=false,kid='';
try{kid=CB.get('shushi_name')||''}catch(e){}
const hi=()=>{$('#hello').textContent='Chào '+(kid||'bạn nhỏ')+'! Hôm nay mình học gì nhỉ?'};
const t0=Date.now();
try{prog=JSON.parse(CB.get(KEY)||'{}')}catch(e){prog={}}
const SYNC_URL='https://script.google.com/macros/s/AKfycbz4ooAde4IFrnPX0SV0hBPVDn5mR2mhxNrFIwPWnCmkgijGqiV7mA-wv61STXjDKNlZvQ/exec';/* link /exec của Apps Script đồng bộ; để trống = tắt */
let fam='';try{fam=CB.get('shushi_fam')||''}catch(e){}
const bitsOf=()=>{const c={};for(const k in prog)c[k]=(prog[k]||[]).reduce((m,x,j)=>x?m|1<<j:m,0);return c};
const histOf=()=>{try{return JSON.parse(CB.get('shushi_hist')||'[]')}catch(e){return []}};
const nameT=()=>{try{return +(CB.get('shushi_name_t')||0)}catch(e){return 0}};
const scoresOf=()=>{try{return JSON.parse(CB.get('shushi_scores')||'{}')}catch(e){return {}}};
function applyRemote(d){if(!d)return 0;let n=0;const al={};((X().custom&&X().custom.v)||[]).forEach(u=>{if(u.del&&u.to)al[u.id]=u.to});/* id cũ trên máy chủ → id trong bộ đề */
 if(d.p)for(const k in al)if(d.p[k]){d.p[al[k]]=(d.p[al[k]]||0)|d.p[k];delete d.p[k]}if(d.h){const sn={};d.h=d.h.filter(e=>{e.i=al[e.i]||e.i;const k=e.i+'|'+e.t;return sn[k]?0:(sn[k]=1)})}
 for(const k in d.p||{}){const a=prog[k]||[];for(let j=0;j<8;j++)if(d.p[k]>>j&1&&!a[j]){a[j]=true;n++}prog[k]=a}
 const S=scoresOf();for(const k in d.s||{})S[k]=Math.max(S[k]||0,+d.s[k]||0);
 const H=histOf(),seen=new Set(H.map(x=>x.i+'|'+x.t));(d.h||[]).forEach(o=>{const x={i:String(o&&o.i).slice(0,12),t:+o.t||0,s:+o.s||0,c:+o.c||0,q:+o.q||0,h:+o.h||0};if(o.m!=null&&Number.isFinite(+o.m))x.m=+o.m;if(!seen.has(x.i+'|'+x.t)){H.push(x);seen.add(x.i+'|'+x.t)}});H.sort((a,b)=>a.t-b.t);
 try{CB.set(KEY,JSON.stringify(prog));CB.set('shushi_scores',JSON.stringify(S));CB.set('shushi_hist',JSON.stringify(H.slice(-200)))}catch(e){}
 if(d.n&&d.n.v&&(d.n.t||0)>nameT()){kid=d.n.v;try{CB.set('shushi_name',kid);CB.set('shushi_name_t',String(d.n.t))}catch(e){}hiLai()}
 return n}
let syncT=null;function sync(now){if(!SYNC_URL||!fam)return Promise.resolve(-1);clearTimeout(syncT);
 const go=(k=0,acc=0)=>{lastSend=Date.now();const B=role()==='parent'?[]:LS('shushi_log',[]).slice(0,120),mt=B.reduce((m,x)=>Math.max(m,+x.t||0),0);
  const sg=syG(),pl=payload(B),pmt=payload.mt;return fetch(SYNC_URL,{method:'POST',body:pl}).then(r=>r.json()).then(j=>{if(j.ok===false)return -2;LW('shushi_synct',Date.now());syV4(j,sg,pmt);xtSet(j);
   let R=null;if(mt){R=LS('shushi_log',[]).filter(x=>x.t>mt);LW('shushi_log',R)}if(j.data&&j.data.x)mergeX(j.data.x);syBlobs(j);pvLive();const n=acc+(role()==='parent'?0:applyRemote(j.data));
   if(R&&R.length&&k<12)return go(k+1,n);if(n&&DATA.length)renderMap();return n}).catch(()=>-2)};
 if(now)return go();syncT=setTimeout(go,1500);return Promise.resolve(0)}
const save=()=>{const ok=CB.set(KEY,JSON.stringify(prog));if(!ok){if(!warned){warned=true;toast('Chưa lưu được tiến độ vì bộ nhớ trên máy đã đầy. Bố mẹ hãy sao lưu dữ liệu và giải phóng dung lượng.')}return false}sync();return true};
const vn=x=>String(x).replace('.',',');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const progOf=id=>typeof remoteProgReady!=='undefined'&&remoteProgReady&&role()==='parent'?[...Array(8)].map((_,i)=>!!((remoteProg[id]||0)>>i&1)):prog[id]||[];/* máy bố mẹ xem tiến độ của con */
const unitStars=u=>progOf(u.id).filter(Boolean).length;
const totalStars=()=>DATA.reduce((s,u)=>s+unitStars(u),0);

