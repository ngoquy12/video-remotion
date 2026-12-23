# Bài tập về nhà – Session 04: Bảo mật theo mô hình OSI

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: công ty du lịch Sao Biển có văn phòng Hà Nội (dải `192.168.10.x`, switch `SW-01`, router `R-01`) và chi nhánh Đà Nẵng (dải `192.168.20.x`, switch `SW-02`, router `R-02`). Minh là nhân viên hỗ trợ IT mới, chị Hạnh là quản trị hệ thống, chị Lan là nhân viên kinh doanh. `SRV-01`, `SW-01`, `R-01` đặt trong một tủ rack ở văn phòng Hà Nội. `R-01` là máy chủ DHCP (cấp cấu hình mạng tự động) duy nhất của văn phòng. Bảng địa chỉ dùng chung cho mọi bài:

| Thiết bị | Địa chỉ IP | Địa chỉ MAC | Cổng trên switch |
|---|---|---|---|
| `PC-01` | `192.168.10.21` | `AA:00:00:00:00:01` | `SW-01` cổng 1 |
| `PC-02` | `192.168.10.22` | `AA:00:00:00:00:02` | `SW-01` cổng 2 |
| `PC-03` | `192.168.10.23` | `AA:00:00:00:00:03` | `SW-01` cổng 3 |
| `PC-04` đến `PC-12` | `192.168.10.24` đến `192.168.10.32` | không dùng trong bài | không dùng trong bài |
| `PRN-01` (máy in) | `192.168.10.50` | không dùng trong bài | không dùng trong bài |
| `SRV-01` (Nginx, trang `tour.saobien.example`) | `192.168.10.10` | `AA:00:00:00:00:10` | `SW-01` cổng 10 |
| `R-01`, cổng phía LAN Hà Nội | `192.168.10.1` | `AA:00:00:00:00:F1` | `SW-01` cổng 24 |
| `R-02`, cổng phía LAN Đà Nẵng | `192.168.20.1` | `BB:00:00:00:00:F2` | `SW-02` |
| `PC-DN-01` | `192.168.20.21` | `BB:00:00:00:00:21` | `SW-02` |

Theo sơ đồ đấu nối của chị Hạnh, cổng 15 đến 23 của `SW-01` để trống. Máy chủ DNS của nhà mạng: `203.0.113.53`. Đường nối giữa `R-01` và `R-02` là đường riêng của công ty, không qua NAT. Bảng ARP, bảng MAC, cấu hình mạng trong các bài là số liệu minh họa, không chép từ thiết bị thật.

Mọi bài chỉ yêu cầu nhận biết, phân tích và phòng ngừa. Không bài nào yêu cầu thực hiện tấn công, cài hay chạy công cụ tấn công, kể cả trên mạng hay máy của mình.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài. Bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Biện pháp nào bảo vệ tầng nào

Mức AI: AI-0.

Chị Hạnh liệt kê 10 biện pháp đang có hoặc sắp làm ở Sao Biển: (1) camera và khóa cửa phòng máy chủ; (2) trang `tour.saobien.example` chỉ dùng TLS 1.2 và TLS 1.3; (3) sửa lỗi trong mã trang đặt tour; (4) ACL trên `R-01` lọc gói theo IP nguồn và cổng đích; (5) xác thực định tuyến giữa `R-01` và `R-02`; (6) theo dõi số yêu cầu mở kết nối TCP tới `SRV-01` để phát hiện SYN flooding; (7) theo dõi bảng MAC của `SW-01`, không cho thiết bị lạ cắm vào cổng trống; (8) phát hiện máy trả lời ARP giả danh `192.168.10.1`; (9) mật khẩu BIOS/UEFI và BitLocker cho laptop của chị Lan; (10) cấm tự cài phần mềm, đào tạo nhân sự.

Đầu vào: 10 biện pháp trên.
Đầu ra: (1) bảng 10 dòng ghi nơi được bảo vệ: số và tên tầng OSI (tiếng Anh), hoặc "thiết bị đầu cuối", hoặc "con người và chính sách"; (2) 2 câu: vì sao không thể chỉ bảo vệ một tầng.

