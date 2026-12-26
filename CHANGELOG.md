# Nhật ký thay đổi app Cú Bông

Đọc file này TRƯỚC mỗi lần sửa. Mỗi lần sửa thêm một mục ở đầu phần "Các lần sửa" (ngày, bản, đã sửa gì, quy tắc mới chốt).

## Quy tắc làm việc (bố mẹ đã chốt)
1. Hỏi bố mẹ trước khi đẩy code lên GitHub / đăng lên app.
2. **Chỉ đẩy đúng phần vừa sửa, không ghi đè cả file.** Trước khi đăng: kéo bản mới nhất trên `main`, áp bản sửa lên trên (rebase/apply diff), kiểm tra các cải tiến của lần trước vẫn còn. Không bao giờ đẩy lại một bản cũ đã chờ lâu (bản chờ 1,2 đẩy sau sẽ xoá mất 3,4 đã đăng).
3. Trước khi sửa: giao 1 agent rà soát (chỉ đọc) đối chiếu nhật ký này + code để không gỡ mất cải tiến đã chốt.
4. Tiết kiệm token: chỉ đọc đúng đoạn code cần sửa (grep/sed theo dòng), không mở cả `index.html`, mở đúng file trong `src/`; sửa nhỏ thì kiểm thử nhanh phần liên quan (`node tests/e2e.js --only=<id>`), chỉ chạy đủ bộ khi sửa lớn.
5. **Mã nguồn ở `src/` (từ 22t), `index.html` là file ghép ra:** sửa trong `src/`, chạy `node cong-cu/ghep.js`, đọc `src/DOC-TRUOC.md` để biết sửa gì ở file nào. Lỡ sửa thẳng `index.html` thì chạy `node cong-cu/ghep.js --tach`.
6. Mỗi bản đăng: chỉ đổi `APPV` trong `src/10-nen-tang-luu-tru.js` rồi ghép, `VER` trong `sw.js` tự đổi theo.

## Quy tắc sản phẩm đã chốt (không được gỡ)
- Toán theo *Kết nối tri thức*, Tiếng Việt theo tuần SGK KNTT; Tiếng Anh *Global Success*. Không ghi tên bé trong code.
- Luyện tập chọn tối đa 2 lần; Thử thách, Ôn tập, đề kiểm tra 1 lần (`LIM={practice:2,test:1}`). Sai thì hiện đáp án + cách làm.
- **Gợi ý (từ 18y):** không trừ điểm, không tự hiện sau 60 giây; mỗi bài tối đa 10% số câu/phép tính, làm tròn lên (`hintMax`, ví dụ 15 ý → 2 lần, 6 câu → 1 lần). Câu có xem gợi ý vẫn ghi `h` cho mức thành thạo và Xem lại bài.
- **Chữa bài (từ 18y, đổi ở 26c):** hết bài, tối đa 3 câu sai tiêu biểu được chữa từng bước, các câu khác xem đáp án (`fixFlow`: chỗ sai, cách làm, từng bước, "Con hiểu rồi"); chữa xong mới hiện nút Làm lại / Nhận sao / Tiếp tục.
- **Lời nhận xét (từ 18y):** không khen quá. Đúng hết: nhắc giữ cẩn thận; khá: chỉ số câu sai; trung bình: khích lệ; sai nhiều: nhắc nhẹ và khích lệ. Chỉ ra lỗi cụ thể (`errWhy`: quên nhớ, nhớ thừa, quên mượn, quên trả 1, nhầm cộng/trừ, nhầm nhân/cộng, tìm số làm ngược, lệch 1).
- **Giấy nháp** (`scratch(box,q)`): đề có ⬜ vẫn có Đặt tính; đề nhiều phép tính (vd 9 + 9 + 9, gấp khúc 3 đoạn) tách Phép tính 1, Phép tính 2, kết quả phép trước tự điền vào phép sau; hàng kết quả đúng số ô; phép tính có sẵn trong đề có nút đổi cộng ↔ trừ, mặc định cộng; **bài toán có lời văn** (nhiều hơn/ít hơn...) KHÔNG điền sẵn dấu: hiện 2 số với dấu ?, bé tự chọn bằng 2 nút "＋ Cộng" / "− Trừ" rồi mới gõ được kết quả (từ 18z). Nháp lưu trong nhật ký (`e.c`), nét vẽ tay chỉ lưu máy bé.
- Giờ học: nhắc 30 phút, khoá 45 phút/ngày (bố mẹ chỉnh). Khi đang khoá chỉ đọc lời màn khoá, không đọc lời chào mở đầu.
- Huy hiệu theo điểm thang 10 (Giỏi 7–8, Xuất sắc 9–10). Mức thành thạo: 3 đúng liền = thạo, 2 sai liền = cần hỗ trợ.
- **Ôn tập cách quãng (từ 19b):** mỗi dạng/từ có hộp `b` + ngày hẹn `d` trong `shushi_mst`; đúng ngay lên 1 hộp, có gợi ý giữ hộp, sai về hộp 0; hẹn ôn 0/1/2/4/7/14/30 ngày (`M_IV`). Toán từ 26b, từ vựng và chính tả (khoá `e:`, `v:`): đúng nhiều lần trong một ngày chỉ lên 1 hộp (từ 22v). Bài Ôn tập (Toán, Anh, Việt) chọn qua `mSet`: dạng hay sai hỏi 2 lần (tối đa 1/4 bài, không liền nhau), dạng đã thạo chưa đến hẹn không hiện.
- **Vừa màn hình (từ 19d):** màn làm bài (`#playView`) dài hơn màn hình thì `fitPlay()` (ResizeObserver trên `#stage`) thêm lần lượt `.fit1`→`.fit3` để co chữ, ô đặt tính, khoảng trống; nút vẫn ≥ 48px. Mở giấy nháp mà còn dài thì `fitScr()` cuộn cho giấy nháp + đáp án (4 ô một hàng) nằm gọn. Không có ở màn đủ chỗ (máy tính, máy tính bảng).
- **Micro tự bật (từ 19c):** phần đọc to Tiếng Anh (học từ, âm chữ cái, nói theo câu), Cú Bông đọc mẫu xong tự bật micro (`autoMic`); im lặng/chưa đúng thì nhắc bằng giọng Việt ghi sẵn, đọc mẫu, nghe lại 1 lần; vẫn chưa được mới hiện "Con nói rồi". Đọc đúng hoặc bấm "Con nói rồi" thì tự sang từ/phần tiếp. Rời màn thì `micStop()`. Bố mẹ tắt được (`shushi_amic`). Bot test không tự bật (chỉ khi `__cb.amic=1`).
- **Tự sang chặng (từ 19c):** màn "Giỏi lắm" của `stepDone` đếm ngược 5 giây rồi bấm `#mOk` (chỉ khi còn chặng tiếp / việc tiếp trong Bài hôm nay); bấm dòng đếm ngược để dừng; dừng khi khoá giờ học, đóng modal, đổi màn. Không tự bấm các modal khác (Gần được rồi, askLeave) và các nút xác nhận chữa bài (`#fxGot`, `#fxOk`, `#fin`, `#qNext`); từ 22f chỉ `#fxStep` được tự chạy. Bố mẹ tắt được (`shushi_anx`).
- **Quay lại giữa bài (từ 19b):** đã trả lời ít nhất 1 câu mà chưa nhận sao thì hỏi "Con dừng bài đang làm?" (`askLeave`, cờ `QZ`).
- **Nút bấm ≥ 48px** (từ 19b); ô nhớ và quả cân giữ kích thước nhìn, nới vùng chạm bằng `::after`.
- **Mã gia đình (từ 19b):** mã mới 10 chữ số ngẫu nhiên (crypto), mã 6 số cũ vẫn dùng; Apps Script cần bản v3 (nhận 10 số), app tự lùi về mã 6 số nếu máy chủ chưa nhận.
- Góc bố mẹ có mật khẩu (lưu từng máy); Xem lại bài theo ngày; đồng bộ bằng mã gia đình 6 số.
- Giọng: Anh ghi sẵn `audio/en`, Việt ghi sẵn `audio/vi` (lời khen, hướng dẫn trò chơi); trò chơi tự đọc đề.
- **Nội dung (18/12/2026):** bố mẹ không duyệt từng câu. Claude đối chiếu SGK Kết nối tri thức + sách nâng cao, mỗi nội dung có nguồn (sách, bài, trang hoặc link), không suy luận; chưa có nguồn thì không cho bé thấy. Kế hoạch V2 và đối chiếu SGK ở thư mục dự án `ke-hoach-v2/`.
- **Dữ liệu (V2):** không đổi cấu trúc khoá `shushi_*`; không có bản beta trên máy bé (cùng origin = chung bộ nhớ); kiểm thử chỉ trên `localhost` với dữ liệu giả `tests/v2/fixtures.js`.
- Kiểm thử: `tests/e2e.js` (bot bấm `#qNext, #fxStep, #fxGot, #fxOk, #fin, ...`). Đổi id nút thì sửa bot.

- **Giao bài (từ 22a):** app tự giao hằng ngày; bài bố mẹ giao thêm đứng ĐẦU "Bài hôm nay" và KHÔNG ẩn bài, trò chơi, ôn tập khác (`screen.items` + `screen.at`, `gvList`, `giveIt`). Tạo đề không tự đổi chế độ. Chế độ "chỉ hiện bài được chọn" chỉ có hiệu lực trong ngày và tự tắt khi xong hoặc khi máy con chưa nhận được bài (`scMode`): máy con không bao giờ trống màn.
- **Tự luận (từ 25d, bố mẹ chốt 25/12/2026, thay quy tắc 22a):** app chấm và cho điểm ngay khi con nộp, bố mẹ chỉ theo dõi và sửa khi cần. Mã ở `src/39`. Toán: phép tính đúng 2/4, tính đúng 1/4, đáp số đúng 1/4 điểm của câu (`chamToan`, đối chiếu `sampleAnswer`). Viết tay hoặc làm ra giấy thì con gõ lại phép tính, đáp số (`tlHoiToan`), vì app không đọc được chữ viết tay. Tiếng Việt và câu không có phép tính mẫu: con tự soát theo hướng dẫn (`tlSoat`). Bài mẫu chỉ hiện SAU khi chấm (riêng nghe viết và câu không có phép tính mẫu hiện lúc soát). Lưu `cb_es`: `g` phần điểm, `by` `m` app / `s` con tự soát, `nx` nhận xét; bố mẹ sửa (`esMark`) thì bỏ `by`, điểm của cả đề đã lưu không đổi theo.
- **Dữ liệu dài (từ 22a):** đề riêng, đề biến thể, tự luận đi qua kho riêng của Code-v5 (`syBlobs`, khoá q/m/e). KHÔNG đưa vào payload `x`: máy chủ bỏ giá trị dài. Id đề ≤ 8 ký tự (`nid`). Mã máy chủ: `tests/v2/cong-cu/gs-v5.js`. Sửa giao bài/đồng bộ thì chạy `node tests/v2/cong-cu/giao-bai-hai-may.js` (và `--v4`).
- **Câu đọc hiểu (từ 22a):** phương án sai dài tương đương đáp án, để con không đoán theo độ dài.

- **Cùng học Toán (từ 22d):** bài giảng tự chạy (`lnAuto`), con chạm "Dừng lại" được, tắt chung công tắc `shushi_anx`; chỉ còn 1 bài mẫu, câu thứ hai con tự làm qua `tquiz`. Rời màn phải gọi `lnStop()`.
- **Bài hôm nay (từ 22d):** chặng Cùng học Toán luôn đi kèm chặng Luyện tập của bài đó trong cùng buổi.
- **Tổng quan bố mẹ (từ 22d):** khoảng một màn hình điện thoại (hôm nay, bài tự luận app đã chấm, MỘT gợi ý có nút Giao), phần còn lại trong "Xem thêm" (`#pvSumMore`). Máy bố mẹ mở app là vào thẳng đây, phần học của con ẩn sau nút `#tdAll`.
- **Câu tự viết phép tính (HK2):** `q.typ` + `q.sl` (nhiều ô, `slUI`), con tự gõ số và tự chọn dấu + − × :. `q.ans` là cả phép tính, tối đa 16 ký tự. Phép nhân viết đúng thứ tự SGK (số của mỗi nhóm trước, số nhóm sau); phép cộng viết đổi chỗ vẫn đúng (`q.alt`). Sai lần 1 chỉ báo lỗi cụ thể, không lộ đáp án. Bài t26–t34 luôn giữ ít nhất một dạng chọn đáp án (kiểm tra đầu vào, trò chơi cần).

- **Thiết lập (Góc bố mẹ, từ 22g):** 5 mục là `<details class="pvsec">` gập sẵn, dòng nhỏ dưới tên mục báo tình trạng. Mục đang mở nhớ trong `pvOpen` để vẽ lại trang không tự gập; nút nhảy tới mục (`data-go`) phải mở mục đó. Giờ học đổi là tự lưu, chỉ ghi ô vừa đổi.
- **Tạo đề (từ 22g):** hỏi cách nhập trước (`cqWay`: word/text/self), phần không dùng chỉ ẩn bằng `.hide`, KHÔNG bỏ khỏi trang vì nút Thêm/Lưu đọc mọi ô `cq*`. Sửa câu thì câu vẫn nằm trong đề (`customDraft.editAt`), lưu mới thay.

- **Trang chủ của con (từ 22f):** danh sách bài gập lại, bấm môn mới mở (`mapOpen`, `mapShut`, lớp `mshut`, chỉ ẩn bằng CSS). Không gập trên máy bố mẹ, ở chế độ "chỉ hiện", khi bố mẹ ẩn Bài hôm nay/môn học, hoặc khi kế hoạch trống.
- **Học tiếp (từ 22f):** xong Bài hôm nay thì `nextMore`/`goMore` mở chặng mới kế tiếp, KHÔNG ghi vào `shushi_plan` (nếu ghi thì "đã xong" bị mất và báo sai sang máy bố mẹ). Không hiện khi hết giờ học.

