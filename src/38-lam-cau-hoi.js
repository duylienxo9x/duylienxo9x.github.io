/* ---------- làm từng câu hỏi, Cùng học Toán, đề biến thể ---------- */
/* các bước gợi ý sau lần sai đầu: che kết quả, bỏ bước nói thẳng đáp án */
function goiBuoc(q,s){const a=String(q.ans),dau=/^[<>=]$/.test(a),co=t=>new RegExp('(?<![\\p{L}\\d])'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}\\d])','iu').test(t),hien=co(q.q||'');
 return s.sol.slice(0,-1).map(t=>dau?t.replace(/: \d+ [<>=] \d+$/,'').replace(/=\s*[^=]*$/,'= ?'):t.replace(/=\s*[^=]*$/,'= ?')).filter(t=>dau?!/^\d+ [<>] \d+$/.test(t):hien||!co(t))}
/* lời con đọc thành phép tính: "44 trừ 14 bằng." → "44 - 14 =", cả số đọc bằng chữ, cả số có đơn vị ("44 cm trừ 14 cm"). Chỉ đổi khi có số ở hai bên dấu; app không tự tính kết quả.
   PT_CHU chỉ nhận cách đọc của MỘT số, nên "bằng năm năm cộng một" là 5 rồi 5 + 1, không gộp thành 55 */
const SO_CHU={'không':0,'một':1,'mốt':1,'hai':2,'ba':3,'bốn':4,'tư':4,'năm':5,'lăm':5,'nhăm':5,'sáu':6,'bảy':7,'bẩy':7,'tám':8,'chín':9};
function chuRaSo(t){let r=0,d=null;for(const w of t.toLowerCase().split(/\s+/)){
  if(w==='nghìn'||w==='ngàn'){r=(r+(d??0)||1)*1000;d=null}else if(w==='trăm'){r+=(d??1)*100;d=null}else if(w==='mươi'){r+=(d??1)*10;d=null}else if(w==='mười'){r+=10;d=null}
  else if(w!=='linh'&&w!=='lẻ')d=d==null?SO_CHU[w]:d*10+SO_CHU[w]/* "ba mốt" = 31, "một bốn" = 14 */}
 return r+(d??0)}
const PT_D='(?:một|hai|ba|bốn|tư|năm|sáu|bảy|bẩy|tám|chín)',PT_DV='(?:một|mốt|hai|ba|bốn|tư|năm|lăm|nhăm|sáu|bảy|bẩy|tám|chín)',
 PT_CH='(?:'+PT_D+'\\s+mươi(?:\\s+'+PT_DV+'(?!\\s+(?:mươi|trăm)))?|mười(?:\\s+'+PT_DV+'(?!\\s+(?:mươi|trăm)))?)',PT_TR='(?:'+PT_D+'\\s+trăm(?:\\s+(?:(?:linh|lẻ)\\s+'+PT_DV+'|'+PT_CH+'))?)',
 PT_CHU='(?:(?:'+PT_TR+'|'+PT_CH+'|'+PT_D+')\\s+(?:nghìn|ngàn)(?:\\s+'+PT_TR+')?|'+PT_TR+'|'+PT_CH+'|'+PT_D+'\\s+'+PT_DV+'(?!\\s+(?:mươi|trăm))|'+PT_D+'(?!\\s+(?:mươi|trăm))|không)',
 PT_SO='(?:\\d+(?:[.,]\\d+)*|'+PT_CHU+')(?![\\p{L}\\d])',PT_DON='(?:\\s*(?:cm|dm|mm|km|kg|m|g|lít|l|giờ|phút|ngày|đồng|quả|cái|quyển|cuốn|viên|bông|con|bạn|chiếc|que|tờ|hộp|bút|kẹo|bánh)(?![\\p{L}\\d]))?',
 PT_DAU='(?:(?:dấu\\s+)?(?:cộng(?:\\s+(?:với|thêm))?|trừ(?:\\s+(?:đi|cho|bớt))?|nhân(?:\\s+với)?|chia(?:\\s+cho)?)|thêm|bớt(?:\\s+đi)?|[-+−–×x:])',
 PT_BANG='(?:bằng(?![\\p{L}])|=|(?:là|còn)(?=\\s+(?:\\d|'+PT_CHU+')))',
 PT_RE=new RegExp('(?<![\\p{L}\\d]|[\\d][.,]|(?:lớp|câu|bài|ý|phần)\\s+)'+PT_SO+PT_DON+'(?:[.,]?\\s*'+PT_DAU+'[.,]?\\s*'+PT_SO+PT_DON+')+(?:[.,]?\\s*'+PT_BANG+'[.,]?(?:\\s*'+PT_SO+'(?!\\s*'+PT_DAU+'(?![\\p{L}])))?)?','giu');
/* máy hay nghe nhầm "cộng" thành "có", "trừ" thành "từ"... Chỉ đổi lại khi chữ đó đứng giữa hai số, cả đoạn có "bằng" ở cuối và không dính vào lời văn đằng trước ("hộp 1 có 5 quả" giữ nguyên) */
const PT_NHAM={'có':'cộng','công':'cộng','cọng':'cộng','cổng':'cộng','cũng':'cộng','từ':'trừ','chừ':'trừ','trư':'trừ','chữ':'trừ'},PT_NH='(?:'+Object.keys(PT_NHAM).join('|')+')',
 PT_NRE=new RegExp('(?<![\\p{L}\\d]|\\d[.,])'+PT_SO+PT_DON+'(?:[.,]?\\s*(?:'+PT_NH+'|'+PT_DAU+')[.,]?\\s*'+PT_SO+PT_DON+')+(?=[.,]?\\s*(?:=|bằng(?![\\p{L}])(?!\\s+nhau)))','giu'),
 PT_TRUOC=new RegExp('(?:^|[.,:;=?!\\n]|(?<![\\p{L}])(?:là|bằng|tính|lấy|có|cm|dm|m|km|kg|lít|(?:bằng|=)[.,]?\\s+'+PT_SO+PT_DON+'))\\s*$','iu'),
 PT_LAP=new RegExp('(?<![\\p{L}])(?:bằng|=)[.,]?\\s+(?:('+PT_SO+')[.,]?\\s+)?(?=(?:bằng|=)[.,]?\\s+('+PT_SO+')(?!\\s*'+PT_DAU+'))','giu'),ptSo=x=>/\d/.test(x)?x:String(chuRaSo(x));
