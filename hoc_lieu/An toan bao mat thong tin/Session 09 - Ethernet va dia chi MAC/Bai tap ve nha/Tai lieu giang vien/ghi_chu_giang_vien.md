# Ghi chú giảng viên – Bài tập về nhà Session 09

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C1, C2, N3, N4, P1, S1. Bộ này phủ cả bốn lesson: Lesson 01 (C2, S1), Lesson 02 (C2 câu 2, S1 câu 3), Lesson 03 (C1, N4, P1, S1), Lesson 04 (N3, P1). Phương án thay thế: C3, C4, N1, N2, P2, S4 (Lesson 01: S4; Lesson 02: P2, S4; Lesson 03: N1, P2, S4; Lesson 04: C3, C4, N2, S4). Bài bit chẵn lẻ (N2) chỉ nằm trong phương án thay thế; lớp nào giao bộ mặc định thì nên giao thêm N2 hoặc P3 làm bài tùy chọn để sinh viên nắm ý phát hiện lỗi của FCS.

Nguồn Session 09 không có bài tập giao về nhà, nên ngân hàng không phải chứa bài nguồn. Bài ví dụ của nguồn được đưa vào: byte 10101100 với hai lần nhận 10101000 và 10100000 (N2 dòng 5, 6; P3).

Bài nào cũng phải có các bước làm tay. Kết quả đúng mà không có bước (chỉ dán kết quả Python): tối đa 30% điểm của phần đó.

Phạm vi: không ra bài và không cộng điểm cho nội dung của Session 10 (switch học MAC, chuyển, lọc, flooding frame, bảng CAM). Bài làm nhắc tới các hành vi này để lập luận thì không trừ điểm nếu phần được hỏi vẫn đúng, nhưng nhắc sinh viên bám phạm vi. Không yêu cầu bit U/L, I/G, thuật toán CRC, VLAN tag; sinh viên phân loại multicast bằng bit I/G và ra đúng thì vẫn được điểm.

Quy định về OUI: các MAC `AA:00:...`, `BB:00:...` là hư cấu, không thuộc hãng nào; ví dụ OUI thật duy nhất là `00:00:0C` của Cisco; MAC `00:00:0C:7A:3B:C5` là MAC minh họa. Bài làm (đặc biệt S3, S4) gán một OUI tự đặt cho một hãng thật: trừ ở tiêu chí số liệu.

## Phép tính đã chạy lại

Mọi số trong đề và đáp án đã chạy lại bằng `python -c` (CPython, Windows 11, ngày 2026-11-13). Các lệnh đã chạy:

```text
python -c "for m in ['AA:00:00:00:00:01','AA:00:00:00:00:10','AA:00:00:00:00:F1','00:00:0C:7A:3B:C5']: h=m.replace(':',''); print(m, ' '.join(format(int(x,16),'08b') for x in m.split(':')), h[:6], h[6:], len(h)*4)"
python -c "for m in ['FF:FF:FF:FF:FF:FF','AA:00:00:00:00:10','01:00:5E:00:00:01','BB:00:00:00:00:21','AA:00:00:00:00:F1','01:00:5E:00:00:FB','00:00:0C:7A:3B:C5','ff-ff-ff-ff-ff-ff']: h=m.replace(':','').replace('-','').upper(); print(m, format(int(h[:2],16),'08b'), 'broadcast' if h=='F'*12 else 'multicast' if h.startswith('01005E') else 'unicast')"
python -c "print([(d, 6+6+2+d+4, 64<=6+6+2+d+4<=1518) for d in [46,1500,28,1000,1600]], 72-8, 1526-8)"
python -c "for b in ['10111011 00000000 00000000 00000000 00000000 00100001','10101010 00000000 00000000 00000000 00000000 11100001','10111011 00000000 00000000 00000000 00000000 11110010']: print(':'.join(format(int(x,2),'02X') for x in b.split()), b.count('1'), len(b.replace(' ','')))"
python -c "print(format(0xE1,'08b'), format(0xF1,'08b'), format(0xE1^0xF1,'08b'), bin(0xE1^0xF1).count('1'), 2**48, 2**24)"
python -c "for s,r in [('10110010','10110010'),('01101100','01101000'),('11100011','11010011'),('00010000','00011101'),('10101100','10101000'),('10101100','10100000')]: print(s, s.count('1'), s.count('1')%2, r, r.count('1'), r.count('1')%2, bin(int(s,2)^int(r,2)).count('1'))"
python -c "print([(d, s, t, n, 6+6+2+n+4) for d,s,t,n in [('FF:FF:FF:FF:FF:FF','PC-01','0806',46),('SRV-01','PC-01','0800',1500),('R-01','PC-01','0800',1200),('01:00:5E:00:00:FB','SRV-01','0800',52),('R-01','PC-02','0800',1600)]])"
python -c "print([(n, n-1, n*(n-1)//2) for n in range(2,7)], 1*3, 4*3, 6*3, 10*3, 15-10)"
python -c "print(len('AA0000000001')*4, len('AA000001')*4, format(0xFFFFFFFFFFFF,'048b').count('1'), int('FFFFFFFFFFFF',16)==2**48-1, format(0,'048b').count('1'))"
python -c "from math import comb; c=[comb(8,k) for k in range(1,9)]; print(c, sum(c[0::2]), sum(c[1::2]), sum(c), round(sum(c[0::2])/sum(c)*100,1))"
```

