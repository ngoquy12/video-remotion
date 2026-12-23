# Ghi chú giảng viên – Bài tập về nhà Session 16

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C2, C4, N1, N2, P1, S4. Bộ này phủ cả năm lesson: Lesson 01 (C2, P1, S4), Lesson 02 (C4, N1, N2, P1, S4), Lesson 03 (N1, P1, S4), Lesson 04 (N2, P1, S4), Lesson 05 (C4, P1, S4). Phương án thay thế: C1 thay C2 khi lớp cần luyện port hơn frame; C3 thay C4 khi muốn thêm DNS; N3 thay N1 khi lớp đã làm tốt DORA trên lớp (N3 là bài chẩn đoán `169.254.x.x`); N4 thay N2 cho lớp khá, vì gộp cả năm lesson; P2 thay P1 sau khi đã dùng P1 ở một lớp khác; P3, P4 cho lớp khá; S1, S2, S3 thay S4 khi muốn tập trung một dịch vụ.

Lesson liên quan từng bài: C1 L02; C2 L01; C3 L04 + L03; C4 L05 + L02; N1 L03 + L02; N2 L04 + L02; N3 L03; N4 L01 đến L05; P1 L01 đến L05; P2 L03; P3 L05 + L02; P4 L01 + L02 + L03 + L04; S1 L03; S2 L04; S3 L05; S4 L01 đến L05. Lesson 01 có 5 bài, Lesson 02 có 9, Lesson 03 có 9, Lesson 04 có 7, Lesson 05 có 6.

Không trùng bài đã giao: Session 14 C2 (xếp 12 port vào dải IANA), C3 (TCP hay UDP cho 6 dịch vụ), N4 (chia tệp 5.000 byte theo MSS, SEQ, ACK), P4 (bản ghi bắt gói DNS và TCP có Seq, Ack). Ở đây C1 khớp luồng với dịch vụ, nhóm dịch vụ và thứ tự khi máy bật; C2 tính độ dài frame, tỉ lệ dữ liệu và xếp sự việc vào ba tính năng TCP, không tính SEQ, ACK; N4 thêm DHCP, MAC đích qua gateway và thứ tự; P4 so sánh có số liệu UDP với TCP cho DNS. Session 01 N1 (dừng ở bước nào trong 5 bước HTTPS), P1 (phản biện AI về HTTPS), P2 (`nslookup`, `curl` ra Internet), S2 (phiếu "không mở được website"): C4 ở đây đọc mã trạng thái trên trang nội bộ, P1 phản biện về DHCP, DNS, HTTP, P3 bàn rủi ro trang đăng nhập và cảnh báo chứng chỉ, S4 là bảng chỉ số chứ không phải phiếu xử lý. Session 04 P3 (bảng cấu hình bốn máy có máy chủ DHCP giả): P2 ở đây phân biệt hết địa chỉ hợp pháp với starvation bằng số liệu bảng thuê, máy chủ giả chỉ nhắc một câu. Session 12 C4 (a) và S1 (phiếu "máy có địa chỉ lạ"): N3 ở đây xét điều kiện nào của DHCP không đạt, có trường hợp relay và đặt tay trong kho.

Không trùng ví dụ bài đọc: Lesson 01 ví dụ 3.1 chia tệp 3.000 byte, C2 dùng 7.000 byte và tính thêm tỉ lệ; Lesson 03 dùng `PC-05` nhận `10.20.0.105` và ba phiếu (relay sang `SRV-01`, starvation, máy chủ giả), N1 dùng `PC-09` nhận `10.20.0.109` và thêm hai bản tin gia hạn, N3 dùng các trường hợp khác; Lesson 04 ví dụ 3.2 tách cấp `email`, `ftp`, `www`, ví dụ 3.3 đếm 3 rồi 0 câu hỏi, C3 và N2 dùng tên khác và thêm trường hợp chỉ hỏi một câu.

Địa chỉ, MAC và cấu hình DHCP lấy theo bài đọc Lesson 03 (`R-01` `10.20.0.1`, `AA:00:00:00:00:F1`; kho `10.20.0.11` đến `10.20.1.254`, 500 địa chỉ; thuê 8 ngày; `PRN-01` giữ chỗ `10.20.0.50` theo MAC `AA:00:00:00:00:50`) và đặc tả mục 2. Thuật ngữ resolver, máy chủ có thẩm quyền, TLD, tên con, bộ nhớ đệm, TTL theo bài đọc Lesson 04; ba nhóm dịch vụ và bảng port theo bài đọc Lesson 02. Mã trạng thái, tên nhóm mã (lỗi phía yêu cầu, lỗi phía server), ba điều trình duyệt kiểm tra ở chứng chỉ và giả định CA nội bộ đã cài vào máy nhân viên theo bài đọc Lesson 05. Bài đọc Lesson 05 đã dùng trang `/admin` chạy HTTP 80, nhật ký mã 301, 404, 500, cảnh báo khi mở `https://10.20.2.200` hoặc chứng chỉ hết hạn, và tên giả `tour-saobien.example`; C4 đọc phản hồi `curl -sI` thay vì nhật ký, P3 dùng trang thử ở 8080 và trường hợp CA chưa được cài (điều kiện thứ ba), không lặp các trường hợp đó. Chấp nhận sinh viên viết "lỗi phía máy khách", "lỗi phía máy chủ".

