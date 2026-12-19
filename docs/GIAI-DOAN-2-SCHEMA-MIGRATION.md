# Schema V2 và cổng migration an toàn

Trạng thái: **đặc tả + mô hình hợp đồng kiểm thử**, chưa phải migration production. Đây là phần nền tảng bảo vệ dữ liệu; Giai đoạn 2 của roadmap tổng thể là nâng chất lượng giáo dục.
Nhánh: `phase2/sync-data-foundation`.

## Nguyên tắc bất biến

1. Không sửa hoặc xóa bất kỳ khóa `shushi_*` nào trong giai đoạn shadow.
2. Không copy `cb_may`, `cb_g`, `cb_ms`, `cb_mt`, `cb_snap`, `cb_ak` sang thiết bị khác.
3. Không parse rồi serialize lại JSON legacy trong bước lập manifest; dữ liệu hỏng phải giữ nguyên byte/chuỗi gốc.
4. Nếu khóa V2 đã tồn tại, không ghi đè. Schema lạ hoặc JSON hỏng phải dừng migration và báo lỗi rõ ràng.
5. Không tự động chuyển trạng thái từ prepared sang committed. Chỉ được commit sau backup, kiểm tra checksum, đối chiếu dữ liệu và phê duyệt riêng.
6. Thay đổi trong tài liệu/mô hình kiểm thử không được import vào app đang phục vụ người học.

## Schema mục tiêu

| Kho | Phạm vi | Ghi chú |
|---|---|---|
| `cb_meta` | schema, migration state, danh sách nguồn/checksum, generation metadata | Không chứa bí mật quản trị hoặc định danh máy khác |
| `cb_px` | tiến độ, sao, điểm, lịch sử hoàn thành | Cần adapter tương thích khóa cũ |
| `cb_kn` | bằng chứng theo kỹ năng, sự kiện học tập | Sự kiện có ID ổn định; không suy ra năng lực chỉ từ phút |
| `cb_tm` | phiên học theo máy–ngày–môn | Mỗi phiên có session/event ID; retry cùng ID không cộng lần hai |

## Bước shadow đầu tiên

Mô hình `data-v2-model.js` chỉ chạy trong Node test. Nó tạo manifest tham chiếu các khóa legacy và SHA-256 của chuỗi gốc, không di chuyển nội dung. Đây là bước kiểm chứng mapping và tính lặp an toàn, chưa phải data migration thật.

### Quy tắc phút học

- Một phiên học là một event bất biến: `id, deviceId, date, subject, minutes`.
- Máy chủ dedupe theo `id`; cùng ID + cùng payload là retry hợp lệ, cùng ID + payload khác là xung đột cần báo.
- Tổng phút được tính từ tập event duy nhất, phân chiều theo máy–ngày–môn.
- Không dùng phép cộng trực tiếp một gói tổng phút mỗi lần đồng bộ.

### Quy tắc xóa và generation

- Tombstone ghi khóa và generation xóa.
- Trong cùng generation, tombstone thắng bản ghi tiến độ cũ, kể cả bản ghi có revision lớn do đồng hồ máy sai.
- Bản ghi thuộc generation cũ không được nhập vào generation hiện hành.
- Chỉ generation mới do máy chủ cấp mới cho phép tạo lại dữ liệu sau một lần reset được xác nhận.

### Quy tắc xung đột

- Event evidence: hợp nhất theo ID, không theo timestamp đơn thuần.
- Tiến độ cùng generation: dùng revision logic; timestamp máy chỉ là thông tin phụ.
- Mastery/schedule phải được tính từ evidence đã hợp nhất hoặc có quy tắc merge riêng; không lấy “máy có timestamp lớn nhất” làm chân lý.
- Payload cùng ID nhưng khác nội dung phải vào vùng xung đột, không âm thầm chọn một bên.

## Các cổng tiếp theo

