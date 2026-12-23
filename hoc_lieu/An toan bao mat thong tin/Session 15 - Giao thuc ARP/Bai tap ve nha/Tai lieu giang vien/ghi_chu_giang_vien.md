# Ghi chú giảng viên – Bài tập về nhà Session 15

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C2, C3, N1, N3, P1, S3. Phương án thay thế: C1, C4, N2, N4, P2 (hoặc P3, P4), S1 (hoặc S2, S4).

Bài theo lesson: Lesson 01 (Khái niệm và ARP Cache): C1, C4, N3, P1, P4, S4. Lesson 02 (Quy trình ARP Request và Reply): C2, C3, N1, N2, P1, S2. Lesson 03 (Phân tích hoạt động ARP trong LAN): C1, C3, N1, N2, P2, S2. Lesson 04 (Nguy cơ ARP Spoofing và phòng vệ): N3, N4, P3, P4, S1, S3.

Phân biệt với Session 04: N4 của Session 04 đối chiếu bảng ARP với bảng MAC của switch, C3 của Session 04 phân loại sự việc ARP giả, DHCP giả. Ở đây N3 chỉ đọc hai lần `arp -a` theo thời gian (không dùng bảng MAC), N4 chọn biện pháp phòng vệ, S1 là sổ ánh xạ chuẩn và kiểm soát thay đổi (không phải quy trình xử lý sự cố như S3 của Session 04).

Lưu ý địa chỉ: theo kế hoạch `10.20.0.0/22`, `SRV-01` (`10.20.2.200`) thuộc HN-SRV `10.20.2.192/27`, khác mạng với `PC-01` (`10.20.0.21/23`). Ví dụ "cùng mạng" trong ngân hàng dùng `PC-02`, `PC-03` hoặc `10.20.1.40`; MAC `AA:00:00:00:00:F3` của `R-01` cổng `g0/2` do ngân hàng đặt (minh họa).

## Đáp án mức Cơ bản

### C1 (mỗi dòng 100/7 điểm: 2/3 cho cơ chế, 1/3 cho cột đã biết và cần tìm)

| Tình huống | Đã biết | Cần tìm | Cơ chế |
|---|---|---|---|
| (1) | Tên `tour.saobien.example` | Địa chỉ IP của tên | DNS |
| (2) | IPv4 `10.20.0.22` | MAC của `PC-02` | ARP (cache vừa trống do khởi động lại) |
| (3) | Địa chỉ IPv6 của `PC-02` | MAC của `PC-02` | NDP |
| (4) | Card mạng của chính nó | MAC nguồn `AA:00:00:00:00:01` | Không cần hỏi qua mạng |
| (5) | IP và dòng dynamic trong ARP cache | MAC đã có sẵn | Không cần hỏi qua mạng (tra ARP cache) |
| (6) | IPv4 `10.20.2.200`, thuộc mạng nối trực tiếp `g0/2` | MAC của `SRV-01` | ARP (router cũng dùng ARP) |
| (7) | Địa chỉ IPv6 của `R-01` cổng `g0/1` | MAC `AA:00:00:00:00:F1` | NDP |

Lỗi hay gặp: ghi DNS ở (2) vì nhầm "ping thì phải phân giải"; ghi ARP ở (3), (7) vì nghĩ IPv6 vẫn dùng ARP; ghi ARP ở (5) vì quên bước tra ARP cache trước khi hỏi.

### C2 (bảng 60: mỗi ô 6 điểm; câu 2: 20; câu 3: 20)

| Bản tin | Máy gửi | MAC nguồn | MAC đích | Kiểu | Nội dung chính |
|---|---|---|---|---|---|
| ARP request | `PC-01` | `AA:00:00:00:00:01` | `FF:FF:FF:FF:FF:FF` | Broadcast | Ai có `10.20.0.22`? Trả lời cho `10.20.0.21` (`AA:00:00:00:00:01`) |
| ARP reply | `PC-02` | `AA:00:00:00:00:02` | `AA:00:00:00:00:01` | Unicast | `10.20.0.22` có MAC `AA:00:00:00:00:02` |