## Phép tính đã chạy lại

Mọi phép tính và địa chỉ đã chạy lại bằng `python -c` (CPython, Git Bash trên Windows 11, ngày 2026-11-13). Lệnh và kết quả:

Mạng HN-NV, kho của `R-01`, địa chỉ trong các bài (N1, N3, N4, C3, S1):

```text
python -c "import ipaddress as I;n=I.ip_network('10.20.0.0/23');k=[a for a in n.hosts() if I.ip_address('10.20.0.11')<=a<=I.ip_address('10.20.1.254')];print(n.netmask,n.num_addresses-2,len(k),k[0],k[-1]);print([(a,I.ip_address(a) in n,I.ip_address(a) in k) for a in ['10.20.0.21','10.20.0.50','10.20.0.109','10.20.0.37','10.20.1.30','10.20.2.200']])"
255.255.254.0 510 500 10.20.0.11 10.20.1.254
[('10.20.0.21', True, True), ('10.20.0.50', True, True), ('10.20.0.109', True, True), ('10.20.0.37', True, True), ('10.20.1.30', True, True), ('10.20.2.200', False, False)]
```

Dải APIPA (N3) và `SRV-01` thuộc HN-SRV:

```text
python -c "import ipaddress as I;s=I.ip_network('169.254.0.0/16');print([(a,I.ip_address(a) in s) for a in ['169.254.12.5','169.254.200.3','169.254.40.9','169.254.90.4']]);print(I.ip_address('10.20.2.200') in I.ip_network('10.20.2.192/27'))"
[('169.254.12.5', True), ('169.254.200.3', True), ('169.254.40.9', True), ('169.254.90.4', True)]
True
```

Loại bản ghi theo phiên bản địa chỉ (C3):

```text
python -c "import ipaddress as I;print([(a,I.ip_address(a).version) for a in ['10.20.2.200','10.20.0.50','2001:db8:10::50','198.51.100.40']]);print(I.ip_address('2001:db8:10::50') in I.ip_network('2001:db8:10::/64'))"
[('10.20.2.200', 4), ('10.20.0.50', 4), ('2001:db8:10::50', 6), ('198.51.100.40', 4)]
True
```

C2 (frame lớn nhất, 18 = 14 + 4, số segment, dữ liệu từng segment, độ dài từng frame, tổng, phần header, tỉ lệ, dữ liệu tối đa khi header TCP 32 byte):

```text
python -c "import math;L=7000;k=math.ceil(L/1460);d=[1460]*(k-1)+[L-(k-1)*1460];f=[x+58 for x in d];print(18+20+20+1460,14+4,k,d,f,sum(f),sum(f)-L,'%.2f%%'%(L/sum(f)*100),1518-18-20-(20+12))"
1518 18 5 [1460, 1460, 1460, 1460, 1160] [1518, 1518, 1518, 1518, 1218] 7290 290 96.02% 1448
```

Tỉ lệ của một frame đầy (dùng trong mục lỗi hay gặp của C2):

```text
python -c "print('%.2f%%'%(1460/1518*100))"
96.18%
```

N1 (ngày nhận địa chỉ, ngày gia hạn ở nửa thời gian thuê, ngày hết hạn) và N2 (bản ghi TTL 600 giây nhận lúc 9:00 hết hạn lúc):

```text
python -c "import datetime as D;t=D.datetime(2026,11,16,8,0);print(t.strftime('%A %d/%m/%Y %H:%M'),(t+D.timedelta(days=4)).strftime('%A %d/%m/%Y %H:%M'),(t+D.timedelta(days=8)).strftime('%A %d/%m/%Y %H:%M'));print((D.datetime(2026,11,16,9,0)+D.timedelta(seconds=600)).strftime('%H:%M'))"
Monday 16/11/2026 08:00 Friday 20/11/2026 08:00 Tuesday 24/11/2026 08:00
09:10
```

P2 (tỉ lệ kho đã dùng, tỉ lệ MAC lạ, Discover mỗi giây trong 600 giây; dòng cuối: kiểm tổng thiết bị, số Discover sự cố B gấp sự cố A):

```text
python -c "exec(\"for nm,used,lam,dis in (('A',500,178,260),('B',500,402,24000)):\n print(nm,'%.1f%%'%(used/500*100),'%.1f%%'%(lam/500*100),'%.2f'%(dis/600))\");print(322+178,98+402,'%.2f'%(24000/260))"
A 100.0% 35.6% 0.43
B 100.0% 80.4% 40.00
500 500 92.31
```

P4 (UDP: số bản tin, lượt đi về, ms, byte header tầng 4, Length hai datagram; TCP: số segment, lượt đi về, ms, byte header; 300 lần: số bản tin UDP, TCP, giây chờ UDP, TCP, byte header UDP, TCP):

