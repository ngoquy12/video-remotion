# Khái niệm mạng máy tính và Client–Server

## 1. Bài toán: trang đặt tour không mở được

*Hình 1.1: Mạng văn phòng Sao Biển: các máy tính nối qua SW-01 tới máy chủ SRV-01*

Công ty du lịch Sao Biển có 12 nhân viên. Mỗi sáng, chị Lan ở phòng kinh doanh gõ `tour.saobien.example` trên máy `PC-01` để xem 8 tour đang bán. Trang này nằm trên máy chủ nội bộ `SRV-01`.

Sáng nay trang không mở được. Minh, nhân viên hỗ trợ IT mới vào, thử ngẫu nhiên từng thứ và mất cả buổi sáng, trong lúc phòng kinh doanh không chốt được đơn nào.

Chị Hạnh, quản trị hệ thống, bảo Minh: muốn tìm đúng chỗ hỏng thì phải biết bên nào hỏi, bên nào trả lời, và một lần mở website đi qua những bước nào.

## 2. Khái niệm và cơ chế

### 2.1. Mạng máy tính, Client và Server

Mạng máy tính là tập hợp các thiết bị đầu cuối và thiết bị trung gian được kết nối qua môi trường truyền dẫn, dùng các giao thức để trao đổi dữ liệu và chia sẻ tài nguyên. Hai máy tính nối với nhau và giao tiếp được đã là một mạng đơn giản.

Ở Sao Biển, thiết bị đầu cuối (end device) là `PC-01` đến `PC-12`, `SRV-01` và máy in `PRN-01`: nơi dữ liệu được tạo ra hoặc được dùng. Thiết bị trung gian (intermediary device) là `SW-01`, `R-01`, `AP-01`: chỉ chuyển tiếp dữ liệu. Môi trường truyền dẫn (media) là cáp mạng và sóng Wi-Fi. Giao thức (protocol) là bộ quy tắc chung để hai bên hiểu nhau, ví dụ HTTP.

Trên mạng đó, hai phần mềm trao đổi theo mô hình Client–Server:

- **Client** (máy khách) là thiết bị hoặc phần mềm gửi yêu cầu sử dụng dịch vụ, ví dụ trình duyệt của chị Lan.
- **Server** (máy chủ) là hệ thống hoặc phần mềm tiếp nhận yêu cầu và cung cấp dịch vụ. Ví dụ: Nginx trên `SRV-01`, Apache HTTP Server, Microsoft IIS.
- **Phần cứng** và hệ điều hành không quyết định vai trò: máy tính cá nhân cài phần mềm server cũng làm được server; cả hai bên đều có thể chạy Windows hoặc Linux.

### 2.2. Năm bước truy cập một website

Khi chị Lan gõ `https://tour.saobien.example`, trình duyệt làm lần lượt năm việc.

| Bước | Việc xảy ra | Trong ví dụ |
|---|---|---|
| 1 | Phân giải tên miền qua DNS, nếu bộ nhớ đệm chưa có kết quả | Nhận địa chỉ `192.168.10.10` |
| 2 | Thiết lập kết nối tới địa chỉ IP đích | Tới cổng 443 của `SRV-01` |
| 3 | Bắt tay TLS, nếu dùng HTTPS | Hai bên thống nhất cách mã hóa |
| 4 | Gửi HTTP request | "Cho tôi trang danh sách tour" |
| 5 | Server trả HTTP response, nội dung hiển thị | Trang có 8 tour |

- **DNS** ánh xạ tên miền sang địa chỉ IP, là dãy số xác định một máy trên mạng. Kết quả nằm trong bản ghi **`A`** (địa chỉ IPv4) hoặc **`AAAA`** (địa chỉ IPv6).
- **Bộ nhớ đệm** (cache) giữ kết quả phân giải gần đây, nên lần mở sau có thể bỏ qua bước 1.
- **HTTP** là giao thức ứng dụng để hỏi và trả trang web. **HTTPS** là HTTP được bảo vệ bằng TLS.
- **TLS** 1.2 và 1.3 là các phiên bản phổ biến. SSL cũ không còn được khuyến nghị.

### 2.3. Triển khai một web server

Một máy tính trở thành web server khi có phần mềm phục vụ HTTP, nội dung ứng dụng và cấu hình kết nối phù hợp.

| Thành phần | Ở `SRV-01` |
|---|---|
| Phần mềm phục vụ HTTP | Nginx (có thể thay bằng Apache hoặc IIS) |
| Nội dung | Mã nguồn trang đặt tour |
| Cổng | HTTP thường dùng TCP/80; HTTPS thường dùng TCP/443 |
| Địa chỉ và tên miền | `192.168.10.10`, `tour.saobien.example` |

- **Cổng** (port) là con số cho biết yêu cầu gửi tới dịch vụ nào trên máy.
- Truy cập từ Internet còn phụ thuộc địa chỉ công cộng, NAT, firewall, DNS và chính sách nhà mạng. NAT được học ở Lesson 07.

### 2.4. Mô phỏng năm bước truy cập website

Chọn tình huống rồi bấm Tiếp theo để xem yêu cầu đi tới bước nào và dừng ở đâu khi một thành phần gặp sự cố.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt ba ý của Mục 2: xác định vai trò client và server (2.1), đọc kết quả của từng bước truy cập (2.2), kiểm tra điều kiện triển khai web server (2.3).

### 3.1. Một máy, hai vai trò
Tóm tắt: Áp dụng mục 2.1: cùng máy SRV-01, vai trò đổi theo phần mềm đang gửi hay đang trả lời.

