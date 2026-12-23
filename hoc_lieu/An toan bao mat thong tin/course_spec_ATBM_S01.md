# Đặc tả môn An toàn bảo mật thông tin – Session 01 (KS26)

`program: KS26` – áp dụng `chuan/KS26_AI_FIRST.md`.
`ho_so: ha_tang_devops` (hồ sơ gần nhất, còn là bản nháp; Session 01 này đóng vai trò lesson thử cho nhóm môn mạng và bảo mật).

Nguồn: `RCA_CCNA_Session_01.docx` – "Session 01 – Tổng quan về mạng máy tính", CCNA | Network Fundamentals, tác giả Đào Viết Phương.
Chưa có sheet khung chương trình của môn: mã môn, CLO và bảng các giai đoạn của môn cần bổ sung khi có.

## 1. Thông tin chung

- Loại buổi: Lý thuyết. Không có lab cấu hình Cisco IOS trong buổi này (theo tài liệu nguồn).
- Người học: sinh viên mức trung bình, chưa học mạng máy tính.
- Không có khung chạy mã trong bài đọc (R11): dùng bảng, khối lệnh tĩnh kèm kết quả ghi lại, mô phỏng JavaScript.
- Không sản xuất video (theo yêu cầu). Phần thời gian video trong ngân sách 135 phút bỏ trống.

## 2. Phân tách lesson

Giữ nguyên 7 lesson và tiêu đề lesson của tài liệu nguồn (chốt theo yêu cầu người dùng, 2026-11-12). Không gom, không đổi tên.

| Lesson | Tiêu đề (nguyên văn nguồn) | Phạm vi lesson | Phạm vi cấm thêm |
|---|---|---|---|
| 01 | Định hướng nghề nghiệp Network, System và Security | Lesson đầu môn, có khối "Định hướng môn học". Ba hướng Network, System, Security và quan hệ giữa chúng; vai trò của lập trình và tự động hóa; lộ trình CCNA rồi CCNP, CCNA + Linux + Python + an ninh mạng cho Security/Pentest, Security+ và CEH; điều nhà tuyển dụng hỏi; các vị trí vận hành, quản trị, triển khai, tư vấn, thiết kế kiến trúc | Mọi khái niệm kỹ thuật của Lesson 03-07 (chỉ được nêu tên như ví dụ công việc, không giải thích) |
| 02 | Phạm vi kiến thức CCNA | Sáu nhóm năng lực CCNA 200-301 (Network Fundamentals, Network Access, IP Connectivity, IP Services, Security Fundamentals, Automation and Programmability); bảng sáu nhóm chủ đề của nguồn (Nền tảng, Chuyển mạch, Định tuyến, Dịch vụ IP, Bảo mật, Mở rộng); phân biệt nội dung thuộc bài thi và nội dung dạy mở rộng (RIPv2, VTP, ISO/IEC 27001, bảo đảm an toàn hệ thống theo cấp độ); buổi 01 chưa cấu hình | Giải thích cơ chế của VLAN, OSPF, NAT, ACL... (chỉ nêu tên và một dòng "dùng để làm gì") |
| 03 | Khái niệm mạng máy tính và Client–Server | Định nghĩa mạng máy tính (thiết bị đầu cuối, thiết bị trung gian, môi trường truyền dẫn, giao thức); client và server là vai trò phần mềm; Apache, Nginx, IIS; năm bước truy cập website (DNS, kết nối, bắt tay TLS, HTTP request, HTTP response); bản ghi A/AAAA, bộ nhớ đệm DNS; HTTP và HTTPS, TLS 1.2 và 1.3, SSL không còn khuyến nghị; triển khai web server, cổng TCP/80 và TCP/443, điều kiện truy cập từ Internet | Chi tiết NAT, Proxy (chỉ nêu tên, hẹn Lesson 07), Hub/Switch chi tiết, OSI, subnetting, thuật toán mã hóa, chứng chỉ số chi tiết |
| 04 | Môi trường truyền dẫn mạng | Cáp đồng (tín hiệu điện, cáp xoắn đôi Ethernet, khoảng cách và nhiễu điện từ); cáp quang (xung ánh sáng, LED hoặc laser); vô tuyến (sóng điện từ; Wi-Fi, Bluetooth, mạng di động, vệ tinh, Zigbee); phạm vi phủ sóng không có con số cố định | Chuẩn cáp Cat5e/Cat6, single-mode/multi-mode, chuẩn 802.11 cụ thể, con số tốc độ và khoảng cách cụ thể mà nguồn không nêu |
| 05 | Thiết bị mạng và miền xung đột | Hub (lặp tín hiệu lớp vật lý, chung collision domain); Switch (học MAC, bảng MAC, chuyển frame; mỗi cổng một collision domain; full-duplex); bộ đệm của switch và flow control; Router (chuyển gói giữa các mạng IP theo bảng định tuyến); Access Point; thiết bị gateway gia đình tích hợp | VLAN, STP, trunk, broadcast domain, giao thức định tuyến, cấu hình thiết bị |
| 06 | LAN, WAN và Internet | LAN, WAN; Internet là liên mạng toàn cầu dùng TCP/IP, kết nối các mạng tự trị qua nhà cung cấp và điểm trao đổi lưu lượng; không do một nhà cung cấp sở hữu; IANA điều phối tài nguyên số | MAN, chi tiết BGP, mô hình phân tầng TCP/IP chi tiết, công nghệ WAN cụ thể (MPLS, leased line) |
| 07 | IP, NAT, Proxy và công cụ mạng | Địa chỉ IP xác định giao diện mạng; NAT chuyển đổi địa chỉ giữa các miền địa chỉ, PAT phân biệt phiên bằng cổng; Proxy là trung gian chuyển tiếp theo chính sách; không đồng nhất Proxy với NAT, Proxy không mặc định che hoàn toàn IP nguồn; công cụ Cisco Packet Tracer, Wireshark, Angry IP Scanner (chỉ khảo sát trong phạm vi được phép) | Subnetting, mặt nạ mạng, IPv6 chi tiết, VPN, ACL, cấu hình NAT trên thiết bị |

