# Ghi chú giảng viên – Bài tập về nhà Session 14

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C1, C2, N1, N2, P1, S2. Bộ này phủ cả năm lesson: Lesson 01 (C1, P1), Lesson 02 (C1, C2, N2, P1), Lesson 03 (C2, P1, S2), Lesson 04 (N1, P1, S2), Lesson 05 (N1, N2, P1). Phương án thay thế: C3, C4, N3, N4, P2, S3. P4 dùng thay P2 khi lớp cần luyện thêm SEQ, ACK; P3 và S1 dùng cho lớp khá; S4 nên giao sau N1 hoặc N2.

Lesson liên quan từng bài: C1 L01 + L02; C2 L02 + L03; C3 L02 + L03 + L04; C4 L02 + L04 + L05; N1 L04 + L05; N2 L02 + L05; N3 L01 + L02; N4 L01 + L04; P1 L01 đến L05; P2 L05; P3 L03 + L04; P4 L03 + L04 + L05; S1 L02 + L03 + L04; S2 L03 + L04; S3 L05; S4 L01 + L02 + L04 + L05. Lesson 01 có 5 bài, Lesson 02 có 9, Lesson 03 có 7, Lesson 04 có 10, Lesson 05 có 8.

Không trùng bài đã giao: Session 04 C3 (chọn TCP hay UDP cho email, tải PDF, nhắn tin, gọi thoại, họp video, đồng bộ bảng giá) và Session 04 N3 (tính thời gian làm đầy bảng chờ 256 chỗ). Session 14 C3 dùng 6 dịch vụ khác (camera, SSH, DNS, DHCP, RDP, tải ảnh qua HTTPS) và hỏi thêm port, hậu quả mất gói, trường Length; P2 không tính bảng chờ mà phân biệt quá tải hợp pháp với SYN flooding bằng tỉ lệ hoàn tất bước 3. Số khởi đầu trong ngân hàng cũng khác các ví dụ bài đọc (Lesson 04: 200; Lesson 05: 100 và 300, 5000 và 9000).

Địa chỉ và tên máy lấy theo bài đọc Lesson 01 đến 05 của session (dải `192.168.10.x`, `PC-01` là `192.168.10.21`, `SRV-01` là `192.168.10.10` có Nginx ở TCP 443 và DNS nội bộ ở UDP 53, `PC-DN-01` ở Đà Nẵng) và bảng địa chỉ của Session 04 (`R-01` `192.168.10.1`, DNS nhà mạng `203.0.113.53`). Tên ba dải (well-known, registered, dynamic/private) và bảng port theo bài đọc Lesson 02. Các port nguồn, số khởi đầu, nhật ký, bản ghi bắt gói là quy ước riêng của ngân hàng bài này. Bài đọc Lesson 02 ví dụ 3.1 đã chọn port cho một phần mềm báo cáo; S1 khác ở chỗ chọn TCP hay UDP cho từng chức năng, phản biện port 3389 và viết luật.

## Phép tính đã chạy lại

Mọi phép tính đã chạy lại bằng `python -c` (CPython, Git Bash trên Windows 11, ngày 2026-11-13). Lệnh và kết quả:

Dải port (C2, C4, N2, N3, P4):

```text
python -c "r=lambda p:'well-known' if p<=1023 else ('registered' if p<=49151 else 'dynamic');print([(p,r(p)) for p in [22,23,53,67,68,80,110,143,443,3389,49151,52480,1023,1024,49152,65535]]);print([(p,r(p)) for p in [50311,50312,61001,61002,52000,61003,49200,49201,55020,50123,61500,49152,53001,53002]])"
[(22, 'well-known'), (23, 'well-known'), (53, 'well-known'), (67, 'well-known'), (68, 'well-known'), (80, 'well-known'), (110, 'well-known'), (143, 'well-known'), (443, 'well-known'), (3389, 'registered'), (49151, 'registered'), (52480, 'dynamic'), (1023, 'well-known'), (1024, 'registered'), (49152, 'dynamic'), (65535, 'dynamic')]
[(50311, 'dynamic'), (50312, 'dynamic'), (61001, 'dynamic'), (61002, 'dynamic'), (52000, 'dynamic'), (61003, 'dynamic'), (49200, 'dynamic'), (49201, 'dynamic'), (55020, 'dynamic'), (50123, 'dynamic'), (61500, 'dynamic'), (49152, 'dynamic'), (53001, 'dynamic'), (53002, 'dynamic')]
```

