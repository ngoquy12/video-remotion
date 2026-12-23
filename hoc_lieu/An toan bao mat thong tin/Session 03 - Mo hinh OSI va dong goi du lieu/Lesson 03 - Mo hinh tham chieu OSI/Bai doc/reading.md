# Mô hình tham chiếu OSI

## 1. Bài toán: trang đặt tour không mở được

*Hình 1.1: Bảy tầng OSI và việc từng nhóm tầng làm khi PC-01 mở trang đặt tour trên SRV-01*

Chị Lan báo `PC-01` không mở được trang đặt tour. Minh định cài lại trình duyệt ngay.

Chị Hạnh ngăn lại vì hai rủi ro. Nếu lỗi nằm ở sợi cáp, cài lại trình duyệt chỉ tốn thời gian trong khi khách chờ đặt tour. Đoán sai chỗ còn dễ sửa hỏng phần đang chạy đúng.

Muốn biết kiểm tra ở đâu, Minh cần chia quá trình truyền thông thành từng phần việc rõ ràng: đó là mô hình OSI.

## 2. Khái niệm và cơ chế

### 2.1. Bảy tầng OSI và ba tầng trên cùng

Tổ chức ISO (International Organization for Standardization, tổ chức tiêu chuẩn hóa quốc tế) đưa ra mô hình OSI (Open Systems Interconnection): quy ước chung chia việc truyền thông thành 7 tầng (layer), từ tầng 1 dưới cùng tới tầng 7 trên cùng. Đây là mô hình tham chiếu để mô tả, đối chiếu, không phải phần mềm.

| Tầng | Tên | Việc chính | Giao thức tiêu biểu |
|---|---|---|---|
| 7 | Application (ứng dụng) | Ứng dụng của người dùng trao đổi dữ liệu qua mạng | HTTP, DNS |
| 6 | Presentation (trình bày) | Đưa dữ liệu về dạng hai bên cùng hiểu; mã hóa, nén | SSL/TLS |
| 5 | Session (phiên) | Mở, duy trì, đóng phiên trao đổi giữa hai ứng dụng | NetBIOS, Sockets |

- **Tầng ứng dụng** gần người dùng nhất: trình duyệt dùng DNS đổi tên ra địa chỉ, dùng HTTP xin trang.
- **Tầng trình bày** đưa các định dạng như `.docx`, `.html`, `.png` về dạng máy bên kia đọc được. SSL/TLS **thường được xếp** ở tầng này; có tài liệu xếp khác.
- **Phiên** (session) là một lần trao đổi có mở đầu, kết thúc.

### 2.2. Tầng Transport và tầng Network: cổng và địa chỉ IP

| Tầng | Tên | Việc chính | Giao thức tiêu biểu |
|---|---|---|---|
| 4 | Transport (vận chuyển) | Phân biệt ứng dụng bằng cổng | TCP, UDP |
| 3 | Network (mạng) | Định danh máy bằng địa chỉ IP, tìm đường giữa các mạng | IP, ICMP (báo lỗi), routing |

- **Cổng** (port) là con số cho biết dữ liệu thuộc ứng dụng nào; trang đặt tour trên `SRV-01` nhận ở cổng `443`. TCP và UDP được so sánh ở Session 04.
- **Địa chỉ IP** là **địa chỉ logic**: gán theo mạng mà máy đang đứng, đổi được khi máy sang mạng khác.
- **Routing** (định tuyến) là tìm đường sang mạng khác, ví dụ từ Hà Nội `192.168.10.x` tới chi nhánh Đà Nẵng `192.168.20.x`. Thiết bị tiêu biểu là router và switch tầng 3.

### 2.3. Tầng Data Link và tầng Physical: địa chỉ MAC và tín hiệu

| Tầng | Tên | Việc chính | Thành phần tiêu biểu | Thiết bị |
|---|---|---|---|---|
| 2 | Data Link (liên kết dữ liệu) | Chuyển dữ liệu trong cùng LAN bằng địa chỉ MAC | MAC, ARP, VLAN | Switch tầng 2 |
| 1 | Physical (vật lý) | Biến dữ liệu thành tín hiệu | Cáp, điện áp, tần số | Hub, cáp |

- **Địa chỉ MAC** là **địa chỉ vật lý**, nằm trên card mạng. Card mạng của `PC-01` có MAC `AA:00:00:00:00:01`.
- **ARP**, **VLAN** thuộc tầng 2, học ở buổi sau.
- **Tầng 1** tín hiệu hóa thông tin: điện trên cáp đồng, ánh sáng trên cáp quang, sóng điện từ với Wi-Fi. Không có tín hiệu thì tầng trên không gửi được gì.

### 2.4. Mô phỏng một việc đi qua bảy tầng

Chọn một việc ở Sao Biển (mở trang đặt tour, in bảng báo giá, tìm lỗi cáp lỏng), bấm Tiếp theo để xem từng tầng làm gì.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ lần lượt áp dụng mục 2.1 (tầng 7, 6, 5), 2.2 (cổng, IP), 2.3 (MAC, tín hiệu).

### 3.1. Xếp các việc khi mở trang đặt tour
Tóm tắt: Áp dụng mục 2.1: mỗi việc của trình duyệt thuộc một trong ba tầng 7, 6, 5.

Yêu cầu bài toán: Chị Lan mở trang đặt tour bằng HTTPS trên `PC-01`. Xếp bốn việc sau vào tầng.