```text
python -c "u,t=2,5;print('UDP',u,1,1*20,8*u,40+8,56+8);print('TCP',t,2,2*20,20*t);print('300 lan',300*u,300*t,300*20/1000,300*40/1000,300*8*u,300*20*t)"
UDP 2 1 20 16 48 64
TCP 5 2 40 100
300 lan 600 1500 6.0 12.0 4800 30000
```

## Đáp án mức Cơ bản

### C1 (bảng 6 điểm mỗi dòng: dịch vụ 2, nhóm 2, giao thức và port 2, tổng 48; câu 2: 4 điểm mỗi dịch vụ, 24; câu 3: 16; câu 4: 12)

| Dòng | Dịch vụ | Nhóm | Giao thức và port phía máy chủ |
|---|---|---|---|
| 1 | HTTP (website công khai) | Web | TCP 80 |
| 2 | DNS (hỏi `SRV-01`) | Dịch vụ IP | UDP 53 |
| 3 | DHCP Discover | Dịch vụ IP | UDP 67 (máy khách 68) |
| 4 | SMB (thư mục dùng chung) | Truyền tệp | TCP 445 |
| 5 | HTTPS (trang đặt tour) | Web | TCP 443 |
| 6 | FTP | Truyền tệp | TCP 21 |
| 7 | RDP (Remote Desktop) | Ngoài ba nhóm | TCP 3389 |
| 8 | HTTP tới `SRV-01` (sẽ nhận 301 chuyển sang 443) | Web | TCP 80 |

Câu 2: DHCP UDP 67, máy khách 68; DNS UDP 53 (chủ yếu UDP); HTTP TCP 80; HTTPS TCP 443; FTP TCP 21; SMB TCP 445.

Câu 3: dòng 3 (DHCP) đầu tiên, rồi dòng 2 (DNS). Máy vừa bật chưa có IP, chưa biết gateway và máy chủ DNS nên phải xin DHCP trước; có IP và địa chỉ DNS `10.20.2.200` rồi mới hỏi tên; có IP đích rồi mới mở web, tệp. Câu 4: máy chưa được cấp địa chỉ nào nên dùng `0.0.0.0` (đích `255.255.255.255` vì chưa biết máy chủ).

Lỗi hay gặp: xếp DNS là TCP; ghi dòng 7 là "dịch vụ IP"; ghi dòng 3 port 68 là port máy chủ. Sinh viên ghi DNS "UDP 53, đôi khi TCP 53" vẫn đủ điểm.

### C2 (câu 1: 4 điểm mỗi phần, 16; câu 2: 4 điểm mỗi frame, tổng byte 8, tỉ lệ 8, tổng 36; câu 3: 12; câu 4: 6 điểm mỗi sự việc, 36)

Câu 1: header và trailer Ethernet 18 byte (14 header + 4 trailer), tầng 2; header IPv4 20 byte, tầng 3; header TCP 20 byte, tầng 4; dữ liệu 1460 byte (MSS), từ tầng ứng dụng.

Câu 2:

| Frame | Dữ liệu (byte) | Độ dài frame (byte) |
|---|---|---|
| 1 | 1460 | 1518 |
| 2 | 1460 | 1518 |
| 3 | 1460 | 1518 |
| 4 | 1460 | 1518 |
| 5 | 1160 | 1218 |

Tổng 7.290 byte, trong đó 290 byte header; tỉ lệ dữ liệu 7.000 / 7.290 = 96,02%. Câu 3: 1518 - 18 - 20 - 32 = 1448 byte.

Câu 4: (a) thiết lập kết nối; (b) truyền tin cậy; (c) điều khiển luồng; (d) điều khiển luồng; (e) truyền tin cậy (gửi lại có giới hạn rồi báo lỗi); (f) điều khiển luồng.

Lỗi hay gặp: lấy 1500 byte làm dữ liệu mỗi segment (đúng lỗi bài đọc Lesson 01 đã nêu); frame cuối ghi 1160 (quên cộng 58); tỉ lệ chỉ tính trên một frame đầy (1460 / 1518 = 96,18%) thay vì trên cả 5 frame. Sinh viên nêu (d) có phần điều khiển tắc nghẽn vẫn đủ điểm nếu xếp vào điều khiển luồng như đề yêu cầu.

### C3 (bảng 6 điểm mỗi dòng, 42; câu 2: 16; câu 3: 5 điểm mỗi bản ghi và 6 điểm cho lệnh, 26; câu 4: 16)

| Tên | Cấp | Đã là FQDN? | Viết dạng FQDN |
|---|---|---|---|
| (1) `.` | Gốc | Có | `.` |
| (2) `vn` | Tên miền cấp cao (TLD) | Chưa | `vn.` |
| (3) `com.` | Tên miền cấp cao (TLD) | Có | `com.` |
| (4) `dantri.com` | Tên miền | Chưa | `dantri.com.` |
| (5) `dhcp.dantri.com.` | Tên con | Có | `dhcp.dantri.com.` |
| (6) `tour.saobien.example` | Tên con | Chưa | `tour.saobien.example.` |
| (7) `saobien.example.` | Tên miền | Có | `saobien.example.` |