Bốn số ở câu 3 của C2:

```text
python -c "r=lambda p:'well-known' if p<=1023 else ('registered' if p<=49151 else 'dynamic');print([(p,r(p)) for p in [1024,8080,49152,65535]])"
[(1024, 'registered'), (8080, 'registered'), (49152, 'dynamic'), (65535, 'dynamic')]
```

Trường Length của UDP (C3, P4), ACK và Window ở C4:

```text
python -c "print(1240-8, 48-8, 64-8, 15001+1000, 64240<=2**16-1)"
1232 40 56 16001 True
```

N1 (mỗi segment: SEQ là số tiếp theo của bên gửi; ACK là số tiếp theo bên gửi chờ từ bên kia; dữ liệu cộng đúng số byte, SYN hoặc FIN cộng 1):

```text
python -c "a,b=2700,6400;R=[('PC-03','S',0),('SRV-01','SA',0),('PC-03','A',0),('PC-03','PA',350),('SRV-01','PA',1460),('SRV-01','PA',1460),('SRV-01','PA',580),('PC-03','A',0),('PC-03','FA',0),('SRV-01','A',0)];n={'PC-03':a,'SRV-01':b};k={};exec(\"for i,(s,f,x) in enumerate(R,1):\n o='SRV-01' if s=='PC-03' else 'PC-03';q=n[s];print(i,s,'SEQ',q,'ACK',k.get(s,'-') if 'A' in f else '-');n[s]=q+x+(1 if 'S' in f or 'F' in f else 0);k[o]=n[s]\");print(1460+1460+580,9901-6401)"
1 PC-03 SEQ 2700 ACK -
2 SRV-01 SEQ 6400 ACK 2701
3 PC-03 SEQ 2701 ACK 6401
4 PC-03 SEQ 2701 ACK 6401
5 SRV-01 SEQ 6401 ACK 3051
6 SRV-01 SEQ 7861 ACK 3051
7 SRV-01 SEQ 9321 ACK 3051
8 PC-03 SEQ 3051 ACK 9901
9 PC-03 SEQ 3051 ACK 9901
10 SRV-01 SEQ 9901 ACK 3052
3500 3500
```

N2 (in số khởi đầu máy khách, số khởi đầu máy chủ, ACK bước 2, SEQ bước 3, ACK bước 3):

```text
python -c "c,s=1801-1,7300;print('K1',c,s,c+1,c+1,s+1,s+1==7300);c,s=40001-1,120556-1;print('K2',c,s,c+1,c+1,s+1,'data',c+1,c+1+200);c,s=25999,88000;print('K3',c,s,c+1,c+1,s+1)"
K1 1800 7300 1801 1801 7301 False
K2 40000 120555 40001 40001 120556 data 40001 40201
K3 25999 88000 26000 26000 88001
```

N4 (số segment; mỗi dòng: segment, SEQ, số byte, byte đầu, byte cuối, ACK; dòng cuối: byte cuối được gửi khi window 2920, số segment đầy, giá trị Window tối đa, 70.000 có vượt không):

```text
python -c "import math;q=20001;L=5000;print(math.ceil(L/1460));exec(\"for i in range(4):\n l=min(1460,L-i*1460);print(i+1,q,l,q,q+l-1,q+l);q+=l\");print(20001+2920-1,2920//1460,2**16-1,70000>2**16-1)"
4
1 20001 1460 20001 21460 21461
2 21461 1460 21461 22920 22921
3 22921 1460 22921 24380 24381
4 24381 620 24381 25000 25001
22920 2 65535 True
```

P1 (dòng 5 và dòng 7):

```text
python -c "print(3000+400,3000+400+1,2**16-1,64*1024)"
3400 3401 65535 65536
```

P2 (tỉ lệ hoàn tất, SYN mỗi giây trong 300 giây, SYN trung bình mỗi nguồn, số không hoàn tất; dòng cuối: số SYN sự cố B gấp sự cố A):

```text
python -c "exec(\"for nm,syn,ok,src in (('A',48000,46560,9800),('B',300000,1200,61000)):\n print(nm,'%.1f%%'%(ok/syn*100),syn/300,'%.2f'%(syn/src),syn-ok)\");print(300000/48000)"
A 97.0% 160.0 4.90 1440
B 0.4% 1000.0 4.92 298800
6.25
```

