# Ghi chú giảng viên – Bài tập về nhà Session 06

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C1, C4, N1, N3, P1, S2. Bộ này phủ cả bốn lesson: Lesson 01 (C1, P1), Lesson 02 (C4, P1), Lesson 03 (N1, P1, S2), Lesson 04 (N3, S2). Phương án thay thế: C2, C3, N2, N4, P2, S3 (Lesson 01: C3, N4; Lesson 02: C2, S3; Lesson 03: N2, P2; Lesson 04: N2, N4, P2). P3 có thể thay P1 ở lớp đã giao P1 năm trước, nhưng mỗi đợt giao phải có ít nhất một bài mức AI-2 hoặc ghi rõ lý do không giao.

Hai bài tập của tài liệu nguồn có mặt trong ngân hàng dưới dạng đổi số, giữ ý: "tính số host tối đa cho /25, /30, /19, /22, /16" thành C1 (/26, /29, /21, /23, /17, /24); "192.168.15.123/22 tính 4 giá trị" thành N1 (ba địa chỉ mới). Số của nguồn để làm ví dụ mẫu khi chữa bài: /25 126, /30 2, /19 8190, /22 1022, /16 65534; `192.168.15.123/22` có mạng gốc `192.168.12.0`, 1022 host, khả dụng `192.168.12.1` đến `192.168.15.254`, broadcast `192.168.15.255`.

Bài nào cũng phải có các bước làm tay (đổi nhị phân, AND, cộng trừ 1). Kết quả đúng mà không có bước (chỉ dán kết quả `ipaddress`): tối đa 30% điểm của phần đó.

Bài không dạy VLSM, CIDR, định tuyến (Session 07-08). N2, P2, S2 chỉ chia mạng con cùng kích thước; N4 chỉ chọn kích thước cho từng nhóm, không cấp dải trong một khối chung. Bài làm tự đi sang VLSM ở S2 (mỗi nhóm một kích thước khác nhau): trừ ở tiêu chí "số bit mượn và prefix đúng" vì sai yêu cầu đề.

## Phép tính đã chạy lại

Mọi số trong đề và đáp án đã chạy lại bằng `python -c` với module `ipaddress` (CPython 3.14.0, Windows 11, ngày 2026-11-13). Các lệnh đã chạy:

```text
python -c "print([(p, 32-p, 2**(32-p), 2**(32-p)-2) for p in [26,29,21,23,17,24]])"
python -c "print([2**(32-p)-2 for p in [25,30,19,22,16]])"
python -c "import ipaddress as I; [print(p, I.ip_network('0.0.0.0/%d' % p).netmask) for p in [24,26,22,28,30,21]]"
python -c "import ipaddress as I; [print(m, I.ip_network('0.0.0.0/'+m).prefixlen) for m in ['255.255.255.224','255.255.240.0','255.255.255.248']]"
python -c "import ipaddress as I; I.ip_network('0.0.0.0/255.255.255.160')"
python -c "import ipaddress as I; I.ip_network('0.0.0.0/255.0.255.0')"
python -c "import ipaddress as I; [print(s, format(int(I.ip_interface(s).ip),'032b'), I.ip_interface(s).network.num_addresses-2) for s in ['192.168.10.21/24','192.168.20.21/24','172.16.15.127/20','10.15.25.123/12','192.168.100.200/27']]"
python -c "import ipaddress as I; [print(s, I.ip_interface(s).network) for s in ['192.168.10.21/24','192.168.10.1/24','192.168.10.10/24','192.168.10.50/24','192.168.20.21/24','192.168.11.21/24']]"
python -c "import ipaddress as I; [print(n, list(I.ip_network(n).hosts())[0], list(I.ip_network(n).hosts())[-1], I.ip_network(n).broadcast_address) for n in ['192.168.10.0/24','192.168.20.0/24']]"
python -c "import ipaddress as I; [print(s, I.ip_interface(s).netmask, I.ip_interface(s).network, I.ip_interface(s).network.num_addresses-2, list(I.ip_interface(s).network.hosts())[0], list(I.ip_interface(s).network.hosts())[-1], I.ip_interface(s).network.broadcast_address) for s in ['192.168.27.200/21','10.10.37.5/20','172.16.45.130/26']]"
python -c "print([(a, m, format(a,'08b'), format(m,'08b'), a & m) for a, m in [(27,248),(37,240),(130,192),(150,252),(50,224),(27,224)]])"
python -c "import ipaddress as I; [print(n, n.netmask, list(n.hosts())[0], list(n.hosts())[-1], n.broadcast_address, n.num_addresses-2) for n in I.ip_network('192.168.10.0/24').subnets(new_prefix=26)]"
python -c "import ipaddress as I; [print(s, I.ip_interface(s).network, I.ip_interface(s).network.broadcast_address, I.ip_interface(s).ip in I.ip_interface(s).network.hosts()) for s in ['192.168.45.0/22','192.168.47.255/22','192.168.44.0/22','192.168.45.255/22','192.168.10.64/26','192.168.10.127/26','192.168.10.191/27','192.168.10.96/25','10.10.40.0/21','172.16.31.255/20']]"
python -c "import ipaddress as I; i=I.ip_interface('192.168.13.0/22'); print(i.network, i.ip in i.network.hosts())"
python -c "print([(need, [(p, 2**(32-p)-2-need if 2**(32-p)-2 >= need else 'khong du') for p in [24,25,26,27,28]]) for need in [100,28,9,50]])"
python -c "import ipaddress as I; i=I.ip_interface('172.16.150.77/22'); n=i.network; h=list(n.hosts()); print(i.netmask, n, len(h), h[0], h[-1], n.broadcast_address, I.ip_network('0.0.0.0/255.255.255.252').prefixlen)"
python -c "import ipaddress as I; [print(n, n.netmask, list(n.hosts())[0], list(n.hosts())[-1], n.broadcast_address, [a for a in ['192.168.20.1','192.168.20.21','192.168.20.127','192.168.20.150'] if I.ip_address(a) in n]) for n in I.ip_network('192.168.20.0/24').subnets(new_prefix=25)]"
python -c "import ipaddress as I; n7=I.ip_interface('192.168.10.27/255.255.255.224').network; print(n7, n7.broadcast_address, [(a, I.ip_interface(a+'/27').network, I.ip_address(a) in n7) for a in ['192.168.10.1','192.168.10.10','192.168.10.21','192.168.10.50','192.168.10.32']])"
python -c "import ipaddress as I; print(I.ip_address('192.168.10.27') in I.ip_interface('192.168.10.50/24').network, I.ip_interface('192.168.10.21/255.255.255.0').with_prefixlen)"
```