- **G2a – Schema/adapter:** hoàn thiện mapping tất cả khóa, bao gồm cấu hình/nháp/huy hiệu và các khóa chưa phân loại; review kích thước và quota.
- **G2b – Migration harness:** test F0–F10, JSON hỏng, khóa V2 có sẵn, quota giả lập, chạy lặp và rollback.
- **G3 – Sync model:** event dedupe, minutes ledger, 2–3 thiết bị, offline/retry, generation/tombstone.
- **G4 – Browser integration:** chỉ sau khi adapter có review; chạy origin test riêng, không đụng localStorage website thật.
- **G8 – Apps Script:** cần project test riêng và backup deployment/dữ liệu máy chủ. Chưa được chạm production trong PR này.
- **Pilot/shadow 14 ngày:** không đưa dữ liệu shadow vào đánh giá học tập; nếu thiếu bằng chứng hiển thị “Chưa đủ dữ liệu”.

## Kết quả kiểm thử

Chạy `node tests/v2/cong-cu/data-v2-test.js`. Bộ test chỉ dùng fixture giả `F0–F10`. CI cần chạy cùng nhóm test hiện có.


## Phát hiện khi rà soát mã đồng bộ hiện có (cần xử lý trước tích hợp)

Đối chiếu `tests/v2/cong-cu/gs-v4.js` cho thấy các điểm chưa đủ an toàn để coi là đồng bộ V2 hoàn chỉnh:

- Mức thành thạo đang so sánh thời gian client `e[1]` để chọn bản mới hơn; `e[4]` là thời điểm server nhận nhưng chưa dùng làm quy tắc conflict. Máy có đồng hồ lệch có thể thắng sai. V2 phải dùng revision logic/server sequencing hoặc giữ cả hai evidence và tính lại.
- Nhật ký server dedupe theo `timestamp + unit`, chưa có event ID bền vững; hai sự kiện hợp lệ trùng mili-giây/cùng unit có thể bị gộp.
- Giao thức hiện tại không có ledger phút học theo session ID. Không được diễn giải `shushi_mins` là số phút đã đồng bộ idempotent.
- Bản server test hiện tại dùng Script Properties và mô phỏng quota; chưa có bản Apps Script production source trong repo để chứng minh deployment đang chạy đúng nội dung. Ghi chú CHANGELOG không thay thế bằng chứng deployment.
- Test model V2 chủ động báo xung đột khi hai payload cùng revision khác nhau, thay vì chọn theo thứ tự nhận. Đây là hợp đồng mong muốn, chưa phải hành vi của app/server hiện tại.

Các điểm trên là **blocker trước khi bật V2**, không phải lý do để chỉnh trực tiếp server production trong PR hiện tại.


## Mapping khóa legacy đã rà soát trên `index.html` (main)

Danh sách hiện diện: 32 tên/nhóm khóa. Manifest chỉ chứa hash + độ dài, không sao chép giá trị.

| Nhóm V2 | Khóa legacy |
|---|---|
| `cb_px` – tiến độ/phần thưởng | `shushi_en_v1`, `shushi_scores`, `shushi_hist`, `shushi_dst`, `shushi_bdg`, `shushi_bdgw`, `shushi_fun`, `shushi_funs` |
| `cb_kn` – bằng chứng/kỹ năng | `shushi_mst`, `shushi_alog`, `shushi_err` |
| `cb_tm` – thời gian | `shushi_mins` (chỉ là tổng hợp legacy; không phải ledger idempotent) |
| Chưa phân loại, phải giữ nguyên | `shushi_log`, `shushi_scr`, `shushi_plan`, `shushi_place`, `shushi_amic`, `shushi_anx`, `shushi_fg`, `shushi_prz`, `shushi_rec`, `shushi_inst_x`, `shushi_sub`, `shushi_engrp`, `shushi_v_*`, `shushi_synct` |
| Loại khỏi manifest vì riêng tư/định danh | `shushi_fam`, `shushi_pw`, `shushi_role`, `shushi_name`, `shushi_name_t` |

Các khóa `cb_*` mang tính thiết bị, cursor, generation hoặc quyền quản trị cũng không được đưa vào manifest legacy. Danh sách trên phải được rà soát lại nếu thêm khóa mới trong app. Nhóm “chưa phân loại” không có nghĩa là được phép bỏ; adapter tương lai phải giữ nguyên và có quyết định rõ ràng trước khi thay đổi.


