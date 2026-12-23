# Đặc tả môn An toàn và bảo mật thông tin – Session 06 đến 10 (KS26)

Dùng chung mọi quy ước của `course_spec_ATBM_S01.md` (bối cảnh Sao Biển, nhân vật, thiết bị, địa chỉ, thuật ngữ) và `course_spec_ATBM_S03_S05.md` (chi nhánh Đà Nẵng, MAC của router, cách viết bài). Tệp này chỉ ghi phần bổ sung.

Nguồn: `RCA_CCNA_Session_06.docx` đến `RCA_CCNA_Session_10.docx` (tác giả Đào Viết Phương), ghi chép bài giảng. Tiêu đề lesson giữ nguyên văn nguồn; nội dung viết lại thành văn chuẩn, sửa chỗ thiếu chính xác (mục 8).

## 1. Bộ tài nguyên (theo yêu cầu người dùng, 2026-11-13)

Giống Session 03-05: mỗi lesson có bài đọc HTML (kèm `reading.md`), 3 câu hỏi bài đọc trắc nghiệm có đáp án, quiz lesson 5 câu + xlsx theo template; mỗi session có ngân hàng 16 bài tập về nhà + tài liệu giảng viên. Không làm video, slide, quiz cuối giờ. Chưa đẩy LMS cho tới khi người dùng xác nhận.

## 2. Thay đổi phạm vi so với Session 01-05

