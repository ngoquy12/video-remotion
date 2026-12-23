# Port và phân loại cổng dịch vụ

## 1. Bài toán: chọn port cho phần mềm báo cáo doanh số

*Hình 1.1: SRV-01 nhận các segment từ PC-01 và chuyển cho đúng dịch vụ theo port đích*

Minh viết một phần mềm nhỏ trên `SRV-01` để phòng kinh doanh xem báo cáo doanh số. Cho dễ nhớ, Minh định cho nó nhận kết nối ở port `443`.

Chị Hạnh chỉ ra hai rủi ro. Port `443` đang thuộc về Nginx của trang đặt tour; hai dịch vụ tranh một port thì một bên không chạy được. Luật đang mở TCP `443` cho chi nhánh Đà Nẵng sẽ mở luôn phần mềm báo cáo, dù chi nhánh không được xem doanh số.

Minh cần hiểu port là gì, các dải port chia thế nào và nên chọn số nào.

## 2. Khái niệm và cơ chế

### 2.1. Port phân biệt dịch vụ trên một máy

Port (cổng dịch vụ) là số 16 bit trong header tầng 4, từ 0 đến 65535 (65.536 giá trị). IP đưa bản tin tới đúng máy, port đưa tới đúng dịch vụ: như địa chỉ nhà và các phòng, phòng ngủ để ngủ, phòng bếp để nấu.

| Dịch vụ trên `SRV-01` | Giao thức tầng 4 | Port lắng nghe |
|---|---|---|
| Nginx, trang đặt tour | TCP | 443 |
| DNS nội bộ, phân giải `tour.saobien.example` | UDP | 53 |
| SSH, để chị Hạnh quản trị từ xa | TCP | 22 |

- **Lắng nghe** (listen): dịch vụ giữ sẵn một port và chờ segment tới. Trên một máy, một port TCP (hoặc UDP) chỉ thuộc về một dịch vụ; dịch vụ thứ hai xin cùng port không khởi động được.
- **Socket**: cặp IP và port, ví dụ `192.168.10.10:443`, chỉ đúng một dịch vụ trên đúng một máy. Máy gửi dùng dịch vụ nào thì máy nhận phải đang mở dịch vụ đó.

### 2.2. IANA và ba dải port

IANA (Internet Assigned Numbers Authority, tổ chức điều phối tài nguyên số của Internet) quản lý danh sách port, chia thành ba dải.

| Dải | Từ đến | Số port | Dùng cho |
|---|---|---|---|
| Well-known (phổ biến) | 0-1023 | 1.024 | Dịch vụ phổ biến ở hầu hết hạ tầng |
| Registered (đăng ký) | 1024-49151 | 48.128 | Ứng dụng cụ thể, đăng ký với IANA |
| Dynamic/private (động, riêng) | 49152-65535 | 16.384 | Máy khách tự chọn tạm thời khi mở kết nối |

| Port | Dịch vụ | Tầng 4 |
|---|---|---|
| 22 | SSH, quản trị từ xa có mã hóa | TCP |
| 23 | Telnet, quản trị từ xa không mã hóa | TCP |
| 53 | DNS, đổi tên miền thành IP | Chủ yếu UDP |
| 67, 68 | DHCP: 67 ở máy chủ, 68 ở máy khách | UDP |
| 80, 443 | HTTP, HTTPS | TCP |
| 110, 143 | POP3, IMAP: nhận email | TCP |
| 3389 | RDP, điều khiển máy Windows từ xa (dải registered) | TCP |

### 2.3. Port nguồn, port đích và luật bảo mật

| Chiều | Port nguồn | Port đích |
|---|---|---|
| `PC-01` gửi yêu cầu tới Nginx | 51001, chọn ngẫu nhiên | 443, cố định theo quy ước của HTTPS |
| Nginx trả lời `PC-01` | 443 | 51001 |

- **Port nguồn tạm thời** (ephemeral port): máy khách chọn ngẫu nhiên cho mỗi kết nối mới, thường trong dải dynamic (Windows dùng đúng dải này, vài hệ điều hành khác mặc định dải hơi khác).
- **Luật bảo mật** như ACL thường viết theo giao thức và số port đích, ví dụ "cho phép TCP 443 tới `SRV-01`".
- **Phần mềm tự viết** đặt port trong mã hoặc cấu hình; nên chọn port chưa dùng trên máy, tránh port phổ biến như 443, 3389.

### 2.4. Mô phỏng SRV-01 chuyển segment theo port đích

Chọn tình huống rồi bấm Tiếp theo để xem `SRV-01` đọc port đích của từng segment và chuyển cho đúng dịch vụ, kể cả khi port đích không có dịch vụ.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ lần lượt áp dụng mục 2.1, 2.2, 2.3.

### 3.1. Chọn port cho phần mềm báo cáo
Tóm tắt: Áp dụng mục 2.1: một port TCP trên một máy chỉ thuộc về một dịch vụ.

