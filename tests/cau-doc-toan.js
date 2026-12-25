// Danh sách câu app đọc bằng tiếng Việt trong môn Toán. Dùng chung cho build-manh-vi.js (ghi âm) và nhap-va-loi-doc.js (kiểm tra đủ mẩu).
// Thêm câu đọc mới trong môn Toán (đề, trò chơi, nhận xét) thì thêm vào đây. Trong trang phải có __cb.G, sayM, lsteps, remark.
const fs=require('fs'),path=require('path'),ROOT=path.join(__dirname,'..'),doc=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
/* phần cố định: đề HK1, tên phần trong đề thi, câu nói của màn làm bài và trò chơi */
function coDinh(){const S=new Set(),lay=(...t)=>t.forEach(x=>x&&S.add(String(x)));
 JSON.parse(doc('de-hk1.json')).units.forEach(u=>(u.questions||[]).forEach(q=>lay(q.q.replace(/_+/g,' chỗ trống '),q.h1,q.why,q.ans,...(q.opts||[]))));
 JSON.parse(doc('toan.json')).units.forEach(u=>(u.exam||[]).forEach((s,i)=>lay(`Bài ${i+1}. ${s.title}.`)));
 lay('Con đã dùng hết lượt gợi ý. Con tự suy nghĩ nhé.','Câu này con chọn','Con chọn','chưa đúng','Chưa đúng rồi','chưa trả lời','Đáp án đúng là','Mình cùng xem vì sao nhé','Cú Bông gợi ý nhé','Đúng rồi! Đáp án là','Gần được rồi!',
  'Mình cùng chữa các câu sai nhé.','Con muốn dừng bài đang làm à?','Con gõ lại phép tính và đáp số trong bài con vừa làm, Cú Bông chấm ngay nhé.','Con gõ phép tính trước nhé.','Con gõ đáp số nữa nhé.','Con so từng chữ trong vở với bài mẫu. Con viết sai hoặc thiếu mấy chữ?','Con đọc lại bài của mình, rồi bấm vào những ý con đã làm được nhé.','Con so bài của mình với bài mẫu nhé.','Con làm đúng hết rồi!','Con làm xong rồi! Mai mình luyện lại nhé.','Mình học lại cách làm rồi luyện tiếp nhé!','Hôm nay không đủ giờ làm hết đề. Để mai mình làm nhé?','Cần đúng 2 câu để nhận ngôi sao. Mình làm lại nhé!','Cần đúng 3 câu để nhận ngôi sao. Mình làm lại nhé!','Cần đúng 4 câu để nhận ngôi sao. Mình làm lại nhé!','Cần đúng 5 câu để nhận ngôi sao. Mình làm lại nhé!','Cần đúng 6 câu để nhận ngôi sao. Mình làm lại nhé!','Cần đúng 7 câu để nhận ngôi sao. Mình làm lại nhé!','Cần đúng 8 câu để nhận ngôi sao. Mình làm lại nhé!','Con làm được một phần rồi. Con xem bài mẫu nhé.','Câu này chưa đúng. Con xem bài mẫu nhé.','Con làm thử vài câu để Cú Bông biết con đã giỏi phần nào nhé.','Cú Bông biết rồi. Mình cùng học từ đầu nhé!','Giỏi lắm! Con đã biết 5 bài rồi.','Tuyệt vời! Con học xong cả bài rồi!',
  'Con được 8,25 điểm.','Con đúng 5/10 câu','3 câu','chỗ trống');
 const nx=doc('src/36-chua-bai-nhan-xet.js').match(/const ERN=\{([^}]*)\}/);if(!nx)throw Error('Không thấy ERN trong src/36');lay('Con cần chú ý:',...[...nx[1].matchAll(/'([^']+)'/g)].map(m=>m[1]));
 const tro=doc('src/20-tro-choi.js'),ds=(ham,ten)=>{const m=tro.slice(tro.indexOf(`function ${ham}(){`)).match(/IT=\[(\[.*?\])\]/);if(!m)throw Error('Không thấy danh sách '+ten);return[...m[1].matchAll(/,'([^']+)'\]/g)].map(x=>x[1])};
 ds('shop','món hàng').forEach(x=>lay(`Con mua ${x} giá 9 nghìn và ${x} giá 10 nghìn.`,x));ds('scaleGame','đồ cân').forEach(x=>lay(x,`${x} nặng 5 ki lô gam.`));
 lay('Con cần trả bao nhiêu tiền? Con chạm vào các tờ tiền để trả đúng số tiền, rồi bấm Trả tiền.','Đúng rồi! Con trả 5 nghìn.','Đồng hồ đang chỉ 3 giờ 15 phút.','Đồng hồ đang chỉ 3 giờ.','Đá chìm rồi!','Con đọc lại đề và thử hòn đá khác nhé.');
 return[...S]}
/* chạy trong trang: đề của mọi dạng (n lượt mỗi dạng), bài giảng, nhận xét */
function deTrongTrang(n){const S=new Set(),lay=t=>{if(t)S.add(String(t))};
 for(const g in __cb.G)for(let i=0;i<n;i++){const q=__cb.G[g]();lay(q.say||__cb.sayM(q.q));if(q.unit)lay(q.unit);if(q.after)lay(q.after)}
 __cb.ALL().toan.forEach(u=>{if(!u.custom)__cb.lsteps(u).forEach(x=>lay(x.s))});
 for(let c=0;c<=10;c++)lay(__cb.remark(c,10,[]));
 return[...S]}
module.exports={coDinh,deTrongTrang};
