# Lộ trình Cú Bông V2 – theo thứ tự đã chốt

Ngày cập nhật: 19/12/2026. Nguồn gốc: Báo cáo kiểm toán V2 và CHANGELOG trên nhánh main.

## Nguyên tắc thứ tự

**Bảo vệ dữ liệu → Chất lượng giáo dục → Đánh giá năng lực → Góc bố mẹ → Kiểm thử toàn diện.**

Không làm dashboard/đánh giá trước khi dữ liệu đầu vào đủ tin cậy. Không đưa nội dung mới cho bé khi chưa có kiểm tra chất lượng và trạng thái duyệt. Không triển khai migration hoặc Apps Script production nếu chưa có backup, test project và cổng phê duyệt.

## Tiến độ hiện tại

| Giai đoạn | Trọng tâm | Trạng thái |
|---|---|---|
| 1. Bảo vệ dữ liệu | localStorage an toàn, backup/restore, migration, sync, xóa/thu hồi, Service Worker | PR #4 nháp; 17/17 ca model đạt; browser/app integration còn thiếu |
| 2. Chất lượng giáo dục | Ma trận kiến thức; Toán tự nhập/4 cấp; Tiếng Việt đọc hiểu/chính tả/luyện từ câu; Tiếng Anh nghe-nói | PR #5 nháp; 18/18 ca pilot/matrix đạt; nội dung mới chưa phát hành |
| 3. Đánh giá năng lực | Evidence theo kỹ năng; 4 trạng thái; tách “đã làm” và “đã nắm vững”; cá nhân hóa ôn tập | Chưa bật chính thức |
| 4. Góc bố mẹ | Tóm tắt, dashboard tuần, giải thích dữ liệu, quản lý thiết bị/mã gia đình, sao lưu | Đã có bản đầu/V2; cần hoàn thiện UX và độ tin cậy dữ liệu |
| 5. Kiểm thử toàn diện | Regression, migration, 2–3 thiết bị, offline/retry, restore, mobile thật, kiểm nội dung | Đang xây dựng nền test |

### Giai đoạn 1 – Bảo vệ dữ liệu (đang hoàn thiện)

Đã có:
- Lớp CB bảo vệ JSON hỏng và báo lỗi ghi; test S1.
- Backup/restore schema 1 có SHA-256, tự backup trước restore, kiểm tra ghi và rollback khi sai; TC-SL.
- CI chạy Stage 1 safety và đồng bộ v4 giả lập.
- Nhánh riêng PR #4 đang bổ sung schema/migration contract, event dedupe, minutes ledger model, generation/tombstone. CI mới nhất đạt 17/17 ca model; chưa có browser migration hoặc Apps Script test deployment.

Còn phải hoàn thiện:
1. Browser adapter/migration thật nhưng ban đầu chỉ shadow; không xóa khóa cũ.
2. IndexedDB snapshot 7 bản và export schema 2; kiểm tra restore độc lập.
3. Đồng bộ nhiều máy: event ID, minutes theo session/device/date/subject, xử lý conflict không dựa vào đồng hồ máy, tombstone và generation.
4. Apps Script test deployment riêng; xử lý quota, retention, quyền đọc/ghi, revoke mã gia đình và log.
5. Service Worker không cache phản hồi riêng tư Apps Script.
6. Pilot dữ liệu giả/nhóm thử được phê duyệt; rollback đã diễn tập.

### Giai đoạn 2 – Chất lượng giáo dục

Ưu tiên làm theo kỹ năng, không chạy theo số lượng màn chơi:
- Toán: ma trận kiến thức HK1 + CĐ8; gắn 44 dạng hiện có vào kỹ năng; bổ sung tự nhập số cho dạng tính; 4 cấp độ cho dạng cốt lõi; rà biến thể và tính thực tế của đề.
- Tiếng Việt: mở rộng đọc hiểu, luyện từ và câu, chính tả có giải thích; viết câu theo tranh với phản hồi hỗ trợ chứ không chấm đúng/sai tuyệt đối; bổ sung tuần còn thiếu.
- Tiếng Anh: đổi phản hồi micro để không nhầm nhận diện giọng nói với chấm phát âm; hội thoại ngắn, nghe theo tình huống và ôn theo nhóm Unit.
- Nội dung mới phải có nguồn/chủ điểm, đáp án/giải thích được kiểm tra, có trạng thái nháp và chỉ hiện cho bé sau khi được duyệt.

