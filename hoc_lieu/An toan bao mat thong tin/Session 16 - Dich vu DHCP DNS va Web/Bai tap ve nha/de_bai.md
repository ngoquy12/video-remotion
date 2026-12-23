# Bài tập về nhà – Session 16: Dịch vụ DHCP, DNS và Web

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: công ty du lịch Sao Biển dùng khối địa chỉ riêng `10.20.0.0/22`. Minh là nhân viên hỗ trợ IT, chị Hạnh là quản trị hệ thống, chị Lan là nhân viên kinh doanh. Bảng địa chỉ dùng chung cho mọi bài:

| Thiết bị hoặc mạng | Địa chỉ IP | Địa chỉ MAC | Ghi chú |
|---|---|---|---|
| HN-NV (nhân viên Hà Nội) | `10.20.0.0/23`, mask `255.255.254.0` | | Gateway `10.20.0.1` |
| `R-01`, cổng `g0/1` phía HN-NV | `10.20.0.1` | `AA:00:00:00:00:F1` | Máy chủ DHCP cho HN-NV |
| `PC-01` | `10.20.0.21` (nhận qua DHCP) | `AA:00:00:00:00:01` | Máy của chị Lan |
| `PRN-01` (máy in) | `10.20.0.50` (giữ chỗ trên `R-01`) | `AA:00:00:00:00:50` | |
| HN-SRV (máy chủ Hà Nội) | `10.20.2.192/27` | | Gateway `10.20.2.193` |
| `SRV-01` | `10.20.2.200` | | Nginx phục vụ `tour.saobien.example` ở TCP 443 (TCP 80 chỉ chuyển hướng sang 443); DNS nội bộ ở UDP 53; thư mục dùng chung (SMB) ở TCP 445 |
| DN-NV (nhân viên Đà Nẵng) | `10.20.2.0/25` | | Gateway `10.20.2.1` (`R-02`) |
| `PC-DN-01` | `10.20.2.21` | | Máy ở chi nhánh Đà Nẵng |
| Website công khai `www.saobien.example` | `198.51.100.40` | | Nhà cung cấp hosting |

Cấu hình DHCP của `R-01` cho HN-NV (minh họa, như bài đọc Lesson 03): kho địa chỉ (pool) `10.20.0.11` đến `10.20.1.254`; `10.20.0.1` đến `10.20.0.10` dành cho thiết bị đặt tay; cấp mask `255.255.254.0`, gateway `10.20.0.1`, DNS `10.20.2.200`; thời gian thuê 8 ngày.

Quy ước dùng trong mọi bài, trừ khi đề ghi khác:

- Máy khách DHCP không yêu cầu nhận bằng broadcast, nên Offer và ACK gửi tới đúng MAC của máy khách và địa chỉ được đề nghị.
- Bỏ qua các bản tin ARP: coi như mọi máy đã biết MAC cần dùng.
- Frame Ethernet tối đa 1518 byte = 18 (header và trailer Ethernet) + 20 (header IPv4) + 20 (header TCP) + 1460 (MSS). Header IPv4 và TCP không có phần tùy chọn, header UDP 8 byte. Không xét độ dài tối thiểu của frame và phần TLS thêm vào khi tính byte của HTTPS.
- Kết quả lệnh, nhật ký, bản ghi bắt gói, phản hồi HTTP trong các bài là minh họa, không chép từ thiết bị thật. Các dải `198.51.100.x`, `203.0.113.x` và tên `.example` dành cho tài liệu.

Mọi bài về DHCP starvation và máy chủ DHCP giả chỉ yêu cầu nhận biết, phân tích và phòng ngừa. Không bài nào yêu cầu thực hiện tấn công, giả MAC, dựng máy chủ DHCP hay DNS giả, cài hay chạy công cụ tấn công, kể cả trên mạng hay máy của mình.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài. Bài có phép tính phải ghi các bước. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Khớp dịch vụ với port và giao thức tầng 4

