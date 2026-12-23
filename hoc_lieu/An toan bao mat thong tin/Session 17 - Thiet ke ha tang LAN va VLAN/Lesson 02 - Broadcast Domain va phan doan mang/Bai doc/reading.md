# Broadcast Domain và phân đoạn mạng

## 1. Bài toán: thêm switch có tách được phòng Kế toán?

*Hình 1.1: Cùng một broadcast từ PC-01: khi SW-KT nối thẳng vào SW-01 thì tới cả phòng Kế toán; khi mỗi switch nối một cổng riêng của R-01 thì dừng ở router*

Bảng yêu cầu đã chốt: LAN Hà Nội cần tách mỗi phòng ban một LAN. Minh mua switch `SW-KT` cho phòng Kế toán, nối thẳng vào `SW-01` và báo chị Hạnh "đã tách xong".

Chị Hạnh chỉ ra hai vấn đề. Broadcast ARP của `PC-01` phòng Kinh doanh vẫn tới mọi máy kế toán, nên mạng không nhẹ đi. Máy kinh doanh vẫn kết nối thẳng tới máy kế toán mà không qua router.

Để biết thiết bị nào thật sự chia mạng, Minh cần hiểu broadcast domain và cách phân đoạn mạng.

## 2. Khái niệm và cơ chế

### 2.1. Broadcast domain và collision domain

**Broadcast domain** (miền quảng bá) là vùng mạng mà một bản tin broadcast tới được: phát một broadcast, nó lan tới đâu thì đó là giới hạn của miền quảng bá. Frame broadcast có MAC đích `FF:FF:FF:FF:FF:FF`; ở Session 10, switch gửi tràn nó ra mọi cổng trừ cổng vào, với switch 24 cổng là 23 cổng còn lại.

| Thiết bị | Collision domain | Broadcast domain |
|---|---|---|
| Hub | Mọi cổng chung một miền | Mọi cổng chung một miền |
| Switch | Mỗi cổng một miền | Mọi cổng chung một miền |
| Router | Mỗi cổng một miền | Mỗi cổng một miền |

- **Collision domain** (Session 01): vùng mà hai thiết bị gửi cùng lúc thì va chạm. Switch chia collision domain theo cổng.
- **Switch không chia broadcast domain**: nối thêm switch vào switch thì miền quảng bá chỉ rộng ra.

### 2.2. Router chia broadcast domain

Router làm việc ở tầng 3 và mặc định không chuyển tiếp broadcast từ cổng này sang cổng khác. Mỗi cổng router đang nối một mạng IP là ranh giới của một broadcast domain.

| Cổng của `R-01` (Session 08) | Mạng | Broadcast domain |
|---|---|---|
| `g0/0` | WAN `10.20.2.224/30` | Thứ nhất |
| `g0/1` | HN-NV `10.20.0.0/23` | Thứ hai |
| `g0/2` | HN-SRV `10.20.2.192/27` | Thứ ba |

- **Đếm broadcast domain** trong sơ đồ không có cấu hình đặc biệt: đếm số mạng IP mà router nối tới; switch và hub không làm tăng số này.
- **Unicast vẫn đi được**: máy khác mạng gửi gói tin tới gateway, router chuyển tiếp theo bảng định tuyến (Session 08).

### 2.3. Phân đoạn mạng

LAN càng lớn, mỗi broadcast càng tới nhiều máy; mỗi máy nhận phải xử lý bản tin dù không liên quan. Nhiều máy cùng phát broadcast thì đường truyền và máy tính đều bận hơn, mạng chậm.

- **Phân đoạn mạng** (network segmentation): chia một LAN lớn thành nhiều LAN nhỏ, mỗi LAN là một broadcast domain.
- **Cách cũ**: mỗi LAN một switch riêng, nối vào một cổng router riêng; 100 LAN cần 100 switch và đủ cổng router.

| Thiết kế ở Hà Nội | Một broadcast từ máy kinh doanh tới |
|---|---|
| Mạng phẳng HN-NV, 400 máy | 399 máy còn lại |
| LAN Kinh doanh riêng, 200 máy | 199 máy còn lại |

Lesson 03 giới thiệu cách chia nhiều LAN trên cùng một switch, không cần mua thêm switch.

### 2.4. Mô phỏng một broadcast từ PC-01

Chọn tình huống rồi bấm Tiếp theo để xem broadcast của `PC-01` đi tới đâu khi mạng phẳng và khi `R-01` chia hai LAN, cùng đường đi của một gói unicast sang phòng Kế toán.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt ba ý của Mục 2: đếm hai loại miền (2.1), đếm broadcast domain quanh router (2.2), tính lợi ích và chi phí phân đoạn (2.3).

### 3.1. Đếm collision domain và broadcast domain
Tóm tắt: Áp dụng mục 2.1: switch tách collision domain theo cổng nhưng giữ một broadcast domain.

