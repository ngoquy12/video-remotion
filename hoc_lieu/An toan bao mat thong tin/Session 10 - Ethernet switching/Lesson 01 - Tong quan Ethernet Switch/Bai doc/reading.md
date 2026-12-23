# Tổng quan Ethernet Switch

## 1. Bài toán: bốn máy mới cần chỗ cắm

*Hình 1.1: Mặt trước SW-01 với 24 cổng FastEthernet và 2 cổng uplink; mỗi thiết bị cắm vào một cổng theo sơ đồ*

Minh phải nối bốn máy mới `PC-05` đến `PC-08` vào `SW-01` và chừa chỗ cho một switch nhỏ sắp lắp ở phòng họp.

Cắm tùy tiện gây hai rủi ro. Đường nối phòng họp rơi vào cổng chậm thì cả phòng chia nhau 100 Mbps, họp trực tuyến bị giật. Không ghi cổng nào nối máy nào thì khi `PC-07` mất mạng, Minh phải lần từng sợi cáp.

Minh cần hiểu `SW-01` có những cổng gì và làm gì với dữ liệu đi qua nó.

## 2. Khái niệm và cơ chế

### 2.1. Cisco Catalyst 2960 và tên cổng

`SW-01` là một switch Cisco Catalyst 2960. Switch Ethernet (bộ chuyển mạch Ethernet) là thiết bị trung gian ở tầng 2 (Data Link): nó nhận frame và chuyển frame giữa các thiết bị trong cùng LAN.

| Loại cổng | Số lượng | Tốc độ | Tên trong Cisco IOS |
|---|---|---|---|
| FastEthernet | 24 | 100 Mbps | `Fa0/1` đến `Fa0/24` |
| Uplink Gigabit Ethernet | 2 | 1000 Mbps | `Gi0/1`, `Gi0/2` |

- **FastEthernet** là chuẩn Ethernet 100 Mbps; trên `SW-01` dành cho thiết bị đầu cuối như máy tính, máy in.
- **Uplink** (cổng đường lên) là cổng tốc độ cao nối tới thiết bị gom lưu lượng nhiều máy, ví dụ một switch khác.
- **Tên cổng** gồm loại cổng viết tắt và hai con số: `Fa0/7` là cổng FastEthernet, khối cổng 0, cổng số 7. Lệnh Cisco IOS gọi cổng theo tên này.

### 2.2. Vai trò của SW-01 trong LAN Sao Biển

Mọi thiết bị có dây của văn phòng cắm vào `SW-01`, nên `SW-01` là điểm trung tâm của LAN. Frame giữa hai máy trong văn phòng chỉ đi qua `SW-01`; dữ liệu ra mạng ngoài đi qua `SW-01` tới `R-01` ở cổng `Fa0/24`.

| Cổng | Thiết bị |
|---|---|
| `Fa0/1` đến `Fa0/3` | `PC-01` đến `PC-03` |
| `Fa0/5` đến `Fa0/8` | `PC-05` đến `PC-08` (máy mới) |
| `Fa0/10` | `SRV-01` |
| `Fa0/12` | `PRN-01` |
| `Fa0/24` | `R-01`, đường ra mạng ngoài |
| `Gi0/1` | Switch phòng họp |

- **Sơ đồ cổng** (port map) ghi cổng nào nối thiết bị nào, để khi một máy mất mạng biết ngay cần kiểm tra cổng nào.
- **Khác Hub**: Hub (Session 01, Lesson 05) lặp tín hiệu ra mọi cổng, còn switch đọc địa chỉ MAC trong frame để chọn cổng ra.

### 2.3. Ba việc chính của switch

Với mỗi frame đi vào, switch làm ba việc dựa trên bảng MAC (bảng ghi MAC nào nằm ở cổng nào); chi tiết ở Lesson 02 và 03.

| Việc | Switch làm gì | Ví dụ trên `SW-01` |
|---|---|---|
| Học (learning) | Ghi MAC nguồn của frame cùng cổng frame đi vào | `PC-05` gửi frame, bảng thêm `AA:00:00:00:00:05` ở `Fa0/5` |
| Chuyển (forwarding) | Tra MAC đích, gửi frame ra cổng ghi trong bảng | Frame tới `PRN-01` chỉ ra `Fa0/12` |
| Lọc (filtering) | Không gửi frame đi khi MAC đích nằm ở chính cổng frame vừa vào | Frame giữa hai máy cùng nằm sau `Gi0/1` không bị gửi ngược ra `Gi0/1` |

- **MAC nguồn và MAC đích** là hai trường địa chỉ của frame (Session 09).
- **Khi chưa biết MAC đích**, switch gửi frame ra mọi cổng trừ cổng vào; cách làm này gọi là flooding (làm tràn), học ở Lesson 03.

### 2.4. Mô phỏng SW-01 xử lý frame

Chọn tình huống rồi bấm Tiếp theo để xem frame vào cổng nào, switch đang học, chuyển hay lọc, và frame ra cổng nào.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt ba ý của Mục 2: chọn cổng theo loại cổng (2.1), lần đường đi của frame trong LAN (2.2), gọi tên việc switch làm (2.3).

