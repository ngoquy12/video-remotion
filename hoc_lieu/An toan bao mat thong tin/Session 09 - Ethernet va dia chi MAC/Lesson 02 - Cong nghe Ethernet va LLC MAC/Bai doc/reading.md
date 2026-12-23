# Công nghệ Ethernet và LLC/MAC

## 1. Bài toán: máy bàn cần dùng Wi-Fi

*Hình 1.1: Tầng Data Link chia thành LLC chung ở trên và MAC riêng cho từng công nghệ ở dưới; PC-03 thêm USB Wi-Fi là thêm một NIC*

Chị Lan chuyển `PC-03`, một máy bàn chỉ có card Ethernet, ra chỗ không có ổ mạng. Minh định kéo cáp dài qua lối đi, hoặc mua máy mới có Wi-Fi.

Chị Hạnh chỉ ra hai rủi ro: cáp qua lối đi dễ bị vấp, đứt giữa giờ chốt đơn; máy mới tốn tiền và mất một ngày cài phần mềm. Chị đưa Minh một chiếc USB Wi-Fi.

Để hiểu vì sao như vậy là đủ, Minh cần biết tầng 2 chia thế nào và NIC đảm nhận phần nào.

## 2. Khái niệm và cơ chế

### 2.1. Hai tầng con của tầng Data Link

Tầng 2 chia thành hai **tầng con** (sublayer), mỗi tầng con một nhóm việc.

| Tầng con | Vị trí | Việc chính |
|---|---|---|
| LLC (Logical Link Control, điều khiển liên kết logic) | Trên, giáp tầng 3 | Nhận packet từ tầng 3; ghi giao thức tầng 3 để máy nhận giao đúng chỗ |
| MAC (Media Access Control, điều khiển truy cập môi trường) | Dưới, giáp tầng 1 | Đóng frame, đánh địa chỉ, quyết định khi nào đưa frame ra môi trường |

- **Đánh địa chỉ**: tầng con MAC ghi MAC nguồn và MAC đích vào header frame.
- **Truy cập môi trường**: nhiều thiết bị dùng chung môi trường thì cần quy tắc ai được gửi lúc nào; mỗi loại môi trường có cách riêng.

### 2.2. Ethernet và các công nghệ dưới LLC

**Ethernet** là công nghệ mạng LAN có dây phổ biến nhất, theo chuẩn IEEE 802.3; nó quy định tầng con MAC và tầng 1 cho cáp. Mạng không dây dùng công nghệ khác, nhưng phía trên vẫn là cùng một LLC.

| Công nghệ | Tầng con MAC và tầng 1 | Ở Sao Biển |
|---|---|---|
| Ethernet | Cáp đồng hoặc cáp quang | `PC-01` nối cổng 1 của `SW-01` |
| WLAN (Wi-Fi, mạng LAN không dây) | Sóng vô tuyến | Laptop chị Lan nối `AP-01` |
| WPAN (mạng cá nhân, ví dụ Bluetooth) | Sóng tầm ngắn | Tai nghe nối laptop chị Lan |

- **LLC giống nhau**, phần MAC và tầng 1 khác nhau theo môi trường.
- **Tầng 3 không cần biết** bên dưới là cáp hay sóng: packet IPv4 của `PC-03` giữ nguyên dù đi qua Ethernet hay Wi-Fi.

### 2.3. NIC, địa chỉ MAC và switch

- **NIC** chứa tầng con MAC và tầng 1 của một công nghệ: card Ethernet có cổng cắm cáp, card Wi-Fi có ăng-ten.
- **Mỗi NIC có một địa chỉ MAC riêng**. Cấu trúc địa chỉ MAC học ở Lesson 03.
- **USB Wi-Fi là một NIC**: gắn vào máy bàn là thêm một card mạng, máy có thêm một địa chỉ MAC.

| `PC-03` | Số NIC | Địa chỉ MAC (hư cấu) |
|---|---|---|
| Trước khi gắn USB Wi-Fi | 1, Ethernet | `AA:00:00:00:00:03` |
| Sau khi gắn USB Wi-Fi | 2, thêm Wi-Fi | Thêm `AA:00:00:00:00:33` |

- **Switch** là thiết bị đại diện của tầng 2: đọc MAC đích trong header để chuyển frame ra đúng cổng, không cần mở packet. Chi tiết học ở Session 10.

### 2.4. Mô phỏng một packet qua LLC, MAC và NIC

Chọn tình huống, bấm Tiếp theo để xem packet của `PC-03` qua LLC, MAC, tầng 1 của card Ethernet hoặc USB Wi-Fi.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ lần lượt áp dụng mục 2.1 (LLC hay MAC), 2.2 (đổi công nghệ), 2.3 (NIC và switch).

### 3.1. Phân việc cho LLC hay MAC
Tóm tắt: Áp dụng mục 2.1: việc giáp tầng 3 thuộc LLC, việc giáp môi trường thuộc MAC.