Kết quả chính: bốn MAC của C1 đều 48 bit, OUI `AA0000` (ba MAC đầu) và `00000C`; `00:00:0C:7A:3B:C5` = 00000000 00000000 00001100 01111010 00111011 11000101; byte đầu `FF` = 11111111, `01` = 00000001; kích thước frame C4: 64, 1518, 46, 1018, 1618, hai số đo 64 và 1518; N1: `BB:00:00:00:00:21` (8 bit 1), `AA:00:00:00:00:E1` (8 bit 1), `BB:00:00:00:00:F2` (11 bit 1); E1 và F1 khác 1 bit; 2⁴⁸ = 281474976710656, 2²⁴ = 16777216; N2: số bit sai 0, 1, 2, 3, 1, 2; N3: 64, 1518, 1218, 70, 1618; N4: hub and spoke 1, 2, 3, 4, 5 và full mesh 1, 3, 6, 10, 15 liên kết với n = 2 tới 6; P1: 12 chữ số hệ 16 là 48 bit, `FF:FF:FF:FF:FF:FF` có 48 bit 1, `00:00:00:00:00:00` có 0 bit 1; P3: C(8, k) = 8, 28, 56, 70, 56, 28, 8, 1; số lỗi lẻ 128, chẵn 127, tổng 255, tỉ lệ phát hiện 50,2%.

## Đáp án mức Cơ bản

### C1 (bảng: 20 điểm mỗi dòng, gồm 8 điểm 48 bit, 4 điểm OUI, 4 điểm phần hãng gán, 4 điểm hãng; câu 2: 20 điểm)

| MAC | 48 bit | OUI | Phần hãng gán | Hãng |
|---|---|---|---|---|
| `AA:00:00:00:00:01` | 10101010 00000000 00000000 00000000 00000000 00000001 | `AA:00:00` | `00:00:01` | MAC hư cấu, không xác định hãng |
| `AA:00:00:00:00:10` | 10101010 00000000 00000000 00000000 00000000 00010000 | `AA:00:00` | `00:00:10` | MAC hư cấu, không xác định hãng |
| `AA:00:00:00:00:F1` | 10101010 00000000 00000000 00000000 00000000 11110001 | `AA:00:00` | `00:00:F1` | MAC hư cấu, không xác định hãng |
| `00:00:0C:7A:3B:C5` | 00000000 00000000 00001100 01111010 00111011 11000101 | `00:00:0C` | `7A:3B:C5` | Cisco |

Câu 2: MAC viết 12 chữ số hệ 16, mỗi chữ số ứng với 4 bit (16 = 2⁴), nên 12 · 4 = 48 bit.

Lỗi hay gặp: đọc byte `10` như mười hệ 10 (ghi 00001010 thay vì 00010000); viết `0C` thành 1100 (thiếu 4 bit 0 đầu); ghi một hãng cho OUI `AA:00:00` (sai quy định của bài, 0 điểm ô hãng); lấy 6 chữ số cuối làm OUI.

