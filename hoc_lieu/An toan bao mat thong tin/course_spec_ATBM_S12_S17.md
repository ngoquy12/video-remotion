# Đặc tả môn An toàn và bảo mật thông tin – Session 12 đến 17 (KS26)

Dùng chung mọi quy ước của `course_spec_ATBM_S01.md`, `course_spec_ATBM_S03_S05.md`, `course_spec_ATBM_S06_S10.md` (bối cảnh Sao Biển, kế hoạch `10.20.0.0/22`, R-01, R-02, SW-01, quy định lệnh Cisco IOS là khối tĩnh và kết quả ghi "minh họa"). Tệp này chỉ ghi phần bổ sung.

Nguồn: `RCA_CCNA_Session_12.docx` đến `RCA_CCNA_Session_17.docx` (tác giả Đào Viết Phương), ghi chép bài giảng. Session 11 chưa có tệp nguồn. Giữ nguyên số lesson và tiêu đề lesson của nguồn; nơi tiêu đề lệch nội dung, xếp nội dung theo đúng tiêu đề (ghi ở từng session). Bỏ các đoạn ngoài chuyên môn trong nguồn (ví dụ các câu bàn về chiến tranh, nhân quả ở Session 12; các ví dụ đùa ở Session 13, 16).

## 1. Bộ tài nguyên

Giống Session 06-10: bài đọc HTML (kèm `reading.md`), 3 câu hỏi bài đọc trắc nghiệm có đáp án, quiz lesson 5 câu + xlsx theo template, ngân hàng 16 bài tập về nhà + tài liệu giảng viên. Chưa đẩy LMS cho tới khi người dùng xác nhận.

Khung chạy Python: Session 12 và 13 được dùng tối đa 2 khung mỗi lesson, chỉ module `ipaddress` (ví dụ `IPv6Address(...).compressed`, `.exploded`, `ip_network(...)`, phép `in`). Lưu ý: `ip_address('203.0.113.25').is_private` trả `True` dù không thuộc RFC 1918 (dải dành cho tài liệu); muốn kiểm RFC 1918 phải dùng `in ip_network('10.0.0.0/8')`... Session 14-17 không có khung chạy.

Nội dung tấn công (SYN flood, DoS/DDoS, ARP spoofing/poisoning, DHCP starvation) chỉ ở mức khái niệm, tác hại, phòng ngừa; không có bước thực hiện, lệnh hay công cụ tấn công.

## 2. Bối cảnh bổ sung

- Địa chỉ trong kế hoạch `10.20.0.0/22` (thống nhất từ Session 08, 12): `SRV-01` là `10.20.2.200` (HN-SRV), `PC-DN-01` là `10.20.2.21` (DN-NV).
- Session 15-16, LAN HN-NV: `PC-01` 10.20.0.21, `PC-02` 10.20.0.22, `PC-03` 10.20.0.23 (MAC `AA:00:00:00:00:0N`), `PC-05` nhận 10.20.0.105 qua DHCP, `PRN-01` giữ chỗ 10.20.0.50; kho DHCP của R-01 là 10.20.0.11 – 10.20.1.254.
- Session 14 dùng địa chỉ văn phòng như Session 01-05 (`PC-01` 192.168.10.21, `SRV-01` 192.168.10.10 cùng LAN qua `SW-01` cổng 10) vì các ví dụ phiên 51001 tới 443 và frame qua `SW-01` dựa vào đó; Session 12, 15, 16, 17 dùng kế hoạch `10.20.0.0/22`. Hai cách đều đúng trong phạm vi từng session; khi rà soát chung có thể thống nhất lại.
- Session 16: `R-01` là máy chủ DHCP cho mạng HN-NV (giả định đã dùng ở Session 04); máy chủ DNS nội bộ trên `SRV-01` phân giải `tour.saobien.example`; máy in `PRN-01` được giữ chỗ địa chỉ cố định theo MAC (DHCP reservation).
- Session 17: phân đoạn LAN Hà Nội theo phòng ban bằng VLAN (đã kiểm bằng `ipaddress`, không chồng lấn kế hoạch `10.20.0.0/22`):

| VLAN | Tên | Mạng | Mask | Số host | Gateway |
|---|---|---|---|---|---|
| 10 | KINH-DOANH | 10.20.0.0/24 | 255.255.255.0 | 254 | 10.20.0.1 |
| 20 | KE-TOAN | 10.20.1.0/25 | 255.255.255.128 | 126 | 10.20.1.1 |
| 30 | KY-THUAT | 10.20.1.128/25 | 255.255.255.128 | 126 | 10.20.1.129 |
| 40 | MAY-CHU | 10.20.2.192/27 | 255.255.255.224 | 30 | 10.20.2.193 |
| 99 | KHACH | 10.20.2.240/28 | 255.255.255.240 | 14 | 10.20.2.241 |

  Số máy theo phòng ban (thống nhất từ Session 17 Lesson 01): Kinh doanh 200, Kế toán 100, Kỹ thuật 100, Máy chủ 20, Khách tối đa 10 thiết bị. Gateway các VLAN nằm trên R-01. Thiết bị minh họa thêm: `SW-KT` (switch phòng Kế toán), `PC-KT-01`.
  VLAN 10-30 chia lại mạng HN-NV `10.20.0.0/23` của Session 07; VLAN 40 là HN-SRV; VLAN 99 lấy từ phần dự phòng.