- **Bài hôm nay ở lớp (từ 22q):** ba ô Toán, Tiếng Việt, Tiếng Anh (`clOpts`, `data-cl`) chỉ có bài học (`clOk`), không có đề kiểm tra, đề thi, nâng cao. Bài bố mẹ chọn luôn có trong Bài hôm nay: ngày có đề thì đứng sau đề; hôm trước ngày thi vẫn hiện.
- **Số bài bố mẹ giao (từ 22r, bố mẹ chốt 22/12):** KHÔNG giới hạn ở mức cố định, chỉ khuyến cáo (`gvLoad`, `gvWarn`, `gvSaid`). Chỉ dừng khi danh sách dài quá mức máy chủ đồng bộ nhận (1500 ký tự).
- **Trò chơi đổi câu mỗi ván (từ 22s):** mọi trò thưởng chọn câu qua `frPick`/`frNew`/`frWords`, tránh câu vừa hỏi (`shushi_frc`, tối đa 60 câu mỗi trò, chỉ lưu trên máy). Chỉ trộn bài con đã học, không lấy bài Toán nâng cao; luôn có câu của bài đang chọn.
- **Lỗi con hay mắc (từ 22u):** khối `loi*` chỉ đọc nhật ký, không ghi khoá mới. Từ 2 lần trong 10 câu có thể gặp lỗi mới tính ("mới thấy, chưa chắc"), từ 3 lần mới gọi "hay mắc"; đã đỡ = đúng liền ≥ 5 câu ở ≥ 2 ngày. Bài hôm nay có tối đa MỘT việc 🔧 (`{rev:1,lk}`) mỗi ngày, không hai ngày liền, thay việc ôn Toán chứ không làm danh sách dài thêm; không vào ngày có đề, nhường đề bố mẹ giao.

- **Tay chỉ và lời nhắc (từ 22x):** con trả lời xong mà chưa bấm tiếp thì 👆 chỉ nút, yên 3 giây nữa Cú Bông nhắc bằng lời (`FGS`, ghi sẵn `audio/vi/nhac-*.mp3`). Chỉ nhắc, KHÔNG tự bấm thay con; tối đa 2 lần mỗi nút (trang chủ, màn chặng 1 lần); không nói khi app đang đọc, micro đang nghe, bài giảng tự chạy hoặc đang đếm ngược. Không chỉ khi con chưa trả lời, không so với đáp án, không giục ✓ trong đề kiểm tra (`data-kt`). Nút "đi tiếp" mới thì thêm id vào `fgTarget`.
- **Đọc đề Toán (từ 22y):** mọi câu app đọc trong môn Toán phải đủ mẩu ghi âm để máy không có giọng Việt vẫn nghe được. Danh sách câu ở `tests/cau-doc-toan.js`; thêm dạng Toán, sửa chữ đề, thêm câu nói của trò chơi thì cập nhật danh sách này, chạy `node tests/build-manh-vi.js` (chỉ tải mẩu còn thiếu), rồi `node tests/v2/cong-cu/nhap-va-loi-doc.js`. Đăng file mp3 cùng lúc với `manh.json`.

- **Sang câu tiếp (từ 22z):** trả lời đúng xong phải chờ Cú Bông đọc hết mới sang câu (`doiDoc`, tối đa 9 giây), không dùng `setTimeout` cố định. Con rời màn thì không tự chạy tiếp.
- **Câu tiếng Việt mới hoặc sửa câu cũ (từ 22z):** chạy `node tests/build-cau-vi.js` để ghi âm cả câu, nếu không máy không có giọng Việt sẽ im.
- **Bản ghi giọng con (từ 23a):** chỉ nằm trong IndexedDB `cubong_ghi_am` của máy con. KHÔNG đưa vào đồng bộ, tệp sao lưu hay gửi đi đâu nếu bố mẹ chưa quyết định. Giữ 60 bản gần nhất, mỗi bản tối đa 4 phút. Đang ghi thì `micCur` là hàm dừng ghi, nên tay chỉ và lời nhắc tự im; đổi màn, khoá giờ, nghỉ mắt phải gọi `micStop()`.
- **Cú Bông hỏi, con trả lời (từ 23a):** câu hỏi ở `ASK` (src/42), lấy đúng mẫu câu của Unit. Không chấm phát âm, không `logAns`, không tính đúng sai; con không bao giờ bị kẹt vì máy nghe nhầm. Nằm trong chặng Nói câu, KHÔNG phải chặng riêng, để bài đã xong không thành chưa xong. Thêm câu thì thu tiếng: `tests/build-audio.py` (Anh), `tests/build-cau-vi.js` (Việt).

- **Chọn bài mỗi ngày (từ 26a):** Tiếng Việt giao theo `TV_UT`, không theo thứ tự chặng; mùa thi không giao Tiếng Anh quá Unit 8. Chặng có câu hỏi phải có ngưỡng `need23` mới cho sao.
- **Điểm con tự soát (từ 26b):** không dùng để app chọn đề hay nhận xét sức học.
- **Bài viết Tiếng Việt (từ 26b):** viết ra vở là chính, không hiện bảng vẽ và micro.
- **Đề làm dở (từ 26a):** không để mất bài khi thoát, tải lại hay hết giờ học (`doGet`, `doSet`, `dangDe`). Bố mẹ giao lại thì làm từ đầu.
- **Luyện viết theo tuần (từ 23b, đổi ở 26c):** `vw01`–`vw35` có `weeks` để bố mẹ tìm theo tuần, nhưng từ 26c mỗi tuần tự vào Bài hôm nay đúng một bài, từ thứ sáu tới chủ nhật (`vietTuan`), không giao trong mùa ôn thi; ngày khác bố mẹ giao hoặc con tự chọn.
- **Bài đọc hiểu (từ 23b):** cả 35 tuần dài trên 100 tiếng, 6 câu, có bản ghi âm cả bài tra theo toàn văn. Sửa chữ trong bài thì phải ghi lại giọng.

- **Kiểm tra tháng (từ 23c):** 16 câu so sánh cố định dạng và khoảng số (`KT_G`): ĐỪNG đổi các dạng này, đổi là không so được với lần trước. Câu mới học (tối đa 4) tính riêng. Mỗi câu một lần, không gợi ý, không báo đúng sai giữa chừng, cuối bài chữa như thường. Chênh dưới 3 câu không gọi là tiến bộ hay sút. Máy con không nói "thua lần trước". Mỗi tháng một lần, cách nhau ít nhất 21 ngày, thay việc ôn trong ngày; không tự giao trong mùa ôn thi; nhường đề bố mẹ giao.
- **Báo cáo tuần (từ 23c):** máy CON tính (`wkCalc`) vì máy bố mẹ chỉ nhận 8 ngày nhật ký; gửi qua `X().bc` (tuần trước), `X().bn` (tuần này), mỗi khoá dưới 300 ký tự. Ít hơn 20 câu thì không nhận xét. Chỉ nêu MỘT việc nên làm.

- **Âm thanh và mạng yếu (từ 23d):** `sw.js` lấy mp3 trong kho `cubong-am-thanh` trước, hỏi bản mới ở phía sau (thay cách "mạng trước" của 22o: thu lại cùng tên thì LẦN NGHE SAU mới là bản mới). Trang và dữ liệu vẫn mạng trước, quá 5 giây thì mở bản đã lưu. Không áp giới hạn giờ cho đồng bộ (khác nguồn).
- **Tính nhẩm từng phép (từ 23d):** `shushi_tn` theo dõi từng phép cộng, trừ qua 10 và bảng nhân, chia 2, 5. Chỉ hỏi trong việc 🧠, tối đa 6 phép mỗi ngày, chỉ phép của bài đã luyện tập; KHÔNG đẩy hộp của dạng trong `shushi_mst`, không cho con thấy giờ.
- **Tuần học và Tết (từ 23d):** `wkNow` không tính tuần có từ 3 ngày nghỉ Tết (`tetTuan`). Đổi tuần ra ngày thì dùng `tuanNgay`.

- **Câu tự luận (từ 23f):** một chỗ làm bài `tuLuan` (src/38), môn Toán con chọn Viết tay / Nói / Gõ (bài viết Tiếng Việt: xem 26b), phần đang ẩn vẫn giữ và vẫn nộp. Hết giờ thì tự nộp phần đang viết (`assessment.nop`); câu tự luận đã chấm thì VÀO điểm ở cả hai đường nộp (từ 25d), câu chưa chấm được (`pend`) thì không, con soát nốt ở trang chủ (`esSoat`). Vừa trả lời câu cuối là thôi tính giờ (`cuoi` trong tquiz), lời giải và phần chữa bài không bị cắt. Con bắt đầu viết là bật `QZ`.
- **Nét viết tay (từ 23f):** lưu qua `netGon` (rút điểm thừa), không cắt ngang chuỗi: bố mẹ phải nhận đủ mọi nét con thấy.
- **Micro tự luận (từ 23f):** gán `micCur`, chỉ một chỗ dừng (`dung`), gỡ bộ nghe cũ trước khi mở mới; con bấm Dừng thì chờ nhận nốt lời nói tối đa 1,5 giây, chữ tạm cũng được giữ; **ghi liên tục (từ 25a):** máy tự ngắt thì `mo` mở nghe tiếp, chỉ dừng khi con bấm Dừng, gõ, nộp, đổi cách làm, rời màn, im lặng 3 phút hoặc micro hỏng; chỉ đổi phần vừa nói thành phép tính, KHÔNG sửa chữ con đã gõ. Sửa `raPhepTinh` thì chạy `ba-dot-sua.js` (có danh sách câu văn thường không được đổi).
- **Mở nháp (từ 23f):** đề bài dính ở đầu màn. Con gõ thừa số thì chỉ nhắc và rung nút, không điền thay. Nháp trống có số cột vừa hai số con gõ, ít nhất 2 (`nhapCot`, từ 25a); cột trăm của kết quả chỉ mọc khi con gõ thêm chữ số, KHÔNG hiện sẵn ô trống.
- **Cần sửa (từ 23f):** con có nút "Làm lại câu này" (`esLai`), bài làm lại là một bài mới, app chấm luôn (từ 25d); bố mẹ nhắn được một câu (`r.m`), lời đang gõ dở giữ ở `esNh`; trang bố mẹ không tự vẽ lại khi đang gõ.

- **Chỉ bước tiếp theo (từ 25b):** học xong cả bài thì màn chặng có dòng nhắc và tay chỉ vào nút "← Bản đồ" (`uXong`, chỉ khi vừa học xong, không phải lúc con mở lại bài cũ). Ôn xong hoặc xong cả bài mà còn đề bố mẹ giao chưa làm (`deCho`, `laDe`) thì màn chúc mừng mời "📝 Làm đề bố mẹ giao": con tự bấm, KHÔNG tự mở đề sau 5 giây (riêng khi đang chạy lần lượt Bài hôm nay thì vẫn tự sang như trước). Không mời khi giờ học còn lại không đủ làm đề (`exFit`). Bài luyện viết không tính là đề. Bài đã đủ sao mà bố mẹ giao làm lại thì chỉ vào chặng, KHÔNG báo "xong rồi".

- **Ít bước mở bài (từ 25b, bố mẹ chốt):** không để nhóm lồng trong nhóm trên máy con. Chế độ "chỉ hiện bài được chọn" là MỘT trang một tầng (`nvHtml`): bài chưa làm ở trên, bài kế tiếp to nhất, bài xong thu nhỏ ở dưới, cả ba môn chung trang. Đề và bài chỉ có 1 chặng: bấm thẻ là vào làm (`vaoBai`), xong thì về trang chủ (`veBai`), không qua màn chặng.

- **Mở app không che màn hình (từ 25c, bố mẹ chốt):** không bật bảng liệt kê việc khi mở app. Đầu trang báo còn mấy việc và việc nên làm trước (`nhacDraw`, `viecCon`), nút 🔊 Nghe (`#nhacDoc`), tay chỉ đúng việc đó. Thứ tự ưu tiên bài giao (`gvUT`): bài đang làm dở, rồi thứ tự bố mẹ giao, đề dài hơn giờ học còn lại để sau.

## Các lần sửa

### 2026-12-26 · Bản 2026-12-26c – Đợt 3 theo báo cáo đánh giá
- **Ba quy tắc bố mẹ đồng ý đổi 26/12/2026:** mỗi tuần tự giao một bài viết ra vở; cuối buổi chỉ chữa 3 câu sai tiêu biểu; câu lớp chưa học trong 20 đề không trừ điểm.
- **Bài viết:** thêm `vw01`–`vw17` (trừ tuần 9 ôn tập) theo đề tài từng tuần của trường; `vietTuan` giao từ thứ sáu tới chủ nhật, thay việc bù Tiếng Việt hôm đó. Mùa ôn thi và kiểm tra tháng thì không giao.
- **Chữa bài:** `tieuBieu` chọn mỗi dạng một câu, tối đa 3; các câu còn lại hiện đáp án một lượt.
- **20 đề HK1:** câu trong `pkChua` ghi "Câu thử sức, sai không trừ điểm" (`mienDiem`): sai thì bỏ khỏi điểm tối đa, đúng thì vẫn được điểm.
- **Toán lời văn:** nhiều khuôn đề (`lvHon`), thêm câu ngược `loi-van-nguoc`, gợi ý hỏi bên nào nhiều hơn, sơ đồ đoạn thẳng (`soDo`).
- **Tiếng Anh:** Nghe chọn có 4 hình, 1 hình của Unit khác; hình vẽ riêng cho table, blanket, yogurt. **Điền vần:** 9 câu đổi sang vần dễ lẫn hơn.
- **Sau rà soát:** Kiểm tra tháng giữ hai khuôn đề cũ (`KT_LV`), đề đang làm dở từ bản 26b không bị quá 10 điểm, tuần nghỉ Tết không giao bài viết, từ có hình dễ lẫn (zebu, ox) không chung một câu.
- Kiểm thử: `node tests/v2/cong-cu/bai-viet-chua-bai.js`.

