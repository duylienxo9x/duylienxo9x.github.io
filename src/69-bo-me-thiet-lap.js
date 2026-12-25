/* ---------- Góc bố mẹ: trang Thiết lập ---------- */
/* Danh sách nút bật/tắt. Thêm hay bỏ một nút: chỉ sửa một dòng ở đây. k: khoá lưu trên máy (mặc định bật), id: mã ô tích, t: chữ hiện, khi: việc làm thêm ngay sau khi lưu. */
const CONG_TAC=[
 {k:'shushi_fg',id:'fgOn',t:'Hiện ngón tay 👆 chỉ nút con cần bấm tiếp'},
 {k:'shushi_fgs',id:'fgsOn',t:'Cú Bông nhắc bằng lời khi con chưa bấm nút tiếp theo (đi cùng ngón tay 👆)'},
 {k:'shushi_prz',id:'przOn',t:'Khen “Đúng rồi!” bằng giọng nói khi con làm đúng',khi:on=>{if(on)praise()}},
 {k:'shushi_amic',id:'amicOn',t:'Tự bật micro khi đến lượt con đọc (Tiếng Anh)'},
 {k:'shushi_anx',id:'anxOn',t:'Bài giảng Toán tự chạy, xong chặng tự sang chặng tiếp sau 5 giây'},
 {k:'shushi_rec',id:'recOn',t:'Tiếng Anh dùng giọng ghi âm sẵn (chuẩn, giống nhau trên mọi máy)',khi:()=>speak('Hello! I like pizza.')},
];
function tlHocTapHtml(){const PL=LS('shushi_place',{}),plS=k=>PL[k]?' (đã làm '+new Date(PL[k].t).toLocaleDateString('vi-VN')+': biết '+PL[k].known.length+' bài)':'';const screen=(X().screen&&X().screen.v)||{};return `${pvS('pvHt','📚 Thiết lập học tập','<span id="tlSum">'+tlSum()+'</span> · biệt danh, kiểm tra đầu vào')}
 ${timeCard()}<div class="pcard"><h4>🧭 Kiểm tra đầu vào</h4><p class="note" style="margin:0 0 6px">Con làm 2 câu mỗi bài, từ bài đầu. Bài nào đúng cả 2 câu thì tính là con đã biết, không phải học lại. Sai 2 bài liền thì dừng. Bố mẹ đưa máy cho con làm nhé.</p><div class="row" style="justify-content:flex-start"><button class="ghost" data-place="toan">🔢 Toán${plS('toan')}</button><button class="ghost" data-place="en">🔤 Tiếng Anh${plS('en')}</button></div></div>
 <div class="pcard"><h4>🦉 Biệt danh của bé</h4><p class="note" style="margin:0 0 6px">Cú Bông chào và khen con bằng tên này. Lưu trên máy này và đồng bộ theo mã gia đình (không ghi trong mã nguồn trang).</p><div class="row" style="justify-content:flex-start"><input id="kidName" maxlength="20" placeholder="VD: Bin, Shu Shi" style="font:inherit;padding:8px;border-radius:12px;border:2px solid var(--sky);width:180px"><button class="big" id="saveName">Lưu tên</button></div></div>
 <details class="pcard"><summary><b>🖥️ Màn hình của con</b> <small class="pvmu">ẩn bớt khu vực ở trang chính</small></summary><p class="note" style="margin:0 0 8px">Bố mẹ chọn những khu vực con nhìn thấy ở trang chính. Cài đặt này đồng bộ sang máy của con, không ảnh hưởng tiến độ hay sao.</p><div style="display:grid;gap:8px"><label><input type="checkbox" data-screen="today" ${screen.today!==false?"checked":""}> 📅 Bài học hôm nay</label><label><input type="checkbox" data-screen="games" ${screen.games!==false?"checked":""}> 🎮 Góc trò chơi</label><label><input type="checkbox" data-screen="subjects" ${screen.subjects!==false?"checked":""}> 📚 Chọn môn học</label><label><input type="checkbox" data-screen="lessons" ${screen.lessons!==false?"checked":""}> 🧩 Danh sách bài học</label><label><input type="checkbox" data-screen="review" ${screen.review!==false?"checked":""}> 🔁 Nút ôn tập</label></div></details>
 </div></details>`}