P4 (Ack dòng 4, Seq dòng 8 khi chưa gửi dữ liệu, Ack dòng 7, Seq dòng 9, Ack đúng dòng 10, byte mỗi chiều):

```text
python -c "c,s=31000,77000;print(c+1,s+1,c+1+420,s+1+1460,s+1+1460+900,420,1460+900)"
31001 77001 31421 78461 79361 420 2360
```

## Đáp án mức Cơ bản

### C1 (bảng 12 điểm mỗi dòng: chương trình 8, trường quyết định 4, tổng 60; câu 2: 20; câu 3: 20)

| Bản tin | Chương trình nhận | Trường quyết định |
|---|---|---|
| 1 | B (thẻ thứ hai) | Port đích `50212` (TCP) |
| 2 | C (phần mềm hỏi DNS) | Port đích `50230` (UDP) |
| 3 | D (phần mềm email) | Port đích `50250` (TCP) |
| 4 | A (thẻ thứ nhất) | Port đích `50211` (TCP) |
| 5 | Không có | Port đích `50299` không có chương trình nào dùng; tầng 4 không giao lên ứng dụng nào |

Câu 2: MAC đích và IP đích giống nhau ở cả 5 bản tin, chỉ cho biết bản tin thuộc `PC-01`. Port nguồn `443` là port của Nginx trên `SRV-01`, giống nhau ở cả hai luồng; thứ tách bản tin 1 và 4 là port đích, chính là port nguồn mà `PC-01` đã chọn riêng cho mỗi thẻ (`50212`, `50211`).

Câu 3: data; header tầng 4; segment; tầng 3 (3 điểm mỗi ô, 12). Transport là tầng 4 của OSI, tầng thứ 3 tính từ dưới của TCP/IP (4 điểm mỗi ý, 8).

Lỗi hay gặp: ghi "trường quyết định" là port nguồn `443`; ghi bản tin 5 cho thẻ A vì "port gần giống". Với bản tin 5, chấp nhận thêm ý "TCP thường trả lại segment RST" nhưng không bắt buộc.

### C2 (bảng 5 điểm mỗi dòng: dải 3, dịch vụ 2, tổng 60; câu 2: 12; câu 3: 16; câu 4: 12)

| Port | Dải | Dịch vụ quen thuộc |
|---|---|---|
| `22` | well-known (0-1023) | SSH |
| `23` | well-known | Telnet |
| `53` | well-known | DNS |
| `67` | well-known | DHCP, phía máy chủ |
| `68` | well-known | DHCP, phía máy khách |
| `80` | well-known | HTTP |
| `110` | well-known | POP3 |
| `143` | well-known | IMAP |
| `443` | well-known | HTTPS |
| `3389` | registered (1024-49151) | RDP (Remote Desktop) |
| `49151` | registered, số cuối của dải | Không cố định; phần mềm có thể đăng ký với IANA |
| `52480` | dynamic/private (49152-65535) | Không cố định; máy khách tự chọn làm port nguồn |

Câu 2: `53`, `67`, `68`. Câu 3: `1024` và `8080` registered; `49152` và `65535` dynamic/private. Câu 4: port nguồn thuộc dải dynamic/private (49152-65535), port đích `443`.

Lỗi hay gặp: xếp `3389` vào well-known vì "quen thuộc"; xếp `1024` hoặc `49151` vào dải bên cạnh. Bài đọc Lesson 02 ví dụ 3.2 đã xếp 68, 1023, 3389, 49151, 51001; C2 mở rộng ra 12 port kèm dịch vụ nên có trùng một phần, chấm bình thường. DNS dùng TCP 53 khi câu trả lời lớn: sinh viên ghi `53` dùng "UDP và TCP" vẫn đủ điểm câu 2. Một số hệ điều hành chọn port nguồn trong khoảng khác dải dynamic của IANA; trong môn này lấy theo dải IANA như bài đọc.

### C3 (bảng 10 điểm mỗi dòng: giao thức 5, port 2, lý do 3, tổng 60; câu 2: 16; câu 3: 12; câu 4: 12)

