/* ---------- Toán: gợi ý phương pháp & lời giải từng bước ---------- */
const NUMS=s=>((s||'').match(/\d+/g)||[]).map(Number);
const colSteps=(a,b,op)=>colHint(a,b,op).split('. ').map(x=>x.replace(/\.$/,'')).filter(Boolean);
function solve(q){const N=NUMS(q.q),a=N[0],b=N[1],c=N[2];let H='',S=[];
 if(q.hint0)return{hint:q.hint0,sol:q.sol0||[]};
 if(q.col&&Math.max(q.col.a,q.col.b)>99){const k=q.col;H=k.op==='+'?'Đặt tính thẳng cột: trăm thẳng trăm, chục thẳng chục, đơn vị thẳng đơn vị. Tính từ hàng đơn vị; cộng được 10 trở lên thì viết hàng đơn vị của kết quả và nhớ 1 sang hàng bên trái.':'Đặt tính thẳng cột: trăm thẳng trăm, chục thẳng chục, đơn vị thẳng đơn vị. Tính từ hàng đơn vị; chữ số trên bé hơn thì lấy thêm 10 để trừ, rồi nhớ 1 sang hàng bên trái của số trừ.';return{hint:H,sol:colSteps(k.a,k.b,k.op).concat(`Vậy ${k.a} ${k.op} ${k.b} = ${q.ans}`)}}
 if(q.col){const k=q.col;H=k.op==='+'?'Đặt tính thẳng cột. Tính từ hàng đơn vị; nếu cộng được 10 trở lên thì nhớ 1 sang hàng chục.':'Đặt tính thẳng cột. Tính từ hàng đơn vị; nếu số trên bé hơn số dưới thì mượn 1 chục và nhớ 1 vào hàng chục của số trừ.';return{hint:H,sol:colSteps(k.a,k.b,k.op).concat(`Vậy ${k.a} ${k.op} ${k.b} = ${q.ans}`)}}
 switch(q.g){
 case 'so-sanh':{const ta=Math.floor(a/10),tb=Math.floor(b/10);H='So sánh hàng chục trước. Nếu hàng chục bằng nhau thì so sánh hàng đơn vị.';S=[`${a} có ${ta} chục, ${b} có ${tb} chục`,ta!==tb?`${ta} chục ${ta>tb?'nhiều hơn':'ít hơn'} ${tb} chục`:`Hàng chục bằng nhau, so sánh hàng đơn vị: ${a%10} và ${b%10}`,`Vậy ${a} ${q.ans} ${b}`];break}
 case 'lien-truoc-sau':{const t=/trước/.test(q.q);H=t?'Số liền trước bé hơn số đã cho 1 đơn vị.':'Số liền sau lớn hơn số đã cho 1 đơn vị.';S=[t?`${a} - 1 = ${a-1}`:`${a} + 1 = ${a+1}`,`Đáp án: ${q.ans}`];break}
 case 'chuc-dv':H='Số chục viết ở hàng chục (bên trái), số đơn vị viết ở hàng đơn vị (bên phải).';S=[`${a} chục → chữ số ${a} ở hàng chục`,`${b} đơn vị → chữ số ${b} ở hàng đơn vị`,`Ta được số ${q.ans}`];break;
 case 'thanh-phan':H='Nhớ tên gọi: số hạng + số hạng = tổng; số bị trừ − số trừ = hiệu.';S=/\+/.test(q.q)?[`Trong ${a} + ${b} = ${c}: ${a} và ${b} là số hạng, ${c} là tổng`,`Đáp án: ${q.ans}`]:[`Trong ${a} - ${b} = ${c}: ${a} là số bị trừ, ${b} là số trừ, ${c} là hiệu`,`Đáp án: ${q.ans}`];break;
 case 'hon-kem':H='Muốn biết số lớn hơn số bé bao nhiêu, ta lấy số lớn trừ số bé.';S=[`${a} - ${b} = ${a-b}`,`Vậy ${a} nhiều hơn ${b} là ${a-b}`];break;
 case 'cong-kn':case 'cong-nho':H='Cộng hàng đơn vị trước, rồi cộng hàng chục. Đơn vị cộng được 10 trở lên thì nhớ 1 sang hàng chục.';S=colSteps(a,b,'+').concat(`Vậy ${a} + ${b} = ${q.ans}`);break;
 case 'tru-kn':case 'tru-nho':H='Trừ hàng đơn vị trước, rồi trừ hàng chục. Đơn vị không trừ được thì mượn 1 chục.';S=colSteps(a,b,'-').concat(`Vậy ${a} - ${b} = ${q.ans}`);break;
 case 'cong-qua10':{const t=10-a;H='Tách số thứ hai, lấy một phần cộng với số thứ nhất cho đủ 10, rồi cộng phần còn lại.';S=[`Tách ${b} thành ${t} và ${b-t}`,`${a} + ${t} = 10`,`10 + ${b-t} = ${a+b}`];break}
 case 'tru-qua10':{const t=a-10;H='Trừ về 10 trước, rồi trừ tiếp phần còn lại.';S=[`Tách ${b} thành ${t} và ${b-t}`,`${a} - ${t} = 10`,`10 - ${b-t} = ${a-b}`];break}
 case 'loi-van-them':H='Đề hỏi “có tất cả bao nhiêu” sau khi được cho thêm → làm phép cộng.';S=[`Số có lúc đầu: ${a}, được thêm: ${b}`,`Phép tính: ${a} + ${b} = ${a+b}`,`Đáp số: ${a+b}`];break;
 case 'loi-van-bot':H='Đề hỏi “còn lại bao nhiêu” sau khi cho đi → làm phép trừ.';S=[`Có ${a}, cho đi ${b}`,`Phép tính: ${a} - ${b} = ${a-b}`,`Đáp số: ${a-b}`];break;
 case 'loi-van-nhieu':case 'loi-van-it':case 'loi-van-nguoc':{const cong=+q.ans===a+b,L=q.lv;H='Con tìm xem bên nào có nhiều hơn. Bên cần tìm nhiều hơn thì cộng, ít hơn thì trừ.';
  S=[L&&L[5]?`${L[0]} ${L[5]>0?'nhiều hơn':'ít hơn'}, vậy ${lvThuong(L[1])} ${cong?'nhiều hơn':'ít hơn'}`:`Bên cần tìm ${cong?'nhiều hơn':'ít hơn'} ${b}`,`Phép tính: ${a} ${cong?'+':'-'} ${b} = ${q.ans}`,`Đáp số: ${q.ans}`];break}
 case 'kg-lit':{const add=/Cả hai/.test(q.q);H=add?'“Cả hai” → cộng hai số đo. Nhớ ghi đơn vị.':'“Nhiều hơn bao nhiêu” → lấy số lớn trừ số bé. Nhớ ghi đơn vị.';S=[add?`${a} + ${b} = ${a+b}`:`${a} - ${b} = ${a-b}`,`Đáp số: ${q.ans}`];break}
 case 'hinh':H='Đếm số cạnh: 3 cạnh là tam giác, 4 cạnh là tứ giác. Đường gấp khúc gồm nhiều đoạn thẳng nối nhau, không khép kín.';S=[`Đây là ${q.ans}`];break;
 case 'gap-khuc':H='Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng.';S=[`Phép tính 1: ${a} + ${b} = ${a+b}`,`Phép tính 2: ${a+b} + ${c} = ${a+b+c} (cm)`,`Đáp số: ${q.ans}`];break;
 case 'dong-ho':H='Kim ngắn chỉ giờ. Kim dài chỉ số 12 là giờ đúng, chỉ số 3 là 15 phút, chỉ số 6 là 30 phút.';S=['Nhìn kim ngắn để biết giờ, kim dài để biết phút',`Đồng hồ chỉ ${q.ans}`];break;
 case 'ngay-thang':H='Nhớ: 1 ngày có 24 giờ, 1 giờ có 60 phút, 1 tuần có 7 ngày (Thứ Hai → Chủ nhật).';S=[`Đáp án: ${q.ans}`];break;
 default:H='Đọc kỹ đề, gạch chân điều đã biết và điều cần tìm.';S=[`Đáp án: ${q.ans}`]}
 return{hint:H,sol:S}}