### 3.1. Chọn cổng cho thiết bị mới
Tóm tắt: Áp dụng mục 2.1: thiết bị đầu cuối dùng cổng FastEthernet, đường gom nhiều máy dùng uplink.

Yêu cầu bài toán: `SW-01` là Catalyst 2960 với `Fa0/1` đến `Fa0/24` (100 Mbps) và `Gi0/1`, `Gi0/2` (1000 Mbps). Chọn cổng cho ba thiết bị.

| Thiết bị | Cổng chọn | Lý do |
|---|---|---|
| `PC-07` | `Fa0/7` | Một máy tính, 100 Mbps đủ |
| `PRN-01` | `Fa0/12` | Thiết bị đầu cuối |
| Switch phòng họp | `Gi0/1` | Gom nhiều máy, cần 1000 Mbps |

### 3.2. Lần đường đi của ba frame
Tóm tắt: Áp dụng mục 2.2: frame trong văn phòng chỉ qua SW-01, dữ liệu ra ngoài qua thêm R-01.

Yêu cầu bài toán: Với `SRV-01` ở `Fa0/10`, `PRN-01` ở `Fa0/12`, `R-01` ở `Fa0/24`, xác định cổng vào, cổng ra và frame có tới `R-01` không.

| Việc | Cổng vào | Cổng ra | Tới `R-01`? |
|---|---|---|---|
| `PC-06` in tài liệu ở `PRN-01` | `Fa0/6` | `Fa0/12` | Không |
| `PC-05` mở `tour.saobien.example` trên `SRV-01` | `Fa0/5` | `Fa0/10` | Không |
| `PC-07` mở `www.saobien.example` ở mạng ngoài | `Fa0/7` | `Fa0/24` | Có |

### 3.3. Gọi tên việc switch làm
Tóm tắt: Áp dụng mục 2.3: mỗi sự việc trên SW-01 ứng với học, chuyển hoặc lọc.

Yêu cầu bài toán: Gọi tên việc `SW-01` đã làm trong ba sự việc chị Hạnh ghi lại.

| Sự việc | Việc của switch |
|---|---|
| Sau khi `PC-08` gửi frame đầu tiên, bảng MAC có thêm `AA:00:00:00:00:08` ở `Fa0/8` | Học |
| Bảng đã có `PRN-01` ở `Fa0/12`, frame từ `PC-06` tới `PRN-01` chỉ ra `Fa0/12` | Chuyển |
| Hai máy phòng họp cùng ở `Gi0/1`; frame giữa chúng vào `Gi0/1` và không được gửi ra cổng nào | Lọc |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: nối switch phòng họp vào một cổng FastEthernet

**Tình huống:** Minh thấy `Fa0/20` còn trống nên cắm cáp nối switch phòng họp vào đó thay vì `Gi0/1`.

**Chạy thử:** mỗi máy phòng họp dùng cổng 100 Mbps; tính lưu lượng qua đường nối khi các máy cùng gửi hết tốc độ sang `SW-01`.

| Số máy cùng gửi | Lưu lượng cần | Qua `Fa0/20` (100 Mbps) | Qua `Gi0/1` (1000 Mbps) |
|---|---|---|---|
| 1 | 100 Mbps | Đủ | Đủ |
| 2 | 200 Mbps | Thiếu 100 Mbps | Đủ |
| 4 | 400 Mbps | Thiếu 300 Mbps | Đủ |

**Vì sao:** theo mục 2.1, cổng FastEthernet chỉ 100 Mbps, vừa cho một thiết bị đầu cuối. Đường gom nhiều máy dùng cổng này sẽ thành chỗ nghẽn cổ chai.

**Cách sửa:** chuyển cáp sang `Gi0/1` và ghi vào sơ đồ cổng.

### Bảng quyết định

| Thiết bị cần cắm | Cổng trên `SW-01` |
|---|---|
| Máy tính, máy in, máy chủ | Cổng FastEthernet còn trống, ghi vào sơ đồ |
| Switch khác gom nhiều máy | Uplink `Gi0/1` hoặc `Gi0/2` |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi 4 câu về cổng và ba việc chính của switch Catalyst 2960. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói cổng `Fa0/7` chạy 1000 Mbps, đối chiếu bảng cổng ở mục 2.1: FastEthernet là 100 Mbps.

**Câu 1.** Trên `SW-01`, tên cổng `Fa0/12` cho biết điều gì?
- A. Cổng uplink số 12, 1000 Mbps
- B. Cổng FastEthernet số 0 ở khối 12
- C. Cổng FastEthernet số 12 ở khối 0, 100 Mbps
- D. Cổng số 12 dành riêng cho router

**Câu 2.** `PC-06` vừa gửi frame, và `SW-01` ghi `AA:00:00:00:00:06` cùng cổng `Fa0/6` vào bảng MAC. Đây là việc nào của switch?
- A. Học
- B. Chuyển
- C. Lọc
- D. Flooding

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: đếm số cổng thường và cổng uplink trên một switch ở trường.
