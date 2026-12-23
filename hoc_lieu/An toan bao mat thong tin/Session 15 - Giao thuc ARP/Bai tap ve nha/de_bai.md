# Bài tập về nhà – Session 15: Giao thức ARP

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: công ty du lịch Sao Biển dùng khối địa chỉ riêng `10.20.0.0/22`. Router `R-01` ở Hà Nội nối mạng nhân viên HN-NV qua cổng `g0/1` và mạng máy chủ HN-SRV qua cổng `g0/2`; router `R-02` ở Đà Nẵng nối mạng DN-NV. Minh là nhân viên hỗ trợ IT, chị Hạnh là quản trị hệ thống, chị Lan là nhân viên kinh doanh. Sổ thiết bị dùng chung cho mọi bài:

| Thiết bị | Mạng | Địa chỉ IPv4 | Địa chỉ MAC |
|---|---|---|---|
| `R-01` cổng `g0/1` (default gateway của HN-NV) | HN-NV `10.20.0.0/23` | `10.20.0.1` | `AA:00:00:00:00:F1` |
| `PC-01` đến `PC-08` | HN-NV `10.20.0.0/23` | `10.20.0.21` đến `10.20.0.28` | `AA:00:00:00:00:01` đến `AA:00:00:00:00:08` |
| `R-01` cổng `g0/2` (default gateway của HN-SRV) | HN-SRV `10.20.2.192/27` | `10.20.2.193` | `AA:00:00:00:00:F3` |
| `SRV-01` (trang `tour.saobien.example`, máy chủ DNS nội bộ) | HN-SRV `10.20.2.192/27` | `10.20.2.200` | `AA:00:00:00:00:10` |
| `R-02` cổng `g0/1` (default gateway của DN-NV) | DN-NV `10.20.2.0/25` | `10.20.2.1` | `BB:00:00:00:00:F2` |
| `PC-DN-01` | DN-NV `10.20.2.0/25` | `10.20.2.21` | `BB:00:00:00:00:21` |

Quy ước dùng trong mọi bài, trừ khi đề ghi khác:

- Mỗi máy trong HN-NV có mask `/23` (`255.255.254.0`) và default gateway `10.20.0.1`. Website công khai của Sao Biển đặt ở nhà cung cấp hosting, địa chỉ `198.51.100.40` (dải dành cho tài liệu, ở đây đóng vai địa chỉ công cộng).
- MAC là hư cấu cho tài liệu. Windows in MAC bằng dấu gạch ngang, chữ thường (`aa-00-00-00-00-f1`). Kết quả lệnh `arp -a` trong đề là minh họa, không chép từ máy thật.
- Khi đề không nói khác, các mục dynamic chưa hết thời gian sống trong lúc làm bài và mọi máy, cáp, switch hoạt động bình thường.
- Mọi bài chỉ yêu cầu hiểu cơ chế, nhận biết và phòng ngừa. Không bài nào yêu cầu thực hiện tấn công, cài hay chạy công cụ tấn công, kể cả trên mạng hay máy của mình.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài. Bài có xét cùng mạng hay khác mạng phải ghi cách xét; được dùng `python -c` với module `ipaddress` để tự kiểm tra lại, nhưng phải ghi lệnh đã chạy và kết quả. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Cần tìm gì, dùng cơ chế nào

Mức AI: AI-0.

Minh ghi lại 7 lúc một thiết bị ở Sao Biển cần thêm thông tin trước khi gửi được dữ liệu: (1) chị Lan gõ `tour.saobien.example` trên `PC-01`, máy chưa biết địa chỉ IP của tên này; (2) `PC-01` vừa khởi động lại, Minh gõ `ping 10.20.0.22`; (3) `PC-01` gửi tới `PC-02` qua IPv6, đã biết địa chỉ IPv6 của `PC-02`; (4) `PC-01` cần MAC nguồn để đóng frame; (5) `PC-01` gửi tiếp cho `PC-02` sau 5 giây, ARP cache đã có dòng dynamic của `10.20.0.22`; (6) `R-01` nhận packet có IP đích `10.20.2.200`, cần chuyển ra cổng `g0/2`, ARP cache của `R-01` chưa có dòng này; (7) `PC-01` gửi tới cổng `g0/1` của `R-01` qua IPv6.

Đầu vào: 7 tình huống trên.
Đầu ra: bảng 7 dòng, cột "Cơ chế" chọn một trong: ARP, NDP, DNS, không cần hỏi qua mạng.