Mức AI: AI-0.

Sáng thứ Hai, Minh lọc nhật ký tường lửa (minh họa) của `PC-01` từ lúc máy bật và chép ra 8 luồng, không theo thứ tự thời gian:

| Dòng | Nguồn | Đích | Giao thức tầng 4 |
|---|---|---|---|
| 1 | `10.20.0.21:50102` | `198.51.100.40:80` | TCP |
| 2 | `10.20.0.21:50100` | `10.20.2.200:53` | UDP |
| 3 | `0.0.0.0:68` | `255.255.255.255:67` | UDP |
| 4 | `10.20.0.21:50103` | `10.20.2.200:445` | TCP |
| 5 | `10.20.0.21:50101` | `10.20.2.200:443` | TCP |
| 6 | `10.20.0.21:50104` | `198.51.100.40:21` | TCP |
| 7 | `10.20.0.21:50105` | `10.20.2.200:3389` | TCP |
| 8 | `10.20.0.21:50106` | `10.20.2.200:80` | TCP |

Đầu vào: 8 luồng trên và bảng địa chỉ chung.
Đầu ra: (1) bảng 8 dòng ghi dịch vụ, nhóm dịch vụ (dịch vụ IP, web, truyền tệp, hoặc "ngoài ba nhóm") và cặp giao thức – port của phía máy chủ; (2) bảng tra 6 dịch vụ DHCP, DNS, HTTP, HTTPS, FTP, SMB: giao thức tầng 4, port phía máy chủ (DHCP ghi thêm port phía máy khách); (3) trong 8 dòng, dòng nào phải xảy ra đầu tiên khi máy vừa bật, dòng nào ngay sau đó, vì sao; (4) vì sao dòng 3 có IP nguồn `0.0.0.0`.

| Dòng | Dịch vụ | Nhóm | Giao thức và port phía máy chủ |
|---|---|---|---|
| 1 | (?) | (?) | (?) |

### C2. Một frame Ethernet chở trang lịch trình

Mức AI: AI-0.

`PC-01` mở trang lịch trình tour trên `SRV-01`; `SRV-01` cần gửi 7.000 byte dữ liệu ứng dụng bằng TCP qua Ethernet. Minh ghi 6 sự việc (minh họa) trong cùng kết nối: (a) trước khi gửi yêu cầu, hai máy trao đổi SYN, SYN + ACK, ACK; (b) một segment mất, `SRV-01` không nhận được ACK và gửi lại; (c) `PC-01` bận, báo window nhỏ đi, `SRV-01` gửi chậm lại; (d) mạng thông thoáng, `PC-01` báo window lớn hơn; (e) cáp của `PC-01` bị rút, `SRV-01` gửi lại vài lần rồi báo lỗi; (f) `PC-01` báo window 0, `SRV-01` dừng gửi.

Đầu vào: 7.000 byte dữ liệu, 6 sự việc, quy ước frame 1518 byte.
Đầu ra: (1) bảng 4 phần của frame lớn nhất: số byte, tầng; (2) bảng frame chở 7.000 byte: dữ liệu, độ dài từng frame, tổng byte trên đường truyền, tỉ lệ dữ liệu ứng dụng trên tổng (%, hai chữ số thập phân); (3) header TCP thêm 12 byte tùy chọn, frame vẫn tối đa 1518 byte: mỗi segment chở tối đa bao nhiêu byte dữ liệu; (4) bảng 6 sự việc ghi tính năng TCP: thiết lập kết nối, truyền tin cậy hoặc điều khiển luồng.

| Frame | Dữ liệu (byte) | Độ dài frame (byte) |
|---|---|---|
| 1 | (?) | (?) |

### C3. Đọc tên miền phân cấp và bản ghi

Mức AI: AI-0.

