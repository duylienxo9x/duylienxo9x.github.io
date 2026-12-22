/* ---------- nhập đề từ Word, văn bản ---------- */
function importedExamTitle(raw,fileName,subject,index){
 const lines=String(raw||'').replace(/^\uFEFF/,'').replace(/\r/g,'').split('\n').map(x=>x.trim()).filter(Boolean);
 const explicit=lines.find(x=>/^(?:Tên đề|Tiêu đề|Đề thi|Tên bài kiểm tra)\s*[:：]/i.test(x));
 if(explicit){const v=explicit.replace(/^(?:Tên đề|Tiêu đề|Đề thi|Tên bài kiểm tra)\s*[:：]\s*/i,'').trim();if(v)return v.slice(0,60)}
 const heading=lines.slice(0,20).find(x=>/^ĐỀ\s+(?:KIỂM TRA|THI|ÔN TẬP|ĐÁNH GIÁ)\b/i.test(x));
 if(heading)return heading.replace(/\s+/g,' ').slice(0,60);
 const base=String(fileName||'').replace(/\.docx$/i,'').replace(/[_-]+/g,' ').replace(/\s+/g,' ').trim();
 if(base&&base.toLowerCase()!=='document'&&base.toLowerCase()!=='word')return base.slice(0,60);
 const subj=subject==='tv'?'Tiếng Việt':subject==='en'?'Tiếng Anh':'Toán';
 return ('Đề kiểm tra '+subj+' – Lớp 2 – Đề số '+String(index||1).padStart(2,'0')).slice(0,60);
}
function importedSubjectLabel(sk){return sk==='tv'?'Tiếng Việt':sk==='en'?'Tiếng Anh':'Toán'}
function validateCustomQuizDraft(d){
 if(!d||!String(d.title||'').trim())return 'Bố mẹ nhập tên bài kiểm tra.';
 if(!['Dễ','Vừa','Khó'].includes(d.difficulty||'Vừa'))return 'Mức độ bài kiểm tra không hợp lệ.';
 if(![0,5,10,15,20,30,40,45,60,90].includes(+d.timeLimit||0))return 'Thời gian làm bài không hợp lệ.';
 const qs=Array.isArray(d.questions)?d.questions:[];
 if(qs.length<3)return 'Bài kiểm tra cần ít nhất 3 câu.';
 if(qs.length>50)return 'Mỗi bài kiểm tra tối đa 50 câu.';
 for(let i=0;i<qs.length;i++){const q=qs[i],type=q.type||'choice',opts=(q.opts||[]).map(x=>String(x||'').trim());
  if(!String(q.q||'').trim())return 'Câu '+(i+1)+' chưa có nội dung.';
  if(type==='choice'&&(![2,3,4].includes(opts.length)||opts.some(x=>!x)||new Set(opts).size!==opts.length||!opts.includes(String(q.ans||''))))return 'Câu trắc nghiệm '+(i+1)+' cần 2–4 lựa chọn khác nhau và đáp án đúng.';
  if(type==='short_answer'&&!String(q.ans||'').trim())return 'Câu điền đáp án '+(i+1)+' cần đáp án chuẩn.';
  if(type==='essay'&&!String(q.sampleAnswer||q.ans||'').trim())return 'Câu tự luận '+(i+1)+' cần đáp án mẫu để phụ huynh đối chiếu.';
  if(!['choice','short_answer','essay'].includes(type))return 'Loại câu hỏi '+(i+1)+' không hợp lệ.';
 }
 return '';
}
function examImageHtml(q){const a=Array.isArray(q&&q.images)?q.images.filter(x=>x&&/^data:image\/(?:png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+$/.test(x.data||'')):[];return a.length?'<div class="exam-images">'+a.map((x,i)=>'<img data-exam-image="'+i+'" src="'+x.data+'" alt="Hình minh họa câu hỏi" style="display:block;max-width:min(100%,800px);max-height:520px;width:auto;height:auto;object-fit:contain;margin:8px auto;border-radius:10px;cursor:zoom-in" loading="lazy">').join('')+'</div>':''}
function parseQuizText(raw){
 const lines=String(raw||'').replace(/\r/g,'').split('\n').map(x=>x.trim()).filter(Boolean),out=[];let cur=null,part='q',section='Phần I: Trắc nghiệm';
 const addImage=(line)=>{const re=/\[\[CBIMG:(data:image\/(?:png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+)\]\]/g;let m;while((m=re.exec(line))){if(cur){cur.images=cur.images||[];cur.images.push({data:m[1],area:part==='opts'?'option':part==='answer'?'answer':'question'})}}return line.replace(re,'').trim()};
 const finish=()=>{if(!cur)return;cur.q=cur.q.trim();cur.why=cur.why.trim();cur.opts=Array.from(cur.opts,x=>String(x||'').trim());const inferred=cur.type||(cur.opts.length>=2?'choice':cur.sampleAnswer?'essay':'short_answer');cur.type=inferred;
  const sourceSection=cur.section||section,combined=/điền[\s\S]*tự\s*luận|tự\s*luận[\s\S]*điền/i.test(sourceSection),displaySection=combined?(inferred==='short_answer'?'Phần II: Điền đáp án':inferred==='essay'?'Phần III: Tự luận':sourceSection):sourceSection;
  if(cur.q&&((inferred==='choice'&&cur.opts.length>=2&&cur.opts.length<=4&&cur.opts.every(Boolean)&&new Set(cur.opts).size===cur.opts.length&&cur.ans&&cur.opts.includes(cur.ans))||(inferred==='short_answer'&&String(cur.ans||'').trim())||(inferred==='essay'&&String(cur.sampleAnswer||cur.ans||'').trim()))){
   out.push({q:cur.q,type:inferred,opts:cur.opts,ans:cur.ans||'',why:cur.why||'',h1:'Con đọc kỹ đề bài và suy nghĩ từng bước nhé.',section:displaySection,points:cur.points>0?cur.points:0,images:cur.images||[],sampleAnswer:cur.sampleAnswer||'',acceptedAnswers:cur.acceptedAnswers||[]});
  }cur=null;
 };
 for(const rawLine of lines){
  const markers=[...String(rawLine).matchAll(/\[\[CBIMG:(data:image\/(?:png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+)\]\]/g)].map(m=>m[1]);const line=String(rawLine).replace(/\[\[CBIMG:data:image\/(?:png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+\]\]/g,'').trim();if(!line&&!markers.length)continue;
  const sm=line.match(/^(?:PHẦN|PHAN)\s*([IVX0-9]+)\s*[:：.\-]?\s*(.*)$/i);
  if(sm){finish();section='Phần '+sm[1].toUpperCase()+': '+(sm[2]|| (sm[1]==='I'?'Trắc nghiệm':'Tự luận')).trim();continue}
  const qm=line.match(/^(?:Câu|Question)\s*\d+\s*[.:)\-]?\s*(.*)$/i);
  if(qm){finish();cur={q:qm[1]||'',opts:[],ans:'',why:'',type:'',section,points:0,images:[],acceptedAnswers:[]};part='q';markers.forEach(data=>cur.images.push({data,area:'question'}));continue}
  if(!cur)continue;
  markers.forEach(data=>{cur.images.push({data,area:part==='opts'?'option':part==='answer'?'answer':'question'})});
  if(!line)continue;
  const lm=line.match(/^Loại\s*[:：]\s*(.*)$/i);if(lm){const v=lm[1].toLowerCase();cur.type=/tự\s*luận|trình\s*bày|essay/.test(v)?'essay':/điền|ngắn|short/.test(v)?'short_answer':/trắc\s*nghiệm|choice/.test(v)?'choice':'';continue}
  const pm=line.match(/^Điểm\s*[:：]\s*([0-9]+(?:[.,][0-9]+)?)\s*$/i);if(pm){cur.points=Number(pm[1].replace(',','.'));continue}
  const om=line.match(/^([A-D])\s*[).:]\s*(.*)$/i);if(om){cur.opts[om[1].toUpperCase().charCodeAt(0)-65]=om[2].trim();part='opts';continue}
  const smp=line.match(/^(?:Đáp án mẫu|Bài giải mẫu|Lời giải mẫu)\s*[:：]\s*(.*)$/i);if(smp){cur.sampleAnswer=smp[1]||'';part='sample';continue}
  const am=line.match(/^(?:Đáp án|ĐA|Đáp án đúng|Answer)\s*[:：]\s*(.*)$/i);if(am){const v=am[1].trim();const ix=v.match(/^([A-D])(?:\s|$|[.)])/i);cur.ans=ix?(cur.opts[ix[1].toUpperCase().charCodeAt(0)-65]||''):v;cur.acceptedAnswers=v.split(/\s*\|\s*|\s*;\s*/).filter(Boolean);part='answer';continue}
  const wm=line.match(/^(?:Giải thích|Lời giải|Hướng dẫn|Explanation)\s*[:：]\s*(.*)$/i);if(wm){cur.why=wm[1]||'';part='why';continue}
  if(part==='q')cur.q+=' '+line;else if(part==='why')cur.why+=' '+line;else if(part==='sample')cur.sampleAnswer+=' '+line;else if(part==='answer'){cur.ans+=' '+line;cur.acceptedAnswers=[cur.ans.trim()]}
 }
 finish();
 if(out.length){const missing=out.filter(q=>!q.points).length,explicit=out.reduce((a,q)=>a+q.points,0);if(missing){const remain=Math.max(0,10-explicit),each=remain/missing;out.forEach(q=>{if(!q.points)q.points=Number(each.toFixed(2))})}}
 return out;
}
async function readDocxText(file){
 if(!file||!/\.docx$/i.test(file.name||''))throw new Error('Vui lòng chọn tệp Word định dạng .docx (không nhận .doc).');
 if(file.size>8*1024*1024)throw new Error('File lớn hơn 8 MB. Vui lòng chia nhỏ tài liệu.');
 const buf=await file.arrayBuffer(),v=new DataView(buf);let eocd=-1;
 for(let p=buf.byteLength-22;p>=Math.max(0,buf.byteLength-65557);p--)if(v.getUint32(p,true)===0x06054b50){eocd=p;break}
 if(eocd<0)throw new Error('Không tìm thấy cấu trúc DOCX hợp lệ.');
 const count=v.getUint16(eocd+10,true),cd=v.getUint32(eocd+16,true),entries=new Map();let p=cd;
 const inflate=async(method,lo,cs,us)=>{if(us>8*1024*1024)throw new Error('Một thành phần trong DOCX vượt giới hạn an toàn.');const ln=v.getUint16(lo+26,true),le=v.getUint16(lo+28,true),data=buf.slice(lo+30+ln+le,lo+30+ln+le+cs);if(method===0)return data;if(method!==8||typeof DecompressionStream==='undefined')throw new Error('Trình duyệt chưa hỗ trợ giải nén thành phần DOCX. Hãy dùng Chrome hoặc Edge bản mới.');const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')),reader=stream.getReader(),chunks=[];let total=0;for(;;){const x=await reader.read();if(x.done)break;total+=x.value.byteLength;if(total>8*1024*1024){await reader.cancel();throw new Error('Thành phần DOCX sau giải nén vượt quá 8 MB.')}chunks.push(x.value)}const a=new Uint8Array(total);let o=0;chunks.forEach(x=>{a.set(x,o);o+=x.length});return a.buffer};
 for(let i=0;i<count&&p<buf.byteLength;i++){if(v.getUint32(p,true)!==0x02014b50)break;const method=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),us=v.getUint32(p+24,true),nl=v.getUint16(p+28,true),el=v.getUint16(p+30,true),cl=v.getUint16(p+32,true),lo=v.getUint32(p+42,true),name=new TextDecoder().decode(new Uint8Array(buf,p+46,nl));entries.set(name,{method,cs,us,lo});p+=46+nl+el+cl}
 const get=async name=>{const e=entries.get(name);return e?inflate(e.method,e.lo,e.cs,e.us):null};
 const xmlBuf=await get('word/document.xml');if(!xmlBuf)throw new Error('Không đọc được nội dung chính của tệp Word.');if(xmlBuf.byteLength>4*1024*1024)throw new Error('Phần nội dung Word sau giải nén vượt quá 4 MB.');
 const xml=new TextDecoder().decode(xmlBuf),doc=new DOMParser().parseFromString(xml,'application/xml');if(doc.querySelector('parsererror'))throw new Error('Nội dung DOCX không hợp lệ.');
 const relBuf=await get('word/_rels/document.xml.rels'),rels={};if(relBuf){const rd=new DOMParser().parseFromString(new TextDecoder().decode(relBuf),'application/xml');[...rd.getElementsByTagName('Relationship')].forEach(x=>{const t=x.getAttribute('Target')||'',id=x.getAttribute('Id');if(id&&!/^https?:/i.test(t)){const path=t.startsWith('/')?t.slice(1):t.startsWith('../')?'word/'+t.replace(/^(\.\.\/)+/,''):t.startsWith('media/')?'word/'+t:'word/'+t;rels[id]=path}})}
 const ns='http://schemas.openxmlformats.org/wordprocessingml/2006/main',paras=doc.getElementsByTagNameNS(ns,'p'),lines=[];let totalImageBytes=0;
 const b64=b=>{let bin='';const a=new Uint8Array(b);for(let i=0;i<a.length;i+=0x8000)bin+=String.fromCharCode(...a.subarray(i,i+0x8000));return btoa(bin)};
 const shrink=async data=>{try{const im=new Image();im.src=data;await new Promise((ok,no)=>{im.onload=ok;im.onerror=no});const ratio=Math.min(1,800/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*ratio);c.height=Math.round(im.naturalHeight*ratio);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/webp',0.82)}catch(e){return data}};
 for(const para of paras){let line='',rids=[];const walk=n=>{for(const c of n.childNodes){if(c.localName==='t')line+=c.textContent;else if(c.localName==='tab')line+='\t';else if(c.localName==='br'||c.localName==='cr')line+=' ';else if(c.localName==='blip'){const id=c.getAttribute('r:embed')||c.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','embed');if(id)rids.push(id)}else walk(c)}};walk(para);
  /* Fallback chuẩn theo namespace DrawingML: một số DOCX có blip lồng sâu trong drawing/pic. */
  const blips=para.getElementsByTagNameNS('http://schemas.openxmlformats.org/drawingml/2006/main','blip');for(const blip of blips){const id=blip.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','embed')||blip.getAttribute('r:embed');if(id&&!rids.includes(id))rids.push(id)}
  if(line.trim())lines.push(line.trim());
  for(const id of rids){const path=rels[id],e=path&&entries.get(path);if(!e)continue;const bytes=await inflate(e.method,e.lo,e.cs,e.us),ext=(path.split('.').pop()||'png').toLowerCase(),mime=({jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',gif:'image/gif',webp:'image/webp'})[ext];if(!mime)continue;const data=await shrink('data:'+mime+';base64,'+b64(bytes));totalImageBytes+=Math.ceil(data.length*3/4);if(totalImageBytes>2*1024*1024)throw new Error('Tổng dung lượng ảnh sau khi nén vượt 2 MB. Vui lòng giảm số lượng hoặc kích thước ảnh trong Word rồi import lại.');lines.push('[[CBIMG:'+data+']]')}
 }
 return lines.join('\n');
}
function zipStored(entries){
 const enc=new TextEncoder(),locals=[],centrals=[];let offset=0;
 const crc=data=>{let c=0xffffffff;for(const b of data){c^=b;for(let k=0;k<8;k++)c=(c>>>1)^(c&1?0xedb88320:0)}return (~c)>>>0};
 entries.forEach(([name,content])=>{const n=enc.encode(name),d=enc.encode(content),c=crc(d),l=new Uint8Array(30+n.length+d.length),v=new DataView(l.buffer);
  v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0,true);v.setUint16(8,0,true);v.setUint16(10,0,true);v.setUint16(12,0,true);v.setUint32(14,c,true);v.setUint32(18,d.length,true);v.setUint32(22,d.length,true);v.setUint16(26,n.length,true);v.setUint16(28,0,true);l.set(n,30);l.set(d,30+n.length);locals.push(l);
  const z=new Uint8Array(46+n.length),w=new DataView(z.buffer);w.setUint32(0,0x02014b50,true);w.setUint16(4,20,true);w.setUint16(6,20,true);w.setUint16(8,0,true);w.setUint16(10,0,true);w.setUint16(12,0,true);w.setUint16(14,0,true);w.setUint32(16,c,true);w.setUint32(20,d.length,true);w.setUint32(24,d.length,true);w.setUint16(28,n.length,true);w.setUint16(30,0,true);w.setUint16(32,0,true);w.setUint16(34,0,true);w.setUint16(36,0,true);w.setUint32(38,0,true);w.setUint32(42,offset,true);z.set(n,46);centrals.push(z);offset+=l.length;
 });
 const cdSize=centrals.reduce((n,x)=>n+x.length,0),end=new Uint8Array(22),v=new DataView(end.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(4,0,true);v.setUint16(6,0,true);v.setUint16(8,entries.length,true);v.setUint16(10,entries.length,true);v.setUint32(12,cdSize,true);v.setUint32(16,offset,true);v.setUint16(20,0,true);
 return new Blob([...locals,...centrals,end],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
function downloadQuizTemplate(){
 const p=['MẪU ĐỀ THI HỌC KỲ 1 LỚP 2 – CÚ BÔNG','Thời gian: 40 phút','Tổng điểm: 10','Tối đa 50 câu mỗi đề. Chèn ảnh ngay dưới dòng Câu X: hoặc trong lựa chọn/đáp án. Chỉ lưu .docx, không dùng .doc.','PHẦN I: TRẮC NGHIỆM','Câu 1: 25 + 17 bằng bao nhiêu?','Loại: Trắc nghiệm','Điểm: 0.5','A. 32','B. 42','C. 43','D. 52','Đáp án: B','Giải thích: 25 + 17 = 42.','Câu 2: 36 < 38 là đúng hay sai?','Loại: Trắc nghiệm','Điểm: 0.5','A. Đúng','B. Sai','Đáp án: A','Giải thích: 36 nhỏ hơn 38.','PHẦN II: TỰ LUẬN / ĐIỀN ĐÁP ÁN','Câu 3: Tính 48 + 27 = ?','Loại: Điền đáp án','Điểm: 1','Đáp án: 75','Giải thích: 48 + 27 = 75.','Câu 4: Lan có 24 nhãn vở, được cho thêm 15 nhãn vở. Hỏi Lan có tất cả bao nhiêu nhãn vở?','Loại: Tự luận','Điểm: 2','Đáp án mẫu: Phép tính: 24 + 15 = 39. Trả lời: Lan có 39 nhãn vở.','Giải thích: Cần có phép tính và câu trả lời.','Gợi ý ảnh: đặt con trỏ dưới dòng Câu X rồi chọn Insert > Pictures trong Word.','Nếu không ghi Điểm, hệ thống tự chia đều điểm còn lại để đạt tổng 10. Đáp án trắc nghiệm dùng A/B/C/D; đáp án ngắn ghi nội dung; tự luận dùng Đáp án mẫu.','Import chỉ tạo bản nháp. Bố mẹ xem lại trước khi bấm Lưu và giao bài.'];
 const xmlEsc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const paras=p.map(x=>'<w:p><w:r><w:t xml:space="preserve">'+xmlEsc(x)+'</w:t></w:r></w:p>').join('');
 const doc='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+paras+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr></w:body></w:document>';
 const types='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
 const rels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
 const blob=zipStored([['[Content_Types].xml',types],['_rels/.rels',rels],['word/document.xml',doc]]),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='mau-de-cu-bong.docx';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function customUnitsForSubject(base,custom,subject){
 return (base||[]).filter(u=>!u.custom).concat((custom||[]).filter(u=>u.subject===subject&&!u.del).map(u=>Object.assign({sticker:'📝',color:'#FFE9A8'},u,{custom:true})));
}
/* Bộ đề có sẵn (de-hk1.json): máy nào cũng có, không phải gửi qua kho đồng bộ. Đề bố mẹ tự nhập trùng hệt thì đổi sang id của bộ, bản trùng thành dấu xoá có `to`. */
