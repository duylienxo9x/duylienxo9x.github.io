/* ---------- Toán & Tiếng Việt ---------- */
const RN=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[RN(0,a.length-1)];
const NAMES=['Lan','Minh','Hoa','Nam','Mai','An','Bình','Hà'],ITEMS=['quả táo','viên bi','bông hoa','cái kẹo','quyển vở','quả cam'];
function opts(ans,cands,fill){const s=[String(ans)];for(const c of cands||[]){const x=String(c);if(!s.includes(x)&&s.length<4)s.push(x)}let t=0;while(s.length<4&&fill&&t++<50){const x=String(fill());if(!s.includes(x))s.push(x)}return shuf(s)}
const nopt=(a,lo,hi,sp)=>opts(a,[],()=>Math.max(lo,Math.min(hi,a+RN(-sp,sp))));
const sayM=s=>s.replace(/×/g,' nhân ').replace(/ : /g,' chia ').replace(/⬜/g,' mấy ').replace(/\+/g,' cộng ').replace(/ - /g,' trừ ').replace(/=/g,' bằng ').replace(/(^|[^\p{L}\d)])\?/gu,'$1 bao nhiêu');/* chỉ đọc "bao nhiêu" khi ? là ô cần điền (= ?), không đọc dấu hỏi cuối câu, kể cả sau dấu ) */
function clockSVG(hh,mm){const ha=((hh%12)+mm/60)*30,ma=mm*6,nums=[...Array(12)].map((_,k)=>{const a=(k+1)*30*Math.PI/180;return `<text x="${100+72*Math.sin(a)}" y="${108-72*Math.cos(a)}" font-size="18" font-weight="800" text-anchor="middle" fill="#1d2a4d">${k+1}</text>`}).join('');
 return `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#38b6ff" stroke-width="8"/>${nums}<line x1="100" y1="100" x2="${100+45*Math.sin(ha*Math.PI/180)}" y2="${100-45*Math.cos(ha*Math.PI/180)}" stroke="#1d2a4d" stroke-width="8" stroke-linecap="round"/><line x1="100" y1="100" x2="${100+66*Math.sin(ma*Math.PI/180)}" y2="${100-66*Math.cos(ma*Math.PI/180)}" stroke="#ff5c8a" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#1d2a4d"/></svg>`}
const SHAPES={'Hình tứ giác':()=>`<polygon points="${RN(20,60)},${RN(20,50)} ${RN(150,185)},${RN(15,60)} ${RN(140,185)},${RN(140,180)} ${RN(15,60)},${RN(130,180)}"`,
 'Hình tam giác':()=>`<polygon points="100,${RN(15,30)} ${RN(165,185)},170 ${RN(15,35)},170"`,'Hình tròn':()=>`<circle cx="100" cy="100" r="70"`,
 'Đường gấp khúc':()=>`<polyline fill="none" points="20,150 70,${RN(30,70)} 120,${RN(120,170)} 180,${RN(30,70)}"`,'Đoạn thẳng':()=>`<line x1="20" y1="${RN(40,160)}" x2="180" y2="${RN(40,160)}"`};
const shapeSVG=n=>`<svg viewBox="0 0 200 200">${SHAPES[n]()} fill="${/Đường|Đoạn/.test(n)?'none':'#ffc93c'}" stroke="#1d2a4d" stroke-width="5" stroke-linejoin="round"/></svg>`;
/* bài toán nhiều hơn, ít hơn (26c): [bên này, bên kia, động từ, đồ vật]. nguoc: đề nói số của bên này hơn hoặc kém, hỏi bên kia, nên không đoán được theo chữ "nhiều hơn", "ít hơn" */
const LV_CT=[['Tổ Một','Tổ Hai','gấp được','ngôi sao'],['Lan','Minh','hái được','bông hoa'],['Nam','Mai','có','viên bi'],['Nhà Hà','Nhà Bình','nuôi','con gà'],['Thùng xanh','Thùng đỏ','đựng','lít nước'],['Hoa','An','có','quyển truyện'],['Khối Một','Khối Hai','trồng được','cây hoa']],lvThuong=x=>x.replace(/^(Nhà|Thùng)/,t=>t.toLowerCase());
function lvHon(d,nguoc){let[A,B,v,it]=pk(LV_CT);if(Math.random()<.5&&A[0]!=='T')[A,B]=[B,A];const b=RN(3,25),a=RN(Math.max(20,b+5),60),r=(nguoc?-d:d)>0?a+b:a-b,h=d>0?'nhiều hơn':'ít hơn',X=lvThuong(A),Y=lvThuong(B);
 return{q:nguoc?`${A} ${v} ${a} ${it}. ${A} ${v} ${h} ${Y} ${b} ${it}. Hỏi ${Y} ${v} bao nhiêu ${it}?`:`${A} ${v} ${a} ${it}. ${B} ${v} ${h} ${X} ${b} ${it}. Hỏi ${Y} ${v} bao nhiêu ${it}?`,ans:String(r),opts:opts(r,[r===a+b?a-b:a+b,r+10,r-1],()=>r+RN(2,9)),lv:[A,B,a,b,r>a?1:-1,nguoc?d:0]}}
