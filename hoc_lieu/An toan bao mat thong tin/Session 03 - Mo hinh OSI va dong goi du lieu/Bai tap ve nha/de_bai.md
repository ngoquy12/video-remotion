# Bài tập về nhà – Session 03: Mô hình OSI và đóng gói dữ liệu

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: công ty du lịch Sao Biển có văn phòng Hà Nội (dải `192.168.10.x`, switch `SW-01`, router `R-01`) và chi nhánh Đà Nẵng (dải `192.168.20.x`, switch `SW-02`, router `R-02`). Minh là nhân viên hỗ trợ IT mới, chị Hạnh là quản trị hệ thống. Bảng địa chỉ dùng chung cho mọi bài:

| Thiết bị | Địa chỉ IP | Địa chỉ MAC | Cổng trên switch |
|---|---|---|---|
| `PC-01` | `192.168.10.21` | `AA:00:00:00:00:01` | `SW-01` cổng 1 |
| `PC-02` | `192.168.10.22` | `AA:00:00:00:00:02` | `SW-01` cổng 2 |
| `PC-03` | `192.168.10.23` | `AA:00:00:00:00:03` | `SW-01` cổng 3 |
| `SRV-01` (Nginx, trang `tour.saobien.example`) | `192.168.10.10` | `AA:00:00:00:00:10` | `SW-01` cổng 10 |
| `R-01`, cổng phía LAN Hà Nội | `192.168.10.1` | `AA:00:00:00:00:F1` | `SW-01` cổng 24 |
| `R-01`, cổng nối tới `R-02` | không dùng trong bài | `AA:00:00:00:00:E1` | nối thẳng `R-02` |
| `R-02`, cổng nối tới `R-01` | không dùng trong bài | `BB:00:00:00:00:E2` | nối thẳng `R-01` |
| `R-02`, cổng phía LAN Đà Nẵng | `192.168.20.1` | `BB:00:00:00:00:F2` | `SW-02` |
| `PC-DN-01` | `192.168.20.21` | `BB:00:00:00:00:21` | `SW-02` |

Giả định của các bài: đường nối giữa `R-01` và `R-02` là đường Ethernet riêng của công ty, không đi qua NAT. Đường đi giữa hai văn phòng: `PC-01`, `SW-01`, `R-01`, `R-02`, `SW-02`, `PC-DN-01`.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Bốn giao thức của một lần mở trang

Mức AI: AI-0.

Chị Lan mở trang danh sách tour trên `PC-01`. Bài này chỉ xét bốn giao thức HTTP, TCP, IP, Ethernet (bỏ qua TLS). Chị Hạnh đưa Minh 4 mô tả công việc: (a) đưa gói tin từ địa chỉ `192.168.10.21` tới địa chỉ `192.168.10.10`; (b) đưa frame qua `SW-01` tới card mạng có MAC `AA:00:00:00:00:10`; (c) quy định cách viết yêu cầu lấy trang và phản hồi chứa trang; (d) chuyển dữ liệu giữa phần mềm trình duyệt và phần mềm Nginx, phân biệt phần mềm bằng số cổng.

Đầu vào: 4 mô tả trên.
Đầu ra: (1) bảng 4 dòng ghi giao thức, mô tả tương ứng và vị trí trong bộ giao thức (1 là trên cùng, 4 là dưới cùng); (2) 2 câu giải thích vì sao một giao thức không đủ cho lần mở trang này.

| Giao thức | Mô tả | Vị trí trong bộ giao thức |
|---|---|---|
| HTTP | (?) | 1 |

### C2. Quy tắc truyền thông nào

Mức AI: AI-0.

Minh ghi lại 6 việc trong mạng của Sao Biển: (1) ảnh tour dung lượng lớn được chia thành nhiều phần nhỏ, bên nhận ghép lại; (2) chữ "Hạ Long" trong máy được đổi thành dãy bit rồi thành tín hiệu điện trên cáp; (3) một bản tin thiếu phần bắt buộc theo quy định bị thiết bị nhận hủy (drop); (4) `R-01` và `R-02` định kỳ gửi bản tin hello cho nhau, quá dead time không nhận được thì coi bên kia mất kết nối; (5) `SRV-01` gửi bảng giá mới tới nhóm in `PC-01` đến `PC-04`, các máy khác không xử lý; (6) tệp hợp đồng được mã hóa bằng mật khẩu để người ngoài không đọc được.