Yêu cầu bài toán: `SW-01` nối 5 máy kinh doanh và một cổng sang `SW-KT`; `SW-KT` nối 5 máy kế toán. Không có router. Đếm hai loại miền.

| Đoạn kết nối | Collision domain |
|---|---|
| 5 máy vào `SW-01` | 5 |
| 5 máy vào `SW-KT` | 5 |
| Dây `SW-01` sang `SW-KT` | 1 |

Kết quả: 11 collision domain nhưng chỉ 1 broadcast domain.

### 3.2. Đếm broadcast domain quanh R-01
Tóm tắt: Áp dụng mục 2.2: mỗi mạng IP router nối tới là một broadcast domain.

Yêu cầu bài toán: `R-01` có `g0/0` (WAN `10.20.2.224/30`), `g0/1` (HN-NV `10.20.0.0/23`), `g0/2` (HN-SRV `10.20.2.192/27`). Minh nối thêm `SW-KT` vào một cổng của `SW-01` trong HN-NV. Đếm broadcast domain trước và sau.

| Thời điểm | Mạng IP nối vào `R-01` | Broadcast domain |
|---|---|---|
| Trước | WAN, HN-NV, HN-SRV | 3 |
| Sau khi thêm `SW-KT` | Vẫn ba mạng đó | 3, `SW-KT` nằm trong HN-NV |

### 3.3. Phân đoạn HN-NV theo phòng ban
Tóm tắt: Áp dụng mục 2.3: chia nhỏ LAN giảm số máy nhận broadcast nhưng cách cũ tốn switch.

Yêu cầu bài toán: HN-NV có 400 máy: Kinh doanh 200, Kế toán 100, Kỹ thuật 100. Tách thành ba LAN theo cách cũ. Tính số máy nhận một broadcast và thiết bị cần thêm.

| LAN | Số máy | Một broadcast tới |
|---|---|---|
| Kinh doanh | 200 | 199 máy |
| Kế toán | 100 | 99 máy |
| Kỹ thuật | 100 | 99 máy |

Cách cũ cần ba switch riêng và ba cổng router; thêm LAN Máy chủ và Khách là năm.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: nghĩ rằng thêm switch là chia mạng

**Tình huống:** Minh nối `SW-KT` vào `SW-01` rồi kết luận phòng Kế toán đã là một LAN riêng.

**Chạy thử:** `PC-01` (Kinh doanh, nối `SW-01`) phát một broadcast ARP.

| Bước | Thiết bị xử lý | Broadcast đi ra |
|---|---|---|
| 1 | `SW-01` nhận ở cổng của `PC-01` | Mọi cổng còn lại, có cổng sang `SW-KT` |
| 2 | `SW-KT` nhận ở cổng uplink | Mọi cổng còn lại, tới mọi máy kế toán |
| 3 | Máy kế toán nhận | Phải xử lý bản tin của phòng Kinh doanh |

**Vì sao:** theo mục 2.1, switch gửi tràn broadcast và không chia broadcast domain; chỉ cổng router (mục 2.2) mới chặn broadcast.

**Cách sửa:** nối `SW-KT` vào một cổng riêng của router, đặt mạng IP riêng cho Kế toán; chạy lại bước 2, broadcast của `PC-01` dừng ở cổng router.

### Bảng quyết định

| Câu hỏi | Kết luận |
|---|---|
| Muốn tách collision domain? | Switch là đủ |
| Muốn tách broadcast domain? | Cần cổng router (tầng 3) |
| Hai máy khác broadcast domain cần liên lạc? | Đi qua router bằng unicast |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi một sơ đồ có router, switch, hub và hỏi số collision domain, broadcast domain. Chỉ chấm sau khi tôi trả lời."
- Kiểm chứng: nếu AI nói switch chia broadcast domain, đối chiếu bảng ba bước ở Mục 4: broadcast đi qua cả `SW-01` và `SW-KT`.

**Câu 1.** Một switch 24 cổng, cả 24 cổng đều có máy, không có cấu hình đặc biệt. Switch này có bao nhiêu broadcast domain?
- A. 24, mỗi cổng một miền
- B. 23, trừ cổng nhận broadcast
- C. 1, mọi cổng chung một miền
- D. 0, switch không xử lý broadcast

**Câu 2.** `PC-01` ở LAN Kinh doanh phát broadcast; LAN Kế toán nối vào một cổng khác của cùng router. Broadcast có tới máy kế toán không?
- A. Có, router gửi tràn broadcast ra mọi cổng
- B. Không, router mặc định không chuyển tiếp broadcast sang cổng khác
- C. Có, nếu máy kế toán đang bật
- D. Không, vì switch chặn broadcast ngay ở cổng vào

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- RFC 1812, Requirements for IP Version 4 Routers: https://www.rfc-editor.org/rfc/rfc1812

Tự học thêm: vẽ sơ đồ mạng nhà bạn và đếm số broadcast domain.
