/* ---- trang Giao bài ---- */
let pvPage='set',pvShown='',pvQ='',pvMore=false,cqWay='';
const pvOpen=new Set();/* mục Thiết lập đang mở: vẽ lại trang vẫn giữ */
const pvS=(id,t,sub)=>`<details class="pvsec" id="${id}" ${pvOpen.has(id)?'open':''}><summary><span><b>${t}</b><small>${sub}</small></span></summary><div class="pvsb">`;
const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase();
const uLabel=u=>SUBJ[subOf(u)].ic+' '+(u.custom?'Đề riêng':(u.lb||SUBJ[subOf(u)].label)+' '+u.no);
function gvRow(u,why){const g=gvList().find(x=>x.id===u.id&&!x.ok);return `<button type="button" class="pvgv" ${g?'disabled':''} data-give="${esc(u.id)}"><span><b>${esc(u.title)}</b><small>${esc(uLabel(u))}${why?' · '+esc(why):''}</small></span><i>${g?'✓ Đã giao':'＋ Giao'}</i></button>`}
function gvSuggest(){const w=wkNow(),seen=new Set(gvList().filter(x=>!x.ok).map(x=>x.id)),out=[],add=(u,y)=>{if(u&&!seen.has(u.id)&&out.length<3){seen.add(u.id);out.push([u,y])}};
 psAll().S.filter(x=>x.s!=='toan'&&!x.u.test&&!x.u.custom&&(x.d.st==='cn'||x.d.st==='ol')).sort((a,b)=>b.d.last-a.d.last).slice(0,3).forEach(x=>add(x.u,x.d.st==='ol'?'con cần ôn lại':'con còn hay sai'));
 (ALL.tv||[]).filter(u=>!u.custom&&(u.weeks||[]).includes(w)&&firstUndone(u)>=0).slice(0,2).forEach(u=>add(u,'bài của tuần '+w));return out}
function gvFind(q){let W=0;const T=fold(q).replace(/tuan\s*(\d+)/,(m,n)=>{W=+n;return ' '}).split(/\s+/).filter(Boolean);if(!T.length&&!W)return null;return Object.values(ALL).flat().filter(u=>{if(W&&!(u.weeks||[]).includes(W))return false;const s=' '+fold([SUBJ[subOf(u)].name,u.lb||SUBJ[subOf(u)].label,u.no,u.title,u.vi,u.sgk?'bai '+u.sgk:'',(u.weeks||[]).map(x=>'tuan '+x).join(' '),u.test?'de kiem tra':'',u.lv||''].join(' '))+' ';return T.every(t=>/^\d+$/.test(t)?new RegExp('\\D'+t+'\\D').test(s):s.includes(t))})}
function gvResHtml(){const R=gvFind(pvQ);if(!R)return gvSuggest().map(([u,y])=>gvRow(u,y)).join('')||'<p class="pvmu" style="margin:0">Gõ tên bài hoặc số tuần để tìm.</p>';return (R.slice(0,8).map(u=>gvRow(u,(u.weeks||[]).length?'tuần '+u.weeks.join(', '):'')).join('')||'<p class="pvmu" style="margin:0">Không thấy bài nào. Thử từ khác, ví dụ “tuần 16” hoặc “chia”.</p>')+(R.length>8?`<p class="pvmu" style="margin:0">Còn ${R.length-8} bài nữa, gõ rõ hơn để lọc.</p>`:'')}
/* ---------- Khung Toán theo chủ đề ở trang Giao bài (bản 2026-12-22b) ----------
 Bài xếp theo chủ đề SGK (trường chap); đề nằm dưới chủ đề cuối cùng nó kiểm tra, đề phủ từ 4 chủ đề trở lên nằm ở chủ đề ôn tập (7 hoặc 14); grp khác 'lop' vào Nâng cao.
 Đề kiểm tra bài nào: mỗi dạng câu (gen) thuộc bài dạy nó đầu tiên theo tuần. Thêm bài/đề vào toan.json thì khung tự xếp, không cần khai báo thêm. */