/* sơ đồ đoạn thẳng cho bài nhiều hơn, ít hơn (26c). xong: đã có đáp án thì ghi số, chưa thì để dấu hỏi */
function soDo(q,xong){const L=q&&q.lv;if(!L)return'';const[A,B,a,b,h]=L,x0=92,n=120,p=44,dB=h>0?n+p:n-p,t=(x,y,s,m,c)=>`<text x="${x}" y="${y}" font-size="13" font-weight="700" text-anchor="${m||'middle'}" fill="${c||'#1d2a4d'}">${esc(String(s))}</text>`,d=(x,w,y,c,g)=>`<path d="M${x} ${y}h${w}" stroke="${c}" stroke-width="4" ${g?'stroke-dasharray="5 4"':''}/><path d="M${x} ${y-6}v12M${x+w} ${y-6}v12" stroke="${c}" stroke-width="2"/>`;
 return`<svg class="sodo" viewBox="0 0 280 100" role="img" aria-label="Sơ đồ đoạn thẳng" style="display:block;width:100%;max-width:340px;margin:8px auto;background:#fff;border-radius:12px">${t(84,34,A,'end')}${d(x0,n,30,'#0b6fb8')}${t(x0+n/2,20,a)}${t(84,74,B,'end')}${d(x0,dB,70,'#1f9d57')}${t(x0+dB/2,92,xong?q.ans:'?')}${h>0?d(x0+n,p,50,'#d9480f')+t(x0+n+p/2,44,b,'middle','#d9480f'):d(x0+dB,p,70,'#d9480f',1)+t(x0+dB+p/2,60,b,'middle','#d9480f')}</svg>`}
