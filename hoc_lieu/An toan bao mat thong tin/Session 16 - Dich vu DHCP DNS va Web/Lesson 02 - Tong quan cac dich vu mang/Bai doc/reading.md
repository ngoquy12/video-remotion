# Tổng quan các dịch vụ mạng

## 1. Bài toán: PC-05 mới cắm mạng không mở được trang đặt tour

*Hình 1.1: PC-05 vừa cắm mạng dùng lần lượt ba dịch vụ: DHCP để có IP, DNS để đổi tên miền ra IP, rồi HTTPS để mở trang*

Minh cắm máy mới `PC-05` của phòng kinh doanh vào `SW-01`, bật máy, gõ `tour.saobien.example` nhưng trang không hiện.

Minh định tự đặt IP cho máy và mở thêm luật lọc lưu lượng trên `R-01`. Chị Hạnh chỉ ra hai rủi ro: IP tự đặt trùng máy khác thì cả hai chập chờn mất mạng; luật sai giao thức hay sai port thì dịch vụ vẫn bị chặn, luật mở quá rộng thì lọt lưu lượng không cần thiết.

Minh cần biết máy mới dùng dịch vụ nào, theo thứ tự nào, trên giao thức và port nào.

## 2. Khái niệm và cơ chế

### 2.1. Ba nhóm dịch vụ mạng

**Dịch vụ mạng** (network service) là phần mềm trên máy chủ hoặc thiết bị mạng, lắng nghe ở một port và phục vụ máy khách.

| Nhóm | Dịch vụ | Ở Sao Biển |
|---|---|---|
| Dịch vụ IP (IP services) | DHCP, DNS | `R-01` cấp IP cho mạng nhân viên Hà Nội; `SRV-01` phân giải `tour.saobien.example` |
| Web | HTTP, HTTPS | Nginx trên `SRV-01` phục vụ trang đặt tour |
| Truyền tệp | FTP, SMB | Thư mục báo giá dùng chung trên `SRV-01` |

- **DHCP** (Dynamic Host Configuration Protocol): cấp địa chỉ IP tự động cho máy.
- **DNS** (Domain Name System, hệ thống tên miền): đổi tên miền thành địa chỉ IP.
- **FTP** (File Transfer Protocol, truyền tệp) và **SMB** (Server Message Block, chia sẻ thư mục, phổ biến trong mạng Windows).

### 2.2. Giao thức tầng 4 và port của từng dịch vụ

| Dịch vụ | Tầng 4 | Port phía máy chủ |
|---|---|---|
| DHCP | UDP | 67 (máy khách dùng 68) |
| DNS | Chủ yếu UDP | 53 |
| HTTP | TCP | 80 |
| HTTPS | TCP | 443 |
| FTP | TCP | 21 |
| SMB | TCP | 445 |

- **DHCP dùng UDP**: máy chưa có IP phải gửi broadcast; TCP cần kết nối giữa hai địa chỉ xác định nên không dùng được.
- **DNS dùng chủ yếu UDP**: hỏi và đáp ngắn, cần nhanh, không đáng một lần bắt tay ba bước.
- **Web và truyền tệp dùng TCP** vì phải tới đủ từng byte. FTP port 21 là kênh lệnh; dữ liệu tệp đi trên một kết nối TCP khác.
- **Luật lọc lưu lượng** (ví dụ trên `R-01`, giữa mạng nhân viên và mạng máy chủ) phải đúng cả giao thức lẫn port: "UDP 53" và "TCP 53" là hai luật khác nhau.

### 2.3. Thứ tự khi một máy mới bật: DHCP, rồi DNS, rồi web

| Bước | Dịch vụ | `PC-05` nhận được |
|---|---|---|
| 1 | DHCP (UDP 67/68) | IP `10.20.0.105`, gateway `10.20.0.1`, máy chủ DNS `10.20.2.200` |
| 2 | DNS (UDP 53) | `tour.saobien.example` là `10.20.2.200` |
| 3 | HTTPS (TCP 443) | Bắt tay tới `10.20.2.200:443`, nhận trang đặt tour 8 tour |

- **DHCP trước**: máy mới chưa có IP của mình, chưa biết gateway hay máy chủ DNS.
- **DNS sau DHCP**: muốn hỏi tên miền phải có IP và biết máy chủ DNS, do DHCP cấp.
- **Web sau DNS**: muốn bắt tay TCP phải có IP đích.
- Một bước hỏng thì các bước sau không chạy được. Các lesson sau đi sâu từng dịch vụ.

### 2.4. Mô phỏng PC-05 mới cắm mạng

Chọn tình huống rồi bấm Tiếp theo để xem `PC-05` dùng lần lượt DHCP, DNS, HTTPS và chuyện gì xảy ra khi một bước hỏng.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: xếp nhóm dịch vụ (2.1), ghi luật theo giao thức và port (2.2), tìm bước hỏng (2.3).

### 3.1. Xếp bốn việc vào nhóm dịch vụ
Tóm tắt: Áp dụng mục 2.1: mỗi việc ứng với một nhóm dịch vụ.

