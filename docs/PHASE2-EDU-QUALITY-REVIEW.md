# Rà soát chất lượng giáo dục – baseline 19/12/2026

## Mục tiêu
Giai đoạn giáo dục phải nâng chất lượng học thật, không chỉ thêm trò chơi hoặc số lượng câu. Nội dung mới phải bám chương trình/sách đã xác định, có nguồn, đáp án và giải thích được kiểm tra; nội dung tự soạn phải ghi rõ tự soạn và không giả làm trích dẫn SGK.

## Hiện trạng đã xác minh trên main

### Toán
- 81 bài/đề trong toan.json; đã có Bài 46–75 cho học kỳ 2, 18 dạng Toán mới và nhiều dạng tự nhập.
- Đã có pilot tp1 “Cộng có nhớ: 4 cấp” với NB / TH / VD / VDM; có 11 generator pc và nguồn từng dạng trong PILOT_SRC.
- CHANGELOG ghi đã chạy 89 dạng × 300 đề, không lỗi ở vòng kiểm thử đó.
- Khoảng trống: ma trận kỹ năng chưa gắn đồng nhất toàn bộ dạng Toán vào yêu cầu cần đạt; 4 cấp mới là pilot cho một chủ đề, chưa thành chuẩn cho 10 dạng cốt lõi. Metadata t10 (Bài 13–14) đã được sửa trên nhánh nháp về đúng Chủ đề 2. Thứ tự hiển thị t5/t6 trong nhóm Chủ đề 2 còn cần xử lý riêng vì renderMap giữ thứ tự mảng.

### Tiếng Việt
- 21 unit hiện có: v1–v3, v10–v17, v19–v26 và hai pilot vp1/vp2.
- vp1: phân biệt ng/ngh, 4 cấp, 19 câu; từng câu có đáp án, nguồn, trạng thái đối chiếu và giải thích.
- vp2: 2 đoạn đọc tự soạn theo chủ điểm gia đình, mỗi bài 4 câu theo chi tiết, trình tự, vì sao và ý chính.
- Khoảng trống: thiếu nhiều tuần theo SGK; chưa có đủ luyện từ và câu, chính tả theo nhóm quy tắc, viết câu theo tranh có phản hồi; hai bài đọc mới chỉ là pilot, chưa đủ độ phủ.

### Tiếng Anh
- units.json có 28 unit theo Global Success; đang có học từ, nghe chọn hình, điền chữ, nói theo câu và trò chơi.
- Micro dùng nhận diện giọng nói của trình duyệt; không được mô tả kết quả nhận diện từ là chấm phát âm.
- Khoảng trống: hội thoại nghe hiểu theo tình huống và bài ôn theo nhóm Unit; cần rà thông điệp micro, tránh nói “phát âm đúng” khi chỉ nhận ra từ.

### Góc bố mẹ
- Bản V2 đã có ba khu Tổng quan / Học tập / Thiết lập, dashboard và giải thích “Vì sao”.
- Không dùng đánh giá năng lực làm kết luận chính thức khi chưa đủ dữ liệu; thiếu thì hiển thị “Chưa đủ dữ liệu”.

## Cổng kiểm thử pilot được thêm
File tests/v2/cong-cu/education-pilot-test.js kiểm:
1. Toán pilot có nguồn và trạng thái.
2. Bốn cấp Toán theo thứ tự NB/TH/VD/VDM.
3. Mỗi generator pc có nguồn riêng trong PILOT_SRC và có mã generator.
4. Mọi câu ng/ngh có đáp án nằm trong lựa chọn, không trùng lựa chọn, nguồn, trạng thái và giải thích.
5. Hai bài đọc tự soạn có bốn câu, đủ mức đọc hiểu, không lặp nguyên văn.

Chạy: node tests/v2/cong-cu/education-pilot-test.js .

