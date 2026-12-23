# Đặc tả môn An toàn và bảo mật thông tin – Session 03, 04, 05 (KS26)

`program: KS26`, `ho_so: ha_tang_devops` (bản nháp). Dùng chung mọi quy ước của `course_spec_ATBM_S01.md` (bối cảnh Sao Biển, nhân vật, tên thiết bị, địa chỉ, thuật ngữ, cách kiểm chứng). Tệp này chỉ ghi phần bổ sung.

Nguồn: `RCA_CCNA_Session_03.docx`, `RCA_CCNA_Session_04.docx`, `RCA_CCNA_Session_05.docx` (tác giả Đào Viết Phương). Nguồn là ghi chép bài giảng, câu chữ chưa hoàn chỉnh; học liệu viết lại thành văn chuẩn, giữ đúng ý, sửa các chỗ thiếu chính xác (ghi ở mục 5).

Session 02 chưa có tệp nguồn. Các session này giả định sinh viên đã học Session 01; chưa giả định nội dung của Session 02.

## 1. Bộ tài nguyên mỗi session (theo yêu cầu người dùng, 2026-11-13)

- Mỗi lesson: bài đọc (`reading.md`, `reading.html`, `hero.svg`, `sim.html`, `sim.js`, `selftest.json`), câu hỏi bài đọc (`Cau hoi bai doc/reading_questions.md`: đúng 3 câu trắc nghiệm, mỗi câu 4 phương án, có đáp án và giải thích), quiz lesson (`Quizz lesson/quiz.md` 5 câu + xlsx theo `quiz_import_template (1).xlsx`).
- Mỗi session: bài tập về nhà (`Bai tap ve nha/de_bai.md` ngân hàng 16 bài + `Tai lieu giang vien/ghi_chu_giang_vien.md`).
- Không làm: video, slide, quiz cuối giờ.
- Đẩy LMS: tạo session ở vị trí 3, 4, 5; mỗi lesson một bài đọc Markdown + 3 câu hỏi bài đọc; 16 bài tập về nhà. Quiz lesson chỉ xuất xlsx (MCP không có công cụ nhập quiz).

## 2. Bổ sung bối cảnh Sao Biển (dùng từ Session 03)

- Chi nhánh Đà Nẵng (đã nhắc ở Session 01 Lesson 06): mạng `192.168.20.x`, router `R-02` là `192.168.20.1`, máy `PC-DN-01` là `192.168.20.21`, switch `SW-02`.
- Router `R-01` phía LAN Hà Nội: địa chỉ `192.168.10.1`, MAC `AA:00:00:00:00:F1`. Router `R-02` phía LAN Đà Nẵng: MAC `BB:00:00:00:00:F2`. `PC-DN-01`: MAC `BB:00:00:00:00:21`.
- Liên kết giữa hai router (chỉ dùng khi đề bài cần số liệu cụ thể, ghi rõ giả định là đường Ethernet riêng, không qua NAT): `R-01` phía liên kết MAC `AA:00:00:00:00:E1`, `R-02` phía liên kết MAC `BB:00:00:00:00:E2`. Bài đọc không cần nêu.
- Phiên mở trang đặt tour từ `PC-01`: cổng nguồn `51001`, cổng đích `443` trên `SRV-01` (giống Session 01 Lesson 07).
- Nhóm in: nhân viên kinh doanh `PC-01` đến `PC-04`. Dùng làm ví dụ cho multicast khi cần một "nhóm đích".

## 3. Session 03 – Mô hình OSI và đóng gói dữ liệu

Thư mục: `Session 03 - Mo hinh OSI va dong goi du lieu`. Loại buổi: Lý thuyết. Không có khung chạy mã.

