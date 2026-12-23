# Ghi chú giảng viên – Bài tập về nhà Session 04

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C1, C4, N2, N4, P1, S1. Bộ này phủ cả ba lesson: Lesson 01 (C1, P1, S1), Lesson 02 (N2, P1, một phần C1), Lesson 03 (C4, N4, P1). Phương án thay thế: C2, C3, N1, N3, P3, S2 (Lesson 01: C2, N1; Lesson 02: C3, N3, S2; Lesson 03: P3). Nguồn của buổi không giao bài tập về nhà nên không có bài bắt buộc phải giữ; nên giữ một bài ACL (N2 hoặc S2) ở mọi phương án vì nguồn ghi ACL là "cực kì quan trọng".

Bài liên quan từng lesson: Lesson 01 (tổng quan theo tầng, vật lý, thiết bị đầu cuối, chính sách người dùng): C1, C2, N1, P1, P4, S1, S4. Lesson 02 (TCP/UDP, SYN/UDP flooding, ACL, định tuyến): C1, C3, N2, N3, P1, P2, S2, S4. Lesson 03 (ARP giả mạo, DHCP giả mạo, tấn công trong LAN): C1, C4, N4, P1, P3, P4, S3.

Số liệu đặt thêm cho bài tập, ngoài đặc tả: địa chỉ `PC-04` đến `PC-12` (`192.168.10.24` đến `192.168.10.32`); cổng 15 đến 23 của `SW-01` để trống; `R-01` là máy chủ DHCP (cùng giả định với bài đọc Lesson 03); `PC-DN-02` `192.168.20.22`, máy `192.168.20.30` ở Đà Nẵng; các máy lạ `CC:00:00:00:00:66`, `CC:00:00:00:00:77` (`192.168.10.77`), `CC:00:00:00:00:99`, `192.168.10.88`; phòng máy chủ nhỏ (N1); bảng chờ 256 chỗ, 30 giây (N3). Mọi bảng ARP, bảng MAC, cấu hình là minh họa.

Nhắc chung khi chấm: bài làm có bước thực hiện tấn công, tên hay lệnh của công cụ tấn công thì không cộng điểm phần đó và nhắc sinh viên; mọi nội dung chỉ ở mức nhận biết, phân tích, phòng ngừa. Port security, DHCP snooping, Dynamic ARP Inspection: sinh viên nêu tên là được, không yêu cầu và không chấm cấu hình.

## Đáp án mức Cơ bản

### C1 (mỗi dòng bảng 8 điểm; 2 câu giải thích 20 điểm)

| Biện pháp | Nơi được bảo vệ |
|---|---|
| (1) Camera, khóa cửa phòng máy chủ | Tầng 1, Physical (bảo mật vật lý) |
| (2) Chỉ dùng TLS 1.2 và TLS 1.3 | Tầng 6, Presentation (TLS thường được xếp ở tầng này) |
| (3) Sửa lỗi trong mã trang đặt tour | Tầng 7, Application |
| (4) ACL lọc theo IP nguồn và cổng đích | Tầng 3 và tầng 4, Network và Transport |
| (5) Xác thực định tuyến giữa `R-01` và `R-02` | Tầng 3, Network |
| (6) Theo dõi yêu cầu mở kết nối TCP, phát hiện SYN flooding | Tầng 4, Transport |
| (7) Theo dõi bảng MAC, không cho thiết bị lạ cắm vào cổng trống | Tầng 2, Data Link |
| (8) Phát hiện máy trả lời ARP giả danh `192.168.10.1` | Tầng 2, Data Link |
| (9) Mật khẩu BIOS/UEFI, BitLocker cho laptop | Thiết bị đầu cuối |
| (10) Cấm tự cài phần mềm, đào tạo nhân sự | Con người và chính sách |

Câu giải thích (ý cần có): tầng nào cũng có điểm yếu riêng, biện pháp ở một tầng không chặn được điểm yếu ở tầng khác (ví dụ TLS không ngăn người lạ rút cáp trong tủ rack); cần bảo vệ nhiều lớp (defense in depth) để một lớp bị vượt qua thì lớp khác vẫn chặn.