Đầu vào: 6 việc trên.
Đầu ra: bảng 6 dòng, mỗi dòng chọn một trong: mã hóa thông điệp (encoding), định dạng và đóng gói, kích thước, thời gian, tùy chọn chuyển phát, không thuộc năm quy tắc; kèm lý do không quá 15 từ.

| Việc | Quy tắc | Lý do |
|---|---|---|
| 1 | (?) | (?) |

### C3. Xếp vào đúng tầng OSI

Mức AI: AI-0.

Chị Hạnh muốn Minh dùng mô hình OSI để gọi tên đúng chỗ của từng thứ trong mạng văn phòng. Danh sách gồm 10 thứ: (1) HTTP giữa trình duyệt và Nginx; (2) DNS phân giải `tour.saobien.example`; (3) TLS bảo vệ phiên tới trang đặt tour; (4) NetBIOS; (5) TCP với cổng đích 443; (6) địa chỉ `192.168.10.10` của `SRV-01`; (7) router `R-01`; (8) địa chỉ `AA:00:00:00:00:10` trên card mạng của `SRV-01`; (9) switch tầng 2 `SW-01`; (10) sợi cáp từ `PC-05` tới `SW-01` và mức điện áp trên cáp.

Đầu vào: 10 thứ trên.
Đầu ra: bảng 10 dòng ghi số tầng và tên tầng (tiếng Anh) mà thứ đó thuộc về hoặc làm việc ở tầng đó.

| Thứ | Tầng | Tên tầng |
|---|---|---|
| (1) HTTP | (?) | (?) |

### C4. Đóng gói một yêu cầu tại PC-01

Mức AI: AI-0.

Trình duyệt trên `PC-01` gửi yêu cầu lấy trang danh sách tour tới Nginx trên `SRV-01`, phiên dùng cổng nguồn `51001`, cổng đích `443`. Trước khi rời `PC-01`, yêu cầu được đóng gói qua các tầng. Minh có 8 mảnh thông tin lộn xộn: `443`; `AA:00:00:00:00:10`; `192.168.10.21`; `51001`; `AA:00:00:00:00:01`; `192.168.10.10`; yêu cầu HTTP lấy trang danh sách tour; tín hiệu điện trên cáp tới `SW-01`.

Đầu vào: 8 mảnh thông tin trên.
Đầu ra: (1) bảng 5 dòng theo thứ tự đóng gói, ghi tên đơn vị dữ liệu và các mảnh thông tin xuất hiện ở tầng đó (mỗi mảnh dùng đúng một lần); (2) một dòng ghi thứ tự tên đơn vị dữ liệu khi `SRV-01` tháo gói.

| Tầng | Tên đơn vị dữ liệu | Mảnh thông tin |
|---|---|---|
| 7-5 | (?) | (?) |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Chặng đường bản tin Đà Nẵng trả lời Hà Nội

Mức AI: AI-0.

`PC-01` ở Hà Nội vừa gửi một bản tin tới `PC-DN-01` ở Đà Nẵng. Chị Hạnh đã vẽ chiều đi trên bảng; Minh phải tự viết chiều về: `PC-DN-01` trả lời `PC-01`. Bản tin trả lời đi qua `SW-02`, `R-02`, `R-01`, `SW-01`. Dùng bảng địa chỉ chung ở đầu tệp.

Đầu vào: bảng địa chỉ chung và đường đi trên.
Đầu ra: (1) bảng 3 chặng (LAN Đà Nẵng, đường nối hai router, LAN Hà Nội), mỗi chặng ghi MAC nguồn, MAC đích, IP nguồn, IP đích của frame trên chặng đó; (2) 2 câu: vì sao ở chặng 1 MAC đích không phải là MAC của `PC-01`; (3) 2 câu: so với chiều đi, những địa chỉ nào đổi vị trí nguồn và đích.

| Chặng | MAC nguồn | MAC đích | IP nguồn | IP đích |
|---|---|---|---|---|
| 1. `PC-DN-01` tới `R-02` | (?) | (?) | (?) | (?) |

### N2. Frame nào đi đâu trên SW-01

Mức AI: AI-0.

Bảng MAC của `SW-01` đã học đủ mọi thiết bị trong bảng địa chỉ chung. Trong một phút, `SW-01` nhận 4 frame: (1) `PC-01` gửi yêu cầu trang tới `SRV-01`; (2) `SRV-01` trả trang cho `PC-01`; (3) `PC-02` gửi tệp cho `PC-03`; (4) `PC-01` gửi bản tin tới `PC-DN-01` ở Đà Nẵng (chỉ xét chặng trong LAN Hà Nội).