Chị Hạnh đưa Minh 7 tên lấy từ nhật ký DNS của `SRV-01`: (1) `.`; (2) `vn`; (3) `com.`; (4) `dantri.com`; (5) `dhcp.dantri.com.`; (6) `tour.saobien.example`; (7) `saobien.example.`. Chị cũng chép 4 bản ghi trên DNS nội bộ (minh họa):

| Tên | Giá trị |
|---|---|
| `tour.saobien.example.` | `10.20.2.200` |
| `in.saobien.example.` | `10.20.0.50` |
| `in.saobien.example.` | `2001:db8:10::50` |
| `www.saobien.example.` | `198.51.100.40` |

Đầu vào: 7 tên và 4 bản ghi trên.
Đầu ra: (1) bảng 7 dòng ghi cấp (gốc, tên miền cấp cao, tên miền, tên con), đã viết dạng FQDN chưa, cách viết FQDN; (2) đường đi trên cây từ gốc xuống `tour.saobien.example.`, ghi đủ từng cấp; (3) loại bản ghi (`A` hay `AAAA`) của 4 dòng, kèm bằng chứng là một lệnh `python -c` dùng `ipaddress` bạn tự chạy; (4) bản ghi `in.saobien.example.` trỏ tới `10.20.0.50` luôn đúng nhờ cấu hình nào trên `R-01`.

| Tên | Cấp | Đã là FQDN? | Viết dạng FQDN |
|---|---|---|---|
| (1) `.` | (?) | (?) | (?) |

### C4. Đọc phản hồi HTTP và mã trạng thái

Mức AI: AI-0.

Minh kiểm tra trang đặt tour bằng `curl -sI` từ `PC-01` và nhận 5 phản hồi (minh họa, rút gọn):

```text
(1) curl -sI http://tour.saobien.example/
HTTP/1.1 301 Moved Permanently
Server: nginx
Location: https://tour.saobien.example/

(2) curl -sI https://tour.saobien.example/
HTTP/1.1 200 OK
Server: nginx
Content-Type: text/html; charset=utf-8

(3) curl -sI https://tour.saobien.example/tour-ha-long-2019
HTTP/1.1 404 Not Found
Server: nginx

(4) curl -sI https://tour.saobien.example/dat-cho
HTTP/1.1 500 Internal Server Error
Server: nginx

(5) curl -sI https://tour.saobien.example/anh/vinh-ha-long.jpg
HTTP/1.1 200 OK
Content-Type: image/jpeg
```

Đầu vào: 5 phản hồi trên.
Đầu ra: (1) bảng 5 dòng ghi mã, nhóm mã (thành công, chuyển hướng, lỗi phía yêu cầu, lỗi phía server), ý nghĩa, ai xử lý tiếp; (2) với phản hồi 1: yêu cầu đã đi tới port nào, giao thức tầng 4 nào, trình duyệt làm gì tiếp và yêu cầu kế tiếp tới port nào; (3) khi nhận được phản hồi 3 hoặc 4, việc phân giải DNS và kết nối TCP tới `SRV-01` đã thành công chưa, vì sao; (4) trong phản hồi 2, chỉ ra dòng trạng thái và các dòng header.

| Phản hồi | Mã | Nhóm mã | Ý nghĩa | Ai xử lý tiếp |
|---|---|---|---|---|
| 1 | (?) | (?) | (?) | (?) |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. DORA và gia hạn của PC-09

Mức AI: AI-0.

Sáng thứ Hai 16/11/2026 lúc 8:00, máy mới `PC-09` (MAC `AA:00:00:00:00:09`) cắm vào `SW-01` trong HN-NV, chưa có địa chỉ. `R-01` đề nghị địa chỉ `10.20.0.109`. Bốn ngày sau, `PC-09` xin gia hạn thuê. `PC-06` nối cùng `SW-01`.