| Tình huống | Đã biết | Cần tìm | Cơ chế |
|---|---|---|---|
| (1) | Tên `tour.saobien.example` | (?) | (?) |

### C2. Hai bản tin của một lần hỏi

Mức AI: AI-0.

Sáng thứ Hai, `PC-01` và `PC-02` vừa bật, ARP cache của cả hai máy đều trống. `PC-01` cần gửi tệp cho `PC-02` (`10.20.0.22`) nên phải hỏi MAC bằng ARP. Trong HN-NV lúc đó còn `PC-03` và cổng `g0/1` của `R-01` đang hoạt động.

Đầu vào: tình huống trên và sổ thiết bị.
Đầu ra: (1) bảng 2 dòng cho ARP request và ARP reply; (2) sau lần hỏi, ARP cache của `PC-01` và của `PC-02` có thêm dòng nào (IP, MAC, kiểu); (3) `PC-03` và `R-01` có gửi ARP reply không, vì sao (mỗi ý một câu).

| Bản tin | Máy gửi | MAC nguồn của frame | MAC đích của frame | Broadcast hay unicast | Nội dung chính |
|---|---|---|---|---|---|
| ARP request | `PC-01` | (?) | (?) | (?) | (?) |

### C3. Cùng mạng hay khác mạng, hỏi MAC của ai

Mức AI: AI-0.

`PC-01` (`10.20.0.21/23`, default gateway `10.20.0.1`) lần lượt gửi packet tới 6 địa chỉ: (1) `10.20.0.22` (`PC-02`); (2) `10.20.1.40` (laptop của chị Lan, MAC `AA:00:00:00:00:40`); (3) `10.20.2.200` (`SRV-01`); (4) `10.20.2.21` (`PC-DN-01`); (5) `198.51.100.40` (website công khai); (6) `10.20.0.1` (Minh ping thử gateway). ARP cache của `PC-01` ban đầu trống.

Đầu vào: 6 địa chỉ đích trên và sổ thiết bị.
Đầu ra: bảng 6 dòng theo đúng thứ tự gửi; ghi cách xét cùng mạng hay khác mạng (dải địa chỉ của HN-NV, hoặc lệnh `python -c` đã chạy).

| Đích | IP đích trong packet | Cùng mạng hay khác mạng | IP cần tìm MAC | Có gửi ARP request không | MAC đích của frame |
|---|---|---|---|---|---|
| (1) | `10.20.0.22` | (?) | (?) | (?) | (?) |

### C4. ARP cache của PC-01 qua một buổi sáng

Mức AI: AI-0.

Giả định của bài: mục dynamic bị xóa khi không được dùng quá 2 phút; máy chỉ liên lạc đúng lúc ghi trong sự kiện; bỏ qua các dòng static Windows tự thêm cho địa chỉ broadcast và multicast. Các sự kiện trên `PC-01`: (E1) 08:00 bật máy; (E2) 08:01 ping `10.20.0.22`; (E3) 08:02 ping `10.20.2.21`; (E4) 08:06 ping `10.20.0.23`; (E5) 08:07 chị Hạnh thêm mục static cho `10.20.0.1` với MAC `AA:00:00:00:00:F1`; (E6) 08:20, từ 08:07 máy không liên lạc với ai.

Đầu vào: 6 sự kiện trên và sổ thiết bị.
Đầu ra: (1) bảng 6 dòng ghi ARP cache ngay sau mỗi sự kiện; (2) ở E3, `PC-01` có gửi ARP request hỏi `10.20.2.21` không, vì sao; (3) sau E6, `PC-01` gửi tới `SRV-01` có cần ARP request không, vì sao.

| Sau sự kiện | Các dòng trong ARP cache (IP – MAC – kiểu) | Dòng mới thêm hoặc bị xóa |
|---|---|---|
| E1 | (?) | (?) |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Lần theo ARP qua năm lần gửi

Mức AI: AI-0.

Lúc 09:00 `PC-01` và `PC-02` vừa khởi động, ARP cache của cả hai máy trống. Trong vòng một phút, theo đúng thứ tự: (B1) `PC-01` gửi tới `PC-02`; (B2) `PC-01` gửi tới `PC-DN-01`; (B3) `PC-01` gửi tiếp tới `PC-02`; (B4) `PC-01` gửi tới `SRV-01`; (B5) `PC-02` gửi phản hồi về `PC-01`.

