# Yêu cầu thiết kế mạng LAN doanh nghiệp

## 1. Bài toán: 400 máy chung một mạng

*Hình 1.1: Mạng HN-NV hiện tại gom mọi phòng ban vào một LAN; bản thiết kế mới tách mỗi phòng ban, máy chủ và khách thành LAN riêng*

Văn phòng Hà Nội của Sao Biển có khoảng 400 máy nhân viên, tất cả chung mạng HN-NV `10.20.0.0/23` (kế hoạch địa chỉ ở Session 07). Chị Hạnh giao Minh thiết kế lại LAN Hà Nội.

Mạng chung đang gây hai vấn đề. Mỗi broadcast của một máy kinh doanh tới cả 399 máy còn lại, giờ cao điểm mạng chậm. Laptop khách cắm vào cổng mạng phòng họp nằm chung LAN với máy kế toán.

Trước khi vẽ sơ đồ, Minh cần biết yêu cầu của LAN doanh nghiệp và những thông tin phải hỏi.

## 2. Khái niệm và cơ chế

### 2.1. Nguyên tắc: mỗi phòng ban ít nhất một LAN

LAN (Local Area Network, mạng cục bộ) là mạng trong phạm vi một tòa nhà hay văn phòng. Nếu không cấu hình gì đặc biệt, mọi cổng của switch thuộc cùng một LAN; nối thêm switch thì LAN chỉ rộng ra.

- **Mạng phẳng** (flat network): mọi máy chung một LAN, như HN-NV hiện nay.
- **Nguyên tắc tối thiểu**: mỗi phòng ban có ít nhất một LAN riêng, dù nhiều hay ít nhân viên; máy chủ và khách cũng vậy.

| Thiết kế | Số LAN ở Hà Nội | Laptop khách chung LAN với |
|---|---|---|
| Mạng phẳng HN-NV | 1 | Mọi máy nhân viên |
| Mỗi nhóm một LAN | 5 (3 phòng ban, máy chủ, khách) | Chỉ thiết bị khách khác |

### 2.2. Ba lý do tách LAN

| Lý do | Mạng phẳng | Mỗi phòng ban một LAN |
|---|---|---|
| Hiệu năng | Broadcast của một máy tới mọi máy | Broadcast chỉ tới máy cùng phòng |
| Bảo mật | Mọi máy liên lạc trực tiếp với nhau | Khác LAN phải đi qua router |
| Quản lý | Một dải lớn, khó biết máy thuộc phòng nào | Mỗi phòng một dải, sự cố khoanh vùng theo phòng |

- **Broadcast** (quảng bá) là bản tin gửi cho mọi máy trong LAN, ví dụ ARP hỏi MAC. Ở Session 10, switch gửi tràn broadcast ra mọi cổng trừ cổng vào.
- **Tách nhóm** giúp bảo mật vì router là điểm nối các LAN, nơi có thể đặt chính sách kiểm soát (Lesson 04).

### 2.3. Thu thập yêu cầu thiết kế

Trước khi chia LAN, người thiết kế hỏi bốn nhóm thông tin:

| Câu hỏi | Vì sao cần |
|---|---|
| Có bao nhiêu phòng ban? | Quyết định số LAN tối thiểu |
| Mỗi phòng bao nhiêu máy, kể cả máy in, camera, điện thoại IP? | Chọn kích thước mạng con (VLSM) |
| Dịch vụ nào dùng chung? | Đặt máy chủ vào LAN riêng |
| Có khách cần vào mạng không? | Tách LAN khách khỏi nội bộ |

- **Dịch vụ dùng chung** (shared service) ở Sao Biển: trang đặt tour `tour.saobien.example` và DNS nội bộ trên `SRV-01`.
- **Địa chỉ tĩnh** (static IP): máy in, camera, điện thoại IP thường đặt địa chỉ cố định, cần ghi riêng.

### 2.4. Mô phỏng thu thập yêu cầu và tách LAN

Chọn tình huống rồi bấm Tiếp theo để xem Minh điền bảng yêu cầu, và so sánh laptop khách trong mạng phẳng với mạng đã tách LAN.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt ba ý của Mục 2: đếm số LAN (2.1), xếp phàn nàn theo lý do (2.2), chọn kích thước mạng con (2.3).

### 3.1. Đếm số LAN cần có
Tóm tắt: Áp dụng mục 2.1: ba phòng ban, máy chủ và khách cần năm LAN.

Yêu cầu bài toán: LAN Hà Nội có Kinh doanh (200 máy), Kế toán (100), Kỹ thuật (100), nhóm máy chủ (20) và khách (tối đa 10 thiết bị). Đếm số LAN tối thiểu.

| Nhóm | Số máy | LAN riêng? |
|---|---|---|
| Kinh doanh, Kế toán, Kỹ thuật | 200, 100, 100 | Có, mỗi phòng ban một LAN |
| Máy chủ | 20 | Có, phục vụ mọi phòng |
| Khách | 10 | Có, ít máy vẫn phải tách |

