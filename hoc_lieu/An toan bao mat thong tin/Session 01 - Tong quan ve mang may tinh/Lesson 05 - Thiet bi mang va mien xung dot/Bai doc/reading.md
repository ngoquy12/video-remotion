# Thiết bị mạng và miền xung đột

## 1. Bài toán: chiếc Hub cũ trong kho

*Hình 1.1: Cùng một lần gửi từ PC-01 tới SRV-01, Hub lặp ra mọi cổng còn Switch chỉ chuyển ra cổng đích*

Minh tìm thấy một chiếc Hub cũ trong kho và định dùng nó thay `SW-01` cho phòng kinh doanh để đỡ tốn tiền.

Chị Hạnh ngăn lại vì hai rủi ro. Khi nhiều máy cùng gửi, tín hiệu va chạm và phải gửi lại, trang đặt tour chậm đúng giờ chốt đơn. Dữ liệu chị Lan gửi cho `SRV-01` cũng tới mọi máy khác trong phòng.

Để hiểu vì sao, Minh cần biết từng loại thiết bị mạng xử lý dữ liệu thế nào.

## 2. Khái niệm và cơ chế

### 2.1. Hub và collision domain

Hub (bộ lặp nhiều cổng) là thiết bị lặp tín hiệu ở lớp vật lý: nhận tín hiệu ở một cổng rồi lặp ra các cổng còn lại, không đọc địa chỉ nào.

- **Collision domain** (miền xung đột) là phần mạng mà ở đó hai thiết bị gửi cùng lúc thì tín hiệu va chạm nhau.
- **Mọi cổng của Hub** chia sẻ cùng một collision domain.

| Việc xảy ra trên Hub | Kết quả |
|---|---|
| `PC-01` gửi cho `SRV-01` | Mọi máy nối vào Hub đều nhận tín hiệu |
| `PC-01` và `PC-02` gửi cùng lúc | Va chạm, cả hai phải gửi lại |

### 2.2. Switch và bảng MAC

Switch (bộ chuyển mạch) Ethernet đọc được frame (khung dữ liệu Ethernet). Mỗi frame ghi địa chỉ MAC nguồn và địa chỉ MAC đích; địa chỉ MAC là địa chỉ gắn với cổng mạng của từng thiết bị.

- **Học**: khi frame đi vào một cổng, switch ghi địa chỉ MAC nguồn cùng số cổng đó vào bảng MAC (MAC address table).
- **Chuyển tiếp**: switch tra địa chỉ MAC đích trong bảng và chỉ gửi frame ra cổng tương ứng. Nếu chưa có trong bảng, switch gửi ra các cổng còn lại.

| Địa chỉ MAC | Cổng của `SW-01` | Thiết bị |
|---|---|---|
| `AA:00:00:00:00:01` | 1 | `PC-01` |
| `AA:00:00:00:00:10` | 10 | `SRV-01` |

- **Mỗi cổng switch** là một collision domain riêng.
- **Full-duplex** (song công toàn phần) là kiểu kết nối cho hai đầu gửi và nhận đồng thời. Kết nối full-duplex không phát sinh va chạm như trên Hub.
- **Bộ đệm** (buffer) giữ tạm frame khi các cổng chênh lệch tốc độ hoặc một cổng bị nghẽn. Có bộ đệm không có nghĩa là mọi cổng đều bật flow control (điều khiển luồng).

### 2.3. Router, Access Point và gateway gia đình

| Thiết bị | Việc làm | Ở Sao Biển |
|---|---|---|
| Router (bộ định tuyến) | Chuyển tiếp gói tin giữa các mạng IP theo bảng định tuyến | `R-01`, nối văn phòng với mạng ngoài |
| Access Point (điểm truy cập) | Cung cấp kết nối Wi-Fi vào mạng | `AP-01`, cho laptop và điện thoại |

- **Gói tin** (packet) là đơn vị dữ liệu mang địa chỉ IP nguồn và đích.
- **Bảng định tuyến** cho router biết muốn tới một mạng thì gửi gói tin theo hướng nào.
- **Gateway gia đình** là một thiết bị có thể tích hợp modem hoặc ONT, router, switch, firewall cơ bản và Wi-Fi Access Point.

### 2.4. Mô phỏng Hub và Switch chuyển dữ liệu

Chọn tình huống rồi bấm Tiếp theo để xem tín hiệu từ `PC-01` tới những cổng nào và bảng MAC của switch thay đổi ra sao sau từng frame.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt ba ý của Mục 2: đếm collision domain (2.1), đọc bảng MAC (2.2), chọn thiết bị theo việc cần làm (2.3).

### 3.1. Đếm collision domain
Tóm tắt: Áp dụng mục 2.1: cùng bốn máy, Hub cho một collision domain, Switch cho bốn.

Yêu cầu bài toán: Bốn máy `PC-01`, `PC-02`, `PC-03`, `SRV-01` nối vào cùng một thiết bị. Đếm số collision domain.