2. `PC-01` thêm `10.20.0.22` – `AA:00:00:00:00:02` – dynamic. `PC-02` thêm `10.20.0.21` – `AA:00:00:00:00:01` – dynamic, học từ chính ARP request (request mang IP và MAC của bên hỏi).
3. `PC-03` và `R-01` (cổng `g0/1`) đều nhận được request vì cùng LAN và request là broadcast, nhưng IP được hỏi không phải của mình nên không trả lời. Chỉ máy có IP được hỏi mới gửi reply.

Lỗi hay gặp: ghi MAC đích của request là `00:00:00:00:00:00` hoặc MAC của `R-01`; ghi reply là broadcast; quên `PC-02` cũng ghi vào ARP cache.

### C3 (mỗi dòng 100/6 điểm: cùng hay khác mạng 1/4, IP cần tìm MAC 1/4, có gửi ARP request 1/4, MAC đích 1/4)

Kiểm bằng `ipaddress` (đã chạy): HN-NV `10.20.0.0/23` gồm `10.20.0.1` đến `10.20.1.254`, broadcast `10.20.1.255`; `10.20.0.22`, `10.20.1.40`, `10.20.0.1` thuộc HN-NV; `10.20.2.200`, `10.20.2.21`, `198.51.100.40` không thuộc.

```text
python -c "import ipaddress as i; n=i.ip_interface('10.20.0.21/23').network; print([(d, i.ip_address(d) in n) for d in ['10.20.0.22','10.20.1.40','10.20.2.200','10.20.2.21','198.51.100.40','10.20.0.1']])"
```

| Đích | IP đích trong packet | Cùng hay khác mạng | IP cần tìm MAC | Gửi ARP request? | MAC đích của frame |
|---|---|---|---|---|---|
| (1) | `10.20.0.22` | Cùng | `10.20.0.22` | Có | `AA:00:00:00:00:02` |
| (2) | `10.20.1.40` | Cùng | `10.20.1.40` | Có | `AA:00:00:00:00:40` |
| (3) | `10.20.2.200` | Khác | `10.20.0.1` | Có | `AA:00:00:00:00:F1` |
| (4) | `10.20.2.21` | Khác | `10.20.0.1` | Không (đã có từ lần 3) | `AA:00:00:00:00:F1` |
| (5) | `198.51.100.40` | Khác | `10.20.0.1` | Không | `AA:00:00:00:00:F1` |
| (6) | `10.20.0.1` | Cùng | `10.20.0.1` | Không | `AA:00:00:00:00:F1` |

IP đích trong packet giữ nguyên ở mọi dòng; chỉ MAC đích của frame là MAC của gateway khi đích khác mạng. Lỗi hay gặp: xếp `10.20.1.40` vào khác mạng vì nhìn octet thứ ba (quên mask `/23`); ghi "có" ở (4), (5) vì quên ARP cache đã có `10.20.0.1`; ghi IP được hỏi là `10.20.2.200`.

### C4 (bảng 60: mỗi dòng 10; câu 2: 20; câu 3: 20)

| Sau sự kiện | ARP cache (bỏ qua dòng static Windows tự thêm) | Thay đổi |
|---|---|---|
| E1 08:00 | Trống | Cache trên RAM, vừa khởi động |
| E2 08:01 | `10.20.0.22` – `AA:00:00:00:00:02` – dynamic | Thêm `.22` |
| E3 08:02 | `.22` dynamic; `10.20.0.1` – `AA:00:00:00:00:F1` – dynamic | Thêm `.1` (`.22` mới 1 phút chưa dùng) |
| E4 08:06 | `10.20.0.23` – `AA:00:00:00:00:03` – dynamic | Xóa `.22` (5 phút) và `.1` (4 phút); thêm `.23` |
| E5 08:07 | `.23` dynamic; `10.20.0.1` – `AA:00:00:00:00:F1` – static | Thêm `.1` static |
| E6 08:20 | `10.20.0.1` – `AA:00:00:00:00:F1` – static | Xóa `.23` (14 phút); mục static không hết hạn |

2. Không. `10.20.2.21` khác mạng HN-NV, nên `PC-01` hỏi MAC của gateway `10.20.0.1`; ARP chỉ tìm MAC trong cùng LAN.
3. Không. `SRV-01` khác mạng, cần MAC của gateway; mục static `10.20.0.1` vẫn còn nên dùng ngay.

