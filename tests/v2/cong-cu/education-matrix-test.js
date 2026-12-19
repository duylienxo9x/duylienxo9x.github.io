'use strict';
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'.');
const read=n=>fs.readFileSync(path.join(root,n),'utf8');
const matrix=JSON.parse(read('docs/ma-tran-toan-hk1-cd8-draft.json'));
const math=JSON.parse(read('toan.json'));
const index=read('index.html');
let passed=0;
function tc(name,fn){fn();passed++;console.log('ĐẠT',name)}
tc('MATRIX-01: ma trận ở trạng thái nháp, không được dùng production',()=>{
 assert.equal(matrix.status,'draft-not-for-production');
 assert.equal(matrix.schemaVersion,0);
 assert.ok(matrix.notes.some(x=>x.includes('YCCĐ')));
});
tc('MATRIX-02: không trùng ID kỹ năng',()=>{
 const ids=matrix.skills.map(x=>x.id);
 assert.equal(new Set(ids).size,ids.length);
});
tc('MATRIX-03: mọi bài học trong phạm vi đều tồn tại',()=>{
 const ids=new Set(math.units.map(x=>x.id));
 for(const id of matrix.scope.coreUnits)assert.ok(ids.has(id),'missing '+id);
});
tc('MATRIX-04: mọi generator thuộc phạm vi HK1 + CĐ8 được gắn đúng một skill',()=>{
 const unitMap=new Map(math.units.map(u=>[u.id,u]));
 const expected=new Set();
 for(const id of matrix.scope.coreUnits)for(const g of (unitMap.get(id).gen||[]))expected.add(g);
 const actual=matrix.skills.flatMap(s=>s.generatorIds);
 assert.equal(new Set(actual).size,actual.length,'generator mapped more than once');
 assert.deepEqual([...new Set(actual)].sort(),[...expected].sort());
});
tc('MATRIX-05: mỗi skill có bài nguồn, generator tồn tại và mô tả dự thảo',()=>{
 const unitMap=new Map(math.units.map(u=>[u.id,u]));
 for(const s of matrix.skills){
  assert.ok(s.name && s.learningOutcomeDraft && s.sourceRefs.length,s.id);
  assert.equal(s.yccdStatus,'draft-needs-primary-source-review');
  for(const id of s.unitIds)assert.ok(matrix.scope.coreUnits.includes(id),s.id+': '+id);
  for(const g of s.generatorIds){const found=index.includes("'"+g+"':")||index.includes('G[\''+g+'\']');assert.ok(found,s.id+': '+g);}
 }
});
tc('MATRIX-06: cấp độ mục tiêu thống nhất NB/TH/VD/VDM, chưa khẳng định đã triển khai',()=>{
 for(const s of matrix.skills)assert.deepEqual(s.targetLevels,['NB','TH','VD','VDM']);
});
tc('MATRIX-07: metadata t10 thuộc đúng Chủ đề 2 theo Bài 13–14',()=>{
 const s=matrix.skills.find(x=>x.id==='T.GT.02');
 assert.ok(s && s.notes.length===0);
 const t10=math.units.find(x=>x.id==='t10');
 assert.ok(t10.chap.includes('Chủ đề 2') && t10.sgk.includes('13–14'));
});
tc('MATRIX-08: thứ tự bài Chủ đề 2 khớp SGK Bài 7–14 và số bài hiển thị',()=>{
 const ids=math.units.map(x=>x.id);
 const pos=['t4','t6','t5','t10'].map(id=>ids.indexOf(id));
 assert.ok(pos.every(x=>x>=0));
 assert.ok(pos[0]<pos[1] && pos[1]<pos[2] && pos[2]<pos[3],'thứ tự phải là Bài 7–8, 9–10, 11–12, 13–14');
 const units=['t4','t6','t5','t10'].map(id=>math.units.find(x=>x.id===id));
 assert.deepEqual(units.map(x=>x.no),[4,5,6,10]);
 assert.deepEqual(units.map(x=>x.sgk),['Bài 7–8','Bài 9–10','Bài 11–12','Bài 13–14']);
});
console.log('Tổng:',passed+'/8 ca đạt');