Yêu cầu bài toán: `SRV-01` có Nginx ở TCP 443, DNS nội bộ ở UDP 53, SSH ở TCP 22. Minh thử ba port TCP cho phần mềm báo cáo.

| Port thử | Đang có dịch vụ? | Kết quả |
|---|---|---|
| TCP 443 | Nginx | Không khởi động được |
| TCP 22 | SSH | Không khởi động được |
| TCP 18443 | Chưa có | Khởi động được |

Luật cho Đà Nẵng chỉ mở TCP 443 nên 18443 không bị mở theo.

### 3.2. Xếp port vào dải
Tóm tắt: Áp dụng mục 2.2: so số port với hai mốc 1023 và 49151.

Yêu cầu bài toán: Xếp năm port gặp trong mạng Sao Biển vào dải: 68, 1023, 3389, 49151, 51001.

| Port | Dải | Ghi chú |
|---|---|---|
| 68 | Well-known | DHCP máy khách |
| 1023 | Well-known | Số lớn nhất của dải |
| 3389 | Registered | RDP |
| 49151 | Registered | Số lớn nhất của dải |
| 51001 | Dynamic | Port nguồn của `PC-01` |

### 3.3. Viết luật cho chi nhánh Đà Nẵng
Tóm tắt: Áp dụng mục 2.3: luật dựa vào giao thức và port đích, không dựa vào port nguồn.

Yêu cầu bài toán: `PC-DN-01` mở trang đặt tour trên `SRV-01` (`192.168.10.10`) ba lần, đều qua TCP. Luật cho phép nên dựa vào trường nào?

| Lần | Port nguồn | Port đích |
|---|---|---|
| 1 | 50877 | 443 |
| 2 | 61240 | 443 |
| 3 | 49733 | 443 |

Port nguồn đổi mỗi lần. Luật đúng: cho phép TCP tới `192.168.10.10`, port đích 443.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: thấy port lạ phía máy khách thì kết luận có phần mềm lạ

**Tình huống:** Minh chạy `netstat -an` trên `PC-01`, thấy port 51001 lạ nên định chặn port này.

**Chạy thử:** kết quả lúc chị Lan đang mở trang đặt tour, rồi ba kết nối liên tiếp.

<!-- static title="Một dòng kết quả netstat -an trên PC-01 (minh họa)" -->
```text
  Proto  Local Address          Foreign Address        State
  TCP    192.168.10.21:51001    192.168.10.10:443      ESTABLISHED
```

| Kết nối | Port nguồn | Đích | Luật chặn 51001 |
|---|---|---|---|
| 1. Mở trang đặt tour | 51001 | TCP 443 | Chặn nhầm kết nối hợp lệ |
| 2. Mở lại trang | 51017 | TCP 443 | Không tác dụng |
| 3. Hỏi DNS nội bộ | 53210 | UDP 53 | Không tác dụng |

**Vì sao:** theo mục 2.3, 51001 là port nguồn tạm thời `PC-01` chọn khi kết nối tới Nginx; mỗi kết nối một số khác. Chặn theo port nguồn chỉ làm trang đặt tour lúc được lúc không.

**Cách sửa:** đọc cột Foreign Address để biết dịch vụ phía bên kia (443 là HTTPS). Port đáng xem xét là port LISTENING không rõ dịch vụ.

### Bảng quyết định

| Câu hỏi | Trả lời |
|---|---|
| Port thuộc dải nào? | 0-1023 well-known, 1024-49151 registered, 49152-65535 dynamic |
| Port dynamic phía máy khách? | Port nguồn tạm thời, không phải dịch vụ |
| Viết luật cho một dịch vụ? | Theo giao thức và port đích |
| Chọn port cho phần mềm tự viết? | Port trống trên máy, tránh port phổ biến |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Đưa tôi 6 số port, hỏi tôi thuộc dải nào và dịch vụ gì. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI xếp 3389 vào dải well-known, đối chiếu bảng ở mục 3.2: 3389 lớn hơn 1023 nên thuộc registered.

**Câu 1.** `PC-01` hỏi DNS nội bộ trên `SRV-01` để tìm IP của trang đặt tour. Segment dùng giao thức và port đích nào?
- A. TCP, port đích 443
- B. UDP, port đích 53
- C. UDP, port đích 67
- D. TCP, port đích 22

**Câu 2.** `PC-01` gửi tới Nginx với port nguồn 51001, port đích 443. Segment trả lời mang port nào?
- A. Nguồn 51001, đích 443
- B. Nguồn 443, đích 443
- C. Nguồn 49152, đích 51001
- D. Nguồn 443, đích 51001

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- IANA, Service Name and Transport Protocol Port Number Registry: https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml
- RFC 6335, quy trình IANA quản lý port: https://www.rfc-editor.org/rfc/rfc6335

Tự học thêm: chạy `netstat -an` trên máy mình, tìm các port ở trạng thái LISTENING và tra xem dịch vụ nào dùng.