Lỗi hay gặp: thêm dòng `10.20.2.21` ở E3; giữ `.22` và `.1` dynamic ở E4; cho mục static hết hạn ở E6.

## Đáp án mức Nâng cao

### N1 (bảng 70: mỗi dòng 14; câu 2: 10; câu 3: 20)

Kiểm bằng `ipaddress`: `10.20.0.22` thuộc `10.20.0.0/23`; `10.20.2.21`, `10.20.2.200` không thuộc.

| Lần | Máy gửi | Cùng hay khác | IP cần tìm MAC | Có sẵn? | Bản tin ARP | ARP cache của máy gửi sau lần này | MAC đích frame dữ liệu |
|---|---|---|---|---|---|---|---|
| B1 | `PC-01` | Cùng | `10.20.0.22` | Không | Request broadcast hỏi `10.20.0.22`; reply unicast từ `PC-02` | `.22` – `…:02` | `AA:00:00:00:00:02` |
| B2 | `PC-01` | Khác | `10.20.0.1` | Không | Request broadcast hỏi `10.20.0.1`; reply unicast từ `R-01` (`g0/1`) | `.22` – `…:02`; `.1` – `…:F1` | `AA:00:00:00:00:F1` |
| B3 | `PC-01` | Cùng | `10.20.0.22` | Có | Không có | Không đổi | `AA:00:00:00:00:02` |
| B4 | `PC-01` | Khác | `10.20.0.1` | Có | Không có | Không đổi | `AA:00:00:00:00:F1` |
| B5 | `PC-02` | Cùng | `10.20.0.21` | Có (học từ request ở B1) | Không có | `.21` – `…:01` (không đổi) | `AA:00:00:00:00:01` |

2. ARP cache của `PC-02` sau B1: `10.20.0.21` – `AA:00:00:00:00:01` – dynamic.
3. `PC-DN-01` ở DN-NV, khác mạng với `PC-01`; ARP request là broadcast nên không đi qua `R-01`, không thể tới `PC-DN-01`. `PC-01` chỉ cần đưa frame tới gateway, nên hỏi MAC của `10.20.0.1`.

Lỗi hay gặp: ở B5 cho `PC-02` gửi request (quên `PC-02` đã học từ B1); ở B4 hỏi `10.20.2.200`; ghi MAC đích B2 là `BB:00:00:00:00:21`.

### N2 (bảng 64: mỗi dòng 8; câu 2: 8; câu 3: 12; câu 4: 16)

| Thứ tự | Thiết bị gửi | Loại | MAC nguồn | MAC đích | IP |
|---|---|---|---|---|---|
| 1 | `PC-01` | Packet dữ liệu (không ARP vì có mục static) | `AA:00:00:00:00:01` | `AA:00:00:00:00:F1` | `10.20.0.21` – `10.20.2.200` |
| 2 | `R-01` cổng `g0/2` | ARP request | `AA:00:00:00:00:F3` | `FF:FF:FF:FF:FF:FF` | Hỏi `10.20.2.200` (bên hỏi `10.20.2.193`) |
| 3 | `SRV-01` | ARP reply | `AA:00:00:00:00:10` | `AA:00:00:00:00:F3` | `10.20.2.200` có MAC `…:10` |
| 4 | `R-01` cổng `g0/2` | Packet dữ liệu | `AA:00:00:00:00:F3` | `AA:00:00:00:00:10` | `10.20.0.21` – `10.20.2.200` |
| 5 | `SRV-01` | Packet trả lời | `AA:00:00:00:00:10` | `AA:00:00:00:00:F3` | `10.20.2.200` – `10.20.0.21` |
| 6 | `R-01` cổng `g0/1` | ARP request | `AA:00:00:00:00:F1` | `FF:FF:FF:FF:FF:FF` | Hỏi `10.20.0.21` (bên hỏi `10.20.0.1`) |
| 7 | `PC-01` | ARP reply | `AA:00:00:00:00:01` | `AA:00:00:00:00:F1` | `10.20.0.21` có MAC `…:01` |
| 8 | `R-01` cổng `g0/1` | Packet trả lời | `AA:00:00:00:00:F1` | `AA:00:00:00:00:01` | `10.20.2.200` – `10.20.0.21` |

