/* ---------- đồng bộ hai máy ---------- */
function payload(B,bc){const p=role()==='parent',o={c:fam,g:syG(),d:p?{}:{p:bitsOf(),s:scoresOf(),h:histOf().slice(-120),n:{v:kid,t:nameT()}},x:xSend(),l:p?[]:B||LS('shushi_log',[]).slice(0,120),live:p?null:LIVE};
 if(!bc){o.ms=syMs();if(!p){const M=LS('shushi_mst',{}),mt=+(CB.get('cb_mt')||0),K=Object.keys(M).filter(k=>M[k]&&(+M[k].t||0)>mt).sort((a,b)=>M[a].t-M[b].t).slice(0,400);if(K.length){o.m={};K.forEach(k=>{const m=M[k];o.m[k]=[m.r||'',m.t,m.b!=null?m.b:mBox(m),m.d!=null?m.d:mDue(m)]});payload.mt=M[K[K.length-1]].t}else payload.mt=0}}
 return JSON.stringify(o)}
/* Đồng bộ v4 (2026-12-19h): thế hệ g do máy chủ cấp (xoá tiến độ không hồi sinh), mức thành thạo m gộp theo từng khoá (mới hơn thắng).
   Máy chủ cũ (v3) không trả v → app chạy như trước, không mất gì. */
function syG(){return +(CB.get('cb_g')||0)}function syMs(){return Math.max(0,+(CB.get('cb_ms')||0)-6e4)}
function syV4(j,sentG,mt){if(!j||!j.ok||!(j.v>=4))return;const g=+j.g||0,g0=syG();
 if(g>g0&&role()!=='parent'){const had=Object.keys(bitsOf()).some(k=>bitsOf()[k]);CB.set('cb_snap',JSON.stringify({t:Date.now(),g:g0,prog}));prog={};const P=(j.data&&j.data.p)||{};for(const k in P){const a=[];for(let i=0;i<8;i++)if(P[k]>>i&1)a[i]=true;prog[k]=a}
  try{CB.set(KEY,JSON.stringify(prog))}catch(e){}if(had)toast('Tiến độ trên máy này đã theo tiến độ chung của gia đình (bố mẹ đã xoá tiến độ ở máy khác). Bản cũ được cất lại trong máy.');if(DATA.length)renderMap()}
 if(g!==g0)CB.set('cb_g',String(g));
 if(mt&&sentG===g)CB.set('cb_mt',String(mt));
 if(j.m&&typeof j.m==='object'){const M=LS('shushi_mst',{});let ch=0;for(const k in j.m){const e=j.m[k];if(!Array.isArray(e)||!/^[tev]:/.test(k))continue;const t=+e[1]||0;if(!M[k]||t>(+M[k].t||0)){M[k]={r:String(e[0]||''),t,b:+e[2]||0,d:+e[3]||t};ch=1}}if(ch)LW('shushi_mst',M)}
 if(j.mt)CB.set('cb_ms',String(j.mt))}
async function rsDo(){if(SYNC_URL&&fam&&role()!=='parent'){const r=await syReset();if(!r)return 0;if(r===2){prog={};save();renderMap();return 2}}prog={};save();renderMap();return 1}
function syReset(){const msg=t=>{const q=$('#rsq');if(q)q.textContent=t};let ak=CB.get('cb_ak');if(!ak){const a=new Uint8Array(16);crypto.getRandomValues(a);ak=[...a].map(x=>x.toString(16).padStart(2,'0')).join('');CB.set('cb_ak',ak)}
 msg('Đang xoá trên máy chủ…');return fetch(SYNC_URL,{method:'POST',body:JSON.stringify({c:fam,op:'reset',ak})}).then(r=>r.json()).then(j=>{
  if(j&&j.ok&&j.v>=4){CB.set('cb_snap',JSON.stringify({t:Date.now(),g:syG(),prog}));CB.set('cb_g',String(+j.g||0));return 1}
  if(j&&j.deny){msg('Máy này chưa có quyền xoá tiến độ chung. Hãy xoá ở máy đã xoá lần đầu, hoặc khôi phục tệp sao lưu của máy đó rồi thử lại.');return 0}
  if(j&&j.ok&&!j.v){msg('Đã xoá trên máy này. Máy chủ đồng bộ chưa cập nhật nên sao có thể hiện lại khi đồng bộ.');return 2}
  msg('Máy chủ đang bận, bố mẹ thử lại sau ít phút.');return 0}).catch(()=>{msg('Cần có mạng để xoá tiến độ khi đã nối mã gia đình.');return 0})}
document.addEventListener('visibilitychange',()=>{if(!SYNC_URL||!fam)return;if(document.hidden){try{navigator.sendBeacon&&navigator.sendBeacon(SYNC_URL,payload(null,1))}catch(e){}}else sync(1)});
/* Cổng Góc bố mẹ: mật khẩu do bố mẹ đặt (lưu dạng băm trong máy, shushi_pw). Lần đầu: giải 1 phép nhân người lớn rồi đặt mật khẩu. Quên: giải phép nhân khó hơn rồi đặt lại. */