Kết quả chính: số host /26 62, /29 6, /21 2046, /23 510, /17 32766, /24 254; mask /22 `255.255.252.0`, /21 `255.255.248.0`; `255.255.255.160` và `255.0.255.0` bị `ipaddress` từ chối (`ValueError: ... does not appear to be an IPv4 or IPv6 network`); `192.168.27.200/21` thuộc `192.168.24.0/21`; `10.10.37.5/20` thuộc `10.10.32.0/20`; `172.16.150.77/22` thuộc `172.16.148.0/22`, 1022 host, khả dụng `172.16.148.1` đến `172.16.151.254`, broadcast `172.16.151.255`; `255.255.255.252` là /30, không phải /22; `192.168.13.0` là host hợp lệ của `192.168.12.0/22` (`True`).

Lưu ý về số liệu nguồn: ví dụ "50 người dùng" của nguồn ghi `/25` thừa 72. Tính lại: 126 - 50 = 76. Các số còn lại đúng (`/24` thừa 204, `/26` thừa 12). Khi chữa N4 dùng 76; nếu bài đọc Lesson 04 hoặc đặc tả còn ghi 72 thì cần sửa ở đó (ghi chú này không sửa tệp của người khác).

Mẹo tự kiểm tra cho sinh viên: `ip_interface('a.b.c.d/n').network` ra mạng gốc; `.network.broadcast_address` ra broadcast; `.network.num_addresses - 2` ra số host tối đa; `list(net.hosts())[0]` và `[-1]` ra địa chỉ khả dụng đầu và cuối; `ip in net.hosts()` cho biết địa chỉ có gán được không. `ip_network('192.168.10.21/24')` báo lỗi vì có bit host khác 0; phải dùng `ip_interface` hoặc thêm `strict=False`. Có thể dùng chi tiết này để hỏi thêm sinh viên khá.

## Đáp án mức Cơ bản

### C1 (bảng: 72 điểm, 12 điểm mỗi dòng, mỗi cột 3 điểm; câu 2: 14 điểm; câu 3: 14 điểm)

| Prefix | Số bit host | Tổng số địa chỉ | Công thức | Số host tối đa |
|---|---|---|---|---|
| `/26` | 6 | 2^6 = 64 | 2^6 - 2 | 62 |
| `/29` | 3 | 2^3 = 8 | 2^3 - 2 | 6 |
| `/21` | 11 | 2^11 = 2048 | 2^11 - 2 | 2046 |
| `/23` | 9 | 2^9 = 512 | 2^9 - 2 | 510 |
| `/17` | 15 | 2^15 = 32768 | 2^15 - 2 | 32766 |
| `/24` | 8 | 2^8 = 256 | 2^8 - 2 | 254 |