## 3. Session 12 – Tổng quan địa chỉ IP

Thư mục `Session 12 - Tong quan dia chi IP`. Đầu nguồn có đoạn ngắn về vòng lặp lớp 2 và STP (chữa bài): chỉ nhắc một câu trong Lesson 03 khi so với TTL ("lớp 2 không có TTL nên vòng lặp lớp 2 làm switch treo rất nhanh; switch có quản trị dùng STP để chống, học sau").

| Lesson | Tiêu đề (nguồn) | Phạm vi | Cấm thêm |
|---|---|---|---|
| 01 | Đặc điểm và phân loại IPv4 | IP có hai phiên bản IPv4, IPv6; IPv4 32 bit, 2^32 = 4.294.967.296 địa chỉ, không đủ cho nhu cầu (mỗi người dùng nhiều thiết bị); các kỹ thuật tiết kiệm (địa chỉ riêng, NAT, chia mạng con) ra đời; bảng lớp A-E của nguồn với số đúng: A 1-126 (/8, 16.777.214 host; 127 dành cho loopback), B 128-191 (/16, 16.384 mạng, 65.534 host), C 192-223 (/24, 2.097.152 mạng, 254 host), D 224-239 multicast, E 240-255 dự trữ | IPv6 chi tiết (Session 13) |
| 02 | Public IP và Private IP | RFC 1918: ba dải riêng không được định tuyến trên Internet, chỉ dùng trong nội bộ, mọi nơi dùng lại được nên tiết kiệm không gian IPv4; IP công cộng được định tuyến trên Internet; quan hệ riêng – công cộng qua NAT ở router (nối Session 01 Lesson 07); ví dụ Sao Biển: `10.20.x.x` bên trong, `203.0.113.25` bên ngoài | Cấu hình NAT |
| 03 | Các dải địa chỉ đặc biệt | Bảng dải đặc biệt của nguồn: 0.0.0.0/8 (mạng "này", không xác định; tuyến mặc định viết 0.0.0.0/0), 127.0.0.0/8 loopback (`ping 127.0.0.1` kiểm tra chồng giao thức TCP/IP của chính máy), 169.254.0.0/16 APIPA khi DHCP thất bại, 224.0.0.0/4 multicast, 240.0.0.0/4 dự trữ, 255.255.255.255 broadcast; IPv4 header mức nhận biết: Version (4 bit, 0100 = 4), IHL (thường 5, tức 5 × 4 = 20 byte header), Total Length, TTL (8 bit, tối đa 255; mỗi router giảm 1; về 0 thì router hủy gói), vì sao TTL chống vòng lặp tầng 3 | Các trường header khác chi tiết, IPv6 header |

Sửa nguồn: TTL tối đa 255 (8 bit), không phải 256; "0.0.0.0/8 default route" viết lại như trên.

## 4. Session 13 – Địa chỉ IPv6

Thư mục `Session 13 - Dia chi IPv6`. Tiêu đề Lesson 03 của nguồn là "Dual Stack, Tunnel và NAT64" nhưng nội dung dưới nó là EUI-64 và cấu hình; xếp: EUI-64 vào Lesson 02 (là một cách PC tự tạo phần interface ID khi dùng SLAAC), dual stack, tunnel, NAT64 và cấu hình IPv6 trên router vào Lesson 03.