/* từ 3 số trở lên nối toàn chữ nghe nhầm thì chắc chắn là phép tính; 2 số thì phải cùng đơn vị ("1 giờ có 60 phút" giữ nguyên) và không dính lời văn đằng trước */
function ptSua(t){const nh=()=>new RegExp('(?<![\\p{L}])'+PT_NH+'(?![\\p{L}])','giu');
 return t.replace(PT_LAP,(m,a,b)=>{if(!a)return'';const x=ptSo(a),y=ptSo(b);return x===y||x.length===1&&y.length>1&&y[0]===x?'':m})/* con ngập ngừng: "bằng. Bằng ba. Bằng 34" → "bằng 34" */
 .replace(PT_NRE,(m,o,ca)=>{const N=(m.match(nh())||[]).length;if(!N)return m;const D=[...m.matchAll(new RegExp('(?<![\\p{L}\\d])'+PT_SO+'('+PT_DON+')','giu'))].map(x=>x[1].trim().toLowerCase()),deu=D.every(d=>d===D[0]),cuoi=D.slice(0,-1).every(d=>!d);
  if(D.length>2?!(N>1&&(deu||cuoi)||PT_TRUOC.test(ca.slice(0,o))):!(deu&&PT_TRUOC.test(ca.slice(0,o))))return m;return m.replace(nh(),w=>PT_NHAM[w.toLowerCase()])})
 .replace(/(?<![\p{L}])(?:góp|gặp|gắp)(?= khúc(?![\p{L}]))/gu,'gấp')}
function raPhepTinh(t){return ptSua(String(t||'').normalize('NFC')).replace(PT_RE,(m,o,ca)=>{const bang=/bằng|=|(?:^|\s)(?:là|còn)\s/i.test(m);
  if(!bang&&(!/cộng|trừ|nhân|chia/i.test(m)||/thêm|bớt/i.test(m)||/nhân|chia/i.test(m)&&/^\s+\p{L}/u.test(ca.slice(o+m.length))))return m;/* "chia hai nhóm" là lời văn, không phải phép tính */
  return m.replace(new RegExp('(?<![\\p{L}\\d])'+PT_CHU+'(?![\\p{L}\\d])','giu'),chuRaSo).replace(/dấu\s+(?=cộng|trừ|nhân|chia)/gi,'').replace(/cộng(\s+(với|thêm))?/gi,'+').replace(/trừ(\s+(đi|cho|bớt))?/gi,'-').replace(/nhân(\s+với)?/gi,'×').replace(/chia(\s+cho)?/gi,':').replace(/thêm/gi,'+').replace(/bớt(\s+đi)?/gi,'-').replace(/bằng|(?<=\s)(là|còn)(?=\s)/gi,'=')
   .replace(/[−–]/g,'-').replace(/x/gi,'×').replace(/[.,](?!\d)|(?<!\d)[.,]/g,' ').replace(/\s*([-+×:=])\s*/g,' $1 ').replace(/\s+/g,' ').trim()})
 .replace(/(^|\s)(là)\s*[.,:]?\s+(?=\d+(?: \p{L}+)? [-+×:] \d)/giu,'$1$2: ')}
/* bảng viết tay dùng chung (bài tự luận, tab Vẽ tay của nháp): vẽ lại khi xoay máy; nét lưu gọn ở scrPack. S: mảng nét, sua: báo khi con viết */
function bangVe(cv,S,sua){const g=cv.getContext('2d');let net=null,W=0;
 const dat=()=>{const r=cv.getBoundingClientRect(),dp=window.devicePixelRatio||1;if(!r.width||Math.round(r.width)===W)return;W=Math.round(r.width);cv.width=Math.round(r.width*dp);cv.height=Math.round(r.height*dp);g.scale(dp,dp);g.lineWidth=3;g.lineCap='round';g.lineJoin='round';g.strokeStyle='#1d2a4d';paintStrokes(g,S)};
 const pt=e=>{const b=cv.getBoundingClientRect();return[Math.round(e.clientX-b.left),Math.round(e.clientY-b.top)]};
 cv.onpointerdown=e=>{dat();try{cv.setPointerCapture(e.pointerId)}catch(x){}net=[pt(e)];S.push(net);sua&&sua()};
 cv.onpointermove=e=>{if(!net)return;const p=pt(e),l=net[net.length-1];if(net.length>=3000||Math.abs(p[0]-l[0])+Math.abs(p[1]-l[1])<2)return;g.beginPath();g.moveTo(l[0],l[1]);g.lineTo(p[0],p[1]);g.stroke();net.push(p)};
 cv.onpointerup=cv.onpointercancel=()=>{if(net&&net.length<2)paintStrokes(g,[net]);net=null};
 const doi=()=>cv.isConnected?dat():removeEventListener('resize',doi);addEventListener('resize',doi);dat();
 return{dat,xoa(){S.length=0;g.clearRect(0,0,cv.width,cv.height)}}}