let mtO=null;
/* dạng chưa có bài học riêng nhưng SGK học kì 1 có dạy: tính hai dấu phép tính (Bài 22–24), so sánh phép tính (Bài 33) */
const MT_SGK=['bieu-thuc','so-sanh-bt'];
function mtMap(){const A=(ALL.toan||[]).filter(u=>!u.custom),lop=u=>(u.grp||'lop')==='lop',tn=u=>+((u.chap||'').match(/^Chủ đề (\d+)/)||[])[1]||0,base=g=>g.replace(/-go$/,''),L=A.filter(u=>!u.test&&lop(u)&&tn(u)),own={},home={},cov={};
 L.slice().sort((a,b)=>((a.weeks||[])[0]||99)-((b.weeks||[])[0]||99)).forEach(u=>(u.gen||[]).forEach(g=>{const k=base(g);if(!own[k])own[k]=u}));
 A.forEach(u=>{if(!u.test){const m=lop(u)?(tn(u)?u:L.find(x=>x.sgk&&x.sgk===u.sgk)):null;home[u.id]=m?tn(m):0;return}
  const G=(u.gen||[]).concat((u.exam||[]).flatMap(e=>e.gen||[])),C=[...new Set(G.map(g=>own[base(g)]).filter(Boolean))].sort((a,b)=>((a.weeks||[])[0]||99)-((b.weeks||[])[0]||99)),n=[...new Set(C.map(tn))];
  cov[u.id]={L:C,adv:G.some(g=>!own[base(g)]&&!MT_SGK.includes(g))};home[u.id]=!lop(u)||!n.length?0:n.length>3?(Math.max(...n)<8?7:14):Math.max(...n)});
 return{A,L,home,cov,tn,tops:[...new Set(L.map(tn))].sort((a,b)=>a-b),name:n=>L.find(u=>tn(u)===n).chap.replace(/^Chủ đề \d+:\s*/,'')}}
/* kì kiểm tra sắp tới: từ 3 tuần trước kì cuối (tuần 18, 35) thì báo kì cuối, còn lại báo đề của chủ đề gần nhất */
function mtNext(M,w){const T=M.A.filter(u=>u.test&&M.home[u.id]&&(u.weeks||[]).length),end=u=>Math.max(...u.weeks),fin=w>=15&&w<=18?7:w>=32?14:0,c=(fin?T.filter(u=>M.home[u.id]===fin):T.filter(u=>end(u)>=w)).sort((a,b)=>end(a)-end(b));if(!c.length)return null;
 const n=fin||M.home[c[0].id],E=M.A.filter(u=>u.test&&M.home[u.id]===n),W=fin?Math.max(...T.filter(u=>M.home[u.id]===n).map(end)):end(c[0]);
 return{t:n===7?'Kiểm tra cuối học kì 1':n===14?'Kiểm tra cuối năm':'Kiểm tra '+M.name(n),W,L:[...new Set(E.flatMap(u=>M.cov[u.id].L))]}}