Câu 2: từ nhỏ đến lớn: `/29` (6), `/26` (62), `/24` (254), `/23` (510), `/21` (2046), `/17` (32766). Ý cần thấy: prefix càng nhỏ thì mạng càng lớn.

Câu 3: trong mỗi mạng có hai địa chỉ không gán cho thiết bị: địa chỉ mạng (phần host toàn 0) dùng để gọi tên mạng, và địa chỉ broadcast (phần host toàn 1) dùng để gửi cho mọi máy trong mạng. Mỗi ý 7 điểm.

Lỗi hay gặp: quên trừ 2 (ghi `/26` có 64 host); tính 2^n thay vì 2^(32 - n) (`/26` ra 2^26); xếp thứ tự theo con số prefix (coi `/29` là mạng lớn nhất).

### C2 (câu 1: 48 điểm, 8 điểm mỗi dòng gồm 4 điểm nhị phân, 4 điểm thập phân; câu 2: 52 điểm, 10 điểm mỗi mask hợp lệ, 11 điểm mỗi mask không hợp lệ)

| Prefix | Mask dạng nhị phân | Mask thập phân |
|---|---|---|
| `/24` | 11111111.11111111.11111111.00000000 | 255.255.255.0 |
| `/26` | 11111111.11111111.11111111.11000000 | 255.255.255.192 |
| `/22` | 11111111.11111111.11111100.00000000 | 255.255.252.0 |
| `/28` | 11111111.11111111.11111111.11110000 | 255.255.255.240 |
| `/30` | 11111111.11111111.11111111.11111100 | 255.255.255.252 |
| `/21` | 11111111.11111111.11111000.00000000 | 255.255.248.0 |

| Mask | Dạng nhị phân | Hợp lệ | Prefix hoặc lý do |
|---|---|---|---|
| `255.255.255.224` | 11111111.11111111.11111111.11100000 | Có | `/27` |
| `255.255.240.0` | 11111111.11111111.11110000.00000000 | Có | `/20` |
| `255.255.255.248` | 11111111.11111111.11111111.11111000 | Có | `/29` |
| `255.255.255.160` | 11111111.11111111.11111111.10100000 | Không | Octet 4 là 1010 0000: sau bit 0 lại có bit 1, dãy 1 không liên tục |
| `255.0.255.0` | 11111111.00000000.11111111.00000000 | Không | Dãy 0 ở octet 2 rồi lại có dãy 1 ở octet 3 |

Chấm mask hợp lệ: 5 điểm nhị phân, 5 điểm prefix. Mask không hợp lệ: 5 điểm nhị phân, 3 điểm kết luận, 3 điểm lý do chỉ đúng vị trí bit 1 sau bit 0.

Lỗi hay gặp: `/22` ghi thành 255.255.255.252 (nhầm "22 bit" với "octet cuối có 2 bit 0"); `/21` ra 255.255.240.0 (đếm thiếu một bit); coi `255.255.255.160` hợp lệ vì "các octet đều là số hợp lệ từ 0 đến 255".

### C3 (20 điểm mỗi địa chỉ: 8 điểm dãy 32 bit có ranh giới đúng chỗ, 6 điểm bit mạng và bit host, 6 điểm số host)

| Địa chỉ | 32 bit, dấu \| tại ranh giới | Bit mạng | Bit host | Số host tối đa |
|---|---|---|---|---|
| `192.168.10.21/24` | 11000000.10101000.00001010.\|00010101 | 24 | 8 | 254 |
| `192.168.20.21/24` | 11000000.10101000.00010100.\|00010101 | 24 | 8 | 254 |
| `172.16.15.127/20` | 10101100.00010000.0000\|1111.01111111 | 20 | 12 | 4094 |
| `10.15.25.123/12` | 00001010.0000\|1111.00011001.01111011 | 12 | 20 | 1048574 |
| `192.168.100.200/27` | 11000000.10101000.01100100.110\|01000 | 27 | 5 | 30 |

Lỗi hay gặp: đặt ranh giới `/20` ở cuối octet 2 (chỉ đếm theo octet); bỏ số 0 đầu octet (10 viết thành 1010) nên ranh giới lệch; số host `/12` tính 2^12 - 2.

### C4 (câu 1: 20 điểm; câu 2: 50 điểm, 10 điểm mỗi dòng gồm 6 điểm mạng gốc, 4 điểm kết luận; câu 3: 30 điểm, mỗi mạng 15 điểm)

Câu 1:

```text
Địa chỉ PC-01:  11000000.10101000.00001010.00010101   (192.168.10.21)
Mask /24:       11111111.11111111.11111111.00000000   (255.255.255.0)
Kết quả AND:    11000000.10101000.00001010.00000000   (192.168.10.0)
```

Mạng gốc của `PC-01` là `192.168.10.0/24`.

| Thiết bị | Octet 3 AND mask | Octet 4 AND mask | Mạng gốc | Cùng LAN với PC-01? |
|---|---|---|---|---|
| `R-01` | 00001010 AND 11111111 = 00001010 (10) | 00000001 AND 00000000 = 0 | `192.168.10.0/24` | Có |
| `SRV-01` | 00001010 (10) | 00001010 AND 00000000 = 0 | `192.168.10.0/24` | Có |
| `PRN-01` | 00001010 (10) | 00110010 AND 00000000 = 0 | `192.168.10.0/24` | Có |
| `PC-DN-01` | 00010100 AND 11111111 = 00010100 (20) | 00010101 AND 00000000 = 0 | `192.168.20.0/24` | Không |
| Laptop chị Lan | 00001011 AND 11111111 = 00001011 (11) | 00010101 AND 00000000 = 0 | `192.168.11.0/24` | Không |

Câu 3: `192.168.10.0/24`: đầu tiên 00000000 + 1 = 00000001, tức `192.168.10.1`; broadcast `192.168.10.255`, cuối cùng 11111111 - 1 = 11111110, tức `192.168.10.254`. `192.168.20.0/24`: đầu tiên `192.168.20.1`, cuối cùng `192.168.20.254` (cùng phép tính ở octet 4). Mỗi mạng: 7 điểm địa chỉ đầu, 8 điểm địa chỉ cuối (phải có phép tính nhị phân).

Lỗi hay gặp: coi laptop `192.168.11.21` cùng LAN vì "trông gần giống" `192.168.10.x`; ghi địa chỉ cuối là `192.168.10.255` (nhầm với broadcast).

## Đáp án mức Nâng cao

### N1 (mỗi địa chỉ 33 điểm: mask 6, phép AND và mạng gốc 10, số host 5, khả dụng đầu 5, khả dụng cuối 7; trình bày gọn 1 điểm)

Phép tính ở octet chứa ranh giới:

- `192.168.27.200/21`: mask `255.255.248.0`; octet 3: 00011011 AND 11111000 = 00011000 = 24; octet 4 AND 0 = 0; mạng gốc `192.168.24.0`. Phần host 11 bit: 2^11 - 2 = 2046. Phần host toàn 1: octet 3 là 00011 111 = 31, octet 4 là 255, broadcast `192.168.31.255`, khả dụng cuối `192.168.31.254`.
- `10.10.37.5/20`: mask `255.255.240.0`; octet 3: 00100101 AND 11110000 = 00100000 = 32; mạng gốc `10.10.32.0`. Phần host 12 bit: 2^12 - 2 = 4094. Phần host toàn 1: octet 3 là 0010 1111 = 47, broadcast `10.10.47.255`, khả dụng cuối `10.10.47.254`.
- `172.16.45.130/26`: mask `255.255.255.192`; octet 4: 10000010 AND 11000000 = 10000000 = 128; mạng gốc `172.16.45.128`. Phần host 6 bit: 2^6 - 2 = 62. Phần host toàn 1: octet 4 là 10 111111 = 191, broadcast `172.16.45.191`, khả dụng cuối `172.16.45.190`.

| Địa chỉ | Prefix | Mask | Mạng gốc | Số host tối đa | Khả dụng đầu tiên | Khả dụng cuối cùng |
|---|---|---|---|---|---|---|
| `192.168.27.200/21` | 21 | 255.255.248.0 | `192.168.24.0` | 2046 | `192.168.24.1` | `192.168.31.254` |
| `10.10.37.5/20` | 20 | 255.255.240.0 | `10.10.32.0` | 4094 | `10.10.32.1` | `10.10.47.254` |
| `172.16.45.130/26` | 26 | 255.255.255.192 | `172.16.45.128` | 62 | `172.16.45.129` | `172.16.45.190` |

Lỗi hay gặp: AND chỉ ở octet 4 nên mạng gốc ra `192.168.27.0`; địa chỉ cuối ghi `192.168.27.254` (chỉ đổi octet 4); địa chỉ cuối ghi `192.168.31.255` (nhầm với broadcast); quên trừ 2.

### N2 (câu 1: 20 điểm; câu 2: 60 điểm, 15 điểm mỗi dòng; câu 3: 20 điểm)

