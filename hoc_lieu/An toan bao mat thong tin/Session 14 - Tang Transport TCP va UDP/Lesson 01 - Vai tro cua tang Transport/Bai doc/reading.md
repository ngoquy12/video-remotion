# Vai trò của tầng Transport

## 1. Bài toán: một máy, nhiều chương trình cùng dùng mạng

*Hình 1.1: Ba bản tin tới PC-01 cùng MAC đích và IP đích; tầng Transport giao từng bản tin cho đúng chương trình*

Trên `PC-01`, chị Lan vừa mở trang đặt tour, vừa nhận email, vừa gọi video với chi nhánh Đà Nẵng. Minh cho rằng bản tin có IP đích `192.168.10.21` và MAC của `PC-01` là đủ.

Chị Hạnh chỉ ra hai rủi ro. Chỉ với IP và MAC, `PC-01` không biết giao bản tin cho chương trình nào: dữ liệu đặt tour có thể lọt vào cuộc gọi, đơn không gửi được. Khi điều tra sự cố, Minh không tách được lưu lượng từng dịch vụ, muốn chặn một dịch vụ phải chặn cả máy.

Minh cần hiểu tầng Transport nằm ở đâu và làm thêm việc gì.

## 2. Khái niệm và cơ chế

### 2.1. Tầng Transport trong OSI và TCP/IP

Transport (tầng vận chuyển) là tầng 4 của OSI. Mô hình TCP/IP cũng có tầng Transport, là tầng thứ 3 tính từ dưới lên.

| Tầng OSI | Tầng TCP/IP, đếm từ dưới | Tên tầng TCP/IP | Giao thức ví dụ |
|---|---|---|---|
| 7, 6, 5 | 4 | Application | HTTP, DNS |
| 4 | 3 | Transport | TCP, UDP |
| 3 | 2 | Internet | IP |
| 2, 1 | 1 | Network Access | Ethernet |

- **Đầu cuối tới đầu cuối** (end-to-end): header tầng 4 do máy gửi viết, máy nhận đọc. Switch chuyển frame theo MAC đích, router theo IP đích; chỉ router có lọc theo cổng (ACL, Session 04) mới đọc thêm header tầng 4.

### 2.2. Đóng gói và tháo gói ở tầng 4

| Chiều | Tầng 4 nhận | Tầng 4 làm | Tầng 4 giao |
|---|---|---|---|
| Gửi (đóng gói) | Data từ tầng 5 trở lên | Thêm header tầng 4 | Segment xuống tầng 3 |
| Nhận (tháo gói) | Segment từ tầng 3 | Đọc rồi bỏ header tầng 4 | Data lên đúng ứng dụng |

- **Segment** (đoạn dữ liệu) gồm header tầng 4 và data. Tầng 3 thêm header IP bên ngoài thành packet, không sửa segment.
- **Header tầng 4** ghi số hiệu chương trình gửi và nhận, gọi là port (Lesson 02); TCP ghi thêm thông tin kiểm soát việc gửi (Lesson 04).
- **Chia đoạn**: với TCP, dữ liệu lớn được chia thành nhiều segment; máy nhận ghép lại đúng thứ tự rồi mới giao cho ứng dụng.

### 2.3. Vì sao cần tầng 4 khi đã có IP và MAC

| Thông tin | Nằm ở | Đưa dữ liệu tới |
|---|---|---|
| MAC | Header tầng 2 | Đúng card mạng trong một LAN |
| IP | Header tầng 3 | Đúng máy, kể cả ở mạng khác |
| Port | Header tầng 4 | Đúng ứng dụng trên máy đó |

- **Ghép kênh** (multiplexing): nhiều ứng dụng dùng chung một card mạng và một IP; tầng 4 gắn số hiệu ứng dụng vào từng segment nên các luồng không lẫn.
- **Phân kênh** (demultiplexing): máy nhận đọc header tầng 4 và giao data cho đúng ứng dụng.
- **Cuộc hội thoại** (conversation): mỗi cặp ứng dụng đang trao đổi là một luồng riêng, ví dụ trình duyệt với Nginx, ứng dụng gọi video với máy ở Đà Nẵng.

### 2.4. Mô phỏng một bản tin đi qua tầng 4

Chọn tình huống rồi bấm Tiếp theo để xem `PC-01` đóng gói, `SRV-01` tháo gói và giao cho Nginx, và điều gì xảy ra nếu thiếu header tầng 4.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ lần lượt áp dụng mục 2.1, 2.2, 2.3.

### 3.1. Thiết bị nào đọc header tầng 4
Tóm tắt: Áp dụng mục 2.1: chỉ hai máy đầu cuối viết và đọc header tầng 4.

Yêu cầu bài toán: Cuộc gọi video từ `PC-01` tới `PC-DN-01` đi qua `SW-01`, `R-01`, `R-02`, `SW-02`; hai router không lọc theo cổng. Thiết bị nào cần header tầng 4?