Đầu vào: 5 lần gửi trên và sổ thiết bị.
Đầu ra: (1) bảng 5 dòng; cột "Bản tin ARP" ghi "không có" hoặc ghi rõ request hỏi IP nào, gửi broadcast hay unicast, reply do máy nào gửi; (2) ARP cache của `PC-02` sau B1; (3) 2 câu: vì sao ở B2 `PC-01` không hỏi MAC của `10.20.2.21`.

| Lần | Máy gửi | Cùng hay khác mạng | IP cần tìm MAC | Có sẵn trong ARP cache? | Bản tin ARP | ARP cache của máy gửi sau lần này | MAC đích của frame dữ liệu |
|---|---|---|---|---|---|---|---|
| B1 | `PC-01` | (?) | (?) | (?) | (?) | (?) | (?) |

### N2. Hai chặng tới SRV-01

Mức AI: AI-0.

`R-01` vừa khởi động lại sau khi bảo trì nên ARP cache của nó trống; ARP cache của `SRV-01` cũng trống. Trên `PC-01`, chị Hạnh đã nhập mục static `10.20.0.1` – `AA:00:00:00:00:F1`. Chị Lan trên `PC-01` gửi một packet tới `SRV-01`, rồi `SRV-01` gửi một packet trả lời về `PC-01`.

Đầu vào: tình huống trên và sổ thiết bị.
Đầu ra: (1) bảng liệt kê theo thứ tự mọi bản tin ARP và mọi frame chở packet dữ liệu, từ lúc `PC-01` gửi đến lúc packet trả lời tới `PC-01`; (2) IP nguồn, IP đích của packet có đổi qua `R-01` không; (3) ARP request do `R-01` gửi ở chiều đi có tới `PC-02` không, vì sao; (4) 2 câu: vì sao `SRV-01` gửi trả lời mà không cần hỏi ARP.

| Thứ tự | Thiết bị gửi | Loại (ARP request, ARP reply, packet dữ liệu) | MAC nguồn | MAC đích | IP nguồn – IP đích (ARP request: IP được hỏi) |
|---|---|---|---|---|---|
| 1 | `PC-01` | (?) | (?) | (?) | (?) |

### N3. Đọc hai lần arp -a trên PC-03

Mức AI: AI-0.

Chị Lan dùng `PC-03` báo mạng chập chờn. Minh chạy `arp -a` hai lần (kết quả minh họa):

```text
09:00
Interface: 10.20.0.23 --- 0x7
  Internet Address      Physical Address      Type
  10.20.0.1             aa-00-00-00-00-f1     dynamic
  10.20.0.21            aa-00-00-00-00-01     dynamic
  10.20.0.22            aa-00-00-00-00-02     dynamic
  10.20.1.255           ff-ff-ff-ff-ff-ff     static
  224.0.0.22            01-00-5e-00-00-16     static

09:40
Interface: 10.20.0.23 --- 0x7
  Internet Address      Physical Address      Type
  10.20.0.1             cc-00-00-00-00-77     dynamic
  10.20.0.21            cc-00-00-00-00-77     dynamic
  10.20.0.25            aa-00-00-00-00-05     dynamic
  10.20.0.77            cc-00-00-00-00-77     dynamic
  10.20.1.255           ff-ff-ff-ff-ff-ff     static
  224.0.0.22            01-00-5e-00-00-16     static
```

Đầu vào: hai kết quả trên và sổ thiết bị.
Đầu ra: (1) bảng 6 dòng cho kết quả 09:40; (2) MAC nào ứng với nhiều IP, những IP nào; (3) frame `PC-03` gửi ra Internet và frame gửi tới `PC-01` mang MAC đích nào; (4) dòng `10.20.0.22` biến mất có phải dấu hiệu bất thường không, vì sao.

| IP | Kiểu | So với 09:00 (không đổi, MAC đổi, mới) | Khớp sổ thiết bị (khớp, không khớp, không có trong sổ, không áp dụng) | Bình thường hay đáng ngờ |
|---|---|---|---|---|
| `10.20.0.1` | (?) | (?) | (?) | (?) |

### N4. Chọn lớp phòng vệ

Mức AI: AI-0.