Kết quả: 5 LAN, thay cho 1 mạng HN-NV.

### 3.2. Xếp phàn nàn theo lý do tách LAN
Tóm tắt: Áp dụng mục 2.2: mỗi phàn nàn ứng với hiệu năng, bảo mật hoặc quản lý.

Yêu cầu bài toán: Xếp ba phàn nàn về mạng phẳng HN-NV `10.20.0.0/23` (400 máy) vào lý do tách LAN tương ứng.

| Phàn nàn | Lý do |
|---|---|
| Giờ cao điểm mạng chậm vì broadcast tới cả 400 máy | Hiệu năng |
| Laptop khách kết nối thẳng được tới máy kế toán | Bảo mật |
| Thấy địa chỉ `10.20.1.37` nhưng không biết máy của phòng nào | Quản lý |

### 3.3. Từ bảng yêu cầu ra kích thước mạng con
Tóm tắt: Áp dụng mục 2.3: số máy mỗi nhóm quyết định prefix theo VLSM.

Yêu cầu bài toán: Với Kinh doanh 200, Kế toán 100, Kỹ thuật 100, Máy chủ 20, Khách 10, chọn mạng con nhỏ nhất đủ chỗ trong khối `10.20.0.0/22`, cộng một địa chỉ cho gateway.

| LAN | Cần | Prefix | Số host | Mạng đề xuất |
|---|---|---|---|---|
| Kinh doanh | 201 | /24 | 254 | `10.20.0.0/24` |
| Kế toán | 101 | /25 | 126 | `10.20.1.0/25` |
| Kỹ thuật | 101 | /25 | 126 | `10.20.1.128/25` |
| Máy chủ | 21 | /27 | 30 | `10.20.2.192/27` (HN-SRV) |
| Khách | 11 | /28 | 14 | `10.20.2.240/28` (dự phòng) |

Ba LAN phòng ban chia lại đúng HN-NV `10.20.0.0/23`.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: nhóm ít máy thì gộp vào LAN khác

**Tình huống:** Khách chỉ có tối đa 10 thiết bị nên Minh gộp vào LAN Kinh doanh `10.20.0.0/24`.

**Chạy thử:** một laptop khách cắm vào cổng mạng phòng họp.

| Bước | Điều xảy ra |
|---|---|
| 1. Nhận địa chỉ trong `10.20.0.0/24` | Chung LAN với 200 máy kinh doanh, nhận mọi broadcast của phòng |
| 2. Gửi broadcast ARP hỏi MAC một máy kinh doanh | Broadcast tới cả 200 máy; máy đó trả lời |
| 3. Kết nối tới máy kinh doanh đó | Đi thẳng qua switch, không qua router, không có điểm chặn |

**Vì sao:** theo mục 2.1, tách LAN không phụ thuộc số máy; gộp khách vào LAN nội bộ làm mất lợi ích bảo mật (2.2).

**Cách sửa:** giữ LAN Khách riêng `10.20.2.240/28` (14 host, đủ 10 thiết bị và gateway); chạy lại bước 3, kết nối phải đi qua router.

### Bảng quyết định

| Câu hỏi khi thiết kế | Quyết định |
|---|---|
| Là một phòng ban, hay máy chủ, hay khách? | Cho một LAN riêng, dù ít máy |
| Đã đếm máy in, camera, điện thoại IP và gateway? | Nếu chưa, đếm lại trước khi chọn prefix |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Đóng vai trưởng phòng để tôi hỏi các câu thu thập yêu cầu thiết kế LAN. Chỉ trả lời câu tôi hỏi, không tự đưa bảng thiết kế."
- Kiểm chứng: nếu AI đề xuất gộp khách vào LAN một phòng ban vì ít máy, đối chiếu với bảng ba bước ở Mục 4.

**Câu 1.** Phòng Kế toán chỉ có 5 máy. Theo nguyên tắc tối thiểu khi thiết kế LAN doanh nghiệp, phòng này cần gì?
- A. Gộp vào LAN của phòng lớn nhất
- B. Ít nhất một LAN riêng, dù chỉ 5 máy
- C. Dùng chung LAN của nhóm máy chủ
- D. Chỉ tách LAN khi vượt 100 máy

**Câu 2.** Câu hỏi nào trong bước thu thập yêu cầu quyết định kích thước mạng con của từng LAN?
- A. Có bao nhiêu phòng ban trong công ty?
- B. Dịch vụ nào được các phòng dùng chung?
- C. Mỗi phòng bao nhiêu máy, kể cả máy in và điện thoại IP?
- D. Khách có cần vào mạng hay không?

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: đếm số LAN tối thiểu cho nơi bạn học hoặc làm việc.
