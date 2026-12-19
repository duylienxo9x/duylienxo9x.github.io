# Nền tảng bảo vệ dữ liệu – hiện trạng và đồng bộ

Ngày 19/12/2026. Đây là workstream bảo vệ dữ liệu trong lộ trình V2, không phải Giai đoạn 2 (Nội dung giáo dục) của backlog tổng thể. Nhánh làm việc: `phase2/sync-data-foundation`.
Phạm vi: chỉ kiểm tra mã nguồn và kiểm thử bằng dữ liệu giả lập. **Không ghi dữ liệu học thật, không thay đổi Apps Script production, không triển khai lên `main`.**

## 1. Mục tiêu

Bảo đảm dữ liệu học tập của Cú Bông được bảo toàn, đồng bộ đúng giữa nhiều thiết bị, xử lý được offline và xung đột; không làm hồi sinh dữ liệu đã xóa hoặc ghi đè dữ liệu mới bằng dữ liệu cũ.

Giữ nguyên HTML/JS thuần + JSON + PWA + Apps Script; không thêm framework, dịch vụ trả phí hoặc AI. Chất lượng giáo dục là mục tiêu sản phẩm; thay đổi dữ liệu chỉ phục vụ mục tiêu đó.

## 2. Hiện trạng đã đối chiếu trên `main`

### 2.1 Lưu trữ trên trình duyệt

- Các dữ liệu cốt lõi vẫn nằm trong `localStorage`, thông qua lớp `CB`: tiến độ `shushi_en_v1`, điểm/lịch sử `shushi_scores`/`shushi_hist`, nhật ký `shushi_log`/`shushi_alog`, mức thành thạo `shushi_mst`, nháp `shushi_scr`, cấu hình và các khóa `shushi_*` khác.
- Lớp `CB` đã có bảo vệ JSON hỏng và báo lỗi ghi, được bổ sung ở Giai đoạn 1.
- Chưa thấy migration dữ liệu tổng thể có phiên bản; chưa thấy IndexedDB `cubong-saoluu` được dùng làm kho snapshot/backup tự động.
- Bản sao lưu tải tệp hiện tại là schema 1. Kiến trúc đã thống nhất trước đó yêu cầu schema 2 + SHA-256 và giữ 7 snapshot trong IndexedDB `cubong-saoluu`.

### 2.2 Đồng bộ hiện tại

- Client đã có một phần giao thức v4: thế hệ dữ liệu `g/cb_g`, mức thành thạo `m/cb_mt`, cursor máy chủ `ms/cb_ms`, cài đặt chung `x`, thao tác reset/rotate và tương thích một phần với máy chủ v3.
- Bộ kiểm thử `tests/v2/cong-cu/sync-v4.js` chạy app với dữ liệu giả và máy chủ giả lập từ `gs-v4.js`; CHANGELOG ghi nhận 20/20 ca đạt ở lần kiểm thử trước.
- CHANGELOG ghi nhận Apps Script thật Code-v4 đã được triển khai thành phiên bản 5 vào 19/12/2026. Đây là ghi chú trong repo, chưa phải bằng chứng độc lập rằng deployment hiện tại còn đúng phiên bản hoặc dữ liệu production đã được backup.
- Nhật ký thô được thiết kế giữ 8 ngày; hàng đợi cục bộ `shushi_log` tối đa khoảng 1.500 bản ghi, mỗi lượt gửi tối đa 120.
- Chưa thấy mô hình phút học theo môn có tính lũy đẳng. `shushi_mins` và `x.mins` hiện không thay thế được sổ phút theo máy–ngày–môn.
- Chưa thấy các kho dữ liệu đích `cb_meta/cb_px/cb_kn/cb_tm` được triển khai đầy đủ.

### 2.3 Rủi ro cần kiểm thử lại

1. Đồng bộ đồng thời từ hai máy và gửi lặp sau khi mất mạng.
2. Ghi nhận phút học bị cộng trùng hoặc thiếu khi gửi lại, đổi ngày, đổi múi giờ, mở hai thiết bị.
3. Xóa tiến độ, máy cũ chưa cập nhật và máy mới đồng bộ xen kẽ.
4. Cursor `m/cb_mt` khi có hơn 400 kỹ năng hoặc nhiều bản ghi cùng mốc thời gian.
5. Hàng đợi nhật ký khi máy chủ từ chối một phần, hết dung lượng hoặc phản hồi không đầy đủ.
6. Mức thành thạo và lịch ôn khi hai máy cập nhật cùng một kỹ năng.
7. Đổi mã gia đình, thu hồi mã cũ, phân quyền và quyền đọc nhật ký.
8. Service worker không được cache phản hồi riêng tư từ Apps Script.

