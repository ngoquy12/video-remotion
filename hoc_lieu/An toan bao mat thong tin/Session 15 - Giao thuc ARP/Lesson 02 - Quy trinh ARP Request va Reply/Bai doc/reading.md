# Quy trình ARP Request và Reply

## 1. Bài toán: frame gửi tới mọi máy lúc đầu giờ

*Hình 1.1: PC-01 gửi ARP request tới mọi máy trong LAN; chỉ PC-02 trả lời bằng ARP reply gửi riêng cho PC-01*

Đầu giờ, Minh thấy `PC-01` gửi frame có MAC đích `FF:FF:FF:FF:FF:FF` tới mọi máy. Minh nghi máy nhiễm mã độc và định chặn mọi frame broadcast.

Chị Hạnh ngăn lại vì hai rủi ro. Chặn hết broadcast thì các máy không hỏi được MAC của nhau, cả phòng mất kết nối giữa giờ đặt tour. Không hiểu broadcast bình thường thì cũng không nhận ra bất thường thật.

Minh cần hiểu từng bước ARP hỏi và trả lời.

## 2. Khái niệm và cơ chế

### 2.1. ARP request: hỏi cả LAN

Khi ARP cache chưa có MAC của IP đích, máy gửi **ARP request** (yêu cầu ARP). Chưa biết MAC đích thì không gửi riêng được, nên request là **broadcast**: MAC đích `FF:FF:FF:FF:FF:FF`, mọi máy trong LAN đều nhận.

| Phần | Trường | `PC-01` hỏi MAC của `10.20.0.22` |
|---|---|---|
| Frame | MAC đích | `FF:FF:FF:FF:FF:FF` (broadcast) |
| Frame | MAC nguồn, Type | `AA:00:00:00:00:01`, `0x0806` (ARP) |
| Bản tin ARP | Loại | Request |
| Bản tin ARP | IP và MAC bên gửi | `10.20.0.21`, `AA:00:00:00:00:01` |
| Bản tin ARP | IP cần tìm | `10.20.0.22` |
| Bản tin ARP | MAC cần tìm | Chưa biết, để toàn số 0 |

- **Ai trả lời**: chỉ máy có IP được hỏi, ở đây `PC-02`. `PC-03` (`10.20.0.23`) và `R-01` không trả lời.
- **Phạm vi**: broadcast dừng ở router, nên ARP chỉ hỏi được máy cùng LAN.

### 2.2. ARP reply: trả lời riêng, hai bên cùng ghi cache

`PC-02` gửi **ARP reply** (trả lời ARP) chứa MAC của nó. Request đã cho biết MAC của `PC-01`, nên reply là **unicast**: gửi riêng tới `AA:00:00:00:00:01`.

| ARP cache | Trước | Sau request | Sau reply |
|---|---|---|---|
| Của `PC-01` | Trống | Trống | `10.20.0.22` – `AA:00:00:00:00:02` |
| Của `PC-02` | Trống | `10.20.0.21` – `AA:00:00:00:00:01` | Không đổi |
| Của `PC-03` | Trống | Không thêm dòng | Không đổi |

- **Bên được hỏi ghi trước**: `PC-02` ghi IP và MAC của `PC-01` từ request, vì sắp phải trả lời.
- **Bên hỏi ghi sau**: `PC-01` ghi MAC của `PC-02` lấy từ reply, rồi đóng frame dữ liệu với MAC đích đó. Lần sau cả hai khỏi hỏi cho tới khi mục hết thời gian sống.
- Dạng ARP máy tự gửi để thông báo địa chỉ của chính nó gọi là **gratuitous ARP**; bài này không đi sâu.

### 2.3. Đích khác mạng: hỏi MAC của gateway

`PC-01` thuộc HN-NV `10.20.0.0/23`; `SRV-01` (`10.20.2.200`) thuộc HN-SRV `10.20.2.192/27`, sau `R-01`. Hỏi MAC của `10.20.2.200` trong HN-NV thì không máy nào trả lời.

| Đích | Cùng mạng HN-NV? | ARP hỏi IP nào | MAC đích của frame |
|---|---|---|---|
| `PC-02` `10.20.0.22` | Có | `10.20.0.22` | `AA:00:00:00:00:02` |
| `SRV-01` `10.20.2.200` | Không | `10.20.0.1` (gateway) | `AA:00:00:00:00:F1` |

- **Default gateway** (cổng mặc định): địa chỉ router trong LAN, nơi máy gửi gói tin ra mạng khác; với HN-NV là `10.20.0.1` của `R-01`.
- **IP đích không đổi**: packet vẫn mang `10.20.2.200`; chỉ MAC đích của frame là MAC của `R-01`.
- **Ở nhà**, default gateway là thiết bị nhà mạng lắp.

### 2.4. Mô phỏng PC-01 gửi tới PC-02 khi cache trống