/* ô điền đáp án: đáp án toàn số thì có bàn phím số, toàn dấu so sánh thì có 3 nút dấu; còn lại dùng bàn phím của máy */
const dienKieu=q=>{const L=(q.acceptedAnswers&&q.acceptedAnswers.length?q.acceptedAnswers:[q.ans]).map(x=>String(x||'').trim());return L.every(x=>/^\d{1,4}$/.test(x))?'so':L.every(x=>/^[<>=]$/.test(x))?'dau':''};
function dienHTML(q){const k=dienKieu(q);return `<div id="ansArea"><input id="typedAnswer" type="text" ${k?'inputmode="none"':''} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${k==='dau'?'Con chọn dấu':'Con điền đáp án'}" style="width:100%;font:inherit;font-size:22px;padding:12px;border:2px solid var(--line);border-radius:12px;${k?'text-align:center;font-weight:800':''}">${k==='so'?'<div class="keys" id="dienPad" style="margin-top:8px">'+[1,2,3,4,5,6,7,8,9,0].map(d=>`<button data-dk="${d}">${d}</button>`).join('')+'<button data-dk="x" aria-label="Xoá">⌫</button><button data-dk="c" aria-label="Xoá hết">🧽</button></div>':k==='dau'?'<div class="keys dau3" id="dienPad" style="margin-top:8px">'+[['>','lớn hơn'],['<','bé hơn'],['=','bằng']].map(d=>`<button data-dk="${d[0]}" aria-label="Dấu ${d[1]}">${d[0]}</button>`).join('')+'</div>':''}<button class="big" id="submitTyped" style="margin-top:8px">Trả lời</button></div>`}
/* ---------- câu tự luận: con chọn MỘT cách làm (viết tay, nói, gõ), phần kia ẩn nhưng vẫn giữ nội dung ---------- */
let tlCach='ve';
const TL_CACH=[['ve','✍️ Viết tay'],['noi','🎙️ Nói'],['go','⌨️ Gõ']];
const tuLuanHTML=toan=>`<div id="ansArea" class="${toan?'':'tlvo'}">${toan?'':'<div class="tlv">✏️ Con viết bài vào vở nhé.</div><div class="row"><button class="big" id="essayVo">✓ Con viết xong rồi</button><button class="ghost" id="essayGo">⌨️ Con muốn gõ</button></div>'}<div class="tlc" role="group" aria-label="Cách làm bài">${TL_CACH.map(([k,t])=>`<button class="ghost" data-tl="${k}">${t}</button>`).join('')}</div>
 <div class="pcard" id="tlVe" style="padding:10px"><canvas id="essayCanvas" aria-label="Vùng viết bài tự luận" style="display:block;width:100%;height:220px;background:#fff;border:2px dashed var(--line);border-radius:12px;touch-action:none;margin:0 0 8px"></canvas><button class="ghost" id="essayClear">🧽 Xóa phần viết</button></div>
 <div class="pcard" id="tlNoi" style="padding:10px;text-align:center"><button class="ghost" id="essayMic">🎙️ Nói câu trả lời</button><div id="essayVoiceStatus" class="note" role="status" aria-live="polite">Con bấm nút rồi nói. Chữ hiện ở ô dưới, con sửa lại được.</div></div>
 <textarea id="essayAnswer" rows="3" placeholder="Bài làm của con" style="width:100%;font:inherit;font-size:18px;padding:12px;border:2px solid var(--line);border-radius:12px;margin-top:8px"></textarea>
 <div class="row" style="margin-top:8px"><button class="big" id="submitEssay">✓ Nộp bài</button><button class="ghost" id="essayPaper">Con làm trên giấy</button></div></div>`;
/* ẩn app hay tắt màn hình thì tắt micro ngay */
document.addEventListener('visibilitychange',()=>{if(document.hidden&&$('#essayMic'))micStop()});
/* A: {q, xong(chữ), khoa()}. Trả về {nop}: tự nộp phần đang viết khi hết giờ */
function tuLuan({q,toan,khoa,xong}){const area=$('#essayAnswer'),mic=$('#essayMic'),st=$('#essayVoiceStatus'),R=q._scr||(q._scr={S:[]}),dang=()=>{QZ=1};
 const B=bangVe($('#essayCanvas'),R.S,dang);$('#essayClear').onclick=()=>B.xoa();
 let rec=null,cho=0,goc='',tho='',hien=null,nghe=0,hong=0;const NOI='🎙️ Nói câu trả lời';
 /* một chỗ dừng duy nhất: gỡ bộ nghe cũ để kết quả đến muộn không ghi đè chữ con vừa sửa */
 const dung=(loi)=>{const r=rec;rec=null;clearTimeout(cho);cho=0;if(micCur===dung)micCur=null;if(r){r.onstart=r.onresult=r.onerror=r.onend=null;try{r.stop()}catch(e){}}if(mic.isConnected){mic.textContent=NOI;mic.classList.remove('nghe');if(typeof loi==='string')st.textContent=loi}};
 const chon=k=>{if(toan)tlCach=k;if(k!=='noi')dung();$('#ansArea').querySelectorAll('[data-tl]').forEach(b=>{b.classList.toggle('on',b.dataset.tl===k);b.setAttribute('aria-pressed',b.dataset.tl===k)});$('#tlVe').classList.toggle('hide',k!=='ve');$('#tlNoi').classList.toggle('hide',k!=='noi');area.classList.toggle('hide',k==='ve'&&!area.value.trim());if(k==='ve')B.dat()};
 $('#ansArea').querySelectorAll('[data-tl]').forEach(b=>b.onclick=()=>{chon(b.dataset.tl);if(b.dataset.tl==='go')area.focus()});chon(toan?tlCach:'go');/* bài viết Tiếng Việt: viết ra vở là chính, ẩn bảng vẽ và micro; con muốn gõ thì mở ô gõ (26b) */if(!toan){$('#essayVo').onclick=()=>nop('Con viết bài ra vở.'+(area.value.trim()?' '+area.value.trim():''));$('#essayGo').onclick=()=>{$('#ansArea').classList.remove('tlvo');$('#essayGo').remove();$('#ansArea').querySelector('.tlc').classList.add('hide');$('#essayPaper').classList.add('hide');area.focus()}}
 area.oninput=()=>{dang();dung('Con sửa xong thì bấm nộp, hoặc bấm nút để nói tiếp.')};
 const het=()=>dung(area.value.trim()?'Đã dừng nghe. Con đọc lại và sửa nếu cần.':'Chưa nghe rõ. Con bấm nút nói lại nhé.');
 /* con bấm Dừng: máy thường trả lời nói sau đó một nhịp, nên vẫn chờ nhận tới khi máy báo xong (tối đa 1,5 giây) */
 mic.onclick=()=>{if(rec&&!cho){cho=setTimeout(het,1500);mic.textContent=NOI;mic.classList.remove('nghe');st.textContent='Đang ghi nốt lời con nói…';try{rec.stop()}catch(e){het()}return}if(rec)dung();const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){st.textContent='Máy này chưa nghe được giọng nói. Con chọn Viết tay hoặc Gõ nhé.';return}
  micStop();stopSpeech();/* nói tiếp thì nối vào lời thô lần trước, để "44 trừ" rồi "14 bằng 30" vẫn thành phép tính; con đã sửa tay thì giữ nguyên chữ con sửa */
  if(hien===null||area.value!==hien){goc=area.value.trim();tho=''}
  nghe=Date.now();hong=0;micCur=dung;mic.textContent='⏹ Dừng nói';mic.classList.add('nghe');st.textContent='Cú Bông đang nghe. Con cứ nói hết bài, xong thì bấm Dừng nói nhé.';mo(SR)};
 /* ghi liên tục: máy tự ngắt khi con ngừng nói một lúc thì mở nghe tiếp ngay, chỉ dừng khi con bấm Dừng, gõ, nộp, đổi cách làm, rời màn, hoặc im lặng 3 phút.
    Android để continuous=false vì bật lên thì Chrome trả lặp lại các chữ đã nghe */
 const mo=SR=>{const truoc=tho,luc=Date.now();let co=false,r;try{r=rec=new SR();r.lang='vi-VN';r.continuous=!/Android/i.test(navigator.userAgent);r.interimResults=true;
   r.onresult=e=>{const L=[];for(let k=0;k<e.results.length;k++)L.push(e.results[k][0].transcript.trim());co=true;hong=0;nghe=Date.now();lastAct=nghe;
    tho=[truoc,...L].filter(Boolean).join(' ');dang();area.value=hien=[goc,toan?raPhepTinh(tho):tho].filter(Boolean).join(' ');area.scrollTop=area.scrollHeight;st.textContent=cho?'Đang ghi nốt lời con nói…':'Đang nghe… Con đọc lại và sửa nếu cần trước khi nộp.'};
   r.onerror=e=>{if(rec===r&&/not-allowed|service|audio-capture|language/.test(e.error))dung('Chưa được cấp quyền micro. Hãy cho phép micro hoặc dùng cách viết khác.')};/* im lặng, mất mạng thoáng qua: onend mở lại */
   r.onend=()=>{if(rec!==r)return;if(cho||document.hidden||Date.now()-nghe>18e4)return het();hong=co||Date.now()-luc>2000?0:hong+1;if(hong>4)return dung('Micro đang không nghe được. Con bấm nút nói lại, hoặc chọn Viết tay, Gõ nhé.');
    setTimeout(()=>{if(rec===r&&!cho)mo(SR)},hong*300)};r.start()}catch(e){dung('Không mở được micro. Con chọn Viết tay hoặc Gõ nhé.')}};
 const co=()=>area.value.trim()||R.S.some(x=>x.length)||(scrPack(q)||{}).c;
 const nop=chu=>{if(khoa()||!chu&&!co())return false;dung();const ve=R.S.some(x=>x.length);xong(chu||area.value.trim()||(ve?'':'Con chỉ làm ở phần nháp.'),ve,!!chu||ve||!area.value.trim());return true};
 $('#submitEssay').onclick=()=>{if(!nop()&&!khoa()){dung();const t='Con viết, nói hoặc gõ bài làm rồi hãy nộp nhé.';$('#fb').textContent=t;speak(t,'vi')}};
 $('#essayPaper').onclick=()=>nop('Con trình bày lời giải trên giấy.'+(area.value.trim()?' '+area.value.trim():''));
 return{nop:()=>nop()||!toan&&nop('Con viết bài ra vở.')/* hết giờ: bài viết ở vở vẫn được nộp, con soát ở trang chủ */}}
