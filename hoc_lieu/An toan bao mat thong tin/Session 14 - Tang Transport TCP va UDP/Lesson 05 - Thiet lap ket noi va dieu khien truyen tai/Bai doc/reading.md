# Thiết lập kết nối và điều khiển truyền tải

## 1. Bài toán: trang đặt tour quay mãi lúc mở bán

*Hình 1.1: PC-01 và SRV-01 bắt tay ba bước; SRV-01 giữ một chỗ trong hàng chờ từ bước 1 tới bước 3*

Đúng giờ mở bán tour khuyến mãi, trang đặt tour trên `SRV-01` quay mãi. Minh thấy máy chủ có rất nhiều kết nối TCP dở dang.

Chị Hạnh chỉ ra hai rủi ro. Nếu đây là tấn công làm ngập, khách thật không đặt được tour và công ty mất đơn. Nếu chỉ là khách thật dồn vào mà Minh chặn như tấn công, chính khách hàng bị chặn.

Muốn phân biệt, Minh cần biết TCP mở kết nối qua những bước nào và máy chủ giữ gì ở mỗi bước.

## 2. Khái niệm và cơ chế

### 2.1. Bắt tay ba bước

TCP mở kết nối bằng **bắt tay ba bước** (three-way handshake). Mỗi bên chọn một **số thứ tự khởi đầu** (initial sequence number) ngẫu nhiên, khó đoán; bài dùng 100 và 300 cho dễ tính. Kết nối đi từ `PC-01` cổng `51001` tới `SRV-01` cổng `443`.

| Bước | Bên gửi | Cờ bật | SEQ | ACK |
|---|---|---|---|---|
| 1 | `PC-01` | SYN | 100 | không dùng |
| 2 | `SRV-01` | SYN, ACK | 300 | 101 |
| 3 | `PC-01` | ACK | 101 | 301 |

- **SYN** (synchronize, đồng bộ): cờ báo "đây là số thứ tự khởi đầu của tôi".
- **ACK** (acknowledgment, xác nhận): giá trị ACK là số thứ tự byte tiếp theo bên nhận đang chờ.
- **Hai chiều độc lập**: mỗi bên đánh số riêng và xác nhận số của bên kia; sau bước 3 kết nối được thiết lập.

### 2.2. SYN chiếm một số thứ tự

Segment SYN không mang dữ liệu nhưng vẫn **chiếm một số thứ tự**, nên bên nhận trả ACK = SEQ + 1. Segment chỉ có cờ ACK, không dữ liệu, không chiếm số nào.

| Segment | SEQ | Byte dữ liệu | Chiếm số | ACK bên kia trả |
|---|---|---|---|---|
| SYN của `PC-01` | 100 | 0 | 1 | 101 |
| SYN + ACK của `SRV-01` | 300 | 0 | 1 | 301 |
| ACK ở bước 3 | 101 | 0 | 0 | không cần |
| Dữ liệu đầu tiên của `PC-01` | 101 | 500 | 500 | 601 |

- **Với dữ liệu**: ACK = SEQ + số byte. Chỉ segment mang SYN (hoặc FIN, cờ đóng kết nối) mới cộng thêm 1.

### 2.3. Điểm yếu sau bước 1: SYN flooding, DoS, DDoS

Sau khi gửi SYN + ACK, `SRV-01` phải nhớ **kết nối dở dang** (half-open connection): ai gửi, cổng nào, số 300 đã chọn, để kiểm ACK = 301 khi nó về. Các mục này nằm trong **hàng chờ** (backlog) có số chỗ giới hạn, được trả chỗ khi ACK bước 3 về đúng hoặc khi hết thời gian chờ; máy chủ không chờ mãi.

- **SYN flooding**: gửi dồn dập SYN không hoàn tất bước 3, thường với địa chỉ nguồn giả. Mục mới đến nhanh hơn mục hết hạn, hàng chờ đầy, SYN của khách thật bị bỏ.
- **DoS** (Denial of Service, từ chối dịch vụ): người dùng hợp lệ không được phục vụ. **DDoS** (Distributed DoS): tấn công từ rất nhiều máy phân tán.
- **Quá tải hợp pháp**: khách thật hoàn tất đủ ba bước nhưng số phiên vượt năng lực máy chủ; hậu quả giống DoS nhưng không có kẻ tấn công.
- **Phòng ngừa**: giới hạn kết nối dở dang và tốc độ SYN mỗi nguồn; rút ngắn thời gian chờ; **SYN cookies** (không giữ mục chờ, mã hóa thông tin kết nối vào SEQ của SYN + ACK rồi kiểm khi ACK về); nhờ nhà mạng lọc DDoS, vì DDoS có thể làm ngập đường truyền trước khi tới máy chủ.

### 2.4. Mô phỏng bắt tay ba bước và hàng chờ của SRV-01

Chọn tình huống rồi bấm Tiếp theo để xem cờ, SEQ, ACK của từng segment và số chỗ còn trống trong hàng chờ của `SRV-01`.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: điền bảng bắt tay (2.1), tính SEQ và ACK tới đoạn dữ liệu (2.2), phân biệt tấn công với quá tải hợp pháp (2.3).

