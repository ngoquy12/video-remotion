# Khái niệm và lợi ích của VLAN

## 1. Bài toán: năm mạng, một switch

*Hình 1.1: Cùng một switch SW-01, broadcast từ PC-01 chỉ tới các cổng thuộc VLAN 10; frame sang VLAN 20 phải qua thiết bị tầng 3*

Văn phòng Hà Nội của Sao Biển đang để mọi máy nhân viên trong một mạng chung. Cần tách năm mạng: ba phòng ban, máy chủ và khách. Minh đề nghị làm như với `SW-KT` của phòng Kế toán: mỗi mạng một switch, nối một cổng riêng của `R-01`.

Chị Hạnh chỉ ra hai rủi ro: mua và đi dây năm switch tốn tiền trong khi `SW-01` còn cổng trống; nhân viên đổi phòng là phải kéo lại cáp.

Câu trả lời là chia chính `SW-01` thành nhiều LAN ảo: VLAN.

## 2. Khái niệm và cơ chế

### 2.1. VLAN: nhiều LAN ảo trên một switch

**VLAN** (virtual LAN, mạng LAN ảo) là một nhóm cổng trên switch được tách thành một LAN riêng. Mỗi cổng được gán vào một VLAN.

- **Mỗi VLAN là một broadcast domain** (miền quảng bá): frame broadcast vào một cổng chỉ được gửi ra các cổng cùng VLAN.
- **Mặc định** mọi cổng cùng thuộc một VLAN (trên switch Cisco là VLAN 1), cả switch là một broadcast domain.

| Máy | Cổng của `SW-01` | VLAN |
|---|---|---|
| `PC-01` | `Fa0/1` | 10 |
| `PC-02` | `Fa0/2` | 10 |
| `PC-KT-01` | `Fa0/9` | 20 |

Khi `PC-01` gửi broadcast, chỉ `PC-02` nhận.

### 2.2. Bốn lợi ích của VLAN

| Lợi ích | Một switch cho mỗi LAN | VLAN trên một switch |
|---|---|---|
| **Tiết kiệm chi phí** | Năm LAN cần năm switch | Một switch đủ cổng chia năm VLAN |
| **Tăng hiệu năng** | Mỗi switch một broadcast domain | Mỗi VLAN một broadcast domain |
| **Tăng bảo mật** | Tách bằng thiết bị | Máy khác VLAN không nhận frame của nhau |
| **Dễ quản lý** | Đổi phòng phải kéo lại cáp | Đổi VLAN của cổng |

- Bảo mật ở đây là tách ở tầng 2. Kiểm soát lưu lượng qua thiết bị tầng 3 học ở Lesson 04.

### 2.3. VLAN theo phòng ban của Sao Biển

Mỗi VLAN dùng một mạng IP riêng, có **gateway** (cổng mặc định) nằm trên `R-01`, thiết bị tầng 3 của văn phòng.

| VLAN | Tên | Mạng | Mask | Số host | Gateway |
|---|---|---|---|---|---|
| 10 | KINH-DOANH | `10.20.0.0/24` | 255.255.255.0 | 254 | `10.20.0.1` |
| 20 | KE-TOAN | `10.20.1.0/25` | 255.255.255.128 | 126 | `10.20.1.1` |
| 30 | KY-THUAT | `10.20.1.128/25` | 255.255.255.128 | 126 | `10.20.1.129` |
| 40 | MAY-CHU | `10.20.2.192/27` | 255.255.255.224 | 30 | `10.20.2.193` |
| 99 | KHACH | `10.20.2.240/28` | 255.255.255.240 | 14 | `10.20.2.241` |

- **Số máy cần**: Kinh doanh 200, Kế toán 100, Kỹ thuật 100, Máy chủ 20, Khách tối đa 10; VLAN nào cũng đủ chỗ.
- **VLAN 10, 20, 30** chia lại mạng nhân viên `10.20.0.0/23`; VLAN 40 chứa `SRV-01` (`10.20.2.200`).
- **Máy khác VLAN không gửi frame trực tiếp cho nhau**: máy gửi gói cho gateway, `R-01` định tuyến sang VLAN đích.
- Cổng `Fa0/24` nối `SW-01` với `R-01` mang frame của nhiều VLAN, gọi là **trunk**.

### 2.4. Mô phỏng broadcast và frame giữa các VLAN

Chọn tình huống, bấm Tiếp theo để xem broadcast từ `PC-01` tới máy nào và frame sang VLAN 20 đi qua đâu.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt mục 2.1, 2.2, 2.3.

### 3.1. Ai nhận broadcast của PC-IT-01
Tóm tắt: Áp dụng mục 2.1: broadcast chỉ ra các cổng cùng VLAN với cổng vào.

Yêu cầu bài toán: Trên `SW-01`, `Fa0/1` đến `Fa0/8` thuộc VLAN 10, `Fa0/9` đến `Fa0/14` thuộc VLAN 20, `Fa0/15` đến `Fa0/20` thuộc VLAN 30. `PC-IT-01` ở `Fa0/15` gửi broadcast. Cổng nào nhận?