Chọn tình huống rồi bấm Tiếp theo để xem từng bước request, reply và ARP cache hai bên, lần gửi sau không cần hỏi, và khi đích là `SRV-01`.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: điền ARP request (2.1), ARP cache sau một lượt hỏi đáp (2.2), chọn IP cần hỏi (2.3).

### 3.1. Điền frame ARP request của PC-02
Tóm tắt: Áp dụng mục 2.1: request là broadcast, mang IP và MAC bên gửi.

Yêu cầu bài toán: `PC-02` (`10.20.0.22`, MAC `AA:00:00:00:00:02`) cần MAC của cổng LAN `R-01` (`10.20.0.1`). Điền các trường của request.

| Trường | Giá trị |
|---|---|
| MAC đích của frame | `FF:FF:FF:FF:FF:FF` |
| MAC nguồn của frame, Type | `AA:00:00:00:00:02`, `0x0806` |
| IP cần tìm | `10.20.0.1` |
| Máy trả lời | Chỉ `R-01`, reply unicast tới `PC-02` |

### 3.2. ARP cache sau một lượt hỏi và trả lời
Tóm tắt: Áp dụng mục 2.2: bên được hỏi ghi từ request, bên hỏi ghi từ reply.

Yêu cầu bài toán: Mọi ARP cache đều trống. `PC-03` (`10.20.0.23`, MAC `...:03`) hỏi MAC của `PC-01` (`10.20.0.21`, MAC `...:01`). Ai ghi gì?

| Máy | Nhận gì | Ghi vào ARP cache |
|---|---|---|
| `PC-01` | Request, đúng IP của mình | `10.20.0.23` – `...:03` |
| `PC-02` | Request, không phải IP của mình | Không ghi |
| `PC-03` | Reply unicast từ `PC-01` | `10.20.0.21` – `...:01` |

### 3.3. Chọn IP cần hỏi theo đích
Tóm tắt: Áp dụng mục 2.3: đích khác mạng thì hỏi MAC của default gateway.

Yêu cầu bài toán: `PC-01` (mạng `10.20.0.0/23`, gateway `10.20.0.1`) gửi tới ba đích. ARP hỏi IP nào?

| Đích | Cùng mạng? | ARP hỏi |
|---|---|---|
| `10.20.1.200` | Có, `/23` tới `10.20.1.255` | `10.20.1.200` |
| `SRV-01` `10.20.2.200` | Không | `10.20.0.1` |
| Website `198.51.100.40` | Không | `10.20.0.1` |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: tìm IP của SRV-01 trong ARP cache của PC-01

**Tình huống:** Chị Lan vừa mở trang trên `SRV-01`; Minh chạy `arp -a` trên `PC-01`, không thấy `10.20.2.200`, liền báo "ARP hỏng".

**Chạy thử:** lần theo các bước của `PC-01`.

| Bước | `PC-01` làm gì | ARP cache |
|---|---|---|
| 1. | Thấy `10.20.2.200` khác mạng | Trống |
| 2. | Request hỏi `10.20.0.1` | Trống |
| 3. | Nhận reply của `R-01` | `10.20.0.1` – `...:F1` |

**Vì sao:** theo mục 2.3, đích khác mạng thì ARP hỏi MAC của default gateway, nên cache không có dòng `10.20.2.200` là đúng.

**Cách sửa:** đích khác mạng thì tìm dòng của gateway `10.20.0.1`.

### Bảng quyết định

| Câu hỏi | Trả lời |
|---|---|
| Cache đã có MAC cần dùng? | Dùng ngay, không gửi request |
| Chưa có, đích cùng mạng? | Request broadcast hỏi IP đích |
| Chưa có, đích khác mạng? | Request broadcast hỏi IP của default gateway |
| Ai trả lời, gửi thế nào? | Chỉ máy có IP được hỏi, reply unicast |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi MAC đích của ARP request, ARP reply và ARP cache hai bên trong một tình huống hai máy. Chỉ nhận xét sau khi tôi trả lời."
- Kiểm chứng: nếu AI nói ARP reply là broadcast, đối chiếu bảng ở mục 2.2: `PC-03` không ghi gì.

**Câu 1.** `PC-01` gửi ARP request hỏi MAC của `10.20.0.22`. Frame này có MAC đích nào?
- A. `AA:00:00:00:00:02`
- B. `AA:00:00:00:00:F1`
- C. `00:00:00:00:00:00`
- D. `FF:FF:FF:FF:FF:FF`

**Câu 2.** `PC-01` gửi dữ liệu tới `SRV-01` (`10.20.2.200`) khi ARP cache trống. Request đầu tiên hỏi MAC của IP nào?
- A. `10.20.2.200`
- B. `10.20.0.1`
- C. `10.20.2.193`
- D. `10.20.0.22`

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- RFC 826, giao thức ARP: https://www.rfc-editor.org/rfc/rfc826

Tự học thêm: bắt gói bằng Wireshark với bộ lọc `arp`, đọc MAC đích của một cặp request và reply.