| Thiết bị | Đọc tới | Cần header tầng 4? |
|---|---|---|
| `PC-01` | Tầng 4 | Có, nó viết header |
| `SW-01`, `SW-02` | MAC đích, tầng 2 | Không |
| `R-01`, `R-02` | IP đích, tầng 3 | Không |
| `PC-DN-01` | Tầng 4 | Có, để chọn ứng dụng nhận |

### 3.2. Dữ liệu ở hai phía của tầng 4
Tóm tắt: Áp dụng mục 2.2: khi gửi, tầng 4 nhận data giao segment; khi nhận thì ngược lại.

Yêu cầu bài toán: Chị Lan bấm "Đặt tour" ở `PC-01`, Nginx trên `SRV-01` trả trang xác nhận. Ghi dữ liệu vào, ra tầng 4 ở từng lượt.

| Lượt | Máy | Vào tầng 4 | Ra khỏi tầng 4 |
|---|---|---|---|
| 1 | `PC-01` gửi | Data: yêu cầu đặt tour | Segment xuống tầng 3 |
| 2 | `SRV-01` nhận | Segment từ tầng 3 | Data lên Nginx |
| 3 | `SRV-01` trả lời | Data: trang xác nhận | Segment xuống tầng 3 |
| 4 | `PC-01` nhận | Segment từ tầng 3 | Data lên trình duyệt |

### 3.3. Giao ba bản tin trên PC-01
Tóm tắt: Áp dụng mục 2.3: cùng MAC, cùng IP, chỉ header tầng 4 chọn được chương trình.

Yêu cầu bài toán: Trong một giây, `PC-01` (`192.168.10.21`, MAC `AA:00:00:00:00:01`) nhận ba bản tin. Thông tin nào chọn được chương trình nhận?

<!-- static title="Ba bản tin PC-01 nhận trong cùng một giây" -->
```text
Bản tin  MAC đích           IP đích         Gửi từ
1        AA:00:00:00:00:01  192.168.10.21   SRV-01, trang đặt tour
2        AA:00:00:00:00:01  192.168.10.21   máy chủ email
3        AA:00:00:00:00:01  192.168.10.21   PC-DN-01, cuộc gọi video
```

| Bản tin | Header tầng 4 chỉ tới |
|---|---|
| 1 | Trình duyệt |
| 2 | Phần mềm email |
| 3 | Ứng dụng gọi video |

MAC và IP giống nhau ở ba dòng; chỉ header tầng 4 tách được ba luồng.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: ping được máy chủ thì kết luận dịch vụ đang chạy

**Tình huống:** Chị Lan không mở được trang đặt tour; Minh `ping 192.168.10.10` thấy `SRV-01` trả lời nên báo "máy chủ ổn".

**Chạy thử:** chị Hạnh cho kiểm tra lần lượt.

| Bước | Kiểm tra | Kết quả |
|---|---|---|
| 1 | `ping 192.168.10.10` | Có trả lời: bản tin tới được máy |
| 2 | Mở trang đặt tour trên `PC-01` | Trình duyệt báo không kết nối được |
| 3 | Xem dịch vụ trên `SRV-01` | Nginx đang dừng |

**Vì sao:** ping dùng ICMP, đi thẳng trong gói IP, không có header TCP hay UDP. Theo mục 2.3, IP chỉ đưa bản tin tới đúng máy; tầng 4 chỉ giao data được cho ứng dụng đang chạy.

**Cách sửa:** ping được thì kiểm tra tiếp dịch vụ: khởi động lại Nginx, rồi mở lại trang trên `PC-01`.

### Bảng quyết định

| Câu hỏi | Xem ở |
|---|---|
| Tới đúng card mạng trong LAN? | MAC, tầng 2 |
| Tới đúng máy? | IP, tầng 3, kiểm bằng ping |
| Tới đúng ứng dụng? | Header tầng 4 và ứng dụng đang chạy |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi 4 câu về vai trò tầng Transport. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói router luôn đọc header tầng 4 để chuyển gói, đối chiếu bảng ở mục 3.1: router chỉ định tuyến đọc tới IP đích.

**Câu 1.** Tầng 4 của `PC-01` thêm header vào yêu cầu đặt tour. Kết quả gọi là gì, giao cho tầng nào?
- A. Packet, giao xuống tầng 2
- B. Frame, giao xuống tầng 1
- C. Segment, giao xuống tầng 3
- D. Data, giao lên tầng 5

**Câu 2.** Trong mô hình TCP/IP, tầng Transport là tầng thứ mấy tính từ dưới lên?
- A. Thứ 3, ứng với tầng 4 OSI
- B. Thứ 4, ứng với tầng 4 OSI
- C. Thứ 2, ứng với tầng 3 OSI
- D. Thứ 3, ứng với tầng 5 OSI

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- RFC 1122, Requirements for Internet Hosts: https://www.rfc-editor.org/rfc/rfc1122

Tự học thêm: mở một gói tin bằng Wireshark, tìm phần TCP hoặc UDP nằm giữa phần IP và dữ liệu ứng dụng.