### 2026-12-26 · Bản 2026-12-26b – Đợt 2 theo báo cáo đánh giá
- **Điểm:** đề Tiếng Việt có bài viết con tự soát thì hộp xong bài ghi riêng "App chấm …/10, bài viết con tự soát …". App chọn đề ôn thi chỉ dựa vào phần app chấm (`mayCham` lúc nộp, `diemMay` khi đọc). Điểm tổng đã lưu không đổi.
- **Toán:** đúng nhiều lần trong một ngày chỉ lên 1 bậc thạo (`mAdd`). Bài của tuần 2–9 không ra phép cộng, trừ có nhớ con chưa học (`coNho`).
- **Vào đề:** màn chuẩn bị ghi số câu, số phút, đồ cần lấy; bấm Bắt đầu mới tính giờ; đề làm dở vào thẳng (`chuanBi`). Mỗi đề một tên ở mọi màn.
- **Bài viết Tiếng Việt:** nút chính "Con viết xong rồi", ẩn bảng vẽ và micro, có "Con muốn gõ". Chưa bấm ý tự soát nào thì hỏi lại một lần.
- **Máy bố mẹ chưa nối máy con:** ghi "Chưa gửi", có nút "Nối máy của con". Trang Giao bài gập sẵn phần Toán theo chủ đề; tên mục Thiết lập dễ hiểu hơn.
- **Tay chỉ** nằm góc phải nút rộng, không che chữ; chữ thanh chặng đậm hơn; máy đọc màn hình đọc được dòng nhận xét (`#fb`).
- Kiểm thử: `node tests/v2/cong-cu/chuan-bi-de.js`.

### 2026-12-26 · Bản 2026-12-26a – Đợt 1 theo báo cáo đánh giá 25/12 (bố mẹ duyệt làm)
- **Bài hôm nay, Tiếng Việt:** trước đây "Từ và câu" đứng cuối nên gần như không tới lượt. Nay thứ tự giao là Đọc hiểu, Từ và câu, Điền vần, Kể chuyện, Nghe chọn, Ghép câu (`tvNext`), thêm mỗi ngày một chặng Đọc hiểu hoặc Từ và câu còn thiếu của tuần cũ (`tvBu`). Vị trí chặng và sao đã lưu không đổi.
- **Tiếng Anh:** mùa thi chỉ ôn Unit 1–8, ngày thường học trước nhiều nhất 1 Unit (`enMax`), hết bài mới thì làm lại chặng điểm thấp nhất (`enItem`).
- **Sao theo kết quả:** Luyện tập Toán và các chặng trắc nghiệm Tiếng Anh cần đúng khoảng 2/3 (như Tiếng Việt từ 22d). Sai quá nửa thì mời "Học lại cách làm". Trượt Thử thách Toán có "Để lần sau".
- **Lời khen, điểm:** dưới 5 điểm thì "Con làm xong rồi! Mai mình luyện lại nhé", không hiện "Giỏi lắm". Đề riêng chỉ hiện một điểm có trọng số, ngay trong hộp xong bài.
- **Đề làm dở:** giữ sau mỗi câu, mở lại vào đúng câu, đúng giờ còn lại (`cb_do`, src/74). Đồng hồ chỉ chạy khi con mở đề. Không đủ giờ học thì hỏi "Để mai làm"; đang làm đề thì màn khoá chờ con xong.
- **Trượt một chặng (`cb_tr`):** hôm sau ưu tiên việc khác, trượt từ 2 ngày thì cho học bài mới, một tuần sau thử lại. Đề "Để mai làm" không tự mời lại trong ngày. Đề đang dở được giao trước đề mới.
- Chưa làm: đề luyện biến thể bố mẹ giao chưa giữ được bài dở, hộp hỏi vẫn báo rõ là không lưu.
- Kiểm thử: `node tests/v2/cong-cu/lam-tiep-de.js`.

### 2026-12-25 · Bản 2026-12-25d – App tự chấm bài tự luận (bố mẹ yêu cầu)
- **Toán:** con nộp là có điểm ngay, app nói con sai ở đâu (nhầm dấu, tính sai, sai đáp số) rồi cho xem bài giải mẫu. Con tách thành hai phép tính, đổi chỗ khi cộng, cộng lặp thay phép nhân đều được tính đúng. 40 bài giải mẫu trong đề đều chấm trọn điểm.
- **Viết tay, làm ra giấy:** con gõ lại phép tính và đáp số bằng bàn phím số, app chấm luôn.
- **Tiếng Việt:** nghe viết thì con so với bài mẫu, đếm chữ sai; viết đoạn thì con soát 4 ý. App ghi rõ "Con tự soát" để bố mẹ biết.
- **Hết giờ, bỏ dở:** bài đọc được thì chấm luôn, chưa đọc được thì trang chủ của con có nút "Soát bài để có điểm". Bài cũ đang chờ mà con đã gõ đủ phép tính thì app chấm khi mở máy con.
- **Bố mẹ:** thẻ "App đã chấm N bài tự luận hôm nay", có điểm và nhận xét; vẫn sửa được Đạt / Cần sửa và nhắn con.
- **Quy tắc:** bố mẹ đã chấm thì app không ghi đè (`esCham` chỉ nhích `t` thêm 1). Hết giờ: câu tự luận bỏ trống tính 0 điểm như câu khác; bài đã nộp chờ soát thì chưa tính.
- Chưa làm: câu lời giải và chữ viết tay app chưa đọc được, cần dịch vụ AI bên ngoài. Kiểm thử: `node tests/v2/cong-cu/cham-tu-luan.js`.

### 2026-12-25 · Bản 2026-12-25c – Bỏ bảng thông báo lúc mở app (bố mẹ góp ý)
- Bảng cũ lặp lại danh sách đã có ở trang chủ, phải cuộn, con phải đọc và chọn giữa 4 nút; ở chế độ "chỉ hiện bài được chọn" còn kể cả việc không có trên trang. Nay thay bằng lời nhắn đầu trang + nút 🔊 + tay chỉ.
- Lời nói ghi âm sẵn (`nhac-viec-*.mp3`, `nhac-lam-truoc.mp3`), máy không có giọng Việt vẫn nghe được; tên con chỉ hiện chữ.
- Kiểm thử: `chi-dan-tiep.js`, `education-pilot-test.js` (EDU-19).

### 2026-12-25 · Bản 2026-12-25b – Chỉ con bấm Bản đồ và mở đề bố mẹ giao (bố mẹ yêu cầu)
- **Xong cả bài:** trước đây con về màn chặng, mọi chặng đã xong nên tay chỉ biến mất, con không biết bấm đâu. Nay có dòng nhắc, tay chỉ và lời nói mời bấm "← Bản đồ".
- **Ôn tập xong:** còn đề bố mẹ giao thì nút lớn là "📝 Làm đề bố mẹ giao", bấm là mở đúng đề đó. Trang chủ cũng đổi nút Bắt đầu thành "📝 Làm đề bố mẹ giao" khi việc kế tiếp là đề.
- **Chế độ chỉ hiện bài được chọn:** trước đây tay chỉ không hiện vì nút Bài hôm nay bị ẩn, đề lại nằm trong nhóm đang gập. Nay tay chỉ vào đúng bài chưa làm (`fgGiao`).
- **Bớt thao tác (bố mẹ góp ý):** trang nhiệm vụ một tầng, bấm 1 lần là vào đề (trước: mở nhóm, mở nhóm con, bấm thẻ, bấm chặng). Trên bản đồ, các cấp đề nằm thẳng trên trang. Trong Bài hôm nay, con chạm thẳng vào dòng bài bố mẹ giao là làm. Bỏ khung xanh trống ở đầu trang.
- Thêm 2 câu ghi âm: `nhac-ban-do.mp3`, `nhac-de-bo-me.mp3`. Kiểm thử: `node tests/v2/cong-cu/chi-dan-tiep.js`, `tay-chi.js`.

### 2026-12-25 · Bản 2026-12-25a – Micro ghi liên tục, nháp vừa số ô (bố mẹ báo)
- **Micro tự luận:** nghe liên tục tới khi con bấm Dừng nói. Trước đây con ngừng một nhịp là micro tự tắt.
- **Nghe nhầm:** "10 có 7 có 17 bằng" ghi thành "10 + 7 + 17 =" (cả "từ" thành trừ), chỉ khi chữ đứng giữa hai số, cuối có "bằng" và không dính lời văn đằng trước (`ptSua`). "bằng. Bằng ba. Bằng 34" ghi thành "= 34". "góp khúc" thành "gấp khúc".
- **Nháp trống:** 17 + 17 chỉ còn 2 cột ô. Kết quả có 3 chữ số thì con gõ tiếp, ô thứ ba tự mọc bên trái.
- Kiểm thử: `ba-dot-sua.js`, `nhap-trong.js`.

### 2026-12-23 · Bản 2026-12-23f – Sửa lỗi sau đánh giá độc lập (bố mẹ chọn "Sửa cả ba đợt")
- **Mất bài:** hết giờ làm đề, bấm Quay lại ở câu tự luận đầu tiên, viết tay dài bị cắt khi lưu, bài đọc hiểu bị cắt mấy dòng cuối trên điện thoại. Có dòng "⏳ Còn … phút" trong 10 phút cuối và lời nhắc khi còn 5 phút.
- **Con đọc phép tính:** nhận số có đơn vị ("44 cm trừ 14 cm"), "bớt", "một bốn", nói liền hai phép; không đổi nhầm "Câu 1:", "lớp hai chia hai nhóm". Micro tắt khi con nộp bài, đổi cách làm hoặc rời màn.
- **Nháp:** đề không trôi khỏi màn, nhắc khi quên bấm dấu hoặc ＝, xoay máy không méo nét.
- **Câu điền đáp án:** đáp án là số thì có bàn phím số, là dấu so sánh thì có 3 nút lớn (`dienKieu`). Nộp trống thì có lời nhắc.
- **Bố mẹ:** nút trên thẻ nhìn ra là nút, thẻ chờ chấm thu còn một dòng, màu chữ đáp án dễ đọc ở chế độ tối, bài bố mẹ làm thử không vào mục chờ chấm. Màn xong đề nói rõ còn mấy câu chờ chấm.
- Máy chủ: `tests/v2/cong-cu/gs-v6.js` (Code-v6) thêm nháp đặt tính của câu sai cho máy bố mẹ xem. App chạy được với cả v5 và v6.
- Kiểm thử: `node tests/v2/cong-cu/ba-dot-sua.js [thư mục ảnh]`.

### 2026-12-23 · Bản 2026-12-23e – Nháp trống cho đề Toán riêng, lời đọc thành phép tính (bố mẹ báo)
- **Nháp:** mọi câu Toán trong Bài kiểm tra riêng (cả 20 đề HK1) có nút ✏️ Nháp. Nháp mở TRỐNG (`scratch(box,q,true)`, `trongPad`): con tự gõ hai số, dấu, kết quả, ô nhớ, tối đa 4 phép. Dấu × và : chỉ có từ tuần 19.
- **Micro tự luận Toán:** "44 trừ 14 bằng" ghi thành "44 - 14 =" (`raPhepTinh`), cả số đọc bằng chữ. App không tự điền kết quả.
- Thẻ bố mẹ chấm hiện cả nháp đặt tính của con (`r.np` trong `cb_es`). Con chỉ làm nháp vẫn nộp được.
- **Quy tắc:** nháp của câu trong đề riêng và tự luận KHÔNG điền sẵn số hay dấu. Nháp của bài Toán khác giữ như cũ.
- Kiểm thử: `node tests/v2/cong-cu/nhap-trong.js [thư mục ảnh]`.

### 2026-12-23 · Bản 2026-12-23d – Mạng yếu vẫn nghe ngay, tính nhẩm từng phép, nghỉ Tết, app tự ghi lỗi (bố mẹ nhờ tự rà soát và cải tiến 23/12)
- **Lỗi:** mỗi câu đọc đều hỏi mạng trước dù máy đã có sẵn file: mạng chậm 3 giây thì con chờ 3 giây mỗi câu. Mạng treo (có sóng mà không tải được) thì app không mở. Nay câu đã nghe phát ngay từ máy, app mở bằng bản đã lưu sau 5 giây.
- **Tính nhẩm:** việc 🧠 thêm tối đa 6 phép con hay quên hoặc đến hẹn. Trước đây app chỉ nhớ theo dạng ("cộng qua 10"), không biết con quên đúng 8 + 7. Căn cứ: Chương trình Toán lớp 2 (2018): cộng, trừ nhẩm trong phạm vi 20; vận dụng bảng nhân 2, 5. Bố mẹ xem ở Học tập, thẻ "⚡ Tính nhẩm từng phép".
- **Nghỉ Tết:** tuần học trước đây chạy qua cả Tết nên bài của app sẽ đi trước lớp 1–2 tuần. Nay dừng đếm; ngày nghỉ tạm theo lịch Hà Nội (4/2–10/2/2027), bố mẹ sửa ở Giao bài.
- **App có chạy ổn không:** máy con tự ghi lỗi và câu không ra tiếng (`cb_sk`), gửi máy bố mẹ bản tóm tắt ngắn (`X().sk`, không có tên con hay nội dung bài). Xem ở Thiết lập › Tùy chọn trải nghiệm; Tổng quan chỉ nhắc khi có lỗi. App xin trình duyệt không tự xoá tiến độ khi máy đầy.
- Mã mới: `src/73-nham-tet-suc-khoe.js`. Kiểm thử: `node tests/v2/cong-cu/nham-tet-suc-khoe.js [thư mục ảnh]`, `node tests/v2/cong-cu/am-thanh-mat-mang.js`. Sửa `tay-chi.js` hay báo trượt ngẫu nhiên (lỗi của bài thử, không phải của app).

### 2026-12-23 · Bản 2026-12-23c – Kiểm tra tháng và Báo cáo tuần (đợt 4 kế hoạch bố mẹ duyệt)
- **Kiểm tra tháng:** việc 📏 trong Bài hôm nay, khoảng 15 phút, đủ ba môn. Bố mẹ xem bảng so với lần trước, bấm cho con làm luôn hoặc tắt tự giao.
- **Báo cáo tuần:** mục 📬 Báo cáo trong Học tập, thẻ báo mới ở Tổng quan (xem rồi thì thu còn một dòng): con tiến bộ gì, còn yếu gì, một việc nên làm. Có từ 18 giờ Chủ nhật, giữ 12 tuần.
- Mã mới ở `src/72-do-tien-bo.js`; `loiAll(T)` nhận thêm mốc thời gian. Không đổi nội dung bài học, không cần đổi Apps Script.
- Thử: `node tests/v2/cong-cu/do-tien-bo.js [thư mục ảnh]`.