Đầu vào: 4 frame và bảng địa chỉ chung.
Đầu ra: (1) bảng 4 dòng ghi MAC nguồn, MAC đích, IP nguồn, IP đích và cổng mà `SW-01` chuyển frame ra; (2) 2 câu: `SW-01` đọc địa chỉ nào để quyết định cổng ra, và vì sao frame 4 không mang MAC đích của `PC-DN-01`.

| Frame | MAC nguồn | MAC đích | IP nguồn | IP đích | Cổng ra |
|---|---|---|---|---|---|
| 1 | (?) | (?) | (?) | (?) | (?) |

### N3. Mỗi thiết bị tháo gói tới đâu

Mức AI: AI-0.

Bản tin từ `PC-01` tới `PC-DN-01` lần lượt đi qua 5 thiết bị: `SW-01`, `R-01`, `R-02`, `SW-02`, `PC-DN-01`. Chị Hạnh hỏi Minh: mỗi thiết bị nhận bit ở tầng 1 rồi tháo gói lên tới tầng nào, đọc thông tin gì để quyết định, và frame đi ra (nếu có) có giống frame đi vào không.

Đầu vào: đường đi trên và bảng địa chỉ chung.
Đầu ra: bảng 5 dòng; cột cuối ghi "giữ nguyên frame", "tạo frame mới" kèm MAC nguồn và MAC đích của frame mới, hoặc "không chuyển tiếp".

| Thiết bị | Tháo gói tới tầng | Thông tin đọc để quyết định | Frame đi ra |
|---|---|---|---|
| `SW-01` | (?) | (?) | (?) |

### N4. Nguồn, đích và kiểu chuyển phát

Mức AI: AI-0.

Một buổi sáng ở văn phòng Hà Nội có 5 sự việc: (1) `PC-03` gửi lệnh in tới máy in `PRN-01`; (2) `PRN-01` báo "đã in xong" cho `PC-03`; (3) `PC-05` gửi một bản tin tới mọi thiết bị trong LAN Hà Nội; (4) `SRV-01` gửi một bản tin bảng giá tới nhóm in gồm `PC-01` đến `PC-04`; (5) `SRV-01` gửi bảng giá bằng 4 bản tin riêng, lần lượt tới `PC-01`, `PC-02`, `PC-03`, `PC-04`.

Đầu vào: 5 sự việc trên.
Đầu ra: (1) bảng 5 dòng ghi kiểu chuyển phát (unicast, broadcast, multicast), nguồn, đích và những máy không xử lý bản tin (nếu có); (2) 2 câu so sánh sự việc 4 và 5: `SRV-01` phải gửi bao nhiêu bản tin ở mỗi cách.

| Sự việc | Kiểu chuyển phát | Nguồn | Đích | Máy không xử lý |
|---|---|---|---|---|
| 1 | (?) | (?) | (?) | (?) |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện câu trả lời của AI về mô hình OSI và đóng gói

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Minh hỏi một trợ lý AI "tóm tắt mô hình OSI và quá trình đóng gói" và nhận câu trả lời sau:

```text
1. Mô hình OSI do tổ chức IEEE đưa ra, chia quá trình truyền thông thành 7 tầng.
2. Tầng 1 (Physical) biến bit thành tín hiệu điện, ánh sáng hoặc sóng vô tuyến.
3. Tầng 2 dùng địa chỉ IP để phân biệt các máy trong LAN; tầng 3 dùng địa chỉ MAC để tìm đường giữa các mạng.
4. SSL/TLS thường được xếp ở tầng 6 (Presentation).
5. Khi gửi, dữ liệu được đóng gói từ tầng 1 lên tầng 7 theo thứ tự bit, frame, packet, segment, data.
6. Switch tầng 2 đọc địa chỉ MAC đích để chuyển frame.
7. Khi bản tin đi qua router, router thay IP nguồn và IP đích bằng địa chỉ của mình, còn địa chỉ MAC giữ nguyên suốt đường đi.
```

Đầu vào: câu trả lời trên và bảng địa chỉ chung.
Đầu ra: (1) chỉ ra mọi dòng sai, mỗi dòng kèm bằng chứng (dẫn chiếu tài liệu chuẩn, hoặc bảng chặng `PC-01` tới `PC-DN-01` do bạn tự lập); (2) bản đã sửa; (3) bảng nhật ký cho đủ 7 dòng.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lý do | Bằng chứng |
|---|---|---|---|

### P2. Cùng LAN và khác LAN