function tquiz(i,qs,pass,meta){const assessment=pass&&typeof pass==='object'?pass:null;let n=0,ok=0,points=0,fixed=0,hU=0;const totalPoints=qs.reduce((a,q)=>a+(+q.points||0),0)||10,HL=hintMax(qs.length);if(cur&&i>=0)ACC={u:cur.id,i,ok:0,n:0};const mt=meta&&meta.variant?LIM.practice:(pass||i<0)?LIM.test:LIM.practice,miss=[],isT=q=>!q.show&&subOf(cur||{id:'t'})==='toan',deT=!!assessment&&subOf(cur||{id:'t'})==='toan';/* đề kiểm tra riêng môn Toán: có nháp trống, không có gợi ý */
 /* gợi ý không trừ điểm, tối đa 10% số câu (làm tròn lên); câu đã mở gợi ý xem lại không tốn thêm lượt */
 const useHint=()=>{if(assessment&&assessment.expired)return false;const q=qs[n];if(q._h)return true;if(hU>=HL){$('#fb').textContent='Con đã dùng hết '+HL+' lần gợi ý của bài này. Con tự suy nghĩ hoặc dùng giấy nháp nhé!';speak('Con đã dùng hết lượt gợi ý. Con tự suy nghĩ nhé.','vi');return false}hU++;q._h=1;const b=$('#hintBtn');if(b)b.textContent='💡 Gợi ý (còn '+(HL-hU)+')';return true};
 /* vừa trả lời câu cuối (đúng, sai hay nộp tự luận) là thôi tính giờ, con xem lời giải và chữa bài thong thả */
 const cuoi=()=>{if(assessment&&assessment.dungGio&&n>=qs.length-1)assessment.dungGio()};
 const reveal=(q,got)=>{if(assessment&&assessment.expired)return;cuoi();if(!(assessment&&q.type))miss.push({q,got});giu(n+1);const s=isT(q)?solve(q):null,solo=qs.length===1&&!!s&&!assessment;if(solo)fixed=1;/* bài chỉ 1 câu: lời giải vừa hiện chính là phần chữa bài */$('#stage').querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(q.opts&&q.opts[+x.dataset.k]===q.ans)x.classList.add('right')});
  const why=q=>{const s=isT(q)?solve(q):null;return s?s.hint+'. '+s.sol.join('. '):''},say=()=>{const w=why(q);if(isT(q))speak('Con chọn: '+got+'. Chưa đúng rồi. Đáp án đúng là: '+q.ans+'. Mình cùng xem vì sao nhé. '+w,'vi');else if(q.why)speak('Đáp án đúng là: '+(q.after||q.ans)+'. '+q.why,'vi');else speak(q.after||q.ans,q.after?q.lang:'vi')};
  $('#fb').innerHTML='Con chọn <b style="color:var(--noc)">'+esc(got)+'</b>, chưa đúng. Đáp án đúng là <b style="color:var(--okc)">'+esc(q.ans)+'</b>';$('#hintBox').innerHTML=s?`<div class="hintbox">👣 Vì sao: <b>${esc(s.hint)}</b><ol class="steps">${s.sol.map(t=>'<li>'+esc(t)+'</li>').join('')}</ol>${soDo(q,1)}</div>`:(q.why?'<div class="hintbox">👣 Vì sao: <b>'+esc(q.why)+'</b></div>':'');$('#hintBox').before($('#fb'));/* đáp án đúng đứng ngay dưới đề, không nằm dưới nút Câu tiếp */
  $('#scrBox').insertAdjacentHTML('afterend','<div class="row"><button class="ghost" id="qWhy">🔊 Nghe giải thích</button><button class="big" id="qNext">'+(solo?'✅ Con hiểu rồi':'Câu tiếp →')+'</button></div>');$('#qNext').onclick=()=>{n++;next()};$('#qWhy').onclick=say;say()};
 /* đề đang làm dở (26a): giữ sau mỗi câu, mở lại thì vào đúng câu đó */
 const giu=(m,pd,pp)=>{const a=assessment;if(a&&a.luu&&!a.expired&&!a.finished&&m>0)a.luu({n:m,ok,points,hU,fixed:0,an:ACC?ACC.n:0,miss:miss.map(x=>[qs.indexOf(x.q),x.got]),dg:qs.map((q,k)=>q._dung?k:-1).filter(k=>k>=0),tl:a.tl,pend:(a.pend||0)+(pd||0),pendP:(a.pendP||0)+(pp||0)})};
 if(assessment&&assessment.tiep){const S=assessment.tiep;n=S.n;/* bài giữ từ bản trước 26c không có dg: câu đã qua mà không nằm trong danh sách sai là câu đúng */(S.dg||qs.map((q,k)=>k).filter(k=>k<S.n&&!S.miss.some(x=>x[0]===k))).forEach(k=>qs[k]._dung=1);ok=S.ok;points=S.points;hU=S.hU;S.miss.forEach(x=>miss.push({q:qs[x[0]],got:x[1]}));Object.assign(assessment,{tl:S.tl,pend:S.pend,pendP:S.pendP});if(ACC)Object.assign(ACC,{n:S.an,ok,points})}
 const next=()=>{if(assessment&&assessment.expired)return;if(assessment)assessment.nop=null;giu(n);if(n>=qs.length&&miss.length&&!fixed){fixed=1;setProg(1,1);$('#stage').innerHTML=`<div class="tq">📝 Chữa bài</div><p>Con đúng ${ok}/${qs.length} câu ngay lần đầu.</p><div class="hintbox">${esc(remark(ok,qs.length,miss))}</div><div id="fixFlow"></div><div class="row hide" id="finRow"><button class="big" id="fxOk">Tiếp tục</button></div>`;$('#fxOk').onclick=next;const p0=speak(remark(ok,qs.length,miss)+' Mình cùng chữa các câu sai nhé.','vi');fixFlow($('#fixFlow'),miss.map(x=>Object.assign({t:isT(x.q)},x)),()=>{$('#fixFlow').innerHTML='<div class="hintbox">✅ Con đã chữa xong. Lần sau con nhớ cẩn thận nhé!</div>';$('#finRow').classList.remove('hide')},p0);return}
  if(n>=qs.length){const pd=assessment&&assessment.pend||0,result={ok,total:qs.length-pd,points,totalPoints:Math.max(0,totalPoints-(assessment&&assessment.pendP||0)-(assessment?mienDiem(qs):0)),pend:pd};if(pd&&ACC)ACC.pd=pd;if(assessment&&typeof assessment.onComplete==='function')assessment.onComplete(result);if(meta&&typeof meta.onComplete==='function')meta.onComplete(result);if(meta&&meta.variant)cur=null;if(pass&&typeof pass!=='object'&&ok<pass)return starMiss(i,ok,qs.length,pass);if(meta&&meta.need&&ok<meta.need)return starMiss(i,ok,qs.length,meta.need);return stepDone(i)}
  setProg(n,qs.length);const q=qs[n];if(TST)__cb.q={opts:q.opts,ans:q.ans,col:!!q.col,typ:!!q.typ,sl:q.sl,num:!!q.num};if(n>0)setTimeout(()=>{if(!micCur)speak(q.say,q.lang)},250);
  $('#stage').innerHTML=`<div class="ask">${esc(q.section||"Câu hỏi")} · Câu ${n+1}/${qs.length}${q.points?" · "+String(q.points).replace(".",",")+" điểm":""}${q.chua?" · 🌱 Câu thử sức, sai không trừ điểm":""}</div>${examImageHtml(q)}${q.pic?'<div class="mpic">'+q.pic+'</div>':''}<div class="tq">${esc(q.q)}</div><div class="row"><button class="ghost" id="again">🔊 Đọc ${q.lang==='vi'&&q.show?'':'đề'}</button>${!q.col&&!q.show&&subOf(cur||{id:'t'})==='toan'?'<button class="ghost" id="scrBtn">✏️ Nháp</button><button class="ghost" id="hintBtn">💡 Gợi ý (còn '+Math.max(0,HL-hU)+')</button>':deT&&!q.col?'<button class="ghost" id="scrBtn">✏️ Nháp</button>':''}</div><div id="hintBox"></div><div id="scrBox"></div>${q.col||q.typ?'<div id="ansArea"></div>':q.type==='short_answer'?dienHTML(q):q.type==='essay'?tuLuanHTML(subOf(cur||{id:'t'})==='toan'):q.num?numPad():`<div class="topts">${q.opts.map((o,k)=>`<button class="opt" data-k="${k}">${/^\p{Extended_Pictographic}\uFE0F?$/u.test(o)?'<span class="e">'+o+'</span>':esc(o)}</button>`).join('')}</div>`}<div class="heard" id="fb" role="status"></div>`;
  if(q.col||q.typ){if(q.col)$('#stage').querySelector('.mpic')?.remove();let tr=false,cw=0;$('#ansArea').hintGate=()=>useHint();colUI(q,$('#ansArea'),(okk,got)=>{if(!got||q._done)return;if(!tr&&!q._lg){q._lg=1;logAns(q,got,okk,0)}else if(q._lg===1){q._lg=2;logAgain(q,got,okk)}if(okk){if(tquiz.lk===q)return;tquiz.lk=q;yes();if(!tr)ok++;$('#fb').textContent='Đúng rồi! 🎉';speak(q.col?'Đúng rồi! '+q.col.a+(q.col.op==='+'?' cộng ':' trừ ')+q.col.b+' bằng '+q.ans:'Đúng rồi! Đáp án là '+q.ans+(q.unit?' '+q.unit:''),'vi');cuoi();n++;giu(n);doiDoc(1800,next)}else{tr=true;beep(false);if(++cw>=mt){q._done=1;reveal(q,got)}else {const e=q.typ?errWhy(q,got):null;$('#fb').textContent=(e?'Gần được rồi! '+e.t:(q.typ&&!q.sl?'Chưa đúng, con sửa lại số nhé':'Chưa đúng, ô đỏ cần sửa')+'.')+(mt-cw===1?' (còn 1 lần)':'')+' Bấm 💡 Gợi ý nếu cần nhé!';if(e)speak(e.t,'vi')}}});$('#again').onclick=()=>{if(q.type==='essay')micStop();speak(q.say,q.lang)};if(!q.typ)return;$('#ansArea').querySelector('#hint')?.remove()}
  $('#again').onclick=()=>{if(q.type==='essay')micStop();speak(q.say,q.lang)};if($('#scrBtn'))$('#scrBtn').onclick=()=>{scratch($('#scrBox'),q,deT&&!!q.show);fitScr()};
  if($('#hintBtn'))$('#hintBtn').onclick=()=>{if(!q._h&&!useHint())return;const s=solve(q);$('#hintBox').innerHTML=`<div class="hintbox">💡 <b>${esc(s.hint)}</b>${soDo(q)}</div>`;speak(s.hint,'vi')};let tried=false,wrongN=0,lk=false;
  const pickA=(o,b)=>{
   if(assessment&&assessment.expired)return;if(lk)return;if(!tried)logAns(q,o,o===q.ans,0);else logAgain(q,o,o===q.ans);if(o===q.ans){lk=true;b.classList.add('ok');yes();if(!tried)ok++;if(assessment){q._dung=1;points+=(+q.points||10/qs.length);if(ACC){ACC.ok=ok;ACC.points=points;}}$('#fb').textContent='Đúng rồi! 🎉';speak(q.after||'Đúng rồi!',q.after?q.lang:'vi');cuoi();n++;giu(n);doiDoc(1300,next)}
   else{tried=true;wrongN++;b.classList.add('no');beep(false);if(wrongN>=mt){lk=true;return reveal(q,o)}{let w=null;try{w=errWhy(q,o)}catch(e){}$('#fb').textContent=(w?'Gần được rồi! '+w.t:'Con chọn '+o+', chưa đúng. Con thử lại nhé!')+(mt-wrongN===1?' (còn 1 lần)':'')}setTimeout(()=>b.classList.remove('no'),500);
    if(isT(q)){const s=solve(q),e=q.num?errWhy(q,o):null;$('#hintBox').innerHTML=`<div class="hintbox">${e?'🔎 <b>'+esc(e.t)+'</b><br>':''}💡 <b>${esc(s.hint)}</b><ol class="steps">${goiBuoc(q,s).map(t=>'<li>'+esc(t)+'</li>').join('')}</ol>${soDo(q)}</div>`;if(q.num)$('#hintBox').querySelector('.steps')?.remove();speak('Con chọn '+o+', chưa đúng. '+(e?e.t+' ':'')+'Cú Bông gợi ý nhé. '+s.hint,'vi')}else if(q.h1){$('#hintBox').innerHTML='<div class="hintbox">💡 <b>'+esc(q.h1)+'</b></div>';speak(q.h1,'vi')}}};
  if(q.images&&q.images.length)$('#stage').querySelectorAll('[data-exam-image]').forEach(img=>img.onclick=()=>modal('<div style="text-align:center"><img src="'+img.src+'" alt="Hình phóng to" style="max-width:100%;max-height:80vh;object-fit:contain"><div><button class="big" id="examImgClose">Đóng</button></div></div>')||($('#examImgClose')&&($('#examImgClose').onclick=closeModal)));
  if(q.type==='short_answer'){const input=$('#typedAnswer'),btn=$('#submitTyped');const norm=x=>String(x||'').normalize('NFC').toLowerCase().replace(/\s+/g,'').replace(/[;:!?]|[.,](?!\d)/g,'').replace(/(\d),(?=\d)/g,'$1.');/* bỏ dấu cách, dấu câu; giữ dấu phẩy số thập phân */input.oninput=()=>{QZ=1};$('#stage').querySelectorAll('[data-dk]').forEach(b=>b.onclick=()=>{if(lk)return;const d=b.dataset.dk;QZ=1;input.value=d==='c'?'':d==='x'?input.value.slice(0,-1):/\d/.test(d)?(input.value+d).slice(0,4):d});const submit=()=>{if(lk)return;if(!input.value.trim()){const t='Con điền đáp án rồi bấm Trả lời nhé.';$('#fb').textContent=t;speak(t,'vi');return}const got=input.value.trim(),accepted=(q.acceptedAnswers&&q.acceptedAnswers.length?q.acceptedAnswers:[q.ans]).map(norm);const right=accepted.includes(norm(got));if(!tried)logAns(q,got,right,0);else logAgain(q,got,right);if(right){lk=true;yes();if(!tried)ok++;if(assessment){q._dung=1;points+=(+q.points||10/qs.length);if(ACC){ACC.ok=ok;ACC.points=points;}}$('#fb').textContent='Chính xác! 🎉';speak('Đúng rồi!','vi');cuoi();n++;giu(n);doiDoc(1200,next)}else{tried=true;$('#fb').textContent='Con thử lại nhé. Kiểm tra dấu và kết quả một lần nữa.';input.focus();if(wrongN++>=mt-1){lk=true;reveal(q,got)}}};btn.onclick=submit;input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submit()}};input.focus();return}
  if(q.type==='essay'){const t=tuLuan({q,toan:subOf(cur||{id:'t'})==='toan',khoa:()=>lk,xong:(chu,ve,giay)=>{lk=true;QZ=1;const p=+q.points||10/qs.length,nop=f=>{if(assessment)assessment.nop=f};nop(null);cuoi();/* đã nộp câu cuối: thôi tính giờ, con soát thong thả */const S=$('#scrBox'),P=scrPack(q);
    /* lưu bài trước rồi mới chấm: con bỏ dở lúc đang soát thì bài vẫn còn, soát tiếp ở trang chủ */logAns(q,chu||'Con đã viết bài trên bảng viết tay.',false,0);const id=esAdd(q,chu||(ve?'Con viết bài trên bảng viết tay.':''));giu(n+1,1,p);if(S)S.innerHTML='';if($('#scrBtn'))$('#scrBtn').remove();
    tlCham(q,{chu,giay,np:P&&P.c,d:ve&&P?P.d:'',box:$('#ansArea'),het:!!(assessment&&assessment.expired),nop},k=>{
     esCham(id,k);
     if(k){if(k.g>=.75)ok++;if(assessment){points+=k.g*p;const t=assessment.tl||(assessment.tl={n:0,p:0});t.n++;t.p+=p;if(k.by==='s'){t.sp=(t.sp||0)+k.g*p;t.st=(t.st||0)+p}}if(ACC){if(role()!=='parent')ACC.n++;ACC.ok=ok;ACC.points=points}}else if(assessment){assessment.pend=(assessment.pend||0)+1;assessment.pendP=(assessment.pendP||0)+p}
     giu(n+1);/* chấm xong thì lưu ngay điểm câu này */
     if(assessment&&assessment.expired||!k)return;
     $('#ansArea').innerHTML=tlKetQua(q,k,p)+(k.g<1?'<div class="row"><button class="big" id="qNext">Câu tiếp →</button></div>':'');if(k.g===1)yes();speak(tlNoi(k),'vi');n++;if(k.g===1)doiDoc(1800,next);else $('#qNext').onclick=next})}});if(assessment)assessment.nop=t.nop;return}
  $('#stage').querySelectorAll('.opt').forEach(b=>b.onclick=()=>pickA(q.opts[+b.dataset.k],b));
  if(q.num){const N=$('#nin');let v='';const put=()=>{N.textContent=v||'\u00a0'};$('#stage').querySelectorAll('[data-nk]').forEach(x=>x.onclick=()=>{const d=x.dataset.nk;if(lk)return;N.classList.remove('no');if(d==='⌫')v=v.slice(0,-1);else if(d==='✓'){if(!v){$('#fb').textContent='Con gõ số rồi bấm ✓ Trả lời nhé.';return}const o=v;v='';pickA(o,N);if(!lk)setTimeout(put,700);return}else if(v.length<3)v=(v==='0'?'':v)+d;put()})}};
 const n0=n;next();if(!n0&&qs[n])setTimeout(()=>{if(!micCur&&qs[n])speak(qs[n].say,qs[n].lang)},300);
}
/* Học bài mới từng bước ngắn (19j): mỗi bước 1 câu, tự đọc; t8/t9 có hình bó que tính. */
const stkH=(t,o,c)=>{let r='';for(let k=0;k<t;k++)r+='<span class="bo'+((c||{}).nb&&k===t-1?' hl':'')+((c||{}).xb&&k===t-1?' x':'')+'"></span>';for(let k=0;k<o;k++)r+='<span class="q'+((c||{}).hq?' hl':'')+((c||{}).xq&&k>=o-(c||{}).xq?' x':'')+'"></span>';return r},
 stkG=(lb,t,o,c)=>'<div class="g"><div class="r">'+stkH(t,o,c)+'</div>'+lb+'</div>',stk=(...g)=>'<div class="stk">'+g.join('')+'</div>';