Chấm dòng (4): chỉ ghi tầng 3 hoặc chỉ ghi tầng 4 được 4/8 điểm. Dòng (1): chấp nhận "tầng 1 và vật lý". Lỗi hay gặp: xếp (8) ở tầng 3 "vì có địa chỉ IP"; xếp (2) ở tầng 4 vì tên TLS có chữ "Transport"; xếp (9) vào tầng 1. Nếu sinh viên lập luận (9) cũng là bảo mật vật lý khi máy bị mất, cho 4/8 điểm nếu không ghi "thiết bị đầu cuối".

### C2 (mỗi dòng 15 điểm: 10 điểm ghép, 5 điểm lý do; câu UEFI 10 điểm)

| Tình huống | Biện pháp |
|---|---|
| 1 | (C) BitLocker: ổ đĩa tháo sang máy khác vẫn không đọc được nếu thiếu khóa |
| 2 | (A) Mật khẩu đăng nhập: không đăng nhập thì không vào được màn hình làm việc |
| 3 | (B) Mật khẩu BIOS/UEFI: chặn người lạ đổi thiết lập khởi động |
| 4 | (D) Phân quyền tối thiểu: tài khoản kinh doanh không cần quyền quản trị, quyền thư mục kế toán |
| 5 | (E) Cấm tự cài phần mềm không qua IT |
| 6 | (F) Đào tạo nhân sự: nhận biết email giả danh |

Câu UEFI: UEFI là bản kế nhiệm của BIOS, nâng cao hơn BIOS; cả hai là phần sụn khởi động máy và đều đặt được mật khẩu.

Lỗi hay gặp: ghép tình huống 1 với mật khẩu đăng nhập (nghĩ mật khẩu Windows bảo vệ cả dữ liệu trên ổ đĩa; đây chính là lỗi thường gặp ở bài đọc Lesson 01); ghép 3 với mật khẩu đăng nhập; viết "UEFI là bản cũ của BIOS". Vì đề yêu cầu mỗi biện pháp dùng đúng một lần, đáp án là duy nhất; sinh viên ghép 5 với (F) thì 6 sẽ thiếu biện pháp, trừ điểm cả hai dòng.

### C3 (mỗi ứng dụng 10 điểm: 6 điểm chọn, 4 điểm lý do; bảng đối chiếu 30 điểm, 7,5 điểm mỗi dòng; câu ACL 10 điểm)

| Ứng dụng | TCP hay UDP | Lý do |
|---|---|---|
| 1. Email báo giá | TCP | Cần đủ, đúng nội dung; chậm một chút không sao |
| 2. Tải tệp hợp đồng | TCP | Thiếu một phần là tệp hỏng |
| 3. Nhắn tin nội bộ | TCP | Cần tin cậy, không mất tin nhắn |
| 4. Gọi thoại qua Internet | UDP | Thời gian thực, cần độ trễ rất thấp |
| 5. Họp video trực tuyến | UDP | Thời gian thực, đến muộn còn tệ hơn mất một ít |
| 6. Đồng bộ bảng giá | TCP | Sai một con số là báo giá sai, cần tin cậy |

| Tầng OSI | Tầng TCP/IP |
|---|---|
| 7, 6, 5 (Application, Presentation, Session) | Application |
| 4 Transport | Transport |
| 3 Network | Internet |
| 2, 1 (Data Link, Physical) | Network Access |

Câu ACL: ACL làm việc ở tầng 3 và tầng 4 của OSI (lọc theo địa chỉ IP và số cổng), tương ứng tầng Internet và tầng Transport của TCP/IP.

Lỗi hay gặp: chọn UDP cho tải tệp "vì nhanh hơn"; cho rằng UDP "không trễ" (đúng là độ trễ rất thấp, không phải bằng 0); ghép tầng 3 OSI với tầng Network Access vì tên gần giống "Network". Không trừ điểm nếu sinh viên ghi chú thêm rằng một số ứng dụng hiện đại có cách làm khác, miễn lựa chọn theo tiêu chí tin cậy và thời gian thực như bài học.

### C4 (12,5 điểm mỗi dòng: 8 điểm phân loại, 4,5 điểm dấu hiệu)

