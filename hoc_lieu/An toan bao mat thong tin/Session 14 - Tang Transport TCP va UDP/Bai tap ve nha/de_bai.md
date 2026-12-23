# Bài tập về nhà – Session 14: Tầng Transport, TCP và UDP

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: công ty du lịch Sao Biển có văn phòng Hà Nội (dải `192.168.10.x`, switch `SW-01`, router `R-01`) và chi nhánh Đà Nẵng (dải `192.168.20.x`, switch `SW-02`, router `R-02`). Minh là nhân viên hỗ trợ IT, chị Hạnh là quản trị hệ thống, chị Lan là nhân viên kinh doanh. Bảng địa chỉ dùng chung cho mọi bài:

| Thiết bị | Địa chỉ IP | Ghi chú |
|---|---|---|
| `PC-01` | `192.168.10.21` | Máy của chị Lan |
| `PC-02` | `192.168.10.22` | Máy phòng kinh doanh |
| `PC-03` | `192.168.10.23` | Máy của Minh, phòng IT |
| `SRV-01` | `192.168.10.10` | Nginx phục vụ trang `tour.saobien.example` ở TCP 443; DNS nội bộ ở UDP 53 |
| `R-01`, cổng phía LAN Hà Nội | `192.168.10.1` | Router Hà Nội |
| `PC-DN-01` | `192.168.20.21` | Máy ở chi nhánh Đà Nẵng |

Máy chủ DNS của nhà mạng: `203.0.113.53`.

Quy ước dùng trong mọi bài, trừ khi đề ghi khác:

- Số thứ tự khởi đầu (initial sequence number) thật là số ngẫu nhiên, khó đoán; các bài chọn số dễ tính.
- 6 cờ TCP viết thành 6 bit theo thứ tự URG, ACK, PSH, RST, SYN, FIN; 1 là bật, 0 là tắt.
- MSS trên Ethernet là 1460 byte. Số thứ tự, số xác nhận viết dạng số tuyệt đối.
- Nhật ký kết nối, bản ghi bắt gói, header trong các bài là số liệu minh họa, không chép từ thiết bị thật.
- Không xét đóng kết nối 4 bước chi tiết, window scaling, SACK, điều khiển tắc nghẽn (congestion control).

Mọi bài về SYN flooding, DoS, DDoS chỉ yêu cầu nhận biết, phân tích và phòng ngừa. Không bài nào yêu cầu thực hiện tấn công, tạo lưu lượng giả, cài hay chạy công cụ tấn công, kể cả trên mạng hay máy của mình.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Tầng 4 của PC-01 giao bản tin cho ai

Mức AI: AI-0.

Trên `PC-01` có 4 chương trình đang dùng mạng: (A) thẻ trình duyệt thứ nhất, port nguồn `50211` tới `SRV-01` port `443`; (B) thẻ trình duyệt thứ hai, port nguồn `50212` tới `SRV-01` port `443`; (C) phần mềm hỏi DNS, port nguồn `50230` tới `203.0.113.53` port `53` (UDP); (D) phần mềm email (IMAP), port nguồn `50250` tới máy chủ thư `198.51.100.25` port `143`. Năm bản tin tới `PC-01`, đều mang MAC của `PC-01` và IP đích `192.168.10.21`:

| Bản tin | Giao thức tầng 4 | Port nguồn | Port đích |
|---|---|---|---|
| 1 | TCP | 443 | 50212 |
| 2 | UDP | 53 | 50230 |
| 3 | TCP | 143 | 50250 |
| 4 | TCP | 443 | 50211 |
| 5 | TCP | 443 | 50299 |

Đầu vào: 4 chương trình và 5 bản tin trên.
Đầu ra: (1) bảng 5 dòng ghi chương trình nhận (A, B, C, D hoặc "không có") và trường quyết định; (2) 2 câu: vì sao MAC đích, IP đích không chọn được chương trình, và vì sao bản tin 1 và 4 cùng port nguồn `443` vẫn tới hai thẻ khác nhau; (3) điền chỗ trống: "Khi gửi, tầng 4 nhận ... từ tầng 5 trở lên, thêm ... thành ... rồi đưa xuống tầng ..."; tầng Transport là tầng mấy của OSI, tầng thứ mấy tính từ dưới của TCP/IP.