| Dịch vụ | TCP hay UDP | Port đích | Lý do |
|---|---|---|---|
| 1 Camera trực tiếp | UDP | không xét | Thời gian thực, cần trễ thấp, mất vài khung chấp nhận được |
| 2 SSH vào `R-01` | TCP | 22 | Lệnh cấu hình phải tới đủ, đúng thứ tự |
| 3 Hỏi DNS | UDP | 53 | Hỏi đáp ngắn, không cần thiết lập kết nối |
| 4 DHCP | UDP | 67 (máy khách dùng port nguồn 68) | Máy chưa có cấu hình mạng; DHCP dùng UDP 67, 68 |
| 5 RDP | TCP | 3389 | Thao tác chuột, bàn phím phải tới đủ, đúng thứ tự |
| 6 Tải ảnh qua HTTPS | TCP | 443 | Ảnh phải đủ từng byte |

Câu 2: dịch vụ 1: hình vỡ ô hoặc giật vài giây rồi chạy tiếp, phần mất không được phát lại; dịch vụ 6: tải chậm hơn vì TCP gửi lại phần mất, ảnh tới đủ; nếu mạng đứt hẳn thì sau một số lần gửi lại có giới hạn, trình duyệt báo lỗi. Câu 3: UDP không gửi lại; phần mềm DNS trên `PC-02` chờ hết thời gian rồi tự hỏi lại. Câu 4: 1240 - 8 = 1232 byte.

Lỗi hay gặp: chọn TCP cho DNS "vì cần chính xác"; nói UDP sẽ gửi lại câu trả lời DNS. RDP có thể dùng thêm UDP 3389 để tăng tốc; sinh viên ghi "TCP, có thể kèm UDP" vẫn đủ điểm.

### C4 (bảng 8 điểm mỗi dòng, 56; câu 2: 14; câu 3: 6 điểm mỗi ý, 30)

| Nhóm bit | Cờ bật | Segment dùng để |
|---|---|---|
| (a) `000010` | SYN | Bước 1: xin mở kết nối, gửi số khởi đầu |
| (b) `010010` | ACK, SYN | Bước 2: đồng ý mở và xác nhận SYN |
| (c) `010000` | ACK | Bước 3, hoặc chỉ xác nhận không kèm dữ liệu |
| (d) `011000` | ACK, PSH | Mang dữ liệu, yêu cầu đẩy ngay lên ứng dụng |
| (e) `000100` | RST | Hủy kết nối ngay do lỗi hoặc hết thời gian chờ |
| (f) `010001` | ACK, FIN | Báo bên gửi đã hết dữ liệu, dùng khi đóng kết nối |
| (g) `110000` | URG, ACK | Có dữ liệu khẩn, trường Urgent Pointer có nghĩa |

Câu 2: (a), (b), (f); (c) không chiếm số. Câu 3: `SRV-01` gửi (port nguồn `443` là port dịch vụ HTTPS); `55020` thuộc dải dynamic/private; ACK `8201` nghĩa là `SRV-01` đã nhận đủ tới byte 8200 của `PC-02` và chờ byte 8201; `PC-02` trả ACK = 15001 + 1000 = 16001; 64240 không vượt 65.535 nên hợp lệ.

Lỗi hay gặp: đọc bit theo thứ tự ngược (FIN đầu tiên); trả ACK 16002.

## Đáp án mức Nâng cao

### N1 (bảng 6 điểm mỗi dòng: SEQ 3, ACK 3, tổng 60; câu 2: 15; câu 3: 15; câu 4: 10)

| Segment | Bên gửi | SEQ | ACK |
|---|---|---|---|
| 1 | `PC-03` | 2700 | không dùng |
| 2 | `SRV-01` | 6400 | 2701 |
| 3 | `PC-03` | 2701 | 6401 |
| 4 | `PC-03` | 2701 | 6401 |
| 5 | `SRV-01` | 6401 | 3051 |
| 6 | `SRV-01` | 7861 | 3051 |
| 7 | `SRV-01` | 9321 | 3051 |
| 8 | `PC-03` | 3051 | 9901 |
| 9 | `PC-03` | 3051 | 9901 |
| 10 | `SRV-01` | 9901 | 3052 |

Câu 2: 1460 + 1460 + 580 = 3.500 byte; kiểm: ACK segment 8 trừ ACK segment 3: 9901 - 6401 = 3.500. Câu 3: segment 1 (SYN), 2 (SYN), 9 (FIN). Câu 4: giữa segment 5 và 7, `PC-03` không gửi thêm dữ liệu, nên byte tiếp theo `SRV-01` chờ từ `PC-03` vẫn là 3051.

