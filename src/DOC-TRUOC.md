# Mã nguồn app Cú Bông

App chạy một file `index.html`. File đó được **ghép từ các phần trong thư mục này**, theo thứ tự tên file.

## Khi sửa
1. Sửa file trong `src/`, không sửa `index.html`.
2. `node cong-cu/ghep.js` để ghép lại (báo ngay nếu lỗi cú pháp, tự đổi `VER` trong `sw.js`).
3. Lên bản mới: chỉ đổi `APPV` trong `10-nen-tang-luu-tru.js` rồi ghép.
4. Đẩy cả `src/`, `index.html`, `sw.js`. GitHub tự kiểm tra ba phần này khớp nhau.

Lỡ sửa thẳng `index.html` (ví dụ nhờ công cụ khác): chạy `node cong-cu/ghep.js --tach` để đưa phần sửa về `src/`. Khi ghép nhánh mà `index.html` bị xung đột: giải quyết trong `src/` rồi ghép lại, đừng sửa tay `index.html`.

Dòng đầu mỗi file là mốc cắt cho `--tach`: giữ nguyên. Các file `.js` dùng chung một khối `{ ... }` nên thấy hàm và biến của nhau; `const`/`let` dùng ngay lúc mở app phải nằm ở file đứng trước.

## Muốn sửa gì thì mở file nào
| Việc | File |
|---|---|
| Thêm, bỏ trò chơi | `20-tro-choi.js`, danh sách `FUN` |
| Thêm, bỏ nút bật/tắt trong Thiết lập | `69-bo-me-thiet-lap.js`, danh sách `CONG_TAC` |
| Dạng câu hỏi Toán | `30`, `33`, `34` (sinh câu), `35` (tự gõ), `32` (gợi ý, lời giải) |
| Chữa bài, nhận xét | `36-chua-bai-nhan-xet.js` |
| Màn làm đề, làm từng câu | `37`, `38` |
| App chấm câu tự luận | `39-cham-tu-luan.js` (cách chấm), `65` (`es*`: lưu, thẻ bố mẹ xem) |
| Màn chuẩn bị trước đề (`chuanBi`) | `37-lam-de-kiem-tra.js` |
| Đề đang làm dở, hỏi "để mai làm" | `74-lam-tiep-de.js` |
| Tiếng Việt, Tiếng Anh | `40`, `13` và `41` |
| Con đọc to (ghi âm), Cú Bông hỏi con trả lời (`ASK`) | `42-doc-to-tra-loi.js` |
| Bài hôm nay, lịch ôn thi | `52`, `66` |
| Mức thành thạo | `53-muc-thanh-thao.js` |
| Góc bố mẹ: Tổng quan / Giao bài / Tạo đề / Thiết lập | `62` / `65`, `67` / `51`, `68` / `69` |
| Đồng bộ, mã gia đình, sao lưu | `55`, `64` |
| Kiểm tra tháng, Báo cáo tuần | `72-do-tien-bo.js` |
| Giờ học, huy hiệu | `71-gio-hoc-huy-hieu.js` |
| Tính nhẩm từng phép, nghỉ Tết, nhật ký lỗi của app | `73-nham-tet-suc-khoe.js` |
| Màu sắc, cỡ chữ | các file `css` 01–07 |

Nội dung bài học nằm ở `toan.json`, `tiengviet.json`, `units.json`, `de-hk1.json`, không ở đây.
