# Ghi chú giảng viên – Bài tập về nhà Session 03

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C3, C4, N1, N2, P1, S2. Phương án thay thế: C1, C2, N3, N4, P4, S1. N1 là bài tập về nhà của nguồn ("tự viết chặng đường bản tin B trả lời A"), nên giữ N1 ở mọi phương án.

Bảng địa chỉ chung ở đầu đề lấy theo đặc tả, riêng MAC hai cổng nối giữa hai router (`AA:00:00:00:00:E1` của `R-01`, `BB:00:00:00:00:E2` của `R-02`) là giá trị đặt thêm cho bài tập, vì hình vẽ của nguồn có chặng giữa hai router (cổng 2a, 2b) mà đặc tả chưa cho địa chỉ.

Bài liên quan từng lesson: Lesson 01 (giao thức, bộ giao thức): C1, P3, S2. Lesson 02 (quy tắc truyền thông): C2, N4, S2, S4. Lesson 03 (mô hình OSI): C3, N3, P1, P3, S1, S3. Lesson 04 (đóng gói, tháo gói): C4, N1, N2, N3, P1, P2, P4, S1, S4.

## Đáp án mức Cơ bản

### C1 (mỗi dòng bảng 20 điểm: 12 điểm ghép đúng mô tả, 8 điểm vị trí; câu giải thích 20 điểm)

| Giao thức | Mô tả | Vị trí |
|---|---|---|
| HTTP | (c) | 1 |
| TCP | (d) | 2 |
| IP | (a) | 3 |
| Ethernet | (b) | 4 |

Câu giải thích (ý cần có): mỗi giao thức chỉ lo một phần việc (cách viết yêu cầu, chuyển giữa hai phần mềm, đưa gói tới đúng địa chỉ IP, đưa frame tới đúng card mạng trong LAN); phải phối hợp cả bộ thì lần truyền thông mới thành công.

Lỗi hay gặp: đổi chỗ IP và Ethernet vì "Ethernet là mạng nên ở trên"; ghi TCP là giao thức "lấy trang".

### C2 (mỗi dòng 100/6 điểm: 2/3 cho quy tắc, 1/3 cho lý do)

| Việc | Quy tắc |
|---|---|
| 1 | Kích thước (dữ liệu lớn chia nhỏ, bên nhận ghép lại) |
| 2 | Mã hóa thông điệp (encoding): đổi cách biểu diễn, không nhằm che giấu |
| 3 | Định dạng và đóng gói (bản tin sai cấu trúc bị drop) |
| 4 | Thời gian (hello time, dead time) |
| 5 | Tùy chọn chuyển phát (multicast tới một nhóm đích) |
| 6 | Không thuộc năm quy tắc: đây là mã hóa bảo mật (encryption), nhằm che giấu nội dung |

Lỗi hay gặp: xếp việc 6 vào "mã hóa thông điệp" (nhầm encoding với encryption, chính là chỗ nguồn viết dễ gây nhầm); xếp việc 3 vào "kích thước".

### C3 (10 điểm mỗi dòng: 6 điểm số tầng, 4 điểm tên tầng)

| Thứ | Tầng | Tên tầng |
|---|---|---|
| (1) HTTP | 7 | Application |
| (2) DNS | 7 | Application |
| (3) TLS | 6 | Presentation (thường được xếp ở tầng này) |
| (4) NetBIOS | 5 | Session |
| (5) TCP cổng 443 | 4 | Transport |
| (6) Địa chỉ IP `192.168.10.10` | 3 | Network |
| (7) Router `R-01` | 3 | Network |
| (8) Địa chỉ MAC `AA:00:00:00:00:10` | 2 | Data Link |
| (9) Switch tầng 2 `SW-01` | 2 | Data Link |
| (10) Cáp và điện áp | 1 | Physical |

Lỗi hay gặp: xếp DNS ở tầng 3 "vì liên quan địa chỉ IP"; xếp switch ở tầng 1 (nhầm với hub). Không trừ điểm nếu sinh viên ghi chú TLS có thể xếp khác, miễn ghi tầng 6 theo bảng của bài.

### C4 (mỗi dòng bảng 16 điểm: 8 điểm tên đơn vị dữ liệu, 8 điểm mảnh thông tin; dòng tháo gói 20 điểm)