| Bước | Bản tin | Bên gửi | MAC nguồn | MAC đích | IP nguồn | IP đích | Port nguồn | Port đích | Broadcast hay unicast |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Discover | (?) | (?) | (?) | (?) | (?) | (?) | (?) | (?) |
| 2 | Offer | (?) | (?) | (?) | (?) | (?) | (?) | (?) | (?) |
| 3 | Request | (?) | (?) | (?) | (?) | (?) | (?) | (?) | (?) |
| 4 | Acknowledge | (?) | (?) | (?) | (?) | (?) | (?) | (?) | (?) |
| 5 | Request (gia hạn) | (?) | (?) | (?) | (?) | (?) | (?) | (?) | (?) |
| 6 | Acknowledge (gia hạn) | (?) | (?) | (?) | (?) | (?) | (?) | (?) | (?) |

Đầu vào: bảng trên, bảng địa chỉ chung, cấu hình DHCP của `R-01`.
Đầu ra: (1) bảng 6 dòng điền đủ mọi ô "(?)"; (2) năm thông tin bản tin bước 4 cấp cho `PC-09` và thời điểm gửi bản tin bước 5; (3) bản tin nào `PC-06` nhận được; (4) 1 câu: vì sao bước 3 vẫn broadcast dù `PC-09` đã biết `R-01`; (5) kiểm `10.20.0.109` thuộc HN-NV và thuộc kho, không trùng địa chỉ giữ chỗ, bằng một lệnh `python -c` bạn tự chạy.

### N2. Lần theo một lần phân giải DNS phân cấp

Mức AI: AI-0.

Lúc 9:00, chị Lan mở `email.dantri.com` trên `PC-01`. Bộ nhớ đệm của `PC-01` và `SRV-01` (resolver) đều trống, trừ địa chỉ các máy chủ gốc mà `SRV-01` luôn biết. Minh chép 8 bản tin (minh họa), không theo thứ tự:

| Mã | Bản tin |
|---|---|
| K | Máy chủ gốc trả lời `SRV-01`: hỏi tiếp máy chủ của `com` |
| L | `SRV-01` trả lời `PC-01`: `198.51.100.77` |
| M | `SRV-01` hỏi máy chủ có thẩm quyền của `dantri.com` |
| N | `PC-01` hỏi `SRV-01` (UDP 53): địa chỉ IPv4 của `email.dantri.com` |
| O | Máy chủ `com` trả lời `SRV-01`: hỏi tiếp máy chủ của `dantri.com` |
| P | `SRV-01` hỏi máy chủ gốc |
| Q | Máy chủ của `dantri.com` trả bản ghi `A`: `198.51.100.77`, TTL 600 giây |
| R | `SRV-01` hỏi máy chủ `com` |

Quy ước: `SRV-01` lưu cả kết quả cuối lẫn địa chỉ các máy chủ đã biết; mọi thứ đã lưu còn hạn trong suốt bài, trừ bản ghi có TTL ghi riêng.

Đầu vào: 8 bản tin và quy ước trên.
Đầu ra: (1) bảng 8 dòng xếp đúng thứ tự, ghi bên gửi, bên nhận, loại (câu hỏi, chỉ tiếp, kết quả cuối); (2) `PC-01` gửi mấy câu hỏi, `SRV-01` gửi ra ngoài mấy câu hỏi; (3) bảng 4 lần hỏi tiếp theo, ghi `SRV-01` hỏi ai và số câu hỏi ra ngoài: (a) 9:03 `PC-03` hỏi `email.dantri.com`; (b) 9:05 `PC-02` hỏi `ftp.dantri.com`; (c) 9:06 `PC-02` hỏi `tour.saobien.example`; (d) 9:20 `PC-03` hỏi lại `email.dantri.com`; (4) viết FQDN của tên ở (b).

| Thứ tự | Mã | Bên gửi | Bên nhận | Loại |
|---|---|---|---|---|
| 1 | (?) | (?) | (?) | (?) |