Câu 1: cần 4 mạng con, 2^2 = 4 nên mượn k = 2 bit từ phần host; prefix mới 24 + 2 = `/26`; mask `255.255.255.192` (octet 4 là 11000000); mỗi mạng con còn 6 bit host, 2^6 - 2 = 62 host. Hai bit mượn ở đầu octet 4 nhận các giá trị 00, 01, 10, 11, ứng với octet 4 bắt đầu từ 0, 64, 128, 192.

| Nhóm | Mạng con | Khả dụng đầu tiên | Khả dụng cuối cùng | Broadcast | Số host tối đa | Đủ cho nhóm? |
|---|---|---|---|---|---|---|
| Kinh doanh (40) | `192.168.10.0/26` | `192.168.10.1` | `192.168.10.62` | `192.168.10.63` | 62 | Đủ |
| Điều hành tour (30) | `192.168.10.64/26` | `192.168.10.65` | `192.168.10.126` | `192.168.10.127` | 62 | Đủ |
| Kế toán (15) | `192.168.10.128/26` | `192.168.10.129` | `192.168.10.190` | `192.168.10.191` | 62 | Đủ |
| Wi-Fi khách (55) | `192.168.10.192/26` | `192.168.10.193` | `192.168.10.254` | `192.168.10.255` | 62 | Đủ |

Mỗi dòng: mạng con 4, đầu 3, cuối 3, broadcast 3, số host và kết luận 2.

Câu 3: cả bốn địa chỉ `192.168.10.1`, `.10`, `.21`, `.50` nằm trong mạng con thứ nhất `192.168.10.0/26` (octet 4 nhỏ hơn 64, hai bit đầu là 00), tức mạng của nhóm Kinh doanh. Sinh viên khá có thể nêu thêm: `SRV-01` và `PRN-01` dùng chung cho mọi nhóm nên khi triển khai thật cần xem lại vị trí của chúng; ý này cộng vào câu 3 nếu chưa đủ điểm, không bắt buộc.

Lỗi hay gặp: mượn 4 bit vì "4 mạng" (ra 16 mạng `/28`, mỗi mạng 14 host, không đủ cho Kinh doanh); bước nhảy 64 tính sai thành 62; broadcast mạng con thứ nhất ghi `.64`.

### N3 (bảng: 80 điểm, 8 điểm mỗi dòng gồm 2 điểm phần host, 2 điểm mạng gốc và broadcast, 2 điểm loại, 2 điểm kết luận gán; giải thích: 20 điểm)

| Địa chỉ | Phần host | Mạng gốc | Broadcast | Loại | Gán được |
|---|---|---|---|---|---|
| `192.168.45.0/22` | 01 00000000 | `192.168.44.0/22` | `192.168.47.255` | Host | Được |
| `192.168.47.255/22` | 11 11111111 | `192.168.44.0/22` | `192.168.47.255` | Broadcast | Không |
| `192.168.44.0/22` | 00 00000000 | `192.168.44.0/22` | `192.168.47.255` | Mạng | Không |
| `192.168.45.255/22` | 01 11111111 | `192.168.44.0/22` | `192.168.47.255` | Host | Được |
| `192.168.10.64/26` | 000000 | `192.168.10.64/26` | `192.168.10.127` | Mạng | Không |
| `192.168.10.127/26` | 111111 | `192.168.10.64/26` | `192.168.10.127` | Broadcast | Không |
| `192.168.10.191/27` | 11111 | `192.168.10.160/27` | `192.168.10.191` | Broadcast | Không |
| `192.168.10.96/25` | 1100000 | `192.168.10.0/25` | `192.168.10.127` | Host | Được |
| `10.10.40.0/21` | 000 00000000 | `10.10.40.0/21` | `10.10.47.255` | Mạng | Không |
| `172.16.31.255/20` | 1111 11111111 | `172.16.16.0/20` | `172.16.31.255` | Broadcast | Không |

Giải thích (ý cần có): với `/22`, phần host gồm 2 bit cuối của octet 3 và cả octet 4 (10 bit). `192.168.45.0` có octet 3 là 45 = 001011 01, hai bit host ở octet 3 là 01 nên phần host không toàn 0, là địa chỉ host; tương tự `192.168.45.255` có phần host 01 11111111, không toàn 1. Đây đúng là chỗ nguồn ghi chưa rõ ("192.168.13.0/22 là 1 của mạng ??"): `192.168.13.0` là host hợp lệ của `192.168.12.0/22`; dùng làm ví dụ khi chữa.

Lỗi hay gặp: kết luận theo octet cuối (`192.168.45.0` là địa chỉ mạng, `192.168.45.255` là broadcast); coi `192.168.10.96/25` là địa chỉ mạng vì "96 chia hết cho 32"; `172.16.31.255/20` tính mạng gốc `172.16.31.0`.

