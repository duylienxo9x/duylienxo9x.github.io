'use strict';
const fs = require('fs');
const path = require('path');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const ROOT = path.resolve(process.argv[2] || '.');
const read = name => fs.readFileSync(path.join(ROOT,name),'utf8');
const math = JSON.parse(read('toan.json'));
const viet = JSON.parse(read('tiengviet.json'));
const index = read('index.html');
const sw = read('sw.js');
let passed = 0;
function testCase(name, fn) { fn(); passed++; console.log('ĐẠT',name); }
function checkQuestion(q, where) {
  assert.ok(q.q && q.q.trim(), where+': thiếu câu hỏi');
  assert.ok(q.a != null, where+': thiếu đáp án');
  assert.ok(Array.isArray(q.o) && q.o.length >= 2, where+': thiếu lựa chọn');
  assert.ok(q.o.includes(q.a), where+': đáp án không có trong lựa chọn');
  assert.equal(new Set(q.o).size,q.o.length,where+': lựa chọn trùng');
  assert.ok(q.why && q.why.trim(),where+': thiếu giải thích');
  assert.ok(q.src && q.src.trim(),where+': thiếu nguồn');
  assert.equal(q.st,'da-doi-chieu',where+': trạng thái nguồn chưa đối chiếu');
  assert.ok(q.dc,where+': thiếu ngày đối chiếu');
}
const tp1=math.units.find(x=>x.id==='tp1');
const vp1=viet.units.find(x=>x.id==='vp1');
const vp2=viet.units.find(x=>x.id==='vp2');
testCase('EDU-25: giọng đọc tiếng Việt chuyển ký hiệu phép tính thành lời và giữ nhịp chậm hơn',()=>{
 const m=index.match(/function mathSpeechText\(text\)\{[\s\S]*?\n\}/);
 assert.ok(m,'thiếu hàm chuẩn hóa lời đọc phép tính');
 const fn=vm.runInNewContext('('+m[0].replace(/^function mathSpeechText\(text\)/,'function(text)')+')');
 assert.equal(fn('7+8=15'),'7 cộng 8 bằng 15');
 assert.equal(fn('15 − 6 = 9'),'15 trừ 6 bằng 9');
 assert.equal(fn('4 × 3 = 12'),'4 nhân 3 bằng 12');
 assert.equal(fn('12 ÷ 3 = 4'),'12 chia 3 bằng 4');
 assert.equal(fn('20:5=4'),'20 chia 5 bằng 4');
 assert.ok(index.includes("rate:lang==='vi'?.88:.8") && index.includes("u.rate=lang==='vi'?.88:.8"),'tốc độ đọc tiếng Việt chưa giảm nhẹ');
});
testCase('EDU-01: bài Toán pilot có nguồn, trạng thái và ngày đối chiếu',()=>{
  assert.ok(tp1 && tp1.pilot===1);
  assert.ok(tp1.src && tp1.src.includes('PILOT_SRC'));
  assert.equal(tp1.st,'da-doi-chieu');
  assert.ok(tp1.dc);
});
testCase('EDU-02: Toán pilot có đủ 4 cấp nhận thức theo thứ tự',()=>{
  assert.deepEqual(tp1.lvls.map(x=>x.lv),['NB','TH','VD','VDM']);
  assert.ok(tp1.lvls.every(x=>x.gen.length && x.n>0));
});
testCase('EDU-03: mọi dạng pc trong Toán pilot có generator và nguồn riêng',()=>{
  const block=index.match(/const PILOT_SRC=\{([\s\S]*?)\};/);
  assert.ok(block,'không tìm thấy PILOT_SRC');
  for(const g of [...new Set(tp1.gen.filter(x=>x.startsWith('pc')))]) {
    assert.ok(block[1].includes("'"+g+"'"),'thiếu nguồn '+g);
    assert.ok(index.includes("G['"+g+"']"),'thiếu generator '+g);
  }
});
testCase('EDU-04: mọi dạng trong 4 cấp Toán đều có generator',()=>{
  for(const level of tp1.lvls) for(const g of level.gen)
    assert.ok(index.includes("G['"+g+"']"),'thiếu generator '+g+' ở '+level.t);
});
testCase('EDU-05: bài ng/ngh có 4 cấp NB–TH–VD–VDM',()=>{
  assert.ok(vp1 && vp1.pilot===1 && vp1.lvls.length===4);
  assert.deepEqual(vp1.lvls.map(x=>x.lv),['NB','TH','VD','VDM']);
  assert.ok(vp1.src && vp1.src.includes('Tiếng Việt 2'));
  assert.equal(vp1.st,'da-doi-chieu');
});
testCase('EDU-06: toàn bộ câu ng/ngh có đáp án, lựa chọn, nguồn và giải thích',()=>{
  let n=0;
  for(const level of vp1.lvls) for(const q of level.qs) { checkQuestion(q,level.t+' #'+(++n)); assert.equal(q.lv,level.lv); }
  assert.ok(n>=15,'số câu pilot quá ít: '+n);
});
testCase('EDU-07: pilot đọc hiểu có đúng 2 bài đọc tự soạn, không chép sách',()=>{
  assert.ok(vp2 && vp2.pilot===1 && vp2.lvls.length===2);
  assert.ok(vp2.src.includes('TỰ SOẠN'));
  assert.ok(vp2.lvls.every(x=>x.text && x.text.length>=180 && x.note && x.note.includes('tự soạn')));
});
testCase('EDU-08: mỗi bài đọc có 4 câu và đủ chi tiết–suy luận–ý chính',()=>{
  for(const p of vp2.lvls) {
    assert.equal(p.qs.length,4,p.title);
    const levels=new Set(p.qs.map(q=>q.lv));
    assert.ok(levels.has('NB') && levels.has('TH') && levels.has('VD'),p.title+' thiếu mức đọc hiểu');
  }
});
testCase('EDU-09: câu đọc hiểu đều có đáp án, nguồn, giải thích và lựa chọn không trùng',()=>{
  for(const p of vp2.lvls) for(const q of p.qs) checkQuestion(q,p.title);
});
testCase('EDU-10: hai bài đọc và các câu hỏi không bị lặp nguyên văn',()=>{
  assert.notEqual(vp2.lvls[0].text,vp2.lvls[1].text);
  for(const p of vp2.lvls) assert.equal(new Set(p.qs.map(q=>q.q)).size,p.qs.length,p.title);
});
testCase('EDU-11: bài toán nhiều hơn, ít hơn t10 thuộc Chủ đề 2 theo SGK',()=>{
  const t10=math.units.find(x=>x.id==='t10');
  assert.ok(t10.chap.includes('Chủ đề 2'));
  assert.ok(t10.sgk.includes('13–14'));
});
testCase('EDU-12: bố mẹ có thể bật/tắt 5 khu vực trên màn hình con',()=>{
  for(const k of ['today','games','subjects','lessons','review'])
    assert.ok(index.includes('data-screen="'+k+'"'),'thiếu thiết lập '+k);
  for(const id of ['#todayPlan','#btnGames','#subj','#map','#btnReview'])
    assert.ok(index.includes("show('"+id+"'"),'chưa áp dụng thiết lập cho '+id);
  assert.ok(index.includes('el.innerHTML=ntHtml+`<div id="todayPlan">'),'bài hôm nay được ẩn riêng, không ẩn thông báo mới');
});
testCase('EDU-13: tùy chọn màn hình lưu riêng trong X và đồng bộ, không ghi vào tiến độ',()=>{
  assert.match(index,/setX\('screen',v\)/);
  assert.match(index,/function setX\(k,v\)\{const x=X\(\);x\[k\]=\{v,t:Date\.now\(\)\};LW\('shushi_x',x\);sync\(\)\}/);
  assert.match(index,/function applyKidScreenSettings\(\)[\s\S]*?if\(role\(\)==='parent'\)return/);
  assert.ok(index.includes("data-screen"),'thiếu điều khiển thiết lập màn hình');
});
testCase('EDU-12: câu hỏi sinh ngẫu nhiên không lặp trong cùng lượt',()=>{
  const block=index.match(/function genUniqueQs\(u,n(?:,accept)?\)\{[\s\S]*?\n\}/);
  assert.ok(block,'thiếu bộ sinh câu hỏi không trùng');
  const A={q:'Một ngày có bao nhiêu giờ?',ans:'24 giờ',pic:''};
  const B={q:'Một giờ có bao nhiêu phút?',ans:'60 phút',pic:''};
  const C={q:'Đồng hồ chỉ mấy giờ?',ans:'3 giờ',pic:'clock-3'};
  const queue=[A,A,B,C]; let calls=0;
  const sandbox={genQ:()=>queue[Math.min(calls++,queue.length-1)]};
  vm.runInNewContext(block[0]+';this.makeUnique=genUniqueQs;',sandbox);
  const got=sandbox.makeUnique({},3);
  assert.deepEqual([...got].map(q=>q.q),[A.q,B.q,C.q]);
  assert.ok(calls>=4,'bộ sinh chưa thử lại khi gặp câu trùng');
  const limited={genQ:(()=>{const pool=[A,B];let i=0;return()=>pool[Math.min(i++,pool.length-1)]})()};
  vm.runInNewContext(block[0]+';this.makeUnique=genUniqueQs;',limited);
  const short=limited.makeUnique({},3);
  assert.deepEqual([...short].map(q=>q.q),[A.q,B.q],'không được thêm lại câu trùng khi hết câu mới');
  assert.match(index,/function tpractice\(i\)\{const qs=genUniqueQs\(cur,8\);/);
  assert.match(index,/function tchallenge\(i\)\{tquiz\(i,genUniqueQs\(cur,6\),4\)\}/);
});
testCase('EDU-13: dạng ngày–giờ có ít nhất 8 biến thể và lời giải từng bước',()=>{
  const p=index.indexOf("'ngay-thang':()=>");
  assert.ok(p>=0,'thiếu generator ngày–tháng');
  const end=index.indexOf("\n }\n};\nfunction genQ",p);
  assert.ok(end>p,'không xác định được phạm vi generator ngày–tháng');
  const block=index.slice(p,end);
  assert.ok((block.match(/\bq:/g)||[]).length>=8,'ngân hàng ngày–tháng chưa đủ biến thể');
  assert.ok((block.match(/hint0:/g)||[]).length>=8,'mỗi dạng cần gợi ý');
  assert.ok((block.match(/sol0:/g)||[]).length>=8,'mỗi dạng cần lời giải');
});
testCase('EDU-14: trò chơi qua suối chỉ dùng câu hợp lệ và không sinh lại câu ngẫu nhiên ngoài bộ duy nhất',()=>{
  const p=index.indexOf('function river()');
  const end=index.indexOf('\nfunction scaleGame',p);
  assert.ok(p>=0 && end>p,'không tìm thấy trò chơi qua suối');
  const block=index.slice(p,end);
  assert.ok(block.includes('genUniqueQs(cur,5,valid)'),'trò chơi chưa lọc câu hợp lệ');
  assert.ok(!block.includes('q=genQ(cur)'),'trò chơi còn đường sinh câu ngoài bộ đã lọc');
  assert.ok(block.includes('const N=qs.length'),'số câu phải khớp bộ câu hỏi thực tế');
});
testCase('EDU-15: chế độ giao bài tự mở môn có nội dung phù hợp, không đổi môn khi đã có bài',()=>{
  const block=index.match(/function assignedSubjectForMode\(current,mode,chosen,assignedSubject(?:,variantIds)?\)\{[\s\S]*?\n\}/);
  assert.ok(block,'thiếu hàm chọn môn theo nhiệm vụ');
  const sandbox={
    SUBJ:{en:{},toan:{},tv:{}},
    ALL:{en:[{id:'u1',test:false}],toan:[{id:'t13',test:true}],tv:[{id:'v1',test:false}]}
  };
  vm.runInNewContext(block[0]+';this.route=assignedSubjectForMode;',sandbox);
  assert.equal(sandbox.route('en','tests',[]),'toan','chế độ kiểm tra phải mở môn có đề');
  assert.equal(sandbox.route('en','selected',['v1']),'tv','chế độ bài chọn phải mở môn có bài được giao');
  assert.equal(sandbox.route('toan','tests',[]),'toan','giữ môn hiện tại nếu đã có đề');
  assert.equal(sandbox.route('en','all',[]),'en','không tự đổi môn ở chế độ bình thường');
  assert.equal(sandbox.route('en','selected',[]),'en','không đổi môn khi chưa có bài được chọn');
  assert.equal(sandbox.route('en','selected',[],null,['mv-1']),'toan','phải mở môn Toán khi chỉ được giao đề biến thể');
});
testCase('EDU-16: Tiếng Việt tuần 27–35 đủ bài luyện, đọc hiểu và đáp án hợp lệ',()=>{
  const units=viet.units.filter(x=>!x.kind&&x.no>=27&&x.no<=35);
  assert.equal(units.length,9,'phải có đủ 9 tuần từ 27 đến 35');
  assert.ok(index.includes('u.baseSteps?STEPS_V.concat(u.story?[STEP_STORY]:[]):[]'),'chưa ghép bài luyện cơ bản với đọc hiểu');
  assert.ok(index.includes('function vlv(i){const offset=cur.baseSteps?STEPS_V.length+(cur.story?1:0):0,L=cur.lvls[i-offset],psg='),'chặng đọc hiểu không ánh xạ đúng cấp khi được nối sau bài luyện');
  for(const u of units){
    assert.ok(u.weeks.includes(u.no),u.id+': sai tuần');
    assert.equal(u.baseSteps,true,u.id+': thiếu các bước luyện cơ bản');
    assert.ok(u.words.length>=5 && u.gaps.length>=4 && u.sentences.length>=3,u.id+': thiếu dữ liệu luyện');
    assert.equal(u.story.f.length,4,u.id+': câu chuyện cần 4 tranh');
    assert.equal(u.lvls.length,1,u.id+': cần một bài đọc hiểu');
    const L=u.lvls[0];
    assert.ok(L.text && L.text.length>=180,u.id+': đoạn đọc quá ngắn');
    assert.ok(L.qs.length>=4,u.id+': thiếu câu hỏi đọc hiểu');
    const levels=new Set(L.qs.map(q=>q.lv));
    assert.ok(levels.has('NB')&&levels.has('TH')&&levels.has('VD'),u.id+': thiếu câu hỏi theo mức độ');
    for(const q of L.qs){
      assert.ok(q.q&&q.a!=null&&q.why&&q.src&&q.dc,u.id+': câu hỏi thiếu đáp án/giải thích/nguồn');
      assert.ok(q.o.includes(q.a),u.id+': đáp án không có trong lựa chọn');
      assert.equal(new Set(q.o).size,q.o.length,u.id+': lựa chọn bị trùng');
      assert.equal(q.st,'tu-bien-soan',u.id+': trạng thái nguồn không rõ');
    }
    for(const g of u.gaps){
      assert.ok(g.opts.includes(g.gap),u.id+': đáp án điền vần không có trong lựa chọn');
      assert.ok(g.w.normalize('NFC').toLocaleLowerCase('vi').includes(g.gap.normalize('NFC').toLocaleLowerCase('vi')),u.id+': đáp án điền vần không khớp từ');
      assert.equal(new Set(g.opts).size,g.opts.length,u.id+': lựa chọn điền vần bị trùng');
    }
  }
});
testCase('EDU-17: Tiếng Việt phủ đủ tuần 1–9 và 18, không ghi đè bài cũ',()=>{
  const units=viet.units.filter(x=>/^vb(0[1-9]|18)$/.test(x.id));
  assert.equal(units.length,10,'phải có 10 bài tuần 1–9 và 18');
  assert.deepEqual(units.map(x=>x.no),[1,2,3,4,5,6,7,8,9,18],'thứ tự tuần chưa đúng');
  assert.equal(new Set(viet.units.map(x=>x.id)).size,viet.units.length,'mã bài bị trùng');
  for(const id of ['v1','v2','v3','v10','v17','v19','v35'])assert.ok(viet.units.some(x=>x.id===id),'thiếu bài cũ '+id);
  for(const u of units){
    assert.ok(u.weeks.includes(u.no),u.id+': sai tuần');
    assert.equal(u.baseSteps,true,u.id+': thiếu bước luyện cơ bản');
    assert.ok(u.words.length>=5&&u.gaps.length>=4&&u.sentences.length>=3,u.id+': thiếu dữ liệu luyện');
    assert.equal(u.story.f.length,4,u.id+': câu chuyện cần 4 tranh');
    assert.equal(u.lvls.length,1,u.id+': cần một bài đọc hiểu');
    const L=u.lvls[0],levels=new Set(L.qs.map(q=>q.lv));
    assert.ok(L.text&&L.text.length>=180,u.id+': đoạn đọc quá ngắn');
    assert.ok(L.qs.length>=4&&levels.has('NB')&&levels.has('TH')&&levels.has('VD'),u.id+': thiếu câu hỏi theo mức độ');
    for(const q of L.qs)assert.ok(q.o.includes(q.a)&&q.why&&q.src&&q.st==='tu-bien-soan',u.id+': câu hỏi thiếu đáp án hoặc giải thích');
    for(const g of u.gaps)assert.ok(g.opts.includes(g.gap)&&g.w.normalize('NFC').toLocaleLowerCase('vi').includes(g.gap.normalize('NFC').toLocaleLowerCase('vi')),u.id+': đáp án điền vần không hợp lệ');
  }
});
testCase('EDU-19: bài hôm nay là mặc định, bài kiểm tra bố mẹ giao tách riêng và không hỏi lại khi đã xong',()=>{
  const start=index.indexOf('function askSubject(){'),end=index.indexOf('\n/* ---------- góc bố mẹ',start),block=start>=0&&end>start?index.slice(start,end):'';
  assert.ok(block.includes('if(!left.length)return;'),'đã hoàn thành bài hôm nay nhưng vẫn hiện hộp thoại hỏi');
  assert.ok(block.includes('📅 Bài hôm nay')&&block.includes('📝 Bài kiểm tra bố mẹ giao'),'bài hôm nay và bài kiểm tra bố mẹ giao chưa tách riêng');
  assert.ok(block.includes('id="askTodayGo"')&&block.includes('id="askTestGo"'),'thiếu hành động riêng cho bài hôm nay hoặc bài kiểm tra');
});
testCase('EDU-18: tổng quan bố mẹ hiển thị tiến độ giao bài chỉ đọc',()=>{
  const start=index.indexOf('function assignmentProgress(total,bits){'),end=index.indexOf('\n}',start),block=start>=0&&end>start?index.slice(start,end+2):'';
assert.ok(/function assignedSubjectForMode\(current,mode,chosen,assignedSubject(?:,variantIds)?\)/.test(index)&&index.includes("const taskItems=viewMode==='selected'?Object.values(ALL).flat().filter(u=>chosen.includes(u.id)):(ALL[screenCfg.subject||sub]||[]).filter(u=>u.test);"),'chế độ bài kiểm tra chưa giới hạn theo môn được chọn');
  assert.ok(index.includes("viewMode==='tests'?[sub]:viewMode==='selected'?Object.entries(SUBJ).filter"),'màn hình giới hạn vẫn hiển thị môn không được giao');
  assert.ok(index.includes("viewMode==='tests'||viewMode==='selected'"),'chế độ giao bài chưa ẩn nút ôn tập phụ');
  assert.ok(block,'thiếu hàm tính tiến độ giao bài');
  const sandbox={};
  vm.runInNewContext(block+';this.progress=assignmentProgress;',sandbox);
  const none=sandbox.progress(5,0),partial=sandbox.progress(5,9),complete=sandbox.progress(5,31),testDone=sandbox.progress(1,1);
  assert.equal(none.done,0);assert.equal(none.started,false);assert.equal(none.complete,false);
  assert.equal(partial.done,2);assert.equal(partial.started,true);assert.equal(partial.complete,false);
  assert.equal(complete.done,5);assert.equal(complete.complete,true);
  assert.equal(testDone.complete,true,'đề kiểm tra một chặng phải hoàn thành khi bit đầu tiên đã ghi nhận');
  assert.ok(index.includes('remoteProg=mergeRemoteProgress(remoteProg,j.data.p,+j.g||remoteProgGen,remoteProgGen)'), 'máy bố mẹ chưa nhận tiến độ chỉ đọc từ máy con');
  assert.ok(index.includes('${assignedWorkSummary(S)}'),'chưa hiển thị thẻ tiến độ giao bài ở Tổng quan');
  assert.ok(index.includes('return {u,p,status,result,hasResult:!!x,started};')&&index.includes("x.hasResult?' <button class=\"pvlink\""),'không phân biệt bài đã có nhật ký kết quả');
  assert.ok(index.includes('const started=p.started||!!x,status='),'câu hỏi đã ghi nhận phải tính là đã bắt đầu');
  const a=index.indexOf('function mergeRemoteProgress('),z=index.indexOf('\n',a),merge=a>=0?index.slice(a,z):'';
  assert.ok(merge,'thiếu hàm gộp tiến độ đồng bộ');
  const mbox={};vm.runInNewContext(merge+';this.merge=mergeRemoteProgress;',mbox);
  const same=mbox.merge({u:1},{u:2,v:4},7,7),reset=mbox.merge({u:7},{v:2},8,7);
  assert.equal(same.u,3);assert.equal(same.v,4);assert.equal(reset.u,undefined);assert.equal(reset.v,2);
  assert.ok(index.includes('let remLog=[],remLive=null,remT=0,remoteProg={},remoteProgReady=false,remoteProgGen=-1;'),'thiếu vùng đệm tiến độ riêng, không ghi đè tiến độ cục bộ');
});

testCase('EDU-21: nhập đề từ văn bản nhận diện 2–4 lựa chọn, đáp án và lời giải',()=>{
  const a=index.indexOf('function parseQuizText(raw){'),b=index.indexOf('\nasync function readDocxText',a);
  assert.ok(a>=0&&b>a,'thiếu bộ phân tích nội dung đề');
  const sandbox={};vm.runInNewContext(index.slice(a,b)+';this.parse=parseQuizText;',sandbox);
  const parsed=sandbox.parse('Câu 1: 25 + 17 bằng bao nhiêu?\nA. 32\nB. 42\nC. 43\nD. 52\nĐáp án: B\nGiải thích: 25 + 17 = 42.\nCâu 2: Số nào lớn hơn 36?\nA. 26\nB. 35\nC. 38\nĐáp án: C\nGiải thích: 38 lớn hơn 36.\nCâu 3: 2 + 2 = 4?\nA. Đúng\nB. Sai\nĐáp án: A\nGiải thích: 2 + 2 bằng 4.');
  assert.equal(parsed.length,3);
  assert.equal(parsed[0].opts.length,4);
  assert.equal(parsed[0].ans,'42');
  assert.equal(parsed[1].opts.length,3);
  assert.equal(parsed[1].ans,'38');
  assert.equal(parsed[2].opts.length,2);
  assert.equal(sandbox.parse('Câu 1: Thiếu đáp án\nA. Một\nB. Hai\nC. Ba').length,0);
  assert.equal(sandbox.parse('Câu 1: Thiếu phương án B\nA. Một\nC. Ba\nD. Bốn\nĐáp án: C\nGiải thích: Kiểm tra.').length,0);
});
testCase('EDU-22: trình tạo đề hỗ trợ tối đa 50 câu và 2–4 phương án',()=>{
  const a=index.indexOf('function validateCustomQuizDraft(d){'),b=index.indexOf('\nfunction parseQuizText',a);
  assert.ok(a>=0&&b>a,'thiếu hàm kiểm tra đề tự tạo');
  const sandbox={};vm.runInNewContext(index.slice(a,b)+';this.validate=validateCustomQuizDraft;',sandbox);
  const sample={q:'Câu hỏi?',opts:['A','B','C','D'],ans:'B',why:'Giải thích.'};
  const base={title:'Đề thử',difficulty:'Vừa',timeLimit:0,questions:[sample,{...sample,q:'Câu hỏi 2?'},{...sample,q:'Câu hỏi 3?'}]};
  assert.equal(sandbox.validate(base),'');
  assert.match(sandbox.validate({...base,questions:Array.from({length:51},()=>base.questions[0])}),/50 câu/);
  assert.match(sandbox.validate({...base,questions:[{q:'Câu hỏi?',opts:['A'],ans:'A',why:'Giải thích.'},base.questions[1],base.questions[2]]}),/2–4 lựa chọn/);
});
testCase('EDU-23: nhập Word và URL không ghi vào tiến độ, sao hoặc lịch sử cũ',()=>{
  assert.ok(index.includes('async function readDocxText(file)'),'thiếu bộ đọc DOCX');
  assert.ok(index.includes('function zipStored(entries)')&&index.includes("a.download='mau-de-cu-bong.docx'"),'mẫu tải xuống chưa phải DOCX thực');
  assert.ok(index.includes("new DecompressionStream('deflate-raw')"),'thiếu giải nén DOCX');
  assert.ok(index.includes('id="cqWord"')&&index.includes('id="cqSourceUrl"'),'thiếu đầu vào Word hoặc URL');
  assert.ok(index.includes('id="cqFetchSource"')&&index.includes('id="cqImportBtn"'),'thiếu luồng lấy link hoặc nhận diện câu hỏi');
  assert.ok(index.includes('data-cq-edit=')&&index.includes('[data-cq-edit]'),'thiếu chức năng chỉnh sửa câu đã nhập');
  assert.ok(index.includes("setX('custom',saved.concat(item))"),'bài kiểm tra không được lưu trong vùng dữ liệu riêng');
  const start=index.indexOf('function parseQuizText(raw){'),end=index.indexOf('function customUnitsForSubject',start),block=index.slice(start,end);
  assert.ok(!block.includes('setProg(')&&!block.includes("LW('shushi_hist'")&&!block.includes('shushi_scores')&&!block.includes('prog['),'bộ nhập đề không được phép ghi tiến độ, sao hoặc lịch sử');
});

testCase('EDU-24: ngân hàng câu hỏi tách riêng và có giới hạn dung lượng',()=>{
  assert.ok(index.includes("X().qbank&&X().qbank.v"),'thiếu vùng dữ liệu ngân hàng câu hỏi riêng');
  assert.ok(index.includes("setX('qbank',next)"),'không lưu ngân hàng bằng khóa riêng');
  assert.ok(index.includes('data-cq-bank=')&&index.includes('id="cqBankAdd"')&&index.includes('id="cqBankSave"'),'thiếu chức năng chọn/lưu câu hỏi tái sử dụng');
  assert.ok(index.includes('next.length<100'),'ngân hàng chưa có giới hạn dung lượng');
  assert.ok(index.includes('sourceUrl:d.sourceUrl||\'\''),'thiếu lưu nguồn đề');
});
testCase('EDU-26: import Word luôn có trạng thái rõ ràng và phân biệt nhập với giao bài',()=>{
  assert.ok(index.includes('id="cqImportMsg" role="status" aria-live="polite"'),'thiếu vùng thông báo import bền vững');
  assert.ok(index.includes("customDraft.importStatus='Đang đọc file Word…'"),'thiếu trạng thái đang xử lý');
  assert.ok(index.includes("'✓ Đã nhập '+qs.length+' câu từ file ")&&index.includes('imageCount=qs.reduce')&&index.includes("typeCount={choice:"),'thiếu xác nhận số câu, loại câu và số hình đã nhận');
  assert.ok(index.includes("Chưa nhập được file “'+file.name+'”"),'thiếu thông báo lỗi gắn với tên file');
  assert.ok(index.includes('chưa giao cho con; bố mẹ kiểm tra rồi bấm Lưu và giao bài.'),'chưa phân biệt nhập câu hỏi và giao bài');
  assert.ok(index.includes("toast('Import Word chưa thành công. Xem thông báo trong mục Nhập đề.')"),'thiếu thông báo lỗi nổi');
});

testCase('EDU-27: parser đề học kỳ nhận diện phần, ba loại câu và điểm số, vẫn giữ định dạng cũ',()=>{
  const a=index.indexOf('function parseQuizText(raw){'),b=index.indexOf('async function readDocxText',a);
  assert.ok(a>=0&&b>a,'thiếu parser đề');
  const sandbox={};vm.runInNewContext(index.slice(a,b)+';this.parse=parseQuizText;',sandbox);
  const raw=['PHẦN I: TRẮC NGHIỆM','Câu 1: 8 + 7 bằng bao nhiêu?','[[CBIMG:data:image/png;base64,aGVsbG8=]]','Loại: Trắc nghiệm','Điểm: 0.5','A. 14','B. 15','Đáp án: B','Giải thích: Cộng được 15.','PHẦN II: TỰ LUẬN / ĐIỀN ĐÁP ÁN','Câu 2: Điền kết quả 40 + 2 = ?','Loại: Điền đáp án','Điểm: 1','Đáp án: 42','Câu 3: Giải bài toán có lời văn.','Loại: Tự luận','Điểm: 2','Đáp án mẫu: Phép tính 4 + 5 = 9. Trả lời: Có 9 cái.'].join('\n');
  const qs=sandbox.parse(raw);
  assert.equal(qs.length,3);assert.equal(qs[0].type,'choice');assert.equal(qs[0].points,0.5);assert.equal(qs[0].images.length,1);assert.equal(qs[0].images[0].area,'question');
  assert.equal(qs[1].type,'short_answer');assert.equal(qs[1].ans,'42');
  assert.equal(qs[2].type,'essay');assert.match(qs[2].sampleAnswer,/Có 9 cái/);
  assert.match(qs[0].section,/Phần I/);assert.match(qs[1].section,/Phần II/);assert.match(qs[2].section,/Phần III/);
});
testCase('EDU-28: ảnh nhúng DOCX được đọc theo relationship, nén ảnh và render responsive/phóng to',()=>{
  assert.ok(index.includes("word/_rels/document.xml.rels")&&index.includes("getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','embed')"),'thiếu đọc quan hệ ảnh trong DOCX');
  assert.ok(index.includes("getElementsByTagNameNS('http://schemas.openxmlformats.org/drawingml/2006/main','blip')"),'thiếu fallback lấy ảnh nhúng theo namespace DrawingML');
  assert.ok(index.includes("toDataURL('image/webp',0.82)")&&index.includes('Math.min(1,800/Math.max(im.naturalWidth,im.naturalHeight))'),'thiếu nén/resize ảnh về tối đa 800px');
  assert.ok(index.includes('function examImageHtml(q)')&&index.includes('data-exam-image=')&&index.includes('max-width:min(100%,800px)'),'thiếu hiển thị ảnh co giãn');
  assert.ok(index.includes('alt="Hình phóng to"')&&index.includes('examImgClose'),'thiếu thao tác phóng to ảnh');
});
testCase('EDU-29: trình tạo và màn hình làm bài hỗ trợ trắc nghiệm, điền đáp án, tự luận và điểm câu',()=>{
  for(const id of ['cqType','cqPoints','cqShortAnswer','cqSampleAnswer'])assert.ok(index.includes('id="'+id+'"'),'thiếu trường '+id);
  assert.ok(index.includes("q.type==='short_answer'")&&index.includes("q.type==='essay'"),'thiếu renderer câu điền/tự luận');
  assert.ok(index.includes('essayReviewYes')&&index.includes('essayReviewNo')&&index.includes('essayPaper'),'thiếu luồng phụ huynh chấm hoặc nộp bài làm trên giấy');
  assert.ok(index.includes('totalPoints')&&index.includes('points+=(+q.points'),'thiếu cộng điểm theo trọng số');
  assert.ok(index.includes('questions:d.questions.map(q=>Object.assign({},q'),'schema câu hỏi chưa được lưu đầy đủ');
});
testCase('EDU-30: đề thi thử mặc định 40 phút, mẫu Word mới và giới hạn import cũ được giữ',()=>{
  assert.ok(index.includes("timeLimit:40"),'thời gian mặc định chưa là 40 phút');
  assert.ok(index.includes('value="40"')&&index.includes('40 phút (đề thi thử)'),'thiếu lựa chọn 40 phút');assert.ok(index.includes('Number.isFinite(+d.timeLimit)?+d.timeLimit:40'),'không giữ lựa chọn không giới hạn khi lưu');
  assert.ok(index.includes('MẪU ĐỀ THI HỌC KỲ 1 LỚP 2'),'mẫu DOCX chưa theo cấu trúc mới');
  assert.ok(index.includes('file.size>8*1024*1024')&&index.includes('/\\.docx$/i'),'thiếu giới hạn 8 MB hoặc chặn .doc');
  assert.ok(index.includes('qs.length>50'),'thiếu giới hạn 50 câu');
  assert.ok(index.includes('chưa giao cho con; bố mẹ kiểm tra rồi bấm Lưu và giao bài.'),'import có nguy cơ tự giao bài');
});
testCase('EDU-31: đổi cache Service Worker để thiết bị nhận bản đề thi mới',()=>{
  {const av=(index.match(/const APPV='([^']+)'/)||[])[1]||'';assert.ok(av&&sw.includes("const VER = 'cubong-v"+av.replace(/-/g,'')+"';"),'chưa bump cache Service Worker cho bản cập nhật hiện tại (VER phải = cubong-v + APPV bỏ gạch)');}
  assert.ok(sw.includes("self.skipWaiting()")&&sw.includes('self.clients.claim()'),'Service Worker không tự kích hoạt bản mới');
});
testCase('EDU-32: import nhiều DOCX tạo đề riêng, xem trước và xác nhận trước khi giao',()=>{
  assert.ok(index.includes('id="cqWordMultiple"')&&index.includes('multiple accept=".docx'),'thiếu chọn nhiều file DOCX');
  assert.ok(index.includes('files.length>10'),'thiếu giới hạn 10 file mỗi lần');
  assert.ok(index.includes('queue.push({fileName:file.name,title:importedExamTitle'),'mỗi file không tạo thành đề riêng');
  assert.ok(index.includes('data-bulk-title=')&&index.includes('data-bulk-load=')&&index.includes('data-bulk-remove='),'thiếu sửa tiêu đề, mở sửa câu hỏi hoặc bỏ đề');
  assert.ok(index.includes('id=\'cqBulkSave\'')&&index.includes("setX('custom',saved.concat(items))"),'thiếu lưu nhiều đề riêng');
  assert.ok(index.includes('saved.length+queue.length+files.length>50'),'thiếu giới hạn tổng đề');
});
testCase('EDU-33: tự nhận tiêu đề cho cả import đơn và nhiều file',()=>{
  assert.ok(index.includes('function importedExamTitle(raw,fileName,subject,index)'),'thiếu hàm đặt tên tự động');
  assert.ok(index.includes('Tên đề|Tiêu đề|Đề thi|Tên bài kiểm tra'),'thiếu nhận metadata tiêu đề');
  assert.ok(index.includes('customDraft.title=importedExamTitle(raw,file.name'),'import một file chưa tự điền tiêu đề');
  assert.ok(index.includes('ĐỀ\\s+(?:KIỂM TRA|THI|ÔN TẬP|ĐÁNH GIÁ)'),'thiếu nhận tiêu đề đầu file');
});
testCase('EDU-35: đề biến thể được lưu riêng theo mã bài gốc, chủ đề và tuần',()=>{
  assert.ok(index.includes("function mathVariantData()")&&index.includes("setX('mathVariants',all)"),'thiếu kho đề biến thể riêng');
  assert.ok(index.includes('parentId:u.id')&&index.includes('chap:u.chap||\'\'')&&index.includes('weeks:Array.isArray(u.weeks)?u.weeks.slice():[]'),'đề biến thể chưa giữ liên kết chủ đề/tuần với bài gốc');
  assert.ok(index.includes('data-math-variant=')&&index.includes("mathVariantData().filter(v=>v.sourceKind==='exam'&&v.parentId===u.id"),'đề biến thể chưa hiển thị dưới đúng bài gốc');
  assert.ok(index.includes('if(meta&&meta.variant)cur=null'),'làm đề biến thể không được ghi tiến độ hoặc sao vào bài gốc');
  assert.ok(index.includes('v.attempts=(v.attempts||[]).concat([{at:Date.now(),ok:+result.ok||0,total:+result.total||0,points:+result.points||0,totalPoints:+result.totalPoints||0}])'),'thiếu lưu lịch sử kết quả riêng của đề biến thể');
});
testCase('EDU-36: phụ huynh có thể bật/tắt tự tạo đề biến thể, dữ liệu đã tạo vẫn giữ lại',()=>{
  assert.ok(index.includes("function mathVariantsEnabled(){const e=X().mathVariantsEnabled;return !(e&&e.v===false)}"),'thiếu cấu hình bật/tắt');
  assert.ok(index.includes('data-math-variants-toggle')&&index.includes("setX('mathVariantsEnabled',!!x.checked)"),'thiếu điều khiển bật/tắt trong ngân hàng Toán');
  assert.ok(index.includes("if(EX&&subOf(cur||{id:'t'})==='toan'&&mathVariantsEnabled())makeMathExamVariant(cur,qs)"),'tắt chức năng chưa ngăn tự tạo đề kiểm tra Toán');
  assert.ok(index.includes('if(all.length>20)all.splice(0,all.length-20)'),'thiếu giới hạn dung lượng kho đề biến thể');
});
testCase('EDU-37: toàn bộ bài Toán chính được phân loại theo chủ đề/tuần và có generator hợp lệ',()=>{
  const units=math.units.filter(u=>!u.test&&(u.grp||'lop')==='lop'&&!u.pilot);
  assert.ok(units.length>=40,'ngân hàng bài học Toán bị thiếu dữ liệu');
  assert.equal(new Set(math.units.map(u=>u.id)).size,math.units.length,'mã định danh bài Toán bị trùng');
  const g=index.match(/const G=\{([\s\S]*?)\n\};\nfunction genQ/);
  assert.ok(g,'không tìm thấy danh mục generator Toán');
  for(const u of units){
    assert.ok(u.chap&&u.chap.trim(),u.id+': thiếu chủ đề');
    assert.ok(Array.isArray(u.weeks)&&u.weeks.length,u.id+': thiếu tuần học');
    assert.ok(u.weeks.every(w=>Number.isInteger(w)&&w>=1&&w<=35),u.id+': tuần học ngoài phạm vi');
    for(const key of new Set(u.gen||[]))assert.ok(g[1].includes("'"+key+"':")||index.includes("G['"+key+"']"),u.id+': thiếu generator '+key);
  }
});
testCase('EDU-38: bố mẹ xem và giao từng đề biến thể từ giao diện Góc bố mẹ',()=>{
  assert.ok(index.includes('function mathVariantAssignmentPanel(screen)'),'thiếu khu vực quản lý đề biến thể trong Góc bố mẹ');
  assert.ok(index.includes('data-assigned-variant=')&&index.includes('giveIt(id,true)'),'thiếu lưu danh sách đề biến thể được giao');
  assert.ok(index.includes('Đã giao ${ids.size} / ${all.length} đề.'),'thiếu số lượng đề đã giao');
  assert.ok(index.includes('mathVariantAssignmentPanel(screen)'),'chưa gắn danh sách đề vào giao diện bố mẹ');
});
testCase('EDU-39: đề biến thể được giao xuất hiện trên giao diện con cả ở chế độ chỉ bài đã chọn',()=>{
  assert.ok(index.includes('chosenVariantIds=Array.isArray(screenCfg.mathVariantIds)?screenCfg.mathVariantIds:[]'),'thiếu đọc cấu hình đề biến thể được giao');
  assert.ok(index.includes('assignedSubjectForMode(sub,viewMode,chosen,screenCfg.subject,chosenVariantIds)'),'không tự chuyển sang môn Toán khi chỉ giao đề biến thể');
  assert.ok(index.includes('variantParentIds.has(u.id)'),'không đưa bài gốc vào làm nhóm cho đề biến thể được giao');
  assert.ok(index.includes("role()==='parent'||chosenVariantIds.includes(v.id)"),'đề biến thể của con chưa được lọc theo danh sách bố mẹ giao');
  assert.ok(index.includes("k==='toan'&&assignedVariants.length>0"),'môn Toán chưa xuất hiện trong danh sách môn khi chỉ giao đề biến thể');
});
testCase('EDU-40: điện thoại bố mẹ tự làm mới danh sách sau khi đồng bộ dữ liệu biến thể',()=>{
  assert.ok(index.includes('x0=JSON.stringify(X())'),'thiếu chụp trạng thái cấu hình trước đồng bộ');
  assert.ok(index.includes('JSON.stringify(X())!==x0))parentAll(1)'),'không làm mới Góc bố mẹ khi dữ liệu đề biến thể vừa đồng bộ');
  assert.ok(/const APPV='2026-12-2\d[a-z]'/.test(index)&&!index.includes("const APPV='2026-12-22n'"),'chưa cập nhật mã phiên bản giao diện');
  assert.ok(index.includes('mathVariantAssignCount'),'thiếu trạng thái số lượng đề được giao');
});
testCase('EDU-34: ngân hàng Toán chuyển được giữa chủ đề và tuần, giữ nguyên dữ liệu gốc',()=>{
  assert.ok(index.includes("bankViewMode='topic',bankViewWeek=0"),'mặc định chưa xem theo chủ đề');
  assert.ok(index.includes('data-bank-view="topic"')&&index.includes('data-bank-view="week"'),'thiếu nút chuyển chế độ xem');
  assert.ok(index.includes('data-bank-week'),'thiếu bộ chọn tuần học');
  assert.ok(index.includes("const topicView=sub==='toan'&&viewMode==='all'"),'chế độ ngân hàng chỉ áp dụng khi xem toàn bộ môn Toán');
  assert.ok(index.includes("main=main.filter(u=>(u.weeks||[]).includes(bankViewWeek))"),'chế độ tuần chưa lọc theo tuần');
  assert.ok(index.includes("const tests=viewData.filter(u=>u.test),extra=viewData.filter(u=>!u.test&&(u.grp||'lop')!=='lop')"),'đề kiểm tra và bài nâng cao chưa tách riêng');
  assert.ok(index.includes("qs=genUniqueQs(cur,n)"),'làm lại đề sinh tự động chưa tạo câu hỏi mới không trùng');
});
testCase('EDU-43: Góc bố mẹ có lối vào Giao bài riêng và cuộn đúng khu vực cấu hình',()=>{
  assert.ok(index.includes("b('assign','🎯 Giao bài',t==='assign','pvAssign')"),'thiếu tab Giao bài riêng');
  assert.ok(index.includes('assign:()=>parentAll()'),'tab Giao bài chưa mở khu vực thiết lập');
  assert.ok(index.includes('id="pvAssign"'),'thiếu điểm đến Giao bài');
  assert.ok(index.includes('App tự giao bài mỗi ngày')&&index.includes('Giao thêm một bài')&&index.includes('data-give=')&&index.includes('Tạo đề riêng'),'thiếu hướng dẫn thao tác trong khu vực giao bài');
});
testCase('EDU-47: giao thêm bài không ẩn bài khác, chỉ bố mẹ chấm tự luận, đề đi qua kho riêng',()=>{
  assert.ok(!index.includes("cfg.mode='selected'"),'tạo đề không được tự chuyển sang chế độ chỉ bài được chọn');
  assert.ok(index.includes('function scMode(sc)')&&index.includes('viewMode=scMode(screenCfg)'),'thiếu chốt chống trống màn hình của con');
  const a=index.indexOf('function tuLuan('),block=index.slice(a,index.indexOf('function tquiz(',a));
  assert.ok(a>0&&!block.includes('essayReview')&&!block.includes('sampleAnswer'),'máy con không được tự chấm hoặc xem đáp án mẫu khi nộp');
  assert.ok(index.includes('const X_BIG={custom:1,qbank:1,mathVariants:1}')&&index.includes('function syBlobs(j)'),'đề phải đi qua kho riêng, không nằm trong gói cài đặt');
});
testCase('EDU-44: bài tự luận hỗ trợ viết tay cảm ứng và lưu nét viết',()=>{
  assert.ok(index.includes('id="essayCanvas"')&&index.includes('touch-action:none'),'thiếu vùng viết tay hỗ trợ cảm ứng');
  assert.ok(index.includes('S.push(net)')&&index.includes("bangVe($('#essayCanvas'),R.S")&&index.includes('saveDraw(e.t+e.u,P.d)'),'nét viết chưa được lưu');
  assert.ok(index.includes('data-dr=')&&index.includes("paintDraws($('#modalBox'),D)"),'thiếu hiển thị nét viết trong lịch sử');
});
testCase('EDU-45: tự luận hỗ trợ nhận dạng tiếng Việt và lưu nội dung để phụ huynh xem',()=>{
  assert.ok(index.includes('window.SpeechRecognition||window.webkitSpeechRecognition'),'thiếu kiểm tra API giọng nói');
  assert.ok(index.includes("r.lang='vi-VN'")&&index.includes('r.interimResults=true'),'thiếu cấu hình nhận dạng tiếng Việt');
  assert.ok(index.includes('essayVoiceStatus')&&index.includes('Con đọc lại và sửa nếu cần trước khi nộp.'),'thiếu trạng thái xác nhận nội dung nhận dạng');
  assert.ok(index.includes("if(q.type==='essay')e.essay=String(got==null?'':got).slice(0,2000)"),'chưa lưu nội dung tự luận vào lịch sử');
  assert.ok(index.includes('Bài trả lời của con:'),'phụ huynh chưa xem được nội dung tự luận');
});
testCase('EDU-46: Tiếng Anh báo đọc đúng, phát lời khen xong mới chuyển từ',()=>{
  assert.ok(index.includes("h.textContent='Tuyệt vời! Con nói đúng rồi 🎉'"),'thiếu thông báo khi con đọc đúng');
  assert.ok(index.includes("przP=null;praise('dung-roi')"),'thiếu lời khen tiếng Việt khi đọc đúng');
  assert.ok(index.includes('const praiseDone=przP||Promise.resolve()')&&index.includes('setTimeout(r,650)'),'không chờ lời khen kết thúc và khoảng nghỉ trước khi chuyển từ');
  assert.ok(index.includes('if(b.isConnected&&onDone)onDone(true)'),'không kiểm tra màn luyện phát âm còn hiển thị trước khi chuyển tiếp');
});
console.log('Tổng:',passed+'/46 ca đạt');