| Lesson | Tiêu đề (nguyên văn nguồn) | Phạm vi lesson | Phạm vi cấm thêm |
|---|---|---|---|
| 01 | Giao thức mạng và bộ giao thức | Giao thức (protocol) là tập quy định, tiêu chuẩn, quy ước để một quá trình truyền thông thành công; một lần truyền thông cần nhiều giao thức phối hợp; bộ giao thức (protocol suite, protocol stack) xếp chồng; ví dụ mô hình client–server web (HTTP trên TCP trên IP trên Ethernet, mức nhận biết) | Chi tiết từng tầng OSI (để Lesson 03), cấu trúc header, bắt tay TCP |
| 02 | Quy tắc truyền thông và đóng gói | Năm quy tắc: mã hóa thông điệp (encoding: đổi dạng biểu diễn, khác với mã hóa bảo mật), định dạng và đóng gói (cấu trúc bắt buộc; bản tin sai quy định bị hủy, drop), kích thước (min/max, chia nhỏ dữ liệu lớn: ví dụ ổ bánh mì và chai nước), thời gian (thời gian phản hồi, hello time, dead time), tùy chọn chuyển phát (unicast, broadcast, multicast) | Giá trị cụ thể của MTU, timer của giao thức định tuyến, IGMP |
| 03 | Mô hình tham chiếu OSI | ISO đưa ra mô hình 7 tầng; vai trò mỗi tầng; bảng giao thức tiêu biểu của nguồn (7 HTTP, DNS; 6 SSL/TLS; 5 NetBIOS, Sockets; 4 TCP, UDP; 3 IP, ICMP, routing; 2 MAC, ARP, VLAN; 1 cáp, điện áp, tần số); thiết bị tiêu biểu (router, switch tầng 3 ở tầng 3; switch tầng 2; hub, cáp tầng 1); địa chỉ IP (logic) ở tầng 3, địa chỉ MAC (vật lý, trên card mạng) ở tầng 2; tầng 1 biến dữ liệu thành tín hiệu điện, ánh sáng, sóng | Cơ chế ARP, VLAN, ICMP chi tiết; so sánh TCP/UDP chi tiết (Session 04) |
| 04 | Đóng gói và tháo gói dữ liệu | Đóng gói (encapsulation) từ trên xuống, tháo gói (de-encapsulation) từ dưới lên; tên đơn vị dữ liệu: data, segment, packet, frame, bit; ý nghĩa IP (định danh, tìm đường, ví dụ địa chỉ giao hàng) và MAC (phân biệt máy trong LAN, ví dụ tên người trong nhà); truyền thông trong cùng LAN (MAC đích là máy đích, đi qua switch) và khác LAN (MAC đích là router, IP đích là máy đích ở LAN kia; qua router MAC đổi, IP giữ nguyên); truyền thông hai chiều | Cơ chế ARP chi tiết, NAT (chỉ nhắc là đã học ở Session 01 nếu cần), subnet mask |

## 4. Session 04 – Bảo mật theo mô hình OSI

Thư mục: `Session 04 - Bao mat theo mo hinh OSI`. Loại buổi: Lý thuyết. Không có khung chạy mã.

Nguồn đặt tiêu đề lesson lệch vị trí với nội dung (ví dụ tiêu đề Lesson 03 "Data Link" đứng trước phần phòng máy chủ). Giữ đúng 3 tiêu đề của nguồn và xếp nội dung theo đúng chủ đề của tiêu đề; phần bảo mật vật lý, thiết bị đầu cuối và chính sách người dùng đưa vào Lesson 01 (tổng quan từng tầng, gồm tầng 1 và yếu tố con người).

