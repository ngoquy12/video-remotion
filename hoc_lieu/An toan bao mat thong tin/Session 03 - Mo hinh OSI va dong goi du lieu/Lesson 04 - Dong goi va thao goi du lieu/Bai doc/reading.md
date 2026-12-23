# Đóng gói và tháo gói dữ liệu

## 1. Bài toán: địa chỉ MAC đổi giữa đường

*Hình 1.1: Mỗi tầng thêm phần đầu khi đóng gói ở máy gửi; máy nhận bỏ dần các phần đó khi tháo gói*

Chị Lan gửi bảng lịch tour từ `PC-01` ở Hà Nội tới `PC-DN-01` ở chi nhánh Đà Nẵng. Minh xem bản tin ở hai mạng: địa chỉ MAC khác hẳn, địa chỉ IP giống nhau.

Minh định báo "giả mạo địa chỉ" và chặn lưu lượng tới chi nhánh. Chị Hạnh ngăn lại vì hai rủi ro: chặn nhầm thì đơn đặt tour ở Đà Nẵng không được xác nhận; báo động nhầm nhiều lần thì khi có sự cố thật sẽ không ai tin.

Minh cần biết dữ liệu được đóng gói thế nào và mỗi loại địa chỉ dùng vào việc gì.

## 2. Khái niệm và cơ chế

### 2.1. Đóng gói và tháo gói

Ở máy gửi, dữ liệu đi từ tầng 7 xuống, mỗi tầng thêm thông tin điều khiển của mình: **đóng gói** (encapsulation). Ở máy nhận, dữ liệu đi từ tầng 1 lên, mỗi tầng đọc rồi bỏ phần của mình: **tháo gói** (de-encapsulation).

| Tầng | Khi đóng gói | Tên đơn vị dữ liệu |
|---|---|---|
| 7, 6, 5 | Dữ liệu của ứng dụng | data |
| 4 | Thêm header tầng 4 vào data | segment |
| 3 | Thêm header tầng 3 vào segment | packet |
| 2 | Thêm header và trailer tầng 2 vào packet | frame |
| 1 | Biến frame thành tín hiệu | bit |

- **Header** (phần đầu) gắn phía trước: cổng ở tầng 4, IP ở tầng 3, MAC ở tầng 2. **Trailer** (phần đuôi) gắn phía sau, chỉ có ở tầng 2.
- **PDU** (protocol data unit, đơn vị dữ liệu giao thức) là tên chung của năm tên gọi trên.
- **Tháo gói** làm ngược lại: frame bỏ header, trailer còn packet; packet bỏ header còn segment; segment bỏ header còn data.

### 2.2. Ý nghĩa địa chỉ IP và địa chỉ MAC

Phần đầu frame chứa bốn địa chỉ theo thứ tự: MAC đích, MAC nguồn, IP nguồn, IP đích, rồi tới dữ liệu.

| Địa chỉ | Nằm ở header | Dùng để | Ví dụ đời thường |
|---|---|---|---|
| IP (địa chỉ logic) | Tầng 3 | Định danh máy, tìm đường tới đúng mạng | Địa chỉ giao hàng: số nhà, đường, quận, thành phố |
| MAC (địa chỉ vật lý) | Tầng 2 | Phân biệt các máy trong cùng LAN | Tên người trong nhà khi hàng đã tới cửa |

- **Switch** chuyển frame trong LAN bằng cách đọc MAC đích, không đọc IP.
- Bản tin trong LAN vẫn cần **IP**: thiếu IP thì tầng 3 không đóng gói xong; máy nhận còn kiểm tra IP đích khi tháo gói.
- **Default gateway** (cổng mặc định) là router mà máy gửi tới khi đích ở mạng khác; ở Hà Nội là `R-01`.
- Máy tìm MAC của đích hoặc của router bằng ARP, học ở buổi sau.

### 2.3. Truyền thông trong cùng LAN và giữa hai LAN

`PC-01` xét IP đích: cùng dải `192.168.10.x` thì gửi thẳng, khác dải thì gửi qua default gateway.

| Trường hợp | MAC đích khi rời `PC-01` | IP đích | Đi qua |
|---|---|---|---|
| Tới `SRV-01`, cùng LAN | Của `SRV-01` | `192.168.10.10` | `SW-01` |
| Tới `PC-DN-01`, khác LAN | Của `R-01` | `192.168.20.21` | `SW-01`, `R-01`, `R-02`, `SW-02` |

- **Qua mỗi router**: router bỏ frame cũ, giữ nguyên packet, đóng frame mới cho đoạn mạng kế tiếp. Vì vậy **MAC đổi, IP giữ nguyên**.
- **Truyền thông hai chiều**: khi máy đích trả lời, địa chỉ nguồn và đích đổi vai cho nhau.

### 2.4. Mô phỏng: lần theo một bản tin

Chọn tình huống, bấm Tiếp theo để lần theo bản tin từ `PC-01`: mỗi bước ghi MAC, IP nguồn, đích và tên đơn vị dữ liệu.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ lần lượt áp dụng mục 2.1 (tên đơn vị dữ liệu), 2.2 (đọc phần đầu frame), 2.3 (chọn MAC đích).

### 3.1. Gọi tên đơn vị dữ liệu khi mở trang đặt tour
Tóm tắt: Áp dụng mục 2.1: mỗi tầng thêm một phần đầu và dữ liệu đổi tên.