### C2 (bảng: 10 điểm mỗi dòng, gồm 5 điểm tầng OSI, 3 điểm tầng TCP/IP, 2 điểm đơn vị dữ liệu; câu 2: 20 điểm, tầng con 8, switch 6, NIC 6)

| Việc | Tầng OSI | Tầng TCP/IP | Đơn vị dữ liệu |
|---|---|---|---|
| (1) | 1 Physical | Network Access | Bit (tín hiệu điện) |
| (2) | 1 Physical | Network Access | Bit (sóng điện từ) |
| (3) | 2 Data Link (đóng gói) | Network Access | Packet thành frame |
| (4) | 2 Data Link (tháo gói) | Network Access | Frame thành packet |
| (5) | 1 Physical | Network Access | Bit (xung ánh sáng) |
| (6) | 3 Network | Internet | Packet |
| (7) | 2 Data Link | Network Access | Frame |
| (8) | 7 Application | Application | Data |

Câu 2: tầng 2 chia hai tầng con, LLC (logical link control) ở trên, MAC (media access control) ở dưới; thiết bị đại diện của tầng 2 là switch; tầng 1 và tầng 2 nằm trên NIC (card mạng).

Lỗi hay gặp: xếp (6) vào tầng 2 vì "router cũng nối LAN" (tra IP là tầng 3); xếp (2) vào tầng 2 vì thiết bị là `AP-01`; với tầng TCP/IP ghi "Physical" hoặc "Data Link" (TCP/IP 4 tầng gộp hai tầng này thành Network Access); đảo vị trí LLC và MAC.

### C3 (bảng: 11 điểm mỗi dòng, gồm 3 điểm byte đầu, 5 điểm loại, 3 điểm chỉ định ai; câu thêm: 12 điểm)

| Frame | MAC đích | Byte đầu | Loại | Chỉ định ai |
|---|---|---|---|---|
| (1) | `FF:FF:FF:FF:FF:FF` | 11111111 | Broadcast | Mọi thiết bị trong LAN |
| (2) | `AA:00:00:00:00:10` | 10101010 | Unicast | NIC của `SRV-01` |
| (3) | `01:00:5E:00:00:01` | 00000001 | Multicast (IPv4) | Một nhóm thiết bị |
| (4) | `BB:00:00:00:00:21` | 10111011 | Unicast | NIC của `PC-DN-01` |
| (5) | `AA:00:00:00:00:F1` | 10101010 | Unicast | Cổng phía LAN Hà Nội của `R-01` |
| (6) | `01:00:5E:00:00:FB` | 00000001 | Multicast (IPv4) | Một nhóm thiết bị |
| (7) | `00:00:0C:7A:3B:C5` | 00000000 | Unicast | Một NIC của Cisco, không có trong bảng địa chỉ |
| (8) | `ff-ff-ff-ff-ff-ff` | 11111111 | Broadcast | Mọi thiết bị trong LAN (cùng địa chỉ (1), khác cách viết) |

Câu thêm: không. `BB:00:00:00:00:21` là `PC-DN-01` ở LAN Đà Nẵng. Theo Session 03 Lesson 04, máy ở Hà Nội gửi tới máy ở LAN khác thì MAC đích là MAC của router `R-01`, nên frame mang MAC đích (4) không phải là frame bình thường trong LAN Hà Nội; Minh nên ghi lại để chị Hạnh xem. Ý cần có: thiết bị ở Đà Nẵng (6 điểm), frame sang LAN khác dùng MAC đích của router (6 điểm).

Lỗi hay gặp: coi (8) là địa chỉ khác vì chữ thường và dấu gạch ngang; coi (7) là multicast vì bắt đầu bằng `00`; ghi (4) là "không hợp lệ" thay vì unicast.

### C4 (bảng: 14 điểm mỗi dòng, gồm 8 điểm phép cộng và kích thước, 6 điểm kết luận và lý do; hai số đo: 15 điểm mỗi số)