| Lesson | Tiêu đề (nguyên văn nguồn) | Phạm vi lesson | Phạm vi cấm thêm |
|---|---|---|---|
| 01 | Tổng quan bảo mật theo từng tầng OSI | Tầng nào cũng có điểm yếu; mô hình bảo mật phải xét mọi tầng; ví dụ: tầng 7 ứng dụng do lập trình viên viết có lỗi, tầng 6 SSL/TLS (dùng TLS 1.2, 1.3), tầng 1 và vật lý: phòng máy chủ và tủ rack (khóa, ít nhất một lớp cửa, khuyến nghị hai lớp; bảo vệ; camera; cảnh báo xâm nhập; điều hòa, chống bụi, ẩm, côn trùng; chỉ người có thẩm quyền tiếp xúc), bảo vệ thiết bị đầu cuối (mật khẩu người dùng, mật khẩu BIOS/UEFI, mã hóa ổ đĩa BitLocker; UEFI là bản kế nhiệm BIOS), chính sách người dùng (đặt mật khẩu, phân quyền tối thiểu, cấm thay đổi kết cấu mạng, cấm tự cài phần mềm, đào tạo nhân sự, nhận thức của lãnh đạo và đầu tư nguồn lực) | Hướng dẫn tấn công, công cụ tấn công, cách vượt qua mật khẩu BIOS |
| 02 | Bảo mật tầng Transport và Network | Tầng 4: TCP (tin cậy, có điều khiển, độ trễ cao hơn; nhắn tin, email, tải tệp) và UDP (không điều khiển, độ trễ rất thấp; ứng dụng thời gian thực); nguy cơ TCP SYN flooding, UDP flooding ở mức khái niệm (làm cạn tài nguyên, dịch vụ ngừng phục vụ); ACL (access control list) làm việc ở tầng 3 và 4, lọc theo địa chỉ và cổng; tầng 3 OSI tương ứng tầng Internet của mô hình TCP/IP 4 tầng; IP packet; định tuyến có thể học sai hoặc bị giả mạo, biện pháp xác thực định tuyến trên router | Cú pháp cấu hình ACL, giao thức định tuyến cụ thể, cách thực hiện tấn công |
| 03 | Các nguy cơ bảo mật tầng Data Link | Thiết bị tầng 2 là switch; phạm vi mạng LAN; các nhóm tấn công trong LAN ở mức khái niệm: ARP giả mạo (ARP spoofing), DHCP giả mạo, tấn công máy chủ từ bên trong LAN; nhiều cuộc tấn công xuất phát từ bên trong; biện pháp nhận biết và phòng ngừa ở mức chính sách (không cho thiết bị lạ cắm vào mạng, theo dõi bảng MAC, báo cáo bất thường) | Cấu hình port security, DHCP snooping, Dynamic ARP Inspection (chỉ được nêu tên một lần, hẹn học sau), cách thực hiện tấn công |

Mọi nội dung tấn công chỉ ở mức "nó là gì, gây hại gì, phòng thế nào"; không có bước thực hiện, lệnh hay công cụ tấn công.

## 5. Session 05 – Hệ đếm và chuyển đổi cơ số

Thư mục: `Session 05 - He dem va chuyen doi co so`. Loại buổi: Lý thuyết. Được dùng tối đa 2 khung chạy Python (Pyodide) mỗi lesson, mỗi khung 2-5 dòng, chỉ để kiểm tra lại phép đổi bằng `int()`, `bin()`, `hex()`, `format()`; mọi kết quả đã chạy bằng CPython. Phép tính tay là nội dung chính.

| Lesson | Tiêu đề (nguyên văn nguồn) | Phạm vi lesson | Phạm vi cấm thêm |
|---|---|---|---|
| 01 | Hệ đếm thập phân và nhị phân | Hệ 10 (chữ số 0-9; 6789 = 6·10³ + 7·10² + 8·10¹ + 9·10⁰; vị trí đánh số từ 0 bên phải); quy tắc lũy thừa theo vị trí đúng cho mọi hệ; hệ 2 (bit 0 và 1; ví dụ đúng/sai, đèn sáng/tối, từ tính trên ổ cứng); đổi nhị phân sang thập phân bằng cộng lũy thừa (11 0001 1001₂ = 793); dãy lũy thừa của 2 từ 2⁰ = 1 tới 2¹⁶ = 65536 | Hệ 16, số âm, số thực, bù 2 |
| 02 | Chuyển đổi nhị phân và thập phân | Nhị phân sang thập phân (110 0010 1001₂ = 1577); thập phân sang nhị phân bằng hai cách: chia 2 lấy dư (dễ nhưng dài) và "ướm số" (phép trừ lũy thừa lớn nhất không vượt quá số đang xét; mỗi lũy thừa dùng tối đa một lần; ghi kết quả); ví dụ 10501 = 8192 + 2048 + 256 + 4 + 1 = 10 1001 0000 0101₂ | Hệ 16 (Lesson 03), số âm |
| 03 | Hệ thập lục phân | Hệ 16: chữ số 0-9, A-F (A = 10 tới F = 15); 16 = 2⁴ nên 1 chữ số hệ 16 ứng với 4 bit; bảng 0-15 ở ba hệ; trọng số 8-4-2-1; hệ 2 sang 16 (nhóm 4 bit từ phải: 0010 1100 1101 0010 0111 0101₂ = 2CD275₁₆); 16 sang 2 (CAFE₁₆ = 1100 1010 1111 1110₂); 16 sang 10 (CAFE₁₆ = 12·4096 + 10·256 + 15·16 + 14 = 51966); 10 sang 16: chia 16 lấy dư, hoặc đi đường vòng 10 sang 2 rồi 2 sang 16 (ví dụ chuyến bay: đi đường dài hơn nhưng nhanh hơn) | Hệ 8, địa chỉ IPv6 chi tiết, địa chỉ MAC chi tiết ngoài việc nhận ra nó viết bằng hệ 16 |
| 04 | Ứng dụng hệ đếm trong mạng | Vì sao phải học hệ đếm: gắn với địa chỉ IP; IPv4 là 32 bit chia 4 octet (byte); đổi 192.168.1.13 sang nhị phân (11000000.10101000.00000001.00001101); mỗi octet 0-255; xem địa chỉ máy mình bằng `ipconfig` trong cmd (Windows, phím Windows + R); DNS công cộng 8.8.8.8 (dns.google) và 1.1.1.1 (Cloudflare); dải địa chỉ riêng RFC 1918: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 (chỉ nhận biết địa chỉ thuộc dải nào; ký hiệu /8 nói "8 bit đầu cố định", chưa dạy subnet) | Subnet mask, chia mạng con, tính số host, IPv6 |