Ngân sách tự học (không có video): 7 lesson nhiều hơn mốc 4 lesson của chuẩn, nên bài đọc của các lesson mỏng (01, 02, 04, 06) viết ngắn, khoảng 8-10 phút (600-900 từ); lesson 03, 05, 07 tối đa 15 phút. Mỗi lesson thêm 2 câu tự kiểm tra và quiz 5 câu (3 phút). Tổng mục tiêu ≤ 135 phút.

Lesson 01 và 02 là lesson định hướng, không có cơ chế kỹ thuật: Mục 2 trình bày bằng bảng, Mục 2.4 là mô phỏng dạng chọn tình huống (chọn hướng nghề hoặc chọn chủ đề để xem thuộc nhóm nào).

## 3. Bối cảnh nghiệp vụ

### 3.1. Bối cảnh e-learning (bài đọc, quiz lesson, bài tập về nhà)

Văn phòng công ty du lịch Sao Biển, 12 nhân viên, một tầng.

- Nhân vật: **Minh** (nhân viên hỗ trợ IT mới vào), **chị Hạnh** (quản trị hệ thống, người hướng dẫn Minh), **chị Lan** (nhân viên kinh doanh, người dùng).
- Thiết bị: 12 máy tính `PC-01` đến `PC-12`; máy in mạng `PRN-01`; máy chủ nội bộ `SRV-01` cài Nginx, phục vụ trang đặt tour nội bộ; switch 24 cổng `SW-01`; router `R-01`; access point `AP-01`.
- Trang đặt tour nội bộ: `tour.saobien.example`, trang danh sách đang có 8 tour. Website công khai: `www.saobien.example`.
- Địa chỉ (dùng từ Lesson 03 trở đi): mạng văn phòng dải `192.168.10.x`; `R-01` là `192.168.10.1`; `SRV-01` là `192.168.10.10`; `PC-01` là `192.168.10.21`, `PC-02` là `192.168.10.22`, `PC-03` là `192.168.10.23`; `PRN-01` là `192.168.10.50`. Địa chỉ công cộng của văn phòng: `203.0.113.25`. Website công khai đặt ở nhà cung cấp hosting: `198.51.100.40`. Máy chủ DNS của nhà mạng: `203.0.113.53`.
- Địa chỉ MAC (dùng ở Lesson 05): `PC-01` là `AA:00:00:00:00:01`, `PC-02` là `AA:00:00:00:00:02`, `PC-03` là `AA:00:00:00:00:03`, `SRV-01` là `AA:00:00:00:00:10`. Cổng switch: `PC-01` cổng 1, `PC-02` cổng 2, `PC-03` cổng 3, `SRV-01` cổng 10, `R-01` cổng 24.
- Các tên miền `.example` và các dải `192.0.2.x`, `198.51.100.x`, `203.0.113.x` là tên miền và địa chỉ dành riêng cho tài liệu, không trỏ tới hệ thống thật.