| Frame | Data | Phép cộng | Kích thước | Hợp lệ? |
|---|---|---|---|---|
| (1) | 46 | 6 + 6 + 2 + 46 + 4 | 64 | Hợp lệ, đúng mức tối thiểu |
| (2) | 1500 | 6 + 6 + 2 + 1500 + 4 | 1518 | Hợp lệ, đúng mức tối đa |
| (3) | 28 | 6 + 6 + 2 + 28 + 4 | 46 | Không hợp lệ, nhỏ hơn 64 (Data dưới 46), bị hủy |
| (4) | 1000 | 6 + 6 + 2 + 1000 + 4 | 1018 | Hợp lệ |
| (5) | 1600 | 6 + 6 + 2 + 1600 + 4 | 1618 | Không hợp lệ, lớn hơn 1518 (Data trên 1500), bị hủy |

Số đo: 72 - 8 = 64 byte, hợp lệ; 1526 - 8 = 1518 byte, hợp lệ. Kết luận "1526 vượt 1518 nên không hợp lệ" là sai: 0 điểm số đo đó.

Lỗi hay gặp: cộng thêm Preamble và SFD vào kích thước frame; quên Type (Data + 16) hoặc quên FCS (Data + 14); coi 64 và 1518 là ngoài khoảng.

Ghi chú: theo bài đọc Lesson 04, bên gửi tự đệm (padding) khi packet dưới 46 byte; đề ghi Data "đã gồm byte đệm nếu có", nên frame (3) là frame nhận được bị ngắn (ví dụ hỏng trên đường truyền) và bị hủy. Sinh viên trả lời "bên gửi sẽ đệm lên 46 nên frame 64 byte, hợp lệ" là đọc sót đề: cho nửa điểm dòng (3) nếu có nêu đúng cơ chế đệm.

## Đáp án mức Nâng cao

### N1 (bảng: 18 điểm mỗi dòng, gồm 8 điểm MAC, 4 điểm thiết bị, 3 điểm OUI, 3 điểm số bit 1; câu 2: 10; câu 3: 16; câu 4: 20)

| Dãy | MAC | Thiết bị | OUI | Số bit 1 |
|---|---|---|---|---|
| (a) | `BB:00:00:00:00:21` | `PC-DN-01` | `BB:00:00` | 8 |
| (b) | `AA:00:00:00:00:E1` | `R-01`, cổng phía liên kết WAN | `AA:00:00` | 8 |
| (c) | `BB:00:00:00:00:F2` | `R-02`, cổng phía LAN Đà Nẵng | `BB:00:00` | 11 |

Câu 2: (a) và (c) cùng OUI `BB:00:00`.

Câu 3: byte cuối `E1` = 1110 0001, `F1` = 1111 0001; khác đúng 1 bit, ở byte thứ 6 (byte cuối, thuộc phần hãng gán), vị trí có trọng số 2⁴ = 16 (F1 - E1 = 16). Năm byte đầu giống nhau, cùng OUI `AA:00:00`. Hai cổng của cùng router `R-01` có hai MAC khác nhau vì mỗi cổng là một NIC.

Câu 4: 2⁴⁸ = 281474976710656 MAC; mỗi OUI có 24 bit hãng gán nên 2²⁴ = 16777216 MAC. Chấm 10 điểm mỗi ý (dạng lũy thừa 4 điểm, số thập phân 6 điểm).

Lỗi hay gặp: nhóm bit sai làm lệch byte; đếm bit 1 của (c) thiếu (F2 có 5 bit 1, BB có 6 bit 1); viết 2⁴⁸ thay cho số MAC một OUI.

### N2 (bảng: 13 điểm mỗi dòng, gồm 3 điểm bên gửi, 3 điểm bên nhận, 3 điểm số bit sai, 2 điểm kết luận, 2 điểm đúng thực tế; câu 2: 22 điểm)

