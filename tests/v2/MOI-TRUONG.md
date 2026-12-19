# Môi trường kiểm thử Cú Bông V2 và ranh giới dữ liệu

## Chạy

```
node tests/v2/fixtures.js            # xem kích thước các bộ dữ liệu giả
node tests/v2/chay.js --nhom=TB,DL   # nhanh (~1 phút)
node tests/v2/chay.js --nhom=BL      # mốc bản hiện tại: đề Toán, bộ nhớ E1–E4, đồng bộ S1–S9 (~5 phút)
node tests/v2/chay.js --nhom=S1      # dữ liệu, lưu trữ, sao lưu/khôi phục TC-SL-01..21 (cần Chromium hoặc Chrome trên Windows)
```

Cần Node + Playwright. Trên Windows, bộ chạy ưu tiên Chrome đã cài tại các đường dẫn phổ biến; trên Linux/CI dùng Chromium hoặc Chrome. Kết quả ở `tests/v2/bang-chung/<ngày>_<commit>/` (không đưa lên GitHub, xem .gitignore).

## Kiểm thử sao lưu/khôi phục (Giai đoạn 1)

Nhóm `S1` bổ sung các ca: khôi phục vào máy có dữ liệu và loại khoá cũ; rollback khi ghi lỗi giữa chừng; dừng nếu không tạo được bản sao lưu trước; từ chối schema không hỗ trợ, khoá ngoài allowlist và giá trị sai kiểu; giữ `shushi_scr` khi dùng bản sao lưu Gọn. TC-SL-20 kiểm tra cảnh báo bản sao lưu có ít dữ liệu hơn hiện trạng và yêu cầu xác nhận trước khi khôi phục. TC-SL-21 kiểm tra phát hiện lỗi ghi localStorage và rollback. Chạy trên dữ liệu giả F0–F10, origin localhost; không dùng dữ liệu thật của bé.

## Ranh giới dữ liệu

| Môi trường | Địa chỉ (origin) | Dữ liệu | Có chạm app thật? |
|---|---|---|---|
| App thật | `https://duylienxo9x.github.io` | Dữ liệu của bé trên từng máy | — |
| Kiểm thử tự động | `http://localhost:8961` trong máy chạy test | Chỉ bộ giả F0–F10 (`fixtures.js`), xoá mỗi lần nạp | **Không**: khác origin nên localStorage tách hẳn |
| Đồng bộ trong test | Giả lập Code-v3 bằng Node `vm` (`cong-cu/gs-v3.js`) | Bộ nhớ tạm trong tiến trình | **Không**: mọi yêu cầu tới script.google.com bị chặn trong test |
| Trang đo `do-du-lieu.html` | Khi được đăng: cùng origin app thật | Chỉ **đọc** dữ liệu thật; không ghi, không gửi đi | Đọc. Đã kiểm TC-DL-01: trước/sau giống hệt |

Quy tắc:
1. Không có bản beta trên máy của bé (quyết định Q21 theo đề xuất A). Bản thử chỉ chạy ở `localhost` hoặc artifact riêng.
2. Tiền tố khoá (`cbbeta_`) **không** được coi là cách ly: mọi trang dưới `duylienxo9x.github.io/...` dùng chung localStorage và hạn mức ≈ 5,24 triệu ký tự.
3. Nếu sau này cần bé thử trên máy thật thì dùng địa chỉ khác origin (Q21 phương án B), không dùng thư mục con.
4. Dữ liệu giả có ghi "giả lập" (tên bé "Bé (giả lập)").