Kết quả ghi lại từ lần chạy thật (2026-11-13, Windows 11):

```text
> nslookup 8.8.8.8 1.1.1.1
Server:  one.one.one.one
Address:  1.1.1.1

Name:    dns.google
Address:  8.8.8.8
```

```text
> nslookup 1.1.1.1 1.1.1.1
Server:  one.one.one.one
Address:  1.1.1.1

Name:    one.one.one.one
Address:  1.1.1.1
```

Kiểm chứng bằng CPython 3.14: `int('1100011001',2)` = 793; `int('11000101001',2)` = 1577; `bin(10501)` = `0b10100100000101`; `hex(int('001011001101001001110101',2))` = `0x2cd275`; `int('CAFE',16)` = 51966; `bin(0xCAFE)` = `0b1100101011111110`; `hex(10501)` = `0x2905`; các octet 192, 168, 1, 13 = `11000000`, `10101000`, `00000001`, `00001101`.

Kết quả `ipconfig` trong học liệu là ví dụ minh họa dựng theo bối cảnh Sao Biển (`192.168.10.21`), ghi rõ "minh họa", không chép từ máy thật.

## 6. Chỗ nguồn chưa chính xác và cách viết lại

- S03: "Message encoding: mã hóa thông tin" dễ nhầm với mã hóa bảo mật; viết "mã hóa thông điệp (encoding): đổi cách biểu diễn, không nhằm che giấu".
- S03: multicast "1 nguồn tới all, nhóm còn lại nhận nhưng drop" chỉ đúng trong một số trường hợp ở tầng 2; viết: multicast gửi tới một nhóm đích; thiết bị không thuộc nhóm không xử lý bản tin.
- S03: SSL/TLS đặt ở tầng 6 là cách xếp phổ biến trong giảng dạy, không phải phân định tuyệt đối; giữ như bảng của nguồn, ghi "thường được xếp".
- S04: "TCP: A = A @ B" không có nghĩa rõ ràng, bỏ.
- S05: "11.0001.10012" là 11 0001 1001 viết kèm chỉ số cơ số 2; viết lại có chỉ số rõ ràng.

## 7. Ngân sách tự học

Không có video. Mỗi lesson: bài đọc ≤ 15 phút (mục tiêu 8-12 phút), 2 câu tự kiểm tra, 3 câu hỏi bài đọc (khoảng 3 phút), quiz 5 câu (3 phút). Session 03 và 05 (4 lesson) khoảng 75-90 phút; Session 04 (3 lesson) khoảng 60 phút.

## 8. Trạng thái trên LMS – Session 03 (2026-11-13)