| Cặp | Gửi: số bit 1, X | Nhận: số bit 1, X | Số bit sai thật | Bên nhận kết luận | Đúng thực tế? |
|---|---|---|---|---|---|
| (1) | 4, X = 0 | 4, X = 0 | 0 | Không lỗi | Đúng |
| (2) | 4, X = 0 | 3, X = 1 | 1 | Có lỗi | Đúng, phát hiện được |
| (3) | 5, X = 1 | 5, X = 1 | 2 | Không lỗi | Sai, bỏ sót 2 bit sai |
| (4) | 1, X = 1 | 4, X = 0 | 3 | Có lỗi | Đúng, phát hiện được |
| (5) | 4, X = 0 | 3, X = 1 | 1 | Có lỗi | Đúng, phát hiện được (ví dụ của nguồn) |
| (6) | 4, X = 0 | 2, X = 0 | 2 | Không lỗi | Sai, bỏ sót 2 bit sai (ví dụ của nguồn) |

Câu 2: bit chẵn lẻ phát hiện được khi số bit sai là số lẻ (1, 3, ...), bỏ sót khi số bit sai là số chẵn (2, 4, ...) vì đổi hai bit thì tính chẵn lẻ của tổng không đổi. Chấm 11 điểm mỗi ý. Bài có thêm câu "FCS thật dùng CRC, mạnh hơn" không cộng điểm nhưng là dấu hiệu tốt.

Lỗi hay gặp: so byte gửi và nhận rồi kết luận ngay "có lỗi" ở dòng (3), (6) (bên nhận không có byte gốc, chỉ có X); đếm số bit sai bằng hiệu số bit 1 (dòng 4: 4 - 1 = 3 đúng trùng hợp, dòng 3: 5 - 5 = 0 sai); đảo quy ước X.

### N3 (bảng: 16 điểm mỗi dòng, gồm 3 điểm gửi từ, 4 điểm gửi tới và loại, 3 điểm giao thức, 4 điểm kích thước, 2 điểm hợp lệ; câu 2: 20 điểm)

| Frame | Gửi từ | Gửi tới (loại MAC đích) | Giao thức tầng 3 | Kích thước | Hợp lệ? |
|---|---|---|---|---|---|
| (1) | `PC-01` | Mọi thiết bị trong LAN (broadcast) | ARP | 6 + 6 + 2 + 46 + 4 = 64 | Hợp lệ |
| (2) | `PC-01` | `SRV-01` (unicast) | IPv4 | 1518 | Hợp lệ |
| (3) | `PC-01` | `R-01`, cổng LAN (unicast) | IPv4 | 1218 | Hợp lệ |
| (4) | `SRV-01` | Một nhóm thiết bị (multicast IPv4) | IPv4 | 70 | Hợp lệ |
| (5) | `PC-02` | `R-01`, cổng LAN (unicast) | IPv4 | 1618 | Không hợp lệ, quá 1518, bị hủy |

Câu 2: ngoài dải `192.168.10.x`. Theo Session 03 Lesson 04, khi gửi sang mạng khác thì MAC đích là router còn IP đích là máy đích ở mạng kia; frame gửi tới MAC của `R-01` mà packet không dành cho chính `R-01` thì packet đang đi ra ngoài LAN Hà Nội. Ý cần có: MAC đích là router (10 điểm), IP đích ở mạng khác (10 điểm).

Lỗi hay gặp: coi frame (1) là ICMP hoặc IPv4 (Type `0806` là ARP); ghi frame (4) gửi tới `SRV-01` (nhầm MAC nguồn với MAC đích); quên frame (5) bị hủy.

### N4 (câu 1: 20 điểm, 2 điểm mỗi ô; câu 2: 45 điểm, 15 điểm mỗi yêu cầu gồm 6 điểm topology, 3 điểm số liên kết, 3 điểm chi phí, 3 điểm lý do; câu 3: 20; câu 4: 15)

| n | Hub and spoke: n - 1 | Full mesh: n(n - 1)/2 |
|---|---|---|
| 2 | 1 | 1 |
| 3 | 2 | 3 |
| 4 | 3 | 6 |
| 5 | 4 | 10 |
| 6 | 5 | 15 |