Đã có pilot trên main theo CHANGELOG: Toán cộng có nhớ 4 cấp; Tiếng Việt ng/ngh và 2 bài đọc hiểu. PR #5 bổ sung 18/18 ca kiểm thử, ma trận nháp 14 nhóm kỹ năng và sửa metadata t10 trên nhánh; chưa merge. Cần thẩm định độ phù hợp lớp 2, độ khó, chất lượng câu hỏi và mở rộng theo kế hoạch.

### Giai đoạn 3 – Đánh giá năng lực

- Xây danh mục kỹ năng thống nhất 3 môn; mỗi hoạt động ghi evidence: kỹ năng, dạng/cấp, đúng sai, gợi ý, kiểu trả lời, biến thể, ngày và event ID.
- Có 4 trạng thái: Chưa nắm vững / Đang hình thành / Đã thành thạo / Cần ôn lại.
- Không kết luận “thành thạo” từ một buổi, câu trắc nghiệm đoán được, hoặc chỉ dựa trên phút học.
- Tách trạng thái “đã hoàn thành hoạt động” khỏi “đã đạt yêu cầu”.
- Không thu hồi sao cũ đã có; không làm trẻ bị phạt khi nghỉ học.
- Chỉ bật đánh giá chính thức sau khi có đủ evidence và kiểm thử theo tiêu chí.

### Giai đoạn 4 – Góc bố mẹ

- Tóm tắt hôm nay/tuần này: con làm gì, thời gian theo môn, điểm tốt, lỗi lặp lại, gợi ý ngày mai.
- Hiển thị “Chưa đủ dữ liệu” khi thiếu bằng chứng; phân biệt số đo với nhận định.
- UX ưu tiên đọc nhanh, điều hướng rõ, thao tác ít, mobile-first; không nhồi số liệu.
- Quản lý backup/restore, thiết bị/mã gia đình, quyền riêng tư, thu hồi/đổi mã và xóa dữ liệu máy chủ.
- Không cho dashboard dùng dữ liệu chưa đồng bộ/đang xung đột như thể đã xác thực.

### Giai đoạn 5 – Kiểm thử và nghiệm thu

- Regression toàn bộ quy tắc sản phẩm đã chốt trong CHANGELOG.
- Bộ dữ liệu giả F0–F10; migration lặp, JSON hỏng, quota, backup/restore, rollback.
- 2–3 thiết bị: học đồng thời, offline/retry, đồng hồ lệch, xóa/reset, đổi/revoke mã.
- Kiểm nội dung: đáp án, lựa chọn trùng, phạm vi lớp, giải thích, phân cấp độ và tính sư phạm.
- Kiểm thử Chrome Windows, Android, iPhone Safari (cài và không cài), tablet.
- Chạy shadow 14 ngày chỉ sau khi có dữ liệu thử được phê duyệt; không dùng dữ liệu shadow chưa xác thực để cá nhân hóa.
- Chỉ mở chính thức khi có báo cáo test, bằng chứng, backup và rollback.

## Cổng phát hành bắt buộc

- Không thay đổi main khi test liên quan chưa xanh.
- Không merge PR nền tảng chỉ vì CI test model xanh; phải có review và kiểm thử browser.
- Không ghi dữ liệu học thật trong test.
- Không sửa Apps Script production nếu chưa có bản test riêng, backup máy chủ, mã nguồn đối chiếu và phê duyệt riêng.
- Không bật đánh giá năng lực hoặc cá nhân hóa khi dữ liệu chưa đủ tin cậy.