function mtHtml(){const M=mtMap(),w=wkNow(),D={},GV=new Set(gvList().filter(x=>!x.ok).map(x=>x.id)),H=histOf();if(!M.L.length)return '';psAll().S.forEach(x=>D[x.u.id]=x.d);
 const weak=u=>D[u.id]&&(D[u.id].st==='cn'||D[u.id].st==='ol'),wkT=u=>(u.weeks||[]).length?'tuần '+(u.weeks.length>1?u.weeks[0]+'–'+u.weeks[u.weeks.length-1]:u.weeks[0]):'',
 stT=u=>D[u.id]?PS_ST[D[u.id].st][1]:unitStars(u)?'Con đã làm ⭐ '+Math.min(unitStars(u),nSteps(u))+'/'+nSteps(u):'Chưa học',
 dot=u=>{const s=D[u.id]&&PS_ST[D[u.id].st];return `<span class="pvdot" style="background:${s?s[2]:'#7b8189'}" aria-hidden="true">${s?s[0]:'·'}</span>`},
 btn=u=>GV.has(u.id)?`<button type="button" class="ghost mton" data-ungive="${esc(u.id)}" aria-label="Bỏ giao ${esc(u.title)}">✓ Đã giao</button>`:`<button type="button" class="ghost" data-give="${esc(u.id)}" aria-label="Giao ${esc(u.title)}">＋ Giao</button>`,
 det=(k,cls,b,s,h)=>`<details class="${cls}" data-mt="${k}" ${mtO.has(k)?'open':''}><summary><span><b>${b}</b>${s?`<small>${s}</small>`:''}</span></summary><div>${h}</div></details>`,
 row=u=>{if(!u.test)return `<div class="mtr">${dot(u)}<span><b>${esc(u.title)}</b><small>${[stT(u),u.sgk&&'SGK '+esc(u.sgk),wkT(u)].filter(Boolean).join(' · ')}</small></span>${btn(u)}</div>`;
  const C=M.cov[u.id],h=H.filter(e=>e.i===u.id).pop(),n=C.L.filter(weak).length;
  const sm=[h&&'Lần gần nhất '+String(h.s).replace('.',',')+'/10',C.L.length&&M.home[u.id]?`gồm ${C.L.length} bài${n?', <strong>'+n+' bài con còn yếu</strong>':''}`:''].filter(Boolean).join(' · ')||esc(u.vi||''),tt=`<b>${esc(u.title)}</b><small>${sm}</small>`;
  return `<div class="mtr"><span aria-hidden="true">📝</span>${C.L.length&&M.home[u.id]?`<details class="mtc" data-mt="d${esc(u.id)}" ${mtO.has('d'+u.id)?'open':''}><summary><span>${tt}</span></summary><p class="pvmu">${esc(u.vi||'')}</p>${C.L.map(x=>`<p>${D[x.id]?PS_ST[D[x.id].st][0]:'·'} ${esc(x.title)} <span class="pvmu">(${stT(x).toLowerCase()})</span></p>`).join('')}${C.adv?'<p>➕ Có vài câu nâng cao, ngoài các bài trên</p>':''}</details>`:`<span>${tt}</span>`}${btn(u)}</div>`},
 sum=(a,t)=>{const k=a.filter(u=>D[u.id]&&D[u.id].st==='tt').length,c=a.filter(weak).length;return (a.some(u=>D[u.id])?`${k}/${a.length} bài thành thạo${c?` · <strong>${c} bài còn yếu</strong>`:''}`:a.length+' bài')+(t.length?` · ${t.length} đề`:'')},
 at=n=>M.A.filter(u=>M.home[u.id]===n),topic=(n,cur)=>{const U=at(n),a=U.filter(u=>!u.test),t=U.filter(u=>u.test),o=!t.length&&M.A.find(u=>u.test&&M.home[u.id]&&!/^(7|14)$/.test(M.home[u.id])&&M.cov[u.id].L.some(x=>M.tn(x)===n));
  return det('c'+n,'mtt',`${cur?'📍 ':''}${n}. ${esc(M.name(n))}`,sum(a,t),a.map(row).join('')+(t.length?'<p class="mtl">Đề kiểm tra</p>'+t.map(row).join(''):`<p class="pvmu">Chưa có đề riêng${o?'. Có trong đề “'+esc(o.title.replace(/^Kiểm tra:\s*/,''))+'”':''}.</p>`))},
 cur=M.tops.filter(n=>M.L.some(u=>M.tn(u)===n&&(u.weeks||[]).includes(w)));
 if(!mtO)mtO=new Set(cur.length?['c'+cur[0]]:['hk'+(w<=18?1:2)]);
 const N=mtNext(M,w);let nx='';if(N&&!(exOn()&&/cuối học kì 1/.test(N.t))){/* mùa ôn thi: thẻ Lịch ôn thi lo phần này */const cnt=k=>N.L.filter(u=>k==='no'?!D[u.id]:D[u.id]&&D[u.id].st===k).length,Y=N.L.filter(weak).sort((a,b)=>D[a.id].P-D[b.id].P).slice(0,5),left=Y.filter(u=>!GV.has(u.id)),d=new Date(tuanNgay(N.W-w));
  nx=`<div class="mtn"><b>Sắp tới: ${esc(N.t)}</b><small>${N.W===w?'Khoảng tuần này':`Khoảng tuần ${N.W} (từ ${d.getDate()}/${d.getMonth()+1})`}, lịch ước tính</small><p>🤖 ${['tt','ht','ol','cn'].filter(cnt).map(k=>PS_ST[k][0]+' '+cnt(k)+' '+PS_ST[k][1].toLowerCase()).concat(cnt('no')+cnt('cd')?['? '+(cnt('no')+cnt('cd'))+' chưa đủ dữ liệu']:[]).join(', ')}</p>${Y.length?`<p><b>Nên ôn trước:</b> ${Y.map(u=>esc(u.title)).join('; ')}</p>${left.length?`<button type="button" class="big" id="mtWeak" data-ids="${left.map(u=>esc(u.id)).join(',')}">＋ Giao ${left.length} bài cần ôn</button>`:'<p>✓ Đã giao các bài cần ôn</p>'}`:N.L.some(u=>D[u.id])?'<p>Trong các bài đã đủ dữ liệu, chưa thấy bài nào cần ôn gấp.</p>':''}</div>`}
 const rest=h=>M.tops.filter(n=>(h===1?n<8:n>7)&&!cur.includes(n)),hk=h=>{const R=rest(h);return R.length?det('hk'+h,'mth','Học kì '+h+(cur.some(n=>h===1?n<8:n>7)?', chủ đề khác':''),R.length+' chủ đề',R.map(n=>topic(n)).join('')):''},X0=at(0);
 return `<h4>📘 Toán theo chủ đề</h4>${nx}${cur.map(n=>topic(n,1)).join('')}${hk(1)}${hk(2)}${X0.length?det('nc','mth','Nâng cao và tư duy',X0.filter(u=>!u.test).length+' bài · '+X0.filter(u=>u.test).length+' đề, ngoài sách giáo khoa',X0.map(row).join('')):''}`}
