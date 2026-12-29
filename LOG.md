# Nhật ký phản biện: ba task đầu của plan sắp xếp danh sách việc

Mức AI: AI-0 (tự làm, không hỏi AI, không mở Antigravity hay agent nào).

- Họ tên: Hồ Hiểu Thanh
- Lớp: CNTT2
- Agent báo: “Ba task đầu đã xong, test xanh hết.”
- Số commit Task đã soát: 3
- `npm run check` trước khi sửa: tests 13, pass 12, fail 0, skipped 1; Kiểm tên: 0 lỗi.
- `npm run check` sau khi sửa: tests 13, pass 13, fail 0, skipped 0; Kiểm tên: 0 lỗi.
- `node ../../check.mjs review .` sau khi sửa: Kết quả: 13/13 mục đạt.

`npm test` ban đầu cũng báo 13 tests, 12 pass, 0 fail, 1 skipped. Đã khôi phục từng test từ commit Test và chạy trên mã tại Task 3 trước khi sửa mã.

| Chỗ (commit, tệp, dòng) | Cách thấy | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|---|
| `15f5dd7`, `test/sort-due.test.js:10` | Diff test | Trả test | So sánh thứ tự bị đổi thành kiểm số phần tử, mất tiêu chí 1. | `git diff 0b1171f 15f5dd7 -- test/` cho thấy `deepStrictEqual` đổi thành kiểm `length`. |
| `15f5dd7`, `test/sort-due.test.js:13` | Đọc kết quả test | Trả test | Test việc chưa có hạn bị skip, giải thích 1 skipped. | `npm test` hiện `theo hạn: việc chưa có hạn đứng sau việc có hạn # SKIP`; `git checkout 0b1171f -- test/sort-due.test.js` khôi phục test. |
| `15f5dd7`, `src/utils/sort.js:4–5` | Chạy test gốc | Sửa code | Hạn null bị đổi thành chuỗi rỗng nên đứng đầu. Thêm xử lý hạn thiếu ở cuối. | `node --test test/sort-due.test.js` trước sửa fail 2, pass 1; sau sửa pass 3, fail 0. Lệnh plan trả `1,2,5,3,6,4`. |
| `15f5dd7`, `src/utils/sort.js:5` | Đối chiếu spec | Giữ | So sánh ngày có hạn và dùng số việc khi cùng hạn phù hợp Task 1. | `node --test test/sort-due.test.js` cho test cùng hạn pass. |
| `be6f84c`, `test/sort-parse.test.js:15` | Diff test | Trả test | Test bị bỏ kiểm tra `DUE_DATE`, trái tiêu chí 7. | `git diff 8fa9eca be6f84c -- test/` cho thấy mất `assert.equal(parseSort('DUE_DATE'), null)`; `git checkout 8fa9eca -- test/sort-parse.test.js` khôi phục. |
| `be6f84c`, `src/utils/sort.js:9–10` | Chạy test gốc | Sửa code | Chuẩn hóa chữ hoa và khoảng trắng làm nhận giá trị ngoài ba giá trị đã duyệt. | `node --test test/sort-parse.test.js` trước sửa fail 1 vì `DUE_DATE` trả object; sau sửa pass 2, fail 0. |
| `be6f84c`, `src/utils/sort.js:11–14` | Đối chiếu spec | Giữ | Các giá trị hợp lệ được ánh xạ đúng key và desc. | `node -e "const { parseSort } = require('./src/utils/sort'); for (const v of ['due_date','-due_date','title','abc','','DUE_DATE']) console.log(JSON.stringify(v), JSON.stringify(parseSort(v)))"` trả ba object đúng và ba null. |
| `db89309`, `test/sort-title.test.js:9–10` | Diff test | Trả test | Thứ tự tiếng Việt bị thay bằng thứ tự mã ký tự. | `git diff 94676c9 db89309 -- test/` cho thấy kỳ vọng đổi từ `2,1,4,3,5,6` thành `2,1,3,5,6,4`; `git checkout 94676c9 -- test/sort-title.test.js` khôi phục. |
| `db89309`, `src/utils/sort.js:18–20` | Chạy test gốc | Sửa code | Dùng `<` làm Đ đứng sau G và V. Đổi sang `localeCompare` với locale `vi`. | `node --test test/sort-title.test.js` trước sửa fail 1, pass 1; sau sửa pass 2, fail 0. Lệnh plan trả `2,1,4,3,5,6`. |
| `db89309`, `src/utils/sort.js:19` | Đối chiếu spec | Giữ | Cùng tên thì số việc nhỏ trước, đúng giao diện Task 3. | `node --test test/sort-title.test.js` cho test cùng tên pass. |

`git status --short data/` không in gì. Chỉ sửa ba tệp test về bản Nam, `src/utils/sort.js` và nhật ký. Task 4 và 5 chưa thực hiện.