| Yêu cầu | Topology | Số liên kết | Chi phí tháng | Lý do |
|---|---|---|---|---|
| (a) | Point-to-point | 1 | 3 triệu đồng | Chỉ hai điểm; băng thông và khả năng điều khiển cao, rẻ |
| (b) | Hub and spoke, Hà Nội là trung tâm | 4 | 12 triệu đồng | Chi nhánh chủ yếu cần tới `SRV-01` ở Hà Nội; full mesh cần 10 liên kết, 30 triệu đồng |
| (c) | Full mesh | 4 · 3 / 2 = 6 | 18 triệu đồng | Mọi cặp có đường trực tiếp; hỏng một liên kết vẫn đi vòng qua văn phòng khác được |

Câu 3: hỏng liên kết Hà Nội – Đà Nẵng: chỉ Đà Nẵng mất liên lạc với Hà Nội và với mọi chi nhánh khác (10 điểm). Hỏng `R-01`: cả 4 chi nhánh mất liên lạc với Hà Nội và với nhau, vì mọi liên lạc đều đi qua trung tâm; mạng nội bộ từng văn phòng vẫn chạy (10 điểm).

Câu 4: 15 - 10 = 5 liên kết (văn phòng mới nối với cả 5 văn phòng cũ).

Lỗi hay gặp: dùng n(n - 1) quên chia 2 (5 văn phòng ra 20); chọn full mesh cho (b) vì "an toàn nhất" mà bỏ qua ngân sách; với (a) ghi hub and spoke (chấp nhận nửa điểm topology nếu ghi rõ hai điểm thì hub and spoke chính là point-to-point).

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Câu trả lời "do AI sinh" được cài 4 lỗi có chủ đích:

| Dòng | Lỗi | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| (a) | MAC 32 bit, 8 chữ số hệ 16; mâu thuẫn ngay với ví dụ có 12 chữ số | MAC dài 48 bit, viết 12 chữ số hệ 16 (6 cặp); ví dụ `AA:00:00:00:00:01` đúng | `len('AA0000000001')*4` = 48; 8 chữ số chỉ được 32 bit |
| (d) | Coi ICMP là giá trị của Type | Type cho biết giao thức tầng 3 của packet bên trong (IPv4 `0x0800`; ARP, IPv6 có giá trị khác). ICMP của lệnh ping nằm trong packet IPv4, nên frame chở ping có Type `0x0800` | Bảng các trường frame của Lesson 04; ICMP thuộc tầng 3 cùng IP (Session 03) |
| (e) | Coi FCS là một bit chẵn lẻ | FCS dài 4 byte (32 bit), tính bằng CRC; bit chẵn lẻ chỉ là ví dụ minh họa, phát hiện số bit sai lẻ và bỏ sót số bit sai chẵn | Lesson 04; ví dụ 10101100 nhận thành 10100000 bị bỏ sót (N2) |
| (f) | Broadcast là 48 bit toàn 0 | Broadcast là `FF:FF:FF:FF:FF:FF`, 48 bit toàn 1 | `format(0xFFFFFFFFFFFF,'048b').count('1')` = 48; `00:00:00:00:00:00` có 0 bit 1 |

Dòng (b), (c), (g) đúng: quyết định đúng là "giữ". Dòng (h) "đều đúng ... đưa thẳng vào tài liệu" là khẳng định không có căn cứ: quyết định đúng là "loại bỏ".

Chấm: mỗi lỗi tìm đúng và nêu đúng lý do 15 điểm (60); giữ đúng (b), (c), (g) và loại bỏ (h) 10; bản tóm tắt sửa đúng cả bốn dòng 10; nhật ký đủ bốn cột, mỗi dòng có bằng chứng (trích bài đọc, phép đếm bit, lệnh Python tự chạy) 20. Chỉ ghi "sai, đúng là ..." mà không nêu lý do: nửa điểm dòng đó. Đánh dấu sai một dòng đúng ((b), (c) hoặc (g)): trừ 5 điểm mỗi dòng. Ở (d), sinh viên chỉ sửa thành "Type ghi IP" mà không nói ICMP nằm trong packet IPv4: 10/15.

### P2 (câu 1: 30; câu 2: 35; câu 3: 35)