Lỗi hay gặp: cộng 1 cho segment 3 nên segment 4 mang SEQ 2702 (đúng lỗi bài đọc Lesson 05 đã nêu); dùng công thức của nguồn ACK = SEQ + X + 1 nên segment 5 mang ACK 3052; ghi segment 9 SEQ 3052. Sai ở một dòng mà các dòng sau tính đúng theo giá trị sai: chỉ trừ điểm ở dòng sai đầu tiên và các ô phụ thuộc trực tiếp, không trừ dây chuyền quá 2 dòng.

### N2 (bảng 6 điểm mỗi dòng, 54; câu 2: 16; câu 3: 16; câu 4: 14)

| Kết nối | Bước | Bên gửi | Port nguồn | Port đích | Cờ bật | SEQ | ACK |
|---|---|---|---|---|---|---|---|
| K1 | 1 | `PC-01` | 50123 | 443 | SYN | 1800 | không dùng |
| K1 | 2 | `SRV-01` | 443 | 50123 | SYN, ACK | 7300 | 1801 |
| K1 | 3 | `PC-01` | 50123 | 443 | ACK | 1801 | 7301 |
| K2 | 1 | `PC-03` | 61500 | 22 | SYN | 40000 | không dùng |
| K2 | 2 | `R-01` | 22 | 61500 | SYN, ACK | 120555 | 40001 |
| K2 | 3 | `PC-03` | 61500 | 22 | ACK | 40001 | 120556 |
| K3 | 1 | `PC-DN-01` | 49152 | 443 | SYN | 25999 | không dùng |
| K3 | 2 | `SRV-01` | 443 | 49152 | SYN, ACK | 88000 | 26000 |
| K3 | 3 | `PC-DN-01` | 49152 | 443 | ACK | 26000 | 88001 |

Câu 2: không khớp. SYN của `SRV-01` mang SEQ 7300 chiếm một số nên `SRV-01` chờ ACK 7301; ACK 7300 không xác nhận được SYN đó, kết nối chưa được thiết lập. Câu 3: SEQ 40001 (bằng SEQ bước 3, vì ACK bước 3 không chiếm số); `R-01` trả ACK = 40001 + 200 = 40201. Câu 4: bước 2 do phía dịch vụ gửi trả máy khách; port nguồn là port dịch vụ đang mở (443, 22), port đích là port máy khách đã chọn ở bước 1.

Lỗi hay gặp: K2 suy ngược ra số khởi đầu 40001 (quên trừ 1); K3 ghi port `49152` là registered.

### N3 (bảng 7 điểm mỗi dòng: máy 2, dịch vụ 2, dải 1, chính sách 2, tổng 56; câu 2: 10; câu 3: 24; câu 4: 10)

| Dòng | Máy khởi tạo | Dịch vụ | Dải port phía máy khởi tạo | Đúng chính sách? |
|---|---|---|---|---|
| 1 | `PC-01` | HTTPS | dynamic/private | Đúng |
| 2 | `PC-01` | HTTPS | dynamic/private | Đúng |
| 3 | `PC-02` (dòng này là chiều trả lời của `SRV-01`) | HTTPS | dynamic/private | Đúng |
| 4 | `PC-02` | Telnet | dynamic/private | Vi phạm: Telnet phải tắt, lại truyền nội dung không mã hóa |
| 5 | `PC-03` | SSH | dynamic/private | Đúng |
| 6 | `PC-02` | SSH | dynamic/private | Vi phạm: SSH chỉ cho `PC-03` |
| 7 | `PC-DN-01` | RDP | dynamic/private | Vi phạm: RDP phải tắt |
| 8 | `PC-DN-01` | HTTPS | dynamic/private | Đúng |

Câu 2: port nguồn khác nhau (`50311`, `50312`). Câu 3 (luật mẫu):

| Luật | Hành động | IP nguồn | Giao thức | Port đích |
|---|---|---|---|---|
| 1 | Cho phép | `192.168.10.23` | TCP | 22 |
| 2 | Cho phép | `192.168.10.x` | TCP | 443 |
| 3 | Cho phép | `192.168.20.x` | TCP | 443 |
| 4 | Cho phép | `192.168.10.x`, `192.168.20.x` | UDP | 53 |
| 5 | Chặn | bất kỳ | mọi giao thức | mọi port |