| Bản tin | Chương trình nhận | Trường quyết định |
|---|---|---|
| 1 | (?) | (?) |

### C2. Port thuộc dải nào, dịch vụ gì

Mức AI: AI-0.

Chị Hạnh đang viết luật bảo mật theo số port cho văn phòng Hà Nội và đưa Minh 12 số port lấy từ nhật ký: `22`, `23`, `53`, `67`, `68`, `80`, `110`, `143`, `443`, `3389`, `49151`, `52480`. Chị muốn biết mỗi port thuộc dải nào theo cách chia của IANA và thường gắn với dịch vụ nào.

Đầu vào: 12 số port trên; ba dải well-known, registered, dynamic/private.
Đầu ra: (1) bảng 12 dòng ghi dải (kèm khoảng số của dải) và dịch vụ quen thuộc; port không gắn dịch vụ cố định thì ghi "không cố định" và nói ai thường dùng nó; (2) chọn 3 port trong danh sách mà dịch vụ chủ yếu dùng UDP; (3) xếp 4 số `1024`, `8080`, `49152`, `65535` vào dải; (4) khi `PC-02` mở trang `https://tour.saobien.example`, port nguồn thuộc dải nào, port đích là bao nhiêu.

| Port | Dải | Dịch vụ quen thuộc |
|---|---|---|
| `22` | (?) | (?) |

### C3. TCP hay UDP cho sáu dịch vụ

Mức AI: AI-0.

Sao Biển có 6 dịch vụ cần chọn giao thức tầng Transport: (1) camera quầy Đà Nẵng phát hình trực tiếp về Hà Nội, cần thấy ngay, mất vài khung hình chấp nhận được; (2) Minh dùng SSH vào `R-01` gõ lệnh cấu hình; (3) `PC-02` hỏi DNS địa chỉ một tên miền, hỏi ngắn, đáp ngắn; (4) laptop mới của chị Lan xin cấu hình mạng bằng DHCP; (5) chị Hạnh dùng Remote Desktop (RDP) điều khiển `PC-DN-01`; (6) khách tải ảnh hộ chiếu lên trang đặt tour qua HTTPS.

Đầu vào: 6 dịch vụ trên.
Đầu ra: (1) bảng 6 dòng ghi TCP hoặc UDP, port đích quen thuộc (dịch vụ 1 ghi "không xét"), lý do không quá 15 từ; (2) với dịch vụ 1 và 6: khi một phần dữ liệu mất trên đường, người dùng thấy gì; (3) ở dịch vụ 3, nếu câu trả lời bị mất, UDP có gửi lại không, ai phải hỏi lại; (4) một datagram của camera có trường Length bằng 1240: phần dữ liệu dài bao nhiêu byte.

| Dịch vụ | TCP hay UDP | Port đích | Lý do |
|---|---|---|---|
| 1 | (?) | không xét | (?) |

### C4. Đọc cờ và header TCP

Mức AI: AI-0.

Minh chép 7 nhóm bit cờ (thứ tự URG, ACK, PSH, RST, SYN, FIN) từ các segment giữa `PC-02` và `SRV-01`: (a) `000010`; (b) `010010`; (c) `010000`; (d) `011000`; (e) `000100`; (f) `010001`; (g) `110000`. Segment (a), (b), (c), (f) không mang dữ liệu. Minh chép thêm header của một segment khác trong cùng kết nối, mang 1000 byte dữ liệu: Source Port `443`, Destination Port `55020`, Sequence Number `15001`, Acknowledgment Number `8201`, cờ `011000`, Window `64240`.