### 2026-12-23 · Bản 2026-12-23b – Bài đọc tuần 1–18 dài hơn, luyện viết học kì 2, ôn Tiếng Anh Unit 9–16 (đợt 3 kế hoạch bố mẹ duyệt)
- Tiếng Việt: 18 bài đọc tuần 1–18 từ 49–75 tiếng lên 111–146 tiếng, 4 câu lên 6 câu; giữ tên bài, nhân vật, thứ tự chặng nên sao cũ không đổi. Có giọng đọc cả bài.
- Tiếng Việt: 17 bài Luyện viết `vw19`–`vw35`: nghe viết 50–52 chữ có âm vần của tuần, viết đoạn 4–5 câu đúng dạng của tuần (tuần 20 viết thiệp), bố mẹ chấm. Nguồn dạng bài: hoatieu 208642. Tuần 27, 35 ôn lại dạng đã học.
- Tiếng Anh: bài ôn `er3` (Unit 9–12), `er4` (Unit 13–16), 4 chặng như `er1`, `er2`.
- Ô "Bài Tiếng Anh ở lớp" chia học kì theo `chap`. Ô "Về chương trình" đếm riêng đề kiểm tra và bài luyện viết.
- `tests/build-cau-vi.js` biết thêm mẫu câu Tiếng Anh của Unit 9–16.
- Kiểm thử: `node tests/v2/cong-cu/luyen-viet-tuan.js`.

### 2026-12-23 · Bản 2026-12-23a – Con đọc to và tự trả lời (đợt 2 của kế hoạch bố mẹ duyệt)
- **Tiếng Việt:** màn đọc bài của chặng Đọc hiểu có nút "🎙️ Con đọc to": ghi âm, thanh báo micro có nghe thấy không, nghe lại, đọc lại (bản mới thay bản cũ). Không bắt buộc, con vẫn làm câu hỏi được.
- **Góc bố mẹ › Bài con làm:** thẻ "🎙️ Con đọc to" theo ngày: nghe, tải về, xoá, tốc độ đọc ước tính. Tổng quan trên máy con có một dòng báo khi có bản chưa nghe. Máy bố mẹ chỉ báo bản ghi nằm trên máy con.
- **Tiếng Anh:** cuối chặng Nói câu của Unit 1–16, Cú Bông hỏi 2–3 câu, con tự nói. Chưa đúng ý: gợi ý mở đầu, rồi nói theo câu mẫu. Luyện lại ở trang Unit, không tính sao. Unit 1, 3, 11, 12, 16 sách có câu kể nên lời mời bằng tiếng Việt.
- Khoá giờ và nhắc nghỉ mắt nay tắt micro trước khi nói.
- Mã mới: `src/42-doc-to-tra-loi.js`. Kiểm thử: `node tests/v2/cong-cu/doc-to-tra-loi.js [thư mục ảnh]`.

### 2026-12-22 · Bản 2026-12-22z – Kiểm tra toàn bộ ba môn, sửa các lỗi tìm thấy (bố mẹ duyệt làm)
- Đã kiểm tra: 105 dạng Toán (42.000 câu) và 20 đề HK1 (đáp án, lời giải, hình); đọc soát nội dung Tiếng Việt, Tiếng Anh; tiếng đọc của từng câu.
- **Nháp:** bài phép nhân, so sánh, lịch, tiền, khả năng... trước đây mở "Đặt tính" với hai số đầu và hỏi cộng hay trừ, sai bài. Nay chỉ mở khi lời giải có đúng phép cộng/trừ hai số đó (`lvHop`), còn lại là Vẽ tay. Bài lời văn cộng/trừ giữ nguyên.
- **Đọc bị cắt:** trả lời đúng xong app sang câu sau 1,3–1,8 giây dù chưa đọc xong. Nay chờ đọc xong (`doiDoc`).
- **Tiếng Việt im trên máy không có giọng Việt:** ghi sẵn khoảng 2.300 câu (`audio/vi/c`): tranh kể chuyện, sổ tay từ, đọc hiểu, từ và câu, giải thích đề, nghĩa từ Tiếng Anh, bước học Toán, lời nhận xét. `viGhi` ghép câu ghi sẵn, câu Tiếng Anh nằm trong lời Việt đọc bằng giọng Anh. Công cụ: `tests/build-cau-vi.js`.
- **Gợi ý sau lần sai đầu** không còn nói thẳng đáp án (`goiBuoc`).
- Tiếng Anh: "Nghe chậm" cả câu dùng bản ghi phát chậm; 6 câu của đề ke1, ke2 có tiếng; chữ còn thiếu đọc cả từ. "Con tính lệch 1" chỉ nói ở bài tính. Sửa chữ nghĩa tiếng Việt ở Unit 9, 10 và một hình ở tuần 29.
- Kiểm thử: `node tests/v2/cong-cu/doc-va-nhap-ba-mon.js`. Bot e2e: làm chưa đạt rồi về bài học không còn báo nhầm là kẹt.

### 2026-12-22 · Bản 2026-12-22y – Ghi âm phần đọc đề Toán
- Máy không có giọng Việt (Chrome trên máy tính) trước đây im ở nhiều đề có số: lời văn, gấp khúc, ki-lô-gam, tìm số, so sánh, 20 đề HK1. Nay thêm khoảng 1.000 mẩu vào `audio/vi/m`: đề của mọi dạng Toán, 20 đề HK1, bài giảng, nhận xét cuối bài, trò chơi Toán. Đề bố mẹ tự soạn đọc được khi mọi từ đều đã có mẩu. Máy có giọng Việt vẫn dùng giọng máy như cũ.
- Đề kiểm tra: tên phần ("Bài 1. Chọn đáp án đúng") trước bị câu đề ngắt mất ngay, nay đọc liền với câu đầu của phần.
- `sayM`: đề kết thúc bằng ")?" không còn đọc thừa "bao nhiêu". Mẩu ghi âm đọc "8,5 điểm" là "8 phẩy 5 điểm", "5/10 câu" là "5 trên 10 câu".
- Kiểm thử: `node tests/v2/cong-cu/nhap-va-loi-doc.js`.

### 2026-12-22 · Bản 2026-12-22x – Tay chỉ và lời nhắc khi con chưa bấm tiếp
- **Lỗi:** tay chỉ có từ 18v nhưng trong bài không bao giờ hiện: đồng hồ phút vẽ lại 5 giây một lần làm hẹn giờ 6 giây bị tính lại từ đầu. Nay chạy theo nhịp 0,5 giây, chỉ tính lại khi nút cần chỉ đổi hoặc con chạm, gõ.
- Chỉ thêm các chỗ còn thiếu: Câu tiếp, Bước của phần chữa bài, Tiếp tục, Nhận sao, ✓ khi đã điền đủ mà chưa bấm, thẻ cần gỡ khi xếp câu sai.
- Lời nhắc bằng giọng ghi sẵn, đúng tên nút. Bài đọc chờ theo số chữ; lời giải chờ đọc xong.
- Thiết lập thêm công tắc `shushi_fgs` (tắt riêng lời nhắc; tắt 👆 thì tắt cả hai).
- Kiểm thử: `node tests/v2/cong-cu/tay-chi.js [thư mục ảnh]`.

### 2026-12-22 · Bản 2026-12-22w – Nháp đặt tính đủ các phép, lời giải có tiếng đọc từng bước (bố mẹ báo lỗi)
- Nháp bài lời văn hai bước (`loi-van-2b`, `pc4-2buoc`) trước chỉ có phép đầu, con dễ dừng ở kết quả phép 1. Nay có Phép 1, Phép 2 (`lvBuoc` lấy số từ `solve(q).sol`); kết quả con viết ở phép 1 tự sang phép 2, con tự chọn cộng/trừ ở TỪNG phép, không lộ dấu và đáp án. Bài "chum nào nhiều nước nhất" (`pc4-lonnhat`) có đủ 3 phép riêng. Kết quả ít chữ số hơn (20 - 14 = 6) vẫn sang được phép sau. Bài quy luật hình chỉ còn Vẽ tay.
- Lời đọc: máy không có giọng Việt trước đây im ở mọi bước có số. Nay ghép từ mẩu ghi âm `audio/vi/m` + `manh.json` (`viManh`, `playManh`). Máy có giọng Việt vẫn dùng giọng máy, câu dài chia đoạn ngắn (`viDoan`) để không bị tắt giữa chừng; giọng máy im 3,5 giây thì chuyển sang mẩu ghi âm.
- `lnAuto`: đọc xong thật (`speak` trả `true`) thì sang bước sau 0,9 giây, không chờ thêm. "Bước 1: 37 + 40" không còn đọc thành "1 chia 37"; đọc đủ "7 + 3 + 2".
- `dangDoc()`: app có đang đọc hay không, dùng cho lời nhắc khác để không nói chồng.
- Quy tắc: thêm dạng Toán hoặc sửa câu lời giải thì chạy `node tests/build-manh-vi.js` (chỉ tải mẩu còn thiếu), rồi `node tests/v2/cong-cu/nhap-va-loi-doc.js`.

### 2026-12-22 · Bản 2026-12-22v – Hỏi lại từ vựng Tiếng Anh và chính tả sau vài ngày
- Bài hôm nay: việc "🧠 Nhớ lại từ đã học", mỗi ngày tối đa 8 câu (4 từ Tiếng Anh nghe chọn hình, 4 từ chính tả điền chữ còn thiếu; môn này thiếu từ thì lấy bù môn kia). Chỉ hỏi từ đã học và đến hẹn; dưới 3 từ thì để hôm khác. Không có từ hẹn thì danh sách như cũ.
- **Lỗi:** một buổi học hỏi mỗi từ 2–3 lần nên từ nhảy 2–3 hộp, lần hỏi lại đầu tiên bị lùi đến 2–4 ngày. Nay mỗi ngày chỉ lên 1 hộp. Toán không đổi.
- Mùa ôn thi: ngày không đề đứng sau 🔧; ngày có đề đứng cuối, chỉ khi còn giờ; hôm sát ngày thi không có. Xong 🧠 không chặn 🔧.
- Mã: `nhDue`, `nhPick`, `nhGo` trong `src/53`; item `{s:'tv',rev:1,nh:1}`, mã `h` trong `tp`. Không thêm khoá lưu trữ.
- Kiểm thử: `node tests/v2/cong-cu/nho-lai-tu.js [thư mục ảnh]`.

### 2026-12-22 · Bản 2026-12-22u – Tự ra bài đúng lỗi con hay mắc
- Nhận lỗi lặp lại từ câu con đã làm: Toán (quên nhớ, nhớ thừa, quên mượn, quên trả 1, nhầm dấu, toán lời văn chọn nhầm cộng/trừ, lệch 1...), Tiếng Việt (ng/ngh, c/k, g/gh, ch/tr, s/x, l/n, d/gi/r), Tiếng Anh (hai từ hay nhầm nhau).
- Bài hôm nay: việc "🔧 Gỡ chỗ khó" nhắc lại câu con từng sai, nêu cách làm rồi luyện 6 câu, chọn 1 lần như bài Ôn tập, sai thì chữa bài. Mùa ôn thi: chỉ ngày không ra đề, đứng sau bài yếu nhất.
- Dạng mới `lm-tru` (từng bước trừ có nhớ, lời theo SGK Toán 2 KNTT tập 1, Bài 22).
- Góc bố mẹ: một dòng ở Tổng quan, thẻ "🔧 Lỗi con hay mắc" ở Học tập (bằng chứng, cách giúp, lỗi đã đỡ).
- Kiểm thử: `node tests/v2/cong-cu/loi-hay-mac.js [thư mục ảnh]`.

### 2026-12-22 · Bản 2026-12-22t – Tách code thành từng phần (bố mẹ yêu cầu 22/12)
- App không đổi gì với con và bố mẹ: vẫn một file `index.html`, cùng dữ liệu, cùng màn hình. Không tách thành nhiều file lúc chạy để tránh máy con tải lệch bản và để học được khi mất mạng.
- `src/` gồm 43 phần theo chức năng; `cong-cu/ghep.js` ghép lại, có `--kiem` (GitHub chạy mỗi lần đẩy) và `--tach`.
- `FUN` là danh sách trò chơi duy nhất (thay `FUN`, `GAMES`, `funList`, bảng trong `playFun`). `CONG_TAC` là danh sách nút bật/tắt duy nhất.
- `parentAll` chia theo trang: `giaoBaiThemHtml/On`, `soanDeHtml/On`, `thietLapHtml/On` (5 mục `tl…Html`). **Quy tắc:** cả ba trang luôn được vẽ, trang không xem thì ẩn; không giữ `customDraft` trong biến riêng qua các nút.
- Đã so bản cũ và mới với cùng dữ liệu, cùng giờ, cùng số ngẫu nhiên: mọi bài, chặng, trò chơi và Góc bố mẹ giống nhau.

### 2026-12-22 · Bản 2026-12-22s – Trò chơi đổi câu hỏi sau mỗi ván
- **Lỗi:** Bắt bong bóng và Ô cửa bí mật chỉ lấy từ của một bài (thường 3 từ cho 5 câu) nên ván nào cũng y như nhau; Câu cá lặp 7 chữ cái; Qua suối chỉ một bài nên hay gặp lại câu.
- Bắt bong bóng, Ô cửa, Câu cá: trộn từ, chữ cái của các bài Tiếng Anh con đã học. Qua suối: tối đa 2 câu dạng khác từ bài Toán đã học, còn lại theo bài đang chọn.
- Cửa hàng, Đồng hồ, Cân: đổi món, giá, hoạt động, giờ, số cân; Săn hình đổi thứ tự hình cần tìm.
- Giới hạn: con mới học một bài Tiếng Anh thì từ vẫn lặp, vì trò không hỏi từ chưa học.
- Kiểm thử: `node tests/v2/cong-cu/tro-choi-moi.js` (chơi 5 ván mỗi trò, đếm câu trùng).

