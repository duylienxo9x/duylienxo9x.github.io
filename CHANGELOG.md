# Nhật ký thay đổi app Cú Bông

Đọc file này TRƯỚC mỗi lần sửa. Mỗi lần sửa thêm một mục ở đầu phần "Các lần sửa" (ngày, bản, đã sửa gì, quy tắc mới chốt).

## Quy tắc làm việc (bố mẹ đã chốt)
1. Hỏi bố mẹ trước khi đẩy code lên GitHub / đăng lên app.
2. **Chỉ đẩy đúng phần vừa sửa, không ghi đè cả file.** Trước khi đăng: kéo bản mới nhất trên `main`, áp bản sửa lên trên (rebase/apply diff), kiểm tra các cải tiến của lần trước vẫn còn. Không bao giờ đẩy lại một bản cũ đã chờ lâu (bản chờ 1,2 đẩy sau sẽ xoá mất 3,4 đã đăng).
3. Trước khi sửa: giao 1 agent rà soát (chỉ đọc) đối chiếu nhật ký này + code để không gỡ mất cải tiến đã chốt.
4. Tiết kiệm token: chỉ đọc đúng đoạn code cần sửa (grep/sed theo dòng), không mở cả `index.html`; sửa nhỏ thì kiểm thử nhanh phần liên quan (`node tests/e2e.js --only=<id>`), chỉ chạy đủ bộ khi sửa lớn.
5. Mỗi bản đăng: đổi nhãn "Phiên bản" trong `index.html` và `VER` trong `sw.js`.

## Quy tắc sản phẩm đã chốt (không được gỡ)
- Toán theo *Kết nối tri thức*, Tiếng Việt theo tuần SGK KNTT; Tiếng Anh *Global Success*. Không ghi tên bé trong code.
- Luyện tập chọn tối đa 2 lần; Thử thách, Ôn tập, đề kiểm tra 1 lần (`LIM={practice:2,test:1}`). Sai thì hiện đáp án + cách làm.
- **Gợi ý (từ 18y):** không trừ điểm, không tự hiện sau 60 giây; mỗi bài tối đa 10% số câu/phép tính, làm tròn lên (`hintMax`, ví dụ 15 ý → 2 lần, 6 câu → 1 lần). Câu có xem gợi ý vẫn ghi `h` cho mức thành thạo và Xem lại bài.
- **Chữa bài (từ 18y):** hết bài, mỗi câu sai được chữa từng bước (`fixFlow`: chỗ sai, cách làm, từng bước, "Con hiểu rồi"); chữa xong mới hiện nút Làm lại / Nhận sao / Tiếp tục.
- **Lời nhận xét (từ 18y):** không khen quá. Đúng hết: nhắc giữ cẩn thận; khá: chỉ số câu sai; trung bình: khích lệ; sai nhiều: nhắc nhẹ và khích lệ. Chỉ ra lỗi cụ thể (`errWhy`: quên nhớ, nhớ thừa, quên mượn, quên trả 1, nhầm cộng/trừ, nhầm nhân/cộng, tìm số làm ngược, lệch 1).
- **Giấy nháp** (`scratch(box,q)`): đề có ⬜ vẫn có Đặt tính; đề nhiều phép tính (vd 9 + 9 + 9, gấp khúc 3 đoạn) tách Phép tính 1, Phép tính 2, kết quả phép trước tự điền vào phép sau; hàng kết quả đúng số ô; phép tính có sẵn trong đề có nút đổi cộng ↔ trừ, mặc định cộng; **bài toán có lời văn** (nhiều hơn/ít hơn...) KHÔNG điền sẵn dấu: hiện 2 số với dấu ?, bé tự chọn bằng 2 nút "＋ Cộng" / "− Trừ" rồi mới gõ được kết quả (từ 18z). Nháp lưu trong nhật ký (`e.c`), nét vẽ tay chỉ lưu máy bé.
- Giờ học: nhắc 30 phút, khoá 45 phút/ngày (bố mẹ chỉnh). Khi đang khoá chỉ đọc lời màn khoá, không đọc lời chào mở đầu.
- Huy hiệu theo điểm thang 10 (Giỏi 7–8, Xuất sắc 9–10). Mức thành thạo: 3 đúng liền = thạo, 2 sai liền = cần hỗ trợ.
- **Ôn tập cách quãng (từ 19b):** mỗi dạng/từ có hộp `b` + ngày hẹn `d` trong `shushi_mst`; đúng ngay lên 1 hộp, có gợi ý giữ hộp, sai về hộp 0; hẹn ôn 0/1/2/4/7/14/30 ngày (`M_IV`). Bài Ôn tập (Toán, Anh, Việt) chọn qua `mSet`: dạng hay sai hỏi 2 lần (tối đa 1/4 bài, không liền nhau), dạng đã thạo chưa đến hẹn không hiện.
- **Quay lại giữa bài (từ 19b):** đã trả lời ít nhất 1 câu mà chưa nhận sao thì hỏi "Con dừng bài đang làm?" (`askLeave`, cờ `QZ`).
- **Nút bấm ≥ 48px** (từ 19b); ô nhớ và quả cân giữ kích thước nhìn, nới vùng chạm bằng `::after`.
- **Mã gia đình (từ 19b):** mã mới 10 chữ số ngẫu nhiên (crypto), mã 6 số cũ vẫn dùng; Apps Script cần bản v3 (nhận 10 số), app tự lùi về mã 6 số nếu máy chủ chưa nhận.
- Góc bố mẹ có mật khẩu (lưu từng máy); Xem lại bài theo ngày; đồng bộ bằng mã gia đình 6 số.
- Giọng: Anh ghi sẵn `audio/en`, Việt ghi sẵn `audio/vi` (lời khen, hướng dẫn trò chơi); trò chơi tự đọc đề.
- Kiểm thử: `tests/e2e.js` (bot bấm `#qNext, #fxStep, #fxGot, #fxOk, #fin, ...`). Đổi id nút thì sửa bot.

