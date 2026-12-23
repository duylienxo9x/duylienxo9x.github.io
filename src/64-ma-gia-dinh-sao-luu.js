/* ---------- góc bố mẹ & sticker ---------- */
/* đồng bộ: nút Đồng bộ ngay, gửi lại cả bài đã làm trước khi có mã */
let syncMsg='';
function seedLog(){if(role()==='parent')return;const Q=LS('shushi_log',[]),s=new Set(Q.map(e=>e.t+e.u));LS('shushi_alog',[]).forEach(e=>{if(Date.now()-e.t<8*864e5&&!s.has(e.t+e.u)){const o=Object.assign({},e);delete o.a2;Q.push(o);s.add(e.t+e.u)}});Q.sort((a,b)=>a.t-b.t);LW('shushi_log',Q.slice(-1500))}
function syncNow(pre){const m=$('#famMsg');if(m)m.textContent='Đang đồng bộ…';const h0=histOf().length;
 return sync(1).then(n=>n<0?(syncMsg='Chưa kết nối được, thử lại khi có mạng nhé.',0):pull().then(()=>{const h=histOf().length-h0;syncMsg=(pre?pre+' ':'')+'Đã đồng bộ lúc '+hm(Date.now())+(n>0?', nhận thêm '+n+' sao':'')+(h>0?', thêm '+h+' lần làm bài':'')+'.'})).then(()=>{if(!$('#modal').classList.contains('hide')&&$('#syncCard'))parentAll();setTimeout(()=>{syncMsg=''},60000)})}
/* mã số dài (không cần mạng): chữ → số */
function numEnc(s){const b=new TextEncoder().encode(s);let x=0n;b.forEach(v=>{x=x*256n+BigInt(v)});return ('9'+x.toString()).replace(/(\d{5})(?=\d)/g,'$1 ')}
function numDec(t){let x=BigInt(t.replace(/\D/g,'').slice(1)||'0');const b=[];while(x>0n){b.unshift(Number(x%256n));x/=256n}return new TextDecoder().decode(new Uint8Array(b))}
/* ---------- S1 sao lưu / khôi phục an toàn ---------- 
   Khôi phục có kiểm tra cấu trúc, sao lưu trước, thay thế dữ liệu ứng dụng và rollback nếu bất kỳ thao tác ghi nào thất bại.
   Bản Gọn không chứa shushi_scr nên giữ nguyên nét vẽ nháp hiện có trên máy đích. */