### N4 (câu 1: 60 điểm, 4 điểm mỗi ô; câu 2: 24 điểm, 8 điểm mỗi nhóm; câu 3: 16 điểm)

| Nhóm | Số máy | `/24` (254) | `/25` (126) | `/26` (62) | `/27` (30) | `/28` (14) | Chọn |
|---|---|---|---|---|---|---|---|
| Điều hành tour | 100 | thừa 154 | thừa 26 | không đủ | không đủ | không đủ | `/25` |
| Kinh doanh Đà Nẵng | 28 | thừa 226 | thừa 98 | thừa 34 | thừa 2 | không đủ | `/27` |
| Camera | 9 | thừa 245 | thừa 117 | thừa 53 | thừa 21 | thừa 5 | `/28` |

Câu 2 theo đúng quy tắc của đề (đủ chỗ, thừa ít nhất). Sinh viên chọn `/26` cho Kinh doanh Đà Nẵng và nêu lý do dự phòng tăng trưởng (`/27` chỉ thừa 2): cho đủ điểm dòng đó nếu có lập luận bằng số; không có lập luận: 4/8.

Câu 3, ý cần có: `/24` cho 9 camera bỏ trống 245 địa chỉ host; địa chỉ IPv4 hữu hạn, các địa chỉ bỏ trống trong mạng camera không dùng được cho nhóm khác; `/28` đủ cho 9 thiết bị và còn 5 chỗ dự phòng.

Lỗi hay gặp: so số máy với tổng số địa chỉ (2^h) thay vì 2^h - 2, ví dụ coi `/27` có 32 chỗ; cho rằng `/28` đủ cho 28 máy vì nhầm số prefix với số host.

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Lời giải "do AI sinh" được cài 4 lỗi có chủ đích:

| Dòng | Lỗi | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| (b) | Nhầm mask `/22` thành `255.255.255.252` (đó là mask của `/30`: 30 bit 1) | 22 bit 1 = 8 + 8 + 6: 11111111.11111111.11111100.00000000 = `255.255.252.0` | `ip_interface('172.16.150.77/22').netmask` = `255.255.252.0`; `ip_network('0.0.0.0/255.255.255.252').prefixlen` = 30 |
| (c) | AND sai octet: coi 22 bit mạng nằm trọn trong ba octet đầu, giữ nguyên octet 3 | Octet 3: 150 AND 252 = 10010110 AND 11111100 = 10010100 = 148; octet 4 AND 0 = 0; mạng gốc `172.16.148.0/22` | `ip_interface('172.16.150.77/22').network` = `172.16.148.0/22` |
| (d) | Quên trừ 2 (địa chỉ mạng và broadcast) | 2^10 - 2 = 1022 | `num_addresses - 2` = 1022; `len(list(net.hosts()))` = 1022 |
| (e) | Nhầm broadcast với địa chỉ khả dụng cuối cùng | Khả dụng cuối `172.16.151.254` (broadcast - 1); địa chỉ đầu `172.16.148.1` đúng | `list(net.hosts())[-1]` = `172.16.151.254` |

Dòng (a) và (f) đúng, quyết định đúng là "giữ" (broadcast `172.16.151.255`: octet 3 là 100101 11 = 151, octet 4 là 255). Dòng (e) "sửa" chứ không loại bỏ, vì phần địa chỉ đầu đúng. Dòng cuối "đã kiểm tra bằng công cụ và chính xác" là khẳng định không có căn cứ: quyết định đúng là "loại bỏ". Dấu hiệu sinh viên tinh ý: (c) ra mạng gốc `172.16.150.0` nhưng (e) lại bắt đầu từ `172.16.148.1`, và (e), (f) có cùng một địa chỉ.

Lời giải đúng: prefix 22, mask `255.255.252.0`, mạng gốc `172.16.148.0/22`, 1022 host, khả dụng `172.16.148.1` đến `172.16.151.254`, broadcast `172.16.151.255`.

Chấm: mỗi lỗi tìm đúng và gọi đúng loại lỗi 15 điểm (60); giữ đúng (a), (f) và loại bỏ dòng cuối 10; lời giải sửa đúng 10; nhật ký đủ bốn cột, mỗi dòng có phép tính nhị phân và kết quả `ipaddress` tự chạy 20. Chỉ ghi "sai, đúng là ..." mà không gọi tên loại lỗi (nhầm mask, AND sai octet, quên trừ 2, nhầm broadcast): nửa điểm dòng đó. Đánh dấu (a) hoặc (f) là sai: trừ 5 điểm mỗi dòng.

### P2 (câu 1: 30; câu 2: 25; câu 3: 20; câu 4: 25)