2. IP nguồn và IP đích không đổi qua `R-01`; chỉ MAC nguồn, MAC đích đổi theo từng chặng.
3. Không. Request ở thứ tự 2 là broadcast trong HN-SRV; router không chuyển tiếp broadcast sang HN-NV. (Request ở thứ tự 6 thì `PC-02` nhận được nhưng không trả lời.)
4. `10.20.0.21` khác mạng với `SRV-01` (`10.20.2.192/27`), nên `SRV-01` cần MAC của gateway `10.20.2.193`; nó đã ghi `10.20.2.193` – `AA:00:00:00:00:F3` khi nhận ARP request ở thứ tự 2.

Lỗi hay gặp: bỏ thứ tự 6, 7 vì nghĩ `R-01` học MAC của `PC-01` từ packet dữ liệu (ARP cache chỉ học từ bản tin ARP); cho `SRV-01` hỏi ARP `10.20.0.21`; đổi IP đích thành `10.20.2.193`. Chấp nhận nếu sinh viên ghi chú thêm rằng thiết bị thật có thể bỏ packet đầu tiên trong lúc chờ ARP reply.

### N3 (bảng 60: mỗi dòng 10; câu 2: 15; câu 3: 15; câu 4: 10)

| IP | Kiểu | So với 09:00 | Khớp sổ thiết bị | Kết luận |
|---|---|---|---|---|
| `10.20.0.1` | dynamic | MAC đổi (`f1` thành `cc-…-77`) | Không khớp | Đáng ngờ |
| `10.20.0.21` | dynamic | MAC đổi (`01` thành `cc-…-77`) | Không khớp | Đáng ngờ |
| `10.20.0.25` | dynamic | Mới | Khớp (`PC-05`) | Bình thường |
| `10.20.0.77` | dynamic | Mới | Không có trong sổ | Đáng ngờ (thiết bị chưa đăng ký, cùng MAC với hai dòng trên) |
| `10.20.1.255` | static | Không đổi | Không áp dụng (broadcast HN-NV, Windows tự thêm) | Bình thường |
| `224.0.0.22` | static | Không đổi | Không áp dụng (multicast) | Bình thường |

2. `cc-00-00-00-00-77` ứng với `10.20.0.1`, `10.20.0.21`, `10.20.0.77`.
3. Cả hai frame mang MAC đích `cc-00-00-00-00-77`: lưu lượng ra Internet (qua gateway) và lưu lượng tới `PC-01` đều tới máy lạ trước.
4. Không. Mục dynamic bị xóa khi hết thời gian sống; `PC-03` lâu không liên lạc với `PC-02` thì dòng biến mất là bình thường.

Hai dấu hiệu nhận biết cùng xuất hiện: một MAC ứng với nhiều IP, MAC của gateway thay đổi. Lỗi hay gặp: đánh dấu đáng ngờ dòng `10.20.0.25` vì "mới xuất hiện"; coi dòng `10.20.0.22` biến mất là bị tấn công.

### N4 (bảng 60: mỗi dòng 10; câu 2: 15; câu 3: 25)

| Nhu cầu | Biện pháp |
|---|---|
| (1) | A – mục ARP tĩnh cho gateway trên `KT-01` |
| (2) | D – Dynamic ARP Inspection |
| (3) | E – port security |
| (4) | B – giám sát ARP |
| (5) | C – chính sách thiết bị lạ |
| (6) | B – giám sát ARP |

2. Dynamic ARP Inspection và port security là tính năng của switch có quản trị; switch không quản trị không có, muốn dùng phải thay thiết bị.
3. Mỗi khi thêm máy, thay card mạng hay thay router phải sửa trên mọi máy, rất tốn công; chỉ cần nhập sai hoặc quên một dòng là máy đó gửi frame tới nhầm MAC và mất kết nối, khó dò. Chấp nhận thêm ý: mục tĩnh trên máy chỉ bảo vệ ánh xạ trên máy đó.

Lỗi hay gặp: chọn A ở (6) (A là ngăn chặn trên từng máy, đề hỏi lớp phát hiện); chọn D ở (3).

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Câu trả lời "do AI sinh" được cài 4 lỗi có chủ đích:

| Lỗi | Dòng | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| Request gửi unicast tới gateway, gateway trả lời thay | 2 | ARP request gửi broadcast (MAC đích `FF:FF:FF:FF:FF:FF`) vì chưa biết MAC đích; chỉ máy có IP được hỏi trả lời | RFC 826; Simulation của Packet Tracer cho thấy request tới mọi máy trong LAN; ví dụ `PC-01` hỏi `10.20.0.22` thì `PC-02` trả lời, `R-01` không |
| Reply gửi broadcast | 3 | ARP reply gửi unicast tới máy đã hỏi | Bên trả lời đã biết MAC của bên hỏi (có trong request); ví dụ reply từ `PC-02` có MAC đích `AA:00:00:00:00:01` |
| ARP cache trên ổ cứng, còn sau khởi động lại | 5 | ARP cache nằm trên RAM, khởi động lại thì trống; mục dynamic có thời gian sống và tự bị xóa | Chạy `arp -a` trước và sau khởi động lại máy của mình |
| IPv6 dùng ARP | 6 | IPv6 không dùng ARP mà dùng cơ chế tương tự là NDP | RFC 4861 |

Dòng 1, 4, 7, 8 đúng, quyết định đúng là "giữ". Chấm: mỗi lỗi tìm đúng kèm bằng chứng 15 điểm (60); bản sửa đúng 15; nhật ký đủ 8 dòng, đủ bốn cột, có bằng chứng tự quan sát ít nhất một dòng 25. Sinh viên đánh dấu sai dòng 4 ("phải hỏi MAC máy đích") là chưa nắm quy tắc khác mạng: trừ 10. Không chấp nhận bằng chứng là "một AI khác nói vậy".

### P2

1. Thứ tự đúng (8 điểm mỗi dòng, tổng 40):

| Thứ tự | Bản tin | Gửi hay nhận | MAC đích | IP |
|---|---|---|---|---|
| 1 | ARP request | Gửi | `FF:FF:FF:FF:FF:FF` | Hỏi `10.20.0.1` (máy chủ DNS `10.20.2.200` khác mạng) |
| 2 | ARP reply từ `R-01` | Nhận | `AA:00:00:00:00:01` | `10.20.0.1` có MAC `…:F1` |
| 3 | Truy vấn DNS | Gửi | `AA:00:00:00:00:F1` | `10.20.2.200` |
| 4 | Trả lời DNS (`tour.saobien.example` là `10.20.2.200`) | Nhận | `AA:00:00:00:00:01` | `10.20.0.21` |
| 5 | Frame đầu tiên tới trang web, không cần ARP | Gửi | `AA:00:00:00:00:F1` | `10.20.2.200` |

2. (30) Sai thứ nhất: frame đầu tiên là ARP request, vì chính truy vấn DNS cũng cần MAC đích của frame (MAC gateway). Sai thứ hai: `PC-01` không bao giờ hỏi ARP `10.20.2.200` vì địa chỉ này khác mạng; nó dùng MAC gateway đã có trong ARP cache. Phần đúng trong câu của Minh: IP của trang web đến từ DNS trước khi gửi tới trang web.
3. (15) `10.20.0.53` thuộc HN-NV (đã kiểm bằng `ipaddress`), nên frame đầu tiên là ARP request broadcast hỏi `10.20.0.53`.
4. (15) Mục `10.20.0.1` vẫn trong ARP cache (chưa hết thời gian sống) và kết quả DNS còn trong bộ nhớ đệm DNS, nên không phải hỏi lại.

### P3 (25 điểm mỗi câu)

| Sự việc | Gọi là | Dấu hiệu | Tác hại chính |
|---|---|---|---|
| (a) | ARP poisoning | Nhiều ánh xạ sai cho nhiều IP, MAC không tồn tại | Mất mạng, máy chậm hoặc treo |
| (b) | ARP spoofing | MAC của gateway là MAC của laptop lạ; MAC đó ứng với nhiều IP (gateway và IP riêng của laptop) | Chuyển hướng lưu lượng, nghe lén |
| (c) | Thay đổi hợp lệ | Có phiếu thay đổi đã duyệt; MAC mới chỉ ứng với một IP | Không có, chỉ cần cập nhật sổ |