| Lesson | Tiêu đề (nguồn) | Phạm vi | Cấm thêm |
|---|---|---|---|
| 01 | Cấu trúc và cách viết IPv6 | Vì sao có IPv6 (thiếu IPv4); 128 bit, 2^128 ≈ 3,4 × 10^38 địa chỉ; viết bằng hệ 16, 8 nhóm, mỗi nhóm 4 chữ số hệ 16 (16 bit), cách nhau dấu hai chấm, kèm prefix (thường /64); hai quy tắc rút gọn: bỏ số 0 đầu mỗi nhóm; thay một dãy nhóm toàn 0 liên tiếp bằng `::`, chỉ một lần (dùng hai lần thì không biết mỗi chỗ mấy nhóm, ví dụ nguồn `2001:ABCD::10::1` có thể là hai địa chỉ khác nhau); khi có nhiều dãy 0, cách viết chuẩn rút gọn dãy dài nhất (bằng nhau thì dãy đầu) | Header IPv6 |
| 02 | Các loại địa chỉ IPv6 | Unicast, multicast, anycast; IPv6 không có broadcast, nhóm `ff02::1` (mọi nút) đóng vai trò tương tự, `ff02::2` (mọi router); unicast cần nắm: GUA (định tuyến toàn cầu, tương tự IPv4 công cộng) và link-local `fe80::/10` (chỉ có nghĩa trên một đường link, tương tự ý "nội bộ"); `::/0` là toàn bộ không gian; PC xin GUA: gửi RS (router solicitation), router trả RA (router advertisement) kèm prefix /64 và cách lấy địa chỉ: SLAAC (mặc định, PC tự tạo, không có máy chủ quản lý; không cấp DNS), SLAAC + DHCPv6 không trạng thái (tự tạo địa chỉ, hỏi thêm DNS), DHCPv6 có trạng thái (máy chủ cấp và quản lý); phần interface ID tạo ngẫu nhiên hoặc theo EUI-64 (chèn FFFE vào giữa MAC 48 bit, đảo bit thứ 7: `1234.abcd.5678` ra `1034:abff:fecd:5678`; `0001.4246.9701` ra `0201:42ff:fe46:9701`) | Chi tiết NDP, DAD |
| 03 | Dual Stack, Tunnel và NAT64 | Ba cách IPv4 và IPv6 cùng tồn tại: dual stack (một NIC chạy song song cả hai), tunnel (đóng gói IPv6 trong IPv4 để đi qua mạng chỉ có IPv4), NAT64 (dịch qua lại IPv6 và IPv4); thiết bị cũ có thể không hiểu IPv6; cấu hình IPv6 trên router mức nhận biết (`ipv6 unicast-routing`, `interface g0/0`, `ipv6 address 2001:db8:abcd::1/64`, `no shutdown`), PC lấy địa chỉ link-local của router làm gateway; ví dụ Sao Biển chạy dual stack trên R-01 với prefix tài liệu `2001:db8:10::/64` | Cấu hình tunnel, NAT64, định tuyến IPv6 |

Sửa nguồn: "IPv6 bảo mật hơn IPv4" viết thận trọng: IPv6 được thiết kế có hỗ trợ IPsec, nhưng mức an toàn phụ thuộc cấu hình và vận hành; bỏ con số "60-70% hạ tầng dùng IPv6" (không có nguồn). Dùng tiền tố tài liệu `2001:db8::/32` cho mọi địa chỉ IPv6 ví dụ mới (ví dụ của nguồn `2001:ABCD:...` chỉ dùng để luyện cách viết, ghi là ví dụ).

## 5. Session 14 – Tầng Transport, TCP và UDP

Thư mục `Session 14 - Tang Transport TCP va UDP`. Sinh viên đã gặp TCP/UDP và SYN flooding ở mức khái niệm (Session 04 Lesson 02): đi sâu hơn, không lặp ví dụ.

| Lesson | Tiêu đề (nguồn) | Phạm vi | Cấm thêm |
|---|---|---|---|
| 01 | Vai trò của tầng Transport | Tầng 4 OSI ứng với tầng Transport (tầng thứ 3 tính từ dưới) của TCP/IP; đóng gói: nhận data, thêm header tầng 4 thành segment, đưa xuống tầng 3; tháo gói ngược lại; vì sao cần tầng 4 khi đã có IP và MAC (nhiều ứng dụng trên một máy) | |
| 02 | Port và phân loại cổng dịch vụ | Port phân biệt dịch vụ trên một máy (ví dụ các phòng trong nhà); IANA quản lý; ba dải: well-known 0-1023, registered 1024-49151, dynamic/private 49152-65535; port quen thuộc: 80 HTTP, 443 HTTPS, 53 DNS, 67 DHCP server và 68 DHCP client, 22 SSH, 23 Telnet, 110 POP3, 143 IMAP, 3389 RDP (registered); máy khách chọn ngẫu nhiên port nguồn trong dải dynamic, port đích theo dịch vụ; viết luật bảo mật thường theo số port; phần mềm tự định nghĩa port nên tránh port phổ biến | |
| 03 | Giao thức UDP | UDP: không thiết lập kết nối, không xác nhận, không gửi lại, độ trễ rất thấp; hợp với dịch vụ thời gian thực (gọi thoại, gọi video, phát trực tiếp); mất gói là mất, dịch vụ vẫn chạy với dữ liệu thiếu (hình vỡ ô) | Header UDP chi tiết ngoài nhận biết 4 trường |
| 04 | Giao thức TCP | TCP: tin cậy, có điều khiển, gửi lại khi mất (số lần hữu hạn), điều khiển luồng, đổi lại độ trễ cao hơn; header mức nhận biết: port nguồn, port đích, sequence number (số khởi đầu ngẫu nhiên, khó đoán), acknowledgment number, 6 cờ URG, ACK, PSH, RST, SYN, FIN, window size (không mở rộng tối đa 65.535 byte); MSS trên Ethernet 1460 byte; số xác nhận: A gửi SEQ = 200 với 1000 byte dữ liệu thì B trả ACK = 1200 (byte tiếp theo B chờ) | Window scaling, SACK, congestion control chi tiết |
| 05 | Thiết lập kết nối và điều khiển truyền tải | Bắt tay ba bước: A gửi SYN (SEQ = 100), B trả SYN + ACK (SEQ = 300, ACK = 101), A trả ACK (ACK = 301); vì SYN chiếm một số thứ tự nên ACK = SEQ + 1; dữ liệu đầu tiên của A mang SEQ = 101; điểm yếu: bên nhận giữ chỗ chờ sau bước 1, nếu nhận rất nhiều SYN không hoàn tất thì hết tài nguyên (SYN flooding, DoS; DDoS khi đến từ nhiều máy) ở mức khái niệm và phòng ngừa; ví dụ quá tải hợp pháp (đăng ký tín chỉ: 20.000 yêu cầu vào máy chủ chịu 10.000 phiên) | Đóng kết nối 4 bước chi tiết, bước thực hiện tấn công |