| Trường hợp | Cổng nhận | Số broadcast domain |
|---|---|---|
| Chưa chia, mọi cổng thuộc VLAN 1 | Mọi cổng còn lại | 1 |
| Đã chia ba VLAN | `Fa0/16` đến `Fa0/20` | 3 |

### 3.2. Chị Lan chuyển sang phòng kế toán
Tóm tắt: Áp dụng mục 2.2: so hai phương án ở chi phí và việc quản lý.

Yêu cầu bài toán: Chị Lan chuyển sang phòng kế toán nhưng giữ bàn và máy `PC-01` ở cổng `Fa0/1` (VLAN 10). Máy phải vào VLAN 20; cả hai phương án đều cấp lại địa chỉ IP.

| Việc phải làm | Một switch cho mỗi phòng | VLAN trên `SW-01` |
|---|---|---|
| Đường cáp | Kéo cáp sang switch kế toán | Giữ nguyên |
| Trên switch | Switch kế toán phải còn cổng trống | Chị Hạnh đổi `Fa0/1` sang VLAN 20 |

### 3.3. Cùng VLAN hay khác VLAN
Tóm tắt: Áp dụng mục 2.3: cùng VLAN gửi frame trực tiếp, khác VLAN đi qua gateway.

Yêu cầu bài toán: VLAN 10 là `10.20.0.0/24`, VLAN 20 là `10.20.1.0/25`, VLAN 30 là `10.20.1.128/25`. Xét ba cặp máy.

| Cặp máy | VLAN | Cách gửi |
|---|---|---|
| `10.20.0.21` gửi `10.20.0.22` | 10 và 10 | Frame trực tiếp qua `SW-01` |
| `10.20.0.21` gửi `10.20.1.21` | 10 và 20 | Qua gateway `10.20.0.1` |
| `10.20.1.141` gửi `10.20.1.21` | 30 và 20 | Qua gateway `10.20.1.129` |

Dòng cuối: hai địa chỉ cùng dạng `10.20.1.x` nhưng khác VLAN, vì mask là /25.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: đặt đúng địa chỉ IP nhưng cắm sai VLAN

**Tình huống:** Minh đặt cho laptop mới của phòng kế toán địa chỉ `10.20.1.22/25` nhưng cắm vào `Fa0/4` (VLAN 10). Laptop không mở được thư mục chung trên `PC-KT-01` (`10.20.1.21`).

**Chạy thử:** laptop gửi tới `10.20.1.21`.

| Bước | Việc xảy ra | Kết quả |
|---|---|---|
| 1 | Laptop thấy đích cùng mạng `10.20.1.0/25` | Gửi broadcast ARP hỏi MAC |
| 2 | Broadcast vào `Fa0/4` thuộc VLAN 10 | Chỉ ra các cổng VLAN 10 |
| 3 | `PC-KT-01` ở `Fa0/9`, VLAN 20 | Không nhận, không trả lời |

**Vì sao:** theo mục 2.1, VLAN của cổng quyết định frame tới đâu, không phải địa chỉ IP đặt trên máy.

**Cách sửa:** cắm laptop vào cổng VLAN 20 (`Fa0/9` đến `Fa0/14`), thử lại: `PC-KT-01` trả lời ARP.

### Bảng quyết định

| Câu hỏi | Trả lời |
|---|---|
| Hai máy cùng VLAN? | Frame đi trực tiếp qua switch |
| Hai máy khác VLAN? | Qua gateway, cần thiết bị tầng 3 |
| Máy không thấy máy cùng phòng? | Kiểm tra VLAN của cổng trước |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi bảng gán cổng vào VLAN của một switch, hỏi tôi một broadcast tới cổng nào. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói hai máy cùng switch luôn gửi frame trực tiếp, đối chiếu bảng chạy thử ở Mục 4.

**Câu 1.** `PC-01` (`Fa0/1`) và `PC-02` (`Fa0/2`) thuộc VLAN 10, `PC-KT-01` (`Fa0/9`) thuộc VLAN 20. `PC-01` gửi broadcast. Máy nào nhận?
- A. Cả `PC-02` và `PC-KT-01`, vì cùng switch
- B. Chỉ `PC-02`, vì cùng VLAN 10
- C. Chỉ `PC-KT-01`, vì khác cổng
- D. Không máy nào, vì VLAN chặn broadcast

**Câu 2.** `PC-01` (`10.20.0.21`, VLAN 10) gửi dữ liệu cho `SRV-01` (`10.20.2.200`, VLAN 40). Dữ liệu đi thế nào?
- A. Frame đi thẳng qua `SW-01`
- B. Không thể tới vì khác VLAN
- C. Qua gateway `10.20.0.1`, định tuyến sang VLAN 40
- D. Qua gateway `10.20.2.193` của VLAN 40

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: vẽ bảng gán cổng vào VLAN cho một văn phòng ba phòng ban.
