# Ma trận kiến thức Toán HK1 + Chủ đề 8 – bản nháp

Trạng thái: **DRAFT – chưa dùng để chấm năng lực hoặc điều phối bài học.**

## Phạm vi
- Bài học cốt lõi: t1–t12 và t26–t34.
- Bài kiểm tra dùng để lấy bằng chứng: t13–t16 và t35.
- Đề cuối kỳ/nâng cao t17–t25 và t36 được tách riêng, không coi là kỹ năng mới.
- 21 bài học cốt lõi hiện tham chiếu **34 generator ID** trong toan.json.

## Nhóm kỹ năng dự thảo

| ID | Kỹ năng | Generator | Bài SGK tham chiếu |
|---|---|---|---|
| T.NS.01 | Đọc, viết, cấu tạo và so sánh số đến 100 | so-sanh, lien-truoc-sau, chuc-dv | Bài 1–2 |
| T.PT.01 | Thành phần phép tính, hơn kém | thanh-phan, hon-kem | Bài 3–4 |
| T.CP.01 | Cộng, trừ không nhớ phạm vi 100 | dat-tinh-kn, cong-kn, tru-kn | Bài 5–6 |
| T.CP.02 | Cộng, trừ qua 10 phạm vi 20 | cong-qua10, tru-qua10 | Bài 7–8, 11–12 |
| T.GT.01 | Bài toán thêm, bớt | loi-van-them, loi-van-bot | Bài 9–10 |
| T.DL.01 | Khối lượng, dung tích | kg-lit | Bài 15–18 |
| T.CP.03 | Cộng có nhớ phạm vi 100 | dat-tinh-cong, cong-nho | Bài 19–21 |
| T.CP.04 | Trừ có nhớ phạm vi 100 | dat-tinh-tru, tru-nho | Bài 22–24 |
| T.GT.02 | Bài toán nhiều hơn, ít hơn | loi-van-nhieu, loi-van-it | Bài 13–14 |
| T.HH.01 | Hình phẳng, đường gấp khúc | hinh, gap-khuc | Bài 25–28 |
| T.TG.01 | Đồng hồ, ngày tháng | dong-ho, ngay-thang | Bài 29–32 |
| T.NH.01 | Ý nghĩa phép nhân, bảng nhân 2/5 | nhan-y-nghia, thua-so-tich, bang-nhan-2, bang-nhan-5, loi-van-nhan | Bài 37–40 |
| T.NH.02 | Ý nghĩa phép chia, bảng chia 2/5 | chia-y-nghia, thanh-phan-chia, bang-chia-2, bang-chia-5, loi-van-chia | Bài 41–44 |
| T.NH.03 | Liên hệ và vận dụng nhân – chia | so-sanh-nhan | Bài 45 |

## Cấp độ mục tiêu (đề xuất, chưa bật)

- **NB – Nhận biết:** nhận diện khái niệm, gọi tên, đọc/viết hoặc tính trực tiếp.
- **TH – Thông hiểu:** giải thích vì sao, mô tả cách làm, phát hiện lỗi thường gặp.
- **VD – Vận dụng:** áp dụng vào bài toán quen thuộc, có lời văn hoặc tình huống thực tế.
- **VDM – Vận dụng mở rộng:** bài toán 2 bước, chọn chiến lược, giải thích/so sánh cách làm.

Không phải mọi kỹ năng đều cần câu hỏi trắc nghiệm ở cả bốn mức. Dạng tự nhập, đặt tính, giải thích và bài toán có lời văn phải được dùng khi phù hợp.

## Điểm cần xử lý trước khi chuyển thành ma trận chính thức

1. Metadata t10 đã được sửa trong nhánh này từ Chủ đề 4 sang Chủ đề 2, phù hợp Bài 13–14; cần kiểm tra lại hiển thị sau khi ghép.
2. Thứ tự phần tử hiện tại trong nhóm Chủ đề 2 vẫn là t4, t5, t6, t10; trong khi SGK xếp Bài 9–10 (t6) trước Bài 11–12 (t5). renderMap giữ thứ tự mảng, vì vậy cần quyết định riêng cách sắp xếp và nhãn số bài trước khi đổi thứ tự, tránh làm nhãn app bị đảo.
3. Đối chiếu từng YCCĐ với Chương trình GDPT 2018 và SGV/sách giáo viên; các mô tả trong JSON ở bản này chỉ là diễn đạt dự thảo.
4. Phân biệt bài học, bài luyện tập, bài kiểm tra và đề nâng cao; không tính mỗi generator là một kỹ năng riêng.
5. Gắn mỗi câu hỏi vào skill ID + cấp độ + kiểu trả lời + có/không gợi ý để tạo evidence đáng tin.
6. Thẩm định ngữ cảnh thực tế, độ khó và cách giải thích trước khi đưa vào bài học chính.

Tệp máy đọc: docs/ma-tran-toan-hk1-cd8-draft.json.
