# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | làm xong up lên git kia | Agent sao chép `starter-booking-app` sang `ex10/`, khởi tạo git (`17d1b05`), cài đặt phụ thuộc (`npm.cmd install`), triển khai tính năng lọc phòng theo số người dự họp (`src/roomFilter.js`, `src/RoomsView.jsx`, `src/styles.css`, `tests/room-filter.test.js`) và commit `ae27ce2`; thực hiện Lượt A (tự review trong cùng hội thoại) và Lượt B (subagent `research` hội thoại mới, chỉ đọc) trên cùng commit `ae27ce2`; tổng hợp bảng so sánh vào `answers.md`; sửa 4 lỗi đã xác nhận ở commit `942af6b`; chạy `node --test` (30/30 pass) và `vite build`, lưu bằng chứng vào `evidence/`, rồi đẩy lên repo GitHub `CNTT2_AIDD_Session_13_Ex10`. | Kiểm tra `git log --stat`, đọc `answers.md`, chạy `node --test` (30/30 pass) và `npm.cmd run build` thành công (`evidence/test-after-fix.txt`). |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Ở lượt đầu (`ae27ce2`), tác nhân gộp điều kiện `!Number.isSafeInteger(parsed) || parsed <= 0` thành một thông báo `'Số người dự họp phải lớn hơn 0.'` và đặt `outline: none;` trên input mà quên `:focus-within` / `aria-invalid` / `role="alert"`; khi tự review ở Lượt A, tác nhân cũng không tự phát hiện ra các điểm này.
- Phát hiện bằng cách nào: Nhờ Lượt B (subagent `research` ở hội thoại mới độc lập) đọc diff của commit `ae27ce2` và đối chiếu `src/roomFilter.js`, `src/RoomsView.jsx`, `src/styles.css`.
- Đã xử lý và kiểm lại ra sao: Đã sửa toàn bộ 4 vấn đề ở commit `942af6b`, bổ sung test case kiểm tra số quá lớn trong `tests/room-filter.test.js`, chạy lại `node --test` (30/30 pass) và `vite build` thành công.