Câu 2: `.` (gốc), `example.` (TLD dành cho tài liệu), `saobien.example.` (tên miền), `tour.saobien.example.` (tên con). Câu 3: `A`, `A`, `AAAA`, `A`; lệnh mẫu như mục phép tính (`ip_address(...).version` cho 4 hoặc 6). Câu 4: giữ chỗ (reservation) trên `R-01` gắn MAC `AA:00:00:00:00:50` với `10.20.0.50`, nên máy in luôn nhận đúng địa chỉ bản ghi trỏ tới.

Lỗi hay gặp: coi `vn` là tên miền vì "ngắn"; viết FQDN của gốc là `..`; ghi `2001:db8:10::50` là bản ghi `A`. Chấp nhận gọi `example` là TLD và nói thêm rằng nó dành cho tài liệu, không có trên Internet thật.

### C4 (bảng 10 điểm mỗi dòng: mã và nhóm 4, ý nghĩa 3, ai xử lý 3, tổng 50; câu 2: 20; câu 3: 20; câu 4: 10)

| Phản hồi | Mã | Nhóm mã | Ý nghĩa | Ai xử lý tiếp |
|---|---|---|---|---|
| 1 | 301 | Chuyển hướng (3xx) | Trang đã chuyển hẳn sang địa chỉ ở `Location` | Trình duyệt tự đi theo; không cần sửa |
| 2 | 200 | Thành công (2xx) | Trang chủ trả về bình thường | Không ai |
| 3 | 404 | Lỗi phía yêu cầu (4xx) | Không có tài nguyên ở đường dẫn này (gõ sai hoặc trang cũ đã gỡ) | Người dùng kiểm tra địa chỉ; người quản trị nội dung sửa liên kết cũ |
| 4 | 500 | Lỗi phía server (5xx) | Ứng dụng trên `SRV-01` gặp lỗi khi xử lý | Quản trị máy chủ, lập trình viên xem nhật ký |
| 5 | 200 | Thành công (2xx) | Ảnh JPEG trả về bình thường | Không ai |

Câu 2: yêu cầu đi tới TCP 80 (HTTP); trình duyệt đọc `Location` và gửi yêu cầu mới tới `https://tour.saobien.example/`, TCP 443. Câu 3: đã thành công. Mã trạng thái do Nginx gửi trong phản hồi HTTP; muốn có phản hồi thì `PC-01` phải có IP đích từ DNS, đã bắt tay TCP (và TLS) với `SRV-01` và gửi được yêu cầu. Câu 4: dòng trạng thái `HTTP/1.1 200 OK`; header `Server: nginx`, `Content-Type: text/html; charset=utf-8`.

Lỗi hay gặp: ghi 404 là "máy chủ hỏng"; cho rằng 500 do DNS sai. `curl -sI` gửi yêu cầu HEAD (chỉ lấy header); không yêu cầu sinh viên nêu.

## Đáp án mức Nâng cao

### N1 (bảng 1 điểm mỗi ô, 54; câu 2: 2 điểm mỗi thông tin và 4 điểm thời điểm, 14; câu 3: 10; câu 4: 10; câu 5: 12)

| Bước | Bản tin | Bên gửi | MAC nguồn | MAC đích | IP nguồn | IP đích | Port nguồn | Port đích | Broadcast hay unicast |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Discover | `PC-09` | `AA:00:00:00:00:09` | `FF:FF:FF:FF:FF:FF` | `0.0.0.0` | `255.255.255.255` | 68 | 67 | Broadcast |
| 2 | Offer | `R-01` | `AA:00:00:00:00:F1` | `AA:00:00:00:00:09` | `10.20.0.1` | `10.20.0.109` | 67 | 68 | Unicast |
| 3 | Request | `PC-09` | `AA:00:00:00:00:09` | `FF:FF:FF:FF:FF:FF` | `0.0.0.0` | `255.255.255.255` | 68 | 67 | Broadcast |
| 4 | Acknowledge | `R-01` | `AA:00:00:00:00:F1` | `AA:00:00:00:00:09` | `10.20.0.1` | `10.20.0.109` | 67 | 68 | Unicast |
| 5 | Request (gia hạn) | `PC-09` | `AA:00:00:00:00:09` | `AA:00:00:00:00:F1` | `10.20.0.109` | `10.20.0.1` | 68 | 67 | Unicast |
| 6 | Acknowledge (gia hạn) | `R-01` | `AA:00:00:00:00:F1` | `AA:00:00:00:00:09` | `10.20.0.1` | `10.20.0.109` | 67 | 68 | Unicast |