Sửa nguồn: "ACK = SEQ + X + 1 = 1201" sai; đúng ACK = SEQ + X = 1200 với dữ liệu; chỉ khi segment mang SYN (hoặc FIN) mới cộng thêm 1. Window size "64 KB" viết đúng là tối đa 65.535 byte khi không dùng mở rộng.

## 6. Session 15 – Giao thức ARP

Thư mục `Session 15 - Giao thuc ARP`. Session 04 Lesson 03 đã nêu ARP giả mạo ở mức khái niệm: đi sâu cơ chế và phòng vệ, không lặp ví dụ LAPTOP-LA.

| Lesson | Tiêu đề (nguồn) | Phạm vi | Cấm thêm |
|---|---|---|---|
| 01 | Khái niệm và ARP Cache | ARP (address resolution protocol): tìm MAC từ IPv4, nối tầng 3 và tầng 2; IPv6 không dùng ARP mà dùng cơ chế tương tự (NDP, chỉ nêu tên); ARP cache: bảng ánh xạ IP – MAC, nằm trên RAM, khởi động lại thì trống, mục có thời gian sống; xem bằng `arp -a` (kết quả minh họa) | Chi tiết NDP |
| 02 | Quy trình ARP Request và Reply | Request gửi broadcast (MAC đích FF:FF:FF:FF:FF:FF) vì chưa biết MAC đích; chỉ máy có IP được hỏi trả lời bằng reply unicast; cả hai bên ghi vào ARP cache; đích khác mạng thì hỏi MAC của default gateway (trong doanh nghiệp là router, ở nhà là thiết bị nhà mạng lắp) | Gratuitous ARP chi tiết (chỉ nêu tên) |
| 03 | Phân tích hoạt động ARP trong LAN | Trình tự khi PC muốn gửi: có IP đích (từ người dùng gõ hoặc từ DNS phân giải tên miền), xét cùng mạng hay khác mạng, tra ARP cache, không có thì gửi request, nhận reply, hoàn tất đóng gói frame; vì sao request không thể là unicast; lần theo ví dụ PC-01 gửi tới PC-02 (cùng mạng HN-NV) và tới SRV-01 `10.20.2.200` (khác mạng, hỏi MAC của R-01) | |
| 04 | Nguy cơ ARP Spoofing và phòng vệ | Điểm yếu: ARP không xác thực, máy tin mọi reply nhận được; ARP poisoning (nhận nhiều ánh xạ sai, mất mạng, chậm máy) và ARP spoofing (giả MAC để chuyển hướng lưu lượng, nghe lén) ở mức khái niệm; dấu hiệu nhận biết (một MAC ứng với nhiều IP, MAC của gateway thay đổi); phòng vệ: mục ARP tĩnh cho gateway trên máy quan trọng, giám sát, chính sách thiết bị lạ, tính năng trên switch có quản trị (Dynamic ARP Inspection, port security: chỉ nêu tên và công dụng) | Cấu hình DAI, port security; bước thực hiện tấn công |

## 7. Session 16 – Dịch vụ DHCP, DNS và Web

Thư mục `Session 16 - Dich vu DHCP DNS va Web`.