function mtOn(re){const B=$('#modalBox');B.querySelectorAll('[data-mt]').forEach(d=>d.ontoggle=()=>{mtO[d.open?'add':'delete'](d.dataset.mt)});
 const b=$('#mtWeak');if(b)b.onclick=()=>{const L=b.dataset.ids.split(',');let k=0;for(const id of L){if(!giveIt(id))break;k++}if(k)toast(k===L.length?gvSaid(`Đã giao ${k} bài cần ôn.`):`Đã giao ${k}/${L.length} bài cần ôn, vì danh sách đã quá dài.`);re()}}
function gvSent(){const e=X().screen;if(!e||role()!=='parent')return '';if(!fam)return '⚠️ Máy này chưa nối mã gia đình nên bài giao chưa sang máy con. Mở ⚙️ Thiết lập › Kết nối thiết bị.';
 const L=gvList(),v5=syVer()>=5;if(L.some(x=>(blErr['q'+x.id]||{}).full))return '⚠️ Kho đồng bộ đã đầy nên có đề chưa sang máy con. Bố mẹ xoá bớt đề riêng cũ rồi mở lại app.';if(L.some(x=>blErr['q'+x.id]))return '⚠️ Có đề quá nặng (nhiều hình) nên chưa gửi được. Bố mẹ bớt hình hoặc chia thành 2 đề.';
 if((X().ack&&X().ack.v)===e.t)return '📲 Máy con đã nhận.';
 if(!v5&&(L.some(x=>x.u&&x.u.custom||x.v)||JSON.stringify(scSlim(e.v)).length>300))return '⚠️ Máy đồng bộ chưa cập nhật nên phần này chưa sang được máy con.';
 return LS('shushi_synct',0)>=e.t?'✓ Đã gửi. Máy con nhận khi mở app.':'⏳ Đang gửi…'}
function gvListHtml(){const L=gvList(),H=histOf();if(!L.length)return '<p class="pvmu" style="margin:0">Chưa giao thêm bài nào. App vẫn tự giao bài hằng ngày ở trên.</p>';const s=gvSent();
 return L.map(x=>{const n=x.u?nSteps(x.u):1,k=x.u?Math.min(unitStars(x.u),n):0,h=H.filter(e=>e.i===x.id&&e.t/1e3-1767225600>=x.at-1).pop();return `<div class="pvgvd"><span><b>${esc(gvName(x))}</b><small>${x.ok?'✅ Con đã xong':k&&k<n?'◐ Đang làm '+k+'/'+n+' chặng':'⬜ Chưa làm'}${h?' · '+String(h.s).replace('.',',')+'/10 điểm':''}</small></span>${x.ok?`<button type="button" class="ghost" data-regive="${esc(x.id)}" data-v="${x.v?1:''}">Giao lại</button>`:`<button type="button" class="ghost" data-ungive="${esc(x.id)}">Bỏ</button>`}</div>`}).join('')+(s?`<p class="pvmu" id="gvSent" style="margin:4px 0 0">${s}</p>`:'')}