Câu 2: IP `10.20.0.109`, mask `255.255.254.0`, gateway `10.20.0.1`, DNS `10.20.2.200`, thời gian thuê 8 ngày (hết hạn 8:00 thứ Ba 24/11/2026); bước 5 gửi lúc 8:00 thứ Sáu 20/11/2026, khi đã dùng một nửa thời gian thuê. Câu 3: `PC-06` nhận bước 1 và 3 (broadcast) rồi bỏ qua; bước 2, 4, 5, 6 gửi tới đúng MAC nên `SW-01` không chuyển cho `PC-06`. Câu 4: `PC-09` chưa được phép dùng `10.20.0.109` và cần báo cho mọi máy chủ DHCP trong LAN biết nó chọn đề nghị của máy chủ nào. Câu 5: lệnh như mục phép tính; `10.20.0.109` thuộc `10.20.0.0/23`, nằm trong kho, khác `10.20.0.50` của `PRN-01`.

Lỗi hay gặp: ghi Discover gửi tới `10.20.0.1`; ghi port nguồn của Discover là 67; ghi bước 5 vẫn broadcast. Nếu sinh viên ghi bước 2, 4 là broadcast kèm lý do "máy khách yêu cầu nhận bằng broadcast", nhắc lại quy ước chung của đề và trừ 1 điểm mỗi ô sai; không trừ dây chuyền.

### N2 (bảng 5 điểm mỗi dòng, 40; câu 2: 10; câu 3: 10 điểm mỗi lần, 40; câu 4: 10)

| Thứ tự | Mã | Bên gửi | Bên nhận | Loại |
|---|---|---|---|---|
| 1 | N | `PC-01` | `SRV-01` | Câu hỏi |
| 2 | P | `SRV-01` | Máy chủ gốc | Câu hỏi |
| 3 | K | Máy chủ gốc | `SRV-01` | Chỉ tiếp (tới máy chủ `com`) |
| 4 | R | `SRV-01` | Máy chủ `com` | Câu hỏi |
| 5 | O | Máy chủ `com` | `SRV-01` | Chỉ tiếp (tới máy chủ `dantri.com`) |
| 6 | M | `SRV-01` | Máy chủ có thẩm quyền của `dantri.com` | Câu hỏi |
| 7 | Q | Máy chủ của `dantri.com` | `SRV-01` | Kết quả cuối (bản ghi `A`) |
| 8 | L | `SRV-01` | `PC-01` | Kết quả cuối |

Câu 2: `PC-01` gửi 1 câu hỏi; `SRV-01` gửi ra ngoài 3 câu hỏi.

Câu 3:

| Lần | `SRV-01` hỏi | Câu hỏi ra ngoài |
|---|---|---|
| (a) 9:03, `email.dantri.com` | Không hỏi ai, bản ghi còn hạn tới 9:10 | 0 |
| (b) 9:05, `ftp.dantri.com` | Chỉ hỏi máy chủ của `dantri.com` (đã biết địa chỉ) | 1 |
| (c) 9:06, `tour.saobien.example` | Không hỏi ai, `SRV-01` tự giữ bản ghi nội bộ | 0 |
| (d) 9:20, `email.dantri.com` | Bản ghi đã hết hạn lúc 9:10; hỏi lại máy chủ của `dantri.com` | 1 |

Câu 4: `ftp.dantri.com.`

Lỗi hay gặp: xếp K trước P; cho rằng máy chủ gốc trả thẳng địa chỉ; ở (b) trả lời 3 vì quên quy ước lưu địa chỉ máy chủ đã biết; ở (d) trả lời 0 vì quên TTL. Sinh viên trả lời (d) là 3 câu với lập luận "không chắc địa chỉ máy chủ còn hạn" sai quy ước của đề: cho 4/10.

### N3 (bảng 9 điểm mỗi dòng: thất bại hay không 3, điều kiện 3, việc làm 3, tổng 54; câu 2: 14; câu 3: 16; câu 4: 16)

| Phiếu | DHCP thất bại? | Điều kiện không đạt | Việc cần làm |
|---|---|---|---|
| (a) | Có | Discover không đến được máy chủ (đứt đường từ `SW-03` lên `SW-01`) | Cắm lại dây, kiểm đèn cổng; chạy `ipconfig /renew` hoặc chờ máy tự xin lại |
| (b) | Có | Máy chủ hết địa chỉ trong kho (hết hợp pháp, không phải starvation) | Thu hồi địa chỉ của thiết bị không còn dùng, rút ngắn thời gian thuê cho laptop thực tập; báo chị Hạnh quy hoạch thêm mạng vì `/23` chỉ có 510 địa chỉ |
| (c) | Có | Discover không đến được máy chủ: broadcast không qua `R-02` sang `R-01` | Bật DHCP relay trên `R-02` (học sau) hoặc bật lại DHCP trên `R-02` |
| (d) | Không | Không | Bình thường: địa chỉ trong kho, do `R-01` cấp |
| (e) | Không | Không | Bình thường: địa chỉ giữ chỗ theo MAC của `PRN-01` |
| (f) | Không (máy đặt tay, không dùng DHCP) | Không áp dụng | Chuyển về DHCP hoặc dùng địa chỉ đặt tay ngoài kho (`10.20.0.2` đến `10.20.0.10`) hoặc tạo giữ chỗ |