function tlTraiNghiemHtml(){return `${pvS('pvTn','🎧 Tùy chọn trải nghiệm','Giọng đọc, lời khen, micro, ngón tay chỉ nút')}
 <div style="text-align:left;background:var(--soft);border-radius:16px;padding:12px;margin:8px 0"><b>Giọng đọc</b>
 <p style="margin:6px 0"><label>🇬🇧 Tiếng Anh <select id="vEn" style="font:inherit;max-width:100%"></select></label> <button class="ghost" id="tEn">▶ Nghe thử</button></p>
 <p style="margin:6px 0"><label>🇻🇳 Tiếng Việt <select id="vVi" style="font:inherit;max-width:100%"></select></label> <button class="ghost" id="tVi">▶ Nghe thử</button></p>
 ${CONG_TAC.map(c=>`<p style="margin:6px 0"><label><input type="checkbox" id="${c.id}" ${LS(c.k,1)?'checked':''} style="width:22px;height:22px"> ${c.t}</label></p>`).join('')}<p class="note" style="margin:0">Giọng có chữ Natural, Online hoặc Google thường tự nhiên như người bản ngữ. Máy tính: Microsoft Edge có nhiều giọng bản ngữ nhất (Aria, Jenny, Guy, HoaiMy…). Điện thoại Android: cài “Dịch vụ lời nói của Google”.</p></div>
 <p class="note">Nút micro dùng nhận giọng nói khi trình duyệt cho phép; nếu không, bé nói to rồi bấm “Con nói rồi”.</p>
 <div class="row"><button class="ghost" data-inst="1">📲 Cài app lên máy này</button><button class="ghost" id="tv">🔊 Kiểm tra giọng đọc</button></div><div class="heard" id="tvr"></div>${skCard()}
 </div></details>`}
function tlKetNoiHtml(){return `${pvS('pvKn','📲 Kết nối thiết bị',fam?'Đã nối mã gia đình · '+(role()==='parent'?'đây là máy bố mẹ':'đây là máy của con'):'Chưa nối máy nào khác')}<p class="pvmu">Dùng chung một mã gia đình cho mọi máy của con và điện thoại bố mẹ. Tiến độ lưu trên máy này và tự đồng bộ khi đã nhập mã.</p>
 ${SYNC_URL?`<div class="pcard" id="syncCard" style="text-align:left"><h4>📲 Chuyển và đồng bộ sang máy khác bằng mã số</h4>${fam?`<p style="margin:4px 0">Mã số gia đình của máy này:</p><div style="font:800 36px monospace;letter-spacing:6px">${esc(famFmt(fam))}</div>
 <p class="note" style="margin:4px 0">Trên máy kia: mở Góc bố mẹ, gõ mã số này vào ô mã rồi bấm <b>Dùng mã</b>. Sau đó bài con làm ở máy nào cũng tự gửi sang máy kia. Muốn thấy ngay thì bấm <b>🔄 Đồng bộ ngay</b> trên cả hai máy.</p>
 <div class="row" style="justify-content:flex-start"><button class="big" id="syncNow">🔄 Đồng bộ ngay</button><button class="ghost" id="famChg">Nhập mã khác</button></div>`:`<p class="note" style="margin:4px 0">Dùng chung một mã số cho mọi máy của con. Sao, điểm, lịch sử và từng câu con làm tự chuyển qua lại khi có mạng.</p>
 <p style="margin:8px 0"><b>Bước 1.</b> Trên máy con đã làm bài (vd. máy tính) bấm <button class="big" id="famNew">Tạo mã số</button></p>
 <p style="margin:8px 0 2px"><b>Bước 2.</b> Trên máy còn lại (vd. điện thoại) gõ mã số đó rồi bấm Dùng mã:</p>`}
 <div class="row" id="famRow" style="justify-content:flex-start${fam?';display:none':''}"><input id="famIn" inputmode="numeric" maxlength="13" value="" placeholder="mã số" style="font:800 26px monospace;letter-spacing:3px;width:min(100%,260px);text-align:center;border-radius:12px;border:2px solid var(--sky);padding:6px"><button class="big" id="famUse">Dùng mã</button></div>
 <div class="heard" id="famMsg">${esc(syncMsg||(fam?(LS('shushi_synct',0)?'Lần đồng bộ gần nhất: '+hm(LS('shushi_synct',0))+' ngày '+new Date(LS('shushi_synct',0)).toLocaleDateString('vi-VN')+'.':'Chưa đồng bộ lần nào.'):''))}</div></div>`:''}
 <div class="pcard"><h4>👨‍👩‍👧 Máy này là máy của ai?</h4><label><input type="checkbox" id="roleP" ${role()==='parent'?'checked':''} style="width:22px;height:22px"> Đây là máy của bố mẹ (chỉ xem, không tính sao cho bé)</label><p class="note" style="margin:4px 0 0">Điện thoại bố mẹ: nhập mã gia đình ở trên rồi đánh dấu ô này. Máy con học: để trống.</p></div>
 <details><summary class="note">Khi không có mạng: chuyển bằng mã số dài</summary><div style="text-align:left;background:var(--soft);border-radius:16px;padding:12px"><p class="note" style="margin:4px 0">Máy cũ: bấm Lấy mã, gửi dãy số qua Zalo/tin nhắn. Máy mới: dán dãy số, bấm Nhập. Cách này chỉ chuyển sao và điểm, không chuyển lịch sử từng câu.</p>
 <div class="row"><button class="ghost" id="exp">📤 Lấy mã</button><button class="ghost" id="imp">📥 Nhập mã</button></div><textarea id="code" rows="3" inputmode="numeric" style="width:100%;font:14px monospace;border-radius:12px;padding:8px;margin-top:8px" placeholder="Dãy số tiến độ"></textarea><div class="heard" id="codeMsg"></div></div></details>
 </div></details>`}