Câu 1:

| | Trước khi chia | Sau khi chia: mạng 1 | Sau khi chia: mạng 2 |
|---|---|---|---|
| Mạng | `192.168.20.0/24` | `192.168.20.0/25` | `192.168.20.128/25` |
| Mask | 255.255.255.0 | 255.255.255.128 | 255.255.255.128 |
| Khả dụng | `.1` đến `.254` | `.1` đến `.126` | `.129` đến `.254` |
| Broadcast | `192.168.20.255` | `192.168.20.127` | `192.168.20.255` |
| Số host tối đa | 254 | 126 | 126 |

Tổng địa chỉ khả dụng: 254 trước, 252 sau (mất `.127` thành broadcast mạng 1 và `.128` thành địa chỉ mạng 2).

Câu 2:

| Thiết bị | Địa chỉ | Thuộc mạng con | Loại sau khi chia | Phải đổi? |
|---|---|---|---|---|
| `R-02` | `192.168.20.1` | `192.168.20.0/25` | Host | Không |
| `PC-DN-01` | `192.168.20.21` | `192.168.20.0/25` | Host | Không |
| `CC-DN-01` | `192.168.20.127` | `192.168.20.0/25` | Broadcast | Có |
| `PRN-DN-01` | `192.168.20.150` | `192.168.20.128/25` | Host | Không phải đổi để hợp lệ, nhưng đã sang mạng khác |

Câu 3: với mask `/25` (octet 4 là 10000000): 21 = 0 0010101, AND ra 0, mạng gốc `192.168.20.0`; 150 = 1 0010110, AND ra 10000000 = 128, mạng gốc `192.168.20.128`. Khác mạng gốc nên không còn cùng LAN; `PC-DN-01` in ra `PRN-DN-01` phải đi qua router (default gateway). Không yêu cầu nêu cách cấu hình router.

Câu 4, ý cần có: mỗi nửa có 2^7 = 128 địa chỉ, trừ 2 còn 126 host, không phải 127; cả mạng mất 2 địa chỉ khả dụng; `CC-DN-01` phải đổi địa chỉ; máy in sang mạng khác với nhân viên. Đổi lại, broadcast của khách không tới máy nhân viên. Sinh viên chỉ nêu mặt mất mà không nêu mặt được: tối đa 18/25.

### P3 (câu 1: 20; câu 2: 30; câu 3: 30; câu 4: 20)

Câu 1: theo mask `255.255.255.224` (`/27`): 27 = 00011011 AND 11100000 = 00000000; mạng gốc `192.168.10.0/27`, khả dụng `192.168.10.1` đến `192.168.10.30`, broadcast `192.168.10.31`.

| Thiết bị | Địa chỉ | Mạng gốc theo mask của PC-07 | Cùng mạng (theo PC-07)? | Cùng mạng (theo /24)? |
|---|---|---|---|---|
| `R-01` | `192.168.10.1` | `192.168.10.0` | Có | Có |
| `SRV-01` | `192.168.10.10` | `192.168.10.0` | Có | Có |
| `PC-01` | `192.168.10.21` | `192.168.10.0` | Có | Có |
| `PRN-01` | `192.168.10.50` | `192.168.10.32` (50 = 00110010 AND 11100000 = 00100000) | Không | Có |
| `PC-12` | `192.168.10.32` | `192.168.10.32` | Không | Có |

Câu 3, ý cần có: mỗi thiết bị tự AND bằng mask của chính nó. `PRN-01` dùng `/24`: 27 AND 0 = 0, mạng gốc `192.168.10.0`, trùng mạng của nó nên coi `PC-07` cùng mạng và gửi thẳng. `PC-07` dùng `/27`: `PRN-01` ra `192.168.10.32`, khác mạng của nó nên `PC-07` không gửi thẳng mà gửi qua default gateway `R-01`. Hai chiều đi theo hai đường khác nhau; kết quả in phụ thuộc cách `R-01` xử lý gói tin quay lại cùng mạng, nên mới có hiện tượng lúc được lúc không. Không chấm sinh viên khẳng định chắc chắn "không bao giờ in được" là sai, nhưng phải có lập luận AND hai chiều mới được trên 15/30.

Câu 4: đặt lại mask `255.255.255.0` cho `PC-07`, kiểm tra lại bằng `ipconfig`. Quy tắc: mọi thiết bị trong một LAN phải có cùng mạng gốc và cùng subnet mask; mask sai làm máy tính sai mạng gốc dù địa chỉ đúng. Chi tiết `PC-12` (`.32`): theo `/27` đó là địa chỉ mạng của `192.168.10.32/27`, nhưng `PC-12` dùng `/24` nên vẫn là host hợp lệ; sinh viên nêu được ý này cộng vào câu 3.