Câu 2: lệnh như mục phép tính; ba địa chỉ (a), (b), (c) thuộc `169.254.0.0/16`, `10.20.1.30` thuộc kho. Câu 3: `ping` `PC-17` được: hai máy cùng nối `SW-03`, cùng dải `169.254.0.0/16`; `ping` `10.20.0.1` không được: đường lên `SW-01` đã đứt, máy cũng không có gateway và `10.20.0.1` không cùng mạng. Câu 4: `R-01` coi `10.20.1.30` là còn trống, có thể cấp cho máy khác, gây trùng địa chỉ, hai máy chập chờn (lỗi thường gặp ở bài đọc Lesson 03).

Lỗi hay gặp: kết luận (b) là starvation chỉ vì kho đầy (đề ghi mọi MAC có trong sổ thiết bị); ghi (c) là "R-01 hết địa chỉ"; ghi (f) "bình thường". Chấp nhận ở (b) phương án tách laptop thực tập sang mạng riêng.

### N4 (bảng 4 điểm mỗi dòng, 48; câu 2: 16; câu 3: 10; câu 4: 26)

| Thứ tự | Mã | Dịch vụ | Giao thức tầng 4 | Port đích | Broadcast hay unicast |
|---|---|---|---|---|---|
| 1 | b | DHCP Discover | UDP | 67 | Broadcast |
| 2 | g | DHCP Offer | UDP | 68 | Unicast |
| 3 | j | DHCP Request | UDP | 67 | Broadcast |
| 4 | d | DHCP Acknowledge | UDP | 68 | Unicast |
| 5 | c | DNS hỏi | UDP | 53 | Unicast |
| 6 | h | DNS trả lời | UDP | Port nguồn `PC-01` đã chọn ở dòng c (dải dynamic) | Unicast |
| 7 | a | HTTPS, bắt tay bước 1 | TCP | 443 | Unicast |
| 8 | f | HTTPS, bắt tay bước 2 | TCP | 50320 | Unicast |
| 9 | i | HTTPS, bắt tay bước 3 | TCP | 443 | Unicast |
| 10 | k | Bắt tay TLS | TCP | 443 (và 50320 ở chiều về) | Unicast |
| 11 | e | HTTPS, yêu cầu | TCP | 443 | Unicast |
| 12 | l | HTTPS, phản hồi | TCP | 50320 | Unicast |

Câu 2: cả hai frame mang MAC đích `AA:00:00:00:00:F1` (`R-01`), vì `10.20.2.200` không thuộc `10.20.0.0/23` (lệnh trả `False`) nên `PC-01` gửi qua gateway. Câu 3: 18 + 20 + 20 + 1460 = 1518 byte. Câu 4: dòng h không tới thì a, f, i, k, e, l không xảy ra (6 dòng), vì không có IP đích; kho hết thì `PC-01` chỉ gửi Discover (dòng b, có thể lặp lại) mà không nhận Offer, tự gán `169.254.x.x`, các dòng sau không xảy ra.

Lỗi hay gặp: đặt DNS trước DHCP; ghi MAC đích của dòng c là MAC của `SRV-01`; ghi k trước a. Ô "port đích" của dòng h chấp nhận "port nguồn của dòng c".

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Câu trả lời "do AI sinh" được cài 4 lỗi có chủ đích:

| Lỗi | Dòng | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| Discover gửi unicast tới máy chủ, máy khách phải biết trước máy chủ | 2 | Discover gửi broadcast: IP nguồn `0.0.0.0`, đích `255.255.255.255`, MAC đích `FF:FF:FF:FF:FF:FF`, vì máy khách chưa có IP và chưa biết máy chủ nào | RFC 2131 mục 3.1 (máy khách broadcast DHCPDISCOVER trên mạng con của nó); bảng DORA của bài đọc Lesson 03; bài N1 |
| DNS chỉ dùng TCP cổng 80 | 4 | DNS dùng chủ yếu UDP 53; TCP 53 khi câu trả lời lớn hoặc đồng bộ dữ liệu giữa máy chủ; cổng 80 là HTTP | RFC 1035 mục 4.2.1, 4.2.2 (UDP và TCP cùng port 53); danh sách port của IANA; `nslookup` tự chạy trả lời ngay, không có bắt tay |
| HTTPS là HTTP trên cổng 8080 | 6 | HTTPS là HTTP qua TLS trên TCP 443; 8080 là port registered thường dùng cho HTTP thay thế, không tự mã hóa | RFC 9110 mục 4.2.2 (lược đồ `https`, port mặc định 443); IANA ghi 8080 là `http-alt`; `curl -sI https://...` tự chạy tới port 443 |
| 404 là máy chủ lỗi, phải khởi động lại | 7 | 404 thuộc nhóm 4xx, lỗi phía máy khách: không có tài nguyên ở đường dẫn yêu cầu; lỗi phía máy chủ là 5xx, ví dụ 500 | RFC 9110 mục 15.5.5 (404 Not Found) và 15.6.1 (500); bài C4 |