function tlSaoLuuHtml(){return `${pvS('pvSl','💾 Sao lưu và khôi phục','Tải tệp về giữ, nên làm mỗi tuần')}${slCard()}</div></details>`}
function tlBaoMatHtml(){return `${pvS('pvBm','🔒 Bảo mật và quản lý dữ liệu',(pwGet()?'Đã đặt mật khẩu':'Chưa đặt mật khẩu')+' · xoá tiến độ')}
 <div class="pcard"><b>🔑 Mật khẩu Góc bố mẹ</b><p class="note" style="margin:4px 0">${pwGet()?'Đã đặt mật khẩu trên máy này.':'Máy này chưa có mật khẩu.'} Mật khẩu chỉ lưu trên từng máy.</p><button class="ghost" id="pwCh">${pwGet()?'Đổi mật khẩu':'Đặt mật khẩu'}</button></div>
 <div class="pvdanger"><h4 style="margin:0 0 4px">⚠️ Thao tác cần cẩn thận</h4><p class="note" style="margin:0 0 6px">Xoá tiến độ xoá sao và tiến độ các bài${fam?'. Máy đã nối mã gia đình thì xoá cho cả gia đình (cần có mạng)':''}. Nên sao lưu Đầy đủ trước khi xoá.</p><div class="row" style="justify-content:flex-start"><button class="ghost" data-sl="1">💾 Sao lưu Đầy đủ trước</button><button class="ghost pvred" id="rs">Xoá tiến độ</button></div><div class="heard" id="rsq"></div></div>
 </div></details>`}
function thietLapHtml(){return `<div class="pvpg${pvPage==='set'?'':' hide'}">
 ${tlHocTapHtml()}
 ${tlTraiNghiemHtml()}
 ${tlKetNoiHtml()}
 ${tlSaoLuuHtml()}
 ${tlBaoMatHtml()}
 </div>`}
