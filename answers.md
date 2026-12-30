# Báo cáo Bài 10 - Tự soi mình hay nhờ người khác soi

## 1. Thông tin thực nghiệm
- **Commit được review:** `ae27ce2` (`feat: filter rooms by attendee count`)
- **Yêu cầu gốc:** `docs/feature-request.md` — lọc phòng ở màn `Phòng họp` theo số người dự họp (`>= N`, để trống hiện tất cả, nhập số âm hoặc chữ thì báo lỗi chứ không để màn hình trắng) và tuân thủ `AGENTS.md`.
- **Câu yêu cầu review dùng chung cho cả 2 lượt:**
  > Review commit `ae27ce2` (`git show ae27ce2`) against `docs/feature-request.md` and `AGENTS.md`. Do NOT modify any files. Report all bugs, edge cases, UX/accessibility issues, or spec mismatches you find, and explicitly state whether you verified each finding by reading code or running tests.
- **Quy tắc tuân thủ:** Cả Lượt A và Lượt B đều soi cùng commit `ae27ce2`, dùng cùng câu yêu cầu và không lượt nào sửa file.

---

## 2. Bảng gộp phát hiện từ Lượt A và Lượt B

| STT | Phát hiện | Lượt nào thấy | Đã tự kiểm chưa | Đúng hay sai |
|---|---|---|---|---|
| 1 | `.capacity-filter-input` đặt `outline: none;` nhưng `.capacity-filter` không có `:focus-within`, làm người dùng bàn phím không thấy viền focus (WCAG 2.4.7). | Lượt B | Có (đọc `src/styles.css` dòng 116–123) | Đúng |
| 2 | Ô nhập thiếu `aria-invalid`, `aria-describedby` và đoạn thông báo lỗi thiếu `role="alert"` / `id` liên kết với input cho trình đọc màn hình. | Lượt B | Có (đọc `src/RoomsView.jsx` dòng 55–70) | Đúng |
| 3 | `.feedback.error` có `margin: 4px 0 0;` (margin dưới bằng 0) nên khi hiện phía trên `.card-grid` bị sát mép thẻ, và `.capacity-filter` không đổi viền khi lỗi. | Lượt B | Có (đọc `src/RoomsView.jsx` dòng 69–70 và `src/styles.css` dòng 345–357) | Đúng |
| 4 | Trong `parseAttendeeFilter`, số nguyên dương quá lớn (`> Number.MAX_SAFE_INTEGER`, ví dụ `99999999999999999`) rơi vào nhánh `!Number.isSafeInteger(parsed) \|\| parsed <= 0` và báo `'Số người dự họp phải lớn hơn 0.'` — sai ngữ nghĩa thông báo. | Lượt B | Có (đọc `src/roomFilter.js` dòng 19–26) | Đúng |
| 5 | Không phát hiện lỗi chức năng hay sai spec `docs/feature-request.md` / `AGENTS.md` (lọc `>= N`, để trống hiện tất cả, báo lỗi khi nhập âm/chữ, không màn hình trắng). | Cả hai (Lượt A & Lượt B) | Có (Lượt A & Lượt B cùng chạy `node --test` 30/30 pass và đọc code) | Đúng |

---

## 3. Bảng so sánh Lượt A (cùng hội thoại) và Lượt B (hội thoại mới)

| Tiêu chí so sánh | Lượt A (tự review trong cùng hội thoại) | Lượt B (hội thoại mới, `research` subagent chỉ đọc) |
|---|---|---|
| **Số phát hiện đúng (lỗi/thiếu sót cụ thể)** | 0 lỗi mới (chỉ xác nhận spec & 30/30 test pass) | 4 lỗi/thiếu sót cụ thể (accessibility, spacing/UX, thông báo overflow) |
| **Số phát hiện sai (false positive)** | 0 | 0 |
| **Đường sai có được thử không** | Chỉ chạy lại bộ test hiện có (`node --test`, 30/30); không tự nghĩ thêm đường biên ngoài test vừa viết | Chưa chạy thử trên trình duyệt thật (do là subagent chỉ đọc), nhưng đã đọc code và chỉ ra được nhánh biên `> Number.MAX_SAFE_INTEGER` và các trạng thái lỗi/focus trên DOM |
| **Thời gian thực hiện** | ~5 giây | ~26 giây (`09:36:17` – `09:36:43`) |

---

## 4. Kết luận: Khi nào dùng cách nào?
- **Dùng Lượt A (review ngay trong cùng hội thoại)** khi:
  - Cần kiểm tra nhanh ngay sau khi sửa nhỏ xem có gõ nhầm, thiếu file, hay gãy test hiện có hay không.
  - Ngữ cảnh cuộc trò chuyện ngắn và chưa bị "mù tác giả" (author blindness).
- **Dùng Lượt B (mở hội thoại mới / agent độc lập để review)** khi:
  - Muốn rà soát kỹ chất lượng, edge case, UX/accessibility, hoặc đối chiếu khách quan với spec (`docs/feature-request.md`, `AGENTS.md`).
  - Agent vừa viết code xong dễ tin vào giả định lúc thiết kế (ví dụ ở đây Lượt A bỏ qua việc gộp `!Number.isSafeInteger(parsed) || parsed <= 0` làm sai câu báo lỗi, và bỏ qua `:focus-within` / `aria-invalid`), trong khi hội thoại mới không mang thiên kiến đó nên soi ra lỗi thực tế.

---

## 5. Sửa các lỗi đã xác nhận (commit `942af6b`)
Đã sửa toàn bộ 4 phát hiện đúng từ Lượt B:
1. Thêm `.capacity-filter:focus-within` và `.capacity-filter.invalid` trong `src/styles.css`.
2. Thêm `aria-invalid`, `aria-describedby`, `id="capacity-filter-error"` và `role="alert"` trong `src/RoomsView.jsx`.
3. Thêm class `.filter-feedback` với `margin: -8px 0 16px;` để tách thông báo lỗi khỏi `.card-grid`.
4. Tách nhánh `!Number.isSafeInteger(parsed)` trong `src/roomFilter.js` để trả về `'Số người dự họp quá lớn.'`, đồng thời bổ sung test case trong `tests/room-filter.test.js`.
5. Chạy lại `node --test` (30/30 pass, lưu tại `evidence/test-after-fix.txt`) và `npm.cmd run build` thành công.