1. Hai NIC: card Ethernet `AA:00:00:00:00:03` và USB Wi-Fi `AA:00:00:00:00:33` (cùng số liệu với bài đọc Lesson 02); OUI của cả hai là `AA:00:00`, là MAC hư cấu, không tra hãng. Đổi dấu gạch ngang thành dấu hai chấm đúng: 10 điểm; đếm đúng 2 NIC: 10; OUI: 10. "Media disconnected" nghĩa là USB Wi-Fi chưa nối mạng không dây nào; sinh viên giải thích được thì cộng vào câu 1 trong giới hạn 30.
2. Ý cần có: MAC gắn với NIC, không gắn với máy tính (10); một máy có bao nhiêu NIC thì có bấy nhiêu MAC, `PC-03` giờ có 2 MAC (10); USB Wi-Fi là thêm một NIC có tầng 1 riêng (sóng điện từ) và tầng 2 riêng (frame, MAC riêng), không thêm tầng OSI nào (10); máy bàn không có Wi-Fi vẫn dùng mạng không dây được nhờ USB Wi-Fi (5).
3. Kết quả phải có ngày giờ, tên adapter, MAC đã che 6 chữ số cuối. Không chấm theo kết quả cụ thể. Lưu ý: Windows có thể dùng địa chỉ phần cứng ngẫu nhiên (random hardware address) cho Wi-Fi, máy ảo có adapter ảo; các MAC này có thể không tra ra hãng. Sinh viên ghi nhận đúng hiện tượng "không tra được" và nêu lý do có thể vẫn được đủ điểm. Sinh viên đăng MAC đầy đủ, không che: trừ 10 điểm (nhắc giữ thông tin thiết bị riêng tư).

### P3 (câu 1: 30; câu 2: 35; câu 3: 35)

1. Bảng k = 1 tới 8: C(8, k) = 8, 28, 56, 70, 56, 28, 8, 1; phát hiện được khi k lẻ (1, 3, 5, 7), bỏ sót khi k chẵn (2, 4, 6, 8).
2. Phát hiện 8 + 56 + 56 + 8 = 128 kiểu; bỏ sót 28 + 70 + 28 + 1 = 127 kiểu; tổng 255 = 2⁸ - 1; tỉ lệ 128/255, khoảng 50,2%. Câu "1/2 số lỗi" gần đúng chỉ khi mọi kiểu lỗi có khả năng như nhau. Thực tế không như vậy: nhiễu hay làm hỏng nhiều bit liền nhau nên lỗi 2 bit, 4 bit không hiếm, và bị bỏ sót hết; ngược lại khi lỗi hiếm thì lỗi 1 bit chiếm phần lớn. Chấm: số liệu 20, nhận xét giả định 15.
3. Ý cần có: một bit chẵn lẻ bỏ sót mọi lỗi số bit chẵn, không đủ tin cậy cho frame dài tới 1518 byte; FCS dài 4 byte (32 bit kiểm tra) tính bằng CRC trên nội dung frame; CRC phát hiện được nhiều kiểu lỗi mà bit chẵn lẻ bỏ sót, trong đó có lỗi 2 bit và lỗi nhiều bit liền nhau; bên nhận thấy FCS không khớp thì hủy frame. Không yêu cầu và không cộng điểm cho trình bày thuật toán CRC.

### P4 (câu 1: 50, 10 điểm mỗi dòng; câu 2: 25; câu 3: 25)

| Thiết bị | Khác biệt | Nguyên nhân có thể | Tầng | Việc cần làm |
|---|---|---|---|---|
| `PC-01` | Đèn cổng tắt, không vào mạng | Cáp lỏng hoặc hỏng, NIC hỏng, cổng bị lỗi | 1 | Kiểm tra cáp, đổi cáp hoặc ổ cắm, rồi đến NIC; chưa sửa sổ khi chưa rõ |
| `PC-02` | MAC đổi thành `AA:00:00:00:00:2A` | Thay card mạng: MAC gắn với NIC nên đổi theo | 2 (địa chỉ của NIC mới) | Cập nhật sổ, ghi ngày thay và người thay |
| `PC-03` | Thêm MAC `AA:00:00:00:00:33` | USB Wi-Fi là một NIC mới, có MAC riêng | 1 và 2 (NIC mới) | Bổ sung vào sổ, ghi rõ adapter nào |
| `SRV-01` | Khớp sổ | Không | Không | Không cần làm gì |
| Thiết bị lạ `00:00:0C:7A:3B:C5` | Không có trong sổ | Thiết bị có NIC do Cisco sản xuất, ai đó tự cắm; OUI chỉ cho biết hãng, không cho biết loại thiết bị hay chủ sở hữu | 2 (MAC lạ), liên quan an toàn LAN | Rút khỏi mạng hoặc báo chị Hạnh ngay, xác minh người cắm, chỉ kết nối lại khi được duyệt |

