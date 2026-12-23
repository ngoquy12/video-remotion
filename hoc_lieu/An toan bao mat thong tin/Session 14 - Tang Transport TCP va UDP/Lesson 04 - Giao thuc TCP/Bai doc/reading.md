# Giao thức TCP

## 1. Bài toán: tệp báo giá phải tới đủ từng byte

*Hình 1.1: Segment SEQ = 1660 mất, B vẫn xác nhận ACK = 1660, A gửi lại đúng segment đó*

Chị Lan gửi tệp báo giá tour 4.000 byte từ `PC-01` ở Hà Nội cho `PC-DN-01` ở Đà Nẵng, đúng hôm mạng chập chờn.

Minh lo hai rủi ro. Tệp mất một đoạn như khung hình vỡ ô thì khách nhận giá sai. Kẻ xấu đoán được cách đánh số dữ liệu của phiên thì có thể chen dữ liệu giả vào.

Chị Hạnh giải thích: tệp đi bằng TCP, giao thức đánh số từng byte, chờ xác nhận và gửi lại phần mất.

## 2. Khái niệm và cơ chế

### 2.1. TCP tin cậy, đổi lại độ trễ cao hơn

**TCP** (Transmission Control Protocol, giao thức điều khiển truyền) là giao thức tầng 4 đặt ưu tiên vào điều khiển và độ tin cậy. Đơn vị dữ liệu của TCP là **segment**.

| Việc | TCP | UDP |
|---|---|---|
| Bên nhận xác nhận đã nhận | Có | Không |
| Gửi lại phần bị mất | Có, số lần có giới hạn | Không |
| Điều khiển luồng | Có | Không |
| Độ trễ | Cao hơn, vì phải chờ xác nhận | Rất thấp |

- **Reliable** (tin cậy): dữ liệu tới đủ, đúng thứ tự, hoặc bên gửi biết là không gửi được.
- **Retransmission** (gửi lại): số lần gửi lại có giới hạn; mạng đứt hẳn thì dừng và báo lỗi cho ứng dụng.
- **Flow control** (điều khiển luồng): bên gửi không gửi nhanh hơn bên nhận kịp nhận.

### 2.2. Header TCP, 6 cờ và window

Header TCP ít nhất 20 byte (UDP chỉ 8 byte). Các trường cần nhận biết:

| Trường | Kích thước | Ý nghĩa |
|---|---|---|
| Source Port, Destination Port | 16 bit mỗi trường | Port nguồn, port đích |
| Sequence Number | 32 bit | Số thứ tự byte đầu tiên trong segment |
| Acknowledgment Number | 32 bit | Số thứ tự byte tiếp theo bên nhận đang chờ |
| Control Bits | 6 bit | 6 cờ cho biết segment dùng làm gì |
| Window | 16 bit | Số byte bên nhận còn nhận được lúc này |

Ngoài ra còn Header Length, Checksum, Urgent Pointer và phần Options.

Mỗi cờ là một bit: 1 là bật, 0 là tắt.

| Cờ | Bật khi |
|---|---|
| URG | Có dữ liệu khẩn, trường Urgent Pointer có nghĩa |
| ACK | Trường Acknowledgment Number có giá trị |
| PSH | Yêu cầu đẩy dữ liệu lên ứng dụng ngay |
| RST | Hủy kết nối ngay khi có lỗi |
| SYN | Mở kết nối, đồng bộ số thứ tự (Lesson 05) |
| FIN | Bên gửi hết dữ liệu, đóng kết nối |

- **Window size** (kích thước cửa sổ): số byte bên kia được gửi mà chưa cần chờ xác nhận, là công cụ điều khiển luồng. Mỗi bên tự báo window của mình nên hai bên có thể khác nhau. Trường 16 bit nên tối đa 65.535 byte khi không dùng phần mở rộng.

### 2.3. Sequence number và acknowledgment number

TCP đánh số từng byte dữ liệu. Số khởi đầu là số ngẫu nhiên, khó đoán, không phải 1: dễ đoán thì kẻ xấu có thể giả segment chen vào phiên. Ví dụ dưới chọn 200 cho dễ tính.

- **SEQ** (sequence number): số thứ tự của byte đầu tiên trong segment.
- **ACK** (acknowledgment number): số thứ tự của byte tiếp theo bên nhận đang chờ. ACK = SEQ + số byte dữ liệu.
- **MSS** (maximum segment size, kích thước dữ liệu tối đa của một segment): trên Ethernet là 1460 byte (phần dữ liệu tối đa 1500 byte của một khung Ethernet, trừ 20 byte header IP và 20 byte header TCP).

| A gửi | Byte được đánh số | B trả |
|---|---|---|
| SEQ = 200, 1000 byte | 200 đến 1199 | ACK = 1200 |
| SEQ = 1200, 1460 byte | 1200 đến 2659 | ACK = 2660 |

ACK = 1200 nghĩa là "đã nhận đủ tới byte 1199, hãy gửi từ byte 1200". Chỉ segment mang cờ SYN hoặc FIN mới tính thêm 1 (Lesson 05).

### 2.4. Mô phỏng A gửi ba segment, một segment mất

Chọn tình huống, bấm Tiếp theo để xem `PC-01` gửi tệp 4.000 byte thành ba segment, `PC-DN-01` trả ACK ra sao và segment nào được gửi lại.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ lần lượt áp dụng mục 2.1 (TCP khi mạng xấu dần), 2.2 (đọc cờ và window), 2.3 (tính SEQ và ACK).