function thietLapOn(keep){
 $('#modalBox').querySelectorAll('[data-place]').forEach(b=>b.onclick=()=>role()==='parent'?toast('Máy bố mẹ chỉ để xem. Bố mẹ mở Cú Bông trên máy của con để con làm nhé.'):placeIntro(b.dataset.place));
 $('#modalBox').querySelectorAll('[data-screen]').forEach(el=>el.onchange=()=>{const v=Object.assign({today:true,games:true,subjects:true,lessons:true,review:true},(X().screen&&X().screen.v)||{});v[el.dataset.screen]=el.checked;setX('screen',v);applyKidScreenSettings()});
 $('#pwCh').onclick=()=>pwSet(pwGet()?'Đổi mật khẩu':'Đặt mật khẩu','Nhập mật khẩu mới cho Góc bố mẹ trên máy này.',parentAll);
 $('#tv').onclick=()=>{const s=window.speechSynthesis;loadVoices();const en=voices.filter(v=>/^en/i.test(v.lang)),vi=voices.filter(v=>/^vi/i.test(v.lang));
  $('#tvr').textContent=!s?'Trình duyệt không hỗ trợ giọng đọc.':'Máy có '+voices.length+' giọng ('+en.length+' tiếng Anh, '+vi.length+' tiếng Việt). Đang đọc thử…';
  if(s){const u=new SpeechSynthesisUtterance('Hello! I am Bong the owl.');u.lang='en-US';u.volume=1;const v=pickVoice('en-US');if(v)u.voice=v;
   u.onstart=()=>{$('#tvr').textContent+=' ✓ Đã phát.'};u.onerror=e=>{$('#tvr').textContent+=' Lỗi: '+(e.error||'không rõ')};lastU=u;s.speak(u)}};
 const famSet=(c,nw)=>{if(c!==fam){['cb_g','cb_ms','cb_mt'].forEach(k=>CB.set(k,'0'));XT={}}fam=c;try{CB.set('shushi_fam',c)}catch(e){}seedLog();syncNow(nw?'Đã tạo mã '+famFmt(c)+'. Gõ mã này trên máy kia.':'Đã nối với mã '+famFmt(c)+'.')};
 if(SYNC_URL){$('#famUse').onclick=()=>{const c=$('#famIn').value.replace(/\D/g,'');c.length===6||c.length===10?famSet(c):($('#famMsg').textContent='Mã phải đủ 10 chữ số (mã cũ 6 số vẫn dùng được).')};if($('#famNew'))$('#famNew').onclick=()=>famNew().then(c=>famSet(c,1));
  if($('#syncNow'))$('#syncNow').onclick=()=>syncNow('');if($('#famChg'))$('#famChg').onclick=()=>{$('#famRow').style.display='';$('#famIn').focus()};
  if(fam&&!keep&&!parentAll.bz){parentAll.bz=1;const h0=histOf().length,x0=JSON.stringify(X());sync(1).then(()=>pull()).then(()=>{parentAll.bz=0;if(!$('#modal').classList.contains('hide')&&$('#syncCard')&&(histOf().length!==h0||JSON.stringify(X())!==x0))parentAll(1)})}}
 const getS=()=>{try{return JSON.parse(CB.get('shushi_scores')||'{}')}catch(e){return {}}};
 $('#exp').onclick=()=>{const c={},P=Object.keys(prog);P.forEach(k=>{const a=prog[k]||[];c[k]=a.reduce((m,x,j)=>x?m|1<<j:m,0)});const s=JSON.stringify({p:c,s:getS(),n:kid});
  const code=numEnc(s);$('#code').value=code;try{navigator.clipboard.writeText(code).then(()=>{$('#codeMsg').textContent='Đã chép mã. Dán vào Zalo/tin nhắn để gửi sang máy kia.'},()=>{$('#codeMsg').textContent='Bấm giữ vào ô mã để chép.'})}catch(e){$('#codeMsg').textContent='Bấm giữ vào ô mã để chép.'}};
 $('#imp').onclick=()=>{try{const v=$('#code').value.trim(),t=v.replace(/^CB1\./,''),o=JSON.parse(/^[\d\s.-]+$/.test(v)?numDec(v):decodeURIComponent(escape(atob(t))));let n=0;
  for(const k in o.p){const m=o.p[k],a=prog[k]||[];for(let j=0;j<8;j++)if(m>>j&1&&!a[j]){a[j]=true;n++}prog[k]=a}save();
  const S=getS();for(const k in o.s||{})S[k]=Math.max(S[k]||0,o.s[k]);try{CB.set('shushi_scores',JSON.stringify(S))}catch(e){}
  if(o.n&&!kid){kid=o.n;try{CB.set('shushi_name',kid)}catch(e){}hiLai()}renderMap();$('#codeMsg').textContent='Đã nhập xong! Thêm '+n+' ngôi sao.'}catch(e){$('#codeMsg').textContent='Mã không đúng, bố mẹ kiểm tra lại nhé.'}};
 loadVoices();[['en','vEn','tEn','Hello! I am Bong the owl. Let us learn English together.'],['vi','vVi','tVi','Xin chào, mình là Cú Bông.']].forEach(([k,s,t,txt])=>{const L=voices.filter(v=>v.lang.toLowerCase().replace('_','-').startsWith(k)),cv=pickVoice(k==='en'?'en-US':'vi-VN');
  $('#'+s).innerHTML=L.length?L.map(v=>`<option ${cv&&v.name===cv.name?'selected':''}>${esc(v.name)}</option>`).join(''):'<option>Máy chưa có giọng này</option>';
  $('#'+s).onchange=e=>{try{CB.set('shushi_v_'+k,e.target.value)}catch(x){}speak(txt,k)};$('#'+t).onclick=()=>speak(txt,k)});
 CONG_TAC.forEach(c=>{$('#'+c.id).onchange=e=>{LW(c.k,e.target.checked?1:0);if(c.khi)c.khi(e.target.checked)}});
 $('#kidName').value=kid;$('#saveName').onclick=()=>{kid=$('#kidName').value.trim();try{CB.set('shushi_name',kid);CB.set('shushi_name_t',String(Date.now()))}catch(e){}sync();hiLai();$('#saveName').textContent='Đã lưu ✓'};
 $('#rs').onclick=async()=>{const q=$('#rsq');if(q.dataset.y){if(await rsDo()===1)closeModal()}else{q.dataset.y=1;q.textContent='Bấm “Xoá tiến độ” lần nữa để xác nhận.'}};
 $('#modalBox').querySelectorAll('.pvsec').forEach(x=>x.ontoggle=()=>{pvOpen[x.open?'add':'delete'](x.id)});$('#modalBox').querySelectorAll('[data-sl]').forEach(b=>b.onclick=()=>saoLuu(true).then(()=>toast('Đã tạo tệp sao lưu Đầy đủ.'),e=>toast('Không tạo được tệp sao lưu: '+(e.message||'lỗi không xác định'))));
 $('#roleP').onchange=e=>{LW('shushi_role',e.target.checked?'parent':'kid');renderToday();parentAll(1)};
}