2. Laptop vẫn chuyển tiếp lưu lượng tới `R-01` nên người dùng không thấy lỗi; mọi dữ liệu không mã hóa của phòng kế toán đi qua laptop có thể bị xem, và việc này có thể kéo dài lâu mà không ai phát hiện.
3. Đối chiếu sổ thiết bị và phiếu thay đổi; xem MAC mới có ứng với nhiều IP hay trùng MAC của một máy người dùng không; hỏi người quản trị đã thay thiết bị chưa. Chấp nhận thêm: đối chiếu bảng MAC của switch xem MAC mới nằm ở cổng nối `R-01` hay cổng người dùng.
4. Ví dụ: (a) Dynamic ARP Inspection trên switch có quản trị kèm giám sát; (b) mục ARP tĩnh cho gateway trên máy kế toán, chính sách thiết bị lạ (laptop chưa đăng ký); (c) cập nhật sổ ánh xạ chuẩn và mọi mục ARP tĩnh đang trỏ tới MAC cũ. Chấm theo lý do; không chấp nhận biện pháp "tấn công lại laptop".

### P4 (25 điểm mỗi câu)

1. Mục tĩnh trên `PC-01` ngăn `PC-01` bị thay MAC của gateway, nên chiều `PC-01` ra gateway không bị chuyển hướng. Không ngăn: `R-01` (hoặc máy khác) vẫn có thể bị đầu độc ánh xạ của `10.20.0.21`, nên chiều trả về có thể bị chuyển hướng; không bảo vệ ánh xạ của các IP khác trên `PC-01` (ví dụ `PC-02`).
2. Phương án A: sửa mục tĩnh trên khoảng 400 máy; quên máy nào thì máy đó vẫn gửi frame tới MAC cũ, mất đường ra ngoài mạng. Phương án B: sửa 5 máy và cập nhật sổ cho hệ thống giám sát.
3. Bảng so sánh: A bảo vệ chiều ra gateway trên mọi máy nhưng bảo trì rất nặng, không có khả năng phát hiện, chi phí công sức cao; B bảo vệ máy quan trọng, phát hiện trên toàn mạng, Dynamic ARP Inspection ngăn ở switch, bảo trì nhẹ.
4. Đa số chọn B; chấp nhận A nếu lập luận có kế hoạch bảo trì cụ thể và nêu được giới hạn một chiều. Trừ điểm nếu viết "mục tĩnh chống được mọi ARP spoofing".

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: sổ tối thiểu có `R-01` hai cổng `g0/1`, `g0/2`, `SRV-01`, và các máy quan trọng; lần chạy thử với kết quả 09:40 của N3 phải chỉ ra `cc-00-00-00-00-77` ứng với ba IP và MAC của `10.20.0.1` không khớp sổ. Quy trình cập nhật sổ phải có phiếu thay đổi, người duyệt, và nhắc cập nhật mục ARP tĩnh liên quan.
- S2: MAC trong Packet Tracer do phần mềm sinh, không khớp sổ thiết bị; chấm theo vai trò (MAC của `PC-02` hay MAC cổng `g0/1`), không theo giá trị. Phải thấy request broadcast, reply unicast, lần ping thứ hai tới `SRV-01` hỏi MAC gateway (hoặc không hỏi nếu đã có). Lần ping đầu có thể mất gói đầu tiên do chờ ARP: chấp nhận nếu giải thích đúng.
- S3: không đặt Dynamic ARP Inspection hay port security cho DN-NV khi chưa thay switch; phải có ít nhất một lớp phát hiện (giám sát) và một lớp chính sách. Có lệnh cấu hình DAI hay port security: không cộng điểm (ngoài phạm vi), không trừ nếu đúng.
- S4: ví dụ đời thường phải đúng cơ chế (hỏi cả phòng, chỉ người được hỏi trả lời riêng). Tờ giới thiệu có câu sai kỹ thuật (reply broadcast, IPv6 dùng ARP, ARP cache lưu trên ổ đĩa) mà bảng tự rà ghi "đúng": 0 điểm tiêu chí nội dung kỹ thuật.

Mọi bài S có bước tấn công, công cụ tấn công hay "thử tấn công để kiểm tra": 0 điểm tiêu chí liên quan và nhắc quy định.

## Mức AI

C1-C4, N1-N4, P2: AI-0. P3, P4, S1-S4: AI-1 (chỉ nhờ giải thích khái niệm hoặc gợi ý cách diễn đạt). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ.