## 3. Kiến trúc đích đã thống nhất

- `cb_meta`: phiên bản schema, trạng thái migration, thiết bị/đồng bộ và metadata cần thiết.
- `cb_px`: tiến độ, sao và trạng thái hoàn thành theo mô hình có phiên bản/thế hệ; tương thích ngược trong giai đoạn chuyển tiếp.
- `cb_kn`: bằng chứng học tập theo khóa kỹ năng, có định danh sự kiện để chống trùng.
- `cb_tm`: thời gian học theo **máy – ngày – môn**, dùng phép ghi/merge lũy đẳng (không cộng lại cùng một gói khi retry).
- Giữ dual-write/adapter với các khóa `shushi_*` trong thời gian chuyển tiếp; không xóa khóa cũ ngay.
- IndexedDB `cubong-saoluu` giữ 7 snapshot. Tệp backup schema 2 có SHA-256; không chép mã định danh máy `cb_may` sang thiết bị khác.
- Generation do máy chủ cấp là hàng rào chống máy cũ làm hồi sinh tiến độ đã xóa. Tombstone/xóa phải có phạm vi, thời điểm và quy tắc xử lý thiết bị offline rõ ràng.
- Nhật ký thô giữ 8 ngày theo quyết định đã chốt; dữ liệu tổng hợp và bằng chứng cần chính sách retention riêng, không tự ý kéo dài thời hạn nhật ký thô.

## 4. Trình tự triển khai và cổng kiểm soát

1. **Baseline**: kiểm thử đồng bộ hiện có trên CI; ghi lại lỗi và hành vi hiện tại.
2. **G1 – An toàn trước migration**: xác minh backup đầy đủ, thử khôi phục độc lập trên bộ dữ liệu giả; chưa migration dữ liệu thật.
3. **G2a – Schema/adapter**: đặc tả schema, mapping khóa cũ–mới, migration idempotent và dual-write; kiểm tra không sửa/xóa khóa cũ.
4. **G2 – Migration thử**: chạy trên F0–F10 và bộ dữ liệu lớn/JSON hỏng/quota; chạy lại migration nhiều lần không đổi kết quả.
5. **G3/G4 – Đồng bộ thử**: kiểm thử 2–3 máy, offline/retry, xóa/tombstone, minutes/evidence idempotency, máy cũ–mới.
6. **G8 – Apps Script thật**: chỉ thực hiện sau khi có dự án Apps Script thử riêng, backup máy chủ, bằng chứng kiểm thử và được chủ dự án phê duyệt rõ ràng. Không sửa deployment production ở bước hiện tại.
7. **Pilot nhỏ**: chỉ dữ liệu giả hoặc nhóm thử đã được phê duyệt; không mở rộng trước khi đạt tiêu chí.
8. **Shadow 14 ngày**: chạy đánh giá song song, chưa dùng kết quả để điều khiển bài học; thiếu bằng chứng phải hiển thị “Chưa đủ dữ liệu”.
9. **Mở đánh giá và Dashboard**: chỉ sau khi dữ liệu đủ, đối chiếu đúng và chủ dự án duyệt.

## 5. Điều kiện nghiệm thu P0

- Migration không mất sao, điểm, lịch ôn, mức thành thạo, nhật ký và nháp; chạy lại không nhân đôi.
- Bản cũ vẫn đọc được dữ liệu sau migration hoặc có đường rollback đã diễn tập; giữ khóa cũ ít nhất hai phiên bản.
- Hai máy học đồng thời: sao/tiến độ hợp nhất đúng; mức thành thạo theo từng kỹ năng không mất bằng chứng.
- Gửi lặp cùng một event hoặc cùng một gói phút không làm tăng dữ liệu lần hai.
- Xóa trên một máy không bị máy offline/cũ làm hồi sinh dữ liệu đã xóa.
- Mất mạng không làm mất hàng đợi; có mạng lại gửi đủ, không trùng; lỗi máy chủ không xóa hàng đợi.
- Mọi ca kiểm thử chạy trên origin riêng và dữ liệu giả; không dùng localStorage của website thật.
- Không merge/deploy production khi chưa đạt các cổng phê duyệt nêu trên.

## 6. Phạm vi nhánh này

- Thêm kiểm thử đồng bộ v4 hiện có vào GitHub Actions để có baseline tái lập.
- Lưu biên bản kiểm tra hiện trạng và các điểm cần giải quyết.
- Không thay đổi `index.html`, `sw.js`, khóa dữ liệu, Apps Script production hoặc dữ liệu người học trong commit nền tảng này.