| Biện pháp | Nơi được bảo vệ |
|---|---|
| (1) Camera, khóa cửa phòng máy chủ | (?) |

### C2. Biện pháp nào chặn rủi ro nào

Mức AI: AI-0.

Sáu biện pháp: (A) mật khẩu đăng nhập; (B) mật khẩu BIOS/UEFI; (C) BitLocker; (D) phân quyền tối thiểu; (E) cấm tự cài phần mềm không qua IT; (F) đào tạo nhân sự. Sáu tình huống: (1) laptop của chị Lan bị mất, người nhặt tháo ổ cứng gắn sang máy khác để đọc hợp đồng; (2) một khách ngồi vào `PC-05` lúc chị Lan đi họp và vào thẳng màn hình làm việc; (3) người lạ vào phần cài đặt khởi động của `PC-06`, đổi thiết bị khởi động sang USB; (4) tài khoản kinh doanh có quyền quản trị và quyền sửa thư mục kế toán, bị chiếm thì dữ liệu kế toán bị xóa; (5) nhân viên tự cài "phần mềm tăng tốc máy" tải từ trang lạ; (6) nhân viên mới nhập mật khẩu vào trang lạ từ email giả danh giám đốc, vì chưa được hướng dẫn cách nhận biết.

Đầu vào: 6 biện pháp và 6 tình huống trên.
Đầu ra: (1) bảng 6 dòng ghép mỗi tình huống với biện pháp ngăn nó trực tiếp nhất, mỗi biện pháp dùng đúng một lần, lý do không quá 15 từ; (2) 1 câu: quan hệ giữa UEFI và BIOS.

| Tình huống | Biện pháp | Lý do |
|---|---|---|
| 1 | (?) | (?) |

### C3. TCP hay UDP

Mức AI: AI-0.

Văn phòng Hà Nội và chi nhánh Đà Nẵng dùng 6 ứng dụng: (1) gửi email báo giá tour cho khách; (2) tải tệp hợp đồng PDF từ `SRV-01`; (3) nhắn tin nội bộ giữa hai văn phòng; (4) gọi thoại qua Internet giữa chị Lan và nhân viên Đà Nẵng; (5) họp video trực tuyến với đối tác khách sạn; (6) đồng bộ bảng giá tour mỗi tối từ Hà Nội vào Đà Nẵng, sai một con số là báo giá sai. Minh cần chọn giao thức tầng Transport phù hợp cho từng ứng dụng. Chị Hạnh cũng hỏi thêm: các tầng OSI tương ứng với tầng nào của mô hình TCP/IP 4 tầng.

Đầu vào: 6 ứng dụng trên; 7 tầng OSI; 4 tầng TCP/IP: Application, Transport, Internet, Network Access.
Đầu ra: (1) bảng 6 dòng ghi TCP hoặc UDP và lý do không quá 15 từ; (2) bảng 4 dòng đối chiếu tầng OSI (7-5, 4, 3, 2-1) với tầng TCP/IP; (3) 1 câu: ACL làm việc ở tầng OSI nào, tương ứng tầng nào của TCP/IP.

| Ứng dụng | TCP hay UDP | Lý do |
|---|---|---|
| 1 | (?) | (?) |

### C4. Bình thường hay đáng ngờ trong LAN

Mức AI: AI-0.

Chị Hạnh cho Minh xem nhật ký 8 sự việc trong LAN Hà Nội (minh họa): (1) `PC-01` hỏi địa chỉ MAC của `192.168.10.10` và `SRV-01` trả lời `AA:00:00:00:00:10`; (2) một máy có MAC `CC:00:00:00:00:99` liên tục gửi bản tin ARP khẳng định `192.168.10.1` có MAC `CC:00:00:00:00:99`, dù không ai hỏi; (3) bảng MAC của `SW-01` có một MAC lạ ở cổng 18, chưa thấy bản tin bất thường; (4) `PC-08` nhận default gateway `192.168.10.88` từ một máy chủ DHCP không phải `R-01`; (5) `R-01` cấp địa chỉ `192.168.10.40` cho laptop mới của chị Lan, đã đăng ký với IT; (6) bảng ARP của `PC-02` ghi `192.168.10.1` và `192.168.10.10` cùng một MAC `CC:00:00:00:00:99`; (7) nhân viên cắm laptop cá nhân chưa đăng ký vào cổng 20 của `SW-01`; (8) card mạng của `SRV-01` được thay sau khi hỏng, chị Hạnh cập nhật sổ thiết bị, MAC mới xuất hiện ở cổng 10.

