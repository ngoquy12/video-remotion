# Giao thức UDP

## 1. Bài toán: cuộc gọi video lúc mạng chập chờn

*Hình 1.1: Datagram 2 mất trên đường, khung hình 2 vỡ ô nhưng cuộc gọi vẫn chạy tiếp với khung 3*

Phòng kinh doanh Sao Biển họp video hằng sáng giữa chị Lan ở Hà Nội và chi nhánh Đà Nẵng. Hôm mưa bão, hình vỡ thành ô xám vài giây, tiếng mất vài từ, rồi cuộc gọi chạy tiếp.

Minh đề xuất "bắt ứng dụng gửi lại mọi phần bị mất cho đủ". Chị Hạnh chỉ ra hai rủi ro: chờ gửi lại thì hình đứng, tiếng trễ, hai bên nói đè lên nhau; phần gửi lại tới nơi thì khung hình đó đã qua, hiện ra cũng vô ích.

Muốn hiểu vì sao ứng dụng gọi video chấp nhận mất dữ liệu, Minh cần hiểu giao thức UDP ở tầng Transport.

## 2. Khái niệm và cơ chế

### 2.1. UDP gửi đi là xong

**UDP** (User Datagram Protocol, giao thức gói dữ liệu người dùng) là giao thức tầng 4 bỏ qua mọi việc điều khiển: dữ liệu ứng dụng được gắn header UDP rồi đưa xuống tầng 3 gửi đi ngay. Đơn vị dữ liệu của UDP thường gọi là **datagram**.

| Việc | UDP có làm không | Hệ quả |
|---|---|---|
| Thiết lập kết nối trước khi gửi | Không | Gửi được ngay, không chờ |
| Bên nhận xác nhận đã nhận | Không | Bên gửi không biết datagram nào mất |
| Gửi lại datagram bị mất | Không | Mất gói là mất |

- **Connectionless** (không kết nối): hai bên không trao đổi gì trước khi gửi dữ liệu.
- **Acknowledgment** (xác nhận): bản tin báo "đã nhận"; UDP không có.
- **Retransmission** (gửi lại): nếu cần gửi lại, ứng dụng phải tự làm.

### 2.2. Vì sao UDP hợp với dịch vụ thời gian thực

**Dịch vụ thời gian thực** (real-time) là dịch vụ mà dữ liệu chỉ có giá trị đúng lúc: khung hình của giây thứ 10 tới vào giây thứ 13 thì vô ích. Vì UDP không chờ xác nhận và không gửi lại, độ trễ rất thấp.

| Khi mạng mất một phần dữ liệu | Có xảy ra với cuộc gọi qua UDP không |
|---|---|
| Ứng dụng gọi video bị hỏng | Không |
| Thiết bị bị hỏng | Không |
| Dữ liệu thiếu nhưng dịch vụ vẫn chạy: hình vỡ ô, tiếng mất vài từ | Có |

- **Hợp với UDP**: gọi thoại, gọi video, họp trực tuyến, nhiều dịch vụ phát trực tiếp (livestream) độ trễ thấp.
- **Không hợp với UDP**: dữ liệu phải đủ từng byte như tệp báo giá, trang đặt tour; những dịch vụ này dùng TCP (Lesson 04).
- Khi mạng hồi phục, cuộc gọi không phát lại phần đã mất.

### 2.3. Header UDP: 4 trường, 8 byte

Header UDP chỉ có 4 trường, mỗi trường 16 bit, tổng 8 byte, rồi tới dữ liệu ứng dụng.

| Trường | Kích thước | Ý nghĩa |
|---|---|---|
| Source Port | 16 bit | Port nguồn, của ứng dụng bên gửi |
| Destination Port | 16 bit | Port đích, của dịch vụ bên nhận |
| Length | 16 bit | Độ dài cả datagram: 8 byte header cộng dữ liệu |
| Checksum | 16 bit | Giá trị kiểm lỗi; bên nhận thấy sai thì bỏ datagram |

- Không có trường số thứ tự hay số xác nhận.
- Checksum chỉ phát hiện datagram hỏng, không sửa và không yêu cầu gửi lại.

### 2.4. Mô phỏng cuộc gọi video qua UDP

Chọn một tình huống, bấm Tiếp theo để xem từng datagram từ `PC-01` của chị Lan tới `PC-DN-01` ở Đà Nẵng và màn hình bên nhận hiện gì.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ lần lượt áp dụng mục 2.1 (theo dõi datagram mất), 2.2 (chọn dịch vụ hợp với UDP), 2.3 (đọc header UDP).

### 3.1. Năm datagram, một datagram mất
Tóm tắt: Áp dụng mục 2.1: bên gửi không biết datagram 3 mất và không gửi lại.

Yêu cầu bài toán: `PC-01` gửi 5 datagram hình ảnh tới `PC-DN-01`, datagram 3 mất trên đường. Ghi lại bên gửi và bên nhận biết gì.