Mức AI: AI-0.

Chị Lan thắc mắc: "Đã có địa chỉ IP rồi, sao còn cần địa chỉ MAC?". Chị Hạnh giao Minh so sánh hai trường hợp: (A) `PC-01` gửi yêu cầu tới `SRV-01` trong văn phòng Hà Nội; (B) `PC-01` gửi bản tin tới `PC-DN-01` ở Đà Nẵng.

Đầu vào: hai trường hợp và bảng địa chỉ chung.
Đầu ra: (1) bảng so sánh 4 tiêu chí: MAC đích của frame khi rời `PC-01`, thiết bị nào đọc địa chỉ IP đích để chọn đường, số lần frame được tạo mới trên đường đi, địa chỉ nào không đổi từ đầu đến cuối; (2) đoạn 4-5 câu trả lời chị Lan, dùng ví dụ giao hàng (địa chỉ nhà và tên người trong nhà) và chỉ ra một chỗ ví dụ này không khớp hoàn toàn với mạng.

| Tiêu chí | Trường hợp A | Trường hợp B |
|---|---|---|
| MAC đích khi rời `PC-01` | (?) | (?) |

### P3. Bộ giao thức web đặt lên mô hình OSI

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; bảng và lập luận tự làm).

Khi chị Lan mở `https://tour.saobien.example`, bộ giao thức thực sự chạy gồm HTTP, TLS, TCP, IP, Ethernet. Minh nhận thấy số giao thức ít hơn 7 tầng của OSI và hỏi chị Hạnh mô hình OSI có còn đúng không.

Đầu vào: 5 giao thức trên và bảng 7 tầng OSI.
Đầu ra: (1) bảng 5 dòng ghi giao thức, tầng OSI, việc giao thức đó làm trong lần mở trang; (2) tầng nào không có giao thức riêng trong danh sách, giải thích vì sao điều đó không làm mô hình OSI sai (dùng ý "mô hình tham chiếu"); (3) vì sao tài liệu viết TLS "thường được xếp" ở tầng 6; (4) nếu thiếu IP thì yêu cầu có tới được `SRV-01` không, giải thích trong 2 câu.

| Giao thức | Tầng OSI | Việc trong lần mở trang |
|---|---|---|
| HTTP | (?) | (?) |

### P4. Đọc bốn frame ghi được trên đường Hà Nội – Đà Nẵng

Mức AI: AI-0.

Chị Hạnh đưa Minh tóm tắt 4 frame (số liệu minh họa) ghi được ở ba điểm: X là cáp giữa `SW-01` và `R-01`; Y là đường nối `R-01` và `R-02`; Z là cáp giữa `R-02` và `SW-02`. F1, F2, F3 chưa ghi điểm; F4 ghi ở điểm X.

| Frame | MAC nguồn | MAC đích | IP nguồn | IP đích |
|---|---|---|---|---|
| F1 | `AA:00:00:00:00:10` | `AA:00:00:00:00:F1` | `192.168.10.10` | `192.168.20.21` |
| F2 | `BB:00:00:00:00:F2` | `BB:00:00:00:00:21` | `192.168.10.10` | `192.168.20.21` |
| F3 | `AA:00:00:00:00:E1` | `BB:00:00:00:00:E2` | `192.168.10.10` | `192.168.20.21` |
| F4 | `AA:00:00:00:00:10` | `BB:00:00:00:00:21` | `192.168.10.10` | `192.168.20.21` |

Đầu vào: bảng 4 frame và bảng địa chỉ chung.
Đầu ra: (1) F1, F2, F3 ghi ở điểm nào, thiết bị nào gửi và thiết bị nào nhận frame đó; (2) xếp F1, F2, F3 theo thứ tự thời gian; (3) điểm chung của F1, F2, F3 cho thấy điều gì; (4) F4 bất thường ở đâu, frame đúng phải có MAC đích nào, và Minh nên báo cho ai.

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Thẻ tra cứu OSI cho nhân viên mới

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; nội dung thẻ tự làm).

Chi nhánh Đà Nẵng sắp nhận hai nhân viên IT mới. Chị Hạnh cần một thẻ tra cứu một trang về mô hình OSI, dùng ví dụ của Sao Biển.

Đầu vào: 7 tầng OSI, bảng địa chỉ chung, phiên `PC-01` mở trang đặt tour trên `SRV-01` (cổng nguồn `51001`, cổng đích `443`).
Đầu ra: (1) bảng 7 dòng: tầng, vai trò trong một câu, giao thức tiêu biểu, thiết bị tiêu biểu (nếu có), tên đơn vị dữ liệu, ví dụ lấy từ Sao Biển; (2) hình vẽ đơn giản chiều đóng gói và chiều tháo gói; (3) 3 câu hỏi tự kiểm tra kèm đáp án ở mặt sau.

