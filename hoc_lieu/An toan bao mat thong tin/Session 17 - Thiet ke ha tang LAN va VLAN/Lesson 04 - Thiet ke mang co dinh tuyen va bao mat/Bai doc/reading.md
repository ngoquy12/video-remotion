# Thiết kế mạng có định tuyến và bảo mật

## 1. Bài toán: khách dùng Wi-Fi cạnh phòng kế toán

*Hình 1.1: R-01, thiết bị tầng 3, giữ gateway của các VLAN; gói từ VLAN 99 KHACH ra Internet được cho qua, gói vào VLAN 20 KE-TOAN bị chặn*

Sau khi chia VLAN, máy kế toán ở VLAN 20 không mở được trang đặt tour trên `SRV-01` ở VLAN 40. Minh đề nghị bật định tuyến giữa mọi VLAN là xong.

Chị Hạnh chỉ ra hai rủi ro: khách dùng Wi-Fi VLAN 99 ở sảnh cũng tới được máy kế toán lưu bảng lương; văn phòng chỉ có một đường Internet, hỏng là ngừng đặt tour.

Minh cần thiết kế mạng có định tuyến, có lớp bảo mật và đủ tin cậy.

## 2. Khái niệm và cơ chế

### 2.1. Định tuyến giữa các VLAN cần thiết bị tầng 3

Switch chỉ chuyển frame trong một VLAN. Sang VLAN khác, gói phải qua **thiết bị tầng 3**: router, switch tầng 3 hoặc firewall thế hệ mới (có cả chức năng định tuyến), nơi giữ gateway của từng VLAN. Ở Sao Biển, gateway các VLAN nằm trên `R-01`.

| VLAN | Mạng | Gateway trên `R-01` |
|---|---|---|
| 20 KE-TOAN | `10.20.1.0/25` | `10.20.1.1` |
| 40 MAY-CHU | `10.20.2.192/27` | `10.20.2.193` |
| 99 KHACH | `10.20.2.240/28` | `10.20.2.241` |

- **Định tuyến giữa các VLAN** (inter-VLAN routing): thiết bị tầng 3 đọc IP đích, thấy đích thuộc VLAN nào thì chuyển gói sang VLAN đó.
- **Khi chưa có chính sách**, thiết bị tầng 3 chuyển mọi gói có đường đi, kể cả gói từ VLAN 99 sang VLAN 20.

### 2.2. Các lớp bảo mật

| Lớp | Làm gì | Ví dụ ở Sao Biển |
|---|---|---|
| **ACL** | Luật cho phép hay chặn theo IP, giao thức, cổng | Chặn VLAN 99 vào nội bộ |
| **Firewall** (tường lửa) | Lọc gói như ACL và rộng hơn, ví dụ theo dõi trạng thái kết nối | Giữa văn phòng và Internet |
| **IDS** (Intrusion Detection System) | Phát hiện dấu hiệu xâm nhập, cảnh báo | Báo khi có máy dò quét cổng |
| **IPS** (Intrusion Prevention System) | Phát hiện và chặn luôn | Chặn luồng tấn công |
| **VPN** (Virtual Private Network) | Tạo kênh riêng qua mạng công cộng | Chị Lan làm từ xa |
| **IPsec** | Bộ giao thức mã hóa, xác thực gói IP, thường dùng dựng VPN | Mã hóa kênh VPN đó |

Chính sách cho VLAN 99 KHACH viết bằng chữ, đặt ở gateway `10.20.2.241`, xét từ trên xuống:

| Luật | Hành động | Nguồn | Đích |
|---|---|---|---|
| 1 | Chặn | VLAN 99 `10.20.2.240/28` | Mọi mạng nội bộ `10.20.0.0/22`, gồm VLAN 20 |
| 2 | Cho phép | VLAN 99 `10.20.2.240/28` | Mọi đích khác (Internet) |

### 2.3. Bốn tiêu chí của mạng đáng tin cậy

| Tiêu chí | Ý nghĩa | Ở Sao Biển |
|---|---|---|
| **Khả năng chịu lỗi** (fault tolerance) | Một đoạn hỏng, lưu lượng đi đường dự phòng | Thêm đường Internet thứ hai của nhà mạng khác |
| **Khả năng mở rộng** (scalability) | Thêm người, thêm phòng không phải làm lại | VLAN mới lấy từ phần dự phòng `10.20.3.0/24` |
| **QoS** (Quality of Service) | Ưu tiên lưu lượng quan trọng, chủ yếu bằng thiết kế chính sách và cấu hình | Ưu tiên cuộc gọi với khách hơn tải tệp |
| **Bảo mật** | Các lớp ở mục 2.2 | Chính sách VLAN 99 |

### 2.4. Mô phỏng gói đi qua thiết bị tầng 3

Chọn một gói, bấm Tiếp theo để xem thiết bị tầng 3 định tuyến và áp chính sách VLAN 99.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt mục 2.1, 2.2, 2.3.

### 3.1. Lần theo gói từ PC-KT-01 tới SRV-01
Tóm tắt: Áp dụng mục 2.1: gói sang VLAN khác đi qua gateway của VLAN nguồn.