- Từ Session 06 được dạy: subnet mask, prefix length, địa chỉ mạng, địa chỉ broadcast, số host, chia mạng con, VLSM, CIDR, cấu hình địa chỉ trên router Cisco, bảng định tuyến, định tuyến tĩnh (mức nhận biết lệnh).
- Lệnh Cisco IOS là khối tĩnh (`<!-- static title="..." -->` với ```text), viết đầy đủ, mỗi lệnh một dòng (nguồn viết dính liền, ví dụ "Int g0/0No shIp add" phải tách thành `interface g0/0`, `no shutdown`, `ip address ...`, `exit`). Kết quả lệnh `show` trên thiết bị không chạy thật được nên ghi rõ "kết quả minh họa theo định dạng Cisco IOS".
- Khung chạy Python: Session 06 và 07 được dùng tối đa 2 khung mỗi lesson, chỉ module `ipaddress` (ví dụ `ipaddress.ip_interface('192.168.15.123/22').network`, `.hosts()`, `.broadcast_address`, `.subnets(new_prefix=...)`) để kiểm tra lại phép tính tay. Session 08-10 không có khung chạy.

## 3. Bối cảnh Sao Biển bổ sung

- Session 06: dùng mạng hiện có `192.168.10.0/24` (Hà Nội), `192.168.20.0/24` (Đà Nẵng); `PC-01` là `192.168.10.21/24`, mạng gốc `192.168.10.0/24`, mask `255.255.255.0`, địa chỉ khả dụng `.1` đến `.254`, broadcast `192.168.10.255`.
- Session 07-08: dự án quy hoạch lại địa chỉ khi công ty mở rộng. Phòng IT tập đoàn cấp khối `10.20.0.0/22`. Kế hoạch VLSM (đã kiểm bằng `ipaddress`, cấp mạng lớn trước):

| Mạng | Nhu cầu | Mạng con | Mask | Số host tối đa | Khả dụng đầu – cuối | Broadcast |
|---|---|---|---|---|---|---|
| HN-NV (nhân viên Hà Nội) | 400 | `10.20.0.0/23` | 255.255.254.0 | 510 | 10.20.0.1 – 10.20.1.254 | 10.20.1.255 |
| DN-NV (nhân viên Đà Nẵng) | 120 | `10.20.2.0/25` | 255.255.255.128 | 126 | 10.20.2.1 – 10.20.2.126 | 10.20.2.127 |
| DN-WIFI (Wi-Fi khách Đà Nẵng) | 60 | `10.20.2.128/26` | 255.255.255.192 | 62 | 10.20.2.129 – 10.20.2.190 | 10.20.2.191 |
| HN-SRV (máy chủ Hà Nội) | 20 | `10.20.2.192/27` | 255.255.255.224 | 30 | 10.20.2.193 – 10.20.2.222 | 10.20.2.223 |
| WAN R-01 – R-02 | 2 | `10.20.2.224/30` | 255.255.255.252 | 2 | 10.20.2.225 – 10.20.2.226 | 10.20.2.227 |

  Còn trống để dự phòng: `10.20.2.228/30`, `10.20.2.232/29`, `10.20.2.240/28`, `10.20.3.0/24`.
- Session 08, giao diện router (giống cấu trúc ví dụ R1, R2 của nguồn):
  - `R-01` (Hà Nội): `g0/0` 10.20.2.225/30 (WAN), `g0/1` 10.20.0.1/23 (HN-NV), `g0/2` 10.20.2.193/27 (HN-SRV).
  - `R-02` (Đà Nẵng): `g0/0` 10.20.2.226/30 (WAN), `g0/1` 10.20.2.1/25 (DN-NV), `g0/2` 10.20.2.129/26 (DN-WIFI).
  - Định tuyến tĩnh: `R-01` tới 10.20.2.0/25 và 10.20.2.128/26 qua 10.20.2.226; `R-02` tới 10.20.0.0/23 và 10.20.2.192/27 qua 10.20.2.225.
  - Interface loopback minh họa trên `R-01`: `10.20.3.1/24` (nằm trong phần dự phòng).
- Session 09-10: quay lại LAN Hà Nội với `SW-01` (Cisco Catalyst 2960, 24 cổng FastEthernet 100 Mbps, 2 cổng uplink), các MAC và cổng của Session 01 Lesson 05. Các MAC dạng `AA:00:...` là MAC hư cấu cho tài liệu; khi dạy OUI dùng ví dụ thật `00:00:0C` (OUI của Cisco), không gán `AA:00:00` cho hãng nào.

## 4. Session 06 – Cấu trúc IPv4 và Subnet Mask

Thư mục `Session 06 - Cau truc IPv4 va subnet mask`.

| Lesson | Tiêu đề (nguồn) | Phạm vi | Cấm thêm |
|---|---|---|---|
| 01 | Cấu trúc địa chỉ IPv4 | IPv4 và IPv6 (chỉ nêu tên IPv6); 32 bit, 4 octet, dấu chấm; ký hiệu dải mạng `192.168.0.0/24`; prefix length (độ dài tiền tố); phần mạng và phần host; số host tối đa = 2^(32 - n) - 2 (ví dụ nguồn: /25 126, /30 2, /19 8190, /22 1022, /16 65534) | Chia mạng con (Lesson 03-04), VLSM |
| 02 | Prefix Length và Subnet Mask | Subnet mask (mặt nạ mạng con): dãy 1 liên tục rồi dãy 0 liên tục, quan hệ với prefix length, dạng thập phân (255.255.255.0); phép AND (x AND 0 = 0, x AND 1 = x) để tìm mạng gốc (192.168.1.13/24 ra 192.168.1.0/24); máy cùng mạng gốc là cùng LAN; địa chỉ khả dụng đầu tiên (mạng gốc + 1) và cuối cùng (broadcast - 1) | Chia mạng con |
| 03 | Tính toán số host và subnet | Quy trình 4 bước cho một địa chỉ có prefix (ví dụ nguồn 192.168.15.123/22: mạng gốc 192.168.12.0, 1022 host, khả dụng 192.168.12.1 – 192.168.15.254); khái niệm chia mạng con (subnetting): chia mạng lớn thành nhiều mạng nhỏ; prefix càng nhỏ mạng càng lớn (/0 là toàn bộ 2^32 địa chỉ); ví dụ 192.168.10.0/24 chia thành hai /25 | VLSM (Session 07) |
| 04 | Phân tích địa chỉ mạng và broadcast | Địa chỉ mạng (phần host toàn 0) và broadcast (phần host toàn 1) của từng mạng con; mượn k bit cho 2^k mạng con (192.168.10.0/23 thành bốn /25: .10.0, .10.128, .11.0, .11.128); vì sao phải tiết kiệm địa chỉ (50 người dùng: /24 thừa 204, /25 thừa 76, /26 thừa 12; nguồn ghi nhầm /25 thừa 72); xác định một địa chỉ là địa chỉ mạng, host hay broadcast (192.168.13.0 trong 192.168.12.0/22 là địa chỉ host, không phải địa chỉ mạng) | VLSM |

## 5. Session 07 – Chia mạng con VLSM

Thư mục `Session 07 - Chia mang con VLSM`. Mở đầu nguồn: lớp A, B, C (/8, /16, /24) gọi là classful, lãng phí (10 người dùng nhận /24 có 254 host).

| Lesson | Tiêu đề (nguồn) | Phạm vi | Cấm thêm |
|---|---|---|---|
| 01 | Khái niệm VLSM và CIDR | Classful và lãng phí; classless (CIDR, không phân lớp), mọi giao thức IP hiện đại đều hỗ trợ; VLSM (mặt nạ mạng con có độ dài thay đổi); bảng chọn kích thước: dãy 2^k và dãy 2^k - 2 (2, 6, 14, 30, 62, 126, 254, 510, 1022, 2046), chọn số nhỏ nhất không nhỏ hơn số host cần (10 host chọn 14, tức 4 bit host, /28); phải nằm trong khối được cấp | Định tuyến |
| 02 | Xác định kích thước mạng con | Bước 1 của VLSM: mỗi yêu cầu ra prefix (ví dụ nguồn trong 192.168.0.0/22: 500 host /23, 200 /24, 100 /25, 15 /27, 2 /30); sắp xếp từ lớn đến nhỏ; kiểm tra tổng có vừa khối | |
| 03 | Phân bổ VLSM theo yêu cầu | Bước 2: chia dần khối, cấp mạng lớn trước, phần còn lại tiếp tục chia (ví dụ nguồn: 192.168.0.0/23, 192.168.2.0/24, 192.168.3.0/25, 192.168.3.128/27, 192.168.3.160/30); phần dự phòng đúng là 192.168.3.164/30, 192.168.3.168/29, 192.168.3.176/28, 192.168.3.192/26 (nguồn chỉ liệt kê một phần, xem mục 8); bảng mask thập phân (/23 255.255.254.0, /24 255.255.255.0, /25 .128, /27 .224, /30 .252); gán địa chỉ cổng router (thường là địa chỉ khả dụng đầu tiên) và máy tính; lệnh cấu hình địa chỉ cổng router (`interface`, `no shutdown`, `ip address <địa chỉ> <mask>`, `exit`) | Định tuyến tĩnh (Session 08) |

Ví dụ Sao Biển: kế hoạch `10.20.0.0/22` ở mục 3.

## 6. Session 08 – Nguyên lý định tuyến

Thư mục `Session 08 - Nguyen ly dinh tuyen`.

| Lesson | Tiêu đề (nguồn) | Phạm vi | Cấm thêm |
|---|---|---|---|
| 01 | Ôn tập VLSM và địa chỉ IP | Chữa bài VLSM của nguồn: 192.168.48.0/21 cho L1 500, L2 500 (/23), L3 200 (/24), L4 50 (/26), L5 2 (/30): 192.168.48.0/23, 192.168.50.0/23, 192.168.52.0/24, 192.168.53.0/26, 192.168.53.64/30 | |
| 02 | Cấu hình địa chỉ trên Router | Vào chế độ cấu hình (`enable`, `configure terminal`, `hostname`), đặt địa chỉ cho từng cổng; ví dụ nguồn R1 (g0/0 192.168.53.65/30, g0/1 192.168.48.1/23, g0/2 192.168.50.1/23) và R2 (g0/0 192.168.53.66/30, g0/1 192.168.52.1/24, g0/2 192.168.53.1/26); kiểm tra cổng đã bật | Giao thức định tuyến động chi tiết |
| 03 | Nguyên lý định tuyến và bảng định tuyến | Hai hành vi của router: đọc (tra bảng định tuyến theo IP đích: có tuyến thì chuyển tiếp, không có thì hủy) và viết (xây dựng bảng định tuyến); bảng định tuyến ghi cách đi tới các mạng router biết (ví dụ tới 192.168.100.0/24 qua cổng g0/2); bảng nằm trên RAM, mất điện thì mất và phải xây lại | Longest prefix match chi tiết, administrative distance, metric |
| 04 | Kiểm tra kết nối và xử lý sự cố | Mạng kết nối trực tiếp (directly connected: router có cổng đang hoạt động thuộc dải đó, tự biết đường) và mạng từ xa (remote: router không tự học, quản trị viên phải cấu hình); định tuyến tĩnh và định tuyến động (RIP, OSPF, EIGRP chỉ nêu tên); lệnh `ip route <mạng> <mask> <next-hop>` mức nhận biết; interface loopback (cổng ảo, ví dụ nguồn 192.168.200.1/24); kiểm tra bằng `show ip route` và `ping`, đọc kết quả minh họa; quy trình tìm lỗi (cổng chưa `no shutdown`, sai địa chỉ, thiếu tuyến về) | Cấu hình OSPF, EIGRP, RIP; NAT; ACL |

Ảnh nguồn Session 08 (Hình 1-8) là sơ đồ và kết quả `show ip route`, `ping` trong Packet Tracer: xem để hiểu, viết lại bằng dữ liệu Sao Biển và ghi "minh họa".

## 7. Session 09 và 10 – Ethernet, địa chỉ MAC và Ethernet switching

Thư mục `Session 09 - Ethernet va dia chi MAC`, `Session 10 - Ethernet switching`.

| Session.Lesson | Tiêu đề (nguồn) | Phạm vi | Cấm thêm |
|---|---|---|---|
| 09.01 | Chức năng tầng Physical và Data Link | Tầng 1 và 2 OSI tương ứng tầng Network Access của TCP/IP 4 tầng; tầng 1 biến bit thành tín hiệu điện, ánh sáng, sóng; tầng 2 đóng gói frame (thêm header và trailer vào packet) và tháo gói; cả hai nằm trên card mạng (NIC) | |
| 09.02 | Công nghệ Ethernet và LLC/MAC | Tầng 2 chia hai tầng con: LLC (logical link control) phía trên, MAC (media access control) phía dưới; máy bàn không có Wi-Fi vẫn dùng mạng không dây qua USB Wi-Fi (thêm một NIC); thiết bị đại diện tầng 2 là switch | Chuẩn IEEE 802.x chi tiết, CSMA/CD chi tiết |
| 09.03 | Cấu trúc địa chỉ MAC | MAC là địa chỉ vật lý gắn với NIC; 48 bit, viết 12 chữ số hệ 16; xem bằng `ipconfig /all` (minh họa); 24 bit đầu là OUI (mã tổ chức, hãng sản xuất NIC; ví dụ thật `00:00:0C` của Cisco), 24 bit sau do hãng gán; về lý thuyết MAC là duy nhất; mô hình mạng (topology): LAN dùng star và extended star (bus, ring chỉ nhắc là cũ), WAN dùng point-to-point, hub and spoke, mesh (full mesh) và đặc điểm của từng loại | Bit U/L, I/G chi tiết |
| 09.04 | Ethernet Frame và truyền dữ liệu | Preamble và SFD (chuỗi bit báo hiệu, không tính vào frame); các trường MAC đích (6 byte), MAC nguồn (6), Type (2, cho biết giao thức tầng 3, ví dụ IPv4 0x0800), Data (46-1500), FCS (4); frame 64-1518 byte, ngoài khoảng bị hủy; FCS dùng để phát hiện lỗi: ví dụ bit chẵn lẻ của nguồn chỉ là minh họa đơn giản (phát hiện số lỗi lẻ, bỏ sót số lỗi chẵn), FCS thật dùng CRC mạnh hơn nhiều; MAC unicast, multicast (IPv4 dùng `01:00:5E` ...), broadcast `FF:FF:FF:FF:FF:FF` (48 bit toàn 1) | Thuật toán CRC chi tiết, VLAN tag |
| 10.01 | Tổng quan Ethernet Switch | Switch Cisco Catalyst 2960: 24 cổng FastEthernet 100 Mbps, 2 cổng uplink; vai trò switch trong LAN; ba việc chính: học MAC, chuyển frame, lọc frame | |
| 10.02 | Bảng MAC và quá trình học địa chỉ | Bảng MAC (còn gọi là bảng CAM); học từ MAC nguồn và cổng vào; cập nhật khi máy đổi cổng; thời gian lưu (aging time, mặc định 300 giây trên switch Cisco) | Port security |
| 10.03 | Forwarding, Flooding và Filtering | Forwarding: MAC đích có trong bảng thì gửi đúng cổng; Flooding: MAC đích chưa có, broadcast hoặc multicast thì gửi ra mọi cổng trừ cổng vào; Filtering: MAC đích ở chính cổng vào thì không gửi | VLAN, STP |
| 10.04 | Phân tích tình huống Switching | Lần theo một chuỗi frame qua một hoặc hai switch nối nhau (SW-01 nối SW-02 qua cổng uplink): bảng MAC của từng switch sau mỗi frame và cổng ra; nhiều MAC trên cùng một cổng uplink | STP, vòng lặp chi tiết |

Session 10 trùng ý với Session 01 Lesson 05 ở mức nhận biết; Session 10 đi sâu hơn (CAM, aging, ba hành vi, nhiều switch). Ảnh nguồn Session 10 (Hình 1-5) là các bước học MAC: xem để hiểu.

## 8. Chỗ nguồn chưa chính xác và cách viết lại

- S06: "192.168.13.0/22 là 1 của mạng ??": viết rõ 192.168.13.0 là địa chỉ host hợp lệ trong 192.168.12.0/22.
- S06: "50 người dùng, /25 thừa 72" sai; 126 - 50 = 76.
- S07: phần dự phòng sau L5 nguồn ghi 192.168.3.164/30, 192.168.3.192/27, 192.168.3.224/27, bỏ sót 192.168.3.168/29 và 192.168.3.176/28; viết đủ.
- S07: khối lệnh mẫu "ip add 192.168.0.1 255.255.255.0" cho mạng /23 dùng sai mask; trong bài dùng đúng 255.255.254.0.
- S09: "Type = ICMP dùng ping": Type cho biết giao thức tầng 3 (IPv4, ARP, IPv6); ICMP nằm trong gói IPv4, không phải giá trị Type.
- S09: FCS không phải bit chẵn lẻ; ví dụ chẵn lẻ chỉ để hiểu ý phát hiện lỗi.
- S06-S08: nguồn viết dính các nhóm bit và dấu "||"; viết lại có khoảng trắng và bảng.

## 9. Kiểm chứng

- Mọi phép tính địa chỉ chạy lại bằng module `ipaddress` của CPython trước khi ghi (đã kiểm các số ở mục 3-6 ngày 2026-11-13).
- Kết quả lệnh Cisco IOS ghi "minh họa"; không trình bày như kết quả chạy thật.

## 10. Trạng thái (2026-11-13)

- Đã tạo đủ học liệu trên máy cho 19 lesson (S06: 4, S07: 3, S08: 4, S09: 4, S10: 4) và 5 ngân hàng bài tập về nhà (16 bài mỗi session). Mọi bài đọc qua `check_reading_page.py` (S06, S07 có khung chạy Python chạy thật trên trang); mọi quiz lesson đã xuất xlsx theo template; dữ liệu đẩy LMS sinh được bằng `make_lms_payload.py`.
- Bối cảnh bổ sung do người viết đặt và đã thống nhất: Session 10 dùng `SW-02` là switch phòng họp Hà Nội nối `Gi0/1` (khác `SW-02` Đà Nẵng ở Session 03-06), `PRN-01` MAC `AA:00:00:00:00:50` ở `Fa0/12`, `PC-05` đến `PC-08` MAC `...:05` đến `...:08` ở `Fa0/5` đến `Fa0/8`.
- Đã sửa sau rà soát: S06 dùng 76 (không phải 72) cho /25 với 50 người dùng; S10 Lesson 02 thêm ý switch Cisco xóa ngay dòng của cổng bị rút cáp.
- Chưa đẩy LMS: chờ người dùng xác nhận.

## Trạng thái trên LMS – Session 07

- Ngày đẩy: 2026-11-13. Môn `RCA_CCNA` (courseId `6af582e848f6d6e391e2768a`).
- Session "Session 07: Chia mạng con VLSM", position 7, loại lý thuyết: sessionId `6af68bb0ef91e6c526c85141`.
- Lesson 01: Khái niệm VLSM và CIDR: `6af68bb2ef91e6c526c85168` (bài đọc + 3 câu hỏi).
- Lesson 02: Xác định kích thước mạng con: `6af68bb3ef91e6c526c85171` (bài đọc + 3 câu hỏi).
- Lesson 03: Phân bổ VLSM theo yêu cầu: `6af68bb3ef91e6c526c85182` (bài đọc + 3 câu hỏi).
- Bài tập về nhà: 16 bài (C1-C4, N1-N4, P1-P4, S1-S4), mỗi đề có bối cảnh chung và quy ước chung; S1, S2, S4 thêm danh sách khối đã dùng, S3 thêm dữ kiện đề N1. Tiêu chí chấm chỉ có thang điểm và tiêu chí, không có bảng đáp án, lệnh `python -c` của giảng viên hay danh sách lỗi cài sẵn của P1.
- Lesson ở trạng thái PENDING, chờ duyệt trên web. Chưa đẩy: quiz lesson, tài liệu giảng viên.

## Trạng thái trên LMS – Session 06

- Ngày đẩy: 2026-11-13. Môn courseId `6af582e848f6d6e391e2768a`.
- Session "Session 06: Cấu trúc IPv4 và Subnet Mask", position 6, loại Lý thuyết: sessionId `6af68bcdef91e6c526c858dd`.
- Lesson 01: Cấu trúc địa chỉ IPv4: lessonId `6af68bd0ef91e6c526c85923` (bài đọc Markdown, 3 câu hỏi).
- Lesson 02: Prefix Length và Subnet Mask: lessonId `6af68bd1ef91e6c526c85933` (bài đọc Markdown, 3 câu hỏi).
- Lesson 03: Tính toán số host và subnet: lessonId `6af68bd1ef91e6c526c85938` (bài đọc Markdown, 3 câu hỏi).
- Lesson 04: Phân tích địa chỉ mạng và broadcast: lessonId `6af68bd2ef91e6c526c85947` (bài đọc Markdown, 3 câu hỏi).
- Bài tập về nhà: 16 bài (C1-C4, N1-N4, P1-P4, S1-S4), position 0-15; tiêu chí chấm không kèm đáp án, lệnh `python -c` hay danh sách lỗi cài sẵn của P1.
- Chưa đẩy: quiz lesson, tài liệu giảng viên, bản HTML. Lesson ở trạng thái PENDING, chờ duyệt trên web.

## Trạng thái trên LMS – Session 08

- Ngày đẩy: 2026-11-13. Môn courseId `6af582e848f6d6e391e2768a`.
- Session "Session 08: Nguyên lý định tuyến", position 8, loại Lý thuyết: sessionId `6af68bbeef91e6c526c8528b`.
- Lesson 01: Ôn tập VLSM và địa chỉ IP: lessonId `6af68bc1ef91e6c526c852e9` (bài đọc Markdown, 3 câu hỏi).
- Lesson 02: Cấu hình địa chỉ trên Router: lessonId `6af68bc1ef91e6c526c85387` (bài đọc Markdown, 3 câu hỏi).
- Lesson 03: Nguyên lý định tuyến và bảng định tuyến: lessonId `6af68bc2ef91e6c526c85399` (bài đọc Markdown, 3 câu hỏi).
- Lesson 04: Kiểm tra kết nối và xử lý sự cố: lessonId `6af68bc3ef91e6c526c853a7` (bài đọc Markdown, 3 câu hỏi).
- Bài đọc giữ nguyên các khối lệnh và kết quả Cisco IOS ghi "minh họa".
- Bài tập về nhà: 16 bài (C1-C4, N1-N4, P1-P4, S1-S4), position 0-15. Mỗi đề có bối cảnh Sao Biển và quy ước chung; N4, P2, P3, S2, S3 có đủ địa chỉ cổng `R-01`, `R-02` của kế hoạch `10.20.0.0/22`. Tiêu chí chấm chỉ có thang điểm và tiêu chí, không có khối lệnh đáp án, bảng tra đáp án, lệnh `python -c` của giảng viên hay danh sách lỗi cài sẵn của P1.
- Chưa đẩy: quiz lesson, tài liệu giảng viên, bản HTML. Lesson ở trạng thái PENDING, chờ duyệt trên web.

## Trạng thái trên LMS – Session 10

- Ngày đẩy: 2026-11-13. Môn courseId `6af582e848f6d6e391e2768a`.
- Session "Session 10: Ethernet Switching", position 10, loại Lý thuyết: sessionId `6af68be0ef91e6c526c85b8c`.
- Lesson 01: Tổng quan Ethernet Switch: lessonId `6af68be2ef91e6c526c85c3a` (bài đọc Markdown, 3 câu hỏi).
- Lesson 02: Bảng MAC và quá trình học địa chỉ: lessonId `6af68be3ef91e6c526c85c82` (bài đọc Markdown, 3 câu hỏi).
- Lesson 03: Forwarding, Flooding và Filtering: lessonId `6af68be4ef91e6c526c85c97` (bài đọc Markdown, 3 câu hỏi).
- Lesson 04: Phân tích tình huống Switching: lessonId `6af68be4ef91e6c526c85ca4` (bài đọc Markdown, 3 câu hỏi).
- Bài đọc giữ nguyên các kết quả Cisco IOS ghi "minh họa".
- Bài tập về nhà: 16 bài (C1-C4, N1-N4, P1-P4, S1-S4), position 0-15. Mỗi đề có đủ bối cảnh chung, bảng thiết bị chung và quy ước chung (cổng đang hoạt động, gửi tràn, thời gian lưu 300 giây, viết tắt MAC, kết quả minh họa). Tiêu chí chấm chỉ có thang điểm và tiêu chí, không có bảng MAC đáp án, lệnh `python -c` của giảng viên hay danh sách lỗi cài sẵn của P1.
- Chưa đẩy: quiz lesson, tài liệu giảng viên, bản HTML. Lesson ở trạng thái PENDING, chờ duyệt trên web.

## Trạng thái trên LMS – Session 09

- Ngày đẩy: 2026-11-13. Môn courseId `6af582e848f6d6e391e2768a`.
- Session "Session 09: Ethernet và địa chỉ MAC", position 9, loại Lý thuyết: sessionId `6af68bccef91e6c526c858c9`.
- Lesson 01: Chức năng tầng Physical và Data Link: lessonId `6af68bceef91e6c526c858f1` (bài đọc Markdown, 3 câu hỏi).
- Lesson 02: Công nghệ Ethernet và LLC/MAC: lessonId `6af68bcfef91e6c526c8590b` (bài đọc Markdown, 3 câu hỏi).
- Lesson 03: Cấu trúc địa chỉ MAC: lessonId `6af68bd0ef91e6c526c85928` (bài đọc Markdown, 3 câu hỏi).
- Lesson 04: Ethernet Frame và truyền dữ liệu: lessonId `6af68bd0ef91e6c526c8592d` (bài đọc Markdown, 3 câu hỏi).
- Bài tập về nhà: 16 bài (C1-C4, N1-N4, P1-P4, S1-S4), position 0-15. Mỗi đề có bối cảnh Sao Biển; mọi bài trừ C2, S1 có quy ước chung; C1, C3, N1, N3, P1, P2, P4, S3, S4 có thêm bảng địa chỉ chung và ghi chú MAC hư cấu, OUI `00:00:0C`. Tiêu chí chấm chỉ có thang điểm và tiêu chí, không có bảng đáp án, lệnh `python -c` của giảng viên hay danh sách lỗi cài sẵn của P1.
- Chưa đẩy: quiz lesson, tài liệu giảng viên, bản HTML. Lesson ở trạng thái PENDING, chờ duyệt trên web.