Chị Hạnh có 5 biện pháp: (A) mục ARP tĩnh cho gateway trên máy quan trọng; (B) giám sát ARP, cảnh báo khi ánh xạ IP – MAC thay đổi; (C) chính sách thiết bị lạ: đăng ký với IT trước khi cắm, vi phạm thì xử lý; (D) Dynamic ARP Inspection trên switch có quản trị; (E) port security trên switch có quản trị. Sáu nhu cầu: (1) máy kế toán `KT-01` không được thay MAC của gateway dù nhận ARP reply lạ; (2) `SW-01` kiểm tra từng bản tin ARP ở cổng người dùng, loại bản tin có cặp IP – MAC không khớp dữ liệu tin cậy; (3) cổng phòng họp chỉ nhận một số MAC đã khai báo; (4) chị Hạnh muốn được báo ngay khi một MAC xuất hiện với nhiều IP; (5) thực tập sinh từng mang router Wi-Fi cá nhân cắm vào mạng, công ty cần quy định bằng văn bản; (6) chi nhánh Đà Nẵng dùng switch không quản trị, cần một lớp phát hiện ngay tuần này, không thay thiết bị.

Đầu vào: 5 biện pháp và 6 nhu cầu.
Đầu ra: (1) bảng 6 dòng, mỗi dòng một chữ cái (một biện pháp có thể dùng cho nhiều dòng); (2) vì sao nhu cầu (6) không chọn được (D), (E); (3) 2 lý do không nhập mục ARP tĩnh cho mọi máy HN-NV.

| Nhu cầu | Biện pháp | Lý do (không quá 15 từ) |
|---|---|---|
| (1) | (?) | (?) |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện câu trả lời của AI về ARP

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Minh hỏi một trợ lý AI "tóm tắt cách ARP hoạt động" và nhận câu trả lời sau:

```text
1. ARP (Address Resolution Protocol) tìm địa chỉ MAC ứng với một địa chỉ IPv4 trong cùng LAN.
2. Khi cần MAC, máy gửi ARP request unicast tới default gateway; gateway tra bảng và trả lời thay cho mọi máy trong LAN.
3. Máy có IP được hỏi gửi ARP reply dạng broadcast để mọi máy trong LAN cùng cập nhật bảng.
4. Nếu IP đích nằm ngoài mạng của mình, máy hỏi MAC của default gateway chứ không hỏi MAC của máy đích.
5. Kết quả được ghi vào ARP cache. ARP cache lưu trên ổ cứng nên khởi động lại máy vẫn còn nguyên, chỉ mất khi người quản trị xóa.
6. IPv6 cũng dùng ARP, chỉ khác là địa chỉ dài 128 bit.
7. ARP không có cơ chế xác thực: máy nhận ARP reply thì tin và cập nhật bảng; đây là điểm yếu bị lợi dụng trong ARP spoofing.
8. Lệnh arp -a trên Windows hiển thị ARP cache, gồm các mục dynamic và static.
```

Đầu vào: câu trả lời trên và sổ thiết bị.
Đầu ra: (1) chỉ ra mọi dòng sai, mỗi dòng kèm bằng chứng: dẫn chiếu RFC (RFC 826, RFC 4861), ví dụ cụ thể với thiết bị của Sao Biển, hoặc kết quả bạn tự quan sát (`arp -a` trên máy mình trước và sau khởi động lại, chế độ Simulation của Cisco Packet Tracer); (2) bản đã sửa; (3) bảng nhật ký đủ 8 dòng.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lý do | Bằng chứng |
|---|---|---|---|

### P2. DNS trước hay ARP trước

Mức AI: AI-0.

`PC-01` vừa khởi động: ARP cache và bộ nhớ đệm DNS đều trống. Máy chủ DNS nội bộ của `PC-01` là `SRV-01` (`10.20.2.200`); bản ghi `A` của `tour.saobien.example` cũng trỏ tới `10.20.2.200`. Chị Lan gõ `tour.saobien.example` vào trình duyệt. Minh khẳng định: "Phải có DNS trước mới có IP để hỏi ARP, nên frame đầu tiên `PC-01` gửi ra là truy vấn DNS, và sau đó `PC-01` sẽ gửi ARP request hỏi `10.20.2.200`."

Đầu vào: tình huống trên và sổ thiết bị.
Đầu ra: (1) bảng liệt kê theo thứ tự các frame `PC-01` gửi hoặc nhận, từ lúc gõ tên đến frame đầu tiên gửi tới trang web (chỉ xét ARP, DNS và frame đầu tiên tới trang web); (2) chỉ ra hai chỗ sai trong câu của Minh, mỗi chỗ kèm lý do; (3) nếu máy chủ DNS là một máy trong HN-NV có IP `10.20.0.53`, frame đầu tiên `PC-01` gửi là gì, hỏi IP nào; (4) vì sao lần mở trang thứ hai sau 30 giây không có bản tin ARP nào.