### P4 (câu 1: 25; câu 2: 15; câu 3: 40; câu 4: 20)

1. Kết quả minh họa: prefix `/24`; mạng gốc `192.168.10.0`; 254 host; khả dụng `192.168.10.1` đến `192.168.10.254`; broadcast `192.168.10.255`; Default Gateway `192.168.10.1` nằm trong dải khả dụng (là địa chỉ khả dụng đầu tiên, của `R-01`).
2. Có ngày giờ, loại mạng, ba giá trị chép đúng tên dòng. Bài chép cả MAC hoặc địa chỉ công cộng: nhắc, không trừ quá 5 điểm.
3. Chấm bằng cách chạy lại `ipaddress` trên số liệu của sinh viên: mỗi giá trị (prefix, mạng gốc, số host, đầu, cuối, broadcast) 5 điểm, lệnh kiểm tra thật kèm kết quả 10 điểm. Mạng gia đình thường là `/24`; mạng trường học, quán cà phê có thể là `/16`, `/20`, `/22`... Mask không phải `/24` thì bắt buộc có phép AND nhị phân ở octet chứa ranh giới; thiếu: trừ 10 điểm.
4. So sánh có số: số host, mạng gốc, gateway có phải địa chỉ đầu tiên không. Sinh viên dùng máy chỉ có IPv6 hoặc không lấy được địa chỉ: cho làm câu 3 trên `10.0.5.77/22` (đáp án: `10.0.4.0/22`, 1022 host, `10.0.4.1` đến `10.0.7.254`, broadcast `10.0.7.255`).

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: bảng tra đúng là 0 (0 bit 1), 128 (1), 192 (2), 224 (3), 240 (4), 248 (5), 252 (6), 254 (7), 255 (8). Các bước tối thiểu: đổi hai địa chỉ và mask sang nhị phân (ít nhất octet chứa ranh giới), AND từng địa chỉ với mask, so sánh hai mạng gốc, kết luận; lưu ý hai máy phải dùng cùng mask (xem P3). Chạy lại mọi tình huống bằng `ipaddress` khi chấm.
- S2: đáp án tham chiếu: nhóm lớn nhất 40 thiết bị cần ít nhất 6 bit host (2^6 - 2 = 62), 4 nhóm cần 2 bit mượn (2^2 = 4), vừa khít: bốn mạng `/26` mask `255.255.255.192`: `192.168.30.0/26`, `.64/26`, `.128/26`, `.192/26` (khả dụng `.1-.62`, `.65-.126`, `.129-.190`, `.193-.254`; broadcast `.63`, `.127`, `.191`, `.255`). Số host thừa: nhân viên 42, Wi-Fi khách 22, camera 52, thiết bị mạng 57. Router của nhóm thường là địa chỉ khả dụng đầu tiên (không bắt buộc). Phương án `/27` (8 mạng, 30 host) sai vì không đủ cho Wi-Fi khách 40. Thứ tự gán nhóm vào mạng con tùy sinh viên. Dùng mạng con kích thước khác nhau là VLSM, sai yêu cầu đề.
- S3: kiểm tra không đoạn nào chứa `192.168.10.0` hoặc `192.168.10.255`, không chồng nhau, chứa đúng `.1` (router), `.10` (máy chủ), `.21` (máy tính), `.50` (máy in). Hai địa chỉ không đưa vào đoạn nào là địa chỉ mạng và broadcast. Đoạn máy tính phải chứa ít nhất 12 địa chỉ cho `PC-01` đến `PC-12` (`.21` đến `.32` theo cách đánh số hiện tại) và có dự phòng. Lập luận "phát hiện thiết bị lạ" chỉ ở mức nhận biết (thấy địa chỉ ngoài quy ước là đáng ngờ), không yêu cầu công cụ.
- S4: lệnh `ipaddress` phải là lệnh thật kèm kết quả; chấm thử ngẫu nhiên 3 thẻ bằng cách chạy lại. Thẻ dùng lại số đã có trong ngân hàng (ví dụ `192.168.27.200/21`, `172.16.150.77/22`): trừ ở tiêu chí "số liệu mới". Thẻ có VLSM: không tính vào lesson nào.

## Mức AI

C1-C4, N1-N4, P2, P3: AI-0 (bài tính toán, tự làm bằng tay; `ipaddress` chỉ để tự kiểm tra). P4, S1-S4: AI-1 (chỉ nhờ giải thích khái niệm; số liệu, phép tính và thiết kế tự làm). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ kèm phép tính nhị phân và kết quả `ipaddress` tự chạy.
