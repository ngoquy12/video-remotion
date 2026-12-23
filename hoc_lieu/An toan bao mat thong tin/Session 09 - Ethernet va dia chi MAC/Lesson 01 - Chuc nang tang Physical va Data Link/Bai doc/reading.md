# Chức năng tầng Physical và Data Link

## 1. Bài toán: trang đặt tour lúc được lúc không

*Hình 1.1: Packet từ PC-01 đi xuống tầng 2, tầng 1, qua cáp và SW-01, rồi lên tầng 1, tầng 2 của SRV-01*

Từ sáng, trang đặt tour trên `SRV-01` lúc mở được lúc không. Đèn cổng 10 của `SW-01` vẫn sáng nên Minh định đổi IP của `SRV-01`.

Chị Hạnh ngăn lại vì hai rủi ro. Đổi IP thì mọi máy đang dùng địa chỉ cũ mất hẳn trang đặt tour, khách chờ xác nhận cả buổi. Nếu lỗi nằm ở sợi cáp hay card mạng, nó vẫn còn và quay lại ngay.

Muốn biết lỗi dừng ở đâu, Minh cần hiểu hai tầng dưới cùng của OSI làm gì và nằm ở phần cứng nào.

## 2. Khái niệm và cơ chế

### 2.1. Hai tầng dưới cùng và tầng Network Access

OSI có 7 tầng, TCP/IP có 4 tầng. Hai tầng dưới cùng của OSI gộp thành một tầng của TCP/IP.

| OSI | TCP/IP | Khi `PC-01` mở trang đặt tour |
|---|---|---|
| 7, 6, 5 | Application | HTTP xin trang |
| 4 Transport | Transport | TCP, cổng đích `443` |
| 3 Network | Internet | IP nguồn, IP đích |
| 2 Data Link, 1 Physical | Network Access | Ethernet trên cáp từ `PC-01` tới `SW-01` |

- **Network Access** (truy cập mạng): tầng dưới cùng của TCP/IP, đưa dữ liệu qua một đường truyền cụ thể tới thiết bị kế tiếp.
- **NIC** (network interface card, card mạng): phần cứng nối máy vào môi trường truyền dẫn, là card rời hoặc gắn sẵn trên bo mạch chủ. **Cả tầng 1 và tầng 2 nằm trên NIC**.
- **Từ tầng 3 trở lên** do hệ điều hành và ứng dụng đảm nhận.

### 2.2. Tầng 1 Physical: tín hiệu hóa

Tầng Physical (vật lý) **tín hiệu hóa** (signaling): biến từng bit 0, 1 thành tín hiệu vật lý đưa ra môi trường truyền dẫn; đầu nhận đổi tín hiệu ngược lại thành bit.

| Môi trường | Tín hiệu | Ở Sao Biển |
|---|---|---|
| Cáp đồng | Điện | `PC-01`, `SRV-01` nối `SW-01` |
| Cáp quang | Ánh sáng | Chưa dùng |
| Vô tuyến | Sóng điện từ | Laptop chị Lan nối `AP-01` qua Wi-Fi |

- **Bit** là đơn vị dữ liệu ở tầng 1: tầng này chỉ thấy một dãy bit.
- **Tầng 1 không đọc địa chỉ** và không kiểm tra lỗi. Đèn cổng sáng chỉ cho biết đang có tín hiệu.

### 2.3. Tầng 2 Data Link: đóng gói và tháo gói frame

Tầng Data Link (liên kết dữ liệu) làm việc với frame (khung dữ liệu).

- **Đóng gói** (encapsulation): nhận packet từ tầng 3, thêm **header** phía trước và **trailer** phía sau, được frame, giao xuống tầng 1.
- **Tháo gói** (de-encapsulation): ghép bit từ tầng 1 thành frame, kiểm tra, bóc header và trailer, giao packet lên tầng 3.

| Phần của frame | Vị trí | Nội dung chính |
|---|---|---|
| Header tầng 2 | Trước packet | MAC đích, MAC nguồn và vài trường khác |
| Packet | Ở giữa | IP nguồn, IP đích, dữ liệu; tầng 2 không sửa |
| Trailer tầng 2 | Sau packet | Thông tin để phát hiện frame bị lỗi trên đường |

- **Frame lỗi bị hủy ở tầng 2**: trailer báo lỗi thì máy nhận bỏ cả frame, packet không lên tới tầng 3. Các trường của frame học ở Lesson 04.

### 2.4. Mô phỏng một packet đi qua hai tầng dưới cùng

Chọn tình huống, bấm Tiếp theo để lần theo packet từ `PC-01` qua cáp tới `SRV-01`; mỗi bước ghi đơn vị dữ liệu và phần được thêm hoặc bóc.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ lần lượt áp dụng mục 2.1 (NIC), 2.2 (tín hiệu), 2.3 (đóng gói, tháo gói).

### 3.1. Xếp thành phần vào tầng OSI và TCP/IP
Tóm tắt: Áp dụng mục 2.1: tầng 1, 2 OSI gộp thành Network Access và nằm trên NIC.

Yêu cầu bài toán: Chị Lan mở trang đặt tour từ `PC-01`. Xếp bốn thành phần vào tầng, chỉ ra phần do NIC xử lý.