Đầu vào: 8 sự việc trên và bối cảnh chung.
Đầu ra: bảng 8 dòng, mỗi dòng chọn một trong: bình thường, ARP giả mạo, DHCP giả mạo, thiết bị lạ trong LAN; kèm dấu hiệu không quá 15 từ.

| Sự việc | Phân loại | Dấu hiệu |
|---|---|---|
| 1 | (?) | (?) |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Kiểm tra phòng máy chủ theo tiêu chí

Mức AI: AI-0.

Tủ rack vừa được chuyển vào một phòng máy chủ nhỏ. Tiêu chí kiểm tra: T1 cửa có khóa, luôn đóng, khuyến nghị hai lớp cửa; T2 có bảo vệ, không phận sự miễn vào; T3 camera thấy cửa phòng; T4 có cảnh báo xâm nhập; T5 điều hòa chạy liên tục; T6 không bụi, độ ẩm dưới 60%, không côn trùng, chuột; T7 chỉ người có thẩm quyền tiếp xúc thiết bị; T8 tủ rack luôn khóa. Ghi chép của Minh: một cửa có khóa, ban ngày thường mở cho thoáng; bảo vệ tòa nhà trực 24 giờ ở sảnh, ghi tên khách lên tầng, cửa phòng có biển cấm; camera hành lang quay về thang máy; không có thiết bị báo khi cửa mở ngoài giờ; điều hòa tắt lúc 18:00 và cuối tuần, còn `SRV-01` chạy liên tục; sàn sạch, độ ẩm 45%, chưa thấy côn trùng; chị Hạnh, Minh và nhân viên vệ sinh giữ chìa phòng; chìa tủ rack cắm sẵn trên cửa tủ.

Đầu vào: 8 tiêu chí và ghi chép trên. Quy ước: biện pháp có nhưng bị vô hiệu trong thực tế tính là "Không đạt".
Đầu ra: (1) bảng 8 dòng; (2) 2 câu: vì sao tủ rack vẫn phải khóa dù phòng đã có khóa.

| Tiêu chí | Hiện trạng | Đạt / Không đạt | Việc cần làm |
|---|---|---|---|
| T1 | (?) | (?) | (?) |

### N2. Xét gói qua ACL của R-01

Mức AI: AI-0.

Chị Hạnh đặt một ACL trên `R-01` cho các gói từ phía `R-02` đi vào. `R-01` xét các luật từ trên xuống; gói khớp luật nào thì áp dụng luật đó và không xét tiếp. `192.168.20.22` là `PC-DN-02`; `192.168.20.30` là một máy đang chờ kiểm tra.

| Luật | Hành động | IP nguồn | IP đích | Giao thức, cổng đích |
|---|---|---|---|---|
| 1 | Chặn | `192.168.20.30` | bất kỳ | mọi giao thức |
| 2 | Cho phép | bất kỳ trong `192.168.20.x` | `192.168.10.10` | TCP 443 |
| 3 | Chặn | bất kỳ trong `192.168.20.x` | `192.168.10.10` | TCP 80 |
| 4 | Cho phép | `192.168.20.21` | `192.168.10.50` | mọi giao thức |
| 5 | Chặn | bất kỳ | bất kỳ | mọi giao thức |

Sáu gói: G1 `192.168.20.21` tới `192.168.10.10` TCP 443; G2 `192.168.20.30` tới `192.168.10.10` TCP 443; G3 `192.168.20.22` tới `192.168.10.10` TCP 80; G4 `192.168.20.21` tới `192.168.10.50` TCP 80; G5 `192.168.20.22` tới `192.168.10.50` TCP 80; G6 `192.168.20.21` tới `192.168.10.21` UDP 50000.

