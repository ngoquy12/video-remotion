# Ôn tập cơ chế TCP

## 1. Bài toán: tải tệp báo giá lớn lúc mạng nghẽn

*Hình 1.1: Mỗi frame chở tối đa 1460 byte dữ liệu TCP; PC-01 báo window để SRV-01 biết được gửi bao nhiêu trước khi chờ ACK*

Chiều thứ Sáu, chị Lan tải tệp báo giá tour hè 73.000 byte từ thư mục dùng chung trên `SRV-01` (`10.20.2.200`) về `PC-01`, đúng lúc cả phòng đang họp trực tuyến và mạng nghẽn.

Minh lo hai rủi ro. Tệp thiếu một đoạn mà không ai biết thì khách nhận bảng giá sai. `SRV-01` đẩy dữ liệu nhanh hơn `PC-01` kịp nhận thì dữ liệu bị bỏ, phải gửi lại, mạng càng nghẽn.

Chị Hạnh bảo Minh ôn lại một frame chở được bao nhiêu dữ liệu và ba tính năng của TCP, nền cho dịch vụ web và truyền tệp của buổi này.

## 2. Khái niệm và cơ chế

### 2.1. Một frame Ethernet chở tối đa 1460 byte dữ liệu TCP

Một frame Ethernet thường dài tối đa 1518 byte, gồm bốn phần.

| Phần | Số byte | Gồm |
|---|---|---|
| Header và trailer Ethernet | 18 | 14 byte header (MAC đích, MAC nguồn, Type), 4 byte trailer kiểm lỗi |
| Header IPv4 | 20 | Không có phần tùy chọn |
| Header TCP | 20 | Không có phần tùy chọn |
| Dữ liệu (MSS) | 1460 | Một đoạn của tệp |
| Tổng | 1518 | 18 + 20 + 20 + 1460 |

- **MTU** (maximum transmission unit, gói tối đa một frame chở được): trên Ethernet là 1500 byte.
- **MSS** (maximum segment size, phần dữ liệu tối đa của một segment): 1500 trừ 20 byte header IPv4 và 20 byte header TCP, còn 1460 byte.
- **Segment đầy**: mang đủ 1460 byte. Tệp 73.000 byte cần 73.000 / 1460 = 50 segment đầy.

### 2.2. Thiết lập kết nối và truyền tin cậy

| Tính năng | TCP làm gì | Ở lần tải tệp báo giá |
|---|---|---|
| Thiết lập kết nối | Bắt tay ba bước SYN, SYN + ACK, ACK trước khi gửi dữ liệu | `PC-01` và `SRV-01` thống nhất số thứ tự khởi đầu |
| Truyền tin cậy | Bên nhận trả ACK; bên gửi không nhận được ACK thì gửi lại | Segment mất trên đường được gửi lại |

- **Bắt tay ba bước** (three-way handshake): SYN chiếm một số thứ tự nên ACK trả về bằng SEQ + 1.
- **ACK của segment dữ liệu** = SEQ + số byte, là số thứ tự byte tiếp theo bên nhận đang chờ.
- **Gửi lại** (retransmission): hết thời gian chờ mà chưa có ACK thì gửi lại; số lần có giới hạn, mạng đứt hẳn thì TCP dừng và báo lỗi cho ứng dụng.

### 2.3. Điều khiển luồng theo window size

Mỗi bên có một **bộ đệm nhận** (receive buffer) giữ dữ liệu chờ ứng dụng đọc.

- **Window size** (kích thước cửa sổ): bên nhận ghi vào mỗi segment gửi đi số byte nó còn nhận được lúc này. Bên gửi chỉ được có tối đa ngần ấy byte đã gửi mà chưa được xác nhận.
- **Flow control** (điều khiển luồng): ứng dụng đọc chậm, bộ đệm đầy dần, window giảm, bên gửi chậm lại; window bằng 0 thì bên gửi dừng, chờ window mới.
- Trường window 16 bit, tối đa 65.535 byte khi không dùng phần mở rộng.

| Window `PC-01` báo | Số segment đầy `SRV-01` được gửi trước khi chờ ACK |
|---|---|
| 5840 | 4 (5840 = 4 × 1460) |
| 2920 | 2 |
| 0 | 0, dừng gửi |

Ngoài ra, bên gửi tự giảm lượng gửi khi mất gói liên tục (dấu hiệu mạng nghẽn) và tăng dần khi mạng thông: đó là điều khiển tắc nghẽn (congestion control), không học chi tiết.

### 2.4. Mô phỏng SRV-01 gửi tệp theo window của PC-01

Chọn tình huống rồi bấm Tiếp theo để xem window `PC-01` báo, số segment `SRV-01` được gửi và bộ đệm của `PC-01` sau từng bước.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: chia tệp thành frame (2.1), lần theo segment mất và gửi lại (2.2), đọc window để biết được gửi bao nhiêu (2.3).