| Thành phần | OSI | TCP/IP | Trên NIC? |
|---|---|---|---|
| TCP, cổng đích `443` | 4 | Transport | Không |
| IP đích `192.168.10.10` | 3 | Internet | Không |
| MAC nguồn trong header frame | 2 | Network Access | Có |
| Tín hiệu điện trên cáp cổng 1 | 1 | Network Access | Có |

### 3.2. Chọn dạng tín hiệu cho từng đường nối
Tóm tắt: Áp dụng mục 2.2: cùng là bit, mỗi môi trường mang một dạng tín hiệu riêng.

Yêu cầu bài toán: Tầng 1 của NIC ở mỗi đường nối dưới đây phát và nhận dạng tín hiệu nào?

| Đường nối | Môi trường | Tín hiệu |
|---|---|---|
| `PC-01` tới cổng 1 của `SW-01` | Cáp đồng | Điện |
| Laptop chị Lan tới `AP-01` | Vô tuyến | Sóng điện từ |
| Giả sử nối `SW-01` với tủ mạng tòa nhà | Cáp quang | Xung ánh sáng |

### 3.3. Đọc một frame khi đóng gói và tháo gói
Tóm tắt: Áp dụng mục 2.3: tầng 2 bọc packet bằng header và trailer, máy nhận bóc ra.

Yêu cầu bài toán: Với frame minh họa dưới đây, tầng 2 của `PC-01` thêm gì, tầng 2 của `SRV-01` giao gì lên tầng 3?

<!-- static title="Frame từ PC-01 gửi SRV-01 (minh họa)" -->
```text
Header tầng 2 : MAC đích AA:00:00:00:00:10 | MAC nguồn AA:00:00:00:00:01
Packet        : IP nguồn 192.168.10.21 | IP đích 192.168.10.10 | TCP cổng 443
Trailer tầng 2: thông tin kiểm tra lỗi
```

| Máy | Việc ở tầng 2 | Kết quả |
|---|---|---|
| `PC-01` | Thêm header và trailer | Frame, giao tầng 1 |
| `SRV-01`, trailer không báo lỗi | Bóc header và trailer | Packet, giao tầng 3 |
| `SRV-01`, trailer báo lỗi | Hủy frame | Tầng 3 không nhận gì |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: đèn cổng sáng thì kết luận lỗi ở tầng 3

**Tình huống:** cáp từ cổng 10 của `SW-01` tới `SRV-01` chạy sát động cơ máy lạnh; đèn vẫn sáng nên Minh định đổi IP của `SRV-01`.

**Chạy thử:** lần theo một frame `PC-01` gửi `SRV-01`.

| Bước | Tầng, máy | Việc xảy ra | Kết quả |
|---|---|---|---|
| 1 | 2, `PC-01` | Đóng gói | Frame đủ ba phần |
| 2 | 1, đường truyền | Bị nhiễu trên cáp cổng 10 | Vài bit bị đổi, đèn vẫn sáng |
| 3 | 1, `SRV-01` | Đổi tín hiệu thành bit | Đủ bit, có bit sai |
| 4 | 2, `SRV-01` | Kiểm tra bằng trailer | Phát hiện lỗi, hủy frame |
| 5 | 3, `SRV-01` | Chờ packet | Trang không mở |

**Vì sao:** theo mục 2.2, tầng 1 chỉ chuyển tín hiệu, đèn sáng không cho biết bit đúng hay sai; theo mục 2.3, tầng 2 hủy frame lỗi trước khi lên tầng 3. Đổi IP không chạm tới hai tầng này.

**Cách sửa:** kiểm tra từ dưới lên: đèn cổng và cáp (tầng 1), số frame lỗi mà card mạng hoặc cổng switch ghi nhận (tầng 2). Số này tăng thì đi lại cáp tránh nguồn nhiễu; hết lỗi mới xét IP.

### Bảng quyết định

| Triệu chứng | Tầng cần xét |
|---|---|
| Đèn cổng tắt, mất sóng Wi-Fi | 1 Physical: cáp, NIC, môi trường |
| Đèn sáng, số frame lỗi tăng | 2 Data Link: NIC, cáp bị nhiễu |
| Hai tầng dưới ổn, sai dải địa chỉ | 3 Network: cấu hình IP |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Mô tả 5 triệu chứng mạng và hỏi tôi mỗi triệu chứng cần xét ở tầng 1, 2 hay 3. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói đèn cổng sáng nghĩa là frame không lỗi, đối chiếu bước 2 và bước 4 trong bảng Chạy thử ở Mục 4.

**Câu 1.** Trong TCP/IP 4 tầng, tầng nào làm việc của tầng 1 và tầng 2 OSI?
- A. Application
- B. Internet
- C. Network Access
- D. Transport

**Câu 2.** Laptop chị Lan nối `AP-01` qua Wi-Fi. Tầng 1 của card Wi-Fi phát bit dưới dạng nào?
- A. Tín hiệu điện
- B. Sóng điện từ
- C. Xung ánh sáng
- D. Frame có header và trailer

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- RFC 1122, các tầng của bộ giao thức Internet: https://www.rfc-editor.org/rfc/rfc1122

Tự học thêm: xem mục Network adapters trong Device Manager để biết máy mình có mấy card mạng.