- Session 03: "Session 03: Mô hình OSI và đóng gói dữ liệu", position 3, loại "Lý thuyết", sessionId `6af67680ef91e6c526bbc863`.
- Lesson (chờ duyệt), mỗi lesson có bài đọc Markdown và 3 câu hỏi bài đọc trắc nghiệm:
  - Lesson 01: Giao thức mạng và bộ giao thức: `6af67682ef91e6c526bbc8d3`
  - Lesson 02: Quy tắc truyền thông và đóng gói: `6af67682ef91e6c526bbc8f5`
  - Lesson 03: Mô hình tham chiếu OSI: `6af67683ef91e6c526bbc8fe`
  - Lesson 04: Đóng gói và tháo gói dữ liệu: `6af67684ef91e6c526bbc909`
- 16 bài tập về nhà đã tạo (C: EASY 10 phút, N: MEDIUM 15 phút, P: GOOD 20 phút, riêng P1 25 phút, S: EXCELLENT 40 phút); đề có chèn bối cảnh Sao Biển, bài dùng bảng địa chỉ chung có chèn bảng; tiêu chí chấm không kèm đáp án.
- Chưa đưa lên vì MCP không có công cụ: quiz lesson, tài liệu giảng viên, bản HTML.

## 9. Trạng thái trên LMS – Session 04 (2026-11-13)

- Session 04: "Session 04: Bảo mật theo mô hình OSI", position 4, loại "Lý thuyết", sessionId `6af67a0bef91e6c526bd4e63`.
- Lesson (chờ duyệt), mỗi lesson có bài đọc Markdown và 3 câu hỏi bài đọc trắc nghiệm:
  - Lesson 01: Tổng quan bảo mật theo từng tầng OSI: `6af67a0def91e6c526bd4e90`
  - Lesson 02: Bảo mật tầng Transport và Network: `6af67a0eef91e6c526bd4e9e`
  - Lesson 03: Các nguy cơ bảo mật tầng Data Link: `6af67a0eef91e6c526bd4eb1`
- 16 bài tập về nhà đã tạo (C: EASY 10 phút, N: MEDIUM 15 phút, P: GOOD 20 phút, riêng P1 25 phút, S: EXCELLENT 40 phút). Mọi đề có chèn bối cảnh Sao Biển và câu "chỉ nhận biết, phân tích, phòng ngừa"; C4, N4, P1, P2, P3, S2, S3 có chèn bảng địa chỉ chung; P1 có chèn bảng luật ACL của N2. Tiêu chí chấm chỉ gồm thang điểm và tiêu chí, không kèm đáp án, không kèm danh sách lỗi cài sẵn của P1.
- Chưa đưa lên vì MCP không có công cụ: quiz lesson, tài liệu giảng viên, bản HTML (sim.html).

## 10. Trạng thái trên LMS – Session 05 (2026-11-13)

- Session 05: "Session 05: Hệ đếm và chuyển đổi cơ số", position 5, loại "Lý thuyết", sessionId `6af67ce2ef91e6c526be77f3`.
- Lesson (chờ duyệt), mỗi lesson có bài đọc Markdown và 3 câu hỏi bài đọc trắc nghiệm:
  - Lesson 01: Hệ đếm thập phân và nhị phân: `6af67ce4ef91e6c526be7839`
  - Lesson 02: Chuyển đổi nhị phân và thập phân: `6af67ce5ef91e6c526be7849`
  - Lesson 03: Hệ thập lục phân: `6af67ce6ef91e6c526be785a`
  - Lesson 04: Ứng dụng hệ đếm trong mạng: `6af67ce6ef91e6c526be7869`
- 16 bài tập về nhà đã tạo (C: EASY 10 phút, N: MEDIUM 15 phút, P: GOOD 20 phút, riêng P1 25 phút, S: EXCELLENT 40 phút). Mọi đề có chèn bối cảnh Sao Biển và quy ước viết chỉ số cơ số; C1-C4, N1-N4, P2 có thêm câu "làm bằng tay, Python chỉ để tự kiểm tra"; C3, N3, N4, P4, S3, S4 có chèn bảng địa chỉ chung và địa chỉ công cộng `203.0.113.25`. Tiêu chí chấm chỉ gồm thang điểm và tiêu chí (kèm quy tắc "không có bước làm tay: tối đa 30%"), không kèm đáp án số, bảng đổi, lệnh `python -c` kiểm tra hay danh sách lỗi cài sẵn của P1.
- Chưa đưa lên vì MCP không có công cụ: quiz lesson, tài liệu giảng viên, bản HTML (sim.html).