| Datagram | Tới `PC-DN-01`? | `PC-DN-01` báo lại? | `PC-01` gửi lại? |
|---|---|---|---|
| 1, 2 | Có | Không | Không |
| 3 | Không | Không | Không, vì không biết đã mất |
| 4, 5 | Có | Không | Không |

Kết quả: khung 3 vỡ ô, cuộc gọi không dừng lại chờ.

### 3.2. Dịch vụ nào ở Sao Biển hợp với UDP
Tóm tắt: Áp dụng mục 2.2: dữ liệu chỉ có giá trị đúng lúc thì hợp UDP.

Yêu cầu bài toán: Xét bốn dịch vụ ở Sao Biển. Dịch vụ nào chấp nhận mất một phần dữ liệu để đổi lấy độ trễ thấp?

| Dịch vụ | Mất một phần dữ liệu thì sao | Hợp với UDP? |
|---|---|---|
| Họp video sáng Hà Nội – Đà Nẵng | Hình vỡ vài giây, họp vẫn tiếp | Có |
| Gọi thoại cho khách hỏi tour | Mất vài từ, hỏi lại được | Có |
| Gửi tệp báo giá tour | Giá trong tệp sai hoặc tệp không mở được | Không, dùng TCP |
| Trang đặt tour `tour.saobien.example` | Đơn đặt thiếu thông tin | Không, dùng TCP |

### 3.3. Đọc header một datagram UDP
Tóm tắt: Áp dụng mục 2.3: đọc 4 trường, tính số byte dữ liệu từ Length.

Yêu cầu bài toán: Trước cuộc họp, `PC-01` hỏi máy chủ DNS địa chỉ của máy chủ họp. Header UDP của datagram hỏi như dưới đây (kết quả minh họa). Xác định từng trường và số byte dữ liệu.

<!-- static title="Header UDP của datagram hỏi DNS (minh họa)" -->
```text
Source Port      : 51515
Destination Port : 53
Length           : 40
Checksum         : giá trị kiểm lỗi do PC-01 tính
```

| Trường | Giá trị | Đọc ra |
|---|---|---|
| Source Port | 51515 | Port do `PC-01` chọn trong dải dynamic 49152-65535 |
| Destination Port | 53 | Dịch vụ DNS |
| Length | 40 | Dữ liệu = 40 - 8 = 32 byte |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: thấy hình vỡ ô thì báo ứng dụng hỏng

**Tình huống:** Trong cuộc họp lúc mưa bão, hình Đà Nẵng vỡ ô vài giây; Minh báo "ứng dụng họp hỏng, cần cài lại".

**Chạy thử:** theo dõi 4 khung hình liên tiếp, mọi datagram của khung 2 và khung 3 mất.

| Khung | Datagram tới nơi? | Màn hình Đà Nẵng | Cuộc gọi |
|---|---|---|---|
| 1 | Có | Hình rõ | Đang chạy |
| 2 | Không | Vỡ ô | Vẫn chạy |
| 3 | Không | Vỡ ô | Vẫn chạy |
| 4 | Có | Hình rõ trở lại | Đang chạy |

**Vì sao:** theo mục 2.1 và 2.2, UDP không gửi lại datagram mất; ứng dụng hiện tiếp với dữ liệu thiếu. Vỡ ô là dấu hiệu mạng mất gói, không phải ứng dụng hỏng.

**Cách sửa:** kiểm tra đường mạng (mất gói, Wi-Fi yếu) lúc vỡ hình; khung 4 rõ trở lại chứng tỏ ứng dụng vẫn bình thường.

### Bảng quyết định

| Câu hỏi | Lựa chọn |
|---|---|
| Dữ liệu chỉ có giá trị đúng lúc, chấp nhận thiếu? | UDP |
| Dữ liệu phải đủ từng byte? | TCP |
| Mở port UDP cho ứng dụng họp trên tường lửa? | Chỉ mở đúng port ứng dụng cần |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi 5 câu về cách UDP xử lý datagram bị mất trong cuộc gọi video. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói header UDP có số thứ tự để gửi lại, đối chiếu bảng 4 trường ở mục 2.3: chỉ có Source Port, Destination Port, Length, Checksum.

**Câu 1.** Trong cuộc gọi video qua UDP, datagram của một khung hình mất trên đường. Điều gì xảy ra?
- A. Bên nhận báo mất, bên gửi gửi lại datagram đó
- B. Cuộc gọi dừng lại cho tới khi có đủ datagram
- C. Khung đó thiếu hoặc vỡ ô, cuộc gọi vẫn chạy tiếp
- D. Bên gửi tự phát hiện và gửi lại sau vài giây

**Câu 2.** Một datagram UDP có trường Length bằng 120. Phần dữ liệu ứng dụng dài bao nhiêu byte?
- A. 112 byte
- B. 120 byte
- C. 128 byte
- D. 100 byte

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- RFC 768, User Datagram Protocol: https://www.rfc-editor.org/rfc/rfc768

Tự học thêm: liệt kê ứng dụng gọi thoại, gọi video bạn hay dùng và đoán chúng chọn UDP hay TCP.