### N3. Chẩn đoán máy nhận 169.254.x.x

Mức AI: AI-0.

Trong một tuần, Minh nhận 6 phiếu (cấu hình minh họa): (a) `PC-14` ở tầng 2 mang `169.254.12.5`, mask `255.255.0.0`, không có gateway; 7 máy tầng 2 cùng lỗi, máy tầng 1 bình thường; dây nối switch tầng 2 `SW-03` lên `SW-01` bị tuột. (b) `PC-15` mang `169.254.200.3`; bảng thuê của `R-01` báo 500/500, mọi MAC đều có trong sổ thiết bị vì công ty vừa nhận 120 laptop thực tập sinh. (c) `PC-DN-05` ở Đà Nẵng mang `169.254.40.9`; hôm qua chị Hạnh tắt DHCP trên `R-02` để `R-01` cấp tập trung. (d) `PC-07` mang `10.20.0.37`, mask `255.255.254.0`, gateway `10.20.0.1`, `DHCP Server` `10.20.0.1`. (e) `PRN-01` mang `10.20.0.50`, `DHCP Server` `10.20.0.1`. (f) `PC-16` mang `10.20.1.30`, gateway `10.20.0.1`, `DHCP Enabled: No`.

Đầu vào: 6 phiếu, cấu hình DHCP của `R-01`.
Đầu ra: (1) bảng 6 dòng; (2) kiểm bằng `python -c` các địa chỉ của (a), (b), (c) thuộc `169.254.0.0/16`, địa chỉ của (f) thuộc kho; (3) `PC-14` có `ping` được `PC-17` (cùng tầng 2, mang `169.254.90.4`) và `10.20.0.1` không, vì sao; (4) rủi ro của phiếu (f).

| Phiếu | DHCP thất bại? | Điều kiện không đạt | Việc cần làm |
|---|---|---|---|
| (a) | (?) | (?) | (?) |

### N4. Từ lúc bật máy đến lúc thấy trang đặt tour

Mức AI: AI-0.

`PC-01` vừa bật, bộ nhớ đệm trống; chị Lan gõ `https://tour.saobien.example`. Bản ghi bắt gói trên `PC-01` (minh họa, đã bỏ ARP) có 12 dòng, bị xáo thứ tự:

| Mã | Nội dung |
|---|---|
| a | TCP `[SYN]` từ `10.20.0.21:50320` tới `10.20.2.200:443` |
| b | DHCP Discover |
| c | DNS hỏi bản ghi `A` của `tour.saobien.example` |
| d | DHCP Acknowledge |
| e | HTTP `GET /` (đi trong kênh TLS) |
| f | TCP `[SYN, ACK]` |
| g | DHCP Offer |
| h | DNS trả lời `10.20.2.200` |
| i | TCP `[ACK]` kết thúc bắt tay |
| j | DHCP Request |
| k | Bắt tay TLS (gộp một dòng) |
| l | `HTTP/1.1 200 OK` mang 1460 byte dữ liệu |

Đầu vào: 12 dòng trên.
Đầu ra: (1) bảng 12 dòng xếp đúng thứ tự, ghi dịch vụ, giao thức tầng 4, port đích, broadcast hay unicast; (2) MAC đích của frame chở dòng c và dòng a, kèm lệnh `python -c` kiểm `10.20.2.200` có thuộc HN-NV không; (3) độ dài frame chở dòng l; (4) nếu dòng h không bao giờ tới, những dòng nào không xảy ra; nếu `R-01` hết địa chỉ, `PC-01` dừng ở đâu và mang địa chỉ gì.

| Thứ tự | Mã | Dịch vụ | Giao thức tầng 4 | Port đích | Broadcast hay unicast |
|---|---|---|---|---|---|
| 1 | (?) | (?) | (?) | (?) | (?) |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện câu trả lời của AI về DHCP, DNS và web

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Minh hỏi một trợ lý AI "tóm tắt DHCP, DNS và HTTP cho nhân viên mới" và nhận câu trả lời sau:

