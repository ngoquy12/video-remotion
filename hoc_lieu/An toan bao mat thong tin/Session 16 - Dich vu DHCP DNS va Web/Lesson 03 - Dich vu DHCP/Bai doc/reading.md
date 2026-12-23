# Dịch vụ DHCP

## 1. Bài toán: máy mới PC-05 và máy in PRN-01

*Hình 1.1: PC-05 xin cấu hình từ R-01 qua bốn bản tin; PRN-01 nhận địa chỉ giữ chỗ*

Phòng kinh doanh nhận thêm `PC-05`. Minh định gõ tay địa chỉ IP, gateway, DNS cho từng máy mới và máy in `PRN-01`.

Chị Hạnh ngăn lại vì hai rủi ro: gõ trùng địa chỉ thì hai máy chập chờn đúng giờ chốt đơn; gõ sai gateway ở máy nào thì máy đó không mở được trang đặt tour.

Minh cần hiểu DHCP cấp cấu hình thế nào, khi nào thất bại, ai lợi dụng được.

## 2. Khái niệm và cơ chế

### 2.1. Bốn bước DORA

**DHCP** (Dynamic Host Configuration Protocol, giao thức cấp cấu hình mạng tự động) chạy trên UDP 67 (máy chủ) và 68 (máy khách). `R-01` (MAC `...:F1`) là máy chủ DHCP cho mạng HN-NV; `PC-05` có MAC `...:05`.

<!-- static title="Địa chỉ của bốn gói khi PC-05 xin cấu hình" -->
```text
Bước          IP nguồn     IP đích            MAC nguồn            MAC đích
Discover      0.0.0.0      255.255.255.255    AA:00:00:00:00:05    FF:FF:FF:FF:FF:FF
Offer         10.20.0.1    10.20.0.105        AA:00:00:00:00:F1    AA:00:00:00:00:05
Request       0.0.0.0      255.255.255.255    AA:00:00:00:00:05    FF:FF:FF:FF:FF:FF
Acknowledge   10.20.0.1    10.20.0.105        AA:00:00:00:00:F1    AA:00:00:00:00:05
```

- **DORA**: tên tắt của bốn bước Discover, Offer, Request, Acknowledge (ACK).
- **Discover** (tìm máy chủ): chưa có địa chỉ, chưa biết máy chủ nào, `PC-05` dùng nguồn `0.0.0.0` và gửi broadcast cho cả LAN.
- **Offer** (đề nghị): máy chủ đề nghị một địa chỉ còn trống, gửi tới MAC của `PC-05` (hoặc broadcast nếu máy khách yêu cầu).
- **Request** (yêu cầu): vẫn là broadcast, để mọi máy chủ DHCP biết `PC-05` chọn đề nghị của máy chủ nào.
- **Acknowledge** (xác nhận): `R-01` chốt việc cấp; lúc này `PC-05` mới dùng địa chỉ.

### 2.2. Thông tin được cấp, thời gian thuê và giữ chỗ

| Thông tin trong ACK | Giá trị cho `PC-05` |
|---|---|
| Địa chỉ IP, subnet mask | `10.20.0.105`, `/23` |
| Default gateway | `10.20.0.1` |
| Máy chủ DNS | `10.20.2.200` (`SRV-01`) |
| Thời gian thuê | 8 ngày (minh họa) |

- **Pool** (kho địa chỉ): dải máy chủ được cấp. Kho của `R-01` gồm 500 địa chỉ, từ `10.20.0.11` đến `10.20.1.254`.
- **Lease** (thời gian thuê): địa chỉ cho mượn có hạn; hết hạn không gia hạn thì máy chủ thu hồi.
- **Gia hạn**: dùng được một nửa thời gian thuê, `PC-05` gửi Request thẳng tới `R-01`, không cần Discover lại.
- **Reservation** (giữ chỗ): máy chủ gắn cố định một địa chỉ với một MAC. `R-01` giữ `10.20.0.50` cho MAC `...:50` của `PRN-01`. Máy in vẫn xin qua DORA nhưng luôn nhận `10.20.0.50`, nên máy khác luôn tìm thấy nó.

### 2.3. Hai điều kiện thành công và hai kiểu lợi dụng

| Điều kiện | Khi không đạt |
|---|---|
| Discover đến được máy chủ | Không có Offer |
| Máy chủ còn địa chỉ trong kho | Không có gì để đề nghị |

- **Cùng LAN**: router không chuyển tiếp broadcast; máy chủ ở mạng khác thì router phải bật **DHCP relay** (chuyển tiếp DHCP), học sau.
- **APIPA**: không đạt một điều kiện, Windows tự gán `169.254.x.x` (Session 12); máy không ra khỏi LAN và định kỳ xin lại.
- **DHCP starvation** (làm cạn kho địa chỉ): một máy trong LAN giả hàng trăm MAC để thuê hết 500 địa chỉ. Máy thật bật lên chỉ còn nhận `169.254.x.x`.
- **Máy chủ DHCP giả** (rogue DHCP, Session 04): Discover là broadcast nên máy lạ cũng nghe được và gửi Offer với gateway hay DNS trỏ về chính nó. Kẻ xấu thường làm cạn kho trước để chỉ còn Offer giả.
- **Phòng ngừa**: không cho thiết bị lạ cắm vào mạng; theo dõi số địa chỉ đã cấp; trên switch có DHCP snooping (chỉ cổng nối máy chủ thật được gửi Offer) và port security (giới hạn số MAC mỗi cổng), học sau.

### 2.4. Mô phỏng cấp địa chỉ trong mạng HN-NV