const LVIS={t8:()=>[{s:'Khi cộng, ta cộng hàng đơn vị trước.'},{s:'Ví dụ 38 + 25. Số 38 là 3 bó và 8 que.',v:stk(stkG('38',3,8),stkG('25',2,5))},{s:'Gộp que lẻ: 8 + 5 = 13 que.',v:stk(stkG('5 bó',5,0),stkG('13 que',0,13,{hq:1}))},
  {s:'Đủ 10 que buộc 1 bó. Viết 3, nhớ 1.',v:stk(stkG('6 bó',6,0,{nb:1}),stkG('3 que',0,3))},{s:'Hàng chục: 3 + 2 + 1 nhớ = 6. Được 63.',v:stk(stkG('63',6,3))},{s:'Đặt tính thẳng cột, tính từ phải sang trái.'}],
 t9:()=>[{s:'Khi trừ, ta trừ hàng đơn vị trước.'},{s:'Ví dụ 52 − 17. Số 52 là 5 bó và 2 que.',v:stk(stkG('52',5,2))},{s:'2 que không bớt được 7 que.',v:stk(stkG('52',5,2,{hq:1}))},
  {s:'Tháo 1 bó: 12 que. 12 − 7 = 5. Viết 5, nhớ 1.',v:stk(stkG('4 bó',4,0),stkG('12 que',0,12,{xq:7}))},{s:'Hàng chục: 1 thêm 1 nhớ là 2. 5 − 2 = 3.',v:stk(stkG('35',3,5))},{s:'Được 35. Đặt tính thẳng cột, tính từ hàng đơn vị.'}]};