| Tầng | Tên đơn vị dữ liệu | Mảnh thông tin |
|---|---|---|
| 7-5 | Data | Yêu cầu HTTP lấy trang danh sách tour |
| 4 | Segment | `51001` (cổng nguồn), `443` (cổng đích) |
| 3 | Packet | `192.168.10.21` (IP nguồn), `192.168.10.10` (IP đích) |
| 2 | Frame | `AA:00:00:00:00:01` (MAC nguồn), `AA:00:00:00:00:10` (MAC đích) |
| 1 | Bit | Tín hiệu điện trên cáp tới `SW-01` |

Tháo gói tại `SRV-01` (từ tầng 1 lên): bit, frame, packet, segment, data.

Đủ 8 mảnh, mỗi mảnh dùng một lần (2 + 2 + 2 + 1 + 1 = 8). MAC đích là `SRV-01` vì hai máy cùng LAN Hà Nội. Lỗi hay gặp: đặt MAC đích là `R-01` (áp nhầm trường hợp khác LAN); viết thứ tự tháo gói giống thứ tự đóng gói.

## Đáp án mức Nâng cao

### N1 – bài của nguồn (mỗi chặng 20 điểm, 5 điểm mỗi ô; câu 2: 20 điểm; câu 3: 20 điểm)

| Chặng | MAC nguồn | MAC đích | IP nguồn | IP đích |
|---|---|---|---|---|
| 1. `PC-DN-01` tới `R-02` (qua `SW-02`) | `BB:00:00:00:00:21` | `BB:00:00:00:00:F2` | `192.168.20.21` | `192.168.10.21` |
| 2. `R-02` tới `R-01` | `BB:00:00:00:00:E2` | `AA:00:00:00:00:E1` | `192.168.20.21` | `192.168.10.21` |
| 3. `R-01` tới `PC-01` (qua `SW-01`) | `AA:00:00:00:00:F1` | `AA:00:00:00:00:01` | `192.168.20.21` | `192.168.10.21` |

Câu 2: `PC-01` ở LAN khác (`192.168.10.x`), frame chỉ đi được trong LAN Đà Nẵng nên `PC-DN-01` gửi frame tới cổng LAN của `R-02` (`192.168.20.1`); IP đích vẫn là `PC-01` để các router biết đưa gói về đâu.

Câu 3: IP nguồn và IP đích đổi vị trí cho nhau so với chiều đi (chiều đi: nguồn `192.168.10.21`, đích `192.168.20.21`). Ở từng chặng, MAC nguồn và MAC đích cũng đổi vị trí so với chặng tương ứng của chiều đi (ví dụ chiều đi chặng giữa: nguồn `AA:00:00:00:00:E1`, đích `BB:00:00:00:00:E2`).

Điểm cốt lõi (theo hình 15 của nguồn): qua mỗi router, frame cũ bị hủy và frame mới được tạo, MAC đổi; packet giữ nguyên hai địa chỉ IP. Lỗi hay gặp: giữ MAC `BB:00:00:00:00:21` làm MAC nguồn suốt ba chặng; đổi IP nguồn thành IP của router; ghi chặng 3 với MAC nguồn là `BB:00:00:00:00:F2`.

Ghi chú cho giảng viên: router còn thay đổi một số trường khác của packet (ví dụ giảm TTL), nằm ngoài phạm vi buổi này; "IP giữ nguyên" ở đây là hai địa chỉ IP nguồn và đích. Nếu sinh viên nêu NAT, nhắc rằng đường nối nội bộ trong đề được giả định không qua NAT.

### N2 (mỗi dòng bảng 20 điểm; câu 2: 20 điểm)

| Frame | MAC nguồn | MAC đích | IP nguồn | IP đích | Cổng ra |
|---|---|---|---|---|---|
| 1 | `AA:00:00:00:00:01` | `AA:00:00:00:00:10` | `192.168.10.21` | `192.168.10.10` | 10 |
| 2 | `AA:00:00:00:00:10` | `AA:00:00:00:00:01` | `192.168.10.10` | `192.168.10.21` | 1 |
| 3 | `AA:00:00:00:00:02` | `AA:00:00:00:00:03` | `192.168.10.22` | `192.168.10.23` | 3 |
| 4 | `AA:00:00:00:00:01` | `AA:00:00:00:00:F1` | `192.168.10.21` | `192.168.20.21` | 24 |

Câu 2: `SW-01` đọc MAC đích (tầng 2), không đọc IP. Frame 4 đi tới máy ở LAN khác nên MAC đích là cổng LAN của `R-01`; MAC của `PC-DN-01` không có trong LAN Hà Nội.