function tdParent(){const t=X().tp&&X().tp.v,kidSaid=role()==='parent'&&t&&t.d===dayStr()&&t.s;if(!kidSaid)return{note:role()==='parent'&&fam?'Con chưa mở app hôm nay. Dự kiến:':'',L:getPlan().items};
 return{note:'',L:t.s.split(',').map(z=>{const[k,id,i,ok]=z.split(':');if(k==='r')return{ok:+ok,why:WHY_REV};if(k==='h')return{ok:+ok,why:WHY_NH};if(k==='k')return{ok:+ok,why:WHY_KT};if(k==='l')return{ok:+ok,why:loiWhy(id)};if(k==='n')return{ok:0,why:'🎯 … và '+(+id||0)+' bài bố mẹ giao nữa'};if(k==='v'){const v=mathVariantData().find(x=>x.id===id);return{ok:+ok,why:'🎯 Bố mẹ giao: '+(v?v.title:'Đề luyện')}}const u=uById(id);return{ok:+ok,why:u?(k==='a'?'🎯 Bố mẹ giao: '+u.title:k==='x'?exWhy(u,+i):whyOf(u,+i)):'Bài khác'}})}}
/* hai chặng liền nhau của cùng một bài (Cùng học, Luyện tập) hiện chung một dòng */
const tdRows=L=>L.reduce((R,x)=>{const k=x.why.lastIndexOf(' · '),h=k>0?x.why.slice(0,k):'',p=R[R.length-1];if(h&&p&&p.h===h){p.why+=' + '+x.why.slice(k+3);p.half=p.ok!==!!x.ok;p.ok=p.ok&&!!x.ok}else R.push({why:x.why,ok:!!x.ok,h});return R},[]);
const tdHtml=()=>{const T=tdParent();return (T.note?`<p class="pvmu" style="margin:0 0 4px">${T.note}</p>`:'')+`<ol class="pvtd">${tdRows(T.L).map(x=>`<li>${x.ok?'✅':x.half?'◐':'⬜'} ${esc(x.why)}</li>`).join('')||'<li>Chưa có bài</li>'}</ol>`};
function pvLive(){if($('#modal').classList.contains('hide'))return;const a=$('#gvGiven'),b=$('#pvToday');if(a&&pvPage==='assign'){a.innerHTML=gvListHtml();gvOn();if(b){b.innerHTML=gvWarn()+tdHtml();ptabsOn()}if(esWait().length!==+(a.dataset.es||0)&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))parentAll(1)}}
function gvOn(){const B=$('#modalBox'),re=b=>{const id=b&&b.closest('#pvToan')&&(b.dataset.give||b.dataset.ungive),y=id?b.getBoundingClientRect().top:0;parentAll(1);if(id){const n=B.querySelector(`#pvToan [data-give="${id}"],#pvToan [data-ungive="${id}"]`);if(n){B.scrollTop+=n.getBoundingClientRect().top-y;n.focus({preventScroll:true})}}};mtOn(re);exCardOn();
 B.querySelectorAll('[data-give]').forEach(b=>b.onclick=()=>{if(giveIt(b.dataset.give)){toast(gvSaid('Đã giao. Bài đứng đầu danh sách của con.'));re(b)}});
 B.querySelectorAll('[data-regive]').forEach(b=>b.onclick=()=>{if(giveIt(b.dataset.regive,!!b.dataset.v)){toast(gvSaid('Đã giao lại.'));re()}});
 B.querySelectorAll('[data-ungive]').forEach(b=>b.onclick=()=>{ungive(b.dataset.ungive);re(b)});
 B.querySelectorAll('[data-cx]').forEach(b=>b.onclick=()=>{if(b.dataset.y!=='1'){b.dataset.y='1';b.textContent='Bấm lần nữa để xoá';return}const x=X(),id=b.dataset.cx;x.custom.v=x.custom.v.map(u=>u.id===id?{id,subject:u.subject,createdAt:u.createdAt,del:1,t:Date.now()}:u);LW('shushi_x',x);ungive(id);applyCustomUnits();re()})}