| Sự việc | Phân loại | Dấu hiệu |
|---|---|---|
| 1 | Bình thường | `SRV-01` trả lời đúng MAC của chính nó khi được hỏi |
| 2 | ARP giả mạo | Máy lạ tự nhận IP của `R-01`, gửi trả lời khi không ai hỏi |
| 3 | Thiết bị lạ trong LAN | MAC lạ ở cổng 18, cổng để trống theo sơ đồ |
| 4 | DHCP giả mạo | Máy chủ DHCP không phải `R-01`, default gateway khác `192.168.10.1` |
| 5 | Bình thường | `R-01` là máy chủ DHCP hợp lệ, laptop đã đăng ký |
| 6 | ARP giả mạo | Hai IP khác nhau cùng một MAC lạ trong bảng ARP |
| 7 | Thiết bị lạ trong LAN | Thiết bị chưa đăng ký cắm vào cổng trống, vi phạm chính sách |
| 8 | Bình thường | MAC mới ở đúng cổng 10, đã cập nhật sổ thiết bị |

Lỗi hay gặp: xếp sự việc 1 là ARP giả mạo vì "có ARP"; xếp 8 là thiết bị lạ vì "MAC thay đổi" (điểm khác biệt là có cập nhật sổ thiết bị và đúng cổng của `SRV-01`); xếp 3 là ARP giả mạo khi chưa có bản tin ARP bất thường. Chấp nhận ghi thêm "vi phạm chính sách cấm thay đổi kết cấu mạng" ở dòng 7.

## Đáp án mức Nâng cao

### N1 (mỗi tiêu chí 10 điểm: 5 điểm đánh giá, 5 điểm việc cần làm; câu tủ rack 20 điểm)

| Tiêu chí | Hiện trạng | Đánh giá | Việc cần làm |
|---|---|---|---|
| T1 Khóa, cửa luôn đóng, khuyến nghị hai lớp | Một cửa gỗ có khóa, ban ngày thường mở | Không đạt | Luôn đóng và khóa cửa; dùng giải pháp làm mát thay cho mở cửa; xem xét thêm lớp cửa thứ hai |
| T2 Bảo vệ, không phận sự miễn vào | Bảo vệ tòa nhà trực 24 giờ, ghi tên khách, có biển | Đạt | Duy trì |
| T3 Camera thấy cửa phòng | Camera quay về thang máy | Không đạt | Chỉnh hoặc lắp camera quan sát được cửa phòng |
| T4 Cảnh báo xâm nhập | Không có | Không đạt | Lắp thiết bị báo khi cửa mở ngoài giờ |
| T5 Điều hòa chạy liên tục | Tắt lúc 18:00 và cuối tuần, `SRV-01` chạy liên tục | Không đạt | Cho điều hòa chạy liên tục |
| T6 Bụi, ẩm dưới 60%, côn trùng | Sàn sạch, 45%, chưa thấy côn trùng | Đạt | Duy trì, theo dõi định kỳ |
| T7 Chỉ người có thẩm quyền | Nhân viên vệ sinh giữ chìa | Không đạt | Thu chìa; vệ sinh chỉ vào khi có IT đi cùng |
| T8 Tủ rack luôn khóa | Chìa cắm sẵn trên cửa tủ | Không đạt | Rút chìa, chỉ chị Hạnh và Minh giữ |

Tổng: 2 Đạt (T2, T6), 6 Không đạt (T1, T3, T4, T5, T7, T8). T1, T3, T8 là "có nhưng bị vô hiệu" theo quy ước của đề.

Câu tủ rack (ý cần có): khóa tủ là lớp bảo vệ thứ hai; người đã vào được phòng (nhân viên vệ sinh, thợ sửa điều hòa, người lợi dụng cửa mở) vẫn không chạm được `SW-01`, `R-01`, `SRV-01`; đúng với khuyến nghị nhiều lớp.

Việc cần làm chấp nhận nhiều cách viết, miễn sửa đúng điểm không đạt. Lỗi hay gặp: đánh giá T1 "Đạt vì có khóa" (bỏ qua quy ước vô hiệu); đánh giá T2 "Không đạt vì không có bảo vệ riêng của phòng" (đề cho bảo vệ tòa nhà kiểm soát người lên tầng và có biển, tính là đạt; nếu sinh viên lập luận chặt rằng cần người kiểm soát riêng cửa phòng, cho 3/5 điểm đánh giá).

### N2 – bài ACL (mỗi gói 10 điểm: 4 điểm các luật đã xét, 3 điểm luật khớp, 3 điểm kết quả; câu 2: 20 điểm; câu 3: 20 điểm)

Xét từng gói theo thứ tự luật, dừng ở luật khớp đầu tiên:

| Gói | Xét từng luật | Luật khớp đầu tiên | Kết quả |
|---|---|---|---|
| G1 `192.168.20.21` tới `192.168.10.10` TCP 443 | Luật 1: IP nguồn không phải `.30`, không khớp. Luật 2: nguồn thuộc `192.168.20.x`, đích `192.168.10.10`, TCP 443, khớp | 2 | Cho phép |
| G2 `192.168.20.30` tới `192.168.10.10` TCP 443 | Luật 1: IP nguồn `192.168.20.30`, khớp | 1 | Chặn (luật 2 lẽ ra cho phép nhưng không được xét) |
| G3 `192.168.20.22` tới `192.168.10.10` TCP 80 | Luật 1: không khớp. Luật 2: cổng 80 khác 443, không khớp. Luật 3: nguồn thuộc `192.168.20.x`, đích `192.168.10.10`, TCP 80, khớp | 3 | Chặn |
| G4 `192.168.20.21` tới `192.168.10.50` TCP 80 | Luật 1: không khớp. Luật 2: đích khác `192.168.10.10`. Luật 3: đích khác. Luật 4: nguồn `192.168.20.21`, đích `192.168.10.50`, mọi giao thức, khớp | 4 | Cho phép |
| G5 `192.168.20.22` tới `192.168.10.50` TCP 80 | Luật 1, 2, 3: không khớp (nguồn, đích). Luật 4: nguồn `.22` khác `.21`, không khớp. Luật 5: khớp | 5 | Chặn |
| G6 `192.168.20.21` tới `192.168.10.21` UDP 50000 | Luật 1: không khớp. Luật 2, 3: đích khác `192.168.10.10`. Luật 4: đích khác `192.168.10.50`. Luật 5: khớp | 5 | Chặn |

Kết quả: cho phép G1, G4; chặn G2, G3, G5, G6.

Câu 2: đổi chỗ luật 1 và 2 thì chỉ G2 đổi kết quả: G2 khớp luật "Cho phép 192.168.20.x tới 192.168.10.10 TCP 443" (nay đứng đầu) nên được cho phép; luật chặn `192.168.20.30` không còn được xét cho gói này. Các gói khác giữ nguyên kết quả (G1 vẫn cho phép, chỉ đổi số thứ tự luật khớp). Ý cần có: thứ tự luật quyết định kết quả; luật cụ thể (chặn một máy) phải đặt trước luật rộng (cho cả dải).

Câu 3: không qua được. Gói này khớp luật 3 (chặn) trước, và kể cả không có luật 3 thì luật 5 chặn mọi gói còn lại; luật đặt sau luật 5 không bao giờ được xét. Luật mới phải đặt trước luật 3 (ví dụ ngay sau luật 2); đặt ở vị trí 1 cũng đúng vì không gói nào của `192.168.20.21` khớp luật 1.

Lỗi hay gặp: G2 ghi "Cho phép theo luật 2" (xét luật "phù hợp nhất" thay vì luật khớp đầu tiên); G6 ghi "Cho phép theo luật 4" vì cùng nguồn `192.168.20.21` (bỏ qua IP đích); câu 3 cho rằng luật thêm cuối "ghi đè" luật 3. Chấm cột "các luật đã xét": phải nêu được luật nào không khớp và vì sao (nguồn, đích hay cổng), không chỉ ghi số luật.

### N3 (câu 1: 15; câu 2: 20; câu 3: 20; câu 4: 25, gồm A 10, B 10, kết luận 5; câu 5: 20)

Các phép tính đã chạy lại bằng `python -c`.

| Câu | Phép tính | Kết quả |
|---|---|---|
| (1) | 256 / 64 = 4 | Đầy sau 4 giây, lúc 9:00:04; từ đó yêu cầu của chị Lan bị từ chối |
| (2) | Sau 30 giây, số yêu cầu bị xóa bằng số yêu cầu mới vào: nhiều nhất 8 × 30 = 240 chỗ | 240 < 256, không đầy, còn 16 chỗ |
| (3) | 8 × 30 = 240 < 256; 9 × 30 = 270 >= 256 | 9 yêu cầu mỗi giây |
| (4) | A: 64 × 30 = 1920 > 512, đầy sau 512 / 64 = 8 giây. B: nhiều nhất 64 × 3 = 192 < 256 | A vẫn đầy (chỉ chậm hơn 4 giây); B không đầy. Chọn B |
| (5) | 256 / 3 = 85,33...; 85 × 3 = 255 < 256; 86 × 3 = 258 >= 256 | 86 yêu cầu mỗi giây |