LVIS.tp1=LVIS.t8;
function lsteps(u){if(LVIS[u.id])return LVIS[u.id]();const t=String(u.intro||u.title||'').trim(),P=t.split(/(?<=[.!?;])\s+/).map(x=>x.trim()).filter(Boolean),R=[];
 P.forEach(x=>{if(R.length&&R[R.length-1].s.split(' ').length<5)R[R.length-1].s+=' '+x;else R.push({s:x})});return R.length?R:[{s:u.title||''}]}
/* Cùng học tự chạy (22d): Cú Bông đọc xong thì tự sang bước tiếp; con bấm nút vẫn được, chạm #lnA để dừng. Tắt cùng công tắc "tự sang chặng" (shushi_anx). */
let lnK=0,lnT=null,lnOff=false,lnRun=false;
function lnStop(){lnK++;clearTimeout(lnT);lnRun=false}
const lnCan=()=>(!TST||__cb.anx)&&LS('shushi_anx',1)!==0,lnBtn=()=>lnCan()?`<div class="row"><button class="ghost" id="lnA">${lnOff?'▶ Tự chạy tiếp':'⏸ Dừng lại'}</button></div>`:'';
function lnAuto(sel,p,text){lnStop();const b=$(sel);if(!b||!lnCan()||lnOff)return;const k=lnK,t0=Date.now(),w=String(text||'').split(/\s+/).length,min=1200+w*350;lnRun=true;
 /* máy không có giọng đọc thì speak() xong ngay: vẫn chờ đủ thời gian đọc chữ; giọng bị treo thì không chờ mãi */
 Promise.race([Promise.resolve(p).catch(()=>{}),new Promise(z=>setTimeout(z,6000+w*900))]).then(v=>{if(k!==lnK)return;
  const go=()=>{if(k!==lnK||!b.isConnected||!b.offsetParent)return;if(document.hidden||lockOn||!$('#modal').classList.contains('hide')){lnT=setTimeout(go,1000);return}lastAct=Date.now();b.click()};
  lnT=setTimeout(go,v===true?900:Math.max(900,min-(Date.now()-t0)))/* đọc xong thật (true) thì sang bước sau 0,9 giây, không chờ thêm */})}