```text
1. Khi một máy mới bật, DHCP chạy trước để lấy địa chỉ IP, sau đó mới tới DNS và web.
2. DHCP Discover được gửi unicast tới địa chỉ IP của máy chủ DHCP, vì vậy máy khách phải biết trước địa chỉ máy chủ.
3. Nếu không nhận được cấu hình từ DHCP, Windows tự gán một địa chỉ 169.254.x.x; máy không có gateway nên không ra khỏi LAN.
4. DNS chỉ dùng TCP cổng 80 để bảo đảm câu trả lời luôn tới nơi.
5. Tên đầy đủ (FQDN) kết thúc bằng dấu chấm, ví dụ tour.saobien.example., dấu chấm cuối là gốc của cây DNS.
6. HTTPS là HTTP chạy trên cổng 8080.
7. Mã 404 nghĩa là máy chủ web bị lỗi, quản trị viên phải khởi động lại máy chủ.
8. Một frame Ethernet tối đa 1518 byte chở được tối đa 1460 byte dữ liệu TCP.
```

Đầu vào: câu trả lời trên và bảng địa chỉ chung.
Đầu ra: (1) chỉ ra mọi dòng sai, mỗi dòng kèm bằng chứng (dẫn chiếu RFC 2131, RFC 1035, RFC 9110, danh sách port của IANA, kết quả `curl -sI` hoặc `nslookup` bạn tự chạy có ngày giờ, hoặc ví dụ Sao Biển); (2) bản đã sửa; (3) bảng nhật ký đủ 8 dòng.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lý do | Bằng chứng |
|---|---|---|---|

### P2. Kho địa chỉ cạn: hết thật hay DHCP starvation

Mức AI: AI-0.

Kho 500 địa chỉ của `R-01` cạn hai lần. Minh ghi số liệu 10 phút ngay khi phát hiện (minh họa):

| Số liệu | Sự cố A: thứ Hai 9:00, hội thảo khách hàng | Sự cố B: Chủ nhật 23:00 |
|---|---|---|
| Địa chỉ đã cấp | 500 | 500 |
| MAC không có trong sổ thiết bị | 178, nhiều hãng khác nhau, đều qua `AP-01` | 402, số MAC liền nhau, cùng cổng 17 của `SW-01` |
| Số Discover `R-01` nhận trong 10 phút | 260 | 24.000 |

Theo sơ đồ đấu nối, cổng 15 đến 23 của `SW-01` để trống.

Đầu vào: bảng số liệu, sơ đồ đấu nối, thời gian thuê 8 ngày.
Đầu ra: (1) bảng tính cho mỗi sự cố: tỉ lệ kho đã dùng, tỉ lệ MAC lạ (%, một chữ số thập phân), số Discover mỗi giây (hai chữ số thập phân); (2) mỗi sự cố là hết địa chỉ hợp pháp hay nghi DHCP starvation, kèm 2 dấu hiệu; (3) sau sự cố B, nếu trong LAN xuất hiện thêm một máy chủ DHCP giả thì máy nhân viên bật lên sáng thứ Hai gặp nguy cơ gì; (4) 2 biện pháp phòng ngừa cho mỗi sự cố, mức khái niệm; vì sao thời gian thuê 8 ngày làm sự cố A kéo dài.

### P3. Trang đăng nhập chạy HTTP hay HTTPS

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; phân tích tự làm).