const SL_BO_QUA=['shushi_role','shushi_pw','cb_g','cb_ms','cb_mt','cb_snap','cb_sv','cb_bs'];
const SL_PREFIX=/^(shushi_|cb_)/;
async function slHash(s){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return ''}}
function slTai(obj,ten){const u=URL.createObjectURL(new Blob([JSON.stringify(obj)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=ten;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}
async function slTao(dayDu){const khoa={};CB.keys().filter(k=>SL_PREFIX.test(k)&&(dayDu||k!=='shushi_scr')).sort().forEach(k=>{const v=CB.get(k);if(v!=null)khoa[k]=v});
 const than=JSON.stringify(khoa),sha256=await slHash(than);if(!sha256)throw new Error('Không tạo được mã kiểm tra SHA-256. Hãy dùng trình duyệt hỗ trợ Web Crypto rồi thử lại.');
 return {loai:'cu-bong-sao-luu',schema:1,phienBan:APPV,day_du:!!dayDu,boQua:dayDu?[]:['shushi_scr'],ghiChu:dayDu?'Sao lưu Đầy đủ: mọi khoá shushi_* và cb_*.':'Sao lưu Gọn: KHÔNG gồm nét vẽ nháp (shushi_scr).',taoLuc:new Date().toISOString(),soKhoa:Object.keys(khoa).length,sha256,khoa}}
async function saoLuu(dayDu){const t=await slTao(dayDu);slTai(t,'cu-bong-sao-luu-'+(dayDu?'day-du':'gon')+'-'+t.taoLuc.slice(0,10)+'.json');const m=$('#slMsg');if(m)m.textContent=`Đã tạo tệp sao lưu ${dayDu?'Đầy đủ':'Gọn'}: ${t.soKhoa} phần dữ liệu. Hãy kiểm tra tệp đã tải về và giữ riêng tệp này.`;return t}
function slTom(k){const n=x=>{try{return JSON.parse(k[x]||'null')}catch(e){return null}},p=n('shushi_en_v1')||{},a=n('shushi_alog')||[];return {bai:Object.keys(p).filter(i=>Array.isArray(p[i])&&p[i].some(Boolean)).length,cau:Array.isArray(a)?a.length:0,ten:k.shushi_name||'',soKhoa:Object.keys(k).length,dungLuong:Object.entries(k).reduce((z,[x,v])=>z+x.length+String(v).length,0)}}
function slLoi(m,s){if(m)m.textContent=s}
async function khoiPhuc(file){const m=$('#slMsg');let t=null;try{if(!file||file.size>20*1024*1024)throw new Error('Tệp trống hoặc lớn hơn 20 MB.');t=JSON.parse(await file.text())}catch(e){slLoi(m,e.message||'Không đọc được tệp sao lưu.');return}
 if(!t||t.loai!=='cu-bong-sao-luu'||!t.khoa||typeof t.khoa!=='object'||Array.isArray(t.khoa)){slLoi(m,'Tệp không đúng định dạng sao lưu Cú Bông.');return}
 if(![0,1].includes(t.schema)||typeof t.day_du!=='boolean'||!t.sha256){slLoi(m,'Phiên bản hoặc cấu trúc tệp sao lưu không được hỗ trợ.');return}
 const keys=Object.keys(t.khoa);if(keys.length>10000){slLoi(m,'Tệp có quá nhiều mục dữ liệu, không khôi phục.');return}
 let tong=0;for(const k of keys){const v=t.khoa[k];if(!SL_PREFIX.test(k)||typeof v!=='string'||k.length>200||v.length>5*1024*1024){slLoi(m,'Tệp chứa tên khoá hoặc kiểu dữ liệu không hợp lệ: '+String(k).slice(0,80));return}tong+=k.length+v.length;if(tong>20*1024*1024){slLoi(m,'Dung lượng dữ liệu trong tệp vượt giới hạn 20 MB.');return}}
 const h=await slHash(JSON.stringify(t.khoa));if(!h||h!==t.sha256){slLoi(m,'Tệp đã bị sửa, bị cắt hoặc không xác minh được mã SHA-256; không khôi phục.');return}
 const moi=slTom(t.khoa),cu={};CB.keys().filter(k=>SL_PREFIX.test(k)).forEach(k=>{const v=CB.get(k);if(v!=null)cu[k]=v});const hien=slTom(cu);
 const demKhoa=x=>Object.keys(x).filter(k=>SL_PREFIX.test(k)&&!SL_BO_QUA.includes(k)&&!(k==='shushi_scr'&&!t.day_du)).length;
 const giam=moi.bai<hien.bai||moi.cau<hien.cau||demKhoa(t.khoa)<demKhoa(cu);
 m.innerHTML='';const box=document.createElement('div');box.className='pcard';
 const p=document.createElement('p');p.className='note';p.textContent=`Tệp: ${t.taoLuc&&Number.isFinite(Date.parse(t.taoLuc))?new Date(t.taoLuc).toLocaleString('vi-VN'):'không rõ'} · ${t.day_du?'Sao lưu Đầy đủ':'Sao lưu Gọn'} · ${moi.soKhoa} mục · ${(moi.dungLuong/1024).toFixed(1)} KB. Tiến độ trong tệp: ${moi.bai} bài đã học, ${moi.cau} câu nhật ký. Máy hiện tại: ${hien.bai} bài, ${hien.cau} câu. ${t.day_du?'Tệp có cả nét vẽ nháp.':'Tệp không có nét vẽ nháp; nét vẽ trên máy này sẽ được giữ nguyên.'} Vai trò, mật khẩu và cài đặt cục bộ được bảo vệ.`;
 const ok=document.createElement('button');ok.className='big';ok.textContent='Khôi phục';const huy=document.createElement('button');huy.className='ghost';huy.textContent='Huỷ';
 if(giam){const canh=document.createElement('p');canh.className='note';canh.style.cssText='border:2px solid #d97706;border-radius:12px;padding:10px;background:rgba(217,119,6,.10)';canh.textContent='⚠️ CẢNH BÁO: Tệp này có ít dữ liệu hơn máy hiện tại (ít bài đã học, ít câu nhật ký hoặc ít mục dữ liệu hơn). Có thể bạn đã chọn nhầm bản sao lưu cũ. Hãy huỷ và chọn tệp khác nếu không chắc chắn.';const xac=document.createElement('label');xac.style.cssText='display:flex;gap:8px;align-items:flex-start;margin:10px 0';const cb=document.createElement('input');cb.type='checkbox';cb.style.cssText='width:20px;height:20px;flex:0 0 auto;margin-top:3px';const txt=document.createElement('span');txt.textContent='Tôi đã kiểm tra ngày tạo và nội dung, vẫn muốn khôi phục từ tệp này.';xac.append(cb,txt);cb.onchange=()=>{ok.disabled=!cb.checked};ok.disabled=true;box.append(p,canh,xac)}else box.append(p);
 huy.onclick=()=>{m.textContent=''};box.append(ok,huy);m.appendChild(box);
 ok.onclick=async()=>{ok.disabled=true;huy.disabled=true;
  let backup;try{backup=await saoLuu(true);if(!backup.sha256)throw new Error('Không xác minh được bản sao lưu trước khôi phục.');}
  catch(e){slLoi(m,'Không tạo được bản sao lưu an toàn trước khi khôi phục. Đã dừng, dữ liệu hiện tại chưa bị thay đổi. '+(e.message||''));return}
  const giu=new Set(SL_BO_QUA);if(!t.day_du)giu.add('shushi_scr');
  const dich=Object.create(null);for(const k of keys)if(!giu.has(k))dich[k]=t.khoa[k];
  for(const k of Object.keys(cu))if(giu.has(k)&&cu[k]!=null)dich[k]=cu[k];
  if(!t.day_du&&cu.shushi_scr!=null)dich.shushi_scr=cu.shushi_scr;
  const laKhoa=k=>SL_PREFIX.test(k);
  const phucHoi=()=>{let ok=true;for(const k of CB.keys().filter(laKhoa))if(!CB.remove(k))ok=false;for(const k of Object.keys(cu))if(!CB.set(k,cu[k]))ok=false;const ks=CB.keys().filter(laKhoa).sort(),mong=Object.keys(cu).sort();if(ks.join('|')!==mong.join('|'))ok=false;for(const k of mong)if(CB.get(k)!==cu[k])ok=false;return ok};
  try{
   for(const k of CB.keys().filter(k=>laKhoa(k)&&!Object.prototype.hasOwnProperty.call(dich,k)))if(!CB.remove(k))throw new Error('Không thể loại bỏ dữ liệu cũ '+k+'.');
   for(const k of Object.keys(dich))if(!CB.set(k,dich[k]))throw new Error('Không ghi được mục '+k+' (có thể bộ nhớ đã đầy).');
   if(!CB.set('cb_mt','0'))throw new Error('Không cập nhật được trạng thái khôi phục.');
   const mong=Object.assign(Object.create(null),dich,{cb_mt:'0'}),ks=CB.keys().filter(laKhoa).sort(),mk=Object.keys(mong).sort();
   if(ks.join('|')!==mk.join('|'))throw new Error('Kiểm tra sau khôi phục không khớp danh sách dữ liệu.');
   for(const k of mk)if(CB.get(k)!==mong[k])throw new Error('Kiểm tra sau khôi phục không khớp mục '+k+'.');
  }catch(e){const rollback=phucHoi();slLoi(m,rollback?'Khôi phục không thành công hoặc kiểm tra sau ghi không đạt. Cú Bông đã phục hồi và xác minh dữ liệu trước đó trên máy này. Bản sao lưu trước khôi phục cũng đã được tải về. Chi tiết: '+e.message:'LỖI NGHIÊM TRỌNG: thao tác khôi phục lỗi và không thể xác minh rollback hoàn tất. Hãy giữ tệp sao lưu vừa tải về, không đóng trình duyệt và liên hệ hỗ trợ.');return}
    slLoi(m,'Khôi phục và kiểm tra dữ liệu thành công. Đang tải lại Cú Bông…');setTimeout(()=>location.reload(),800)
 }
}
function slCard(){return `<div class="pcard"><b>💾 Sao lưu dữ liệu học của con</b><p class="note" style="margin:4px 0">Tải tệp về máy để giữ. <b>Đầy đủ</b>: mọi dữ liệu học, kể cả nét vẽ nháp (không gồm bản ghi giọng đọc của con). <b>Gọn</b>: bỏ nét vẽ nháp nên tệp nhỏ hơn. Nên sao lưu Đầy đủ mỗi tuần.</p><div class="row" style="justify-content:flex-start"><button class="ghost" id="slFull">💾 Sao lưu Đầy đủ</button><button class="ghost" id="slGon">Sao lưu Gọn</button><label class="ghost" style="display:inline-flex;align-items:center;min-height:48px;padding:0 14px;border-radius:12px;cursor:pointer">📂 Khôi phục từ tệp<input type="file" id="slFile" accept=".json,application/json" style="display:none"></label></div><div id="slMsg" class="note"></div></div>`}
if(TST)Object.assign(window.__cb,{slTao,saoLuu,khoiPhuc,rsDo,sync,syG,prog:()=>prog});
function slOn(){const f=$('#slFull'),g=$('#slGon'),i=$('#slFile'),run=d=>saoLuu(d).catch(e=>slLoi($('#slMsg'),'Không tạo được tệp sao lưu: '+(e.message||'lỗi không xác định')));if(f)f.onclick=()=>run(true);if(g)g.onclick=()=>run(false);if(i)i.onchange=e=>{const x=e.target.files&&e.target.files[0];if(x)khoiPhuc(x);e.target.value=''}}
function mathVariantAssignmentPanel(screen){
 const all=mathVariantData().filter(v=>v.sourceKind==='exam').slice().sort((a,b)=>(+b.createdAt||0)-(+a.createdAt||0)),ids=new Set(Array.isArray(screen.mathVariantIds)?screen.mathVariantIds:[]),enabled=mathVariantsEnabled();
 const rows=all.map(v=>{const parent=(ALL.toan||[]).find(u=>u.id===v.parentId),topic=v.chap||parent?.chap||'Chưa phân loại',weeks=v.weeks||parent?.weeks||[];return `<label class="math-assign-item"><input type="checkbox" data-assigned-variant="${esc(v.id)}" ${ids.has(v.id)?'checked':''}><span><b>🔁 ${esc(parent?.title||v.title||'Đề Toán')} · Đề biến thể ${v.number||1}</b><small>${esc(topic)} · ${weeks.length?'Tuần '+weeks.join(', '):'Chưa gắn tuần'} · ${(v.attempts||[]).length} lượt làm</small></span></label>`}).join('');
 return `<div class="pcard" id="mathVariantAssignment"><h4>🔁 Đề kiểm tra Toán biến thể</h4><p class="note" style="margin:0 0 8px">Đề biến thể được tạo tự động sau khi con hoàn thành một đề kiểm tra Toán có ngân hàng câu hỏi hỗ trợ sinh đề. Cấu trúc và mức điểm được giữ tương đương, dữ kiện được sinh lại. Tích từng đề để giao cho con; đề xuất hiện dưới đề kiểm tra gốc. Bỏ tích chỉ ẩn đề khỏi nhiệm vụ, không xóa đề hoặc lịch sử.</p><label style="display:flex;gap:8px;align-items:flex-start;margin:8px 0"><input type="checkbox" data-math-variants-toggle ${enabled?'checked':''}><span><b>Tự động tạo đề biến thể sau mỗi đề kiểm tra Toán</b><small style="display:block;color:var(--mute)">Tắt tùy chọn này không xóa các đề đã tạo.</small></span></label><p class="note" id="mathVariantAssignCount" style="margin:4px 0 8px">Đã giao ${ids.size} / ${all.length} đề.</p>${all.length?`<div class="math-assign-list">${rows}</div>`:'<div class="math-assign-empty">Chưa có đề kiểm tra biến thể nào. Bật tự động tạo, sau đó cho con hoàn thành một đề kiểm tra Toán có hỗ trợ sinh câu hỏi.</div>'}</div>`;
}