function tlearn(i){let n=0;const gu=cur.lgen?{gen:cur.lgen}:cur,ex=genUniqueQs(gu,2);lnOff=false;
 const LS_=lsteps(cur);let li=0;
 /* đọc rồi hẹn tự bấm nút sel; "Nghe lại" đọc lại từ đầu và hẹn lại */
 const say=(t,sel)=>{const f=()=>lnAuto(sel,speak(t,'vi'),t);$('#hear').onclick=f;const A=$('#lnA');if(A)A.onclick=()=>{lnOff=!lnOff;A.textContent=lnOff?'▶ Tự chạy tiếp':'⏸ Dừng lại';lnStop();if(lnOff)stopSpeech();else f()};f()};
 const intro=()=>{setProg(0,3);const x=LS_[li],last=li===LS_.length-1;
  $('#stage').innerHTML=`${li?'':'<div class="tq">'+cur.sticker+' '+esc(cur.title)+'</div>'}<div class="ldots">${LS_.map((_,k)=>'<span class="'+(k<li?'d':k===li?'n':'')+'"></span>').join('')}</div><div class="lsay">${esc(x.s)}</div>${x.v||''}<div class="row"><button class="ghost" id="hear">🔊 Nghe lại</button><button class="big" id="go">${last?'Xem ví dụ →':'Tiếp →'}</button></div>${lnBtn()}`;
  $('#go').onclick=()=>{lnStop();if(last)return show1();li++;intro()};say(x.s,'#go')};
 const show1=()=>{const q=ex[0];if(!q)return stepDone(i);const s=solve(q);let st=-1;setProg(1,3);
  $('#stage').innerHTML=`<div class="ask">Bài mẫu</div>${q.pic?'<div class="mpic">'+q.pic+'</div>':''}<div class="tq">${esc(q.q)}</div><div id="hb"></div><ol class="steps" id="stp"></ol><div class="ansbox" id="ab"></div><div class="row"><button class="ghost" id="hear">🔊 Nghe lại</button><button class="big" id="sh">👣 Cách làm</button></div>${lnBtn()}`;
  $('#sh').onclick=()=>{lnStop();st++;if(st===0){$('#hb').innerHTML=`<div class="hintbox">💡 <b>${esc(s.hint)}</b></div>`;$('#sh').textContent='Bước tiếp →';return say(s.hint,'#sh')}
   if(st<=s.sol.length){const li=document.createElement('li');li.textContent=s.sol[st-1];$('#stp').appendChild(li);
    if(st===s.sol.length){if(q.showPic)$('#stage').querySelector('.mpic').innerHTML=q.showPic;$('#ab').textContent='Đáp án: '+q.ans;$('#sh').textContent=ex[1]?'Đến lượt con →':'Xong ✓'}return say(s.sol[st-1],'#sh')}
   mine()};say(q.say,'#sh')};
 /* bài thứ hai con tự làm, dùng chung màn làm bài (2 lần chọn, gợi ý, chữa bài) */
 const mine=()=>{const q=ex[1];if(!q)return stepDone(i);q.section='✋ Đến lượt con';tquiz(i,[q])};
 intro();
}
function mathVariantData(){const e=X().mathVariants;return e&&Array.isArray(e.v)?e.v:[]}
function mathVariantsEnabled(){const e=X().mathVariantsEnabled;return !(e&&e.v===false)}
function saveMathVariant(u,qs,sourceKind='practice'){
 const all=mathVariantData().slice(),number=all.filter(v=>v.parentId===u.id&&v.sourceKind===sourceKind).length+1;
 const record={id:nid('m'),parentId:u.id,title:u.title,chap:u.chap||'',weeks:Array.isArray(u.weeks)?u.weeks.slice():[],number,sourceKind,createdAt:Date.now(),qs:JSON.parse(JSON.stringify(qs)),attempts:[]};
 all.push(record);if(all.length>20)all.splice(0,all.length-20);setX('mathVariants',all);return record;
}
function makeMathExamVariant(u,sourceQs){
 if(!u||!Array.isArray(sourceQs)||!sourceQs.length||!sourceQs.every(q=>q&&q.g&&typeof G[q.g]==='function'))return null;
 let generated=null;
 for(let attempt=0;attempt<6;attempt++){
  const next=sourceQs.map(old=>{const q=G[old.g]();q.g=old.g;q.sec=old.sec;q.lab=old.lab;q.w=old.w;q.say=q.say||sayM(q.q);q.lang='vi';return q;});
  const signature=a=>a.map(q=>String(q.q)+'|'+String(q.ans)).join('||');
  if(signature(next)!==signature(sourceQs)){generated=next;break}
 }
 if(!generated)return null;
 return saveMathVariant(u,generated,'exam');
}
function updateMathVariantAttempt(id,result){const all=mathVariantData().slice(),v=all.find(x=>x.id===id);if(!v)return;v.attempts=(v.attempts||[]).concat([{at:Date.now(),ok:+result.ok||0,total:+result.total||0,points:+result.points||0,totalPoints:+result.totalPoints||0}]).slice(-10);setX('mathVariants',all);asdMark(id)}
function openMathVariant(id){
 const v=mathVariantData().find(x=>x.id===id),parent=v&&(ALL.toan||[]).find(u=>u.id===v.parentId);if(!v||!parent)return toast('Không tìm thấy đề luyện này.');
 const qs=JSON.parse(JSON.stringify(v.qs||[]));if(!qs.length)return toast('Đề luyện chưa có câu hỏi.');
 sub='toan';DATA=ALL.toan||DATA;cur=parent;$('#playTitle').textContent='🔁 '+parent.title+' · Đề luyện '+(v.number||1);show('playView');QZ=0;$('#btnBack').onclick=()=>askLeave(()=>show('home'));
 tquiz(-1,qs,null,{variant:true,onComplete:r=>updateMathVariantAttempt(id,r)});
}
function tpractice(i){const qs=genUniqueQs(cur,8);tquiz(i,qs,null,need23(qs.length))}
function tchallenge(i){tquiz(i,genUniqueQs(cur,6),4)}
function treview(){const T=DATA.filter(u=>u.gen&&u.gen.length&&!u.test),d=T.filter(u=>unitStars(u)>0),pool=d.length?d:T.slice(0,1),K=mSet(pool.flatMap(u=>u.gen).map(g=>'t:'+g).concat(mWeak('t',g=>!!G[g])),8);cur=null;$('#playTitle').textContent='🔁 Ôn tập Toán';show('playView');QZ=0;$('#btnBack').onclick=()=>askLeave(()=>show('home'));
 tquiz(-1,([...Array(8)].map((_,j)=>{const g=K[j%K.length].slice(2),q=G[g]();q.g=g;q.say=q.say||sayM(q.q);q.lang='vi';return q})))}