Dòng 1, 3, 5, 8 đúng, quyết định đúng là "giữ" (dòng 3 khớp bài đọc Lesson 03, dòng 8 khớp Lesson 01). Chấm: mỗi lỗi tìm đúng kèm bằng chứng 15 điểm (60); bản sửa đúng cả 8 dòng 15; nhật ký đủ 4 cột, có bằng chứng tự làm (trích RFC, kết quả lệnh có ngày giờ, ví dụ Sao Biển) 25. Đánh dấu dòng đúng là sai: trừ 5 điểm mỗi dòng. Lỗi dòng 4 hay bị sửa thiếu thành "DNS chỉ dùng UDP 53": vẫn cho 12/15, nhắc trường hợp TCP 53. Lỗi dòng 6 hay bị bỏ sót vì nhiều trang thử nghiệm chạy ở 8080.

### P2 (câu 1: 4 điểm mỗi số, 24; câu 2: 26; câu 3: 20; câu 4: 30)

| Số liệu | Sự cố A | Sự cố B |
|---|---|---|
| Tỉ lệ kho đã dùng | 100,0% | 100,0% |
| Tỉ lệ MAC lạ | 35,6% | 80,4% |
| Discover mỗi giây | 0,43 | 40,00 |

Câu 2: A là hết địa chỉ hợp pháp: MAC lạ của nhiều hãng, vào qua `AP-01` đúng giờ hội thảo, số Discover thấp (máy khách thật xin lại định kỳ). B nghi DHCP starvation: MAC liền nhau từ một cổng, mà cổng 17 theo sơ đồ để trống; Discover gấp khoảng 92 lần sự cố A trong cùng 10 phút; giờ bất thường. Câu 3: khi kho thật đã cạn, máy bật lên chỉ nhận được Offer của máy chủ giả, có thể nhận gateway hoặc DNS trỏ về máy lạ, bị chuyển hướng tới trang giả, lộ thông tin đăng nhập (nối Session 04, bài đọc Lesson 03).

Câu 4: A: tách khách sang mạng hoặc Wi-Fi khách riêng, thời gian thuê ngắn cho khách (vài giờ), theo dõi tỉ lệ kho trước sự kiện. Thời gian thuê 8 ngày làm địa chỉ của khách đã về vẫn bị giữ tới khi hết hạn, nên kho cạn kéo dài nhiều ngày. B: tắt hoặc khóa các cổng để trống trên `SW-01`, giới hạn số MAC mỗi cổng (port security), DHCP snooping (chỉ cổng nối máy chủ thật được gửi Offer, giới hạn tốc độ bản tin DHCP), giám sát số địa chỉ đã cấp, kiểm tra thiết bị lạ cắm cổng 17 theo quy trình báo cáo. Chỉ nêu tên và công dụng; bài mô tả cách giả MAC hay dựng máy chủ giả: 0 điểm câu 4.

### P3 (câu 1: 30; câu 2: 25; câu 3: 20; câu 4: 25)

| Trang | Giao thức | Port | Máy nghe lén thấy được | Rủi ro |
|---|---|---|---|---|
| (a) | HTTP | TCP 8080 | Địa chỉ, đường dẫn, tên đăng nhập, mật khẩu, mọi nội dung | Cao: lộ tài khoản quản trị đơn hàng |
| (b) | HTTPS | TCP 443 | Địa chỉ IP hai đầu, port; nội dung đã mã hóa | Cao vì đã bấm "vẫn tiếp tục": trình duyệt không xác thực được máy chủ, nếu có máy giả mạo xen vào thì bạn ấy không phân biệt được |
| (c) | HTTPS | TCP 443 | Địa chỉ IP, port (có thể thấy tên trang); nội dung mã hóa | Thấp, vẫn phụ thuộc mật khẩu và máy chủ |

Câu 2: chứng chỉ của `tour.saobien.example` do CA nội bộ ký; máy nhân viên đã được cài CA này (giả định của bài đọc Lesson 05) nên tin, laptop mới chưa cài nên trình duyệt không kiểm được điều thứ ba (CA tin cậy). Không bấm "vẫn tiếp tục", không nhập mật khẩu; báo IT để cài CA nội bộ theo quy trình của công ty, sau đó mở lại và kiểm tên, hạn, bên cấp. Không chấp nhận phương án "tự tải chứng chỉ trên trang về cài". Câu 3: gỡ trang thử khỏi 8080 hoặc chặn truy cập; đưa trang quản trị về HTTPS 443 với chứng chỉ hợp lệ; cấu hình HTTP 80 trả 301 sang HTTPS; mã 301 chỉ chuyển hướng, yêu cầu đầu tiên vẫn đi bằng HTTP nên không được đặt biểu mẫu đăng nhập ở trang HTTP. Câu 4: HTTPS bảo vệ: nội dung không bị đọc hoặc sửa trên đường truyền; giúp trình duyệt xác thực máy chủ qua chứng chỉ. Không bảo vệ: trang lừa đảo có tên miền giống và chứng chỉ hợp lệ của chính nó; máy chủ hoặc máy người dùng bị nhiễm mã độc, mật khẩu yếu. Không yêu cầu cơ chế mã hóa TLS chi tiết; sinh viên nêu tên HSTS là điểm cộng, không bắt buộc.

