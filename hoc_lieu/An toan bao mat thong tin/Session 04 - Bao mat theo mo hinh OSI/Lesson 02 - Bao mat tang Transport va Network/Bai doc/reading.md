# Bảo mật tầng Transport và Network

## 1. Bài toán: chi nhánh Đà Nẵng cần vào trang đặt tour

*Hình 1.1: R-01 xét từng gói từ chi nhánh Đà Nẵng tới SRV-01 theo bảng luật ACL*

Chi nhánh Đà Nẵng (`192.168.20.x`) cần mở trang đặt tour trên `SRV-01`. Minh định cho `R-01` chuyển mọi gói từ Đà Nẵng sang.

Chị Hạnh chỉ ra hai rủi ro. Mọi cổng dịch vụ của `SRV-01` sẽ mở cho chi nhánh, không chỉ cổng `443` của trang đặt tour. Nếu một máy gửi ồ ạt yêu cầu kết nối, `SRV-01` cạn tài nguyên và trang đặt tour ngừng phục vụ đúng giờ chốt đơn.

Minh cần hiểu điểm yếu ở tầng 4, tầng 3 và cách lọc gói trên router.

## 2. Khái niệm và cơ chế

### 2.1. TCP, UDP và nguy cơ làm ngập ở tầng 4

| Đặc điểm | TCP | UDP |
|---|---|---|
| Điều khiển | Có: mở kết nối, xác nhận, gửi lại phần bị mất | Không: gửi đi là xong |
| Độ trễ | Cao hơn | Rất thấp |
| Ứng dụng | Nhắn tin, email, tải tệp, trang đặt tour | Ứng dụng thời gian thực: gọi thoại, video trực tuyến |

- **TCP** (Transmission Control Protocol), **UDP** (User Datagram Protocol) là hai giao thức tầng 4.
- Trước khi gửi dữ liệu, TCP mở kết nối: máy khách gửi gói **SYN** xin mở, máy chủ trả SYN-ACK và giữ chỗ chờ, máy khách gửi ACK là kết nối mở.
- **TCP SYN flooding**: gửi ồ ạt gói SYN mà không hoàn tất bước cuối; máy chủ giữ chỗ cho quá nhiều kết nối dở dang, không còn chỗ cho người dùng thật.
- **UDP flooding**: gửi ồ ạt gói UDP tới máy đích, làm máy và đường truyền quá tải.
- Cả hai gây **từ chối dịch vụ** (DoS, Denial of Service). Cách phòng: chỉ mở cổng cần thiết (ACL), giới hạn kết nối dở dang và lưu lượng, bật cơ chế chống SYN flooding của hệ điều hành như SYN cookies.

### 2.2. ACL lọc gói theo địa chỉ và cổng

**ACL** (access control list, danh sách điều khiển truy cập) là bảng luật trên router, làm việc ở tầng 3 và 4: mỗi luật ghi cho phép hay chặn, theo địa chỉ IP nguồn, IP đích, giao thức và cổng.

| Luật | Hành động | Nguồn | Đích | Giao thức, cổng |
|---|---|---|---|---|
| 1 | Cho phép | `192.168.20.x` | `192.168.10.10` | TCP `443` |
| 2 | Chặn | `192.168.20.x` | `192.168.10.10` | Mọi giao thức, mọi cổng |

- **Xét từ trên xuống**: router so gói với luật 1, rồi luật 2; gặp luật khớp đầu tiên thì làm theo và dừng.
- **Luật ngầm định**: trên router Cisco, gói không khớp luật nào bị chặn.
- **Chỉ gói đi qua router mới bị xét**: gói giữa hai máy cùng LAN `192.168.10.x` đi qua `SW-01`, không qua `R-01`.

### 2.3. Tầng 3, IP packet và định tuyến an toàn

Tầng 3 Network của OSI tương ứng tầng **Internet** của mô hình TCP/IP 4 tầng (Application, Transport, Internet, Network Access). Đơn vị dữ liệu là **IP packet** (gói IP), mang IP nguồn và IP đích. Router đọc IP đích rồi tra **bảng định tuyến** để chọn hướng gửi.

| Điểm yếu của định tuyến | Hậu quả | Biện pháp |
|---|---|---|
| Học sai, do cấu hình nhầm | Gói đi nhầm đường | Kiểm tra bảng định tuyến |
| Bị giả mạo bởi thiết bị lạ | Gói bị kéo qua thiết bị lạ | Xác thực định tuyến |

- **Xác thực định tuyến** (routing authentication): router chỉ nhận thông tin định tuyến từ router láng giềng có cùng khóa bí mật đã cấu hình.

### 2.4. Mô phỏng R-01 xét gói theo ACL

Chọn một gói tin, bấm Tiếp theo để xem `R-01` cho qua hay chặn.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ lần lượt áp dụng mục 2.1, 2.2, 2.3.