## Đối chiếu luồng dữ liệu thực tế trong client hiện tại

- `CB.keys()` liệt kê các khóa trong localStorage; lớp `CB` đọc/ghi chuỗi, còn `LS/LW` parse/serialize JSON. Adapter tương lai phải đi qua lớp này, không gọi localStorage trực tiếp ngoài `CB`.
- `shushi_x` là túi cấu hình dùng chung, có cả kế hoạch học và `mins`; không được chuyển nguyên túi này thành dữ liệu tiến độ. Phải tách cấu hình khỏi sổ thời gian trong migration thực tế.
- `shushi_plan` là kế hoạch trong ngày; `shushi_place` là dữ liệu kiểm tra đầu vào; `shushi_scr` là nét vẽ nháp; `shushi_v_*` là lựa chọn giọng đọc. Hiện tạm để nhóm chưa phân loại và giữ nguyên.
- `shushi_log` và `shushi_alog` có dữ liệu câu trả lời tương tự, nhưng được dùng cho hàng đợi gửi và lịch sử xem lại. Không được gộp/xóa một khóa chỉ vì nội dung trông giống nhau.
- `shushi_mins` là bộ đếm cục bộ theo ngày; client đồng bộ thêm `x.mins` và lấy giá trị lớn hơn giữa local/shared. Cách này chưa phải phép cộng hợp nhất nhiều thiết bị: hai máy cùng học có thể làm thiếu phút. V2 cần session ledger, không được migration bằng cách cộng hai tổng cũ.
- `payload()` gửi tối đa 120 bản ghi nhật ký mỗi lượt; server v4 hiện dedupe nhật ký bằng timestamp + unit, chưa có event ID. Đây là lý do V2 cần ID sự kiện ổn định.
- Client gửi tối đa 400 mục mastery mỗi lượt; server chia 8 ngăn. Client và server hiện vẫn dùng timestamp client để quyết định mục mastery nào thắng. V2 cần xử lý conflict không dựa vào đồng hồ máy.

Những điểm này cần được đưa vào test harness trước khi viết adapter production. Không dùng dữ liệu học thật để suy đoán lại hoặc tự động cộng bù thời gian đã học.


## Mô phỏng ghi shadow và rollback

Bộ test có `commitShadowMigration(Map)` để mô phỏng việc ghi các manifest vào storage:
- Chỉ tạo khóa V2 còn thiếu; không ghi đè khóa đã tồn tại.
- Đọc lại giá trị sau ghi để xác minh.
- Khi giả lập quota/lỗi ghi giữa chừng, khôi phục toàn bộ Map về snapshot trước thao tác.
- Chạy lại không ghi thêm và không đổi dữ liệu legacy.

Đây là kiểm thử logic giao dịch trong bộ nhớ Node, chưa chứng minh hành vi quota của trình duyệt thật. Trước khi bật migration trên browser phải bổ sung test Playwright trên origin riêng, bao gồm quota thật, IndexedDB, reload/crash và backup restore.


## Browser harness – cổng kiểm thử kế tiếp

Đã bổ sung adapter **test-only** và bộ Playwright chạy trên origin localhost cô lập, không import vào `index.html`:
- Lập manifest SHA-256 trong Web Crypto; loại trừ khóa riêng tư và định danh/cursor thiết bị.
- Chụp toàn bộ localStorage nguyên chuỗi vào IndexedDB `cubong-saoluu`, giữ tối đa 7 snapshot; thử restore và đối chiếu.
- Chạy shadow migration: snapshot trước, chỉ tạo manifest còn thiếu, xác minh ghi và không sửa khóa legacy.
- Giả lập lỗi ghi giữa chừng để kiểm tra rollback; khóa V2 JSON hỏng phải dừng.

Bộ kiểm thử `data-v2-browser-test.js` có 7 ca. Đây vẫn là harness thử nghiệm; chưa được import vào ứng dụng thật, chưa chứng minh quota thật trên mọi trình duyệt và chưa thay thế backup/export hiện có. Chỉ coi cổng này đạt sau khi GitHub Actions chạy xanh.
