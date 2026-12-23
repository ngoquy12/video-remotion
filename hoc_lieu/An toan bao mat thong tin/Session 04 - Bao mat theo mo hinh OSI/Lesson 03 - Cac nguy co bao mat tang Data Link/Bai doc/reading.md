# Các nguy cơ bảo mật tầng Data Link

## 1. Bài toán: chiếc laptop lạ ở cổng 15

*Hình 1.1: Máy lạ ở cổng 15 trả lời giả, bản tin của PC-01 đi nhầm tới nó*

Chị Lan báo trang `www.saobien.example` lúc vào được lúc không. Minh thấy một laptop lạ cắm ở cổng 15 của `SW-01` trong phòng họp, tạm gọi là `LAPTOP-LA`.

Minh định khởi động lại thiết bị. Chị Hạnh ngăn lại vì hai rủi ro: máy lạ có thể đọc thông tin khách đặt tour; mạng gián đoạn giờ chốt đơn thì khách hủy tour.

Minh cần biết kẻ xấu ở trong LAN làm được gì ở tầng 2 và cách nhận ra.

## 2. Khái niệm và cơ chế

### 2.1. Tầng 2, switch và phạm vi LAN

Tầng 2 (Data Link, liên kết dữ liệu) chuyển frame trong một LAN bằng địa chỉ MAC; thiết bị tiêu biểu là switch. Mô hình TCP/IP gộp tầng 1 và 2 thành tầng Network Access (truy cập mạng).

| Câu hỏi | Ở LAN Hà Nội |
|---|---|
| Thiết bị tầng 2 | `SW-01`, `AP-01` |
| Frame đi tới đâu | Chỉ trong LAN, dừng ở `R-01` |
| Ai gửi được frame tới `PC-01` | Thiết bị nối vào `SW-01` hoặc `AP-01` |

- **Tấn công trong LAN** (tấn công tầng 2) cần thiết bị của kẻ xấu ở trong LAN: cắm vào cổng switch, vào Wi-Fi, hoặc một máy nhân viên nhiễm mã độc.
- **Vì sao nguy hiểm**: lưu lượng trong LAN không qua `R-01` nên bộ lọc ở `R-01` không thấy; các giao thức trong LAN mặc định tin nhau. Nhiều cuộc tấn công xuất phát từ bên trong.

### 2.2. ARP giả mạo

`PC-01` cần MAC của thiết bị nhận để đóng frame nhưng thường chỉ biết IP. **ARP** (Address Resolution Protocol, giao thức phân giải địa chỉ): máy hỏi cả LAN "IP này có MAC gì", tin câu trả lời và ghi vào **bảng ARP** (ARP table, bảng cặp IP và MAC).

| Bảng ARP của `PC-01` | Trước | Sau khi `LAPTOP-LA` trả lời giả |
|---|---|---|
| `192.168.10.1` (`R-01`) | `AA:00:00:00:00:F1` | `CC:00:00:00:00:99` |
| `192.168.10.10` (`SRV-01`) | `AA:00:00:00:00:10` | Không đổi |

- **ARP giả mạo** (ARP spoofing): máy kẻ xấu tự nhận có MAC của IP khác, ở đây là IP của `R-01`. Máy hỏi không kiểm tra nên ghi câu trả lời sai.
- **Hậu quả**: frame ra ngoài của `PC-01` mang MAC đích của `LAPTOP-LA`; `SW-01` vẫn làm đúng, chuyển ra cổng 15. Máy lạ đọc được phần không mã hóa, có thể giữ lại làm mất kết nối.

### 2.3. DHCP giả mạo và tấn công máy chủ từ trong LAN

**DHCP** (Dynamic Host Configuration Protocol, giao thức cấp cấu hình mạng tự động): máy vừa vào mạng gửi broadcast xin cấu hình; máy chủ DHCP trả lời IP, default gateway, máy chủ DNS. Giả định `R-01` là máy chủ DHCP.

| Cấu hình cho `PC-03` | `R-01` cấp | `LAPTOP-LA` cấp |
|---|---|---|
| Default gateway | `192.168.10.1` | `192.168.10.99` (chính nó) |

- **DHCP giả mạo** (rogue DHCP): máy chủ DHCP lạ cấp sai thông tin, ví dụ sai gateway. Máy thường nhận câu trả lời đến trước; khi đó bản tin ra ngoài của `PC-03` tới `LAPTOP-LA`.
- **Tấn công máy chủ từ trong LAN**: `LAPTOP-LA` tới `SRV-01` qua `SW-01`, không qua `R-01`, để dò mật khẩu trang quản trị hay gửi dồn dập yêu cầu.
- **Phòng ngừa bằng chính sách**: không cho thiết bị lạ cắm vào mạng; định kỳ so bảng MAC với danh sách thiết bị; báo cáo bất thường như mất mạng đột ngột, lỗi chứng chỉ ở trang quen, gateway lạ.

### 2.4. Mô phỏng: máy lạ trả lời giả

Chọn tình huống, bấm Tiếp theo để xem bảng ARP của `PC-01`, đường đi của bản tin, cách phát hiện và trường hợp DHCP giả mạo.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ lần lượt áp dụng mục 2.1 (ai ở trong LAN), 2.2 (đọc bảng ARP), 2.3 (nhận diện bất thường).