Yêu cầu bài toán: Xếp bốn việc ở Sao Biển vào nhóm và dịch vụ.

| Việc | Nhóm | Dịch vụ |
|---|---|---|
| `PC-05` vừa bật, cần địa chỉ IP | Dịch vụ IP | DHCP |
| Trình duyệt đổi `tour.saobien.example` ra IP | Dịch vụ IP | DNS |
| Chị Lan mở trang đặt tour | Web | HTTPS |
| Chị Lan mở thư mục báo giá dùng chung | Truyền tệp | SMB |

### 3.2. Ghi luật cho mạng nhân viên tới SRV-01
Tóm tắt: Áp dụng mục 2.2: mỗi luật ghi đúng giao thức tầng 4 và port đích.

Yêu cầu bài toán: Mạng nhân viên Hà Nội `10.20.0.0/23` cần DNS, trang đặt tour và thư mục dùng chung trên `SRV-01` (`10.20.2.200`). Ghi luật cho phép, không mở thừa.

| Dịch vụ | Luật cho phép tới `10.20.2.200` |
|---|---|
| DNS | UDP, port đích 53 |
| Trang đặt tour | TCP, port đích 443 |
| Thư mục dùng chung | TCP, port đích 445 |

DHCP không cần luật tới `SRV-01` vì máy chủ DHCP là `R-01`.

### 3.3. Tìm bước hỏng của PC-05
Tóm tắt: Áp dụng mục 2.3: kiểm theo thứ tự DHCP, DNS, web; dừng ở bước hỏng đầu tiên.

Yêu cầu bài toán: Ba lần thử của `PC-05` cho ba dấu hiệu. Xác định dịch vụ hỏng.

| Dấu hiệu | Bước hỏng | Dịch vụ cần kiểm |
|---|---|---|
| Máy không nhận được IP trong `10.20.0.0/23` | 1 | DHCP trên `R-01` |
| Có IP `10.20.0.105`, không đổi được tên miền ra IP | 2 | DNS trên `SRV-01`, luật UDP 53 |
| Có IP đích `10.20.2.200`, bắt tay tới port 443 không thành | 3 | Nginx trên `SRV-01`, luật TCP 443 |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: mở luật DNS bằng TCP 53

**Tình huống:** Minh thêm luật "cho phép TCP 53 tới `10.20.2.200`" rồi báo đã mở DNS cho `PC-05`.

**Chạy thử:** `PC-05` mở trang đặt tour.

| Bước | Lưu lượng | Kết quả |
|---|---|---|
| 1. DHCP | UDP 67/68 với `R-01` | Có IP, máy chủ DNS `10.20.2.200` |
| 2. DNS | UDP 53 tới `10.20.2.200` | Không khớp luật TCP 53, bị chặn |
| 3. HTTPS | Chưa có IP đích | Không chạy, báo không tìm thấy tên miền |

**Vì sao:** theo mục 2.2, DNS dùng chủ yếu UDP 53; luật đúng port nhưng sai giao thức. Theo mục 2.3, bước 2 hỏng thì bước 3 dừng.

**Cách sửa:** đổi thành "cho phép UDP 53 tới `10.20.2.200`". Mỗi khi viết luật cho một dịch vụ, đối chiếu cả giao thức lẫn port với bảng mục 2.2 để không chặn nhầm dịch vụ.

### Bảng quyết định

| Dấu hiệu trên máy mới | Dịch vụ cần kiểm |
|---|---|
| Chưa có địa chỉ IP | DHCP |
| Có IP, không đổi được tên miền ra IP | DNS |
| Có IP đích, không mở được trang | HTTP hoặc HTTPS trên máy chủ web |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi một dấu hiệu lỗi khi máy mới vào mạng, hỏi tôi dịch vụ nào hỏng. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói DNS chỉ cần mở TCP 53, đối chiếu bảng chạy thử Mục 4: DNS của `PC-05` đi bằng UDP 53.

**Câu 1.** `PC-05` vừa cắm mạng và bật máy, chưa có địa chỉ IP. Dịch vụ nào được dùng đầu tiên?
- A. DNS, để đổi `tour.saobien.example` ra IP
- B. HTTPS, để mở trang đặt tour
- C. DHCP, để nhận địa chỉ IP
- D. SMB, để mở thư mục dùng chung

**Câu 2.** Chị Lan mở được trang đặt tour nhưng không mở được thư mục báo giá dùng chung trên `SRV-01`. Luật nào cần kiểm?
- A. UDP 53 tới `SRV-01`
- B. TCP 445 tới `SRV-01`
- C. TCP 443 tới `SRV-01`
- D. UDP 67 tới `R-01`

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- IANA, Service Name and Transport Protocol Port Number Registry: https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml
- RFC 2131, Dynamic Host Configuration Protocol: https://www.rfc-editor.org/rfc/rfc2131

Tự học thêm: chạy `ipconfig /all` trên máy mình, tìm địa chỉ máy chủ DHCP và máy chủ DNS mà máy đang dùng.