Ý cần có ở câu 4 và 5: SYN flooding làm cạn tài nguyên (bảng chờ), dịch vụ ngừng phục vụ người dùng hợp lệ; tăng tài nguyên chỉ kéo dài thời gian, giảm thời gian giữ chỗ hiệu quả hơn nhưng kẻ tấn công tăng tốc độ thì vẫn làm đầy được, nên cần thêm biện pháp khác. Không yêu cầu nêu biện pháp cụ thể ngoài phạm vi bài.

Lỗi hay gặp: câu 2 tính 8 × 60 hoặc cộng dồn mãi mà quên yêu cầu bị xóa sau 30 giây; câu 3 làm tròn 256 / 30 = 8,53... thành 8; câu 5 ghi 85. Cho nửa điểm nếu phép tính đúng nhưng kết luận sai đơn vị.

### N4 (câu 1: 40, 8 điểm mỗi dòng; câu 2: 15; câu 3: 20; câu 4: 15; câu 5: 10)

| Máy | Dòng ARP | Đúng / Sai | MAC đúng |
|---|---|---|---|
| `PC-02` | `192.168.10.1` là `CC:00:00:00:00:66` | Sai | `AA:00:00:00:00:F1` (`R-01`) |
| `PC-02` | `192.168.10.10` là `AA:00:00:00:00:10` | Đúng | `AA:00:00:00:00:10` |
| `PC-02` | `192.168.10.21` là `AA:00:00:00:00:01` | Đúng | `AA:00:00:00:00:01` |
| `PC-03` | `192.168.10.1` là `AA:00:00:00:00:F1` | Đúng | `AA:00:00:00:00:F1` |
| `PC-03` | `192.168.10.10` là `CC:00:00:00:00:66` | Sai | `AA:00:00:00:00:10` (`SRV-01`) |

Câu 2: cổng 19; theo sơ đồ đấu nối cổng 15 đến 23 để trống, nên đây là thiết bị lạ. Cùng một MAC lạ được hai máy ghi cho hai IP khác nhau (`192.168.10.1` ở `PC-02`, `192.168.10.10` ở `PC-03`): dấu hiệu ARP giả mạo.

Câu 3: cả hai frame mang MAC đích `CC:00:00:00:00:66`, `SW-01` chuyển ra cổng 19. `SW-01` làm đúng việc của nó (chuyển theo MAC đích); chỗ sai là bảng ARP của hai máy.

Câu 4: lưu lượng ra Internet của `PC-02` và lưu lượng từ `PC-03` tới `SRV-01` (trang đặt tour, có thể chứa thông tin khách) đi qua máy lạ; phần không mã hóa có thể bị đọc; máy lạ cũng có thể giữ lại làm mất kết nối. Chấp nhận nêu thêm: nội dung đã được TLS bảo vệ thì khó đọc hơn, nhưng vẫn có thể bị gián đoạn.

Câu 5: frame từ `PC-03` tới `SRV-01` chỉ đi qua `SW-01`, không qua `R-01`; với `PC-02`, frame bị chuyển sai ngay trong LAN trước khi tới `R-01`. ACL lọc theo IP và cổng ở tầng 3, 4, không kiểm tra cặp IP và MAC ở tầng 2.

Việc nên làm (không chấm điểm riêng, cộng vào câu 4 nếu có): ghi lại thời điểm, báo chị Hạnh, không tự tấn công lại hay "thử" máy lạ.

Lỗi hay gặp: cho rằng `SW-01` hỏng vì chuyển frame ra cổng 19; đánh dấu dòng `PC-03` `192.168.10.1` là sai vì "khác `PC-02`"; câu 5 viết "thêm luật chặn `CC:00:00:00:00:66` vào ACL" (ACL trong bài lọc theo IP và cổng).

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Câu trả lời "do AI sinh" được cài 4 lỗi có chủ đích:

| Lỗi | Dòng | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| Khuyến nghị phiên bản cũ | 2 | Chỉ dùng TLS 1.2 và TLS 1.3; SSL (gồm SSL 3.0) và TLS 1.0 không còn được khuyến nghị | Bài đọc Lesson 01 (Session 04) và Lesson 03 (Session 01); RFC 7568 (ngừng dùng SSL 3.0), RFC 8996 (ngừng dùng TLS 1.0 và 1.1) |
| Đảo TCP và UDP | 3 | TCP tin cậy, có điều khiển, độ trễ cao hơn, hợp với tải tệp, email, nhắn tin; UDP không điều khiển, độ trễ rất thấp, hợp với gọi thoại, video thời gian thực | Bài đọc Lesson 02; bài C3 |
| Sai vị trí kẻ tấn công | 6 | ARP giả mạo là tấn công tầng 2 bên trong LAN, cần thiết bị của kẻ xấu ở trong LAN; tường lửa hay ACL ở biên không thấy lưu lượng giữa các máy trong LAN | Bài N4: frame `PC-03` tới `SRV-01` chỉ qua `SW-01`, ra cổng 19 |
| Bỏ qua giả mạo định tuyến | 8 | Router có thể học sai hoặc bị giả mạo thông tin định tuyến; cần bật xác thực định tuyến để chỉ nhận thông tin từ router đã xác thực | Bài P2: máy lạ `192.168.10.77` làm `R-01` gửi bản tin sang cổng 16 |

Dòng 1, 4, 5, 7 đúng, quyết định đúng là "giữ". Dòng 5 là ý cốt lõi của bài N2.

Chấm: mỗi lỗi tìm đúng kèm bằng chứng 15 điểm (60); bản sửa đúng cả 8 dòng 15; nhật ký đủ 8 dòng, đủ bốn cột, có bằng chứng cụ thể (ví dụ Sao Biển tự lập hoặc dẫn chiếu) 25. Đánh dấu "loại bỏ" hoặc "sửa" một dòng đúng (1, 4, 5, 7): trừ 5 điểm mỗi dòng. Chỉ ghi "sai vì tài liệu nói khác" mà không có bằng chứng: tối đa 8/15 cho lỗi đó. Sinh viên chỉ bắt được dòng 2 và 3 thường là hỏi lại một AI khác mà không đối chiếu ví dụ trong LAN Sao Biển.

### P2

1. Trước 10:00: `192.168.10.x` nối trực tiếp, cổng LAN Hà Nội; `192.168.20.x` đi qua `R-02`, học từ `R-02`. Sau 10:00: dòng thứ hai thành `192.168.20.x` đi qua `192.168.10.77`, học từ máy lạ.
2. Bảng 2 chặng:

| Chặng | MAC nguồn | MAC đích | IP nguồn | IP đích | Cổng ra của `SW-01` |
|---|---|---|---|---|---|
| 1. `PC-01` tới `R-01` | `AA:00:00:00:00:01` | `AA:00:00:00:00:F1` | `192.168.10.21` | `192.168.20.21` | 24 |
| 2. `R-01` tới máy lạ | `AA:00:00:00:00:F1` | `CC:00:00:00:00:77` | `192.168.10.21` | `192.168.20.21` | 16 |

3. Hai hậu quả (chấp nhận hai trong số): máy lạ đọc được nội dung không mã hóa; máy lạ sửa nội dung rồi chuyển tiếp; máy lạ bỏ bản tin, `PC-01` mất liên lạc với Đà Nẵng (dịch vụ ngừng).
4. Xác thực định tuyến: `R-01` chỉ nhận thông tin định tuyến từ router đã xác thực (ở đây `R-02`); thông tin từ `192.168.10.77` không qua được xác thực nên bị bỏ, bảng định tuyến giữ dòng đúng. Không yêu cầu tên giao thức hay cách cấu hình.
5. Biện pháp tầng 2: không cho thiết bị lạ cắm vào cổng trống (cổng 16), theo dõi bảng MAC của `SW-01` và báo cáo MAC lạ. Đây là ví dụ bảo vệ nhiều lớp.

Chấm: 20 + 30 (3 điểm mỗi ô, 10 ô) + 20 + 20 + 10. Lỗi hay gặp: chặng 2 ghi MAC nguồn `AA:00:00:00:00:01` (quên router tạo frame mới, đã học ở Session 03); ghi IP đích chặng 2 là `192.168.10.77` (nhầm bước kế tiếp với đích cuối); cho rằng ACL ở N2 chặn được (ACL đó xét gói từ phía `R-02` đi vào).

### P3