Đầu vào: bảng luật và 6 gói trên.
Đầu ra: (1) bảng 6 dòng; (2) nếu đổi chỗ luật 1 và luật 2, gói nào đổi kết quả, vì sao; (3) Minh thêm luật "Cho phép `192.168.20.21` tới `192.168.10.10` TCP 80" vào sau luật 5: gói `192.168.20.21` tới `192.168.10.10` TCP 80 có qua được không, luật mới phải đặt ở đâu.

| Gói | Các luật đã xét | Luật khớp đầu tiên | Kết quả |
|---|---|---|---|
| G1 | (?) | (?) | (?) |

### N3. Bảng chờ kết nối của SRV-01 bị làm đầy

Mức AI: AI-0.

Chị Hạnh giải thích SYN flooding bằng một mô hình đơn giản (số liệu giả định). `SRV-01` có một bảng chờ 256 chỗ cho các yêu cầu mở kết nối TCP (gói SYN) chưa hoàn tất. Mỗi yêu cầu giả không bao giờ hoàn tất, giữ một chỗ trong 30 giây rồi bị xóa. Yêu cầu hợp lệ hoàn tất gần như ngay và nhả chỗ, bỏ qua trong phép tính. Khi bảng đầy, `SRV-01` từ chối yêu cầu mới, kể cả của chị Lan.

Đầu vào: các số liệu trên.
Đầu ra: bảng 5 dòng trả lời: (1) yêu cầu giả đến đều 64 yêu cầu mỗi giây từ 9:00:00, sau bao nhiêu giây bảng đầy; (2) với 8 yêu cầu mỗi giây, số chỗ bị chiếm nhiều nhất là bao nhiêu, bảng có đầy không; (3) tốc độ nhỏ nhất (số nguyên, yêu cầu mỗi giây) làm bảng đầy khi giữ chỗ 30 giây; (4) với 64 yêu cầu mỗi giây, so sánh phương án A tăng bảng lên 512 chỗ và phương án B giảm thời gian giữ chỗ xuống 3 giây; (5) với phương án B, tốc độ nhỏ nhất (số nguyên) làm bảng đầy. Mỗi dòng ghi phép tính.

| Câu | Phép tính | Kết quả |
|---|---|---|
| (1) | (?) | (?) |

### N4. Đối chiếu bảng ARP và bảng MAC

Mức AI: AI-0.

Nhân viên dùng `PC-02` báo vào Internet chậm bất thường. Minh lấy được ba bảng (minh họa). Bảng MAC của `SW-01`: cổng 1 `AA:00:00:00:00:01`; cổng 2 `AA:00:00:00:00:02`; cổng 3 `AA:00:00:00:00:03`; cổng 10 `AA:00:00:00:00:10`; cổng 19 `CC:00:00:00:00:66`; cổng 24 `AA:00:00:00:00:F1`. Bảng ARP của `PC-02`: `192.168.10.1` là `CC:00:00:00:00:66`; `192.168.10.10` là `AA:00:00:00:00:10`; `192.168.10.21` là `AA:00:00:00:00:01`. Bảng ARP của `PC-03`: `192.168.10.1` là `AA:00:00:00:00:F1`; `192.168.10.10` là `CC:00:00:00:00:66`.

Đầu vào: ba bảng trên và bảng địa chỉ chung.
Đầu ra: (1) bảng 5 dòng xét từng dòng ARP; (2) MAC `CC:00:00:00:00:66` nằm ở cổng nào, cổng đó theo sơ đồ là gì; (3) frame `PC-02` gửi ra Internet và frame `PC-03` gửi tới `SRV-01` được `SW-01` chuyển ra cổng nào; (4) dữ liệu của ai có nguy cơ bị xem; (5) 1 câu: vì sao sửa ACL trên `R-01` không ngăn được việc này.

| Máy | Dòng ARP | Đúng / Sai | MAC đúng |
|---|---|---|---|
| `PC-02` | `192.168.10.1` là `CC:00:00:00:00:66` | (?) | (?) |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện câu trả lời của AI về bảo mật theo tầng

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Minh hỏi một trợ lý AI "tóm tắt các điểm chính về bảo mật theo mô hình OSI cho văn phòng nhỏ" và nhận câu trả lời sau:

```text
1. Mỗi tầng của mô hình OSI đều có điểm yếu riêng, nên mô hình bảo mật phải xét mọi tầng.
2. Trang web nên cho phép SSL 3.0 và TLS 1.0 vì đây là các phiên bản lâu năm, ổn định; TLS 1.3 còn mới nên chưa cần.
3. UDP có cơ chế kiểm soát và gửi lại dữ liệu nên hợp với tải tệp; TCP có độ trễ rất thấp nên hợp với gọi video.
4. ACL làm việc ở tầng 3 và tầng 4, lọc gói theo địa chỉ IP và số cổng.
5. ACL xét các luật theo thứ tự từ trên xuống; gói khớp một luật thì áp dụng luật đó, không xét tiếp.
6. ARP giả mạo là tấn công từ Internet vào router, chỉ cần một tường lửa ở biên mạng là chặn được.
7. BitLocker mã hóa ổ đĩa, nên tháo ổ cứng gắn sang máy khác cũng không đọc được dữ liệu nếu không có khóa.
8. Router chỉ nhận thông tin định tuyến từ router khác nên luôn học đúng đường đi; không cần xác thực định tuyến.
```

Đầu vào: câu trả lời trên, bảng địa chỉ chung, bảng luật của bài N2.
Đầu ra: (1) chỉ ra mọi dòng sai, mỗi dòng kèm bằng chứng (dẫn chiếu tài liệu chuẩn, hoặc ví dụ cụ thể ở Sao Biển do bạn tự lập); (2) bản đã sửa; (3) bảng nhật ký đủ 8 dòng.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lý do | Bằng chứng |
|---|---|---|---|

### P2. Đường đi bị giả mạo định tuyến

Mức AI: AI-0.

Bảng định tuyến của `R-01` (viết bằng chữ) có hai dòng: mạng `192.168.10.x` nối trực tiếp ở cổng LAN Hà Nội; mạng `192.168.20.x` đi qua `R-02`, học từ `R-02`. Lúc 10:00, một máy lạ `192.168.10.77` (MAC `CC:00:00:00:00:77`, cắm ở cổng 16 của `SW-01`) gửi tới `R-01` thông tin định tuyến: "mạng `192.168.20.x` đi qua `192.168.10.77`". `R-01` chưa bật xác thực định tuyến nên nhận thông tin này và thay dòng cũ. Lúc 10:05, `PC-01` gửi một bản tin tới `PC-DN-01`.

Đầu vào: tình huống trên và bảng địa chỉ chung.
Đầu ra: (1) bảng định tuyến của `R-01` trước và sau 10:00; (2) bảng 2 chặng đầu của bản tin lúc 10:05 (ghi MAC nguồn, MAC đích, IP nguồn, IP đích, cổng ra của `SW-01`); (3) hai hậu quả có thể xảy ra với bản tin; (4) xác thực định tuyến ngăn tình huống này thế nào; (5) một biện pháp ở tầng 2 cũng góp phần ngăn tình huống này.

| Chặng | MAC nguồn | MAC đích | IP nguồn | IP đích | Cổng ra của `SW-01` |
|---|---|---|---|---|---|
| 1. `PC-01` tới `R-01` | (?) | (?) | (?) | (?) | (?) |

### P3. Máy cấp địa chỉ lạ trong LAN

Mức AI: AI-0.

`R-01` là máy chủ DHCP duy nhất của văn phòng Hà Nội. Sáng thứ Hai, chị Lan báo: mở `tour.saobien.example` trên `PC-06` thì hiện một trang đăng nhập lạ. Minh ghi lại cấu hình bốn máy (minh họa):

| Máy | Địa chỉ IP | Default gateway | Máy chủ DNS | Máy chủ DHCP đã cấp |
|---|---|---|---|---|
| `PC-01` (bật từ chiều thứ Sáu) | `192.168.10.21` | `192.168.10.1` | `203.0.113.53` | `192.168.10.1` |
| `PC-05` (bật lúc 8:00) | `192.168.10.25` | `192.168.10.1` | `203.0.113.53` | `192.168.10.1` |
| `PC-06` (bật lúc 8:30) | `192.168.10.26` | `192.168.10.88` | `192.168.10.88` | `192.168.10.88` |
| `PC-07` (bật lúc 8:35) | `192.168.10.27` | `192.168.10.88` | `192.168.10.88` | `192.168.10.88` |