## Thứ tự triển khai tiếp
1. Chốt ma trận kỹ năng Toán HK1 + CĐ8, sau đó gắn dạng đề hiện có; không sửa câu hỏi trước khi có mapping.
2. Mở rộng 4 cấp cho các dạng cốt lõi dựa trên pilot đã kiểm.
3. Tiếng Việt: ưu tiên đọc hiểu theo tuần 10–26, luyện từ và câu, chính tả có giải thích; sau đó mới bổ sung tuần còn thiếu.
4. Tiếng Anh: sửa cách phản hồi micro trước; tiếp theo hội thoại nghe hiểu và ôn theo nhóm Unit.
5. Chạy bộ test nội dung + bot e2e; chỉ đưa nội dung mới cho bé khi đạt.

## Ranh giới
Đợt này chỉ thêm test và tài liệu trên nhánh riêng. Không sửa toan.json, tiengviet.json, units.json hoặc index.html; không làm thay đổi nội dung đang học trên website.


## Bổ sung kiểm soát thứ tự bài học (19/12/2026)

- Đã rà soát `renderMap()`: giao diện nhóm bài theo `chap` và giữ thứ tự phần tử trong `DATA`; số bài hiển thị lấy từ trường `no`.
- Phát hiện t5 (Bài 11–12) đứng trước t6 (Bài 9–10), khiến thứ tự trong Chủ đề 2 không khớp trình tự SGK.
- Đã sắp xếp lại dữ liệu thành t4 (Bài 7–8) → t6 (Bài 9–10, số hiển thị 5) → t5 (Bài 11–12, số hiển thị 6) → t10 (Bài 13–14, số hiển thị 10). Giữ nguyên ID bài, generator, nội dung, lịch tuần và tiến độ gắn theo ID.
- Bổ sung MATRIX-08 để kiểm tra thứ tự phần tử, số hiển thị và nhãn SGK. Chỉ thay đổi trong nhánh PR nháp; chưa phát hành lên website.


## Cập nhật căn cứ chương trình hiện hành (19/12/2026)

Đã rà soát văn bản mới được công bố trên Cổng Thông tin điện tử Chính phủ:
- Thông tư 101/2026/TT-BGDĐT ngày 30/11/2026 sửa đổi một số nội dung của Chương trình GDPT; bài công bố ngày 17/12/2026, văn bản ghi hiệu lực 15/01/2026. Nguồn: https://xaydungchinhsach.chinhphu.vn/thong-tu-so-101-2026-tt-bgddt-sua-doi-bo-sung-chuong-trinh-giao-duc-pho-thong-119261207131312543.htm và PDF toàn văn: https://xdcs.cdnchinhphu.vn/446259493575335936/2026/12/7/101-2026-tt-bgddt-signed-c8cf-975fb-1796623416386298361797.pdf
- Phần sửa đổi cấp tiểu học liên quan kế hoạch giáo dục; phần Ngoại ngữ làm rõ lựa chọn Ngoại ngữ 1. Các lớp chọn Tiếng Anh là Ngoại ngữ 1 triển khai bắt buộc từ lớp 1; cơ sở chưa đáp ứng thực hiện theo lộ trình nêu tại Thông tư (lớp 1 từ năm học 2028–2029, lớp 2 từ năm học 2029–2030). Các lớp chọn ngoại ngữ khác ngoài Tiếng Anh có thể tổ chức tự chọn ở lớp 1–2 nếu đủ điều kiện.
- Trong phần được công bố, Thông tư 101 không sửa trực tiếp yêu cầu cần đạt môn Toán/Tiếng Việt lớp 2. Tuy vậy, trước khi chốt ma trận phải đối chiếu chuỗi văn bản sửa đổi được nêu tại Thông tư 101 (32/2018, 20/2021, 13/2022, 17/2025 và 101/2026), không coi bản VBHN cũ là bản cập nhật đầy đủ.
- Hệ quả sản phẩm: nội dung Tiếng Anh lớp 2 trong Cú Bông phải được định vị là hỗ trợ/luyện tập phù hợp lựa chọn của gia đình/nhà trường; không mặc định mọi học sinh lớp 2 đều học Tiếng Anh bắt buộc.

Đây là kiểm soát nguồn/chính sách, chưa thay đổi bài học, nội dung hay cách phân phối môn Tiếng Anh trên app.