| Phương án | Số collision domain | Lý do |
|---|---|---|
| Nối vào Hub của Minh | 1 | Mọi cổng Hub chia sẻ chung |
| Nối vào `SW-01` | 4 | Mỗi cổng switch là một miền riêng |

### 3.2. Đọc bảng MAC của SW-01
Tóm tắt: Áp dụng mục 2.2: tra địa chỉ MAC đích trong bảng để biết frame ra cổng nào.

Yêu cầu bài toán: Bảng MAC của `SW-01` đang có ba dòng dưới đây. Xác định cổng ra của hai frame do `PC-01` gửi.

<!-- static title="Bảng MAC của SW-01 tại thời điểm xét" -->
```text
Địa chỉ MAC          Cổng
AA:00:00:00:00:01    1
AA:00:00:00:00:02    2
AA:00:00:00:00:10    10
```

| Frame từ `PC-01` | MAC đích | Cổng ra |
|---|---|---|
| Gửi `SRV-01` | `AA:00:00:00:00:10`, có trong bảng | Chỉ cổng 10 |
| Gửi `PC-03` | `AA:00:00:00:00:03`, chưa có | Các cổng còn lại, trừ cổng 1 |

Khi `PC-03` trả lời, switch học thêm dòng `AA:00:00:00:00:03` ở cổng 3.

### 3.3. Chọn thiết bị cho từng việc
Tóm tắt: Áp dụng mục 2.3: mỗi việc ở văn phòng ứng với một loại thiết bị.

Yêu cầu bài toán: Ghép ba việc ở Sao Biển và một việc ở nhà chị Lan với thiết bị phù hợp.

| Việc cần làm | Thiết bị |
|---|---|
| `PC-01` gửi frame cho `SRV-01` trong văn phòng | Switch `SW-01` |
| Gói tin từ văn phòng đi ra mạng ngoài | Router `R-01`, nối ở cổng 24 của `SW-01` |
| Laptop của chị Lan vào mạng bằng Wi-Fi | Access Point `AP-01` |
| Nhà chị Lan chỉ có một hộp do nhà mạng lắp | Gateway gia đình tích hợp |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: thấy frame ra mọi cổng thì kết luận switch chạy như Hub

**Tình huống:** `SW-01` vừa bật nguồn, Minh thấy frame đầu tiên của `PC-01` gửi `SRV-01` xuất hiện ở cả cổng 2, 3 và 24, liền báo "switch hỏng".

**Chạy thử:** theo dõi ba frame đầu tiên.

| Frame | Bảng MAC sau khi học | Cổng ra |
|---|---|---|
| 1. `PC-01` gửi `SRV-01` | Thêm `AA:00:00:00:00:01`, cổng 1 | Các cổng còn lại |
| 2. `SRV-01` trả lời `PC-01` | Thêm `AA:00:00:00:00:10`, cổng 10 | Chỉ cổng 1 |
| 3. `PC-01` gửi `SRV-01` | Không đổi | Chỉ cổng 10 |

**Vì sao:** theo mục 2.2, switch học từ địa chỉ MAC nguồn. Ở frame 1 bảng còn trống, switch chưa biết `SRV-01` nằm ở cổng nào nên gửi ra các cổng còn lại.

**Cách sửa:** không kết luận từ một frame; xem tiếp tới frame 3, dữ liệu chỉ ra cổng 10.

### Bảng quyết định

| Câu hỏi | Thiết bị |
|---|---|
| Nối nhiều máy bằng cáp trong một văn phòng? | Switch, không dùng Hub |
| Chuyển gói tin sang một mạng IP khác? | Router |
| Cho thiết bị vào mạng bằng Wi-Fi? | Access Point |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi 5 câu về cách Hub và Switch chuyển dữ liệu. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói switch luôn gửi frame ra mọi cổng, đối chiếu với bảng ba frame ở Mục 4: frame 3 chỉ ra cổng 10.

**Câu 1.** Bốn máy nối vào Hub. `PC-01` gửi dữ liệu cho `SRV-01`. Những máy nào nhận được tín hiệu?
- A. Chỉ `SRV-01`, vì Hub đọc địa chỉ MAC đích
- B. Cả ba máy còn lại, vì Hub lặp tín hiệu ra mọi cổng
- C. Chỉ `SRV-01`, vì mỗi cổng Hub là một collision domain
- D. Không máy nào, vì Hub giữ tín hiệu trong bộ đệm

**Câu 2.** Một gói tin từ `PC-01` cần đi từ mạng văn phòng ra mạng ngoài. Thiết bị nào chuyển tiếp gói tin giữa hai mạng IP này?
- A. `SW-01`, dựa vào bảng MAC
- B. `AP-01`, dựa vào sóng Wi-Fi
- C. Hub, bằng cách lặp tín hiệu
- D. `R-01`, dựa vào bảng định tuyến

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: xem thiết bị mạng ở nhà đang làm mấy vai trò.