### 3.2. Bối cảnh slide trên lớp (ví dụ xuyên suốt riêng)

Nhà sách Trang Vàng có hai cửa hàng (Cầu Giấy và Hà Đông) dùng chung phần mềm bán hàng trên web `banhang.trangvang.example`. Không dùng lại nhân vật, tên thiết bị, địa chỉ của mục 3.1.

## 4. Quy ước thuật ngữ

- Giữ nguyên tiếng Anh: client, server, request, response, DNS, HTTP, HTTPS, TLS, Hub, Switch, Router, Access Point, frame, collision domain, full-duplex, LAN, WAN, Internet, ISP, NAT, PAT, Proxy. Lần đầu xuất hiện có chú giải tiếng Việt.
- "thiết bị đầu cuối" (end device), "thiết bị trung gian" (intermediary device), "môi trường truyền dẫn" (media), "giao thức" (protocol), "bộ nhớ đệm" (cache), "bắt tay TLS" (TLS handshake), "bảng MAC" (MAC address table).
- Không dùng ký hiệu mũi tên Unicode, emoji, chữ in hoa toàn bộ.

## 5. Kết quả ghi lại từ lần chạy thật (dùng chung cho Lesson 03 và học liệu cấp buổi)

Chạy ngày 2026-11-12 trên Windows 11, curl 8.17.0, Python 3.14.0. Tên miền `example.com` là tên miền dành cho tài liệu do IANA quản lý.

```text
> nslookup example.com 1.1.1.1
Server:  one.one.one.one
Address:  1.1.1.1

Non-authoritative answer:
Name:    example.com
Addresses:  2606:4700:10::ac42:93f3
          2606:4700:10::6814:179a
          104.20.23.154
          172.66.147.243
```

```text
> curl -sI https://example.com
HTTP/1.1 200 OK
Date: Thu, 12 Nov 2026 08:44:10 GMT
Content-Type: text/html; charset=utf-8
Connection: keep-alive
Server: cloudflare
```

- Kết nối TLS tới `example.com:443` (đo bằng mô-đun `ssl` của Python): phiên bản `TLSv1.3`, bộ mã `TLS_AES_256_GCM_SHA384`.
- Cổng TCP 80 và 443 của `example.com` đều mở; `curl -sI http://example.com` cũng trả `HTTP/1.1 200 OK`.
- Địa chỉ trả về có thể khác theo thời điểm và nơi truy vấn; học liệu ghi rõ đây là kết quả của một lần chạy.

## 6. Bộ tài nguyên và thư mục

```
Session 01 - Tong quan ve mang may tinh/
  Lesson 0N - .../Bai doc/        reading.md, reading.html, hero.svg, sim.html, sim.js, selftest.json
  Lesson 0N - .../Quizz lesson/   quiz.md, Quizz_Session01_Lesson0N.xlsx
  Bai giang tren lop/             slides.html
  Quizz session/                  quizz_cuoi_gio.md, xlsx
  Bai tap ve nha/                 de_bai.md, Tai lieu giang vien/
```

Môn không lập trình nên bài tập về nhà không có `starter/` và bộ chấm tự động: bài Cơ bản và Nâng cao nộp theo mẫu bảng trả lời, chấm theo đáp án trong `Tai lieu giang vien/`.

## 7. Kiểm chứng