Yêu cầu bài toán: `PC-03` gửi packet IPv4 tới `SRV-01` qua cáp. Mỗi việc dưới đây thuộc tầng con nào?

| Việc | Tầng con |
|---|---|
| Ghi frame này chở packet IPv4 | LLC |
| Ghi MAC nguồn, MAC đích vào header | MAC |
| Chờ tới lúc được phép đưa frame ra cáp | MAC |
| Ở `SRV-01`: giao packet cho phần xử lý IPv4 | LLC |

### 3.2. Chuyển PC-03 từ cáp sang Wi-Fi
Tóm tắt: Áp dụng mục 2.2: đổi công nghệ chỉ đổi phần MAC và tầng 1.

Yêu cầu bài toán: `PC-03` thôi dùng cáp nối cổng 3 của `SW-01`, chuyển sang USB Wi-Fi nối `AP-01`. Phần nào đổi, phần nào giữ?

| Phần | Dùng cáp | Dùng USB Wi-Fi |
|---|---|---|
| Giao thức tầng 3 | IPv4 | IPv4, giữ nguyên |
| LLC | Như nhau | Như nhau |
| Tầng con MAC | Ethernet | Wi-Fi |
| MAC nguồn | `AA:00:00:00:00:03` | `AA:00:00:00:00:33` |
| Tầng 1 | Tín hiệu điện | Sóng điện từ |

### 3.3. Đếm NIC và chọn thiết bị tầng 2
Tóm tắt: Áp dụng mục 2.3: mỗi NIC một MAC; switch đọc MAC đích để chuyển frame.

Yêu cầu bài toán: Đếm NIC và địa chỉ MAC của ba máy, rồi cho biết thiết bị nào chuyển frame giữa `PC-01` và `SRV-01`.

| Máy | NIC | Số MAC |
|---|---|---|
| `PC-01`, máy bàn | Ethernet | 1 |
| Laptop chị Lan | Ethernet và Wi-Fi gắn sẵn | 2 |
| `PC-03` có USB Wi-Fi | Ethernet và USB Wi-Fi | 2 |

Frame từ `PC-01` tới `SRV-01` đi qua `SW-01`: switch đọc MAC đích của `SRV-01` và chuyển ra cổng 10.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: gắn USB Wi-Fi rồi vẫn khai MAC cũ

**Tình huống:** `AP-01` chỉ cho các MAC trong danh sách vào mạng; Minh gắn USB Wi-Fi cho `PC-03` rồi thêm vào danh sách MAC ghi trên nhãn card Ethernet.

**Chạy thử:** `PC-03` xin vào mạng Wi-Fi của `AP-01`.

| Bước | Việc xảy ra | MAC liên quan | Kết quả |
|---|---|---|---|
| 1 | USB Wi-Fi gửi yêu cầu kết nối | MAC nguồn `AA:00:00:00:00:33` | Yêu cầu tới `AP-01` |
| 2 | `AP-01` so MAC nguồn với danh sách | Danh sách chỉ có `AA:00:00:00:00:03` | Không khớp |
| 3 | `AP-01` từ chối | Không có | `PC-03` không vào được Wi-Fi |

**Vì sao:** theo mục 2.3, mỗi NIC có MAC riêng; frame đi qua NIC nào mang MAC của NIC đó. MAC `...:03` thuộc card Ethernet, không xuất hiện trên frame Wi-Fi.

**Cách sửa:** mỗi khi gắn thêm card mạng, đọc MAC của đúng card đó (cách xem học ở Lesson 03) và khai MAC này vào danh sách của `AP-01`.

### Bảng quyết định

| Câu hỏi | Trả lời |
|---|---|
| Việc giáp tầng 3, ghi giao thức tầng 3? | LLC |
| Ghi địa chỉ MAC, đưa frame ra môi trường? | MAC |
| Frame đi qua NIC nào? | MAC nguồn là MAC của NIC đó |
| Thiết bị chuyển frame theo MAC đích? | Switch |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Liệt kê 6 việc của tầng Data Link và hỏi tôi mỗi việc thuộc LLC hay MAC. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói gắn USB Wi-Fi không đổi số địa chỉ MAC của máy, đối chiếu bảng `PC-03` ở mục 2.3: từ một thành hai.

**Câu 1.** Tầng con nào của tầng Data Link nằm phía trên, giao tiếp với tầng 3?
- A. LLC
- B. MAC
- C. Physical
- D. Network Access

**Câu 2.** Máy bàn chỉ có card Ethernet, nay gắn thêm USB Wi-Fi. Điều gì thay đổi?
- A. Card Ethernet đổi sang MAC mới
- B. Máy có thêm một tầng LLC thứ hai thay cho tầng 3
- C. Giao thức tầng 3 đổi từ IPv4 sang giao thức khác
- D. Máy có thêm một NIC và một địa chỉ MAC

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- IEEE 802.3 Ethernet Working Group: https://www.ieee802.org/3/

Tự học thêm: đếm xem điện thoại hoặc laptop của mình có mấy NIC (cổng mạng có dây, Wi-Fi).