Chị Hạnh rà soát 3 trang (minh họa): (a) `http://tour.saobien.example:8080/quan-tri` là trang đăng nhập quản trị đơn hàng do một bạn thực tập dựng thử, không mã hóa; (b) trên laptop của một thực tập sinh mới, chưa được IT cài CA nội bộ của công ty, mở `https://tour.saobien.example/dang-nhap` thì trình duyệt cảnh báo "chứng chỉ không do tổ chức tin cậy cấp", bạn ấy đã bấm "vẫn tiếp tục" vài lần; (c) `https://tour.saobien.example/dang-nhap` có chứng chỉ hợp lệ cho `tour.saobien.example`. Chị Lan hỏi: "Cứ có ổ khóa là an toàn tuyệt đối phải không?"

Đầu vào: 3 trang trên.
Đầu ra: (1) bảng 3 dòng: giao thức, port, một máy lạ nghe được đường truyền trong LAN thấy được gì (địa chỉ, tên đăng nhập, mật khẩu, nội dung), mức rủi ro; (2) vì sao laptop ở (b) bị cảnh báo còn máy nhân viên thì không, có nên bấm "vẫn tiếp tục" không, nên xử lý thế nào; (3) đề xuất xử lý trang (a), gồm vai trò của mã 301; (4) trả lời câu hỏi của chị Lan: 2 việc HTTPS bảo vệ và 2 việc HTTPS không bảo vệ, mức khái niệm.

| Trang | Giao thức | Port | Máy nghe lén thấy được | Rủi ro |
|---|---|---|---|---|
| (a) | (?) | (?) | (?) | (?) |

### P4. Vì sao DHCP và DNS không bắt tay ba bước

Mức AI: AI-0.

Một đồng nghiệp đề xuất "chuyển mọi dịch vụ sang TCP cho chắc chắn". Minh lấy số liệu (minh họa): mỗi lượt đi về giữa `PC-01` và `SRV-01` mất 20 ms; một câu hỏi DNS mang 40 byte dữ liệu, câu trả lời mang 56 byte; mỗi ngày `PC-01` hỏi 300 tên chưa có trong bộ nhớ đệm. Quy ước: qua UDP, một lần hỏi gồm câu hỏi và câu trả lời; qua TCP, gồm 3 segment bắt tay rồi câu hỏi và câu trả lời, không tính các segment sau đó.

Đầu vào: số liệu và quy ước trên.
Đầu ra: (1) bảng so sánh một lần hỏi DNS qua UDP và qua TCP: số bản tin, số lượt đi về phải chờ, thời gian chờ, tổng byte header tầng 4, trường Length của hai datagram UDP; (2) nhân cho 300 lần hỏi mỗi ngày; (3) giải thích vì sao DHCP không thể dùng TCP ở bước Discover; (4) vì sao trang đặt tour vẫn phải dùng TCP; (5) kết luận về đề xuất, 3 câu.

| Tiêu chí | DNS qua UDP | DNS qua TCP |
|---|---|---|
| Số bản tin | (?) | (?) |

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Kế hoạch cấp phát DHCP cho HN-NV

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; kế hoạch và lý do tự làm).

Năm tới, HN-NV có thêm 2 máy in, 1 máy chấm công, 4 camera và một phòng họp khách nối Wi-Fi tạm vào HN-NV. Chị Hạnh muốn Minh đề xuất lại kế hoạch DHCP của `R-01`, chưa cần lệnh cấu hình.

Đầu vào: cấu hình DHCP hiện tại, mạng `10.20.0.0/23`, nội dung Lesson 03.
Đầu ra: (1) bảng dải địa chỉ: dải đặt tay, kho, số địa chỉ mỗi dải, kiểm bằng `python -c`; (2) bảng giữ chỗ cho mọi thiết bị cần địa chỉ không đổi (tên, MAC tự đặt dạng `AA:00:00:00:00:xx`, địa chỉ, lý do); (3) thông tin cấp và thời gian thuê, có lý do, kể cả cho thiết bị của khách; (4) 3 dấu hiệu theo dõi để sớm phát hiện kho cạn, starvation, máy chủ DHCP giả, kèm việc cần làm.