| Tầng | Vai trò | Giao thức | Thiết bị | Đơn vị dữ liệu | Ví dụ ở Sao Biển |
|---|---|---|---|---|---|

Tiêu chí: thông tin từng tầng đúng; ví dụ đúng địa chỉ và thiết bị của Sao Biển; hình thể hiện đúng hai chiều; câu hỏi tự kiểm tra kiểm được hiểu biết, không chỉ học thuộc.

### S2. Quy định gửi yêu cầu đặt tour giữa hai văn phòng

Mức AI: AI-1.

Nhân viên Đà Nẵng gửi yêu cầu giữ chỗ tour cho Hà Nội bằng tin nhắn tự do, hay thiếu thông tin và trả lời chậm. Chị Hạnh giao Minh soạn một "giao thức" nội bộ theo năm quy tắc truyền thông.

Đầu vào: năm quy tắc: mã hóa thông điệp, định dạng và đóng gói, kích thước, thời gian, tùy chọn chuyển phát.
Đầu ra: (1) bảng 5 dòng, mỗi quy tắc một quy định cụ thể cho yêu cầu giữ chỗ; (2) mẫu một yêu cầu đúng quy định; (3) hai yêu cầu sai quy định tự đặt và cách bên nhận xử lý; (4) 2 câu so sánh "giao thức" này với giao thức mạng.

| Quy tắc | Quy định cho yêu cầu giữ chỗ | Ví dụ |
|---|---|---|

Tiêu chí: đủ năm quy tắc, mỗi quy định kiểm tra được; mẫu yêu cầu đúng chính quy định của mình; hai trường hợp sai được xử lý nhất quán; phần so sánh dùng đúng khái niệm giao thức.

### S3. Phiếu kiểm tra sự cố đi từ tầng 1 lên tầng 7

Mức AI: AI-1.

`PC-DN-01` ở Đà Nẵng báo không mở được trang đặt tour trên `SRV-01` ở Hà Nội. Chị Hạnh muốn có phiếu kiểm tra theo mô hình OSI, đi từ tầng 1 lên, để ai trực cũng làm theo được.

Đầu vào: 7 tầng OSI, đường đi giữa hai văn phòng, bảng địa chỉ chung.
Đầu ra: (1) phiếu dạng bảng, tối thiểu 6 dòng, mỗi dòng gồm tầng, điều cần kiểm tra, cách kiểm tra (quan sát hoặc lệnh đã học), dấu hiệu đạt, việc làm khi không đạt; (2) thử phiếu với 2 sự cố tự đặt ở hai tầng khác nhau, ghi phiếu dừng ở dòng nào.

| Tầng | Điều cần kiểm tra | Cách kiểm tra | Dấu hiệu đạt | Khi không đạt |
|---|---|---|---|---|

Tiêu chí: thứ tự theo tầng hợp lý; mỗi dòng gắn đúng tầng và chỉ kiểm tra một thứ; dùng đúng thiết bị, địa chỉ của Sao Biển; có 2 lần thử phiếu với kết quả rõ ràng.

### S4. Giải thích đóng gói cho người không chuyên

Mức AI: AI-1.

Giám đốc chi nhánh Đà Nẵng hỏi vì sao gửi một tệp lớn sang Hà Nội lại "phải chia nhỏ, bọc nhiều lớp". Chị Hạnh giao Minh viết một trang giải thích bằng ví dụ đời thường (ví dụ gửi bưu kiện, ổ bánh mì và chai nước).

Đầu vào: quá trình đóng gói, tháo gói, quy tắc kích thước, ý nghĩa IP và MAC.
Đầu ra: (1) đoạn giải thích 150-200 từ; (2) bảng đối chiếu tối thiểu 6 dòng: chi tiết trong ví dụ, khái niệm mạng tương ứng; (3) 2 chỗ ví dụ không khớp hoàn toàn với mạng và cách nói đúng.

| Chi tiết trong ví dụ | Khái niệm mạng |
|---|---|

Tiêu chí: khái niệm được đối chiếu đúng; người không chuyên đọc hiểu được; nêu đúng giới hạn của ví dụ; không đưa khái niệm chưa học (MTU, subnet, cơ chế ARP) làm ý chính.
