'use strict';
const assert = require('node:assert/strict');
const { F } = require('../fixtures');
const { prepareMigration, applyShadowMigration, commitShadowMigration, mergeEvents, aggregateMinutes, mergeProgress, DEVICE_LOCAL, SENSITIVE_LEGACY, KNOWN_LEGACY_KEYS, sha256 } = require('./data-v2-model');
let pass = 0;
function test(name, fn) { fn(); pass++; console.log('ĐẠT', name); }

test('MIG-01: lập manifest đủ các khóa legacy và không chạm khóa nguồn', () => {
  const src = F('F2'), before = structuredClone(src), plan = prepareMigration(src, 123);
  assert.deepEqual(src, before);
  assert.equal(plan.cb_meta.schema, 2);
  assert.ok(plan.cb_px.keys.shushi_en_v1);
  assert.ok(plan.cb_kn.keys.shushi_mst);
  assert.ok(plan.cb_tm.keys.shushi_mins);
  assert.ok(plan.cb_meta.migration.unclassifiedKeys.includes('shushi_log'));
  assert.equal(plan.cb_meta.migration.state, 'prepared');
});
test('MIG-02: dữ liệu hỏng JSON vẫn chỉ được băm nguyên văn, không parse/ghi lại', () => {
  const src = F('F4'), bad = src.shushi_x, plan = prepareMigration(src);
  assert.equal(plan.cb_meta.migration.sourceKeys.includes('shushi_x'), true);
  assert.equal(plan.cb_meta.migration.sourceSha256, sha256(JSON.stringify(Object.fromEntries(Object.keys(src).filter(k=>k.startsWith('shushi_') && !SENSITIVE_LEGACY.has(k)).sort().map(k=>[k,{sha256:sha256(src[k]),length:src[k].length}])))));
  assert.equal(src.shushi_x, bad);
});
test('MIG-03: không đưa định danh máy, generation/cursor hoặc khóa quản trị vào migration', () => {
  const src = {...F('F7'),cb_may:'device-A',cb_ms:'99',cb_mt:'x',cb_g:'8',cb_snap:'[]',cb_ak:'secret'};
  const plan = prepareMigration(src);
  for (const k of DEVICE_LOCAL) assert.ok(!plan.cb_meta.migration.sourceKeys.includes(k));
  assert.ok(!JSON.stringify(plan).includes('secret'));
  for (const k of SENSITIVE_LEGACY) assert.ok(!plan.cb_meta.migration.sourceKeys.includes(k));
  assert.ok(!plan.cb_meta.migration.sourceKeys.includes('shushi_fam'));
});
test('MIG-04: chạy shadow migration nhiều lần không đổi dữ liệu legacy và kết quả ổn định', () => {
  const src = F('F1'), before = structuredClone(src);
  const a = applyShadowMigration(src, 7), staged = {...src,...a.writes};
  const b = applyShadowMigration(staged, 8);
  assert.deepEqual(src,before);
  for (const k of Object.keys(a.writes)) assert.equal(a.writes[k],b.writes[k]);
});
test('MIG-05: không ghi đè manifest V2 đã có, phát hiện schema xung đột', () => {
  const src = {...F('F0'),cb_px:JSON.stringify({schema:2,mode:'existing',keys:{}})};
  assert.equal(JSON.parse(applyShadowMigration(src).writes.cb_px).mode,'existing');
  assert.throws(()=>applyShadowMigration({...src,cb_kn:'{"schema":1}'}),/V2_SCHEMA_CONFLICT/);
  assert.throws(()=>applyShadowMigration({...src,cb_kn:'{' }),/V2_KEY_INVALID/);
});
test('SYNC-01: retry cùng event ID không nhân đôi phút học', () => {
  const a={id:'evt-1',deviceId:'A',date:'2026-12-19',subject:'toan',minutes:8};
  const b={id:'evt-2',deviceId:'A',date:'2026-12-19',subject:'toan',minutes:5};
  assert.deepEqual(aggregateMinutes([a,b,a]),{'A|2026-12-19|toan':13});
});
test('SYNC-02: hai thiết bị có sổ phút độc lập, không gộp nhầm chiều', () => {
  const a={id:'evt-a',deviceId:'A',date:'2026-12-19',subject:'toan',minutes:8};
  const b={id:'evt-b',deviceId:'B',date:'2026-12-19',subject:'toan',minutes:11};
  assert.deepEqual(aggregateMinutes([a,b]),{'A|2026-12-19|toan':8,'B|2026-12-19|toan':11});
});
test('SYNC-03: cùng event ID nhưng payload khác phải báo xung đột, không âm thầm cộng', () => {
  const a={id:'evt-1',deviceId:'A',date:'2026-12-19',subject:'toan',minutes:8};
  const b={...a,minutes:9};
  assert.throws(()=>mergeEvents([a],[b]),/EVENT_ID_COLLISION/);
});
test('SYNC-04: xóa có tombstone chặn máy cũ cùng generation; generation mới có thể tạo lại', () => {
  const old={key:'unit-1',generation:4,revision:99,value:5};
  assert.deepEqual(mergeProgress([old],[{key:'unit-1',generation:4}],4),[]);
  assert.deepEqual(mergeProgress([old],[{key:'unit-1',generation:4}],5),[]);
  assert.equal(mergeProgress([{...old,generation:5}],[{key:'unit-1',generation:4}],5)[0].value,5);
});
test('SYNC-05: generation khác hiện hành không được ghi vào tiến độ', () => {
  const rows=[{key:'x',generation:3,revision:1},{key:'y',generation:4,revision:1}];
  assert.deepEqual(mergeProgress(rows,[],4).map(x=>x.key),['y']);
});
test('SYNC-06: revision mới hơn thắng khi hai thiết bị cập nhật cùng mục', () => {
  const rows=[{key:'x',generation:2,revision:1,value:10},{key:'x',generation:2,revision:2,value:12}];
  assert.equal(mergeProgress(rows,[],2)[0].value,12);
});
test('SYNC-07: cùng revision nhưng payload khác phải báo xung đột, không phụ thuộc thứ tự máy', () => {
  const a={key:'x',generation:2,revision:2,value:12}, b={key:'x',generation:2,revision:2,value:15};
  assert.throws(()=>mergeProgress([a,b],[],2),/PROGRESS_CONFLICT/);
  assert.throws(()=>mergeProgress([b,a],[],2),/PROGRESS_CONFLICT/);
});
test('SYNC-08: event cùng ID và cùng nội dung nhưng thứ tự thuộc tính khác vẫn dedupe', () => {
  const a={id:'same',deviceId:'A',date:'2026-12-19',subject:'toan',minutes:8};
  const b={minutes:8,subject:'toan',date:'2026-12-19',deviceId:'A',id:'same'};
  assert.equal(mergeEvents([a],[b]).length,1);
});
test('MIG-06: toàn bộ fixture F0–F10 đều lập được manifest mà không đổi dữ liệu nguồn', () => {
  for (const name of ['F0','F1','F2','F2b','F3','F4','F5','F6','F7','F8','F9','F10A','F10B']) {
    const src=F(name), before=structuredClone(src), p=prepareMigration(src, 99);
    assert.deepEqual(src,before,name+' source changed');
    assert.equal(p.cb_meta.schema,2,name+' schema');
  }
});
test('MIG-07: mọi khóa legacy đã biết được phân nhóm hoặc loại trừ tường minh', () => {
  const classified = new Set([...Object.values(require('./data-v2-model').GROUPS).flat(),...SENSITIVE_LEGACY]);
  const unclassified = new Set(prepareMigration(Object.fromEntries(KNOWN_LEGACY_KEYS.map(k=>[k,'x']))).cb_meta.migration.unclassifiedKeys);
  for (const k of KNOWN_LEGACY_KEYS) assert.ok(classified.has(k)||unclassified.has(k),'unclassified mapping missing: '+k);
  assert.equal(classified.size+unclassified.size,KNOWN_LEGACY_KEYS.length);
});
test('MIG-08: lỗi quota giữa chừng rollback toàn bộ manifest, giữ nguyên legacy', () => {
  const src=F('F2'), map=new Map(Object.entries(src)), before=[...map.entries()];
  const r=commitShadowMigration(map,123,2);
  assert.equal(r.committed,false);
  assert.equal(r.error,'QUOTA_EXCEEDED');
  assert.deepEqual([...map.entries()],before);
});
test('MIG-09: ghi shadow thành công có thể chạy lại mà không ghi thêm hoặc đổi nguồn', () => {
  const src=F('F1'), map=new Map(Object.entries(src));
  const a=commitShadowMigration(map,123);
  assert.equal(a.committed,true);
  const after=[...map.entries()];
  const b=commitShadowMigration(map,999);
  assert.equal(b.committed,true);
  assert.equal(b.written,0);
  assert.deepEqual([...map.entries()],after);
});
console.log('Tổng:',pass+'/17 ca đạt');
