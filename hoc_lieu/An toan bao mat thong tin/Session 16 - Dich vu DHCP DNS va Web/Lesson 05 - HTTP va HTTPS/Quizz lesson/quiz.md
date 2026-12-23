# Quiz Lesson 05 – HTTP và HTTPS

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một cửa hàng trực tuyến nhận biểu mẫu đăng nhập với dòng đầu của request là `POST /dang-nhap HTTP/1.1`. Phần nào trong dòng này là phương thức HTTP?

- A. Phần `/dang-nhap`, cho biết tài nguyên được yêu cầu
- B. Phần `HTTP/1.1`, cho biết phiên bản giao thức
- C. Cả dòng, vì mọi phần đều mô tả cách gửi dữ liệu
- D. Phần `POST`, cho biết request gửi dữ liệu lên server

**Đáp án: D**

**Giải thích:** Dòng đầu request gồm phương thức, đường dẫn và phiên bản. `POST` là phương thức gửi dữ liệu lên server, `/dang-nhap` là đường dẫn, `HTTP/1.1` là phiên bản.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cấu trúc dòng đầu của HTTP request: phương thức, đường dẫn, phiên bản, theo đúng thứ tự đó.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một người dùng gõ `https://shop.example` lần đầu trên máy mới, bộ nhớ đệm DNS còn trống. Trình duyệt làm các việc theo thứ tự nào?

- A. Hỏi DNS, mở kết nối TCP 443, kiểm tra chứng chỉ, gửi request, nhận response
- B. Gửi request, hỏi DNS, kiểm tra chứng chỉ, mở kết nối TCP 443, nhận response
- C. Kiểm tra chứng chỉ, hỏi DNS, gửi request, mở kết nối TCP 80, nhận response
- D. Mở kết nối TCP 443, gửi request, hỏi DNS, nhận response, kiểm tra chứng chỉ

**Đáp án: A**

**Giải thích:** Cần địa chỉ IP trước nên hỏi DNS đầu tiên, rồi mới mở kết nối TCP tới port 443. Chứng chỉ được kiểm tra khi thiết lập TLS, trước khi request HTTP được gửi đi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại thứ tự truy cập một trang HTTPS: phân giải tên miền, kết nối TCP, kiểm tra chứng chỉ, rồi mới trao đổi request và response.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Nhật ký truy cập của một máy chủ web có bốn dòng (minh họa):

```text
192.0.2.10  "GET /san-pham HTTP/1.1"     200
192.0.2.11  "GET /khuyen-mai HTTP/1.1"   301
192.0.2.12  "GET /thanh-toan HTTP/1.1"   500
192.0.2.13  "GET /san-pham/99 HTTP/1.1"  404
```

Dòng nào cho thấy lỗi nằm ở phía server, quản trị viên máy chủ cần kiểm tra?

- A. Dòng `/san-pham`, vì trả nội dung trang
- B. Dòng `/khuyen-mai`, vì trang đã chuyển hẳn sang địa chỉ khác
- C. Dòng `/thanh-toan`, vì mã 500 thuộc nhóm 5xx
- D. Dòng `/san-pham/99`, vì mã 404 thuộc nhóm 4xx

**Đáp án: C**

**Giải thích:** Nhóm 5xx là lỗi phía server: 500 cho biết server gặp lỗi khi xử lý. 404 là lỗi phía yêu cầu, 301 là chuyển hướng, 200 là thành công.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại các nhóm mã trạng thái HTTP: 2xx thành công, 3xx chuyển hướng, 4xx lỗi phía yêu cầu, 5xx lỗi phía server.

## Câu 4 (So sánh – COMPARISON)

Một công ty đang cân nhắc giữa HTTP và HTTPS cho trang khách hàng. Phát biểu nào so sánh đúng hai giao thức?

- A. HTTP mặc định dùng TCP 443 và mã hóa, HTTPS dùng TCP 80 và không mã hóa
- B. HTTP dùng TCP 80, gửi dạng rõ; HTTPS dùng TCP 443, mã hóa bằng TLS và có chứng chỉ
- C. Hai giao thức cùng dùng TCP 80, chỉ khác nhau ở tốc độ tải trang
- D. HTTPS dùng UDP để nhanh hơn, còn HTTP dùng TCP để tin cậy hơn

**Đáp án: B**

**Giải thích:** HTTP mặc định chạy trên TCP 80 và không mã hóa. HTTPS là HTTP chạy bên trong TLS trên TCP 443: nội dung được mã hóa và trình duyệt xác thực server qua chứng chỉ số.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khác biệt giữa HTTP và HTTPS: port mặc định, việc mã hóa nội dung và xác thực server bằng chứng chỉ.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Trình duyệt báo chứng chỉ của trang đăng nhập nội bộ đã hết hạn. Một nhân viên bấm bỏ qua cảnh báo vì nghĩ "địa chỉ vẫn là https nên vẫn an toàn như bình thường". Nhận định nào đúng?

- A. Chưa đúng, vì khi chứng chỉ không đạt, trình duyệt không xác thực được server đang trả lời
- B. Đúng, vì chứng chỉ hết hạn chỉ làm trang tải chậm hơn
- C. Đúng, vì mọi trang có địa chỉ https đều do công ty kiểm soát
- D. Chưa đúng, vì khi chứng chỉ hết hạn trình duyệt chuyển sang dùng TCP 80

**Đáp án: A**

**Giải thích:** Trình duyệt kiểm tra tên, hạn và bên ký của chứng chỉ để xác thực server. Bỏ qua cảnh báo nghĩa là chấp nhận một server chưa được xác thực, có thể là server giả mạo.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của chứng chỉ số: giúp trình duyệt xác thực server qua tên miền, thời hạn và CA tin cậy; cảnh báo chứng chỉ không nên bỏ qua.