| Lesson | Tiêu đề (nguồn) | Phạm vi | Cấm thêm |
|---|---|---|---|
| 01 | Ôn tập cơ chế TCP | Kích thước frame tối đa 1518 = 18 (header và trailer Ethernet) + 20 (header IPv4) + 20 (header TCP) + 1460 (MSS); ba tính năng TCP: thiết lập kết nối (bắt tay ba bước), truyền tin cậy (gửi lại khi mất), điều khiển luồng theo window size | |
| 02 | Tổng quan các dịch vụ mạng | Nhóm dịch vụ: dịch vụ IP (DHCP, DNS), web (HTTP, HTTPS), truyền tệp (FTP, SMB); thứ tự khi một máy mới bật: DHCP trước (lấy IP), rồi DNS, rồi web; port và giao thức tầng 4 của từng dịch vụ (DHCP UDP 67/68, DNS UDP 53, HTTP TCP 80, HTTPS TCP 443, FTP TCP 21, SMB TCP 445) | |
| 03 | Dịch vụ DHCP | Bốn bước DORA: Discover (broadcast, IP nguồn 0.0.0.0, IP đích 255.255.255.255, MAC đích FF:FF:FF:FF:FF:FF), Offer, Request, Acknowledge; thông tin được cấp: IP, mask, default gateway, DNS, thời gian thuê; hai điều kiện thành công: Discover đến được máy chủ (cùng LAN, khác LAN cần DHCP relay: chỉ nêu tên) và máy chủ còn địa chỉ để cấp; thất bại thì máy tự gán 169.254.x.x (nối Session 12); giữ chỗ theo MAC (reservation) cho máy in, máy chủ; DHCP starvation (làm cạn kho địa chỉ) và máy chủ DHCP giả (nối Session 04) ở mức khái niệm | Cấu hình DHCP trên router |
| 04 | Dịch vụ DNS | DNS như danh bạ: con người nhớ tên miền, máy cần IP; DNS phân cấp: gốc `.`, tên miền cấp cao (`com`, `vn`), tên miền (`dantri.com`), tên con (`email.dantri.com.`); FQDN có dấu chấm cuối; quá trình phân giải ở mức nhận biết (máy hỏi máy chủ DNS được cấp, máy chủ hỏi lần lượt từ gốc khi chưa có trong bộ nhớ đệm); bản ghi A, AAAA (nối Session 01, 13); DNS nội bộ của Sao Biển cho `tour.saobien.example` | DNSSEC, cấu hình máy chủ DNS |
| 05 | HTTP và HTTPS | Gõ tên miền: DNS trả IP, rồi HTTP/HTTPS; HTTP là giao thức yêu cầu – phản hồi trên TCP 80; HTTPS là HTTP qua TLS trên TCP 443; mã trạng thái thường gặp 200, 301, 404, 500 (nhận biết); chứng chỉ số giúp trình duyệt xác thực máy chủ (mức khái niệm); vì sao trang đăng nhập phải dùng HTTPS | Cơ chế mã hóa TLS chi tiết |

Nguồn ghi "MAC gán luôn lấy 1 IP cụ thể" ở cuối: đó là DHCP reservation, đưa vào Lesson 03.

## 8. Session 17 – Thiết kế hạ tầng LAN và VLAN

Thư mục `Session 17 - Thiet ke ha tang LAN va VLAN`. Ảnh nguồn (Hình 1-6) là sơ đồ mạng doanh nghiệp và các thiết kế: mở xem để hiểu.

| Lesson | Tiêu đề (nguồn) | Phạm vi | Cấm thêm |
|---|---|---|---|
| 01 | Yêu cầu thiết kế mạng LAN doanh nghiệp | Mỗi phòng ban có ít nhất một mạng LAN riêng (dù ít hay nhiều nhân viên); lý do: hiệu năng (giảm broadcast), bảo mật (tách nhóm), quản lý; thu thập yêu cầu: số phòng ban, số máy, dịch vụ dùng chung, nhu cầu khách | |
| 02 | Broadcast Domain và phân đoạn mạng | Broadcast domain: vùng mà một broadcast tới được; switch không chia broadcast domain, router (cổng tầng 3) thì chia; một mạng LAN lớn có broadcast nhiều thì chậm; phân đoạn: chia thành nhiều LAN nhỏ; cách cũ một switch cho mỗi LAN (100 LAN cần 100 switch) | |
| 03 | Khái niệm và lợi ích của VLAN | VLAN (virtual LAN): chia một switch thành nhiều LAN ảo, mỗi VLAN là một broadcast domain; lợi ích: tiết kiệm chi phí, tăng hiệu năng, tăng bảo mật, dễ quản lý; VLAN theo phòng ban của Sao Biển (bảng mục 2); máy khác VLAN không gửi frame trực tiếp cho nhau, cần định tuyến | Cấu hình VLAN, trunk, 802.1Q chi tiết (chỉ nêu tên trunk một lần) |
| 04 | Thiết kế mạng có định tuyến và bảo mật | Giữa các VLAN cần định tuyến (thiết bị tầng 3); lớp bảo mật: ACL, VPN, IPsec, firewall (lọc gói, bao gồm và mở rộng hơn ACL), IPS/IDS (phát hiện, ngăn chặn xâm nhập); bốn tiêu chí mạng đáng tin cậy: khả năng chịu lỗi (có đường dự phòng), khả năng mở rộng, QoS (ưu tiên lưu lượng quan trọng, chủ yếu là thiết kế và cấu hình), bảo mật; firewall thế hệ mới có cả chức năng định tuyến | Cấu hình inter-VLAN routing, firewall |

## 9. Kiểm chứng