1. `PC-06` và `PC-07` nhận cấu hình bất thường: cột default gateway, máy chủ DNS và máy chủ DHCP đều là `192.168.10.88`, trong khi máy chủ DHCP hợp lệ duy nhất là `R-01` (`192.168.10.1`), DNS đúng là `203.0.113.53`. Địa chỉ IP của hai máy không bất thường.
2. Hai đường can thiệp: (a) default gateway: mọi bản tin ra ngoài LAN của `PC-06` gửi tới `192.168.10.88` trước, máy này xem, sửa hoặc giữ lại được; (b) máy chủ DNS: `192.168.10.88` trả lời tên `tour.saobien.example` bằng địa chỉ của một trang giả, nên trình duyệt hiện trang đăng nhập lạ. Nhắc chị Lan không nhập mật khẩu ở trang đó.
3. `PC-01` nhận cấu hình từ chiều thứ Sáu, trước khi máy lạ xuất hiện; `PC-05` bật lúc 8:00 và nhận trả lời từ `R-01`. Máy chủ DHCP giả chỉ ảnh hưởng máy xin cấu hình khi nó đang hoạt động và trả lời trước (bằng chứng: `PC-06`, `PC-07` bật lúc 8:30, 8:35). Chấp nhận kết luận "máy lạ bắt đầu hoạt động trong khoảng 8:00 đến 8:30" nếu nêu là suy luận.
4. DHCP giả mạo là tấn công trong LAN, thuộc nhóm nguy cơ tầng 2 của bài học (bản tin xin cấu hình là broadcast trong LAN). ACL trên `R-01` không ngăn được: máy chủ DHCP giả trả lời trực tiếp trong LAN qua `SW-01`, không qua `R-01`. Chấp nhận nếu sinh viên ghi thêm DHCP là giao thức tầng 7 nhưng nguy cơ khai thác việc tin nhau trong LAN.
5. Ba việc (chấp nhận các việc tương đương): ghi lại bảng cấu hình và thời điểm; báo chị Hạnh; dặn người dùng `PC-06`, `PC-07` ngừng nhập mật khẩu; tìm cổng của máy lạ trong bảng MAC của `SW-01` để chị Hạnh quyết định cô lập; sau khi xử lý, cho hai máy xin lại cấu hình và kiểm tra default gateway là `192.168.10.1`. Không cộng điểm cho "tấn công lại", "gây lỗi cho máy lạ"; nêu tên DHCP snooping là được.

Chấm: 25 + 25 + 15 + 15 + 20.

### P4

| Sự việc | Tầng hoặc nhóm | ACL có ngăn được không | Biện pháp còn thiếu |
|---|---|---|---|
| 1. Rút nhầm dây nguồn `SW-01` | Tầng 1, bảo mật vật lý | Không: ACL lọc gói, không bảo vệ thiết bị | Khóa tủ rack, chỉ người có thẩm quyền tiếp xúc |
| 2. Lỗi mã trang đặt tour | Tầng 7, Application | Không: yêu cầu qua HTTPS cổng 443 là lưu lượng hợp lệ, ACL cho phép | Sửa lỗi, kiểm thử, cập nhật bản vá |
| 3. Laptop cá nhân gửi ARP giả danh `R-01` | Tầng 2, Data Link, tấn công trong LAN | Không: lưu lượng trong LAN không qua bộ lọc của `R-01` | Cấm cắm thiết bị lạ, theo dõi bảng MAC, báo cáo bất thường |
| 4. Mất laptop, chưa bật BitLocker, mật khẩu dán dưới bàn phím | Thiết bị đầu cuối, con người và chính sách | Không: máy đã ra khỏi mạng | BitLocker, mật khẩu BIOS/UEFI, chính sách mật khẩu, đào tạo |

Đoạn trả lời giám đốc (ý cần có): mọi tầng đều có điểm yếu; ACL chỉ bảo vệ tầng 3, 4 (lọc gói qua `R-01` theo địa chỉ và cổng), nên không chặn được sự cố ở tầng 1, 2, 7 và sự cố do con người; cần bảo vệ nhiều lớp; nhiều sự cố xuất phát từ bên trong; đầu tư ACL không lãng phí nhưng chưa đủ.