/* danh sách bài ở lớp: chỉ bài học (clOk). Toán, Tiếng Việt theo tuần ±1; Tiếng Anh không có tuần nên hiện đủ Unit */
function clOpts(s,w){const on=clPick(s),L=(ALL[s]||[]).filter(clOk),W=u=>u.weeks||[],G=s==='en'?[1,2].map(k=>['Học kì '+k,L.filter(u=>(u.chap?/2$/.test(u.chap):u.no>8)===(k===2))]):[['Tuần này (tuần '+w+')',L.filter(u=>W(u).includes(w))],['Tuần trước',L.filter(u=>W(u).includes(w-1)&&!W(u).includes(w))],['Tuần sau',L.filter(u=>W(u).includes(w+1)&&!W(u).includes(w)&&!W(u).includes(w-1))]];
 if(on&&!G.some(g=>g[1].includes(on)))G.unshift(['Đang chọn',[on]]);
 const nm=u=>s==='en'?(u.kind?'':'Unit '+u.no+' · ')+u.title:(u.sgk&&u.sgk!==u.title?(s==='toan'?'SGK ':'')+u.sgk+' · ':'')+u.title;
 return `<option value="">Tự chọn</option>`+G.filter(g=>g[1].length).map(g=>`<optgroup label="${g[0]}">${g[1].map(u=>`<option value="${u.id}" ${u===on?'selected':''}>${esc(nm(u))}</option>`).join('')}</optgroup>`).join('')}
function assignPage(w){const C=customLive().slice().reverse(),V=mathVariantData(),H=histOf(),deRow=u=>{const h=H.filter(e=>e.i===u.id).pop();return `<div class="pvgvd">${gvRow(u,u.pk?(h?'lần gần nhất '+String(h.s).replace('.',',')+'/10':'con chưa làm')+' · '+pkNote(u):(u.questions||[]).length+' câu'+(u.timeLimit?' · '+u.timeLimit+' phút':''))}${u.pk?'':`<button type="button" class="ghost" data-cx="${esc(u.id)}" aria-label="Xoá đề">🗑</button>`}</div>`};
 return `${esCard()}
 <div class="pcard" id="pvWk"><h4>🤖 App tự giao bài mỗi ngày</h4><p class="pvmu" style="margin:0 0 6px">App chọn theo tuần học và phần con còn yếu.</p><div id="pvToday">${gvWarn()+tdHtml()}</div>
 <div class="pvwkr"><b>Lớp học tuần</b><button class="ghost" id="wkM" aria-label="Lùi 1 tuần">−</button><b style="font-size:24px;min-width:36px;text-align:center">${w}</b><button class="ghost" id="wkP" aria-label="Thêm 1 tuần">+</button></div>
 ${tetHtml()}
 <p class="pvas"><b>Bài hôm nay ở lớp</b> <span class="pvmu">(không bắt buộc)</span></p>
 <div class="pvcls">${PV_SUB.map(s=>`<label class="pvas"><span>${SUBJ[s].name}</span><select data-cl="${s}">${clOpts(s,w)}</select></label>`).join('')}</div>${PV_SUB.some(clPick)?`<p class="pvmu" id="clSum" style="margin:6px 0 0">Đã chọn: ${PV_SUB.map(clPick).filter(Boolean).map(u=>esc(clName(u))).join('; ')}</p>`:''}</div>
 ${exCard()}
 <div class="pcard" id="pvGive"><h4>➕ Giao thêm một bài</h4><p class="pvmu" style="margin:0 0 6px">Bấm ＋ Giao là xong. Bài đứng đầu “Bài hôm nay” của con, các bài khác vẫn còn.</p>
 <input id="gvQ" type="search" value="${esc(pvQ)}" placeholder="Tìm bài: tuần 16, đồng hồ, đề kiểm tra…" aria-label="Tìm bài để giao"><div id="gvRes">${gvResHtml()}</div>
 <h4 style="margin:12px 0 6px">📋 Đã giao</h4><div id="gvGiven" data-es="${esWait().length}">${gvListHtml()}</div></div>
 <div class="pcard" id="pvDe">${C.length||!PACK.length?`<h4>📝 Đề của bố mẹ (${C.length+PACK.length})</h4>`:''}${PACK.length?pvS('pvPk',(C.length?'📚 ':'📝 ')+PACK.length+' đề Toán HK1 '+(C.length?'có sẵn':'của bố mẹ'),'')+'<p class="pvmu" style="margin:0 0 6px">Vài câu trong đề thuộc sách học kì 2: khả năng xảy ra (câu 9) và đổi đề-xi-mét. Con sai những câu này là bình thường. “Câu 15 khó” là toán nâng cao, cần suy luận hoặc hai bước.</p>'+PACK.map(deRow).join('')+'</div></details>':''}${C.slice(0,4).map(deRow).join('')}${C.length>4?pvS('pvOld','Xem '+(C.length-4)+' đề nhập trước đó','Bấm để mở hết')+C.slice(4).map(deRow).join('')+'</div></details>':''}${C.length||PACK.length?'':'<p class="pvmu" style="margin:0 0 6px">Nhập từ file Word, dán chữ, hoặc tự soạn.</p>'}
 <button type="button" class="big" id="pvMake">Tạo đề riêng</button></div>
 <div class="pcard" id="pvToan">${mtHtml()}</div>`}
