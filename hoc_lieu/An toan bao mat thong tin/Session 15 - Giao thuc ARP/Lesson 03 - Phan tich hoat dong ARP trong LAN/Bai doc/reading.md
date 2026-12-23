# Phân tích hoạt động ARP trong LAN

## 1. Bài toán: dòng ARP không bao giờ xuất hiện

*Hình 1.1: Gửi trong mạng thì PC-01 hỏi MAC của PC-02; gửi tới SRV-01 ở mạng khác thì hỏi MAC của R-01*

Chị Lan báo `PC-01` mở được thư mục chung trên `PC-02` nhưng trang `tour.saobien.example` lúc vào được lúc không. Minh không thấy dòng nào của `SRV-01` (`10.20.2.200`) trong bảng ARP của `PC-01`, liền định thêm tay một dòng.

Chị Hạnh ngăn lại vì hai rủi ro: dòng thêm tay làm bảng ARP lẫn dữ liệu sai; lỗi thật vẫn nằm đó trong giờ chốt đơn, khách phải chờ.

Minh cần lần theo từng bước `PC-01` làm, từ lúc có IP đích tới khi đóng xong frame.

## 2. Khái niệm và cơ chế

### 2.1. Có IP đích, xét cùng mạng hay khác mạng

Frame cần đủ IP nguồn, IP đích, MAC nguồn, MAC đích. ARP (Address Resolution Protocol, giao thức phân giải địa chỉ) tìm phần còn thiếu: MAC đích.

- **IP đích** đến từ người dùng gõ (`ping 10.20.0.22`) hoặc từ DNS (dịch vụ phân giải tên miền): `tour.saobien.example` ra `10.20.2.200`.
- **Cùng hay khác mạng**: `PC-01` lấy IP đích AND với mask của mình (`255.255.254.0`, mạng HN-NV `10.20.0.0/23`) rồi so với mạng của mình.
- **IP cần hỏi MAC**: cùng mạng thì là chính IP đích; khác mạng thì là IP của default gateway (cổng mặc định) `10.20.0.1` của `R-01`.

| IP đích | Phần mạng (/23) | Kết luận | IP cần hỏi MAC |
|---|---|---|---|
| `10.20.0.22` (`PC-02`) | `10.20.0.0` | Cùng mạng | `10.20.0.22` |
| `10.20.2.200` (`SRV-01`) | `10.20.2.0` | Khác mạng | `10.20.0.1` |

### 2.2. Tra ARP cache, gửi request, nhận reply

- **Tra ARP cache** (bảng IP – MAC trên RAM): có dòng của IP cần hỏi thì dùng ngay.
- **ARP request**: chưa có thì `PC-01` hỏi "ai có IP này" với MAC đích `FF:FF:FF:FF:FF:FF` (broadcast); `SW-01` chuyển ra mọi cổng trừ cổng vào.
- **ARP reply**: chỉ máy có IP được hỏi trả lời, unicast về MAC của `PC-01` đọc trong request. Hai bên ghi dòng của nhau vào cache.

Vì sao request không thể là unicast:

| Câu hỏi | Trả lời |
|---|---|
| Gửi unicast cần | MAC đích của máy nhận |
| `PC-01` đang thiếu | Chính MAC đó |
| Nên phải gửi | Broadcast, máy không đúng IP bỏ qua |
| Broadcast tới | Chỉ trong LAN, `R-01` không chuyển sang mạng khác |

### 2.3. Đóng gói frame cho hai trường hợp

Có MAC rồi, `PC-01` hoàn tất đóng gói (encapsulation):

| Trường | Tới `PC-02` | Tới `SRV-01` |
|---|---|---|
| IP nguồn | `10.20.0.21` | `10.20.0.21` |
| IP đích | `10.20.0.22` | `10.20.2.200` |
| MAC nguồn | `AA:00:00:00:00:01` | `AA:00:00:00:00:01` |
| MAC đích | `AA:00:00:00:00:02` | `AA:00:00:00:00:F1` (`R-01`) |

- **IP đích** giữ nguyên tới máy cuối; **MAC đích** chỉ có nghĩa trong một LAN.
- **Ở `R-01`**: router chọn cổng `g0/2` (mạng HN-SRV) theo bảng định tuyến, tự làm lại các bước ARP ở mạng đó rồi đóng frame mới tới `SRV-01`.

### 2.4. Mô phỏng ARP trong LAN Hà Nội

Chọn tình huống, bấm Tiếp theo để xem request tới thiết bị nào, ai trả lời và frame mang MAC đích nào, khi cache trống và khi đã có MAC của `R-01`.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: xét cùng hay khác mạng (2.1), đọc cache (2.2), điền địa chỉ frame (2.3).

### 3.1. Chọn IP cần hỏi MAC
Tóm tắt: Áp dụng mục 2.1: so phần mạng của IP đích với mạng 10.20.0.0/23 của PC-01.

Yêu cầu bài toán: `PC-01` (`10.20.0.21`, mask `255.255.254.0`, gateway `10.20.0.1`) gửi tới hai địa chỉ dưới. Mỗi lần nó hỏi MAC của IP nào?

