# Ethernet Frame và truyền dữ liệu

## 1. Bài toán: frame bị hủy ở cổng 3

*Hình 1.1: Các trường của Ethernet frame; switch tính lại FCS, khớp thì chuyển tiếp, không khớp thì hủy*

Máy `PC-03` mở trang đặt tour lúc được lúc không. Minh thấy `SW-01` báo nhiều frame bị hủy ở cổng 3 và đề xuất mua switch mới.

Chị Hạnh ngăn lại vì hai rủi ro: thay switch tốn tiền mà lỗi vẫn còn nếu nguyên nhân là cáp hỏng; còn nếu frame sai bit không bị hủy, máy chủ có thể nhận đơn đặt tour sai dữ liệu.

Minh cần hiểu cấu trúc Ethernet frame và phần kiểm tra lỗi frame mang theo.

## 2. Khái niệm và cơ chế

### 2.1. Các trường của Ethernet frame

Ethernet frame (khung Ethernet) là đơn vị dữ liệu tầng 2. Trước frame, card mạng gửi **preamble** (phần mở đầu, 7 byte dạng `10101010...`) và **SFD** (start frame delimiter, dấu bắt đầu frame, 1 byte). Đây chỉ là chuỗi bit báo hiệu "frame sắp tới", không tính vào kích thước frame.

| Trường | Kích thước | Nội dung |
|---|---|---|
| MAC đích | 6 byte | Địa chỉ MAC của bên nhận |
| MAC nguồn | 6 byte | Địa chỉ MAC của bên gửi |
| Type | 2 byte | Giao thức tầng 3 của phần Data |
| Data | 46 đến 1500 byte | Packet từ tầng 3 |
| FCS | 4 byte | Giá trị kiểm tra lỗi |

- **Kích thước frame** tính từ MAC đích tới hết FCS: nhỏ nhất 6 + 6 + 2 + 46 + 4 = 64 byte, lớn nhất 6 + 6 + 2 + 1500 + 4 = 1518 byte. Frame ngoài khoảng này bị hủy (drop).
- **Packet ngắn hơn 46 byte**: máy gửi thêm byte đệm (padding) cho đủ 46.
- **Type** cho biết giao thức tầng 3: `0x0800` là IPv4, `0x0806` là ARP (giao thức tìm MAC ứng với một địa chỉ IP), `0x86DD` là IPv6. Switch không cần mở packet; máy nhận đọc Type để giao Data cho đúng giao thức.

### 2.2. FCS và phát hiện lỗi

FCS (frame check sequence, chuỗi kiểm tra frame) là 4 byte ở cuối frame. Máy gửi tính một giá trị từ nội dung frame rồi ghi vào FCS; bên nhận tính lại từ frame nhận được và so sánh.

| Bên nhận tính lại | Việc làm |
|---|---|
| Khớp FCS | Nhận frame, xử lý tiếp |
| Không khớp | Frame đã sai bit trên đường truyền: hủy frame |

- **Ý tưởng qua ví dụ bit chẵn lẻ** (parity, minh họa đơn giản): máy gửi đếm số bit 1 trong dữ liệu; chẵn thì ghi bit kiểm tra X = 0, lẻ thì X = 1. Dữ liệu `10101100` có 4 bit 1 nên X = 0.
- **FCS thật không dùng bit chẵn lẻ** mà dùng CRC (cyclic redundancy check, kiểm tra dư vòng) 32 bit, phát hiện lỗi mạnh hơn nhiều.
- **Ethernet chỉ phát hiện và hủy**, không sửa frame. Việc gửi lại, nếu có, do tầng trên như TCP đảm nhận.

### 2.3. MAC đích: unicast, multicast, broadcast

| Loại | MAC đích | Ai nhận |
|---|---|---|
| Unicast | MAC của một card, ví dụ `SRV-01` `AA:00:00:00:00:10` | Đúng một card |
| Multicast | Địa chỉ nhóm; IPv4 multicast bắt đầu bằng `01:00:5E` | Các card trong nhóm |
| Broadcast | `FF:FF:FF:FF:FF:FF` (48 bit toàn 1) | Mọi máy trong LAN |

- **Card mạng** nhận frame có MAC đích là địa chỉ của chính nó, là broadcast, hoặc là nhóm multicast nó tham gia; các frame khác bị bỏ qua.
- **Ví dụ nhóm**: nhóm in `PC-01` đến `PC-04` dùng một địa chỉ multicast giả định `01:00:5E:01:01:0A`.

### 2.4. Mô phỏng một frame đi qua SW-01

Chọn tình huống rồi bấm Tiếp theo để xem `PC-01` dựng frame gửi `SRV-01` từng trường, một frame sai bit bị `SW-01` hủy nhờ FCS, và một frame broadcast tới mọi máy.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: tính kích thước frame (2.1), kiểm tra chẵn lẻ khi nhận (2.2), xếp loại MAC đích (2.3).

### 3.1. Frame nào bị hủy vì sai kích thước
Tóm tắt: Áp dụng mục 2.1: frame hợp lệ dài 64 đến 1518 byte, không tính preamble và SFD.