Lỗi hay gặp: frame 4 ghi MAC đích `BB:00:00:00:00:21` và cổng ra "không biết"; ghi IP đích của frame 4 là `192.168.10.1` (nhầm MAC đích với IP đích).

### N3 (20 điểm mỗi dòng: 6 điểm tầng, 7 điểm thông tin đọc, 7 điểm frame đi ra)

| Thiết bị | Tháo gói tới tầng | Thông tin đọc để quyết định | Frame đi ra |
|---|---|---|---|
| `SW-01` | 2 | MAC đích `AA:00:00:00:00:F1` | Giữ nguyên frame, chuyển ra cổng 24 |
| `R-01` | 3 | IP đích `192.168.20.21` | Tạo frame mới: MAC nguồn `AA:00:00:00:00:E1`, MAC đích `BB:00:00:00:00:E2` |
| `R-02` | 3 | IP đích `192.168.20.21` | Tạo frame mới: MAC nguồn `BB:00:00:00:00:F2`, MAC đích `BB:00:00:00:00:21` |
| `SW-02` | 2 | MAC đích `BB:00:00:00:00:21` | Giữ nguyên frame |
| `PC-DN-01` | 7 (tháo hết từ 1 lên 7) | MAC đích, IP đích là của mình, cổng đích để giao dữ liệu cho đúng phần mềm | Không chuyển tiếp |

Hình 14 của nguồn vẽ đúng ý này: máy gửi đi từ 7 xuống 1, switch lên 2 rồi xuống 1, máy nhận lên 7. Lỗi hay gặp: cho switch đọc IP; cho router "giữ nguyên frame".

### N4 (mỗi dòng 16 điểm; câu 2: 20 điểm)

| Sự việc | Kiểu chuyển phát | Nguồn | Đích | Máy không xử lý |
|---|---|---|---|---|
| 1 | Unicast | `PC-03` | `PRN-01` | Không có (chỉ một đích) |
| 2 | Unicast | `PRN-01` | `PC-03` | Không có |
| 3 | Broadcast | `PC-05` | Mọi thiết bị khác trong LAN Hà Nội | Không có (mọi thiết bị trong LAN đều là đích) |
| 4 | Multicast | `SRV-01` | Nhóm `PC-01` đến `PC-04` | Các thiết bị ngoài nhóm, ví dụ `PC-05` đến `PC-12` |
| 5 | Unicast (4 lần) | `SRV-01` | Lần lượt `PC-01`, `PC-02`, `PC-03`, `PC-04` | Không có |

Câu 2: cách 4 gửi 1 bản tin tới cả nhóm; cách 5 gửi 4 bản tin unicast riêng. Sự việc 1 và 2 cho thấy truyền thông hai chiều: bản tin trả lời đổi vai nguồn và đích.

Lỗi hay gặp: ghi sự việc 5 là multicast "vì gửi cho nhiều máy"; ghi multicast là "gửi tới tất cả nhưng chỉ nhóm xử lý" (cách nói của nguồn chỉ đúng một số trường hợp ở tầng 2; đáp án chuẩn: gửi tới một nhóm đích, máy ngoài nhóm không xử lý). Ở cột "Máy không xử lý" dòng 4, chấp nhận câu trả lời "các máy ngoài nhóm" không cần liệt kê.

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Câu trả lời "do AI sinh" được cài 4 lỗi có chủ đích:

| Lỗi | Dòng | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| Sai tổ chức | 1 | Mô hình OSI do ISO đưa ra (chuẩn ISO/IEC 7498-1) | Dẫn chiếu chuẩn ISO/IEC 7498-1 hoặc tài liệu Cisco Networking Academy |
| Đảo IP và MAC | 3 | Tầng 2 dùng địa chỉ MAC (vật lý, trên card mạng) để phân biệt máy trong LAN; tầng 3 dùng địa chỉ IP (logic) để tìm đường | Bảng chặng: `SW-01` chuyển frame theo MAC đích; `R-01` chọn đường theo IP đích `192.168.20.21` |
| Sai chiều đóng gói | 5 | Đóng gói từ tầng 7 xuống tầng 1: data, segment, packet, frame, bit; thứ tự trong câu là của tháo gói (từ dưới lên) | Hình đóng gói và tháo gói của bài học |
| Đảo việc của router | 7 | Qua router, frame cũ bị hủy, MAC nguồn và đích đổi theo từng chặng; IP nguồn và đích giữ nguyên | Bảng 3 chặng `PC-01` tới `PC-DN-01`: IP luôn `192.168.10.21` tới `192.168.20.21`, MAC đổi ở mỗi chặng |