## Các lần sửa
### 2026-12-18 · bản 2026-12-19b
- Ôn tập thông minh: lịch ôn cách quãng theo hộp (dạng hay sai hiện lại nhiều hơn, dạng đã nhớ thưa dần 1→30 ngày); Góc bố mẹ hiện số phần "Đến hẹn ôn hôm nay".
- Bấm "← Quay lại" giữa bài luyện/thử thách/ôn tập/bài Anh–Việt hỏi trước khi dừng; đề kiểm tra hỏi cả ở màn kết quả chưa nhận sao.
- Nút nhóm, tab nháp, nút bước, nút xem lại bài, tờ tiền, tiêu đề chủ đề lên 48px; ô nhớ và quả cân nới vùng chạm.
- Mã đồng bộ mới 10 chữ số, khó dò hơn; kèm Code-v3.gs (Apps Script).
- Lời khen sau chặng Toán/Tiếng Việt: kiểm lại, đã là tiếng Việt từ trước (không sửa).

### 2026-12-18 · bản 2026-12-19a
- Đề Toán gom theo cấp (trường `lv` trong toan.json): mục "📝 Kiểm tra và đề thi" chia 8 cấp (số đến 100 · qua 10 · có nhớ phạm vi 100 · đo lường/hình/thời gian · ôn cuối HK1 · nâng cao · nhân chia · toán tư duy). Bài không có `lv` vẫn hiện như cũ.
- Thêm 12 đề mới t37–t48 (đề 10 điểm t43 cộng trừ có nhớ) và bài học "Toán tư duy" t49 (Thử thách thêm).
- 4 dạng Toán mới: `quy-luat-hinh` (3 hình tam giác/vuông, số ở đỉnh và ở giữa, 2 hình mẫu chỉ khớp đúng một quy luật, tìm số ở hình 3), `day-so`, `can-hinh` (hình quả thay số), `dien-dau` (điền + / -).
- Nhật ký câu trả lời dùng `q.lq` nếu có (đề có hình lưu lại số liệu để Xem lại bài đọc được).
- Quy tắc: đề tư duy không có Đặt tính (chỉ Vẽ tay); đề mới thêm `lv` để vào đúng cấp.

### 2026-12-17 · bản 2026-12-18z
- Giấy nháp bài toán có lời văn: bỏ dấu + điền sẵn (lộ cách làm); bé tự chọn phép cộng hay trừ bằng 2 nút to, chưa chọn thì chưa gõ được số.

### 2026-12-17 · bản 2026-12-18y
- Giấy nháp: đề gấp khúc (vd 9 cm, 9 cm, 9 cm) tách thành Phép tính 1, Phép tính 2; chuỗi "Tính: a + b + c" cũng tách; lời giải gấp khúc ghi 2 phép tính.
- Giấy nháp: nút đổi cộng ↔ trừ ở mọi phép, mặc định cộng (trước chỉ có ở đề lời văn và mặc định "?").
- Chữa bài bắt buộc từng câu sai ở cuối bài kiểm tra / đề 10 điểm / luyện tập; nút quay lại, sang bài khác ẩn đến khi chữa xong.
- Lời nhận xét theo mức điểm + chỉ lỗi cụ thể (quên nhớ...).
- Gợi ý không trừ điểm, tối đa 10% (làm tròn lên); bỏ tự gợi ý sau 60 giây.
- Màn khoá giờ học: không đọc lời chào "hôm nay con có bài..." khi đang khoá.

### Trước 17/12/2026 (tóm tắt)
- 18w: mọi trò chơi tự đọc đề, 156 câu giọng Việt ghi sẵn. 18x: Chrome trên Windows thiếu giọng Việt thì hiện nút Mở bằng Edge.
- 18b–18v: vòng cải tiến 1–2, Toán nhân chia HK2, Tiếng Việt theo tuần, trò chơi + bản đồ đảo + Góc trò chơi, Xem lại bài, mức thành thạo, kiểm tra đầu vào, giờ học + huy hiệu, mật khẩu bố mẹ, mã số đồng bộ, giọng khen, ngón tay chỉ nút.