Chấm: 20 điểm mỗi dòng (6 tầng, 7 ACL, 7 biện pháp) và 20 điểm đoạn trả lời. Chấp nhận sự việc 2 ghi "ACL không ngăn được vì lỗi nằm ở ứng dụng". Trừ điểm nếu đoạn trả lời kết luận "ACL vô ích".

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: các nhóm phải có: mật khẩu (ví dụ độ dài tối thiểu, không dán, không dùng chung), phân quyền tối thiểu, cấm thay đổi kết cấu mạng (không tự cắm switch, router Wi-Fi), cấm tự cài phần mềm khi chưa qua IT, thiết bị đầu cuối (mật khẩu BIOS/UEFI, BitLocker cho máy mang ra ngoài), thiết bị lạ trong LAN (đăng ký với IT trước khi cắm, báo cáo bất thường), đào tạo nhân sự (kể cả kinh doanh). Con số do sinh viên tự đặt, chấm tính kiểm tra được và nhất quán. Câu về lãnh đạo: lãnh đạo duyệt kinh phí, nhân lực và làm gương; nhận thức của lãnh đạo có thể là rào cản. Trừ điểm quy định chung chung kiểu "dùng máy an toàn".
- S2: một bảng luật mẫu hợp lệ (đặt theo thứ tự): 1 chặn nguồn `192.168.10.27` (`PC-07`), mọi giao thức; 2 chặn nguồn `192.168.10.50` (`PRN-01`), mọi giao thức; 3 cho phép nguồn `192.168.10.21` đến `192.168.10.32`, đích bất kỳ, TCP 80; 4 như 3 với TCP 443; 5 cho phép nguồn `192.168.10.21` đến `192.168.10.32`, đích `203.0.113.53`, UDP 53; 6 chặn mọi gói còn lại. Điểm then chốt: luật chặn `PC-07` phải đứng trước các luật cho phép dải `PC-01` đến `PC-12`. Luật 2 có thể bỏ vì `PRN-01` không thuộc dải được cho phép nên đã bị luật cuối chặn; chấp nhận cả hai cách nếu sinh viên giải thích. Gộp luật 3 và 4 thành một dòng "TCP 80 hoặc 443" được chấp nhận. Bảng thử phải có ít nhất một gói của `PC-07`, một gói của `PRN-01`, một gói DNS và một gói bị luật cuối chặn. Trừ điểm tiêu chí 4 nếu viết cú pháp lệnh của thiết bị. Không yêu cầu xét NAT: đề đã nói ACL xét gói ở phía LAN.
- S3: thứ tự mong đợi: nhận biết dấu hiệu, ghi lại (thời điểm, máy, bảng ARP, cấu hình, cổng), báo quản trị hệ thống, xác định cổng của thiết bị lạ qua bảng MAC, cô lập theo quyết định của người có thẩm quyền, kiểm tra lại các máy bị ảnh hưởng (bảng ARP, default gateway), rút kinh nghiệm và cập nhật sổ thiết bị. Hai lần thử phải dùng dữ liệu cụ thể (ví dụ `192.168.10.1` mang MAC lạ; default gateway `192.168.10.88`). Không cộng điểm và trừ tiêu chí 4 nếu có bước tấn công lại, dò quét máy lạ bằng công cụ tấn công. Nêu tên port security, DHCP snooping, Dynamic ARP Inspection là biện pháp sẽ học là được, không chấm cấu hình.
- S4: hạng mục phải phủ ít nhất 4 tầng hoặc nhóm (ví dụ vật lý: khóa tủ rack, camera; thiết bị đầu cuối: BitLocker, UEFI; chính sách và đào tạo; tầng 3-4: ACL, xác thực định tuyến; tầng 6: TLS 1.2, 1.3; tầng 2: kiểm soát thiết bị lạ). Rủi ro nên dẫn các sự việc trong ngân hàng bài (P4, N4, P3) hoặc sự việc tự đặt có chi tiết. Chi phí là số giả định, không chấm độ chính xác của giá, chỉ chấm ghi rõ "giả định". Đoạn thuyết phục cần trả lời "công ty nhỏ, chẳng ai tấn công" bằng ý: nhiều cuộc tấn công xuất phát từ bên trong hoặc do sơ suất (mất laptop, rút nhầm cáp), không cần bị nhắm tới mới thiệt hại; dữ liệu khách hàng có giá trị.

## Mức AI

C1-C4, N1-N4, P2, P3: AI-0. P4, S1-S4: AI-1 (chỉ nhờ giải thích khái niệm; sản phẩm tự làm). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ đủ 8 dòng.