### 3.1. Chọn TCP hay UDP cho ba dịch vụ
Tóm tắt: Áp dụng mục 2.1: dịch vụ cần tin cậy chọn TCP, dịch vụ thời gian thực chọn UDP.

Yêu cầu bài toán: Chọn giao thức tầng 4 cho ba dịch vụ ở Sao Biển và nêu nguy cơ làm ngập.

| Dịch vụ | Giao thức | Nguy cơ làm ngập |
|---|---|---|
| Trang đặt tour, cổng `443` | TCP | SYN flooding |
| Gửi email báo giá cho khách | TCP | SYN flooding |
| Gọi video giữa Hà Nội và Đà Nẵng | Thường dùng UDP | UDP flooding |

### 3.2. Xét ba gói từ PC-DN-01 theo ACL
Tóm tắt: Áp dụng mục 2.2: so từng gói với luật 1 rồi luật 2, dừng ở luật khớp đầu tiên.

Yêu cầu bài toán: Luật 1 cho phép TCP `443` từ `192.168.20.x` tới `SRV-01`; luật 2 chặn mọi gói khác trên cùng hướng đó. Xét ba gói từ `PC-DN-01` (`192.168.20.21`) tới `SRV-01`.

| Gói | Luật 1 | Luật 2 | Kết quả |
|---|---|---|---|
| TCP, cổng đích `443` | Khớp | Không xét | Cho qua |
| TCP, cổng đích `22` | Không khớp cổng | Khớp | Chặn |
| UDP, cổng đích `443` | Không khớp giao thức | Khớp | Chặn |

### 3.3. Đọc bảng định tuyến của R-01
Tóm tắt: Áp dụng mục 2.3: so dòng định tuyến với đường đúng để phát hiện đường giả.

Yêu cầu bài toán: Bảng định tuyến minh họa của `R-01` có một dòng lạ. Xác thực định tuyến xử lý thế nào?

<!-- static title="Bảng định tuyến minh họa của R-01" -->
```text
Mạng đích          Gửi qua                  Nguồn thông tin
192.168.10.x       nối trực tiếp            cấu hình
192.168.20.x       R-02                     R-02, có khóa đúng
192.168.20.x       192.168.10.99            thiết bị lạ, không có khóa
```

| Dòng | Đánh giá | Khi bật xác thực định tuyến |
|---|---|---|
| `192.168.20.x` qua `R-02` | Đúng | Giữ, vì `R-02` có khóa đúng |
| `192.168.20.x` qua `192.168.10.99` | Giả mạo | Bị bỏ, không vào bảng |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: đặt luật chặn lên trước luật cho phép

**Tình huống:** Minh thêm luật "chặn mọi gói từ `192.168.20.x` tới `192.168.10.10`" lên đầu bảng, rồi mới tới luật cho phép TCP `443`.

**Chạy thử:** `PC-DN-01` mở trang đặt tour, gói TCP cổng đích `443`.

| Bước | Luật đang xét | Khớp? | Việc R-01 làm |
|---|---|---|---|
| 1 | Chặn mọi gói từ `192.168.20.x` | Khớp | Chặn, dừng xét |
| 2 | Cho phép TCP `443` | Không được xét | Không có |

**Vì sao:** theo mục 2.2, router dừng ở luật khớp đầu tiên; luật chặn rộng đứng trước che mất luật cho phép.

**Cách sửa:** đặt luật cụ thể (cho phép TCP `443`) trước luật rộng, rồi xét lại gói cổng `443` và cổng `22`.

### Bảng quyết định

| Câu hỏi | Lựa chọn |
|---|---|
| Cần tin cậy hay thời gian thực? | TCP hoặc UDP |
| Chỉ mở một dịch vụ cho mạng khác? | ACL, luật cụ thể trước, luật rộng sau |
| Sợ thông tin định tuyến giả? | Xác thực định tuyến |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi một bảng ACL hai luật và năm gói tin, hỏi gói nào được qua. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói router xét hết mọi luật rồi mới quyết định, đối chiếu bảng chạy thử ở Mục 4.

**Câu 1.** ACL có luật 1 cho phép TCP `443`, luật 2 chặn mọi gói khác. Gói UDP cổng đích `443` từ `PC-DN-01` tới `SRV-01` bị xử lý thế nào?
- A. Cho qua theo luật 1, vì cổng đích là `443`
- B. Chặn theo luật 2, vì luật 1 chỉ cho phép TCP
- C. Cho qua, vì UDP không bị ACL xét
- D. Chặn theo luật 1, vì UDP không có cổng

**Câu 2.** Một máy liên tục gửi SYN tới `SRV-01` mà không gửi ACK cuối. Đây là nguy cơ gì?
- A. UDP flooding
- B. Định tuyến bị giả mạo
- C. TCP SYN flooding
- D. Luật ACL sai thứ tự

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- RFC 4987, TCP SYN Flooding Attacks and Common Mitigations: https://www.rfc-editor.org/rfc/rfc4987

Tự học thêm: liệt kê các ứng dụng trên máy mình đang dùng TCP hay UDP.