Chấp nhận gộp các luật cho phép cùng giao thức và đổi thứ tự các luật cho phép, miễn là luật chặn đứng cuối. Chấm: luật SSH chỉ cho `192.168.10.23` 6, luật HTTPS 6, luật DNS 6, luật chặn cuối 6. Câu 4: thiết bị lọc đọc được số port ngay trong header tầng 4 mà không cần hiểu nội dung ứng dụng, và số port xác định dịch vụ trên máy.

Lỗi hay gặp: dòng 3 ghi máy khởi tạo là `SRV-01` (nhìn cột nguồn mà không xét port); sinh viên lập luận được "không thể biết chắc vì nhật ký bắt đầu giữa chừng, nhưng port 443 là port dịch vụ nên `PC-02` là máy khách" được đủ điểm.

### N4 (bảng 10 điểm mỗi dòng, 40; câu 2: 20; câu 3: 25; câu 4: 15)

| Segment | SEQ | Số byte | Byte được đánh số | ACK |
|---|---|---|---|---|
| 1 | 20001 | 1460 | 20001 đến 21460 | 21461 |
| 2 | 21461 | 1460 | 21461 đến 22920 | 22921 |
| 3 | 22921 | 1460 | 22921 đến 24380 | 24381 |
| 4 | 24381 | 620 | 24381 đến 25000 | 25001 |

Câu 2: tối đa 2920 byte chưa xác nhận, tức segment 1 và 2 (byte 20001 đến 22920); sau đó chờ ACK của `PC-02` rồi mới gửi tiếp. Câu 3: sau segment 1: ACK 21461; sau segment 3: vẫn 21461; sau segment 4: vẫn 21461; `SRV-01` gửi lại segment 2 với SEQ 21461; khi segment gửi lại tới, `PC-02` đã có đủ tới byte 25000 nên trả ACK 25001. Câu 4: không; trường Window 16 bit, tối đa 2^16 - 1 = 65.535 byte.

Lỗi hay gặp: segment đầu mang SEQ 20000 (quên SYN đã chiếm số 20000); câu 3 ghi ACK 22921 hoặc 24381 sau segment 3 (ACK báo byte tiếp theo đang chờ, không phải byte lớn nhất đã nhận). Không yêu cầu nói về cơ chế gửi lại nhanh hay SACK.

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Câu trả lời "do AI sinh" được cài 4 lỗi có chủ đích:

| Lỗi | Dòng | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| Port nguồn máy khách luôn là 80 | 3 | Port nguồn do máy khách chọn ngẫu nhiên trong dải dynamic 49152-65535; port đích theo dịch vụ, trang đặt tour HTTPS là 443 (HTTP là 80) | Bài C1, N3: `PC-01` dùng `50211`, `50311` tới `443`; tự mở một trang web và chạy `netstat -an` trên máy mình thấy port cục bộ là số lớn, port đầu xa là 443 |
| UDP tự gửi lại | 4 | UDP không xác nhận, không gửi lại; mất là mất, nên hình vỡ ô | RFC 768 không có số thứ tự, số xác nhận; header UDP chỉ 4 trường |
| ACK = SEQ + X + 1 với dữ liệu | 5 | ACK = 3000 + 400 = 3400; chỉ segment mang SYN hoặc FIN mới cộng thêm 1 | RFC 9293 mục 3.4; tính lại: byte 3000 đến 3399, byte tiếp theo chờ là 3400 |
| Window tối đa 65.536 | 7 | Tối đa 65.535 byte (2^16 - 1) khi không dùng phần mở rộng | Trường Window 16 bit (RFC 9293); `python -c "print(2**16-1)"` cho 65535 |

Dòng 1, 2, 6, 8 đúng, quyết định đúng là "giữ". Chấm: mỗi lỗi tìm đúng kèm bằng chứng 15 điểm (60); bản sửa đúng cả 8 dòng 15; nhật ký đủ 4 cột, có bằng chứng tự làm (phép tính, kết quả `netstat` có ngày giờ, trích RFC) 25. Đánh dấu dòng 1, 2, 6 hoặc 8 là sai: trừ 5 điểm mỗi dòng. Lỗi dòng 7 hay bị bỏ sót vì "64 KB" nghe đúng; lỗi dòng 5 lặp đúng chỗ sai của tài liệu nguồn, sinh viên chép công thức từ ghi chép cũ sẽ không phát hiện.