### 3.1. Tệp báo giá qua ba tình trạng mạng
Tóm tắt: Áp dụng mục 2.1: TCP gửi lại phần mất, gửi hữu hạn lần rồi báo lỗi.

Yêu cầu bài toán: Chị Lan gửi tệp báo giá bằng TCP. Chị thấy gì ở ba tình trạng mạng?

| Mạng | TCP làm gì | Chị Lan thấy |
|---|---|---|
| Ổn định | Gửi, nhận ACK | Gửi xong nhanh |
| Mất một segment | Gửi lại segment mất | Chậm hơn, tệp đủ |
| Đứt hẳn | Gửi lại vài lần rồi dừng | Ứng dụng báo lỗi, không treo mãi |

### 3.2. Đọc cờ và window của ba segment
Tóm tắt: Áp dụng mục 2.2: đọc 6 bit cờ theo thứ tự URG, ACK, PSH, RST, SYN, FIN.

Yêu cầu bài toán: Ba segment (minh họa) giữa `PC-01` và `PC-DN-01`. Cờ nào bật, window cho biết gì?

<!-- static title="Bit cờ và window của ba segment (minh họa)" -->
```text
Segment  URG ACK PSH RST SYN FIN  Window
1        0   1   1   0   0   0    4380
2        0   1   0   0   0   0    4380
3        0   0   0   1   0   0    0
```

| Segment | Cờ bật | Đọc ra |
|---|---|---|
| 1 | ACK, PSH | Có số xác nhận, đẩy dữ liệu lên ứng dụng ngay |
| 2 | ACK | Chỉ xác nhận; window 4380 = 3 × 1460, đủ 3 segment đầy trước khi phải chờ |
| 3 | RST | Kết nối bị hủy ngay do lỗi |

### 3.3. Tính SEQ và ACK cho tệp 4.000 byte
Tóm tắt: Áp dụng mục 2.3: chia theo MSS 1460, SEQ sau = SEQ trước + số byte.

Yêu cầu bài toán: `PC-01` gửi tệp 4.000 byte, SEQ khởi đầu là 200, MSS 1460 byte. Tính SEQ từng segment và ACK `PC-DN-01` trả.

| Segment | SEQ | Số byte | Byte được đánh số | ACK |
|---|---|---|---|---|
| 1 | 200 | 1460 | 200 đến 1659 | 1660 |
| 2 | 1660 | 1460 | 1660 đến 3119 | 3120 |
| 3 | 3120 | 1080 | 3120 đến 4199 | 4200 |

Kiểm tra: 1460 + 1460 + 1080 = 4.000 = 4200 - 200.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: cộng thêm 1 vào ACK của segment dữ liệu

**Tình huống:** Minh tính ACK cho segment SEQ = 200 mang 1000 byte là 200 + 1000 + 1 = 1201.

**Chạy thử:** theo dõi hai lượt trao đổi nếu dùng con số của Minh.

| Bước | Giá trị | Ý nghĩa |
|---|---|---|
| 1. A gửi | SEQ = 200, 1000 byte | Byte 200 đến 1199 |
| 2. B trả theo Minh | ACK = 1201 | "Hãy gửi từ byte 1201" |
| 3. A gửi tiếp | SEQ = 1201 | Byte 1200 không thuộc segment nào |

**Vì sao:** theo mục 2.3, ACK là số của byte tiếp theo đang chờ. 1000 byte từ 200 kết thúc ở 1199, byte tiếp theo là 1200; cộng thêm 1 làm sót byte 1200.

**Cách sửa:** với segment dữ liệu, ACK = SEQ + số byte = 1200; chỉ cộng 1 khi segment mang SYN hoặc FIN. Mỗi khi tính chuỗi ACK, kiểm tra ACK cuối bằng SEQ đầu cộng tổng số byte (200 + 4.000 = 4200).

### Bảng quyết định

| Câu hỏi | Lựa chọn |
|---|---|
| Dữ liệu phải đủ từng byte? | TCP |
| Segment dữ liệu SEQ = S, X byte, ACK là bao nhiêu? | S + X |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi SEQ khởi đầu và số byte của ba segment TCP, hỏi tôi ACK từng segment. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI trả ACK = 1201 cho SEQ = 200 mang 1000 byte, đối chiếu bảng chạy thử ở Mục 4: đúng là 1200.

**Câu 1.** `PC-01` gửi segment SEQ = 5000 mang 1460 byte dữ liệu. `PC-DN-01` nhận đủ. ACK trả về là bao nhiêu?
- A. 6461
- B. 6460
- C. 5001
- D. 6459

**Câu 2.** Một segment TCP có 6 bit cờ URG, ACK, PSH, RST, SYN, FIN lần lượt là 0 0 0 1 0 0. Segment này dùng làm gì?
- A. Xác nhận dữ liệu đã nhận
- B. Mở một kết nối mới
- C. Báo bên gửi đã hết dữ liệu
- D. Hủy kết nối ngay do lỗi

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- RFC 9293, Transmission Control Protocol: https://www.rfc-editor.org/rfc/rfc9293

Tự học thêm: bắt gói bằng Wireshark trên máy mình, đọc SEQ, ACK và cờ của vài segment.