| Việc | Tầng | Lý do |
|---|---|---|
| Đổi tên trang ra địa chỉ `SRV-01` | 7 | DNS thuộc tầng ứng dụng |
| Xin trang danh sách 8 tour | 7 | HTTP thuộc tầng ứng dụng |
| Mã hóa nội dung bằng TLS | 6 | Thường được xếp ở tầng 6 |
| Mở và giữ phiên với `SRV-01` | 5 | Quản lý phiên |

### 3.2. Đọc cổng và địa chỉ IP của một bản tin
Tóm tắt: Áp dụng mục 2.2: cổng chỉ ra ứng dụng, địa chỉ IP chỉ ra máy và mạng.

Yêu cầu bài toán: Minh ghi lại tầng 4 và tầng 3 của bản tin `PC-01` gửi trang đặt tour. Dữ liệu tới máy nào, ứng dụng nào, có cần tìm đường sang mạng khác không?

<!-- static title="Thông tin tầng 4 và tầng 3 của bản tin từ PC-01" -->
```text
Tầng 4: TCP, cổng nguồn 51001, cổng đích 443
Tầng 3: IP nguồn 192.168.10.21, IP đích 192.168.10.10
```

| Câu hỏi | Trả lời | Dựa vào |
|---|---|---|
| Máy đích | `SRV-01` | IP đích |
| Ứng dụng đích | Trang đặt tour chạy HTTPS | Cổng đích `443` |
| Cần tìm đường sang mạng khác? | Không, cùng dải `192.168.10.x` | IP nguồn và IP đích |

### 3.3. Phân biệt địa chỉ MAC, địa chỉ IP và tín hiệu
Tóm tắt: Áp dụng mục 2.3: MAC theo card mạng, IP theo mạng, tín hiệu theo môi trường truyền dẫn.

Yêu cầu bài toán: Chị Hạnh chuyển `PC-01` vào chi nhánh Đà Nẵng, nối cáp vào `SW-02`. Thông tin nào đổi, thông tin nào giữ nguyên?

| Thông tin | Ở Hà Nội | Ở Đà Nẵng | Tầng |
|---|---|---|---|
| Địa chỉ IP | `192.168.10.21` | Một địa chỉ dải `192.168.20.x` | 3 |
| Địa chỉ MAC | `AA:00:00:00:00:01` | Giữ nguyên | 2 |
| Tín hiệu | Điện, tới `SW-01` | Điện, tới `SW-02` | 1 |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: ứng dụng báo lỗi thì sửa ngay ở tầng 7

**Tình huống:** trình duyệt trên `PC-01` báo không kết nối được trang đặt tour, Minh liền cài lại trình duyệt.

**Chạy thử:** các bước Minh làm.

| Bước | Việc kiểm tra | Tầng | Kết quả |
|---|---|---|---|
| 1 | Cài lại trình duyệt | 7 | Vẫn lỗi |
| 2 | Xem đèn cổng 1 trên `SW-01` | 1 | Đèn tắt, cáp lỏng |
| 3 | Cắm chặt lại cáp | 1 | Đèn sáng |
| 4 | Mở lại trang | 7 | Hiện đủ 8 tour |

**Vì sao:** theo mục 2.3, cáp lỏng thì tầng 1 không có tín hiệu, các tầng trên không gửi được gì; lỗi hiện ở trình duyệt dù nguyên nhân ở tầng 1.

**Cách sửa:** khi ứng dụng không kết nối được, kiểm tra từ tầng 1 lên: cáp và đèn cổng, địa chỉ MAC và IP, cổng dịch vụ, cuối cùng mới tới ứng dụng.

### Bảng quyết định

| Thông tin, triệu chứng | Tầng |
|---|---|
| Cáp lỏng, đèn cổng tắt, mất sóng Wi-Fi | 1 Physical |
| Địa chỉ MAC, chuyển dữ liệu trong LAN | 2 Data Link |
| Địa chỉ IP, tìm đường sang mạng khác | 3 Network |
| Cổng, TCP hoặc UDP | 4 Transport |
| Mở, giữ, đóng phiên trao đổi | 5 Session |
| Định dạng dữ liệu, mã hóa TLS | 6 Presentation |
| HTTP, DNS | 7 Application |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Đưa tôi 5 việc trong mạng văn phòng và hỏi mỗi việc thuộc tầng OSI nào. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI xếp MAC hoặc cổng vào tầng 3, đối chiếu bảng quyết định ở Mục 4: MAC ở tầng 2, cổng ở tầng 4.

**Câu 1.** Trang đặt tour mã hóa nội dung bằng TLS. Theo cách xếp thường dùng, TLS thuộc tầng nào?
- A. Tầng 7, Application
- B. Tầng 6, Presentation
- C. Tầng 4, Transport
- D. Tầng 3, Network

**Câu 2.** Minh thay card mạng mới cho `PC-01` và giữ nguyên cấu hình IP. Địa chỉ nào thay đổi?
- A. Chỉ địa chỉ IP
- B. Cả IP và MAC
- C. Chỉ địa chỉ MAC
- D. Không địa chỉ nào

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- ISO/IEC 7498-1, mô hình tham chiếu OSI: https://www.iso.org/standard/20269.html

Tự học thêm: xếp các việc của một ứng dụng trên máy mình vào bảy tầng.