| Thứ tự | Bản tin | Gửi hay nhận | MAC đích của frame | IP đích (ARP: IP được hỏi) |
|---|---|---|---|---|

### P3. Ba lần MAC thay đổi, ba câu chuyện khác nhau

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; phân tích tự làm).

Trong một tháng, chị Hạnh ghi lại ba sự việc (minh họa): (a) một sáng, nhiều máy phòng kinh doanh liên tục nhận ARP reply gán MAC không tồn tại cho `10.20.0.1` và cho nhiều PC; máy chậm, mất mạng từng lúc; (b) phòng kế toán vẫn vào mạng bình thường, nhưng `arp -a` trên các máy cho thấy `10.20.0.1` mang MAC của một laptop chưa đăng ký, laptop này nhận lưu lượng rồi chuyển tiếp tới `R-01`; (c) sau khi thay card mạng hỏng của `R-01` theo phiếu thay đổi đã duyệt, mọi máy thấy MAC của `10.20.0.1` đổi sang MAC mới, MAC mới chỉ ứng với một IP.

Đầu vào: ba sự việc trên.
Đầu ra: (1) bảng 3 dòng; (2) vì sao sự việc (b) nguy hiểm dù người dùng không thấy lỗi; (3) khi chỉ thấy "MAC của gateway đổi", Minh phân biệt (b) với (c) bằng những thông tin nào; (4) mỗi sự việc một biện pháp phòng vệ phù hợp nhất, kèm lý do.

| Sự việc | Gọi là (ARP poisoning, ARP spoofing, thay đổi hợp lệ) | Dấu hiệu nhận biết | Tác hại chính |
|---|---|---|---|
| (a) | (?) | (?) | (?) |

### P4. Có nên nhập ARP tĩnh cho cả văn phòng

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; phân tích tự làm).

Sau sự việc ở phòng kế toán, Minh đề xuất phương án A: nhập mục ARP tĩnh `10.20.0.1` – `AA:00:00:00:00:F1` trên toàn bộ máy HN-NV (hiện khoảng 400 máy). Chị Hạnh đề xuất phương án B: chỉ nhập mục tĩnh trên 5 máy quan trọng (kế toán, giám đốc), bật giám sát ARP cho cả mạng, và bật Dynamic ARP Inspection khi `SW-01` được nâng cấp phần mềm.

Đầu vào: hai phương án trên và sổ thiết bị.
Đầu ra: (1) mục tĩnh trên `PC-01` ngăn được việc gì, không ngăn được việc gì, xét cả chiều từ `PC-01` tới `R-01` và chiều từ `R-01` về `PC-01`; (2) nếu năm sau `R-01` thay card mạng `g0/1`, mỗi phương án phải làm gì, rủi ro nếu quên một máy; (3) bảng so sánh hai phương án theo 4 tiêu chí: mức bảo vệ, công sức bảo trì, khả năng phát hiện, chi phí; (4) đoạn 4-5 câu chọn phương án và lập luận.

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Sổ ánh xạ chuẩn và lịch đối chiếu ARP

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; sổ và quy trình tự làm).

Chị Hạnh muốn có một "sổ ánh xạ chuẩn" (cặp IP – MAC đúng của các thiết bị quan trọng) để đối chiếu với ARP cache định kỳ, thay vì chỉ kiểm tra khi có người báo lỗi.

Đầu vào: sổ thiết bị dùng chung, hai dấu hiệu nhận biết (một MAC ứng với nhiều IP, MAC của gateway thay đổi), kết quả `arp -a` lúc 09:40 của bài N3.
Đầu ra: (1) sổ ánh xạ chuẩn cho tối thiểu 6 thiết bị, có cột người xác nhận và ngày cập nhật; (2) quy trình đối chiếu: máy nào được chạy `arp -a`, tần suất, so sánh những gì, ghi kết quả ở đâu; (3) quy trình cập nhật sổ khi thay card mạng hợp lệ; (4) chạy thử quy trình với kết quả 09:40 của bài N3 và ghi kết luận.

| Thiết bị | IP | MAC chuẩn | Người xác nhận | Ngày cập nhật |
|---|---|---|---|---|

Tiêu chí: sổ đúng và đủ thiết bị quan trọng; quy trình đối chiếu dùng đúng hai dấu hiệu nhận biết; có kiểm soát thay đổi hợp lệ để tránh báo động nhầm; lần chạy thử cho kết luận rõ ràng.

### S2. Kiểm chứng ARP trong Cisco Packet Tracer

