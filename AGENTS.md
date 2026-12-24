# Hướng dẫn cho agent

Cách cài đặt, các lệnh và cấu trúc thư mục: xem [README.md](README.md).

## Đặt tên trong các môn về code

Áp dụng cho mọi môn có dạy viết mã (Python, JavaScript, Java, cấu trúc dữ liệu và giải thuật, cơ sở dữ liệu...), ở mọi nơi có mã hoặc nhắc tới mã: `scenes.tsx`, kịch bản, bài đọc, quiz, bài tập, lời giải và dự án mẫu.

### Quy tắc chung

- Mọi tên do người viết đặt đều bằng **tiếng Anh có nghĩa**: biến, hàm, tham số, hằng, lớp, thuộc tính, module, bảng, cột, tệp, thư mục.
- Không dùng tiếng Việt không dấu (`tinh_tien`, `so_luong`), không trộn hai thứ tiếng (`tinh_total`), không viết tắt khó hiểu (`qty_sp`, `x1`).
- Tên nói đúng vai trò: hàm bắt đầu bằng động từ (`calculate_total`), biến là danh từ (`unit_price`), giá trị đúng/sai dạng `is_`/`has_` (`is_paid`), danh sách dùng số nhiều (`orders`).
- Tên một chữ cái chỉ dùng khi đã thành thông lệ, ví dụ `i`, `j` trong vòng lặp ngắn.
- **Chọn kiểu viết theo chuẩn của ngôn ngữ đang dạy**, không dùng một kiểu cho mọi môn. Framework hoặc dự án có quy ước riêng thì theo quy ước đó.

### Kiểu viết theo ngôn ngữ

| Ngôn ngữ | Biến, hàm | Lớp, kiểu | Hằng | Tệp, thư mục |
|---|---|---|---|---|
| Python (PEP 8) | `snake_case` | `PascalCase` | `UPPER_SNAKE_CASE` | `snake_case.py`, package viết thường |
| JavaScript, TypeScript | `camelCase` | `PascalCase` | `UPPER_SNAKE_CASE` | `kebab-case` hoặc `camelCase`, thống nhất trong dự án |
| React | `camelCase`, hook dạng `useCart` | component `PascalCase` | `UPPER_SNAKE_CASE` | component `ProductCard.tsx` |
| Java | `camelCase` | `PascalCase` | `UPPER_SNAKE_CASE` | tệp trùng tên lớp, package viết thường |
| C# | biến, tham số `camelCase`; phương thức, thuộc tính `PascalCase` | `PascalCase`, interface `IOrder` | `PascalCase` | tệp trùng tên lớp |
| C, C++ | `snake_case` hoặc theo chuẩn của môn | `PascalCase` hoặc theo chuẩn của môn | `UPPER_SNAKE_CASE` | `snake_case` |
| PHP (PSR) | `camelCase` | `PascalCase` | `UPPER_SNAKE_CASE` | tệp trùng tên lớp |
| Go | `camelCase`; `PascalCase` khi export | `PascalCase` khi export | như biến | tệp `snake_case.go`, package viết thường |
| SQL | bảng, cột `snake_case` | | | `snake_case.sql` |
| HTML, CSS | class, id `kebab-case` | | | `kebab-case` |

Ngôn ngữ không có trong bảng: tra quy ước chính thức của ngôn ngữ đó rồi áp dụng.

### Phần vẫn viết tiếng Việt

Lời đọc, phụ đề, tiêu đề trên hình, chú thích trong mã và chuỗi hiển thị cho người dùng, ví dụ `print("Xin chào quý khách")`.

### Lời đọc và tên trong mã

- Tên nhắc trong lời đọc phải là tên đang hiện trên hình. Lần đầu xuất hiện, nói kèm nghĩa tiếng Việt: "hàm calculate total, tức là tính tổng tiền".
- Tên đọc sai thì thêm vào `phien_am.json`, không đổi tên trong mã để giọng dễ đọc.

### Thư mục và tệp bài học

- Môn và bài mới đặt tên thư mục bằng tiếng Anh: `hoc_lieu/Python Programming/Lesson 01 - Python Functions/Video`. Giữ tiền tố `Lesson NN - ` và tên `Video` vì script tìm theo hai tên này.
- Giữ nguyên những tên script đang đọc: `KICH_BAN_THU_AM.md`, `scenes.tsx`, `popup.md`, `phien_am.json`. `make_video.py` nhận cả `narration_script.md`, nhưng `check_lesson.py` và `preview_lesson.py` thì chưa.
- Không tự đổi tên môn, bài hoặc script đã có khi chưa được yêu cầu.

### Ngoại lệ

Được cho hiện tên sai quy ước khi bài đang dạy chính lỗi đó. Phải ghi rõ trên hình là ví dụ sai và đưa bản đúng ngay sau.

### Trước khi bàn giao

1. Liệt kê mọi tên tự đặt trong các đoạn mã, soát từng tên theo bảng trên.
2. Chạy thật các đoạn mã sau khi đặt hoặc đổi tên.
3. Đối chiếu để tên trong mã, trên hình, trong lời đọc và trong bài tập giống hệt nhau.