function cqClear(){Object.assign(customDraft,{question:'',a:'',b:'',c:'',d:'',answer:0,why:'',shortAnswer:'',sampleAnswer:'',images:[],editAt:null})}
/* ---------- Góc bố mẹ: khung ba trang Giao bài, Tạo đề, Thiết lập ----------
   Mỗi trang có một cặp hàm: ...Html() vẽ, ...On() gắn nút. Cả ba trang luôn được vẽ, trang không xem thì ẩn (.hide). */
function giaoBaiThemHtml(){const screen=(X().screen&&X().screen.v)||{};
 return `<details class="pcard" id="pvMore" ${pvMore?'open':''}><summary><b>⚙️ Tuỳ chọn thêm</b> <small class="pvmu">chỉ hiện bài được chọn, đề Toán biến thể</small></summary>
 <div id="pvMode"><p class="pvmu" style="margin:8px 0">Bình thường không cần chỉnh phần này. Chế độ “Chỉ hiện…” dùng khi muốn con tập trung; hết ngày hoặc làm xong thì app tự về bình thường.</p><label><b>Chế độ học của con</b><br><select id="kidWorkMode" style="font:inherit;max-width:100%;margin-top:5px"><option value="all" ${screen.mode==='all'||!screen.mode?'selected':''}>Hiện tất cả bài học như bình thường</option><option value="tests" ${screen.mode==='tests'?'selected':''}>Chỉ hiện bài kiểm tra của một môn</option><option value="selected" ${screen.mode==='selected'?'selected':''}>Chỉ hiện các bài bố mẹ chọn</option></select></label><label id="kidTestSubjectWrap" style="display:${screen.mode==='tests'?'inline-block':'none'};margin:8px 0 0"><b>Môn có bài kiểm tra</b><br><select id="kidTestSubject" style="font:inherit;margin-top:5px">${Object.entries(SUBJ).map(([k,v])=>'<option value="'+k+'" '+((screen.subject||'toan')===k?'selected':'')+'>'+v.ic+' '+v.name+'</option>').join('')}</select></label><div id="kidAssignedPicker" style="margin-top:10px;${screen.mode==='selected'?'':'display:none'}"><b>Chọn bài giao cho con</b><p class="note" style="margin:4px 0 8px">Tích các bài cần hoàn thành. Nên để 1–2 bài mỗi ngày.</p><div style="display:grid;gap:8px;max-height:260px;overflow:auto;padding:8px;background:var(--soft);border-radius:12px">${Object.entries(ALL).map(([sk,arr])=>`<div><b>${SUBJ[sk].ic} ${SUBJ[sk].name}</b>${arr.map(u=>`<label style="display:flex;gap:8px;align-items:flex-start;margin:6px 0"><input type="checkbox" data-assigned-unit="${esc(u.id)}" ${(screen.items||[]).includes(u.id)?'checked':''}><span>${esc((u.lb||SUBJ[sk].label)+' '+u.no+' · '+u.title)}</span></label>`).join('')}</div>`).join('')}</div><p class="note" id="kidAssignedCount" style="margin:6px 0 0">Đã chọn ${(screen.items||[]).length} bài.</p></div></div>
 ${mathVariantAssignmentPanel(screen)}</details>`}