### 3.1. Chia tệp 3.000 byte thành frame
Tóm tắt: Áp dụng mục 2.1: mỗi frame chở tối đa 1460 byte, frame cuối chở phần còn lại.

Yêu cầu bài toán: Minh gửi tệp lịch khởi hành 3.000 byte cho `SRV-01` bằng TCP qua Ethernet. Tính số frame và độ dài từng frame.

| Frame | Dữ liệu | Độ dài frame |
|---|---|---|
| 1 | 1460 | 18 + 20 + 20 + 1460 = 1518 |
| 2 | 1460 | 1518 |
| 3 | 80 | 18 + 20 + 20 + 80 = 138 |

Kiểm tra: 1460 + 1460 + 80 = 3.000.

### 3.2. Lần theo một segment mất
Tóm tắt: Áp dụng mục 2.2: ACK đứng yên ở byte còn thiếu, bên gửi gửi lại đúng segment đó.

Yêu cầu bài toán: Sau bắt tay, `SRV-01` gửi tệp báo giá với SEQ đầu là 8001, mỗi segment 1460 byte. Segment thứ hai mất do nghẽn. Điền ACK của `PC-01`.

| Bước | `SRV-01` gửi | `PC-01` trả |
|---|---|---|
| 1 | SEQ = 8001, 1460 byte | ACK = 9461 |
| 2 | SEQ = 9461, 1460 byte, mất | Không nhận được, không xác nhận |
| 3 | Hết thời gian chờ, gửi lại SEQ = 9461 | ACK = 10921 |

### 3.3. Đọc window trong bốn lần ACK
Tóm tắt: Áp dụng mục 2.3: window chia 1460 cho biết số segment đầy được gửi.

Yêu cầu bài toán: `PC-01` đọc dữ liệu chậm dần, bốn ACK liên tiếp (minh họa) mang window 5840, 2920, 0, 4380. `SRV-01` được gửi bao nhiêu?

| ACK | Window | `SRV-01` làm gì |
|---|---|---|
| 1 | 5840 | Gửi tối đa 4 segment đầy |
| 2 | 2920 | Chỉ gửi 2 segment đầy |
| 3 | 0 | Dừng, chờ `PC-01` báo window mới |
| 4 | 4380 | Gửi tiếp tối đa 3 segment đầy |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: lấy 1500 byte làm phần dữ liệu của mỗi segment

**Tình huống:** Minh tính tệp 3.000 byte cần 2 segment vì "Ethernet chở 1500 byte".

**Chạy thử:** đóng gói theo con số của Minh.

| Bước | Theo Minh | Thực tế |
|---|---|---|
| 1. Dữ liệu mỗi segment | 1500 | Tối đa 1460 |
| 2. Cộng header IPv4 và TCP | 1500 + 40 = 1540 | 1460 + 40 = 1500 |
| 3. So với MTU 1500 | Vượt 40 byte, không vừa một frame | Vừa đúng |
| 4. Số segment cho 3.000 byte | 2 | 3 (1460, 1460, 80) |

**Vì sao:** theo mục 2.1, 1500 byte là MTU, đã gồm header IPv4 và header TCP; phần dữ liệu chỉ còn 1460 byte.

**Cách sửa:** 1518 - 18 - 20 - 20 = 1460. Mỗi khi chia tệp thành segment, kiểm tra tổng dữ liệu các segment bằng đúng kích thước tệp.

### Bảng quyết định

| Câu hỏi | Trả lời |
|---|---|
| Một frame Ethernet chở tối đa bao nhiêu dữ liệu TCP? | 1460 byte (MSS) |
| Bên nhận báo window W? | Gửi tối đa W byte chưa được xác nhận |
| Window bằng 0? | Dừng gửi, chờ window mới |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi kích thước một tệp và window của bên nhận, hỏi tôi số frame và số segment được gửi trước khi chờ ACK. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói mỗi segment chở 1500 byte dữ liệu, đối chiếu bảng Mục 2.1: 18 + 20 + 20 + 1460 = 1518.

**Câu 1.** Một frame Ethernet dài 1518 byte, header IPv4 và header TCP mỗi phần 20 byte. Phần dữ liệu TCP tối đa trong frame là bao nhiêu?
- A. 1500 byte
- B. 1478 byte
- C. 1460 byte
- D. 1518 byte

**Câu 2.** `PC-01` báo window 2920. `SRV-01` còn 10 segment đầy cần gửi. Trước khi nhận ACK mới, `SRV-01` được gửi mấy segment?
- A. Cả 10 segment
- B. 2 segment
- C. 1 segment
- D. Không segment nào

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- RFC 9293, Transmission Control Protocol: https://www.rfc-editor.org/rfc/rfc9293
- RFC 879, The TCP Maximum Segment Size and Related Topics: https://www.rfc-editor.org/rfc/rfc879

Tự học thêm: bắt gói bằng Wireshark khi tải một tệp, đọc trường Window trong các ACK.