### 3.1. Thiết bị nào gửi được frame tới PC-01
Tóm tắt: Áp dụng mục 2.1: chỉ thiết bị trong LAN gửi được frame tới máy khác.

Yêu cầu bài toán: Thiết bị nào gửi được frame trực tiếp tới `PC-01`?

| Thiết bị | Trong LAN Hà Nội? |
|---|---|
| Máy trên Internet | Không |
| `PC-DN-01` ở Đà Nẵng | Không |
| `LAPTOP-LA` ở cổng 15 | Có |
| Điện thoại khách dùng Wi-Fi `AP-01` | Có |

Tấn công tầng 2 có thể bắt đầu từ hai thiết bị cuối.

### 3.2. Đọc bảng ARP của PC-01
Tóm tắt: Áp dụng mục 2.2: so bảng ARP với danh sách thiết bị để tìm dòng giả mạo.

Yêu cầu bài toán: Bảng ARP của `PC-01` lúc mạng chập chờn như dưới. Dòng nào sai?

<!-- static title="Bảng ARP của PC-01 lúc xảy ra sự cố" -->
```text
Địa chỉ IP       Địa chỉ MAC
192.168.10.1     CC:00:00:00:00:99
192.168.10.10    AA:00:00:00:00:10
192.168.10.99    CC:00:00:00:00:99
```

| Dòng | Theo danh sách thiết bị | Kết luận |
|---|---|---|
| IP của `R-01` | MAC phải là `...:F1` | Sai |
| IP của `SRV-01` | MAC `...:10` | Đúng |
| `192.168.10.99` | Không có | Thiết bị lạ |

Hai IP cùng một MAC là dấu hiệu đáng ngờ; bản tin ra Internet bị gửi nhầm.

### 3.3. Nhận diện bất thường
Tóm tắt: Áp dụng mục 2.3: mỗi dấu hiệu ứng với một loại nguy cơ.

Yêu cầu bài toán: Xếp ba dấu hiệu chị Hạnh ghi được vào đúng loại nguy cơ.

| Dấu hiệu | Loại nguy cơ |
|---|---|
| `PC-03` nhận gateway `192.168.10.99` | DHCP giả mạo |
| Bảng MAC có MAC lạ ở cổng 15 | Thiết bị lạ |
| `SRV-01` ghi nhiều lần đăng nhập sai từ `192.168.10.99` | Tấn công máy chủ từ trong LAN |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: thấy frame ra cổng 15 thì kết luận SW-01 hỏng

**Tình huống:** Minh thấy frame `PC-01` gửi ra Internet đi ra cổng 15 thay vì cổng 24, liền khởi động lại `SW-01`.

**Chạy thử:** lần theo frame trước và sau khi khởi động lại.

| Bước | Bảng ARP: MAC ứng với `R-01` | Cổng ra |
|---|---|---|
| 1. Trước khi khởi động lại | Của `LAPTOP-LA` | 15 |
| 2. Bảng MAC vừa bị xóa | Của `LAPTOP-LA` | Mọi cổng còn lại |
| 3. Switch học lại | Của `LAPTOP-LA` | 15 |

**Vì sao:** theo mục 2.2, `SW-01` chuyển đúng theo MAC đích. Chỗ sai là bảng ARP của `PC-01`; khởi động lại switch không gỡ máy lạ.

**Cách sửa:** tìm cổng của MAC lạ trong bảng MAC, rút thiết bị, báo cáo; rồi để `PC-01` hỏi lại MAC của `R-01`.

### Bảng quyết định

| Dấu hiệu | Nghi ngờ |
|---|---|
| MAC lạ ở cổng không có trong danh sách | Thiết bị lạ |
| IP của `R-01` ứng với MAC lạ | ARP giả mạo |
| Default gateway lạ | DHCP giả mạo |
| Đăng nhập sai liên tục vào `SRV-01` từ trong LAN | Tấn công máy chủ |

Gặp dấu hiệu nào cũng báo IT.

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi một bảng ARP và một bảng MAC, hỏi tôi dòng nào đáng ngờ. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói switch chuyển sai cổng khi bị ARP giả mạo, đối chiếu bảng ba bước ở Mục 4.

**Câu 1.** Khi `PC-01` bị ARP giả mạo, bảng nào chứa thông tin sai?
- A. Bảng MAC của `SW-01`
- B. Bảng định tuyến của `R-01`
- C. Bảng ARP của `PC-01`
- D. Cấu hình DHCP của `R-01`

**Câu 2.** Vì sao máy ở Đà Nẵng không trực tiếp làm ARP giả mạo được với `PC-01`?
- A. Máy ở Đà Nẵng không có MAC
- B. Frame tầng 2 chỉ đi trong một LAN
- C. `R-01` mã hóa mọi frame
- D. `PC-01` không dùng ARP

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- RFC 826, giao thức ARP: https://www.rfc-editor.org/rfc/rfc826
- RFC 2131, giao thức DHCP: https://www.rfc-editor.org/rfc/rfc2131

Tự học thêm: xem bảng ARP trên máy mình bằng lệnh `arp -a`; port security, DHCP snooping, Dynamic ARP Inspection là các biện pháp trên switch, học sau.