- Mọi phép tính địa chỉ (IPv4, IPv6, EUI-64, VLAN) chạy lại bằng `ipaddress` hoặc `python -c` trước khi ghi (đã kiểm các số ở mục 2-5 ngày 2026-11-13).
- Kết quả lệnh (`arp -a`, `ipconfig`, `show`, `nslookup` mới) ghi "minh họa" nếu không chạy thật; không chép kết quả chạy trên máy cá nhân có thông tin riêng.

## 10. Trạng thái (2026-11-13)

- Đã tạo đủ học liệu trên máy cho 24 lesson (S12: 3, S13: 3, S14: 5, S15: 4, S16: 5, S17: 4) và 6 ngân hàng bài tập về nhà (16 bài mỗi session). Mọi bài đọc qua `check_reading_page.py` (S12, S13 có khung chạy Python chạy thật trên trang); mọi quiz lesson đã xuất xlsx theo template; dữ liệu đẩy LMS sinh được bằng `make_lms_payload.py`; không có tên công cụ tấn công.
- Sửa sau rà soát: S15 dùng `PC-02` làm ví dụ cùng mạng, `SRV-01` khác mạng; S16 Lesson 02 đổi địa chỉ `PC-05` thành 10.20.0.105 cho khớp Lesson 03.
- Chưa đẩy LMS: chờ người dùng xác nhận.

## Trạng thái trên LMS – Session 12

- Ngày đẩy: 2026-11-13. Môn courseId `6af582e848f6d6e391e2768a`.
- Session tạo với tên "Session 12: Tổng quan địa chỉ IP", position 12, loại Lý thuyết: sessionId `6af69fb8ef91e6c526ced0dd`. Lưu ý: outline của LMS hiện hiển thị tên "Session 11: Tổng quan địa chỉ IP" (LMS tự đánh số theo thứ tự buổi; môn chưa có buổi ở position 11), các buổi sau cũng lệch một số; position vẫn là 12.
- Lesson 01: Đặc điểm và phân loại IPv4: lessonId `6af69fbbef91e6c526ced0ef` (bài đọc Markdown, 3 câu hỏi).
- Lesson 02: Public IP và Private IP: lessonId `6af69fbbef91e6c526ced0f4` (bài đọc Markdown, 3 câu hỏi).
- Lesson 03: Các dải địa chỉ đặc biệt: lessonId `6af69fbcef91e6c526ced0f9` (bài đọc Markdown, 3 câu hỏi).
- Bài đọc giữ nguyên mọi khối mã, khối lệnh và kết quả ghi "minh họa". Mảng câu hỏi đã gửi khớp từng chữ với `L01_q.json`, `L02_q.json`, `L03_q.json` (đối chiếu bằng script).
- Bài tập về nhà: 16 bài (C1-C4, N1-N4, P1-P4, S1-S4), position 0-15. Mỗi đề có đủ bối cảnh chung, bảng địa chỉ chung và quy ước chung (dải tài liệu đóng vai công cộng, xếp lớp, dải đặc biệt, kiểm RFC 1918 bằng phép `in`, quy tắc TTL). Tiêu chí chấm chỉ có thang điểm và tiêu chí, không có bảng đáp án, lệnh `python -c` của giảng viên hay danh sách lỗi cài sẵn của P1.
- Chưa đẩy: quiz lesson, tài liệu giảng viên, bản HTML. Lesson ở trạng thái PENDING, chờ duyệt trên web.

## Trạng thái trên LMS – Session 13

- Ngày đẩy: 2026-11-13. Môn courseId `6af582e848f6d6e391e2768a`.
- Session tạo với tên "Session 13: Địa chỉ IPv6", position 13, loại Lý thuyết: sessionId `6af69ff0ef91e6c526cedc17`. Outline của LMS hiện hiển thị tên "Session 12: Địa chỉ IPv6" (LMS tự đánh số theo thứ tự buổi, xem ghi chú Session 12); position vẫn là 13.
- Lesson 01: Cấu trúc và cách viết IPv6: lessonId `6af69ff2ef91e6c526cedcf5` (bài đọc Markdown, 3 câu hỏi).
- Lesson 02: Các loại địa chỉ IPv6: lessonId `6af69ff3ef91e6c526cedcfa` (bài đọc Markdown, 3 câu hỏi).
- Lesson 03: Dual Stack, Tunnel và NAT64: lessonId `6af69ff3ef91e6c526cedcff` (bài đọc Markdown, 3 câu hỏi).
- Bài đọc giữ nguyên mọi khối mã, khối lệnh và kết quả ghi "minh họa". Mảng câu hỏi đã gửi khớp từng chữ với `L01_q.json`, `L02_q.json`, `L03_q.json` (đối chiếu bằng script).
- Bài tập về nhà: 16 bài (C1-C4, N1-N4, P1-P4, S1-S4), position 0-15. Mỗi đề có bối cảnh chung và quy ước chung (dải tài liệu đóng vai GUA, cách viết chuẩn RFC 5952, cách đếm bit thứ 7, lệnh `show` là minh họa); C4, N3, P3, P4 có thêm bảng MAC dùng chung. Tiêu chí chấm chỉ có thang điểm và tiêu chí, không có bảng đáp án, lệnh `python -c` của giảng viên hay danh sách lỗi cài sẵn của P1, P3.
- Chưa đẩy: quiz lesson, tài liệu giảng viên, bản HTML. Lesson ở trạng thái PENDING, chờ duyệt trên web.