Yêu cầu bài toán: Chị Lan mở trang đặt tour trên `SRV-01` từ `PC-01`. Mỗi tầng của `PC-01` thêm gì, dữ liệu gọi là gì?

| Tầng | Thêm vào | Gọi là |
|---|---|---|
| 7, 6, 5 | Yêu cầu HTTP xin trang danh sách tour | data |
| 4 | Cổng nguồn `51001`, cổng đích `443` | segment |
| 3 | IP nguồn `192.168.10.21`, IP đích của `SRV-01` | packet |
| 2 | MAC nguồn, MAC đích và trailer | frame |
| 1 | Tín hiệu điện trên cáp | bit |

Ở `SRV-01` thứ tự đảo lại; cuối cùng Nginx nhận data qua cổng `443`.

### 3.2. Đọc phần đầu một frame
Tóm tắt: Áp dụng mục 2.2: MAC chỉ máy trong LAN, IP chỉ máy đích của bản tin.

Yêu cầu bài toán: Minh ghi được phần đầu một frame đi qua `SW-01`. Ai gửi, ai nhận, và `SW-01` dựa vào trường nào?

<!-- static title="Phần đầu frame ghi được ở SW-01" -->
```text
MAC đích           MAC nguồn          IP nguồn        IP đích
AA:00:00:00:00:10  AA:00:00:00:00:01  192.168.10.21   192.168.10.10
```

| Câu hỏi | Trả lời |
|---|---|
| Máy gửi | `PC-01` (MAC nguồn, IP nguồn) |
| Máy nhận | `SRV-01` (MAC đích, IP đích) |
| `SW-01` đọc trường nào | MAC đích, rồi chuyển frame ra cổng 10 |

### 3.3. Chọn MAC đích theo vị trí máy đích
Tóm tắt: Áp dụng mục 2.3: đích cùng LAN dùng MAC máy đích, đích khác LAN dùng MAC router.

Yêu cầu bài toán: `PC-01` gửi bản tin tới `SRV-01`, `PC-02` và `PC-DN-01`. MAC đích khi frame vừa rời `PC-01` là của ai?

<!-- static title="Địa chỉ của các máy liên quan" -->
```text
SRV-01    192.168.10.10   AA:00:00:00:00:10
PC-02     192.168.10.22   AA:00:00:00:00:02
R-01      192.168.10.1    AA:00:00:00:00:F1
PC-DN-01  192.168.20.21   BB:00:00:00:00:21
```

| Đích | Cùng dải `192.168.10.x`? | MAC đích |
|---|---|---|
| `SRV-01` | Có | Của `SRV-01` |
| `PC-02` | Có | Của `PC-02` |
| `PC-DN-01` | Không | Của `R-01` |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: thấy MAC đổi qua router thì kết luận bị giả mạo

**Tình huống:** Minh thấy bản tin `PC-01` gửi `PC-DN-01` mang MAC khác nhau ở Hà Nội và Đà Nẵng, định chặn lưu lượng tới chi nhánh.

**Chạy thử:** lần theo bản tin qua ba đoạn mạng.

| Đoạn | MAC nguồn | MAC đích | IP nguồn, IP đích |
|---|---|---|---|
| LAN Hà Nội | `AA:00:00:00:00:01` | `AA:00:00:00:00:F1` | `192.168.10.21`, `192.168.20.21` |
| Giữa `R-01` và `R-02` | Địa chỉ tầng 2 của liên kết giữa hai router | Như cột bên trái | Không đổi |
| LAN Đà Nẵng | `BB:00:00:00:00:F2` | `BB:00:00:00:00:21` | Không đổi |

**Vì sao:** theo mục 2.3, mỗi router bỏ frame cũ, giữ packet, đóng frame mới. MAC chỉ có nghĩa trong từng đoạn; IP giữ nguyên suốt đường.

**Cách sửa:** đối chiếu một bản tin ở hai mạng thì so IP nguồn và IP đích; chỉ so MAC trong cùng một đoạn.

### Bảng quyết định

| Câu hỏi | Trả lời |
|---|---|
| IP đích cùng dải máy gửi? | MAC đích là của máy đích |
| IP đích ở mạng khác? | MAC đích là của default gateway |
| Bản tin vừa qua router? | MAC đổi, IP giữ nguyên |
| Cần biết đích cuối cùng? | Đọc IP đích |
| Cần biết thiết bị kế tiếp? | Đọc MAC đích |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho sơ đồ hai LAN nối qua hai router, hỏi tôi MAC và IP của bản tin ở từng đoạn. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói IP đích đổi khi qua router, đối chiếu bảng ba đoạn ở Mục 4: IP không đổi.

**Câu 1.** Ở `PC-01`, tầng 3 thêm IP nguồn và IP đích vào segment. Đơn vị dữ liệu mới gọi là gì?
- A. frame
- B. packet
- C. bit
- D. data

**Câu 2.** Bản tin từ `PC-01` tới `PC-DN-01` vừa được `R-02` gửi vào LAN Đà Nẵng. MAC nguồn lúc này là của thiết bị nào?
- A. `PC-01`
- B. `R-01`
- C. `PC-DN-01`
- D. `R-02`

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- RFC 894, truyền IP datagram trên Ethernet: https://www.rfc-editor.org/rfc/rfc894

Tự học thêm: mở một gói tin bằng Wireshark, tìm phần Ethernet, IP và TCP.