function giaoBaiOn(w){
 $('#pvMore').ontoggle=e=>{pvMore=e.target.open};$('#pvMake').onclick=()=>{pvPage='make';if(!customDraft.questions.length&&!customDraft.importedExams.length&&!customDraft.question)cqWay='';parentAll(1)};
 $('#gvQ').oninput=e=>{pvQ=e.target.value;$('#gvRes').innerHTML=gvResHtml();gvOn()};
 $('#kidWorkMode').onchange=e=>{const v=Object.assign({today:true,games:true,subjects:true,lessons:true,review:true,items:[]},(X().screen&&X().screen.v)||{});v.mode=e.target.value;v.md=dayStr();setX('screen',v);parentAll(1)};
 if($('#kidTestSubject'))$('#kidTestSubject').onchange=e=>{const v=Object.assign({},(X().screen&&X().screen.v)||{});v.mode='tests';v.md=dayStr();v.subject=e.target.value;setX('screen',v);parentAll(1)};
 $('#modalBox').querySelectorAll('[data-assigned-unit]').forEach(el=>el.onchange=()=>{const id=el.dataset.assignedUnit;if(el.checked){if(!giveIt(id))el.checked=false}else ungive(id);const c=$('#kidAssignedCount');if(c)c.textContent='Đã chọn '+(scNow().items||[]).length+' bài.';$('#gvGiven').innerHTML=gvListHtml();gvOn()});
 $('#modalBox').querySelectorAll('[data-assigned-variant]').forEach(el=>el.onchange=()=>{const id=el.dataset.assignedVariant;if(el.checked){if(!giveIt(id,true))el.checked=false}else ungive(id);const v=scNow();const c=$('#mathVariantAssignCount');if(c)c.textContent='Đã giao '+(v.mathVariantIds||[]).length+' / '+mathVariantData().length+' đề.';$('#gvGiven').innerHTML=gvListHtml();gvOn()});
 tetOn();$('#wkM').onclick=()=>{setX('wk',{w:Math.max(1,w-1),at:Date.now()});parentAll(1)};$('#wkP').onclick=()=>{setX('wk',{w:Math.min(35,w+1),at:Date.now()});parentAll(1)};
 $('#modalBox').querySelectorAll('[data-cl]').forEach(el=>el.onchange=()=>{const s=el.dataset.cl,v={d:dayStr()};PV_SUB.forEach(k=>v[CL_K[k]]=k===s?el.value:(clPick(k)||{id:''}).id);setX('plan',v);parentAll(1);toast(el.value?'Đã chọn. Bài vào “Bài hôm nay” khi máy con mở app.':'Đã trả về tự chọn.')});}
function parentAll(keep){
 const sc=!$('#modal').classList.contains('hide')&&$('#modalBox').querySelector('[data-v="all"]')&&pvShown===pvPage?$('#modalBox').scrollTop:0;pvShown=pvPage;
 const w=wkNow();
 modal(`<div class="pv2" data-v="all"><h3>Góc bố mẹ</h3>${ptabs(pvPage==='set'?'all':'assign')}${CB.canhBao()}
 <div class="pvpg${pvPage==='assign'?'':' hide'}" id="pvAssign">${assignPage(w)}
 ${giaoBaiThemHtml()}</div>
 ${soanDeHtml()}
 ${thietLapHtml()}<a class="hdl" href="huong-dan.html" target="_blank" rel="noopener">📖 Hướng dẫn cho bố mẹ (gửi link cho bạn bè: duylienxo9x.github.io/huong-dan.html)</a><p class="note">Phiên bản: ${APPV}</p>
 <div class="row"><button class="big" id="mOk">Đóng</button></div></div>`);
 if(sc)$('#modalBox').scrollTop=sc;
 $('#mOk').onclick=closeModal;ptabsOn();timeOn();slOn();gvOn();esOn(()=>parentAll(1));clearInterval(watchT);if(pvPage==='assign'&&fam)watchT=setInterval(()=>{if(!document.hidden)pull()},15000);
 giaoBaiOn(w);soanDeOn();thietLapOn(keep);
}