- Lệnh và kết quả: chỉ dùng kết quả ở mục 5 hoặc chạy lại và ghi ngày chạy.
- Số liệu của bối cảnh (địa chỉ, cổng switch, số tour) lấy đúng mục 3; các lesson không tự đặt số khác.
- Không chạy được `check_reading.py`, `core.harness verify`, `check_slides_ks26.py` phần phụ thuộc kho mã Learning-Material: làm bước tương đương theo mục 5 của `KS26_AI_FIRST.md` và ghi trong báo cáo.

## 8. Kết quả kiểm tra Session 01 (2026-11-12)

| Lesson | Từ văn bản | Thời gian đọc | Bộ đếm | Kiểm tra trang | Đáp án quiz |
|---|---|---|---|---|---|
| 01 | 1.621 | 12,8 phút | Đạt (lesson đầu môn, trần 1.700) | Đạt | CADBA |
| 02 | 1.358 | 11,1 phút | Đạt | Đạt | BDACD |
| 03 | 1.531 | 12,2 phút | Vượt trần 1.400 từ | Đạt | CBDAC |
| 04 | 1.155 | 9,7 phút | Đạt | Đạt | BDACA |
| 05 | 1.370 | 11,1 phút | Đạt | Đạt | CADBC |
| 06 | 1.064 | 9,1 phút | Đạt | Đạt | ACBDA |
| 07 | 1.377 | 11,2 phút | Đạt | Đạt | DBACD |

- Tổng tự học ước lượng: bài đọc 77 phút + quiz lesson 7 × 3 phút = khoảng 98 phút (không có video), dưới trần 135 phút.
- Lesson 03 vượt trần số từ vì gom ba mục của nguồn (Client–Server, quy trình truy cập web, triển khai web server); người dùng đã chốt giữ nguyên (2026-11-12).
- Lesson 01, 02, 04, 06 dài hơn mốc 600-900 từ đặt ra ở mục 2 vì khuôn 5 mục bắt buộc; thời gian đọc vẫn 9-13 phút.
- Chưa chạy được: `check_reading.py`, `core.harness verify` (cần kho mã Learning-Material). Đã làm thay: `build_reading.py` (dựng + đếm thời lượng) và `check_reading_page.py` (từ cấm, ký hiệu, 5 mục, mô phỏng, hộp thoại, tự kiểm tra, cuộn ngang 390 px, lỗi console) bằng Edge.
- Slide: `check_slides_ks26.py` (bản chạy bằng Edge) báo 0 lỗi, 0 cảnh báo, 29 slide; ảnh chụp là bản tĩnh ngoại tuyến nên chưa thấy phông thật và hiệu ứng GSAP.
- Không làm theo yêu cầu: video, popup video.
- Bổ sung 2026-11-12: câu hỏi bài đọc 3 câu mỗi lesson (Cau hoi bai doc/reading_questions.md), mọi dữ liệu trích dẫn đã đối chiếu có trong reading.md; đã đọc soát nội dung cả 7 bài đọc, sửa một câu ở Lesson 04 (1.158 từ sau khi sửa). Tổng tự học thêm khoảng 7 × 4 phút cho câu hỏi bài đọc, thành khoảng 126 phút.

## 9. Trạng thái trên LMS (2026-11-12)

- Môn trên LMS: "An toàn và bảo mật thông tin", mã `RCA_CCNA`, courseId `6af582e848f6d6e391e2768a`.
- Session 01: sessionId `6af5846448f6d6e391e332e6`, loại "Lý thuyết"; 7 lesson đã tạo (chờ duyệt), mỗi lesson có bài đọc Markdown và đúng 3 câu hỏi bài đọc dạng trắc nghiệm, mỗi câu có đáp án (người dùng chốt 2026-11-12: chỉ 3 câu, câu nào cũng có đáp án). Tệp `Cau hoi bai doc/reading_questions.md` trên máy cùng nội dung, kèm giải thích.
- 16 bài tập về nhà đã tạo (C: EASY, N: MEDIUM, P: GOOD, S: EXCELLENT), không kèm đáp án.
- Chưa đưa lên vì MCP không có công cụ: quiz lesson, quiz cuối giờ, slide, bản HTML tương tác của bài đọc (hình minh họa và mô phỏng mục 2.4). Các tệp này nằm trong thư mục Session 01.