Dòng 2, 4, 6 đúng, quyết định đúng là "giữ" (dòng 4 đúng vì đã viết "thường được xếp"). Nếu sinh viên nêu NAT là trường hợp router đổi IP (đã học ở Session 01), cộng điểm lập luận, nhưng vẫn phải kết luận dòng 7 sai với đường nối `R-01` – `R-02` trong đề.

Chấm: mỗi lỗi tìm đúng kèm bằng chứng 15 điểm (60); bản sửa đúng cả 7 dòng 15; nhật ký đủ 7 dòng, đủ bốn cột, có bằng chứng cụ thể (bảng chặng tự lập hoặc dẫn chiếu) 25. Đánh dấu "loại bỏ" một dòng đúng (2, 4, 6): trừ 5 điểm mỗi dòng. Sinh viên chỉ tìm được lỗi dòng 1 và 3 thường là hỏi lại AI khác mà không tự lập bảng chặng.

### P2

Bảng mong đợi:

| Tiêu chí | Trường hợp A | Trường hợp B |
|---|---|---|
| MAC đích khi rời `PC-01` | `AA:00:00:00:00:10` (`SRV-01`) | `AA:00:00:00:00:F1` (cổng LAN của `R-01`) |
| Thiết bị đọc IP đích để chọn đường | Không có router nào trên đường; `SW-01` chỉ đọc MAC | `R-01` và `R-02` |
| Số lần frame được tạo mới trên đường đi | 0 (chỉ `PC-01` tạo frame ban đầu) | 2 (tại `R-01` và tại `R-02`) |
| Địa chỉ không đổi từ đầu đến cuối | Cả MAC và IP | Chỉ IP nguồn và IP đích |

Đoạn trả lời chị Lan: IP như địa chỉ nhà (đưa bản tin tới đúng mạng, tìm đường giữa các mạng), MAC như tên người trong nhà (phân biệt máy trong cùng LAN); trong LAN, switch chỉ đọc MAC; cần cả hai. Chỗ không khớp chấp nhận nhiều cách, ví dụ: người giao hàng giữ nguyên một gói suốt đường, còn qua mỗi router frame được tạo mới; hoặc địa chỉ nhà cố định còn IP có thể được cấp lại. Không chấp nhận "MAC đổi được ở mỗi chặng vì máy đổi card mạng".

Chấm: bảng 4 tiêu chí 60 (15 mỗi tiêu chí, đủ hai cột); đoạn trả lời dùng đúng ví dụ 25; chỗ không khớp hợp lý 15.

### P3

1. HTTP tầng 7 (cách viết yêu cầu và phản hồi trang); TLS thường được xếp tầng 6 (bảo vệ nội dung phiên); TCP tầng 4 (chuyển dữ liệu giữa trình duyệt và Nginx, phân biệt bằng cổng); IP tầng 3 (đưa gói từ `192.168.10.21` tới `192.168.10.10`); Ethernet tầng 2 và 1 (frame, địa chỉ MAC, tín hiệu trên cáp). Chấp nhận Ethernet chỉ ghi tầng 2 nếu nêu tầng 1 là tín hiệu trên cáp.
2. Tầng 5 không có giao thức riêng trong danh sách. OSI là mô hình tham chiếu: chia nhóm công việc để gọi tên và phân tích, không bắt mỗi tầng phải có đúng một giao thức; trong bộ giao thức thực tế, việc của một tầng có thể do giao thức ở tầng khác hoặc phần mềm ứng dụng đảm nhận.
3. Xếp TLS vào tầng 6 là cách xếp phổ biến trong giảng dạy, không phải phân định tuyệt đối; TLS chạy trên TCP và phục vụ trực tiếp ứng dụng, nên tài liệu khác nhau có thể xếp khác.
4. Không tới được: thiếu IP thì không có địa chỉ đích logic để đóng gói packet; nguồn nhấn mạnh không có IP thì không hoàn thành được đóng gói, bản tin không tồn tại.

Chấm: 25 điểm mỗi ý. Trừ điểm nếu kết luận "OSI sai" hoặc "phải có đủ 7 giao thức".