Đầu vào: 7 nhóm bit và header trên.
Đầu ra: (1) bảng 7 dòng ghi cờ bật và việc segment đó làm, không quá 15 từ; (2) trong (a), (b), (c), (f), segment nào chiếm một số thứ tự dù không mang dữ liệu; (3) với header đã cho: máy nào gửi segment, port `55020` thuộc dải nào, ACK `8201` nghĩa là gì, bên nhận trả ACK bằng bao nhiêu khi nhận đủ segment này, giá trị Window có vượt mức tối đa khi không dùng phần mở rộng không.

| Nhóm bit | Cờ bật | Segment dùng để |
|---|---|---|
| (a) `000010` | (?) | (?) |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Theo SEQ và ACK suốt một phiên

Mức AI: AI-0.

`PC-03` (port nguồn `52310`) mở trang đặt tour trên `SRV-01` port `443`. `PC-03` chọn số khởi đầu 2700, `SRV-01` chọn 6400. Phiên gồm 10 segment theo đúng thứ tự:

| Segment | Bên gửi | Cờ bật | Số byte dữ liệu |
|---|---|---|---|
| 1 | `PC-03` | SYN | 0 |
| 2 | `SRV-01` | SYN, ACK | 0 |
| 3 | `PC-03` | ACK | 0 |
| 4 | `PC-03` | PSH, ACK | 350 |
| 5 | `SRV-01` | PSH, ACK | 1460 |
| 6 | `SRV-01` | PSH, ACK | 1460 |
| 7 | `SRV-01` | PSH, ACK | 580 |
| 8 | `PC-03` | ACK | 0 |
| 9 | `PC-03` | FIN, ACK | 0 |
| 10 | `SRV-01` | ACK | 0 |

Đầu vào: số khởi đầu và bảng 10 segment.
Đầu ra: (1) bảng 10 dòng ghi SEQ và ACK (segment 1 ghi ACK "không dùng"); (2) tổng số byte `SRV-01` đã gửi, kiểm lại bằng hiệu của hai giá trị ACK do `PC-03` gửi; (3) liệt kê các segment không mang dữ liệu nhưng chiếm một số thứ tự; (4) 1 câu: vì sao segment 5, 6, 7 mang cùng một giá trị ACK.

| Segment | SEQ | ACK |
|---|---|---|
| 1 | (?) | không dùng |

### N2. Điền bảng bắt tay ba bước

Mức AI: AI-0.

Chị Hạnh lọc được ba kết nối TCP vừa mở (minh họa), mỗi kết nối chỉ còn vài giá trị đọc được. K1: `PC-01` port `50123` tới `SRV-01` port `443`. K2: `PC-03` port `61500` tới `R-01` port `22`. K3: `PC-DN-01` port `49152` tới `SRV-01` port `443`.

| Kết nối | Bước | Bên gửi | Port nguồn | Port đích | Cờ bật | SEQ | ACK |
|---|---|---|---|---|---|---|---|
| K1 | 1 | (?) | (?) | (?) | (?) | (?) | không dùng |
| K1 | 2 | (?) | (?) | (?) | (?) | 7300 | 1801 |
| K1 | 3 | (?) | (?) | (?) | (?) | (?) | (?) |
| K2 | 1 | (?) | (?) | (?) | (?) | (?) | không dùng |
| K2 | 2 | (?) | (?) | (?) | (?) | (?) | (?) |
| K2 | 3 | (?) | (?) | (?) | (?) | 40001 | 120556 |
| K3 | 1 | (?) | (?) | (?) | (?) | 25999 | không dùng |
| K3 | 2 | (?) | (?) | (?) | (?) | 88000 | (?) |
| K3 | 3 | (?) | (?) | (?) | (?) | (?) | (?) |

Đầu vào: ba kết nối và bảng trên.
Đầu ra: (1) bảng 9 dòng điền đủ mọi ô "(?)"; (2) ở K1, `SRV-01` nhận segment bước 3 mang ACK 7300: có khớp không, vì sao; (3) ở K2, dữ liệu đầu tiên `PC-03` gửi dài 200 byte: SEQ của nó và ACK `R-01` trả; (4) 1 câu: vì sao ở bước 2 của cả ba kết nối, port nguồn là port của dịch vụ.