Tiêu chí: dải không chồng lấn và đủ cho nhu cầu; giữ chỗ đúng thiết bị, không đặt tay địa chỉ trong kho; thời gian thuê có lý do gắn với từng loại thiết bị; dấu hiệu theo dõi đo được và chỉ ở mức phòng ngừa.

### S2. Danh sách bản ghi cho DNS nội bộ của Sao Biển

Mức AI: AI-1.

Chị Hạnh muốn mọi máy nội bộ dùng tên thay địa chỉ: trang đặt tour, máy in, thư mục dùng chung, trang quản trị mạng của `R-01`, website công khai. HN-NV đã chạy dual stack với prefix `2001:db8:10::/64`.

Đầu vào: bảng địa chỉ chung, nội dung Lesson 04.
Đầu ra: (1) bảng tối thiểu 6 bản ghi: FQDN, loại (`A` hoặc `AAAA`), giá trị, ai dùng, chỉ nội bộ hay công khai; địa chỉ IPv6 tự đặt trong prefix trên và kiểm bằng `python -c`; (2) sơ đồ cây từ gốc tới mọi tên; (3) TTL đề xuất cho từng nhóm bản ghi và lý do, có tính tới ngày chuyển máy chủ; (4) kế hoạch kiểm tra sau khi thêm bản ghi: lệnh, kết quả mong đợi.

Tiêu chí: FQDN đúng cấp và có dấu chấm cuối; loại bản ghi khớp loại địa chỉ, địa chỉ đúng kế hoạch; TTL có lý do; kế hoạch kiểm tra làm theo được.

### S3. Quy định HTTPS cho các trang của Sao Biển

Mức AI: AI-1.

Sao Biển có 5 trang: trang giới thiệu tour, trang đăng nhập nhân viên, trang đặt chỗ có nhập số điện thoại, trang ảnh tour, trang quản trị `R-01`. Chị Hạnh cần một quy định một trang.

Đầu vào: nội dung Lesson 05, các phản hồi của bài C4 nếu cần.
Đầu ra: (1) bảng 5 trang: HTTP hay HTTPS, port, xử lý khi người dùng gõ `http://`, lý do; (2) trang lỗi cho mã 404 và 500: người dùng thấy gì, không được hiện gì; (3) lịch quản lý chứng chỉ số: ai theo dõi, nhắc gia hạn khi nào; (4) hướng dẫn 4 bước cho nhân viên khi trình duyệt cảnh báo chứng chỉ.

Tiêu chí: mọi trang có dữ liệu nhạy cảm dùng HTTPS và có chuyển hướng 301; trang lỗi hữu ích mà không lộ thông tin bên trong; lịch chứng chỉ rõ người, rõ thời điểm; hướng dẫn người không chuyên làm theo được.

### S4. Bảng theo dõi sức khỏe dịch vụ mạng

Mức AI: AI-1.

Mỗi sáng thứ Hai, phòng kinh doanh báo "mạng chậm", "không vào được trang". Chị Hạnh muốn Minh thiết kế một bảng theo dõi để biết sự cố nằm ở DHCP, DNS, TCP hay web.

Đầu vào: nội dung Lesson 01 đến 05.
Đầu ra: (1) bảng tối thiểu 8 chỉ số, ít nhất một chỉ số cho mỗi lesson (ví dụ tỉ lệ kho DHCP đã dùng, số máy mang `169.254.x.x`, tỉ lệ segment gửi lại, tỉ lệ mã 5xx): cách đo, ngưỡng cảnh báo tự đặt có lý do, việc cần làm; (2) thứ tự kiểm tra khi có báo lỗi, đi theo thứ tự máy mới bật; (3) thử bảng với 2 sự cố tự đặt và ghi chỉ số nào báo động.

Tiêu chí: chỉ số đo được và gắn đúng dịch vụ; ngưỡng có lý do; thứ tự kiểm tra hợp lý; 2 lần thử có kết quả rõ ràng.