## Trạng thái trên LMS – Session 14

- Ngày đẩy: 2026-11-13. Môn courseId `6af582e848f6d6e391e2768a`.
- Session tạo với tên "Session 14: Tầng Transport, TCP và UDP", position 14, loại Lý thuyết: sessionId `6af69fb4ef91e6c526cece9d`. Outline của LMS hiện hiển thị tên "Session 13: Tầng Transport, TCP và UDP" (LMS tự đánh số theo thứ tự buổi, xem ghi chú Session 12); position vẫn là 14.
- Lesson 01: Vai trò của tầng Transport: lessonId `6af69fb7ef91e6c526ced0c2` (bài đọc Markdown, 3 câu hỏi).
- Lesson 02: Port và phân loại cổng dịch vụ: lessonId `6af69fb8ef91e6c526ced0ca` (bài đọc Markdown, 3 câu hỏi).
- Lesson 03: Giao thức UDP: lessonId `6af69fb8ef91e6c526ced0d9` (bài đọc Markdown, 3 câu hỏi).
- Lesson 04: Giao thức TCP: lessonId `6af69fb9ef91e6c526ced0e4` (bài đọc Markdown, 3 câu hỏi).
- Lesson 05: Thiết lập kết nối và điều khiển truyền tải: lessonId `6af69fbaef91e6c526ced0e9` (bài đọc Markdown, 3 câu hỏi).
- Bài đọc giữ nguyên mọi khối mã, khối lệnh và kết quả ghi "minh họa". Mảng câu hỏi đã gửi khớp từng chữ với `L01_q.json` đến `L05_q.json` (đối chiếu bằng script).
- Bài tập về nhà: 16 bài (C1-C4, N1-N4, P1-P4, S1-S4), position 0-15. Mỗi đề có bối cảnh chung, bảng địa chỉ chung, DNS nhà mạng và quy ước chung (số khởi đầu, thứ tự 6 bit cờ, MSS 1460, số liệu minh họa, phạm vi không xét); P2, S3 có thêm câu giới hạn an toàn về SYN flooding/DoS. Tiêu chí chấm chỉ có thang điểm và tiêu chí, không có bảng đáp án, lệnh `python -c` của giảng viên hay danh sách lỗi cài sẵn của P1.
- Chưa đẩy: quiz lesson, tài liệu giảng viên, bản HTML. Lesson ở trạng thái PENDING, chờ duyệt trên web.

## Trạng thái trên LMS – Session 15

- Ngày đẩy: 2026-11-13. Môn courseId `6af582e848f6d6e391e2768a`.
- Session tạo với tên "Session 15: Giao thức ARP", position 15, loại Lý thuyết: sessionId `6af69fd1ef91e6c526ced6c1`. Outline của LMS hiện hiển thị tên "Session 14: Giao thức ARP" (LMS tự đánh số theo thứ tự buổi, xem ghi chú Session 12); position vẫn là 15.
- Lesson 01: Khái niệm và ARP Cache: lessonId `6af69fd4ef91e6c526ced6c8` (bài đọc Markdown, 3 câu hỏi).
- Lesson 02: Quy trình ARP Request và Reply: lessonId `6af69fd4ef91e6c526ced6cd` (bài đọc Markdown, 3 câu hỏi).
- Lesson 03: Phân tích hoạt động ARP trong LAN: lessonId `6af69fd5ef91e6c526ced6d2` (bài đọc Markdown, 3 câu hỏi).
- Lesson 04: Nguy cơ ARP Spoofing và phòng vệ: lessonId `6af69fd6ef91e6c526ced6da` (bài đọc Markdown, 3 câu hỏi).
- Bài đọc giữ nguyên mọi khối mã, khối lệnh và kết quả ghi "minh họa". Mảng câu hỏi đã gửi khớp từng chữ với `L01_q.json` đến `L04_q.json` (đối chiếu bằng script).
- Bài tập về nhà: 16 bài (C1-C4, N1-N4, P1-P4, S1-S4), position 0-15. Mỗi đề có đủ bối cảnh chung, sổ thiết bị dùng chung và quy ước chung (mask và gateway HN-NV, MAC hư cấu, `arp -a` minh họa, giới hạn an toàn không thực hiện tấn công). Tiêu chí chấm chỉ có thang điểm và tiêu chí, không có bảng đáp án, lệnh `python -c` của giảng viên hay danh sách lỗi cài sẵn của P1.
- Chưa đẩy: quiz lesson, tài liệu giảng viên, bản HTML. Lesson ở trạng thái PENDING, chờ duyệt trên web.

