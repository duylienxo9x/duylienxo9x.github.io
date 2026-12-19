# Giai đoạn 2 – Đặc tả schema V2 và cổng migration an toàn

Trạng thái: **đặc tả + mô hình hợp đồng kiểm thử**, chưa phải migration production.
Nhánh: \`phase2/sync-data-foundation\`.

## Nguyên tắc bất biến

1. Không sửa hoặc xóa bất kỳ khóa \`shushi_*\` nào trong giai đoạn shadow.
2. Không copy \`cb_may\`, \`cb_g\`, \`cb_ms\`, \`cb_mt\`, \`cb_snap\`, \`cb_ak\` sang thiết bị khác.
3. Không parse rồi serialize lại JSON legacy trong bước lập manifest; dữ liệu hỏng phải giữ nguyên byte/chuỗi gốc.
4. Nếu khóa V2 đã tồn tại, không ghi đè. Schema lạ hoặc JSON hỏng phải dừng migration và báo lỗi rõ ràng.
5. Không tự động chuyển trạng thái từ prepared sang committed. Chỉ được commit sau backup, kiểm tra checksum, đối chiếu dữ liệu và phê duyệt riêng.
6. Thay đổi trong tài liệu/mô hình kiểm thử không được import vào app đang phục vụ người học.

## Schema mục tiêu

| Kho | Phạm vi | Ghi chú |
|---|---|---|
| \`cb_meta\` | schema, migration state, danh sách nguồn/checksum, generation metadata | Không chứa bí mật quản trị hoặc định danh máy khác |
| \`cb_px\` | tiến độ, sao, điểm, lịch sử hoàn thành | Cần adapter tương thích khóa cũ |
| \`cb_kn\` | bằng chứng theo kỹ năng, sự kiện học tập | Sự kiện có ID ổn định; không suy ra năng lực chỉ từ phút |
| \`cb_tm\` | phiên học theo máy–ngày–môn | Mỗi phiên có session/event ID; retry cùng ID không cộng lần hai |

## Bước shadow đầu tiên

Mô hình \`data-v2-model.js\` chỉ chạy trong Node test. Nó tạo manifest tham chiếu các khóa legacy và SHA-256 của chuỗi gốc, không di chuyển nội dung. Đây là bước kiểm chứng mapping và tính lặp an toàn, chưa phải data migration thật.

### Quy tắc phút học

- Một phiên học là một event bất biến: \`id, deviceId, date, subject, minutes\`.
- Máy chủ dedupe theo \`id\`; cùng ID + cùng payload là retry hợp lệ, cùng ID + payload khác là xung đột cần báo.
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

Chạy \`node tests/v2/cong-cu/data-v2-test.js\`. Bộ test chỉ dùng fixture giả \`F0–F10\`. CI cần chạy cùng nhóm test hiện có.