Yêu cầu bài toán: Xác định client và server trong hai sự việc của một buổi sáng.

| Sự việc | Client | Server |
|---|---|---|
| Chị Lan mở trang đặt tour trên `PC-01` | Trình duyệt trên `PC-01` | Nginx trên `SRV-01` |
| Chị Hạnh dùng trình duyệt trên `SRV-01` tải bản cập nhật Nginx | Trình duyệt trên `SRV-01` | Phần mềm web của nhà phát triển |

Ở sự việc thứ hai, `SRV-01` là client. Ngược lại, một máy cấu hình cao chưa cài phần mềm server thì chưa phải server.

### 3.2. Đọc kết quả DNS và HTTPS thật
Tóm tắt: Áp dụng mục 2.2: chạy hai lệnh với example.com để thấy bước 1 và bước 5 trả về gì.

Yêu cầu bài toán: Minh chạy hai lệnh với `example.com`, tên miền dành cho tài liệu. Chỉ ra bản ghi `A`, bản ghi `AAAA` và kết quả của HTTP response.

<!-- static title="Bước 1: hỏi DNS (ghi lại ngày 2026-11-12)" -->
```text
> nslookup example.com 1.1.1.1
Server:  one.one.one.one
Address:  1.1.1.1

Non-authoritative answer:
Name:    example.com
Addresses:  2606:4700:10::ac42:93f3
          2606:4700:10::6814:179a
          104.20.23.154
          172.66.147.243
```

Hai dòng đầu của `Addresses` là bản ghi `AAAA`, hai dòng sau là bản ghi `A`. Kết quả có thể khác theo thời điểm và nơi truy vấn.

<!-- static title="Bước 5: phần đầu của HTTP response (ghi lại ngày 2026-11-12)" -->
```text
> curl -sI https://example.com
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Server: cloudflare
```

`200 OK`: server đã nhận request và trả nội dung. Cùng lần đo, kết nối dùng `TLSv1.3`.

### 3.3. Kiểm tra trước khi đưa trang lên Internet
Tóm tắt: Áp dụng mục 2.3: đối chiếu các thành phần của web server để biết trang công khai còn thiếu gì.

Yêu cầu bài toán: Công ty muốn khách hàng mở được `www.saobien.example` đặt trên máy chủ thuê ngoài. Xác định mục còn thiếu trong bảng kiểm tra của Minh.

| Thành phần | Trạng thái | Đạt |
|---|---|---|
| Phần mềm và cổng | Nginx đang chạy; TCP/443 và TCP/80 mở | Có |
| Địa chỉ công cộng | `198.51.100.40` | Có |
| DNS | Chưa có bản ghi `A` cho `www.saobien.example` | Chưa |

Mục còn thiếu là DNS: khách gõ tên miền sẽ dừng ngay ở bước 1, dù máy chủ đã sẵn sàng.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: thấy DNS trả lời thì kết luận website đang chạy

**Tình huống:** Minh chạy `nslookup tour.saobien.example`, thấy `192.168.10.10` và báo "web bình thường, lỗi do máy chị Lan".

**Chạy thử:** lần theo năm bước từ `PC-02`.

| Bước | Kết quả trên `PC-02` |
|---|---|
| 1. DNS | Đạt: `192.168.10.10` |
| 2. Kết nối cổng 443 | Không đạt: bị từ chối |
| 3 đến 5 | Không diễn ra |

**Vì sao:** theo mục 2.2, DNS chỉ là bước 1: cho biết địa chỉ, không cho biết phần mềm server có đang chạy.

**Cách sửa:** kiểm tra tiếp bằng `curl -sI` như mục 3.2. Ở đây Nginx đã dừng sau lần cập nhật đêm qua; chị Hạnh khởi động lại, trang hiện đủ 8 tour.

### Bảng quyết định

| Câu hỏi | Cách xác định |
|---|---|
| Gõ tên miền không được, gõ địa chỉ IP thì được? | Lỗi ở bước 1: DNS |
| DNS đúng nhưng kết nối bị từ chối? | Phần mềm server chưa chạy hoặc cổng chưa mở |
| Chọn HTTP hay HTTPS? | HTTPS với TLS 1.2 hoặc 1.3 |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi 5 câu về năm bước truy cập một website HTTPS. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói HTTPS dùng cổng 80, đối chiếu với bảng ở mục 2.3 và kết quả `TLSv1.3` ở mục 3.2.

**Câu 1.** Chị Hạnh dùng trình duyệt trên `SRV-01` tải bản cập nhật Nginx. Khi đó `SRV-01` giữ vai trò gì?
- A. Server, vì máy đang cài Nginx
- B. Client, vì trình duyệt trên máy gửi request
- C. Thiết bị trung gian, vì máy chuyển tiếp dữ liệu
- D. Server, vì tên máy bắt đầu bằng SRV

**Câu 2.** DNS trả về `192.168.10.10` nhưng kết nối tới cổng 443 bị từ chối. Yêu cầu của chị Lan dừng ở bước nào?
- A. Bước 1, phân giải tên miền
- B. Bước 2, thiết lập kết nối
- C. Bước 4, gửi HTTP request
- D. Bước 5, nhận HTTP response

Tài liệu tham khảo
- IETF RFC 9110, HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110
- IETF RFC 8446, TLS 1.3: https://www.rfc-editor.org/rfc/rfc8446

Tự học thêm: các mã trạng thái HTTP khác ngoài 200.