### 2026-12-22 · Bản 2026-12-22r – Danh sách của con chia hai nhóm, khuyến cáo khi giao nhiều
- Máy con (`tdKid`): có bài bố mẹ giao thì chia "🎯 Bố mẹ giao" và "📅 Bài hôm nay", mỗi nhóm có số đã xong. Nhóm trên dài hơn 5 bài thì thu gọn. Không có bài giao thì như cũ. Thứ tự làm bài không đổi.
- Máy bố mẹ: khuyến cáo ở Tổng quan và Giao bài khi con còn từ 3 bài giao chưa làm, hoặc từ 2 bài mà ước tính lâu hơn giờ học một ngày; lời nhắc hiện ngay khi bấm Giao. Bỏ mức chặn 12 bài.
- Đồng bộ: máy chủ bỏ khoá dài hơn 300 ký tự, nên giờ con làm xong (`asd`) chia thành `asd`, `asd1`–`asd3` (đọc qua `asdAll`), kế hoạch báo về (`tp`) gộp bớt bài giao thành `n:<số bài>` thay vì cắt cụt.
- **Quy tắc:** đọc giờ làm xong qua `asdAll()`, không đọc thẳng `X().asd`. Kiểm thử: `node tests/v2/cong-cu/giao-nhieu-bai.js`.

### 2026-12-22 · Bản 2026-12-22q – Ô "Bài hôm nay ở lớp" đủ ba môn, không lẫn đề
- **Lỗi:** ô "Bài Toán hôm nay ở lớp" lấy mọi mục Toán có tuần học, kể cả đề (tuần 17 có 6 bài học lẫn 7 đề). Nay chỉ còn bài học, chia nhóm Tuần này, Tuần trước, Tuần sau. Lựa chọn cũ đang trỏ vào đề thì bỏ qua.
- Thêm ô Tiếng Việt (tuần ±1) và Tiếng Anh (16 Unit, 2 bài ôn; sách Anh không gắn tuần). Lưu chung `X().plan.v={d,u,tv,en}`, `u` vẫn là Toán; chỉ có hiệu lực trong ngày.
- `clItems`: bài đã đủ sao thì giao làm lại chặng luyện (`re`) một lần; trước đây chọn bài đã xong thì không có gì xảy ra. "Học tiếp" (`nextMore`) không lặp bài này.
- `planKeep`: đổi lựa chọn giữa buổi giữ việc đã xong, không giao thêm môn đã học xong, không làm mất đề đang chờ hôm nay.
- Thông báo máy con nêu đúng bài vừa chọn của từng môn; bỏ chọn thì không báo.
- Lịch ôn thi (`exRows`): đề bố mẹ đã giao không còn bị xếp lại vào ngày sau.
- Kiểm thử: `node tests/v2/cong-cu/bai-o-lop.js`.

### 2026-12-22 · bản 2026-12-22p · Hướng dẫn cho bố mẹ cập nhật theo 22a–22o
- `huong-dan.html`: thêm mục "📝 20 đề Toán thi học kì 1 của bố mẹ" (chỗ tìm trên máy bố mẹ và máy con, ghi chú "chưa học: câu…", "câu khó", không xoá, không tính giới hạn 50 đề); tối đa 12 bài giao chưa làm; câu nâng cao tách khỏi đề theo chủ đề; Góc bố mẹ 4 khu (thêm 🎯 Giao bài vào sơ đồ); thẻ 📘 Toán theo chủ đề + ô Sắp tới + nút "＋ Giao … bài cần ôn"; lịch ôn thi lấy đề từ đâu.
- Sửa câu cũ: kho bài kiểm tra (Anh 2 đề cuối kì, Việt 3 đề + 4 Luyện viết, Toán 31 + 20 đề); đọc hiểu Tiếng Việt có ở cả 35 tuần (tuần 1–18 4 câu, từ tuần 19 6 câu); nút "Nghe âm và từ". Sửa thẻ `</div>` thừa ở mục 9.
- Chỉ đổi `huong-dan.html`, `APPV`, `VER`. Không đổi JS app. Ghép trên 22o (6b9600b, giữ âm thanh khi lên bản mới).
- `tests/v2/cong-cu/education-pilot-test.js` (EDU-31 và kiểm nhãn): trước ghi cứng `cubong-v20261222o` / `APPV='2026-12-22o'` nên mọi bản sau đều báo lỗi; nay kiểm `VER` = `cubong-v` + `APPV` bỏ gạch. **Quy tắc:** đổi `APPV` thì `VER` phải theo đúng dạng này.

### 2026-12-22 · Bản 2026-12-22o – Giữ âm thanh khi lên bản mới, tự kiểm thử khi đăng
- `sw.js`: file .mp3 lưu ở kho riêng `cubong-am-thanh`, không bị xoá khi đổi `VER`; lần đầu lên bản này, âm thanh đã lưu ở kho bản cũ được chuyển sang. Vẫn ưu tiên lấy từ mạng như trước, nên thu âm lại cùng tên file thì con vẫn nghe bản mới.
- Hai bộ kiểm thử trên GitHub chạy cả khi đẩy thẳng lên `main` (trước chỉ chạy khi có pull request). Kết quả có sau khi đăng, không chặn việc đăng.
- `tests/v2/chay.js`: nhóm S1 báo sai 2–3 ca sao lưu vì app (từ khi có lịch ôn thi) tự ghi kế hoạch hôm nay lúc mở; nay bỏ phần kế hoạch ra trước khi so. Sao lưu/khôi phục của app không đổi.
- Quy tắc: đừng đưa `cubong-am-thanh` vào phần dọn kho cũ.

### 2026-12-22 · Bản 2026-12-22n – Tách câu nâng cao khỏi đề Toán theo chủ đề
- 4 đề t41–t44 không còn câu nâng cao: bỏ `tim-so` (tìm số còn thiếu, SGK Toán 3 Bài 3), `loi-van-2b` (bài toán hai bước, chương trình lớp 3), `dien-dau`, `thoi-gian` (cộng thêm giờ). Các dạng này vẫn có trong nhóm Nâng cao (t22–t25, t45).
- Thay bằng dạng đã học: t41 `loi-van-nhieu`, t42 `loi-van-it` (Bài 13), t43 `bieu-thuc` (tính hai dấu phép tính, SGK tập 1 trang 87, 93, 96) và `kg-lit`, t44 `to-lich` (Bài 30–31). Số câu, thang điểm giữ nguyên.
- 20 đề của bố mẹ GIỮ NGUYÊN từng câu. Trang Giao bài ghi rõ câu con chưa học (`PK_DM`, `pkChua`, `pkNote`): câu 9 của cả 20 đề (Bài 66, tập 2) và 12 câu đề-xi-mét ở 11 đề (Bài 55, tập 2); 8 đề có câu 15 khó.
- `mtMap`: tính hai dấu và so sánh phép tính là dạng SGK (`MT_SGK`), không còn bị ghi "có câu nâng cao".
- **Quy tắc:** đề ngoài nhóm Nâng cao (`grp` khác `mr`) không chứa dạng nâng cao; `node tests/v2/cong-cu/de-hk1.js` kiểm điều này.

### 2026-12-22 · Bản 2026-12-22m – Lịch ôn thi học kì 1 tự động (bố mẹ chốt 22/12)
- Từ 28 ngày trước ngày thi, `getPlan` dùng `examPlan`: cách ngày một đề đứng đầu Bài hôm nay (`exPick`: Toán `tx01`–`tx20`, Tiếng Việt `vk`/`vw`, Tiếng Anh `ke`; tỉ lệ khoảng 5:3:2, môn điểm thấp được thêm phần). Ngày không có đề: bài mới và tối đa 2 bài con còn yếu (`exWeak`), làm lại chặng Luyện tập. Hôm trước và đúng ngày thi: chỉ ôn nhẹ.
- Ngày thi ở `X().ex` (`d`, `s` ngày riêng từng môn, `off`), mặc định tạm tính 11/1/2027. Thẻ `#pvEx` ở trang Giao bài; lịch hiện cho bố mẹ là dự kiến (`exRows`), không lưu.
- Câu sai trong 20 đề Word được nhận về bài ở lớp theo lời đề (`exTopic`).
- **Quy tắc:** đề không bị đánh dấu xong khi bộ đề chưa tải (`exReady`); không ra đề nếu không đủ giờ làm trọn trước khi khoá (`exFit`); bố mẹ đang giao đề thì đề tự động nhường; đổi ngày thi giữa buổi vẫn giữ việc đã xong.
- **Quy tắc:** việc làm lại chặng đã có sao mang cờ `re`, chỉ xong khi con làm lại. Trong mùa ôn, `buildPlan(1)` bỏ đề và không lấy bài học kì 2.
- Kiểm thử: `node tests/v2/cong-cu/lich-on-thi.js`.

### 2026-12-22 · Bản 2026-12-22l – Thêm bài Tiếng Anh, Tiếng Việt (bố mẹ yêu cầu 22/12)
- Tiếng Anh: 2 đề cuối học kì 1 `ke1`, `ke2` (Unit 1–8, 20 câu × 0,5 điểm: nghe chọn hình, nghe trả lời, đọc chọn câu, viết chữ còn thiếu; app tự chấm). Bài ôn `er1`, `er2` thêm chặng "Viết từ" (`rspell`).
- Tiếng Việt: đề cuối kì 1 số 3 `vk3`; 4 bài Luyện viết `vw1`–`vw4` (nghe viết 50–55 chữ, viết đoạn 4–5 câu, bố mẹ chấm); chặng Từ và câu cho tuần 18–35 (`tvc`), nay đủ 35 tuần.
- `cquiz` nhận câu tiếng Anh (`lang:'en'`, `say`, `after`); máy không đọc được thì hiện chữ. Lựa chọn chỉ có một hình thì hiện hình to. Ô gõ đáp án có viền (`--line` trước đây chưa khai báo), tắt tự sửa chữ.
- Quy tắc: chặng thêm vào bài đã đăng thì đánh dấu `x:1` trong danh sách chặng và đặt cuối, để sticker cũ không mất (`done`).
- Quy tắc: đề Tiếng Anh chỉ tự vào Bài hôm nay đúng tuần ghi trong `weeks` (`buildPlan`). Luyện viết không có `weeks` nên chỉ làm khi con chọn hoặc bố mẹ giao.
- Bot `tests/e2e.js` biết gõ `#typedAnswer`.