Câu 2: không đủ. Ý chấp nhận (cần 2 ý): MAC có thể bị thay bằng phần mềm nên thiết bị lạ có thể khai một MAC có trong sổ; Session 04 Lesson 03 nêu nhiều cuộc tấn công xuất phát từ bên trong LAN; sổ MAC chỉ là một dấu hiệu, cần thêm nhãn vật lý, người chịu trách nhiệm, kiểm tra định kỳ. Không yêu cầu nêu tên tính năng bảo mật của switch.

Câu 3: ví dụ: thay hoặc thêm card mạng, USB Wi-Fi phải báo và cập nhật sổ trong ngày; không tự cắm thiết bị mạng vào ổ mạng; kiểm kê MAC định kỳ hằng tháng. Chấm theo tính khả thi, mỗi quy định 12,5 điểm.

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: mô hình đúng là extended star: `SW-01` nối một switch mới ở lầu 2 của tòa nhà (tên không trùng `SW-02` của Đà Nẵng, ví dụ `SW-03`), máy ở lầu 2 nối hình sao vào switch mới; có thể dùng cổng uplink của `SW-01`. Đường nối giữa hai switch dùng cáp đồng hoặc cáp quang đều được nếu ghi đúng dạng tín hiệu. Wi-Fi khách cần một access point (ví dụ `AP-02`), tín hiệu là sóng điện từ. Thiết bị tầng 2: các switch (access point cũng làm việc ở tầng 1, 2; ghi thêm không trừ). Điểm hỏng chung: switch mới và đường nối về `SW-01`; cách giảm ảnh hưởng hợp lý: thiết bị dự phòng, nguồn dự phòng, đi cáp tránh nguồn nhiễu. Bài dùng bus hoặc ring: 0 điểm tiêu chí mô hình. Bài mô tả switch học MAC, chuyển frame (Session 10) không cộng điểm.
- S2: kiểm lại mọi số liên kết bằng công thức n - 1 (hub and spoke, router trung tâm cần n - 1 cổng WAN) và n(n - 1)/2 (full mesh, mỗi router cần n - 1 cổng WAN). Phương án lai (một phần mesh) được chấp nhận nếu sinh viên đếm đúng liên kết và nói rõ là kết hợp. Lỗi chia 2 hoặc quên chia 2: trừ ở tiêu chí tính đúng.
- S3: thứ tự đúng: Preamble và SFD (không tính vào frame), MAC đích 6, MAC nguồn 6, Type 2, Data 46-1500, FCS 4; frame 64-1518 byte. Chạy lại kích thước ba frame ví dụ bằng phép cộng. Frame broadcast phải dùng `FF:FF:FF:FF:FF:FF`; multicast IPv4 bắt đầu `01:00:5E`. Type ghi "ICMP": trừ ở tiêu chí đúng trường.
- S4: lệnh `python -c` phải là lệnh thật kèm kết quả; chấm thử ngẫu nhiên 3 thẻ bằng cách chạy lại. Thẻ gán OUI tự đặt cho một hãng thật hoặc thẻ về switch học MAC, flooding (Session 10): không tính vào 8 thẻ.

## Mức AI

C1-C4, N1-N4: AI-0 (bài tính toán và phân loại, tự làm bằng tay; Python chỉ để tự kiểm tra). P3: AI-0 câu 1-2, AI-1 câu 3. P2, P4, S1-S4: AI-1 (chỉ nhờ giải thích khái niệm; thiết kế, số liệu và lập luận tự làm). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ kèm bằng chứng.
