'use strict';
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const { chromium }=require('playwright');
const ROOT=path.resolve(process.argv[2]||'.'),PORT=8963;
const modulePath=path.join(ROOT,'tests/v2/cong-cu/data-v2-browser.js');
const server=http.createServer((req,res)=>{res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end('<!doctype html><title>isolated data v2 test</title>')}).listen(PORT,'127.0.0.1');
(async()=>{
 const browser=await chromium.launch({headless:true}),ctx=await browser.newContext({serviceWorkers:'block'}),page=await ctx.newPage();
 await page.goto('http://127.0.0.1:'+PORT+'/');
 await page.addScriptTag({path:modulePath});
 const run=async(name,fn)=>{await fn();console.log('ĐẠT',name)};
 await run('BROWSER-01: manifest hash raw value, loại trừ khóa riêng tư/thiết bị',async()=>{
  const r=await page.evaluate(async()=>{localStorage.clear();localStorage.setItem('shushi_en_v1','{"t1":[true]}');localStorage.setItem('shushi_log','{bad-json');localStorage.setItem('shushi_fam','family-secret');localStorage.setItem('cb_may','device-secret');return await CBDataV2Test.prepare()});
  assert.ok(r.cb_px.keys.shushi_en_v1);assert.ok(r.cb_meta.migration.unclassifiedKeys.includes('shushi_log'));
  assert.ok(!r.cb_meta.migration.sourceKeys.includes('shushi_fam'));assert.ok(!r.cb_meta.migration.sourceKeys.includes('cb_may'));
 });
 await run('BROWSER-02: snapshot giữ nguyên byte localStorage và restore được',async()=>{
  const id=await page.evaluate(async()=>{localStorage.clear();localStorage.setItem('shushi_scr','{not-json');localStorage.setItem('shushi_en_v1','{"t2":[true,false]}');return await CBDataV2Test.snapshot()});
  await page.evaluate(()=>localStorage.clear());
  const ok=await page.evaluate(id=>CBDataV2Test.restore(id),id);assert.equal(ok,true);
  const values=await page.evaluate(()=>[localStorage.getItem('shushi_scr'),localStorage.getItem('shushi_en_v1')]);
  assert.deepEqual(values,['{not-json','{"t2":[true,false]}']);
 });
 await run('BROWSER-03: IndexedDB chỉ giữ 7 snapshot gần nhất',async()=>{
  const n=await page.evaluate(async()=>{localStorage.clear();for(let i=0;i<8;i++){localStorage.setItem('counter',String(i));await CBDataV2Test.snapshot()}return (await CBDataV2Test.listSnapshots()).length});
  assert.equal(n,7);
  const retained=await page.evaluate(async()=>(await CBDataV2Test.listSnapshots()).map(x=>x.values.counter));
  assert.deepEqual(retained,['1','2','3','4','5','6','7']);
 });
 await run('BROWSER-04: shadow migration ghi manifest sau khi snapshot và giữ nguyên legacy',async()=>{
  const r=await page.evaluate(async()=>{localStorage.clear();localStorage.setItem('shushi_en_v1','{"t3":[true]}');localStorage.setItem('shushi_mst','{"math":{"r":"11"}}');return await CBDataV2Test.migrateShadow()});
  assert.equal(r.committed,true);assert.equal(r.written,4);
  const values=await page.evaluate(()=>({legacy:localStorage.getItem('shushi_en_v1'),meta:JSON.parse(localStorage.getItem('cb_meta')),px:JSON.parse(localStorage.getItem('cb_px'))}));
  assert.equal(values.legacy,'{"t3":[true]}');assert.equal(values.meta.schema,2);assert.ok(values.px.keys.shushi_en_v1);
 });
 await run('BROWSER-05: chạy lại migration không ghi đè hoặc ghi thêm',async()=>{
  const r=await page.evaluate(()=>CBDataV2Test.migrateShadow());assert.equal(r.committed,true);assert.equal(r.written,0);
 });
 await run('BROWSER-06: lỗi ghi giữa chừng rollback đầy đủ',async()=>{
  const r=await page.evaluate(()=>{localStorage.clear();localStorage.setItem('shushi_en_v1','{"t4":[true]}');localStorage.setItem('shushi_scr','draft');return CBDataV2Test.migrateShadow({failAfter:2})});
  assert.equal(r.committed,false);assert.equal(r.error,'QUOTA_EXCEEDED');
  const vals=await page.evaluate(()=>({keys:Object.keys(localStorage).sort(),progress:localStorage.getItem('shushi_en_v1'),draft:localStorage.getItem('shushi_scr'),v2:['cb_meta','cb_px','cb_kn','cb_tm'].some(k=>localStorage.getItem(k)!==null)}));
  assert.deepEqual(vals.keys,['shushi_en_v1','shushi_scr']);assert.equal(vals.progress,'{"t4":[true]}');assert.equal(vals.draft,'draft');assert.equal(vals.v2,false);
 });
 await run('BROWSER-07: schema V2 hỏng dừng trước khi ghi và không đổi legacy',async()=>{
  const r=await page.evaluate(async()=>{localStorage.clear();localStorage.setItem('shushi_en_v1','{"t5":[true]}');localStorage.setItem('cb_kn','{');try{await CBDataV2Test.migrateShadow();return 'NO_ERROR'}catch(e){return e.message}});
  assert.equal(r,'V2_KEY_INVALID:cb_kn');
  const values=await page.evaluate(()=>({legacy:localStorage.getItem('shushi_en_v1'),bad:localStorage.getItem('cb_kn'),meta:localStorage.getItem('cb_meta')}));
  assert.equal(values.legacy,'{"t5":[true]}');assert.equal(values.bad,'{');assert.equal(values.meta,null);
 });
 console.log('Tổng: 7/7 ca browser đạt');
 await browser.close();server.close();
})().catch(e=>{console.error(e);process.exitCode=1;try{server.close()}catch(_){}});