Đầu vào: bảng trên và bảng địa chỉ chung.
Đầu ra: (1) máy nào nhận cấu hình bất thường, những cột nào bất thường, bằng chứng; (2) giải thích vì sao `PC-06` hiện trang đăng nhập lạ, nêu hai đường mà `192.168.10.88` can thiệp được; (3) vì sao `PC-01` và `PC-05` không bị ảnh hưởng; (4) tấn công này thuộc tầng nào, ACL trên `R-01` có ngăn được không, vì sao; (5) ba việc Minh nên làm ngay theo chính sách, không gồm việc tấn công lại máy lạ.

### P4. Một tuần, nhiều tầng

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; phân tích tự làm).

Sao Biển vừa có ACL trên `R-01`. Trong một tuần xảy ra 4 sự việc: (1) thứ Hai, nhân viên vệ sinh rút nhầm dây nguồn `SW-01` trong tủ rack không khóa, cả văn phòng mất mạng 20 phút; (2) thứ Ba, một lỗi trong mã trang đặt tour cho phép người dùng xem đơn đặt tour của khách khác qua HTTPS cổng 443; (3) thứ Tư, laptop cá nhân của một nhân viên, cắm vào cổng trống của `SW-01`, gửi bản tin ARP giả danh `R-01`; (4) thứ Năm, laptop của chị Lan bị mất trên taxi, máy chưa bật BitLocker và mật khẩu đăng nhập dán dưới bàn phím. Giám đốc hỏi: "Đã đầu tư ACL rồi, sao vẫn có sự cố?"

Đầu vào: 4 sự việc trên.
Đầu ra: (1) bảng 4 dòng; (2) đoạn 4-5 câu trả lời giám đốc, dùng ý "mọi tầng đều có điểm yếu" và chỉ rõ ACL bảo vệ được gì.

| Sự việc | Tầng OSI hoặc nhóm | ACL có ngăn được không, vì sao | Biện pháp còn thiếu |
|---|---|---|---|
| 1 | (?) | (?) | (?) |

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Bộ chính sách người dùng của Sao Biển

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; nội dung chính sách tự làm).

Sao Biển chưa có văn bản chính sách an toàn thông tin cho nhân viên. Chị Hạnh giao Minh soạn bản đầu tiên, ngắn gọn để 12 nhân viên Hà Nội và nhân viên Đà Nẵng đọc hiểu được.

Đầu vào: các nhóm nội dung: mật khẩu, phân quyền tối thiểu, cấm thay đổi kết cấu mạng, cấm tự cài phần mềm, bảo vệ thiết bị đầu cuối (mật khẩu BIOS/UEFI, BitLocker), thiết bị lạ trong LAN, đào tạo nhân sự.
Đầu ra: (1) bảng tối thiểu 8 quy định phủ đủ các nhóm trên; (2) hai tình huống vi phạm tự đặt ở Sao Biển và cách xử lý theo đúng bảng; (3) 2 câu: vai trò của lãnh đạo trong việc thực thi bộ chính sách.

| Quy định | Rủi ro ngăn được | Cách kiểm tra tuân thủ | Người chịu trách nhiệm |
|---|---|---|---|

Tiêu chí: mỗi quy định cụ thể, kiểm tra được; phủ đủ các nhóm nội dung; tình huống vi phạm được xử lý nhất quán với bảng; ngôn ngữ dễ hiểu với nhân viên không chuyên.

### S2. Thiết kế ACL cho gói từ LAN Hà Nội ra Internet

Mức AI: AI-1.

Chị Hạnh muốn đặt một ACL trên `R-01`, xét các gói từ phía LAN Hà Nội đi vào `R-01` (lúc này IP nguồn vẫn là địa chỉ `192.168.10.x`). Yêu cầu: (a) máy in `PRN-01` không được gửi gói ra ngoài; (b) `PC-07` đang chờ kiểm tra vì nghi nhiễm phần mềm độc hại, không được gửi gói ra ngoài; (c) `PC-01` đến `PC-12` được truy cập web qua TCP 80 và TCP 443; (d) `PC-01` đến `PC-12` được gửi truy vấn tới máy chủ DNS `203.0.113.53` qua UDP cổng 53; (e) chặn mọi gói còn lại.