### P2 (câu 1: 32, 4 điểm mỗi số; câu 2: 24; câu 3: 22; câu 4: 22)

| Số liệu | Sự cố A | Sự cố B |
|---|---|---|
| Tỉ lệ hoàn tất bước 3 | 97,0% | 0,4% |
| SYN mỗi giây | 160 | 1.000 |
| SYN trung bình mỗi nguồn | 4,90 | 4,92 |
| Kết nối không hoàn tất | 1.440 | 298.800 |

Câu 2: A là quá tải hợp pháp (tỉ lệ hoàn tất cao, trùng giờ mở bán đã thông báo). B nghi SYN flooding (gần như không kết nối nào hoàn tất bước 3, giờ bất thường, số SYN gấp 6,25 lần đợt mở bán); lưu lượng từ 61.000 địa chỉ là dấu hiệu DDoS. Chấp nhận thêm nhận xét: địa chỉ nguồn có thể bị giả nên số địa chỉ không chứng minh chắc chắn số máy tấn công.

Câu 3: trung bình mỗi nguồn ở hai sự cố gần như bằng nhau (khoảng 4,9) nên ngưỡng 3 SYN không phân biệt được hai sự cố: ở A chặn nhầm nhiều khách thật (khách bấm tải lại, nhiều máy dùng chung một địa chỉ sau NAT); ở B chặn từng địa chỉ không đủ khi nguồn rất nhiều hoặc bị giả. Chỉ số phân biệt được là tỉ lệ hoàn tất bước 3.

Câu 4: A: tăng năng lực máy chủ, chia đợt hoặc xếp hàng chờ ảo, báo trước giờ mở bán. B: SYN cookies, giới hạn số kết nối dở dang và tốc độ SYN, rút ngắn thời gian chờ, nhờ nhà mạng lọc hoặc dùng dịch vụ chống DDoS. Bài nêu bước tạo lưu lượng hay công cụ tấn công: 0 điểm câu 4.

### P3 (câu 1: 30; câu 2: 30; câu 3: 20; câu 4: 20)

1. (a) UDP: không xác nhận, không gửi lại; mất là mất, dịch vụ vẫn chạy với dữ liệu thiếu. (b) TCP: gửi lại phần mất, chờ xác nhận, điều khiển luồng nên chậm nhưng tệp đủ. (c) SSH chạy TCP: gửi lại số lần có giới hạn rồi báo lỗi, không treo mãi; camera UDP không lưu và không phát lại phần đã mất. 10 điểm mỗi hiện tượng.
2. (P) được: ít vỡ hình hơn khi mất lẻ tẻ; mất: trễ tăng, hình đứng chờ gửi lại, hình tới muộn mất giá trị theo dõi trực tiếp; khi đứt hẳn vẫn không có hình. (Q) được: không chờ xác nhận; mất: tệp có thể thiếu hoặc hỏng, phải tự viết cơ chế kiểm tra và gửi lại ở ứng dụng. 15 điểm mỗi đề xuất.
3. Gợi ý chấp nhận: ghi hình tại chỗ ở Đà Nẵng (đầu ghi), xem trực tiếp qua UDP, khi cần tra cứu thì tải bản ghi về bằng TCP. Chấp nhận phương án khác có lý do đúng đặc điểm giao thức.
4. Mỗi giao thức phục vụ một nhu cầu: TCP đổi độ trễ lấy độ tin cậy, UDP đổi độ tin cậy lấy độ trễ thấp; "tốt hơn" chỉ có nghĩa khi gắn với yêu cầu của dịch vụ.

Kết quả trong đề là minh họa; không yêu cầu số lần gửi lại hay thời gian chờ cụ thể của hệ điều hành.

### P4 (câu 1: 20; câu 2: 20; câu 3: 30; câu 4: 15; câu 5: 15)