Mức AI: AI-1.

Minh muốn tự kiểm chứng các bước ARP đã học trên phần mềm mô phỏng trước khi giải thích cho nhân viên mới.

Đầu vào: Cisco Packet Tracer; kế hoạch địa chỉ của sổ thiết bị (HN-NV, HN-SRV, `R-01` hai cổng).
Đầu ra: (1) sơ đồ trong Packet Tracer gồm tối thiểu `PC-01`, `PC-02`, một switch, `R-01` với `g0/1`, `g0/2`, `SRV-01`, đặt đúng IP, mask, gateway; (2) bảng dự đoán viết trước khi chạy cho hai lần gửi: `PC-01` ping `PC-02`, rồi `PC-01` ping `SRV-01`; (3) chạy chế độ Simulation, lọc ARP và ICMP, ghi lại từng bản tin quan sát được; (4) so sánh dự đoán với quan sát, giải thích chỗ khác.

| Lần ping | Bản tin dự đoán | MAC đích dự đoán | Bản tin quan sát | MAC đích quan sát | Khớp? |
|---|---|---|---|---|---|

Tiêu chí: cấu hình địa chỉ đúng kế hoạch; dự đoán được viết trước và dùng đúng quy tắc cùng mạng, khác mạng; quan sát có ảnh chụp từng bản tin ARP; giải thích chỗ khác đúng khái niệm (ví dụ MAC trong Packet Tracer do phần mềm tự sinh nên khác sổ thiết bị).

### S3. Kế hoạch phòng vệ ARP nhiều lớp cho Sao Biển

Mức AI: AI-1.

Giám đốc yêu cầu chị Hạnh trình kế hoạch giảm nguy cơ ARP spoofing trong 6 tháng. Hiện trạng giả định của bài: `SW-01` ở Hà Nội là switch có quản trị; chi nhánh Đà Nẵng dùng switch không quản trị; phòng họp Hà Nội có cổng mạng cho khách cắm laptop.

Đầu vào: hiện trạng trên, sổ thiết bị, các biện pháp đã học (mục ARP tĩnh cho gateway, giám sát, chính sách thiết bị lạ, Dynamic ARP Inspection, port security).
Đầu ra: (1) bảng kế hoạch theo vùng (HN-NV, HN-SRV, DN-NV, phòng họp), mỗi vùng tối thiểu 2 lớp phòng vệ; (2) thứ tự triển khai theo tháng và người phụ trách; (3) một rủi ro còn lại sau 6 tháng và cách theo dõi. Không viết lệnh cấu hình thiết bị.

| Vùng | Lớp phòng vệ | Ngăn chặn hay phát hiện | Lý do chọn | Tháng triển khai | Người phụ trách |
|---|---|---|---|---|---|

Tiêu chí: biện pháp phù hợp thiết bị từng vùng (không đặt tính năng của switch có quản trị lên switch không quản trị); có cả lớp ngăn chặn và lớp phát hiện; thứ tự và người phụ trách hợp lý; rủi ro còn lại nêu đúng và có cách theo dõi.

### S4. Tờ giới thiệu ARP cho nhân viên không chuyên

Mức AI: AI-1 (được nhờ AI gợi ý cách diễn đạt; nội dung kỹ thuật tự kiểm chứng).

Chị Hạnh cần một tờ giới thiệu một trang cho nhân viên kinh doanh, giải thích vì sao không được cắm thiết bị lạ vào mạng và khi nào phải báo IT.

Đầu vào: kiến thức của Session 15.
Đầu ra: (1) tờ giới thiệu một trang gồm: ARP làm gì (một ví dụ đời thường), hỏi broadcast và trả lời unicast, ARP cache, điểm yếu không xác thực, 3 việc nhân viên nên làm; (2) 3 câu hỏi trắc nghiệm kèm đáp án để kiểm tra sau buổi phổ biến; (3) bảng tự rà: mỗi câu trong tờ giới thiệu đối chiếu với kiến thức đã học là đúng hay cần sửa.

| Câu trong tờ giới thiệu | Đúng kỹ thuật? | Đối chiếu với kiến thức nào |
|---|---|---|

Tiêu chí: nội dung kỹ thuật đúng (không nói ARP reply là broadcast, không nói IPv6 dùng ARP); người không chuyên đọc hiểu được; 3 việc nhân viên nên làm cụ thể, làm được; câu hỏi kiểm tra có một đáp án đúng rõ ràng, không có bước tấn công.