### 2026-12-22 · Bản 2026-12-22k – Sửa màn trống khi đóng Góc bố mẹ
- **Lỗi (có từ 21/12, #32):** nút "Giao bài", "Kết nối thiết bị", "Đổi tuần học" dùng `data-go` để cuộn tới mục, nhưng bộ nghe bấm chung lại hiểu là lệnh `show()` nên ẩn hết trang chủ; bấm Đóng thì chỉ còn nền. Bị cả ở máy con khi mở Góc bố mẹ.
- **Sửa:** bộ nghe chung bỏ qua `data-u`, `data-go` nằm trong `#modal`; `closeModal` nếu thấy mọi màn đều ẩn thì tự về trang chủ.
- Bấm mở thẻ ở Kỹ năng cũng không còn ngầm mở bài học phía sau.

### 2026-12-22 · Bản 2026-12-22j – Đưa lại 20 đề Toán thi học kì 1 của bố mẹ
- Lỗi: từ 22a, mục "Đề của bố mẹ" ở trang Giao bài chỉ hiện 4 đề mới nhất, 16 đề còn lại phải gõ tên mới thấy. Kho đồng bộ (tối đa 300.000 ký tự) chỉ chứa được khoảng 8 trong 20 đề có hình, nên máy con thiếu đề.
- Thêm `de-hk1.json`: 20 đề Word bố mẹ soạn (300 câu, 72 hình), có sẵn trên mọi máy, id `tx01`–`tx20`, cờ `pk`. Không chiếm kho đồng bộ, không tính vào giới hạn 50 đề, không có nút xoá.
- Đề bố mẹ đã nhập mà trùng hệt câu hỏi với bộ thì gộp vào bộ (`pkMap`): giữ bài đã giao, sao, điểm; bản cũ thành dấu xoá có `to`. Đề khác hoặc đã sửa thì giữ nguyên.
- Trang Giao bài: "Đề của bố mẹ" đứng trước Toán theo chủ đề, có tổng số đề; đề cũ hơn nằm trong mục bấm để mở.
- Đồng bộ: dấu xoá gửi trước để kho có chỗ; kho đầy thì báo đúng là đầy.
- **Quy tắc:** danh sách đề của bố mẹ không được cắt bớt mà không có nút mở hết. Sửa phần này thì chạy `node tests/v2/cong-cu/de-hk1.js`.

### 2026-12-22 · Bản 2026-12-22i – Toán học kì 2: thêm dạng tự gõ đáp án (kế hoạch bố mẹ duyệt 22/12)
- Chủ đề 8 (phép nhân, phép chia, tuần 19–24) trước đây toàn câu chọn đáp án, nay phần lớn con tự gõ: `nhan-y-nghia-go`, `thua-so-tich-go`, `chia-y-nghia-go`, `thanh-phan-chia-go`, `bang-chia-2-go`, `bang-chia-5-go`, cùng `bang-nhan-2-go`, `bang-nhan-5-go` đã có.
- Bài toán lời văn con tự viết cả phép tính: `loi-van-nhan2/5`, `loi-van-chia2/5`, `loi-van-cong3v/tru3v`, `loi-van-cong3k/tru3k` (không nhớ, cho Bài 59, 61). Sắp thứ tự số: `xep-so-tron`, `xep-so-3`.
- `toan.json`: chỉ đổi `gen` của t26–t35, t46, t56, t59, t63–t67, t71–t73, t76, t78 và một phần `exam` của t36, t80. Bài Bảng nhân 2, Bảng chia 2 không còn lẫn câu bảng 5 chưa học.
- Sửa: lời văn phạm vi 1000 có lúc ra phép nhớ 2 lượt (vượt chương trình); phím số ở câu tự gõ và đặt tính hẹp 32px trên điện thoại, nay rộng hết khung; máy tính gõ được bằng bàn phím; câu tự gõ sai lần 1 báo lỗi cụ thể (`errWhy`) như câu chọn. Lỗi mới có trong `ERN` và `PS_ERR`: xep, pheptinh, tinh, doicho, laysai.
- Nguồn: SGK Toán 2 KNTT tập 2, Bài 37 tr.6 và Bài 41 tr.16 (vietjack.com/toan-2-ket-noi), Bài 50 tr.49 và Bài 53 tr.59–60 (loigiaihay.com); lời văn dùng lại đề đã có nguồn.

### 2026-12-22 · Bản 2026-12-22h – Bài đọc Tiếng Việt học kì 2 dài hơn, Tiếng Anh nghe đúng âm (bố mẹ đồng ý kế hoạch 22/12)
- Đọc hiểu tuần 19–35: 17 bài tự biên soạn dài từ 49–78 lên 126–185 tiếng, dài dần theo tuần, chia đoạn; mỗi bài 6 câu (thêm 1 nhận biết, 1 thông hiểu, câu vận dụng để cuối). Không đổi số chặng nên sao giữ nguyên.
- Màn đọc bài hiện trọn bài (`.rdp.full`), màn câu hỏi có nhắc "kéo để đọc tiếp" khi bài dài hơn 400 kí tự. Giọng đọc ghi sẵn `audio/vi/bai-doc-v*.mp3`.
- Tiếng Anh, chặng Chữ cái Unit 1–16: nút "Nghe âm và từ" đọc ÂM của chữ rồi đọc từ (`audio/en/phonics-*.mp3`, khoá `phonics <chữ>`). Phần bảng chữ cái vẫn đọc TÊN chữ.
- Quy tắc: âm lấy bằng cách cắt từ một từ đọc thật (`tests/build-phonics.py`), không cho máy đọc âm rời vì sẽ thêm nguyên âm. `tests/build-audio.py` giữ lại các bản ghi khác. Sửa chữ trong bài đọc tuần 19–35 thì phải ghi lại giọng (tra theo toàn văn).

### 2026-12-22 · Bản 2026-12-22g – Làm gọn trang Thiết lập và Tạo đề
- Thiết lập: 5 mục gập lại, bỏ hàng nút nhảy mục; giờ học tự lưu, bỏ nút Lưu; "Sao lưu Đầy đủ trước" ở mục Bảo mật báo kết quả bằng thông báo nổi.
- Tạo đề: chọn File Word / Dán chữ / Tự soạn rồi chỉ hiện phần đó; Tự soạn chỉ hiện ô hợp với loại câu; đặt tên, mức độ, thời gian để sau khi đã có câu hỏi; ngân hàng câu hỏi gập lại.
- Sửa lỗi cũ: bấm Sửa một câu rồi bỏ dở thì câu đó mất khỏi đề. Nay câu giữ nguyên chỗ, có nút "Thôi sửa".
- Kiểm thử: `node tests/v2/cong-cu/thiet-lap-tao-de.js`.

### 2026-12-22 · Bản 2026-12-22f – giảm thao tác đợt 2
- **Chữa bài:** các bước Toán tự hiện theo giọng đọc (`lnAuto`), con chỉ bấm "Con hiểu rồi" mỗi câu; vẫn bắt buộc, vẫn bấm tay hoặc "Dừng lại" được. Bài chỉ 1 câu (câu "Đến lượt con"): lời giải vừa hiện chính là phần chữa bài, không chữa lại lần hai.
- **Xong Bài hôm nay:** nút "Học tiếp" vào thẳng chặng mới, "Ôn lại" là nút phụ; cửa sổ việc cuối cũng có "Học tiếp".
- **Trang chủ của con:** từ khoảng 3,8 màn hình (môn Toán, máy 390x844) còn khoảng 1,4.
- Kiểm thử: `giao-bai-hai-may.js` chờ `#map button` có mặt thay vì nhìn thấy.

### 2026-12-22 · Bản 2026-12-22e – Tiếng Việt: sai nhiều thì chưa nhận sao (bố mẹ yêu cầu 22/12)
- Nghe chọn từ, Điền vần, Đọc hiểu (và các cấp ng/ngh dùng chung `vlv`), Từ và câu: phải đúng ngay lần đầu khoảng 2/3 số câu mới nhận sao (`need23`: 3→2, 4→3, 5→3, 6→4, 8→5), cùng mức Thử thách Toán. Trước đây làm hết là có sao.
- Chưa đủ thì vẫn chữa bài, rồi hiện "Gần được rồi!" (`starMiss`) với Làm lại / Để lần sau. Để lần sau trong Bài hôm nay thì "Học tiếp" chuyển sang việc khác trước (`PSKIP`).
- Quy tắc: sao đã có không bị mất. Vẫn 2 lần chọn mỗi câu: dùng `meta.need`, không dùng `pass` (hạ còn 1 lần).

### 2026-12-22 · Bản 2026-12-22d – giảm thao tác đợt 1 (bố mẹ chọn 22/12)
- **Con:** bài giảng Toán tự chạy, trước đây con phải bấm "Tiếp" 9–16 lần; bài mẫu thứ hai thành câu con tự làm (có ghi nhật ký như câu khác); học xong luyện tập luôn. Kế hoạch của ngày đang dở giữ nguyên, có hiệu lực từ ngày hôm sau.
- **Bố mẹ:** Tổng quan từ 3,4 màn hình còn khoảng 1,1; nút "Xem câu sai", "+15 phút" khi con sắp hết giờ, nút Giao ở gợi ý và ở từng kỹ năng (`gxBtn`, `gxOn`, chỉ gọi `giveIt`). Làm mới 20 giây giữ nguyên vị trí cuộn và phần đang mở.
- Hai chặng của cùng một bài hiện chung một dòng trong danh sách bên bố mẹ (`tdRows`).
- Kiểm thử: `giao-bai-hai-may.js` đổi cách chờ trang bố mẹ, và so tên bài thay vì đếm số việc.

### 2026-12-22 · Bản 2026-12-22c – Tiếng Anh, Tiếng Việt: sửa lỗi và ôn thi cuối kì 1 (bố mẹ chọn 22/12)
- Tiếng Việt: sửa 6 từ sai hoặc không hợp phần chính tả; thêm câu cho các cặp chính tả còn thiếu (hỏi/ngã, g/gh, ip/iêp, it/uyt...). Tuần 1–17 thêm chặng "🏷️ Từ và câu" (`tvc`, `vtc`). Hai đề cuối học kì 1 `vk1`, `vk2` (đọc hiểu, từ và câu, nghe viết, viết đoạn; bố mẹ chấm phần viết).
- Tiếng Anh: mẫu câu theo sách cho Unit 2, 4–8, 14–16; Unit 14 thêm sixteen–nineteen. Hai bài ôn `er1` (Unit 1–4), `er2` (Unit 5–8): `rpick`, `rans`, `rsto`.
- Sửa: Điền vần che nhầm chữ ("bạ__ Nam") dùng `gapQ`; Nghe chọn từ không còn hiện hình lộ đáp án khi đọc được từ; nút chữ cái ghi đúng là "Nghe chữ và từ"; tiêu đề bài ghi "Tuần n"; dải hành trình 6 chặng trở lên không bị cắt (`.trip.lots`).
- Ghi âm sẵn thêm 330 tệp tiếng Việt, 50 tệp tiếng Anh.
- Quy tắc: tiến độ lưu theo vị trí chặng, nên **chặng mới luôn đứng CUỐI bài, không chèn vào giữa, tối đa 8 chặng**. Bài đã đủ các chặng cũ vẫn giữ sticker dù chưa làm "Từ và câu" (`done`).
- Quy tắc: bài ôn (`kind:'enr'`) và đề (`cquiz`) không có hoặc để trống `words`; code dùng `u.words` phải có `||[]`. Câu trắc nghiệm trong đề không đặt `type`; `type:'essay'` là câu bố mẹ chấm.
- Quy tắc: thêm từ/câu mới thì ghi âm luôn vào `audio/en` hoặc `audio/vi` và thêm vào `index.json` theo `akey`.

### 2026-12-22 · Bản 2026-12-22b – Toán theo chủ đề ở trang Giao bài (bố mẹ chọn cách xếp 22/12)
- Trang Giao bài: thêm thẻ "📘 Toán theo chủ đề" (`mtMap`, `mtNext`, `mtHtml`, `mtOn`). Chủ đề đang học mở sẵn, các chủ đề khác gập theo học kì, phần nâng cao để riêng. Đề kiểm tra nằm dưới chủ đề cuối cùng nó kiểm tra, mở ra xem đề gồm bài nào và bài nào con còn yếu.
- Ô "Sắp tới": kì kiểm tra gần nhất theo tuần học, một nút giao tối đa 5 bài con còn yếu (vẫn giữ giới hạn 12 bài của `giveIt`).
- Gợi ý phía trên chỉ còn Tiếng Việt, Tiếng Anh (tối đa 3), vì Toán đã có trong khung.
- Quy tắc: `toan.json` không đổi; bài/đề mới tự vào khung theo `chap`, `gen`, `grp`, `sgk`. Mỗi bài, đề chỉ nằm một chỗ. Trang Giao bài lúc mới mở vẫn dưới 2,5 màn hình điện thoại.

### 2026-12-22 · Bản 2026-12-22a – giao bài hai máy, trang Giao bài gọn, đọc hiểu và hình học HK1
- **Giao bài:** sửa lỗi đề riêng/đề biến thể không sang máy con và máy con mất hết bài; lưu đề xong không còn lỗi JS. Máy con báo lại "đã nhận", "đã xong", Bài hôm nay của con. Máy chủ đồng bộ cần **Code-v5** để đề riêng, đề biến thể, tự luận sang máy khác; chưa cập nhật thì app vẫn chạy như cũ và báo rõ.
- **Trang 🎯 Giao bài** tách khỏi Thiết lập, còn khoảng 2 màn hình điện thoại (trước hơn 10): app tự giao, giao thêm 1 chạm có gợi ý + ô tìm, danh sách đã giao, đề của bố mẹ; phần ít dùng gập vào "Tuỳ chọn thêm". Trang tạo đề mở riêng.
- **Tự luận:** bố mẹ chấm trên máy bố mẹ, xem được nét viết tay của con. Câu điền: bỏ qua dấu cách ("24+15=39" = "24 + 15 = 39").
- **Tiếng Việt:** thêm chặng Đọc hiểu (đoạn tự soạn, 4 câu) cho tuần 10–17, 19–26; viết lại phương án sai của các câu dễ đoán (đáp án đúng dài nhất: 55/76 câu → 41/140 câu).
- **Toán:** t81 Điểm, đoạn thẳng, ba điểm thẳng hàng (Bài 25, 27), t82 Xem lịch tháng (Bài 30–31); 6 dạng mới, thêm vào t15, t16, t51, t52.
- Nhỏ: máy con hỏi máy chủ gọn hơn (`lite`), nút "Theo chủ đề/Theo tuần" đủ 48px, lời chào ngắn lại, khung đọc hiểu cao hơn.

### 2026-12-19 đến 21 · Ghi bù các bản sửa trên GitHub (21a–21f)
- Giao bài theo chế độ hiển thị, tạo đề riêng (nhập tay, Word, đường link), ngân hàng câu hỏi, câu điền đáp án và tự luận (viết tay, giọng nói), đề Toán biến thể sau đề kiểm tra, Tiếng Việt đủ 35 tuần, ngân hàng Toán theo chủ đề/tuần, thông báo bản mới, sửa chồng tiếng (`yes()` không phát lời khen để không đè tiếng đọc).

### 2026-12-19 · PR nháp Giai đoạn 2 – sửa metadata bài Toán t10
- Đổi chap của t10 (Bài 13–14, bài toán nhiều hơn/ít hơn) từ Chủ đề 4 về Chủ đề 2: Phép cộng, phép trừ trong phạm vi 20.
- Đối chiếu tài liệu hướng dẫn giáo viên Toán 2 KNTT và SGK: Bài 13 thuộc Chủ đề 2. Không thay generator, câu hỏi, đáp án hoặc dữ liệu học.
- Chỉ nằm trên nhánh PR nháp; chưa merge/đăng app. Nguồn đối chiếu: https://medialib.qlgd.edu.vn/Uploads/THU_VIEN/shn/3/1823/UserFiles/29-cf9ec60c-1ed3-4d2d-8162-6d50b7d2392f.pdf#page=62.


### 2026-12-19 · bản 2026-12-19s · Giai đoạn 1: an toàn dữ liệu (đang chờ bố mẹ duyệt PR)
- Khôi phục sao lưu kiểm tra schema 0/1, loại tệp, SHA-256, danh sách khoá, kiểu dữ liệu và giới hạn dung lượng trước khi hiển thị nút xác nhận.
- Trước khi khôi phục, tạo bản sao lưu Đầy đủ; nếu không tạo được bản sao lưu thì dừng, không đụng dữ liệu hiện tại.
- Khôi phục theo giao dịch: loại bỏ khoá Cú Bông cũ không còn trong tệp, ghi dữ liệu mới; nếu thao tác xoá/ghi lỗi thì rollback toàn bộ khoá `shushi_*`/`cb_*` về snapshot trước đó. Giữ vai trò/mật khẩu và cài đặt cục bộ được bảo vệ.
- Bản sao lưu Gọn không có `shushi_scr`: giữ nét vẽ nháp đang có trên máy đích, không xoá hoặc ghi đè.
- `save()` và `LW()` không còn nuốt im lặng lỗi ghi: hiện cảnh báo một lần khi bộ nhớ đầy.
- Bổ sung TC-SL-14..19: rollback khi lỗi giữa chừng, dừng nếu sao lưu trước thất bại, từ chối schema/khoá/giá trị dữ liệu không hợp lệ, giữ nét vẽ khi khôi phục bản Gọn. Tăng APPV và cache service worker.
- Phạm vi: không đổi cấu trúc dữ liệu, logic học, đồng bộ hoặc Apps Script. Chưa chạy Playwright/Chromium trong môi trường thực thi hiện tại; các ca kiểm thử đã được bổ sung nhưng cần chạy trước khi merge/đăng.
 
### 2026-12-19 · Cải tiến UI/UX tài liệu hướng dẫn cho bố mẹ (đang chờ duyệt PR)
- Làm mới phần trình bày `huong-dan.html`: nhận diện xanh dương/vàng theo Cú Bông, bố cục mobile-first, tiêu đề và mục lục trực quan, các thẻ gợi ý lối đi nhanh.
- Thêm sơ đồ điều hướng 3 khu Tổng quan / Học tập / Thiết lập; trình bày trực quan 4 trạng thái kỹ năng; chuyển hướng dẫn kết nối thiết bị thành quy trình từng bước.
- Tăng khả năng đọc: phân cấp tiêu đề, khoảng trắng, khối lưu ý/cảnh báo, vùng chạm dễ bấm, hỗ trợ giảm chuyển động và in tài liệu.
- Sơ đồ trong tài liệu là minh họa điều hướng, không giả làm ảnh chụp giao diện. Không sửa `index.html`, dữ liệu học, logic đồng bộ, Apps Script hoặc bản đang chạy. Chỉ cập nhật tài liệu trên nhánh PR để bố mẹ xem xét.


### 2026-12-19 · bản 2026-12-19r · Góc bố mẹ V2: 3 khu Tổng quan / Học tập / Thiết lập (bố mẹ duyệt đăng 19/12 ~13:31 giờ VN; làm trên nhánh `feature/parent-ui-v2`, mốc lùi `backup/truoc-19r` = 19q 2c65ac1)
- Theo prototype bố mẹ gửi (`cu_bong_goc_bo_me_v2_prototype.html`) và chỉ thị UI/UX Góc bố mẹ V2. Chỉ sắp lại giao diện: KHÔNG đổi khoá `shushi_*`/`cb_*`, đồng bộ (sync/pull/syncNow/famSet/famNew), mã gia đình, mật khẩu (adultGate/pwSet), sao lưu/khôi phục (saoLuu/khoiPhuc), Xoá tiến độ (rsDo, bấm 2 lần), Apps Script.
- 4 tab cũ (🌟 Tóm tắt, 📊 Hôm nay, 📝 Xem lại bài, ⚙️ Tiến độ & cài đặt) → 3 khu: **🏠 Tổng quan** (`parentSum`: phút/câu hôm nay, theo môn, 4 nhóm kỹ năng, 1–2 gợi ý kèm căn cứ, bài hôm nay, 🟢 Con đang học + tự cập nhật 20 giây chuyển từ tab Hôm nay), **📚 Học tập** (`parentLearn` 🧩 Kỹ năng: lọc môn/mức, Vì sao (psWhy), lỗi hay gặp, câu sai làm bằng chứng, gợi ý, tiến độ theo tuần, so với tuần trước, mCard; `parentRev` 📝 Bài con làm giữ nguyên; `parentAch` 🏅 Thành tích: huy hiệu, lịch sử, điểm kiểm tra, bảng sao), **⚙️ Thiết lập** (`parentAll`, 5 mục: Học tập · Trải nghiệm · Kết nối thiết bị · Sao lưu và khôi phục · Bảo mật, Xoá tiến độ trong ô "Thao tác cần cẩn thận" kèm nút Sao lưu Đầy đủ trước).
- Giữ mọi id cũ; `data-pt` cũ vẫn chạy (`day` → Tổng quan, `rev` → Bài con làm); `__cb.parent()` mở Tổng quan. Ô "Đây là máy của bố mẹ" (`#roleP`) chuyển vào mục Kết nối thiết bị, cạnh ô mã. Bỏ ô biệt danh trùng `#nick` (giữ `#kidName`/`#saveName`, cùng khoá). Thẻ cảnh báo dữ liệu `CB.canhBao()` hiện ở đầu Tổng quan và Thiết lập (trước đây hiện 2 lần trong cùng tab).
- `modal()` thêm lớp `.wide` (khung 1100px) khi là màn Góc bố mẹ; CSS mới tiền tố `.pv*`, dùng biến màu (chế độ tối đúng). Thiết lập vẽ lại giữ chỗ cuộn; đổi tuần/bài/vai trò không tự đồng bộ lại (`parentAll(1)`).
- `huong-dan.html`: bảng "Ba khu trong Góc bố mẹ" và mọi chỗ chỉ đường theo tên mới.
- **Quy tắc:** mọi số trên Góc bố mẹ lấy từ dữ liệu thật trên máy; thiếu thì ghi "Chưa đủ dữ liệu". Mức kỹ năng luôn ghi là nhận định của máy và có "Vì sao".

### 2026-12-19 · bản 2026-12-19q · Hướng dẫn cho bố mẹ bổ sung theo 19d–19p
- `huong-dan.html`: thêm Toán đủ cả năm (HK2 đến Bài 75, đề cuối năm, câu tự gõ đáp án), Bài thử 2 tuần (Cộng có nhớ 4 cấp tự gõ, ng/ngh, đọc hiểu), dải hành trình, Cùng học từng bước (Tiếp →, que tính), sai màu cam không kêu, câu tự gõ sai lần 1 chỉ chỉ lỗi, màn Toán co vừa điện thoại, bản đồ đảo (Anh mỗi đảo một học kì, máy tính trải ngang), trỏ ô "ℹ️ Về chương trình" thay vì viết cứng số chặng; đồng bộ chung tiến độ (sao, mức thành thạo), "Nhập mã khác", Xoá tiến độ khi đã nối mã, chuyển khi không có mạng; tên nút Sao lưu đúng app. Sửa: Tiếng Việt 3 chặng + Xếp tranh chỉ bài có truyện; "🔊 Nghe lại".
- Chỉ đổi `huong-dan.html`, nhãn `APPV`, `VER` sw.js. Không đổi JS app, id nút, khoá dữ liệu. Ghép trên 19p (e6b1057).

### 2026-12-18 · bản 2026-12-19p · Toán học kỳ 2 còn thiếu (Bài 46–75) và ôn tập HK1 (Bài 33–36)
- Thêm 26 bài học t50–t75 theo SGK Toán 2 KNTT: Chủ đề 7 (Bài 33–36, chèn trước Chủ đề 8), Chủ đề 9–14 (Bài 46–75, chèn trước t37). Mỗi bài có `sgk`, `weeks` (theo kế hoạch dạy học tham khảo trong `ke-hoach-v2/s4a`) và trường mới `nguon` (sách, bài, trang; đối chiếu lời giải vietjack.com/toan-2-ket-noi; Chương trình GDPT 2018 môn Toán lớp 2).
- Thêm 4 bài kiểm tra t76–t79 (`lv` Cấp 9–12) và Đề kiểm tra cuối năm t80 (6 bài, 10 điểm, `lv` Cấp 13).
- 18 dạng Toán mới: `khoi-tru-cau`, `tram-chuc-ng`, `so-tron-tram`, `ss-tron-tram`, `so-3-chu-so`, `tong-tram-chuc`, `ss-3-chu-so`, `do-dai`, `tien-vn` (tờ 100/200/500/1000 đồng), `dt-cong-kn3`, `dt-cong-nho3`, `dt-tru-kn3`, `dt-tru-nho3` (đặt tính 3 chữ số, có nhớ đúng 1 lượt theo chương trình), `nham-tron-tram`, `loi-van-cong3`, `loi-van-tru3`, `kiem-dem`, `bieu-do-tranh`, `kha-nang`; và bản tự gõ của dạng cũ `gap-khuc-go`, `kg-lit-go`, `hon-kem-go`, `bang-nhan-2-go`, `bang-nhan-5-go`, `loi-van-nhan-go`, `loi-van-chia-go`.
- Câu tự gõ đáp án `q.typ` (+ `q.unit` hiện đơn vị cạnh ô): `typUI` dùng chung bàn phím `[data-d]` của đặt tính, gõ từ trái sang phải, có trong Luyện tập, Thử thách, bài kiểm tra và đề thi. Tồn tại song song với `q.num`/`numPad` của Bài thử 2 tuần (19i); sau này nên gộp làm một.
- `colHint3`: gợi ý đặt tính 3 chữ số theo hàng đơn vị, chục, trăm (số 2 chữ số vẫn dùng `colHint` cũ). `q.nocol`: câu đếm/đổi đơn vị không hiện tab Đặt tính ở giấy nháp.
- Bot test (`tests/e2e.js`) hiểu câu `typ`. Đã chạy: 89 dạng Toán × 300 đề không lỗi; bot làm xong mọi chặng của t50–t80 và các bài cũ t3, t8, t9, t17, t26, t34, t36, t43, t49, tp1.
- Quy tắc giữ nguyên: gợi ý không trừ điểm (hintMax), chữa bài fixFlow, LIM, nháp đặt tính & p.free bài lời văn, không bật đánh giá năng lực.
- Ghép trên 19o (b38d6b9): giữ giao diện gọn 19j, sửa bài thử 19l, bản đồ đảo 19m, ô Về chương trình 19o. Nhãn 19p (sau 19o) thay cho 19n dự kiến.

### 2026-12-19 · bản 2026-12-19o · Ô "Về chương trình" đúng app, kiểu nổi 2.5D nhẹ (bố mẹ duyệt đăng 19/12 ~11:08 giờ VN; nhãn 19n để cho bản Toán HK2)
- Lời cũ của Tiếng Anh ghi sai "Mỗi đảo 5 chặng": thật ra mỗi **đảo** là một học kì (Học kì 1 Unit 1–8, Học kì 2 Unit 9–16), mỗi **Unit** có 5 chặng.
- `#subjNote` đổi từ đoạn chữ xám (`<p class="note">`) thành thẻ `.abt` dựng bằng `aboutDraw()` trong `renderMap()` từ dữ liệu thật: tên sách (`SUBJ[..].book`), số bài/đề, các đảo, các chặng lấy thẳng từ `STEPS_EN/STEPS_T/STEPS_V` (đổi chặng thì ô tự đổi theo), phần Học thêm Tiếng Anh liệt kê 4 bài chữ cái + 8 chủ đề từ vựng và chặng của chúng (`STEPS_ABC/STEPS_VOC`). `SUBJ[..].note` bỏ, thay bằng `book` + `tip`; giữ câu "Tuần học tính từ ngày khai giảng…" cho Toán/TV.
- Kiểu 2.5D chỉ CSS (bóng đổ, gradient), theo tông "Áo nổi"; dùng biến màu nên chế độ tối vẫn đúng. Không đổi khoá dữ liệu, id nút, bot test.
- Kiểm: 390px và 1440px cả 3 môn; e2e `--quick --only=u1` không lỗi.
- **Quy tắc:** chữ giới thiệu chương trình không viết tay số chặng/đảo nữa, luôn sinh từ dữ liệu.

### 2026-12-19 · bản 2026-12-19m · Bản đồ đảo trên máy tính trải hết bề ngang (bố mẹ duyệt đăng 19/12 ~09:55 giờ VN)
- Bản đồ đảo ở trang chủ (`#islands`, nằm trong lưới `.map`) trước chỉ chiếm 1 cột (~250px) trên máy tính → nay trải hết bề ngang (`.map>.islands{grid-column:1/-1}`). Ít đảo thì căn giữa (margin auto đảo đầu/cuối), nhiều đảo thì vẫn vuốt ngang, cú vẫn ở giữa đảo đang học.
- Điện thoại không đổi (vốn đã vừa màn hình, 1 cột). Không đổi JS, khoá dữ liệu, id nút.
- Kiểm: 1440/1024/390/360px bản đồ rộng bằng khung bài, không tràn ngang trang.

### 2026-12-19 · bản 2026-12-19l · Sửa nhỏ bài thử
- Câu "Phép tính nào đúng?" (`pc2-dung`) đôi khi có 2 lựa chọn giống hệt nhau (bot phát hiện, khoảng 1/300 đề): nay 4 phép tính luôn khác nhau. Nhãn 19k để dành cho bản Toán HK2 chưa đăng.

### 2026-12-18 · bản 2026-12-19j · Giao diện gọn cho bé (S9, bố mẹ duyệt bản thử; ĐÃ ĐĂNG 19/12 ~00:35 giờ VN, commit 5a9e952, Pages success)
- **Dải hành trình** (`#trip`, `tripDraw(i)`) dưới tiêu đề màn làm bài: các chặng của bài + ⭐ Xong, chặng đang làm sáng vàng, chặng xong có ✓. Nằm NGOÀI `#playTitle` (playTitle được ghi vào nhật ký `LIVE`/`logAns`). `show()` xoá dải; chỉ `play()` vẽ lại. Co theo `.fit2`/`.fit3`.
- **Học bài mới từng bước** (`tlearn` → `lsteps(u)`): đoạn `intro` dài tách thành từng câu ngắn (câu dưới 5 chữ ghép với câu trước), mỗi màn 1 câu, tự đọc, nút `#go` "Tiếp →", bước cuối "Xem ví dụ →" rồi vào bài mẫu như cũ. Bài t8 (cộng có nhớ), t9 (trừ có nhớ) có 6 bước riêng kèm hình bó que tính (`LVIS`). Nút "🔊 Nghe lại" thay "Nghe Cú Bông giảng".
- **Khi sai:** đáp án chọn sai màu cam dịu (`.opt.no`), không còn âm báo sai (`beep(false)` im lặng); lời báo trong Luyện tập/Thử thách Toán dùng `errWhy` nếu có ("Gần được rồi! Con quên nhớ…").
- Giữ nguyên: số lần chọn, gợi ý 10%, chữa bài, tự sang chặng, micro, vừa màn hình, id nút bot test.
- Chưa làm (để sau): cho bé tự gõ đáp án ở Luyện tập (thuộc thử nghiệm chất lượng bài học), các màn còn lại (trang chủ, chọn bài, ôn tập).
- Bản thử đã duyệt: https://claude.ai/artifact/QrXNRiaV2N5bMdtZBXKB4N. Kiểm thử: e2e t8, t9, t4, v10, u1 và bài thử 2 tuần không lỗi; 1440/768/390/360px không cuộn ở màn học.
- **Quay lại bản trước:** nhánh `backup/truoc-19j`.

### 2026-12-19 · bản 2026-12-19i · Bài thử 2 tuần: Cộng có nhớ, ng/ngh, đọc hiểu
- Toán: bài mới **🧪 Bài thử · Cộng có nhớ: 4 cấp** (`tp1`, nhóm "🧪 Bài thử 2 tuần"): Cùng học + Cấp 1 Tính (NB) · Cấp 2 Hiểu vì sao (TH: viết mấy/nhớ mấy, tìm chỗ bạn sai, vì sao viết 3 nhớ 1, phép tính nào đúng) · Cấp 3 Giải toán (VD: 4 cách hỏi "có tất cả", "cả hai ngày", "nặng/nhiều/dài hơn", "bò hai đoạn") · Cấp 4 Thử thách mới (VDM: bài 2 bước, chum nào nhiều nước nhất). 11 dạng `pc1-…pc4-…`, nguồn từng dạng ở `PILOT_SRC` (Toán 2 KNTT tập 1, Bài 19–21, tr.72–80).
- **Câu tự gõ đáp án** (`q.num=1`): bàn phím số trên màn (`numPad`, nút ≥ 48px, gõ được bằng bàn phím máy tính). Sai lần 1: hiện lỗi cụ thể (`errWhy`, vd quên nhớ) + gợi ý cách làm, KHÔNG hiện các bước có đáp án; lần 2 sai mới hiện đáp án + cách làm (giữ `LIM.practice=2`). Câu tự gõ vẫn có `opts` để trò chơi/kiểm tra đầu vào dùng dạng chọn. `psTyped` tính `q.num` là câu tự nhập.
- Tiếng Việt: **🧪 Phân biệt ng / ngh: 4 cấp** (`vp1`, 19 câu cố định, mỗi câu có `lv`, `src`, `st:"da-doi-chieu"`, `why`) và **Đọc hiểu: 2 bài đọc ngắn** (`vp2`, đoạn văn TỰ SOẠN, ghi rõ trên màn; 4 câu/bài: chi tiết, trình tự, vì sao, ý chính). Chặng mới `vlv`; sai thì hiện "Vì sao" (`q.why`), chữa bài cũng hiện `why`.
- Bài có `lvls` dùng chặng `tlv`/`vlv` (stepsOf). Không đổi khoá dữ liệu `shushi_*`; nhật ký ghi `g` = tên dạng (cấp + khuôn câu nằm trong tên dạng).
- Quy tắc: nội dung bài thử do Claude đối chiếu SGK, ghi nguồn; bố mẹ không duyệt từng câu. Chưa bật đánh giá năng lực. Hướng dẫn quan sát 2 tuần: thư mục dự án `thu-nghiem-2-tuan/`.

### 2026-12-18 · bản 2026-12-19h · S3 đồng bộ v4 (ĐÃ ĐĂNG 19/12 ~00:10 giờ VN; Apps Script thật lên Phiên bản 5 = Code-v4 lúc 00:15, giữ link cũ; lùi: Triển khai → Quản lý → bút chì → chọn Phiên bản 4)
- App gửi thêm `g` (thế hệ, máy chủ cấp, lưu `cb_g`), `m` (mức thành thạo `shushi_mst` thay đổi từ `cb_mt`, tối đa 400 mục/lần, kèm hộp b và ngày hẹn d), `ms` (mốc giờ máy chủ `cb_ms`, lùi 60 giây). `syV4()` xử lý phản hồi: máy chủ có thế hệ mới hơn → cất sao cũ vào `cb_snap`, lấy sao chung của gia đình; gộp mức thành thạo theo từng khoá (lần làm mới hơn thắng). sendBeacon không gửi `m`.
- Nút Xoá tiến độ (`rsDo`/`syReset`) khi đã nối mã: xoá trên máy chủ bằng khoá quản trị `cb_ak` (lần xoá đầu đặt khoá; máy khác không có khoá bị từ chối, không xoá). Máy chủ cũ (v3): xoá trên máy này như trước và báo sao có thể hiện lại. Mất mạng/máy chủ bận: không xoá, báo.
- Dùng mã gia đình khác → đặt lại `cb_g/cb_ms/cb_mt`. Khôi phục sao lưu không ghi `cb_g, cb_ms, cb_mt, cb_snap` (tệp sao lưu có chứa `cb_ak`, giữ riêng).
- Máy chủ Code-v4 (`tests/v2/cong-cu/gs-v4.js`): `g` + khoá quản trị (băm SHA-256, đổi khoá `op:'rotate'`), mức thành thạo chia 8 phần `m<mã>_<i>`, cài đặt chung riêng `x<mã>` (huy hiệu tới 4000 ký tự). Máy app cũ không gửi `g`: sau lần xoá đầu tiên không ghi được sao (điểm, nhật ký vẫn nhận) cho tới khi tải bản mới.
- Kiểm thử: `node tests/v2/cong-cu/sync-v4.js .` 20/20 đạt (gồm app mới + máy chủ cũ); e2e --quick không lỗi; nhóm S1 13/13.
- Quay lại bản trước: `git revert` commit này (nhánh mốc `backup/truoc-19h`).

### 2026-12-18 · bản 2026-12-19g · Tab 🌟 Tóm tắt trong Góc bố mẹ (Dashboard bản đầu)
- Góc bố mẹ mở vào tab mới **🌟 Tóm tắt** (`parentSum`); 3 tab cũ giữ nguyên (`parent()` vẫn có, bot test vẫn gọi). Nút 👨‍👩‍👧 và nút "📊 Xem bài con làm" của máy bố mẹ mở tab này.
- 6 ô trả lời nhanh: hôm nay học gì/bao lâu, đã làm tốt, cần bố mẹ giúp (+ đang tiến lên), chưa đủ dữ liệu, so với tuần trước (cần ≥ 3 câu và ≥ 2 ngày mỗi tuần), một việc bố mẹ thử (theo lỗi `errWhy` hay gặp nhất, nếu không thì theo mức). Chi tiết (con đã làm gì, "Vì sao") chỉ hiện khi bấm tên bài.
- **Chỉ đọc** `shushi_alog` (+ `remLog` qua `allLog()`), không ghi khoá nào. Không dùng `shushi_mst` (thẻ "Mức thành thạo" cũ vẫn ở tab Hôm nay).
- Mức mỗi bài (nhận định của máy, quy tắc đề xuất V2 mục 5.1): Chưa đủ dữ liệu khi điểm tin cậy < 6 hoặc chỉ 1 ngày (tự gõ/đặt tính = 1, chọn đáp án = 1 − 1/số phương án, Anh/Việt coi 3 phương án, có gợi ý tính nửa); Cần ôn lại khi đã thành thạo, nghỉ ≥ 7 ngày rồi sai ≥ 2/3 câu làm lại; Chưa nắm vững khi đúng < 50% hoặc một lỗi lặp ≥ 3 lần trong 10 câu gần nhất; Thành thạo (Toán có dạng tự gõ) cần ≥ 85%, ≥ 2 câu tự gõ đúng không gợi ý, ≥ 1 câu lời văn nếu bài có, ≥ 2 dạng nếu bài có; Thành thạo (Anh, Việt, bài Toán chỉ chọn đáp án) cần ≥ 85%, ≥ 4 từ/câu khác nhau, ≥ 2 ngày. Dưới 14 ngày dữ liệu hiện nhắc "nhận định chưa đáng tin".
- Câu được gán về bài học (không phải bài kiểm tra) qua dạng đề `g` (so khớp 14 ký tự đầu vì `logAns` cắt `g`).
- huong-dan.html: bảng tab Góc bố mẹ thêm 🌟 Tóm tắt. tests/e2e.js: kiểm thêm `__cb.parentSum()`.
- **Quy tắc mới:** bố mẹ duyệt đưa Dashboard vào app 18/12 (dùng dữ liệu thật, chỗ thiếu bằng chứng ghi "Chưa đủ dữ liệu"). Tiếng Việt dùng chung quy tắc chọn đáp án như Tiếng Anh (chưa có dạng tự gõ).
- **Quay lại bản trước:** nhánh `backup/truoc-19g` giữ đúng bản 19f.

### 2026-12-18 · bản 2026-12-19f · S1 lưu trữ an toàn
- Mọi đọc/ghi bộ nhớ máy đi qua lớp `CB` (`CB.get`/`CB.set`, không gọi thẳng `localStorage` ngoài khối này). Khoá `shushi_*` dạng JSON mà hỏng thì giữ nguyên bản gốc ở `cb_hong_<khoá>` (chỉ ghi lần đầu) trước khi app ghi đè; ghi lỗi (đầy bộ nhớ) thì `console.error` + thẻ cảnh báo `CB.canhBao()` trong Góc bố mẹ. Không đổi cấu trúc khoá `shushi_*` cũ.
- Góc bố mẹ → Tiến độ & cài đặt: thẻ 💾 Sao lưu (`slCard`): Sao lưu đầy đủ / gọn (bỏ `shushi_scr`), tệp `{loai:'cu-bong-sao-luu',schema:1,sha256,khoa}`; Khôi phục kiểm loại + SHA-256, xem trước số bài/câu, tự tải bản sao lưu hiện tại trước, không thay `shushi_role`, `shushi_pw`; nhận cả tệp của `do-du-lieu.html`.
- Nhãn phiên bản lấy từ `APPV`. huong-dan.html thêm mục Sao lưu.
- Kiểm thử: `node tests/v2/chay.js --nhom=S1` 13/13 đạt; nhóm BL: E3, E4 nay đạt; `tests/e2e.js --quick` không lỗi.
- **Quy tắc mới (18/12, bố mẹ đồng ý):** Tiếng Anh nghe rồi chọn không bắt bé gõ chữ. Mức "Thành thạo" riêng: chọn đúng ngay lần đầu, ở nhiều từ khác nhau, trong ít nhất 2 ngày khác nhau (có thể thêm dạng kéo tranh/chữ cái). Áp dụng khi làm phần đánh giá năng lực (chưa bật trên app).
- **Quay lại bản trước:** nhánh `backup/truoc-19f` giữ đúng bản 19e trước khi đăng.

### 2026-12-18 · S0 kế hoạch V2 (đã đăng 18/12 ~22:50 giờ VN, app không đổi phiên bản)
- S0 kế hoạch V2: thêm `tests/v2/` (bộ chạy theo nhóm `chay.js`, dữ liệu giả F0–F10 `fixtures.js`, công cụ mốc đề Toán/bộ nhớ/đồng bộ, `MOI-TRUONG.md`), trang `do-du-lieu.html` chỉ đọc (đo dung lượng từng khoá, báo khoá hỏng JSON, tải tệp sao lưu điểm không có SHA-256). Không sửa `index.html`, `sw.js`; không đổi phiên bản app.

### 2026-12-18 · bản 2026-12-19e
- Trang hướng dẫn cho bố mẹ: file riêng `huong-dan.html` (link gửi bạn bè: duylienxo9x.github.io/huong-dan.html), 8 mục: cài app, các môn và Bài hôm nay, làm bài/gợi ý/chữa bài/phần thưởng, Góc trò chơi, Góc bố mẹ + mật khẩu, đồng bộ mã số, giờ học, lỗi âm thanh/micro.
- Link "📖 Hướng dẫn cho bố mẹ" ở cuối trang chủ (dưới "Về chương trình", ngoài `#today` để máy bố mẹ vẫn thấy) và trong Góc bố mẹ > Tiến độ & cài đặt (trên dòng Phiên bản). Là thẻ `<a class="hdl">`, không phải nút, không trùng id bot test.
- `sw.js`: thêm `huong-dan.html` vào FILES (xem được khi mất mạng).
- Quy tắc: sửa chữ/tên nút trong app thì sửa luôn `huong-dan.html` cho khớp. Không ghi tên bé trong hướng dẫn.

### 2026-12-18 · bản 2026-12-19d
- Màn làm bài Toán trên điện thoại tự co theo chiều cao màn hình: chữ đề, ô đặt tính, bàn phím số, đáp án, khoảng trống nhỏ lại theo 3 mức; 3 nút Đọc đề/Nháp/Gợi ý một hàng. Đo trên 390×664 và 360×600: câu chọn đáp án, lời văn, đặt tính đều vừa một màn không cần vuốt.
- Mở Nháp trên điện thoại: tab nháp một dòng, ghi chú ẩn, đáp án xếp 4 ô một hàng, tự cuộn để thấy cả giấy nháp và đáp án.

### 2026-12-18 · bản 2026-12-19c
- Bớt bấm: micro tự bật sau khi Cú Bông đọc mẫu (học từ, âm chữ cái, nói theo câu Tiếng Anh), im lặng thì nhắc "Cú Bông chưa nghe thấy. Con đọc to lên nhé!" và nghe lại; đọc đúng tự sang từ tiếp. 4 câu nhắc giọng Việt mới trong `audio/vi`.
- Bớt bấm: xong chặng tự sang chặng tiếp sau 5 giây (có số đếm, bấm để dừng); xong Bài hôm nay có nút "🎮 Chơi 1 trò thưởng" vào thẳng Góc trò chơi.
- Góc bố mẹ > Tiến độ & cài đặt: 2 công tắc mới (tự bật micro, tự sang chặng).
- 3D nhẹ bằng CSS: bản đồ đảo nghiêng, đảo nổi bồng bềnh, hình trên đảo đứng lên, cú nhảy; ngôi sao thưởng lật như đồng xu có quầng sáng; sticker bay ra xoay 3D. Tắt hết khi máy bật giảm chuyển động.
- nativeDict: báo khi micro dừng (`onEnd`) và khi bị chặn quyền (`micErr`, không tự bật nữa).
- Giữ nguyên: tự sang câu khi đúng (đã có), sai/chữa bài/đề kiểm tra vẫn để bé tự bấm.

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