### P4

1. F1: điểm X, `SRV-01` gửi, `R-01` nhận (MAC đích là cổng LAN của `R-01`). F3: điểm Y, `R-01` gửi, `R-02` nhận. F2: điểm Z, `R-02` gửi, `PC-DN-01` nhận (qua `SW-02`).
2. Thứ tự thời gian: F1, F3, F2.
3. Cả ba cùng IP nguồn `192.168.10.10`, IP đích `192.168.20.21`, MAC khác nhau: là cùng một bản tin `SRV-01` gửi `PC-DN-01`; qua router MAC đổi, IP giữ nguyên.
4. F4 ghi ở điểm X (LAN Hà Nội) nhưng MAC đích là `BB:00:00:00:00:21` của `PC-DN-01`, máy ở LAN khác. Frame đúng phải có MAC đích `AA:00:00:00:00:F1` (cổng LAN của `R-01`), giống F1. Frame như vậy là dấu hiệu cấu hình sai hoặc lưu lượng bất thường; Minh ghi lại thời điểm và báo chị Hạnh, không tự xử lý thêm.

Chấm: 30 + 15 + 25 + 30. Ý 4 chỉ yêu cầu nhận biết và báo cáo, không yêu cầu nêu nguyên nhân cụ thể (cơ chế ARP và các kiểu giả mạo học ở Session 04).

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: kiểm từng tầng theo bảng của bài học (7 HTTP, DNS; 6 SSL/TLS; 5 NetBIOS, Sockets; 4 TCP, UDP; 3 IP, ICMP, routing, router và switch tầng 3; 2 MAC, ARP, VLAN, switch tầng 2; 1 cáp, điện áp, tần số, hub). Tên đơn vị dữ liệu: data (7-5), segment, packet, frame, bit. Trừ điểm nếu hình vẽ đóng gói đi từ dưới lên. Không yêu cầu giải thích cơ chế ARP, VLAN, ICMP.
- S2: mỗi quy định phải kiểm tra được (ví dụ "bắt buộc có mã tour, ngày đi, số khách", "tối đa 10 khách mỗi yêu cầu, đoàn lớn hơn chia nhiều yêu cầu", "Hà Nội trả lời trong 30 phút", "gửi riêng cho nhóm điều hành Hà Nội"); con số do sinh viên tự đặt, chấm tính nhất quán. Quy tắc mã hóa thông điệp phải là cách biểu diễn (ví dụ ngày viết dạng `2026-12-05`, tiếng Việt có dấu), không phải đặt mật khẩu: viết thành mã hóa bảo mật thì mất điểm tiêu chí 1 ở dòng đó. Hai yêu cầu sai phải bị xử lý như "drop" và báo lại, nhất quán với quy định.
- S3: thứ tự mong đợi: tầng 1 (dây, đèn cổng), tầng 2 (máy cắm đúng `SW-02`, cùng LAN có liên lạc được), tầng 3 (địa chỉ `192.168.20.21`, `R-02` là `192.168.20.1`, tới được `SRV-01` qua `R-01`), tầng 4 (cổng 443 trên `SRV-01`), tầng 6 (kết nối TLS), tầng 7 (Nginx, tên miền `tour.saobien.example`, DNS). Lệnh dùng được: các lệnh đã học như `nslookup`, `curl -sI`, `ipconfig`. Phải có 2 lần thử ở hai tầng khác nhau. Không yêu cầu và không chấm cấu hình thiết bị.
- S4: bảng đối chiếu tối thiểu gồm: thùng hàng hoặc lớp bọc (đóng gói), bóc từng lớp ở nơi nhận (tháo gói), chia nhỏ ổ bánh mì cho vừa chai nước (quy tắc kích thước), địa chỉ nhà (IP), tên người trong nhà (MAC), người giao hàng từng chặng (router, frame mới mỗi chặng). Giới hạn ví dụ hợp lệ, ví dụ: bưu kiện thật không bị bóc và bọc lại ở mỗi trạm như frame qua router; ví dụ không thể hiện được tín hiệu điện, ánh sáng ở tầng 1. Trừ điểm nếu đưa MTU, subnet mask, cơ chế ARP làm ý chính.

## Mức AI

C1-C4, N1-N4, P2, P4: AI-0. P3, S1-S4: AI-1 (chỉ nhờ giải thích khái niệm; sản phẩm tự làm). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ đủ 7 dòng.