### N3. Đọc nhật ký kết nối tới SRV-01

Mức AI: AI-0.

Chính sách của chị Hạnh cho `SRV-01`: HTTPS (TCP 443) và DNS nội bộ (UDP 53) cho mọi máy trong `192.168.10.x` và `192.168.20.x`; SSH (TCP 22) chỉ cho `PC-03`; mọi dịch vụ khác phải tắt. Nhật ký trên `SRV-01` (minh họa) ghi 8 dòng, mỗi dòng là segment đầu tiên Minh thấy của một luồng:

| Dòng | Nguồn | Đích | Giao thức |
|---|---|---|---|
| 1 | `192.168.10.21:50311` | `192.168.10.10:443` | TCP |
| 2 | `192.168.10.21:50312` | `192.168.10.10:443` | TCP |
| 3 | `192.168.10.10:443` | `192.168.10.22:61001` | TCP |
| 4 | `192.168.10.22:61002` | `192.168.10.10:23` | TCP |
| 5 | `192.168.10.23:52000` | `192.168.10.10:22` | TCP |
| 6 | `192.168.10.22:61003` | `192.168.10.10:22` | TCP |
| 7 | `192.168.20.21:49200` | `192.168.10.10:3389` | TCP |
| 8 | `192.168.20.21:49201` | `192.168.10.10:443` | TCP |

Đầu vào: chính sách và nhật ký trên.
Đầu ra: (1) bảng 8 dòng; (2) 1 câu: dòng 1 và 2 cùng máy, cùng dịch vụ, tầng 4 phân biệt hai luồng nhờ gì; (3) bảng luật theo số port cho `SRV-01` đúng chính sách, xét từ trên xuống (cột: luật, hành động, IP nguồn, giao thức, port đích); (4) 1 câu: vì sao luật bảo mật thường viết theo số port.

| Dòng | Máy khởi tạo | Dịch vụ | Dải của port phía máy khởi tạo | Đúng chính sách? |
|---|---|---|---|---|
| 1 | (?) | (?) | (?) | (?) |

### N4. Tải lịch trình 5.000 byte từ SRV-01

Mức AI: AI-0.

Kết nối giữa `PC-02` và `SRV-01` đã mở, `SRV-01` chọn số khởi đầu 20000 và chưa gửi byte dữ liệu nào. Nginx giao cho tầng 4 của `SRV-01` một tệp lịch trình tour dài 5.000 byte để gửi cho `PC-02`; tầng 4 chia tệp theo MSS.

Đầu vào: số khởi đầu, độ dài tệp, MSS.
Đầu ra: (1) bảng các segment: SEQ, số byte, byte được đánh số (từ ... đến ...), ACK `PC-02` trả; (2) `PC-02` báo window 2920 byte; bỏ qua các cơ chế khác, `SRV-01` được gửi tối đa bao nhiêu byte chưa được xác nhận, gồm những segment nào, rồi phải chờ gì; (3) xét riêng, window đủ lớn: segment 2 mất, segment 1, 3, 4 tới nơi và `PC-02` giữ lại các segment tới sớm; ghi ACK `PC-02` gửi sau mỗi segment tới, SEQ của segment `SRV-01` gửi lại, ACK sau khi segment gửi lại tới; (4) `PC-02` muốn báo window 70.000 byte khi không dùng phần mở rộng: được không, vì sao.

| Segment | SEQ | Số byte | Byte được đánh số | ACK |
|---|---|---|---|---|
| 1 | (?) | (?) | (?) | (?) |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện câu trả lời của AI về TCP và UDP

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Minh hỏi một trợ lý AI "tóm tắt tầng Transport, TCP và UDP" và nhận câu trả lời sau:

```text
1. Tầng Transport là tầng 4 của OSI, tương ứng tầng thứ 3 tính từ dưới lên của TCP/IP.
2. Port do IANA quản lý, chia ba dải: 0-1023, 1024-49151, 49152-65535.
3. Khi PC-01 mở trang đặt tour, port nguồn của máy khách luôn là 80; port đích là một port ngẫu nhiên do SRV-01 chọn.
4. UDP phát hiện datagram bị mất và tự gửi lại, nên cuộc gọi video ít khi vỡ hình.
5. A gửi SEQ = 3000 kèm 400 byte dữ liệu thì B trả ACK = SEQ + X + 1 = 3401.
6. Ở bước 2 của bắt tay ba bước, B trả SYN + ACK với ACK bằng SEQ của A cộng 1, vì SYN chiếm một số thứ tự.
7. Window size tối đa là 64 KB, tức 65.536 byte, khi không dùng phần mở rộng.
8. Số thứ tự khởi đầu được chọn ngẫu nhiên để khó đoán.
```

Đầu vào: câu trả lời trên và bảng địa chỉ chung.
Đầu ra: (1) chỉ ra mọi dòng sai, mỗi dòng kèm bằng chứng (dẫn chiếu RFC 9293, RFC 768, danh sách port của IANA, hoặc ví dụ Sao Biển tự lập có phép tính); (2) bản đã sửa; (3) bảng nhật ký đủ 8 dòng.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lý do | Bằng chứng |
|---|---|---|---|

### P2. SYN flooding hay quá tải hợp pháp

Mức AI: AI-0.

Trang đặt tour trên `SRV-01` chậm hẳn trong hai lần, mỗi lần Minh ghi số liệu của 5 phút (minh họa):

| Số liệu trong 5 phút | Sự cố A: 20:00 thứ Bảy, mở bán tour hè | Sự cố B: 02:00 thứ Ba |
|---|---|---|
| Số segment SYN `SRV-01` nhận | 48.000 | 300.000 |
| Số kết nối hoàn tất bước 3 | 46.560 | 1.200 |
| Số địa chỉ nguồn khác nhau | 9.800 | 61.000 |

Minh đề xuất: "Chặn mọi địa chỉ gửi quá 3 SYN trong 5 phút".

Đầu vào: bảng số liệu và đề xuất trên.
Đầu ra: (1) bảng tính cho mỗi sự cố: tỉ lệ hoàn tất bước 3 (%, một chữ số thập phân), số SYN mỗi giây, số SYN trung bình mỗi địa chỉ nguồn (hai chữ số thập phân), số kết nối không hoàn tất; (2) mỗi sự cố là quá tải hợp pháp hay nghi SYN flooding, kèm 2 dấu hiệu; nếu là tấn công thì là DoS hay DDoS; (3) đánh giá đề xuất của Minh với cả hai sự cố; (4) 2 biện pháp phòng ngừa cho mỗi sự cố, mức khái niệm.

### P3. Mưa bão: UDP và TCP phản ứng khác nhau

Mức AI: AI-1.

Chiều mưa bão, đường truyền Hà Nội – Đà Nẵng chập chờn 15 phút, trong đó đứt hẳn 4 phút. Minh ghi lại (minh họa): (a) hình camera quầy Đà Nẵng (UDP) vỡ ô vài giây rồi chạy tiếp; (b) chị Lan tải tệp lịch trình 20 MB từ `SRV-01` qua HTTPS mất thời gian gấp 3 lần mọi ngày, tệp mở được bình thường; (c) trong 4 phút đứt, phiên SSH của Minh tới `R-02` báo mất kết nối; camera đen màn hình, khi có mạng lại thì hiện hình mới, không phát lại 4 phút đã mất. Minh đề xuất: (P) chuyển camera sang TCP để hết vỡ hình; (Q) chuyển việc tải tệp sang UDP cho nhanh.