Đầu vào: 5 yêu cầu trên và bảng địa chỉ chung.
Đầu ra: (1) bảng luật viết bằng chữ, có thứ tự (không dùng cú pháp của thiết bị); (2) bảng thử với tối thiểu 6 gói tự đặt, mỗi gói ghi các luật đã xét, luật khớp đầu tiên, kết quả; (3) 2 câu: một cách sắp xếp luật sai mà bạn đã tránh và hậu quả của nó.

| Luật | Hành động | IP nguồn | IP đích | Giao thức, cổng đích | Đáp ứng yêu cầu |
|---|---|---|---|---|---|

Tiêu chí: đáp ứng đủ 5 yêu cầu; thứ tự luật đúng; bảng thử đủ gói, xét đúng từng luật; giải thích rõ, không dùng cú pháp thiết bị.

### S3. Quy trình khi phát hiện dấu hiệu tấn công trong LAN

Mức AI: AI-1.

Sau các sự cố ARP giả mạo và DHCP giả mạo, chị Hạnh muốn có quy trình giấy để nhân viên trực ở Hà Nội và Đà Nẵng làm giống nhau khi thấy dấu hiệu bất thường trong LAN.

Đầu vào: các dấu hiệu đã học: MAC lạ trên cổng trống của switch, bảng ARP có `192.168.10.1` mang MAC lạ hoặc hai IP cùng một MAC, máy nhận default gateway hoặc máy chủ DNS lạ, trang quen hiện giao diện lạ hoặc lỗi chứng chỉ.
Đầu ra: (1) bảng quy trình tối thiểu 6 bước, mỗi bước gồm việc làm, người làm, thông tin cần ghi lại, điều kiện chuyển bước; (2) thử quy trình với 2 tình huống tự đặt (một ARP giả mạo, một DHCP giả mạo), ghi rõ đi qua những bước nào; (3) 3 biện pháp phòng ngừa ở mức chính sách để sự việc ít lặp lại.

| Bước | Việc làm | Người làm | Thông tin ghi lại | Điều kiện chuyển bước |
|---|---|---|---|---|

Tiêu chí: các bước theo thứ tự hợp lý, có báo cáo và ghi nhận; dùng đúng dấu hiệu và thiết bị của Sao Biển; hai lần thử có kết quả rõ ràng; chỉ gồm việc nhận biết, cô lập theo thẩm quyền, báo cáo và phòng ngừa, không có bước tấn công lại.

### S4. Đề xuất đầu tư bảo mật theo tầng trình giám đốc

Mức AI: AI-1.

Giám đốc Sao Biển cho rằng "công ty nhỏ, chẳng ai tấn công" nên chưa duyệt khoản chi nào cho an toàn thông tin. Chị Hạnh giao Minh soạn bản đề xuất một trang.

Đầu vào: các biện pháp đã học ở Session 04 (vật lý, thiết bị đầu cuối, chính sách người dùng, ACL, xác thực định tuyến, TLS, phòng ngừa tấn công trong LAN) và bối cảnh Sao Biển.
Đầu ra: (1) bảng tối thiểu 6 hạng mục thuộc ít nhất 4 tầng hoặc nhóm khác nhau; (2) đoạn 120-150 từ thuyết phục giám đốc, có trả lời câu "công ty nhỏ, chẳng ai tấn công"; (3) thứ tự ưu tiên 3 hạng mục đầu và lý do.

| Hạng mục | Tầng hoặc nhóm | Rủi ro nếu không làm (sự việc ở Sao Biển) | Chi phí ước tính (giả định) | Ưu tiên |
|---|---|---|---|---|

Tiêu chí: hạng mục đúng tầng, phủ nhiều tầng; rủi ro gắn với sự việc cụ thể ở Sao Biển; lập luận phù hợp người không chuyên, có nêu nhận thức của lãnh đạo và nguy cơ từ bên trong; thứ tự ưu tiên có lý do, chi phí ghi rõ là giả định.