### 3.1. Điền bảng bắt tay của PC-02
Tóm tắt: Áp dụng mục 2.1: biết hai số khởi đầu thì điền được cả ba bước.

Yêu cầu bài toán: `PC-02` mở kết nối tới `SRV-01` cổng `443`, chọn số khởi đầu 5000; `SRV-01` chọn 9000. Điền cờ, SEQ, ACK.

| Bước | Bên gửi | Cờ bật | SEQ | ACK |
|---|---|---|---|---|
| 1 | `PC-02` | SYN | 5000 | không dùng |
| 2 | `SRV-01` | SYN, ACK | 9000 | 5001 |
| 3 | `PC-02` | ACK | 5001 | 9001 |

### 3.2. Tính SEQ và ACK tới đoạn dữ liệu
Tóm tắt: Áp dụng mục 2.2: SYN cộng 1, dữ liệu cộng đúng số byte.

Yêu cầu bài toán: `PC-01` và `SRV-01` bắt tay với số khởi đầu 100 và 300. `PC-01` gửi yêu cầu 500 byte, `SRV-01` trả trang 1200 byte. Tính SEQ và ACK.

| Segment | SEQ | Byte | ACK bên kia trả |
|---|---|---|---|
| Yêu cầu của `PC-01` | 101 | 500 | 601 |
| Trang của `SRV-01` | 301 | 1200 | 1501 |
| Yêu cầu tiếp theo của `PC-01` | 601 | | |

### 3.3. Tấn công hay quá tải hợp pháp
Tóm tắt: Áp dụng mục 2.3: xem bước 3 có hoàn tất không để phân biệt hai sự cố.

Yêu cầu bài toán: So sánh sự cố ở `SRV-01` với đợt đăng ký tín chỉ: 20.000 sinh viên đăng nhập vào máy chủ chịu 10.000 phiên.

| Dấu hiệu | `SRV-01` lúc mở bán | Đăng ký tín chỉ |
|---|---|---|
| Bước 3 | Phần lớn không về | Hoàn tất đủ |
| Nguồn | Rất nhiều địa chỉ lạ | Sinh viên thật |
| Kết quả | Khách thật bị bỏ | 10.000 yêu cầu vượt năng lực phải chờ |
| Hướng xử lý | SYN cookies, nhờ nhà mạng lọc | Tăng năng lực, chia đợt |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: cộng 1 cho mọi segment

**Tình huống:** Minh cho rằng segment nào cũng chiếm thêm một số, nên tính dữ liệu đầu tiên của `PC-01` mang SEQ = 102.

**Chạy thử:** số khởi đầu 100 và 300; dữ liệu đầu tiên 500 byte.

| Giá trị | Minh tính | Đúng |
|---|---|---|
| ACK ở bước 2 | 101 | 101 |
| SEQ ở bước 3 | 101 | 101 |
| SEQ của dữ liệu đầu tiên | 102 | 101 |
| ACK cho 500 byte | 602 | 601 |

**Vì sao:** theo mục 2.2, chỉ segment mang SYN hoặc FIN mới chiếm thêm một số; ACK ở bước 3 không chiếm số.

**Cách sửa:** chỉ cộng 1 khi segment có cờ SYN; tính lại hai dòng cuối ra 101 và 601.

### Bảng quyết định

| Câu hỏi | Trả lời |
|---|---|
| Segment mang SYN? | ACK = SEQ + 1 |
| Segment mang dữ liệu? | ACK = SEQ + số byte |
| Nhiều kết nối dở dang, nguồn lạ? | SYN flooding: giới hạn, SYN cookies |
| Đủ ba bước nhưng vượt năng lực? | Quá tải hợp pháp: tăng năng lực |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi hai số thứ tự khởi đầu, hỏi SEQ và ACK của ba bước bắt tay. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói dữ liệu đầu tiên mang SEQ = 102, đối chiếu bảng Mục 2.2: dữ liệu mang SEQ = 101.

**Câu 1.** `PC-03` gửi SYN tới `SRV-01` với SEQ = 7000. Segment SYN + ACK trả về mang ACK bằng bao nhiêu?
- A. 7000, vì SYN không mang dữ liệu
- B. 7001, vì SYN chiếm một số thứ tự
- C. 7002, vì SYN và ACK đều chiếm số
- D. 301, số khởi đầu của máy chủ

**Câu 2.** Vì sao SYN flooding làm khách thật không mở được trang đặt tour?
- A. SYN làm hỏng số thứ tự của kết nối cũ
- B. Máy chủ phải gửi lại dữ liệu của khách
- C. Hàng chờ kết nối dở dang đầy, SYN mới bị bỏ
- D. Máy chủ tắt cờ ACK của khách thật

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- RFC 9293, Transmission Control Protocol: https://www.rfc-editor.org/rfc/rfc9293
- RFC 4987, TCP SYN Flooding Attacks and Common Mitigations: https://www.rfc-editor.org/rfc/rfc4987

Tự học thêm: đọc mục 3.4 của RFC 9293 về số thứ tự khởi đầu.
