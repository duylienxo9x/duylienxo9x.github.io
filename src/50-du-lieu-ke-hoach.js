/* ---------- kế hoạch hôm nay, tuần học, nhật ký cho bố mẹ ---------- */
var LIM={practice:2,test:1},PLAN=null,LIVE=null,qT0=Date.now(),watchT=null,lastSend=0;
function LS(k,d){try{const v=JSON.parse(CB.get(k));return v==null?d:v}catch(e){return d}}
function LW(k,v){const ok=CB.set(k,JSON.stringify(v));if(!ok&&!warned){warned=true;toast('Một phần tiến độ chưa lưu được vì bộ nhớ trên máy đã đầy. Bố mẹ hãy sao lưu dữ liệu và giải phóng dung lượng.')}return ok}
function dayStr(t){const d=new Date(t||Date.now());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function monday(t){const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return +d}
const role=()=>LS('shushi_role','kid');
const X=()=>LS('shushi_x',{});
function setX(k,v){const x=X();x[k]={v,t:Date.now()};LW('shushi_x',x);sync()}
function notifyChildUpdate(k,e,previous){
 if(role()==='parent'||!e)return;
 if(k==='screen'&&((e.v||{}).mode||'all')==='all'){const a=(e.v||{}).at||{},b=(previous&&previous.v&&previous.v.at)||{};if(!Object.keys(a).some(i=>a[i]!==b[i]))return}
 const id=k+':'+(+e.t||0),seen=LS('shushi_kid_notice_seen',{});
 if(seen&&seen[id])return;
 const current=LS('shushi_kid_notice',null);
 if(current&&current.id===id)return;
 let us;if(k==='plan'){/* chỉ báo bài vừa chọn cho hôm nay; bỏ chọn thì không báo */const v=e.v||{},o=previous&&previous.v&&previous.v.d===v.d?previous.v:{};us=v.d===dayStr()?PV_SUB.map(s=>v[CL_K[s]]).filter((x,i)=>x&&x!==o[CL_K[PV_SUB[i]]]&&clOk(uById(x))):[];if(!us.length)return}let unitId='';if(k==='custom'&&Array.isArray(e.v)){const prev=new Set((previous&&previous.v||[]).map(x=>x.id));for(let i=e.v.length-1;i>=0;i--)if(!prev.has(e.v[i].id)){unitId=e.v[i].id;break}}const notice={id,kind:k,t:+e.t||Date.now(),unitId,us};
 const old=current&&current.t||0;
 if(!current||notice.t>=old)LW('shushi_kid_notice',notice);
}