Yêu cầu bài toán: `PC-01` gửi `SRV-01` các packet 1000, 1500 và 30 byte; `SW-01` còn nhận một frame dài 60 byte. Frame nào bị hủy?

| Trường hợp | Kích thước | Kết quả |
|---|---|---|
| Packet 1000 byte | 6 + 6 + 2 + 1000 + 4 = 1018 | Hợp lệ |
| Packet 1500 byte | 6 + 6 + 2 + 1500 + 4 = 1518 | Hợp lệ, lớn nhất |
| Packet 30 byte | Đệm Data lên 46: 64 | Hợp lệ, nhỏ nhất |
| Frame nhận được 60 byte | 60, dưới 64 | Bị hủy |

### 3.2. Kiểm tra chẵn lẻ ở ba máy nhận
Tóm tắt: Áp dụng mục 2.2: bit chẵn lẻ phát hiện số bit lỗi lẻ, bỏ sót số bit lỗi chẵn.

Yêu cầu bài toán: Máy gửi truyền `10101100` (4 bit 1, X = 0). Ba máy nhận được ba dãy dưới. Máy nào phát hiện lỗi?

| Dãy nhận được | Số bit 1 | X tính lại | Số bit sai | Phát hiện lỗi? |
|---|---|---|---|---|
| `10101100` | 4 | 0 | 0 | Không có lỗi |
| `10101000` | 3 | 1 | 1 | Có, X khác 0 |
| `10100000` | 2 | 0 | 2 | Không, lỗi bị bỏ sót |

Hai bit cùng sai làm số bit 1 vẫn chẵn; vì vậy FCS thật dùng CRC.

### 3.3. Xếp loại MAC đích của bốn frame
Tóm tắt: Áp dụng mục 2.3: nhìn MAC đích để biết frame tới một máy, một nhóm hay mọi máy.

Yêu cầu bài toán: Bốn frame từ `PC-01` có MAC đích dưới đây. Xếp loại và cho biết ai nhận.

| MAC đích | Loại | Ai nhận |
|---|---|---|
| `AA:00:00:00:00:10` | Unicast | Chỉ `SRV-01` |
| `AA:00:00:00:00:F1` | Unicast | Chỉ `R-01` |
| `01:00:5E:01:01:0A` | Multicast | Nhóm in `PC-01` đến `PC-04` |
| `FF:FF:FF:FF:FF:FF` | Broadcast | Mọi máy trong LAN |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: ghi Type là ICMP cho frame chứa lệnh ping

**Tình huống:** Minh chạy `ping` từ `PC-01` tới `R-01` rồi ghi vào báo cáo: "Type của frame là ICMP".

**Chạy thử:** tháo frame từng lớp.

| Lớp | Thông tin đọc được | Trả lời câu hỏi |
|---|---|---|
| Frame | Type = `0x0800` | Data là packet IPv4 |
| Packet IPv4 | Header ghi giao thức bên trong là ICMP | Ping dùng ICMP |
| ICMP | Bản tin echo request | Đây là yêu cầu ping |

**Vì sao:** theo mục 2.1, Type chỉ cho biết giao thức tầng 3. ICMP nằm bên trong packet IPv4, nên frame ping mang Type `0x0800`.

**Cách sửa:** ghi "Type `0x0800` (IPv4), packet bên trong mang ICMP".

### Bảng quyết định

| Câu hỏi | Xem trường nào |
|---|---|
| Frame gửi tới ai? | MAC đích: unicast, multicast hay broadcast |
| Data là giao thức tầng 3 nào? | Type |
| Frame có sai bit trên đường không? | FCS, bên nhận tính lại và so sánh |
| Frame có sai kích thước? | Tổng từ MAC đích tới FCS, ngoài 64-1518 byte thì hủy |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi 5 câu về các trường của Ethernet frame. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói bit chẵn lẻ phát hiện mọi lỗi, đối chiếu ví dụ 3.2: dãy `10100000` sai 2 bit nhưng không bị phát hiện.

**Câu 1.** Packet IPv4 dài 200 byte được đóng vào một Ethernet frame. Frame dài bao nhiêu byte, không tính preamble và SFD?
- A. 200 byte
- B. 214 byte
- C. 226 byte
- D. 218 byte

**Câu 2.** Một frame có MAC đích `FF:FF:FF:FF:FF:FF`. Những máy nào trong LAN nhận frame này?
- A. Mọi máy trong LAN
- B. Chỉ router của LAN
- C. Chỉ các máy trong một nhóm multicast
- D. Chỉ máy có OUI là `FF:FF:FF`

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- RFC 894, IP trên Ethernet (Type 0x0800): https://www.rfc-editor.org/rfc/rfc894
- RFC 1112, ánh xạ IPv4 multicast sang MAC 01:00:5E: https://www.rfc-editor.org/rfc/rfc1112

Tự học thêm: bắt vài frame trên chính máy mình bằng Wireshark, đọc MAC đích và trường Type của từng frame.