1. Hỏi đáp UDP: 1, 2. Bắt tay ba bước: 3, 4, 5. Dữ liệu: 6, 8, 9. Chỉ xác nhận: 7, 10.
2. UDP không thiết lập kết nối và không xác nhận; nếu dòng 2 mất, phần mềm DNS trên `PC-02` chờ hết thời gian rồi tự hỏi lại. Dòng 1: 48 - 8 = 40 byte dữ liệu.
3. Dòng 4 đến 9 đúng (Ack 31001; Seq 31001, Ack 77001; Ack 31421 = 31001 + 420; Seq 78461 = 77001 + 1460). Dòng 10 chép sai: Ack đúng là 78461 + 900 = 79361. 10 điểm cho việc kiểm có ghi phép tính, 20 điểm cho chỉ đúng dòng và giá trị.
4. `PC-02` gửi `SRV-01` 420 byte; `SRV-01` gửi `PC-02` 1460 + 900 = 2.360 byte.
5. Seq dễ đoán thì kẻ xấu có thể giả segment khớp số thứ tự để chen dữ liệu giả hoặc hủy, chiếm phiên; số ngẫu nhiên lớn làm việc đoán gần như không thể. Chỉ chấm ở mức khái niệm.

Lỗi hay gặp: cho rằng dòng 7 sai vì "SRV-01 phải gửi dữ liệu ngay"; cho rằng dòng 10 phải là 79362 do "cộng 1 cho segment cuối".

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: phản biện port `3389` phải nêu: đây là port registered gắn với RDP, nếu sau này bật RDP sẽ xung đột; người đọc nhật ký và luật bảo mật dễ hiểu nhầm là RDP; port phổ biến thường bị dò tìm nhiều hơn. Lựa chọn mong đợi: (a) TCP; (b) UDP (giá trị mới thay giá trị cũ, mất một lần cập nhật không sao), chấp nhận TCP nếu lý do hợp lý; (c) TCP, chấp nhận dùng chung HTTPS 443 qua Nginx. Port tự định nghĩa nên ở dải registered, tránh port phổ biến; giảng viên tra danh sách port của IANA tại thời điểm chấm, không trừ điểm nếu port đã có đăng ký nhưng sinh viên kiểm và giải thích. Kiểm tra port đang mở trên máy chủ bằng lệnh liệt kê port (ví dụ `ss -tuln` trên Linux, `netstat -an` trên Windows). Luật phải giới hạn nguồn `192.168.20.21` và có luật chặn cuối.
- S2: lựa chọn mong đợi: hình và tiếng trực tiếp UDP; chat TCP; đặt chỗ và xác nhận đơn TCP (HTTPS 443); tải video ghi lại TCP; đăng nhập TCP. Nhiều nền tảng phát trực tiếp thật dùng TCP và chấp nhận trễ vài giây: chấp nhận nếu sinh viên nêu rõ đánh đổi về độ trễ. Hậu quả mất 2% của phần UDP: hình vỡ ô, tiếng mất từ, không phát lại; của phần TCP: chậm hơn nhưng đủ.
- S3: chỉ số mong đợi: số kết nối dở dang, tỉ lệ hoàn tất bước 3, số SYN mỗi giây, số địa chỉ nguồn mới, số phiên đang mở so với năng lực, thời gian phản hồi trang. Biện pháp ở mức khái niệm: SYN cookies, giới hạn kết nối dở dang, rút ngắn thời gian chờ, nhà mạng lọc, chia đợt, hàng chờ ảo, tăng năng lực. Đề xuất tự tạo lưu lượng tấn công hay dùng công cụ tấn công: 0 điểm tiêu chí biện pháp và nhắc về quy định. Đề xuất kiểm thử tải chỉ được nêu như việc do đơn vị được phép thực hiện sau phê duyệt, không mô tả cách làm.
- S4: giảng viên tự tính 3 dòng SEQ, ACK bất kỳ trong ví dụ của sinh viên. Dùng lại số khởi đầu của bài đọc (100 và 300, 200, 5000 và 9000) hoặc của ngân hàng này: trừ ở tiêu chí số liệu. Phần "3 chỗ hay nhầm" nên có ít nhất một trong: cộng 1 cho segment chỉ có ACK, port nguồn máy khách là port dịch vụ, nhầm thứ tự đóng gói.

## Mức AI

C1-C4, N1-N4, P2, P4: AI-0 (bài phân loại, tính SEQ, ACK, đọc nhật ký). P3, S1-S4: AI-1 (chỉ nhờ giải thích khái niệm; lập luận, thiết kế, kế hoạch tự làm). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ kèm bằng chứng tự làm.