Đầu vào: ba hiện tượng và hai đề xuất trên.
Đầu ra: (1) bảng giải thích từng hiện tượng bằng đặc điểm của giao thức; (2) phản biện (P) và (Q): được gì, mất gì; (3) nếu công ty cần giữ đủ hình camera để tra cứu sau, bạn đề xuất cách nào, giao thức nào cho từng phần; (4) 2 câu: vì sao câu "TCP tốt hơn UDP" là phát biểu sai.

| Hiện tượng | Giao thức | Đặc điểm giải thích |
|---|---|---|
| (a) | (?) | (?) |

### P4. Đọc bản ghi bắt gói của PC-02

Mức AI: AI-0.

Minh chép tay bản ghi bắt gói trên `PC-02` (minh họa) vào báo cáo và nghi đã chép sai một con số:

```text
Dòng  Nguồn                Đích                 Giao thức  Thông tin
1     192.168.10.22:53001  192.168.10.10:53     UDP        Length=48, hỏi địa chỉ tour.saobien.example
2     192.168.10.10:53     192.168.10.22:53001  UDP        Length=64, trả lời 192.168.10.10
3     192.168.10.22:53002  192.168.10.10:443    TCP        [SYN] Seq=31000
4     192.168.10.10:443    192.168.10.22:53002  TCP        [SYN, ACK] Seq=77000 Ack=31001
5     192.168.10.22:53002  192.168.10.10:443    TCP        [ACK] Seq=31001 Ack=77001
6     192.168.10.22:53002  192.168.10.10:443    TCP        [PSH, ACK] Seq=31001 Ack=77001 Len=420
7     192.168.10.10:443    192.168.10.22:53002  TCP        [ACK] Seq=77001 Ack=31421
8     192.168.10.10:443    192.168.10.22:53002  TCP        [PSH, ACK] Seq=77001 Ack=31421 Len=1460
9     192.168.10.10:443    192.168.10.22:53002  TCP        [PSH, ACK] Seq=78461 Ack=31421 Len=900
10    192.168.10.22:53002  192.168.10.10:443    TCP        [ACK] Seq=31421 Ack=79362
```

Đầu vào: bản ghi trên.
Đầu ra: (1) xếp 10 dòng vào nhóm: hỏi đáp UDP, bắt tay ba bước, dữ liệu, chỉ xác nhận; (2) vì sao dòng 1, 2 không có bắt tay và xác nhận; nếu dòng 2 mất thì ai xử lý; dòng 1 mang bao nhiêu byte dữ liệu; (3) kiểm Seq, Ack từ dòng 4 đến 10, chỉ ra dòng chép sai và giá trị đúng; (4) tổng byte dữ liệu mỗi chiều của kết nối TCP; (5) 2 câu: vì sao trong thực tế Seq khởi đầu phải là số ngẫu nhiên khó đoán.

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Chọn port cho phần mềm đồng bộ đơn đặt tour

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; lựa chọn và lý do tự làm).

Sao Biển thuê viết phần mềm nội bộ SB-Sync chạy trên `SRV-01`, phục vụ `PC-DN-01` ở Đà Nẵng với ba chức năng: (a) gửi đơn đặt tour, phải đủ từng byte; (b) bảng hiển thị số khách đang chờ ở quầy, cập nhật mỗi giây, giá trị mới thay giá trị cũ; (c) tải tệp hợp đồng. Lập trình viên đề xuất cho chức năng (a) dùng port `3389` "vì `SRV-01` đang không bật Remote Desktop".

Đầu vào: ba chức năng và đề xuất trên; ba dải port.
Đầu ra: (1) phản biện đề xuất port `3389`; (2) bảng port: chức năng, TCP hay UDP, port đích chọn, dải, lý do; (3) bảng luật theo số port cho đúng ba chức năng, chỉ cho `192.168.20.21`; (4) cách kiểm tra port đã chọn không trùng dịch vụ khác trên `SRV-01` và trong danh sách của IANA.

Tiêu chí: port đúng dải và tránh port phổ biến; chọn TCP hay UDP có lý do gắn với yêu cầu từng chức năng; luật đủ, không mở thừa; có cách kiểm chứng làm được.