| IP đích | Phần mạng (/23) | Kết luận | IP cần hỏi MAC |
|---|---|---|---|
| `10.20.1.50`, một máy HN-NV | `10.20.0.0` | Cùng mạng | `10.20.1.50` |
| `10.20.2.21` (`PC-DN-01`) | `10.20.2.0` | Khác mạng | `10.20.0.1` |

Mask /23 gộp `10.20.0.x` và `10.20.1.x` vào cùng một mạng.

### 3.2. Đọc ARP cache trước khi gửi
Tóm tắt: Áp dụng mục 2.2: chỉ gửi request khi IP cần hỏi chưa có trong cache.

Yêu cầu bài toán: Cache của `PC-01` như dưới (Windows viết MAC chữ thường). Việc nào làm `PC-01` gửi ARP request?

<!-- static title="Kết quả arp -a trên PC-01 (minh họa, đã rút gọn)" -->
```text
Interface: 10.20.0.21 --- 0x7
  Internet Address      Physical Address      Type
  10.20.0.1             aa-00-00-00-00-f1     dynamic
```

| Việc | IP cần hỏi MAC | Gửi request? |
|---|---|---|
| `ping 10.20.0.22` | `10.20.0.22` | Có, chưa có trong cache |
| Mở `tour.saobien.example` | `10.20.0.1` | Không |
| Gửi tệp cho `PC-DN-01` | `10.20.0.1` | Không |

### 3.3. Điền địa chỉ cho frame tới Đà Nẵng
Tóm tắt: Áp dụng mục 2.3: khác mạng thì IP đích là máy cuối, MAC đích là R-01.

Yêu cầu bài toán: `PC-01` (`10.20.0.21`, MAC `AA:00:00:00:00:01`) gửi tới `PC-DN-01` (`10.20.2.21`); `R-01` có MAC `AA:00:00:00:00:F1`. Điền địa chỉ frame rời `PC-01`.

<!-- static title="Frame từ PC-01 gửi PC-DN-01, chặng đầu (minh họa)" -->
```text
MAC đích AA:00:00:00:00:F1 | MAC nguồn AA:00:00:00:00:01
IP nguồn 10.20.0.21        | IP đích 10.20.2.21
```

Ở chặng cuối, `R-02` đóng frame mới với MAC đích của `PC-DN-01`; IP đích vẫn là `10.20.2.21`.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: tìm dòng của máy ở mạng khác trong bảng ARP

**Tình huống:** không thấy `10.20.2.200` trong bảng ARP của `PC-01`, Minh định thêm tay một dòng cho `SRV-01`.

**Chạy thử:** chị Lan mở trang tour trên `PC-01`.

| Bước | `PC-01` làm | Bảng ARP |
|---|---|---|
| 1. DNS trả `10.20.2.200` | Phần mạng `10.20.2.0`, khác mạng | Không đổi |
| 2. Chọn IP cần hỏi | `10.20.0.1` | Không đổi |
| 3. Tra cache | Có `10.20.0.1` | Có dòng `aa-00-00-00-00-f1` |
| 4. Đóng frame | MAC đích của `R-01` | Không cần dòng `10.20.2.200` |

**Vì sao:** theo mục 2.1, đích khác mạng thì hỏi MAC gateway; theo mục 2.2, request không ra khỏi LAN nên `PC-01` không học MAC của `SRV-01`.

**Cách sửa:** không thêm dòng; kiểm tra dòng `10.20.0.1` đúng MAC, rồi `ping 10.20.0.1` và `ping 10.20.2.200` để xét chặng sau `R-01`.

### Bảng quyết định

| Tình huống của `PC-01` | Việc làm tiếp |
|---|---|
| Cùng mạng, MAC đã có | Đóng frame ngay |
| Cùng mạng, chưa có MAC | Broadcast request hỏi IP đích |
| Khác mạng, MAC gateway đã có | Đóng frame với MAC của `R-01` |
| Khác mạng, chưa có MAC gateway | Broadcast request hỏi `10.20.0.1` |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi IP, mask của một máy và vài IP đích, hỏi tôi máy đó hỏi MAC của IP nào. Không đưa đáp án trước khi tôi trả lời."
- Kiểm chứng: nếu AI nói `PC-01` gửi request hỏi MAC của `10.20.2.200`, đối chiếu bảng bốn bước ở Mục 4.

**Câu 1.** `PC-01` mở `tour.saobien.example` (`10.20.2.200`). Frame rời `PC-01` mang MAC đích nào?
- A. MAC của `SRV-01`
- B. `FF:FF:FF:FF:FF:FF`
- C. `AA:00:00:00:00:F1` của `R-01`
- D. MAC của chính `PC-01`

**Câu 2.** Vì sao ARP request phải gửi broadcast?
- A. Vì broadcast đi nhanh hơn unicast
- B. Vì `PC-01` chưa biết MAC đích để ghi vào frame unicast
- C. Vì switch chặn mọi frame unicast
- D. Vì broadcast được router chuyển sang mạng khác

Tài liệu tham khảo
- RFC 826, giao thức ARP: https://www.rfc-editor.org/rfc/rfc826
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: chạy `arp -a`, `ping` một máy cùng mạng, chạy lại `arp -a` và so sánh.