Chọn tình huống, bấm Tiếp theo để xem địa chỉ từng gói DORA của `PC-05`, lúc `R-01` hết địa chỉ khiến `PC-05` tự gán `169.254.x.x`, và lúc `PRN-01` nhận địa chỉ giữ chỗ.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt 2.1 (ai nhận gói nào), 2.2 (đọc cấu hình), 2.3 (chẩn đoán).

### 3.1. Máy nào nghe thấy gói DHCP của PC-05
Tóm tắt: Áp dụng mục 2.1: gói broadcast tới mọi máy, gói gửi đúng MAC chỉ tới một máy.

Yêu cầu bài toán: `PC-05` (MAC `...:05`) xin địa chỉ từ `R-01`; `PC-06` cùng nối `SW-01`. `PC-06` nhận được gói nào?

| Gói | MAC đích | `PC-06` nhận? |
|---|---|---|
| Discover, Request | Broadcast | Có, rồi bỏ qua vì không phải máy chủ DHCP |
| Offer, ACK | `...:05` | Không |

Máy lạ trong LAN cũng nhận broadcast, nên máy chủ DHCP giả nghe được Discover.

### 3.2. Đọc cấu hình PC-05 nhận được
Tóm tắt: Áp dụng mục 2.2: đọc thông tin được cấp và tính ngày gia hạn.

Yêu cầu bài toán: Đọc cấu hình của `PC-05` dưới đây: ai cấp, thuê bao lâu, ngày nào xin gia hạn?

<!-- static title="Cấu hình mạng của PC-05 (minh họa, rút gọn)" -->
```text
IPv4 Address . . . : 10.20.0.105
Subnet Mask  . . . : 255.255.254.0
Lease Obtained . . : Monday, November 9, 2026 8:00:00 AM
Lease Expires  . . : Tuesday, November 17, 2026 8:00:00 AM
Default Gateway  . : 10.20.0.1
DHCP Server  . . . : 10.20.0.1
DNS Servers  . . . : 10.20.2.200
```

| Câu hỏi | Trả lời |
|---|---|
| Ai cấp | `R-01` (dòng `DHCP Server`) |
| Thuê bao lâu | 9/11 đến 17/11: 8 ngày |
| Xin gia hạn | Sau 4 ngày: 13/11 |

### 3.3. Chẩn đoán ba máy không lấy được địa chỉ
Tóm tắt: Áp dụng mục 2.3: tìm điều kiện bị phá trong từng phiếu.

Yêu cầu bài toán: Kho của `R-01` có 500 địa chỉ. Xác định nguyên nhân của ba phiếu báo lỗi.

| Phiếu | Dấu hiệu | Nguyên nhân |
|---|---|---|
| A | Máy chủ DHCP chuyển sang `SRV-01` ở HN-SRV; máy mới nhận `169.254.x.x` | Thiếu relay |
| B | Kho 500/500 đã cấp, đa số cho MAC lạ ở một cổng | Starvation |
| C | `PC-07` có `DHCP Server` là `10.20.0.77` | Máy chủ DHCP giả |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: đặt tay máy in bằng địa chỉ nằm trong kho

**Tình huống:** Minh đặt tay `PRN-01` địa chỉ `10.20.0.50`, không tạo giữ chỗ trên `R-01`.

**Chạy thử:** theo dõi một tuần (minh họa).

| Thời điểm | `R-01` coi `.50` là | Việc xảy ra |
|---|---|---|
| Thứ Hai | Trống | `PRN-01` dùng `.50` |
| Thứ Bảy, máy in tắt | Trống | `R-01` cấp `.50` cho `PC-08` |
| Thứ Hai tuần sau | Đã cho thuê | Máy in bật lại, trùng địa chỉ, in chập chờn |

**Vì sao:** theo mục 2.2, `R-01` chỉ biết địa chỉ đã cho thuê hoặc giữ chỗ; địa chỉ đặt tay trong kho bị coi là trống.

**Cách sửa:** cho `PRN-01` xin qua DHCP và giữ chỗ `10.20.0.50` cho MAC `...:50`; nếu đặt tay thì chọn địa chỉ ngoài kho.

### Bảng quyết định

| Dấu hiệu | Nguyên nhân | Việc làm |
|---|---|---|
| `169.254.x.x`, máy chủ khác mạng | Thiếu relay | Báo bật relay |
| `169.254.x.x`, kho đầy | Starvation | Tìm MAC lạ, báo IT |
| `DHCP Server` lạ | DHCP giả | Rút máy lạ, báo IT |
| Máy in đổi địa chỉ | Chưa giữ chỗ | Giữ chỗ theo MAC |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi bốn gói DHCP chỉ ghi IP nguồn, đích; hỏi tôi gói nào là bước nào, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói Request gửi thẳng tới `R-01`, đối chiếu bảng ở mục 2.1: Request có đích `255.255.255.255`.

**Câu 1.** Vì sao gói Discover đầu tiên của `PC-05` có IP nguồn `0.0.0.0`?
- A. `PC-05` chưa có địa chỉ IP
- B. Đó là địa chỉ của `R-01`
- C. Discover gửi cho máy chủ DNS
- D. Router đã xóa địa chỉ nguồn

**Câu 2.** Máy chủ DHCP đặt ở mạng HN-SRV, router chưa bật DHCP relay. Vì sao `PC-05` ở HN-NV không nhận được Offer?
- A. Máy chủ đã hết địa chỉ
- B. `PC-05` chưa có MAC
- C. Router không chuyển tiếp broadcast
- D. DHCP chạy trên TCP

Tài liệu tham khảo
- RFC 2131, DHCP: https://www.rfc-editor.org/rfc/rfc2131
- RFC 3927, địa chỉ link-local IPv4: https://www.rfc-editor.org/rfc/rfc3927
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics

Tự học thêm: chạy `ipconfig /all`, tìm dòng `DHCP Server` và `Lease Expires`.