### S2. Thiết kế tầng Transport cho dịch vụ tour ảo trực tiếp

Mức AI: AI-1.

Sao Biển muốn mở dịch vụ "tour ảo trực tiếp": hướng dẫn viên ở Hạ Long phát hình và tiếng trực tiếp; khách xem trên điện thoại, gõ câu hỏi vào khung chat; khách bấm đặt chỗ và xác nhận đơn ngay trong buổi; hôm sau khách tải video ghi lại cả buổi.

Đầu vào: mô tả dịch vụ trên.
Đầu ra: (1) bảng tối thiểu 5 thành phần: thành phần, TCP hay UDP, lý do, khi mất 2% dữ liệu người dùng thấy gì, khi mạng đứt 30 giây người dùng thấy gì; (2) 3 câu giải thích cho giám đốc vì sao không dùng một giao thức cho mọi thành phần; (3) một rủi ro của thành phần dùng UDP và một rủi ro của thành phần dùng TCP, mỗi rủi ro một cách giảm nhẹ.

Tiêu chí: mỗi lựa chọn gắn với yêu cầu thời gian thực hay tin cậy; mô tả hậu quả mất gói đúng đặc điểm giao thức; giải thích cho giám đốc dễ hiểu, không thuật ngữ thừa; rủi ro và cách giảm nhẹ hợp lý.

### S3. Kế hoạch phòng ngừa cho đợt mở bán tour Tết

Mức AI: AI-1.

Đợt mở bán tour Tết dự kiến đông gấp đôi đợt hè. Chị Hạnh muốn có kế hoạch một trang để trang đặt tour trên `SRV-01` không ngừng phục vụ, dù do khách thật dồn đến hay do SYN flooding.

Đầu vào: kiến thức về bắt tay ba bước, hàng chờ kết nối dở dang, quá tải hợp pháp, SYN flooding, DoS, DDoS; số liệu bài P2 nếu cần.
Đầu ra: (1) bảng chỉ số theo dõi (tối thiểu 4) kèm ngưỡng cảnh báo tự đặt có lý do; (2) bảng phân biệt quá tải hợp pháp và SYN flooding hay DDoS: dấu hiệu, hướng xử lý; (3) biện pháp chuẩn bị trước đợt bán, cả kỹ thuật và tổ chức; (4) quy trình khi có cảnh báo: ai phát hiện, báo ai, ai quyết định, liên hệ nhà mạng khi nào.

Tiêu chí: chỉ số đo được và gắn với bước 3 của bắt tay; phân biệt đúng hai loại sự cố; biện pháp đúng mức khái niệm, không làm hại khách thật; quy trình rõ người, rõ việc. Không đề xuất tự tạo lưu lượng tấn công hay dùng công cụ tấn công để "thử".

### S4. Tờ minh họa "một segment mang gì" cho nhân viên mới

Mức AI: AI-1.

Phòng kinh doanh có 3 nhân viên mới hay hỏi "tầng 4 làm gì". Chị Hạnh nhờ Minh làm một tờ minh họa một trang.

Đầu vào: phiên `PC-02` mở trang đặt tour trên `SRV-01`.
Đầu ra: (1) sơ đồ đóng gói ở `PC-02` và tháo gói ở `SRV-01`, ghi rõ data, segment, packet, frame và thông tin tầng 4 thêm vào (port nguồn, port đích); (2) ví dụ tự đặt: hai số khởi đầu tự chọn (không dùng số trong bài đọc và trong ngân hàng bài này), bảng bắt tay ba bước và 2 segment dữ liệu hai chiều với số byte tự chọn, đủ cột cờ, SEQ, ACK; (3) mục "3 chỗ hay nhầm" kèm cách nhớ.

Tiêu chí: đúng thứ tự đóng gói và tháo gói; số SEQ, ACK tính đúng; port đúng dải và đúng chiều; người không chuyên đọc hiểu được.