Yêu cầu bài toán: `PC-KT-01` (`10.20.1.21`, VLAN 20, gateway `10.20.1.1`) mở trang đặt tour trên `SRV-01` (`10.20.2.200`, VLAN 40). Lần theo đường đi.

| Bước | Ở đâu | Việc xảy ra |
|---|---|---|
| 1 | `PC-KT-01` | Đích ngoài `10.20.1.0/25`, gửi cho gateway `10.20.1.1` |
| 2 | `R-01` | Đích thuộc `10.20.2.192/27`, chuyển sang VLAN 40 |
| 3 | `SW-01` | Chuyển frame trong VLAN 40 tới `SRV-01` |

### 3.2. Chọn lớp bảo mật cho từng nhu cầu
Tóm tắt: Áp dụng mục 2.2: mỗi nhu cầu bảo vệ ứng với một lớp.

Yêu cầu bài toán: Chọn lớp bảo mật cho bốn nhu cầu của chị Hạnh.

| Nhu cầu | Lớp |
|---|---|
| Khách VLAN 99 không vào được VLAN 20 KE-TOAN | ACL hoặc firewall ở gateway |
| Chị Lan đi công tác vẫn mở `SRV-01` an toàn | VPN, dựng bằng IPsec |
| Biết ngay khi có máy dò quét cổng | IDS |
| Tự chặn luồng có dấu hiệu tấn công | IPS |

### 3.3. Chấm thiết kế hiện tại theo bốn tiêu chí
Tóm tắt: Áp dụng mục 2.3: so từng tiêu chí với hiện trạng để tìm điểm yếu.

Yêu cầu bài toán: Văn phòng Hà Nội có một đường Internet, còn dải dự phòng `10.20.3.0/24`, chưa đặt ưu tiên, chưa có chính sách cho VLAN 99. Chấm từng tiêu chí.

| Tiêu chí | Hiện trạng | Đánh giá |
|---|---|---|
| Chịu lỗi | Một đường Internet | Chưa đạt |
| Mở rộng | Còn `10.20.3.0/24` | Đạt |
| QoS | Chưa đặt ưu tiên | Chưa đạt |
| Bảo mật | VLAN 99 đi được mọi nơi | Chưa đạt |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: nghĩ khác VLAN là đã chặn được nhau

**Tình huống:** Minh bật định tuyến giữa các VLAN và báo cáo "khách không vào được kế toán vì khác VLAN".

**Chạy thử:** laptop khách `KHACH-01` (`10.20.2.250`) gửi gói tới `PC-KT-01` (`10.20.1.21`), chưa có chính sách.

| Bước | Ở đâu | Việc xảy ra |
|---|---|---|
| 1 | `KHACH-01` | Đích ngoài `10.20.2.240/28`, gửi cho gateway `10.20.2.241` |
| 2 | `R-01` | Đích thuộc VLAN 20, không có luật chặn, chuyển sang |
| 3 | `PC-KT-01` | Nhận gói từ máy khách |

**Vì sao:** theo mục 2.1, VLAN chỉ tách ở tầng 2; khi đã định tuyến, thiết bị tầng 3 chuyển mọi gói có đường đi nếu không có chính sách.

**Cách sửa:** đặt hai luật cho VLAN 99 ở mục 2.2 rồi chạy lại: ở bước 2, `10.20.1.21` thuộc `10.20.0.0/22`, khớp luật 1, gói bị chặn.

### Bảng quyết định

| Câu hỏi | Lựa chọn |
|---|---|
| Hai VLAN cần nói chuyện? | Định tuyến ở thiết bị tầng 3 |
| Một VLAN chỉ được ra Internet? | Luật chặn mạng nội bộ đặt trước luật cho phép |
| Một đường hỏng làm dừng cả văn phòng? | Thêm đường dự phòng |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi hai luật chính sách viết bằng chữ và năm gói tin, hỏi tôi gói nào được qua. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói khác VLAN là tự chặn nhau, đối chiếu bảng chạy thử ở Mục 4.

**Câu 1.** Chính sách VLAN 99 có luật 1 chặn tới `10.20.0.0/22`, luật 2 cho phép mọi đích khác. `KHACH-01` gửi gói tới `SRV-01` (`10.20.2.200`). Kết quả?
- A. Cho qua theo luật 2
- B. Cho qua, vì luật không nhắc VLAN 40
- C. Chặn theo luật 2
- D. Chặn theo luật 1, vì đích thuộc `10.20.0.0/22`

**Câu 2.** Văn phòng muốn khi đường Internet của một nhà mạng hỏng, nhân viên vẫn đặt tour được. Đây là tiêu chí nào?
- A. Khả năng chịu lỗi
- B. Khả năng mở rộng
- C. QoS
- D. Bảo mật

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- RFC 4301, Security Architecture for the Internet Protocol: https://www.rfc-editor.org/rfc/rfc4301

Tự học thêm: nêu một mạng em biết nên có VLAN chỉ ra Internet.