const G={
 'so-sanh':()=>{const a=RN(10,99),b=Math.random()<.2?a:RN(10,99);return{q:`${a} ⬜ ${b}`,say:`Chọn dấu đúng để so sánh ${a} và ${b}`,ans:a>b?'>':a<b?'<':'=',opts:['>','<','=']}},
 'lien-truoc-sau':()=>{const n=RN(11,98),t=Math.random()<.5,a=t?n-1:n+1;return{q:`Số liền ${t?'trước':'sau'} của ${n} là số nào?`,ans:String(a),opts:opts(a,[t?n+1:n-1,n,a+10>99?a-10:a+10])}},
 'chuc-dv':()=>{const c=RN(1,9),d=RN(0,9),a=c*10+d;return{q:`Số gồm ${c} chục và ${d} đơn vị là số nào?`,ans:String(a),opts:opts(a,[d*10+c,c+d,a+10>99?a-10:a+10],()=>RN(10,99))}},
 'thanh-phan':()=>{const a=RN(10,50);let b;do b=RN(10,40);while(b===a);const c=a+b;if(Math.random()<.5)return{q:`${a} + ${b} = ${c}. Tổng là số nào?`,ans:String(c),opts:shuf([a,b,c].map(String))};const r=pk(['Số bị trừ','Số trừ','Hiệu']);return{q:`${c} - ${a} = ${b}. ${r} là số nào?`,ans:String(r==='Số bị trừ'?c:r==='Số trừ'?a:b),opts:shuf([c,a,b].map(String))}},
 'hon-kem':()=>{const a=RN(20,99),b=RN(10,a-1);return{q:`${a} nhiều hơn ${b} bao nhiêu?`,ans:String(a-b),opts:nopt(a-b,1,99,6)}},
 'cong-kn':()=>{let a,b;do{a=RN(10,89);b=RN(1,99-a)}while(a%10+b%10>9);return{q:`${a} + ${b} = ?`,ans:String(a+b),opts:nopt(a+b,0,100,10)}},
 'tru-kn':()=>{let a,b;do{a=RN(20,99);b=RN(1,a-1)}while(a%10<b%10);return{q:`${a} - ${b} = ?`,ans:String(a-b),opts:nopt(a-b,0,100,10)}},
 'cong-qua10':()=>{const a=RN(2,9),b=RN(11-a,9);return{q:`${a} + ${b} = ?`,ans:String(a+b),opts:nopt(a+b,10,20,3)}},
 'tru-qua10':()=>{const a=RN(11,18),b=RN(a-9,9);return{q:`${a} - ${b} = ?`,ans:String(a-b),opts:nopt(a-b,1,10,3)}},
 'cong-nho':()=>{let a,b;do{a=RN(15,89);b=RN(2,99-a)}while(a%10+b%10<10);return{q:`${a} + ${b} = ?`,ans:String(a+b),opts:opts(a+b,[a+b-10,a+b+10>100?a+b-1:a+b+10],()=>a+b+RN(-3,3))}},
 'tru-nho':()=>{let a,b;do{a=RN(21,99);b=RN(2,a-10)}while(a%10>=b%10);return{q:`${a} - ${b} = ?`,ans:String(a-b),opts:opts(a-b,[a-b+10,Math.max(0,a-b-10)],()=>Math.max(0,a-b+RN(-3,3)))}},
 'loi-van-them':()=>{const n=pk(NAMES),m=pk(NAMES.filter(x=>x!==n)),it=pk(ITEMS),a=RN(3,12),b=RN(2,8),q=pk([`${n} có ${a} ${it}, ${m} cho ${n} thêm ${b} ${it}. Hỏi ${n} có tất cả bao nhiêu ${it}?`,`Trong chuồng có ${a} con gà. Mẹ mua thêm ${b} con gà nữa. Hỏi trong chuồng có tất cả bao nhiêu con gà?`,`Trên cành có ${a} con chim. Có thêm ${b} con chim bay đến. Hỏi trên cành có tất cả bao nhiêu con chim?`]);return{q,ans:String(a+b),opts:opts(a+b,[a-b>0?a-b:a+b+2,a,b+a+1],()=>a+b+RN(2,9))}},
 'loi-van-bot':()=>{const n=pk(NAMES),it=pk(ITEMS),a=RN(8,20),b=RN(2,a-2),q=pk([`${n} có ${a} ${it}, ${n} cho bạn ${b} ${it}. Hỏi ${n} còn lại bao nhiêu ${it}?`,`Trên xe có ${a} hành khách. Đến bến, ${b} hành khách xuống xe. Hỏi trên xe còn lại bao nhiêu hành khách?`,`Đàn vịt có ${a} con, ${b} con đã lên bờ. Hỏi dưới ao còn lại bao nhiêu con vịt?`]);return{q,ans:String(a-b),opts:opts(a-b,[a+b,b,a-b+1],()=>a-b+RN(2,9))}},
 'loi-van-nhieu':()=>lvHon(1),'loi-van-it':()=>lvHon(-1),'loi-van-nguoc':()=>lvHon(pk([1,-1]),1),
 'kg-lit':()=>{if(Math.random()<.5){const a=RN(2,30),b=RN(1,20);return{q:`Túi gạo nặng ${a} kg, túi đường nặng ${b} kg. Cả hai túi nặng bao nhiêu ki-lô-gam?`,ans:(a+b)+' kg',opts:opts((a+b)+' kg',[(a+b)+' l',Math.abs(a-b)+' kg',(a+b+1)+' kg'])}}
  const a=RN(10,40),b=RN(2,a-1);return{q:`Can to đựng ${a} l nước, can bé đựng ${b} l nước. Can to đựng nhiều hơn can bé bao nhiêu lít?`,ans:(a-b)+' l',opts:opts((a-b)+' l',[(a-b)+' kg',(a+b)+' l',(a-b+1)+' l'])}},
 'hinh':()=>{const n=pk(Object.keys(SHAPES));return{q:'Đây là hình gì?',pic:shapeSVG(n),ans:n,opts:opts(n,shuf(Object.keys(SHAPES).filter(x=>x!==n)))}},
 'gap-khuc':()=>{const a=RN(2,9),b=RN(2,9),c=RN(2,9),s=a+b+c;return{q:`Đường gấp khúc ABCD có AB = ${a} cm, BC = ${b} cm, CD = ${c} cm. Độ dài đường gấp khúc là bao nhiêu?`,
  pic:`<svg viewBox="0 0 240 150"><polyline points="20,120 80,30 150,110 220,40" fill="none" stroke="#1d2a4d" stroke-width="5"/><g font-size="16" font-weight="800" fill="#ff5c8a"><text x="8" y="140">A</text><text x="76" y="22">B</text><text x="146" y="132">C</text><text x="222" y="34">D</text></g><g font-size="14" fill="#1d2a4d"><text x="22" y="72">${a}cm</text><text x="118" y="62">${b}cm</text><text x="190" y="94">${c}cm</text></g></svg>`,
  ans:s+' cm',opts:opts(s+' cm',[(a+b)+' cm',(s+1)+' cm',(s-1)+' cm'])}},
 'dong-ho':()=>{const hh=RN(1,12),mm=pk([0,15,30]),f=(x,y)=>y?`${x} giờ ${y} phút`:`${x} giờ`;return{q:'Đồng hồ chỉ mấy giờ?',pic:clockSVG(hh,mm),ans:f(hh,mm),opts:opts(f(hh,mm),[f(hh,mm===30?0:30),f(hh%12+1,mm),f((hh+5)%12+1,mm===15?30:15)])}},
 'ngay-thang':()=>{
  const D=['Chủ nhật','thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy'],k=RN(0,6);
  const hint='Các ngày trong tuần nối tiếp nhau theo vòng. Ngày mai là ngày ngay sau hôm nay; hôm qua là ngày ngay trước hôm nay.';
  return pk([
   {q:'Một ngày có bao nhiêu giờ?',ans:'24 giờ',opts:opts('24 giờ',['12 giờ','60 giờ','7 giờ']),hint0:'Một ngày có 24 giờ.',sol0:['1 ngày = 24 giờ.']},
   {q:'Một giờ có bao nhiêu phút?',ans:'60 phút',opts:opts('60 phút',['24 phút','100 phút','30 phút']),hint0:'Một giờ có 60 phút.',sol0:['1 giờ = 60 phút.']},
   {q:'Một tuần lễ có mấy ngày?',ans:'7 ngày',opts:opts('7 ngày',['5 ngày','10 ngày','30 ngày']),hint0:'Một tuần lễ có 7 ngày.',sol0:['1 tuần = 7 ngày.']},
   {q:`Hôm nay là ${D[k]}. Ngày mai là thứ mấy?`,ans:D[(k+1)%7],opts:opts(D[(k+1)%7],[D[(k+6)%7],D[k],D[(k+2)%7]]),hint0:hint,sol0:[`Hôm nay là ${D[k]}.`,`Ngày mai là ${D[(k+1)%7]}.`]},
   {q:`Hôm nay là ${D[k]}. Hôm qua là thứ mấy?`,ans:D[(k+6)%7],opts:opts(D[(k+6)%7],[D[(k+1)%7],D[k],D[(k+5)%7]]),hint0:hint,sol0:[`Hôm nay là ${D[k]}.`,`Hôm qua là ${D[(k+6)%7]}.`]},
   {q:`Ngày mai là ${D[k]}. Hôm nay là thứ mấy?`,ans:D[(k+6)%7],opts:opts(D[(k+6)%7],[D[k],D[(k+5)%7],D[(k+1)%7]]),hint0:'Hôm nay là ngày liền trước ngày mai.',sol0:[`Ngày mai là ${D[k]}.`,`Hôm nay là ${D[(k+6)%7]}.`]},
   {q:`Hôm qua là ${D[k]}. Hôm nay là thứ mấy?`,ans:D[(k+1)%7],opts:opts(D[(k+1)%7],[D[k],D[(k+2)%7],D[(k+6)%7]]),hint0:'Hôm nay là ngày liền sau hôm qua.',sol0:[`Hôm qua là ${D[k]}.`,`Hôm nay là ${D[(k+1)%7]}.`]},
   {q:`Hôm nay là ${D[k]}. Hai ngày sau là thứ mấy?`,ans:D[(k+2)%7],opts:opts(D[(k+2)%7],[D[k],D[(k+1)%7],D[(k+3)%7]]),hint0:'Đếm tiếp hai ngày sau hôm nay.',sol0:[`Ngày tiếp theo là ${D[(k+1)%7]}.`,`Hai ngày sau là ${D[(k+2)%7]}.`]}
  ])
 }
};
function genQ(u){const g=pk(u.gen),q=G[g]();q.g=g;q.say=q.say||sayM(q.q);q.lang='vi';return q}
/* bài học trước khi con biết cộng, trừ có nhớ (tuần 10, 12) thì số trong bài không cần nhớ (26b) */
const CO_NHO=['thanh-phan','hon-kem','kg-lit','loi-van-nhieu','loi-van-it','loi-van-nguoc','loi-van-them','loi-van-bot'];
function coNho(q){const m=String(q.q).match(/\d+/g),e=String(q.q).match(/=\s*(\d+)/),r=e?+e[1]:parseInt(q.ans,10);if(!m||m.length<2)return'';const a=Math.max(m[0],m[1]),b=Math.min(m[0],m[1]);return a+b===r&&r>20&&a%10+b%10>=10?'+':a-b===r&&a>20&&a%10<b%10?'-':''}
CO_NHO.forEach(g=>{const f=G[g];if(f)G[g]=()=>{const w=Math.max(0,...((cur&&subOf(cur)==='toan'&&cur.weeks)||[]))||wkNow();let q=f();for(let t=0;t<200&&(coNho(q)==='+'&&w<10||coNho(q)==='-'&&w<12);t++)q=f();return q}});
function genUniqueQs(u,n,accept){
 const out=[],seen=new Set();
 for(let i=0;i<n;i++){
  let q,key,tries=0;
  do{
   q=genQ(u);
   key=[String(q.q||'').trim().replace(/\\s+/g,' ').toLocaleLowerCase('vi'),String(q.ans??''),String(q.pic||'')].join('|');
   tries++;
  }while((seen.has(key)||(accept&&!accept(q)))&&tries<160);
  if(seen.has(key)||(accept&&!accept(q)))break; // Hết câu mới hợp lệ: không chèn câu trùng hoặc câu không dùng được.
  seen.add(key);out.push(q);
 }
 return out;
}