## Trạng thái trên LMS – Session 17

- Ngày đẩy: 2026-11-13. Môn courseId `6af582e848f6d6e391e2768a`.
- Session tạo với tên "Session 17: Thiết kế hạ tầng LAN và VLAN", position 17, loại Lý thuyết: sessionId `6af69ff7ef91e6c526cedf5b`. Outline của LMS hiện hiển thị tên "Session 16: Thiết kế hạ tầng LAN và VLAN" (LMS tự đánh số theo thứ tự buổi, xem ghi chú Session 12); position vẫn là 17.
- Lesson 01: Yêu cầu thiết kế mạng LAN doanh nghiệp: lessonId `6af69ff9ef91e6c526cedf62` (bài đọc Markdown, 3 câu hỏi).
- Lesson 02: Broadcast Domain và phân đoạn mạng: lessonId `6af69ffaef91e6c526cedf78` (bài đọc Markdown, 3 câu hỏi).
- Lesson 03: Khái niệm và lợi ích của VLAN: lessonId `6af69ffbef91e6c526cedf7d` (bài đọc Markdown, 3 câu hỏi).
- Lesson 04: Thiết kế mạng có định tuyến và bảo mật: lessonId `6af69ffcef91e6c526cedf82` (bài đọc Markdown, 3 câu hỏi).
- Bài đọc chép nguyên `L01.md` đến `L04.md` (bốn bài đọc không có khối mã). Mảng câu hỏi đã gửi khớp từng chữ với `L01_q.json` đến `L04_q.json` (đối chiếu bằng script; đáp án DAC, BDA, ADC, BAD).
- Bài tập về nhà: 16 bài (C1-C4, N1-N4, P1-P4, S1-S4), position 0-15. Mọi đề có bối cảnh chung; C3, C4, N2, N3, N4, P3, S3 có thêm bảng VLAN Hà Nội và bảng thiết bị dùng chung; N1, S2, S4 có bảng VLAN Hà Nội; N1, N3, P1, S2 có quy ước ghi bước tính và lệnh kiểm tra `ipaddress`; S1 chèn đoạn trao đổi của bài C1, S4 chèn số liệu của bài P4. Tiêu chí chấm chỉ có thang điểm và tiêu chí, không có bảng đáp án, lệnh `python -c` của giảng viên hay danh sách lỗi cài sẵn của P1.
- Chưa đẩy: quiz lesson, tài liệu giảng viên, bản HTML. Lesson ở trạng thái PENDING, chờ duyệt trên web.

## Trạng thái trên LMS – Session 16

- Ngày đẩy: 2026-11-13. Môn courseId `6af582e848f6d6e391e2768a`.
- Session tạo với tên "Session 16: Dịch vụ DHCP, DNS và Web", position 16, loại Lý thuyết: sessionId `6af69fc9ef91e6c526ced379`. Outline của LMS hiện hiển thị tên "Session 15: Dịch vụ DHCP, DNS và Web" (LMS tự đánh số theo thứ tự buổi, xem ghi chú Session 12); position vẫn là 16.
- Lesson 01: Ôn tập cơ chế TCP: lessonId `6af69fccef91e6c526ced3a7` (bài đọc Markdown, 3 câu hỏi).
- Lesson 02: Tổng quan các dịch vụ mạng: lessonId `6af69fccef91e6c526ced3ac` (bài đọc Markdown, 3 câu hỏi).
- Lesson 03: Dịch vụ DHCP: lessonId `6af69fcdef91e6c526ced3b1` (bài đọc Markdown, 3 câu hỏi).
- Lesson 04: Dịch vụ DNS: lessonId `6af69fceef91e6c526ced659` (bài đọc Markdown, 3 câu hỏi).
- Lesson 05: HTTP và HTTPS: lessonId `6af69fceef91e6c526ced67b` (bài đọc Markdown, 3 câu hỏi).
- Bài đọc giữ nguyên mọi khối mã, khối lệnh và kết quả ghi "minh họa". Mảng câu hỏi đã gửi khớp từng chữ với `L01_q.json` đến `L05_q.json` (đối chiếu bằng script; đáp án ADB, CAD, CAD, BDC, ACD).
- Bài tập về nhà: 16 bài (C1-C4, N1-N4, P1-P4, S1-S4), position 0-15. Mỗi đề có đủ bối cảnh chung, bảng địa chỉ dùng chung, cấu hình DHCP của `R-01`, quy ước chung (Offer và ACK gửi đúng MAC, bỏ qua ARP, frame 1518 byte, số liệu minh họa) và giới hạn an toàn về DHCP starvation, máy chủ giả. Tiêu chí chấm chỉ có thang điểm và tiêu chí, không có bảng đáp án, lệnh `python -c` của giảng viên hay danh sách lỗi cài sẵn của P1.
- Chưa đẩy: quiz lesson, tài liệu giảng viên, bản HTML. Lesson ở trạng thái PENDING, chờ duyệt trên web.