### P4 (câu 1: 30; câu 2: 15; câu 3: 20; câu 4: 15; câu 5: 20)

| Tiêu chí | DNS qua UDP | DNS qua TCP |
|---|---|---|
| Số bản tin | 2 | 5 |
| Số lượt đi về phải chờ | 1 | 2 (bắt tay; rồi hỏi và trả lời, ACK bước 3 gửi kèm lúc với câu hỏi) |
| Thời gian chờ | 20 ms | 40 ms |
| Tổng byte header tầng 4 | 16 | 100 |
| Length hai datagram UDP | 48 và 64 | Không áp dụng |

Câu 2: 300 lần mỗi ngày: UDP 600 bản tin, 6 giây chờ, 4.800 byte header; TCP 1.500 segment, 12 giây chờ, 30.000 byte header. Câu 3: ở Discover, máy chưa có IP và chưa biết máy chủ, phải gửi broadcast; TCP cần bắt tay giữa hai địa chỉ xác định nên không thể dùng. Câu 4: trang đặt tour phải tới đủ từng byte, cần xác nhận, gửi lại, điều khiển luồng. Câu 5: không chuyển mọi dịch vụ sang TCP; chọn giao thức theo yêu cầu dịch vụ; DNS dùng TCP 53 khi câu trả lời lớn là chấp nhận được.

Chấp nhận sinh viên tính TCP 3 lượt đi về nếu giả định câu hỏi chỉ gửi sau khi ACK bước 3 đã tới (khi đó 60 ms, 18 giây): cho đủ điểm nếu nêu rõ giả định. Thời gian 20 ms là minh họa.

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: kiểm dải bằng `ipaddress`: tổng địa chỉ dùng được của `/23` là 510; dải đặt tay và kho không chồng lấn. Thiết bị cần địa chỉ không đổi (máy in, máy chấm công, camera) nên dùng giữ chỗ theo MAC hoặc đặt tay ngoài kho, không đặt tay trong kho. Thời gian thuê: máy nhân viên dài (vài ngày, như 8 ngày hiện tại), thiết bị khách ngắn (vài giờ); chấp nhận đề xuất tách khách sang mạng riêng thay vì cho vào HN-NV, cho điểm cao ở tiêu chí thứ nhất. Dấu hiệu theo dõi: tỉ lệ kho đã dùng, số MAC lạ, số Discover mỗi phút, xuất hiện `DHCP Server` khác `10.20.0.1`. Không chấm câu lệnh cấu hình router (ngoài phạm vi).
- S2: bản ghi mong đợi: `tour.saobien.example.` `A` `10.20.2.200`; `in.saobien.example.` `A` `10.20.0.50` (dựa trên giữ chỗ); thư mục dùng chung trỏ `10.20.2.200`; trang quản trị `R-01` trỏ `10.20.0.1` (chỉ nội bộ); `www.saobien.example.` `A` `198.51.100.40` (công khai); ít nhất một `AAAA` trong `2001:db8:10::/64` kiểm bằng `in ip_network(...)`. `SRV-01` ở HN-SRV chưa có prefix IPv6 trong kế hoạch: sinh viên tự đặt `AAAA` cho `SRV-01` thì phải ghi rõ là giả định. TTL: ngắn trước ngày chuyển máy chủ (theo bài đọc Lesson 04), dài cho bản ghi ổn định. Kiểm tra bằng `nslookup <tên> 10.20.2.200`, kết quả ghi là mong đợi hoặc minh họa.
- S3: trang đăng nhập, đặt chỗ, quản trị: bắt buộc HTTPS 443 và 301 từ 80; trang giới thiệu, ảnh: chấp nhận HTTPS cho mọi trang (khuyến khích) và nêu lý do. Trang lỗi không hiện tên phần mềm, phiên bản, đường dẫn trên máy chủ, nội dung lỗi lập trình. Lịch chứng chỉ có người chịu trách nhiệm và nhắc trước khi hết hạn đủ sớm. Hướng dẫn nhân viên: dừng lại, không bấm "vẫn tiếp tục", kiểm tra tên trên thanh địa chỉ, báo IT.
- S4: mỗi lesson có ít nhất một chỉ số: L01 tỉ lệ segment gửi lại hoặc số kết nối dở dang; L02 dịch vụ nào trả lời ở port nào; L03 tỉ lệ kho, số máy `169.254.x.x`; L04 thời gian và tỉ lệ lỗi phân giải; L05 tỉ lệ 4xx, 5xx, số ngày tới hạn chứng chỉ. Thứ tự kiểm tra: DHCP, DNS, TCP, web. Thiếu chỉ số của một lesson: trừ 5 điểm ở tiêu chí thứ nhất.

## Mức AI

C1-C4, N1-N4, P2, P4: AI-0 (bài khớp, tính, lần theo bản tin, đọc số liệu). P3, S1-S4: AI-1 (chỉ nhờ giải thích khái niệm; phân tích, kế hoạch, thiết kế tự làm). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ kèm bằng chứng tự làm.
