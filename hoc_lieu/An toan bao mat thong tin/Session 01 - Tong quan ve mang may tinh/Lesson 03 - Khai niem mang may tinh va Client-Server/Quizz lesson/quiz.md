# Quiz Lesson 03 – Khái niệm mạng máy tính và Client–Server

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một văn phòng du lịch cần đưa trang đặt tour lên máy chủ để nhân viên truy cập bằng địa chỉ bắt đầu bằng `https://`. Phần mềm phục vụ web trên máy chủ thường nhận kết nối ở cổng nào?

- A. Cổng TCP/80
- B. Cổng TCP/53
- C. Cổng TCP/443
- D. Cổng TCP/8080

**Đáp án: C**

**Giải thích:** HTTPS thường dùng cổng TCP/443, còn HTTP thường dùng cổng TCP/80. Địa chỉ bắt đầu bằng `https://` nên trình duyệt kết nối tới cổng 443.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cặp cổng mặc định của web: HTTP đi với TCP/80, HTTPS đi với TCP/443.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Nhân viên gõ `https://tour.saobien.example` lần đầu trong ngày, bộ nhớ đệm DNS của máy đang trống. Trình duyệt thực hiện các việc theo thứ tự nào?

- A. Kết nối tới máy chủ, phân giải DNS, bắt tay TLS, gửi HTTP request
- B. Phân giải DNS, kết nối tới máy chủ, bắt tay TLS, gửi HTTP request
- C. Phân giải DNS, bắt tay TLS, kết nối tới máy chủ, gửi HTTP request
- D. Phân giải DNS, kết nối tới máy chủ, gửi HTTP request, bắt tay TLS

**Đáp án: B**

**Giải thích:** Trình duyệt phải có địa chỉ IP từ DNS mới kết nối được; kết nối xong mới bắt tay TLS; TLS xong mới gửi HTTP request để nội dung được bảo vệ.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại năm bước truy cập website HTTPS: DNS, kết nối, bắt tay TLS, HTTP request, HTTP response.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một kỹ thuật viên chạy lệnh tra cứu DNS và nhận kết quả sau:

```text
Name:    example.com
Addresses:  2606:4700:10::ac42:93f3
          2606:4700:10::6814:179a
          104.20.23.154
          172.66.147.243
```

Kết quả này chứa bao nhiêu bản ghi `A` và bao nhiêu bản ghi `AAAA`?

- A. 4 bản ghi `A` và 0 bản ghi `AAAA`
- B. 1 bản ghi `A` và 3 bản ghi `AAAA`
- C. 0 bản ghi `A` và 4 bản ghi `AAAA`
- D. 2 bản ghi `A` và 2 bản ghi `AAAA`

**Đáp án: D**

**Giải thích:** Bản ghi `A` chứa địa chỉ IPv4 (bốn số cách nhau bằng dấu chấm): `104.20.23.154` và `172.66.147.243`. Bản ghi `AAAA` chứa địa chỉ IPv6 (các nhóm cách nhau bằng dấu hai chấm): hai dòng đầu.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách nhận diện bản ghi DNS: `A` là địa chỉ IPv4, `AAAA` là địa chỉ IPv6.

## Câu 4 (So sánh – COMPARISON)

Quản trị viên dùng trình duyệt trên máy chủ `SRV-01` (đang chạy Nginx) để tải một bản cập nhật từ website của nhà phát triển. Trong lần trao đổi này, vai trò của `SRV-01` khác gì so với lúc nó phục vụ trang đặt tour?

- A. Lúc tải bản cập nhật nó là client; lúc phục vụ trang nó là server
- B. Cả hai lúc nó đều là server vì máy đã cài phần mềm Nginx
- C. Lúc tải bản cập nhật nó là thiết bị trung gian; lúc phục vụ trang nó là server
- D. Cả hai lúc nó đều là client vì máy có cài trình duyệt web

**Đáp án: A**

**Giải thích:** Client và server là vai trò của phần mềm trong từng lần trao đổi. Trình duyệt trên `SRV-01` gửi yêu cầu nên máy là client; khi Nginx trả lời yêu cầu của máy khác thì máy là server.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khái niệm client và server: bên gửi yêu cầu là client, bên tiếp nhận và cung cấp dịch vụ là server, không phụ thuộc tên máy hay cấu hình.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Trang đặt tour nội bộ không mở được. Kỹ thuật viên tra cứu DNS và nhận đúng địa chỉ `192.168.10.10`, nhưng trên máy chủ này phần mềm Nginx đã dừng. Điều gì xảy ra khi trình duyệt tiếp tục truy cập?

- A. Trang vẫn hiển thị vì DNS đã trả về đúng địa chỉ máy chủ
- B. Trình duyệt tự chuyển sang dùng HTTP ở cổng TCP/80 và mở được trang
- C. Kết nối tới cổng 443 bị từ chối, các bước sau không diễn ra
- D. Bắt tay TLS thành công nhưng HTTP response trả về trang trống

**Đáp án: C**

**Giải thích:** DNS chỉ cho biết địa chỉ. Khi không phần mềm nào nhận ở cổng 443, máy chủ từ chối kết nối, nên không có bắt tay TLS, không có HTTP request và response.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của DNS trong năm bước truy cập: DNS trả lời đúng không chứng minh phần mềm server đang chạy.
