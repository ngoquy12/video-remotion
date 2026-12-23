# Ghi chú giảng viên – Bài tập về nhà Session 05

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C1, C3, N1, N4, P1, S3. Bộ này phủ cả bốn lesson: Lesson 01 (C1, P1), Lesson 02 (N1, P1), Lesson 03 (C3, P1), Lesson 04 (N4, S3). Phương án thay thế: C2, C4, N2, N3, P2, S2 (Lesson 01: P2 dùng dãy lũy thừa; Lesson 02: C2, P2; Lesson 03: N2, S2; Lesson 04: C4, N3). C4 chứa bốn địa chỉ luyện tập có sẵn trong tài liệu nguồn (`10.15.25.123`, `10.0.0.213`, `192.168.100.200`, `172.16.15.127`); nên giao C4 ở ít nhất một lớp.

Bài nào cũng phải có các bước làm tay. Kết quả đúng mà không có bước (chỉ dán kết quả Python): tối đa 30% điểm của phần đó.

Bài không dạy subnet mask, chia mạng con, tính số host, số âm. Bài làm dùng các khái niệm này để lập luận không bị trừ điểm nếu kết quả đúng, nhưng nhắc sinh viên bám phạm vi; ở N4 câu 2 chỉ chấp nhận lập luận "12 bit đầu cố định".

## Phép tính đã chạy lại

Mọi số trong đề và đáp án đã chạy lại bằng `python -c` (CPython, Windows 11, ngày 2026-11-13). Các lệnh đã chạy (rút gọn phần in):

```text
python -c "print([(s, int(s,2)) for s in ['10110001','00011110','11111111','01000011','10000000']], 2**8)"
python -c "print(4072 == 4*10**3 + 0*10**2 + 7*10 + 2)"
python -c "for n in [45,118,203]: print(n, bin(n))"                       # cùng bảng (số bị chia, thương, dư)
python -c "for h in ['AA','F1','BB','F2','21']: print(h, format(int(h,16),'08b'), int(h,16))"
python -c "for ip in ['10.15.25.123','10.0.0.213','192.168.100.200','172.16.15.127']: print('.'.join(format(int(o),'08b') for o in ip.split('.')))"
python -c "for n in [1300,4821,13000,3000,45678]: print(n, bin(n), hex(n), [i for i in range(n.bit_length()) if n>>i&1][::-1])"
python -c "for h in ['2B7','1F4A','9C0D']: print(h, int(h,16))"
python -c "for b in ['11000000.10101000.00010100.00010101','11000000.10101000.00001010.00001010']: print('.'.join(str(int(o,2)) for o in b.split('.')))"
python -c "print(bin(260), 2**8-1)"
python -c "import ipaddress as I; n=I.ip_network('172.16.0.0/12'); print(n[0], n[-1])"
python -c "import ipaddress as I; N=[I.ip_network(x) for x in ['10.0.0.0/8','172.16.0.0/12','192.168.0.0/16']]; [print(a, [str(n) for n in N if I.ip_address(a) in n], I.ip_address(a).is_private) for a in ['172.31.200.5','172.32.0.1','172.15.255.1','10.200.3.4','192.169.10.21','8.8.8.8','1.1.1.1','203.0.113.25']]"
python -c "for o in [15,16,31,32]: print(o, format(o,'08b'))"
python -c "print(bin(5130), hex(5130), int('101001010',2), hex(int('110110100111100101',2)), int('7B4',16), hex(300), int('1000000011',2))"
python -c "for n in [4100,255,1000,65535,65536]: print(n, n.bit_length(), bin(n).count('1'))"
python -c "print(divmod(3000,16), divmod(187,16))"
```

Kết quả chính: `int('10110001',2)` = 177; `bin(45)` = `0b101101`; `bin(118)` = `0b1110110`; `bin(203)` = `0b11001011`; `int('AA',16)` = 170; `bin(1300)` = `0b10100010100`; `bin(4821)` = `0b1001011010101`; `bin(13000)` = `0b11001011001000`; `int('1F4A',16)` = 8010; `int('9C0D',16)` = 39949; `hex(3000)` = `0xbb8`; `hex(45678)` = `0xb26e`; dải `172.16.0.0/12` từ `172.16.0.0` tới `172.31.255.255`; `bin(5130)` = `0b1010000001010`; `hex(int('110110100111100101',2))` = `0x369e5`; `int('7B4',16)` = 1972; `int('1000000011',2)` = 515.

Lưu ý khi tự kiểm tra N4: `ipaddress.ip_address('203.0.113.25').is_private` trả về `True` vì Python xếp các dải dành cho tài liệu vào nhóm "không định tuyến công cộng", dù `203.0.113.0/24` không thuộc RFC 1918. Kiểm tra RFC 1918 phải dùng `ip_address(a) in ip_network('172.16.0.0/12')`, không dùng `is_private`. Có thể dùng chi tiết này để hỏi thêm sinh viên khá.

## Đáp án mức Cơ bản

### C1 (câu 1: 10 điểm; bảng: 14 điểm mỗi dòng, gồm 7 điểm tổng lũy thừa và 7 điểm giá trị; câu 3: 20 điểm)

Câu 1: 4072 = 4·10³ + 0·10² + 7·10¹ + 2·10⁰. Phải có số hạng 0·10² (thiếu: trừ 5 điểm).

| Lần đọc | Dãy bit | Tổng lũy thừa của 2 | Giá trị |
|---|---|---|---|
| (1) | 1011 0001 | 2⁷ + 2⁵ + 2⁴ + 2⁰ = 128 + 32 + 16 + 1 | 177 |
| (2) | 0001 1110 | 2⁴ + 2³ + 2² + 2¹ = 16 + 8 + 4 + 2 | 30 |
| (3) | 1111 1111 | 2⁷ + ... + 2⁰ = 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 | 255 |
| (4) | 0100 0011 | 2⁶ + 2¹ + 2⁰ = 64 + 2 + 1 | 67 |
| (5) | 1000 0000 | 2⁷ | 128 |

Câu 3: 2⁸ = 256 mã khác nhau, nhỏ nhất 0 (8 đèn tối), lớn nhất 255 (8 đèn sáng). Mỗi ý 10 điểm (số mã; nhỏ nhất và lớn nhất).

Lỗi hay gặp: đánh số vị trí từ 1 thay vì từ 0 nên (1) ra 2⁸ + 2⁶ + 2⁵ + 2¹ = 354; đọc từ phải sang trái; ghi "255 mã" (quên mã 0).

### C2 (mỗi số 30 điểm: 20 điểm bảng chia, 10 điểm kết quả; câu 3: 10 điểm)

| Số | Các lần chia (số bị chia, thương, dư) | Kết quả |
|---|---|---|
| 45 | (45, 22, 1), (22, 11, 0), (11, 5, 1), (5, 2, 1), (2, 1, 0), (1, 0, 1) | 10 1101₂ |
| 118 | (118, 59, 0), (59, 29, 1), (29, 14, 1), (14, 7, 0), (7, 3, 1), (3, 1, 1), (1, 0, 1) | 111 0110₂ |
| 203 | (203, 101, 1), (101, 50, 1), (50, 25, 0), (25, 12, 1), (12, 6, 0), (6, 3, 0), (3, 1, 1), (1, 0, 1) | 1100 1011₂ |

Câu 3, ví dụ: 10 1101₂ = 32 + 8 + 4 + 1 = 45; 111 0110₂ = 64 + 32 + 16 + 4 + 2 = 118; 1100 1011₂ = 128 + 64 + 8 + 2 + 1 = 203.

Lỗi hay gặp: đọc số dư theo thứ tự xuôi (45 ra 101101 vẫn đúng vì là số đối xứng, nên chấm kỹ 118 và 203: đọc xuôi được 0110111 và 11010011); dừng khi thương bằng 1 mà quên lần chia cuối.

### C3 (bảng 0-15: 50 điểm, trừ 5 điểm mỗi dòng sai; 5 byte: 10 điểm mỗi byte, 5 điểm hệ 2 và 5 điểm hệ 10)

Bảng 0-15: hệ 16 là 0-9 rồi A (10), B (11), C (12), D (13), E (14), F (15); hệ 2 đủ 4 bit từ 0000 tới 1111 (ví dụ 3 = 0011, 6 = 0110, 9 = 1001, 10 = 1010, 12 = 1100, 14 = 1110).

| Byte | Hệ 2 | Hệ 10 |
|---|---|---|
| `AA` | 1010 1010 | 170 |
| `F1` | 1111 0001 | 241 |
| `BB` | 1011 1011 | 187 |
| `F2` | 1111 0010 | 242 |
| `21` | 0010 0001 | 33 |

Lỗi hay gặp: coi `21` là hai mươi mốt (hệ 10); viết `F1` thành 1111 1 (thiếu ba bit 0 của chữ số 1); viết 4 bit không đủ (2 thành 10 thay vì 0010).

### C4 (25 điểm mỗi địa chỉ: 5 điểm mỗi octet, 5 điểm dải)

| Địa chỉ | Dạng nhị phân 32 bit | Dải RFC 1918 |
|---|---|---|
| `10.15.25.123` | 00001010.00001111.00011001.01111011 | `10.0.0.0/8` |
| `10.0.0.213` | 00001010.00000000.00000000.11010101 | `10.0.0.0/8` |
| `192.168.100.200` | 11000000.10101000.01100100.11001000 | `192.168.0.0/16` |
| `172.16.15.127` | 10101100.00010000.00001111.01111111 | `172.16.0.0/12` |

Lỗi hay gặp: bỏ số 0 đầu octet (10 viết thành 1010, cả địa chỉ không còn 32 bit); octet 0 viết là 0 thay vì 00000000.

## Đáp án mức Nâng cao

### N1 (mỗi số 33 điểm: 15 điểm bảng trừ, 8 điểm vị trí, 10 điểm kết quả và số bit; trình bày gọn 1 điểm)

| Số | Các bước trừ | Vị trí có bit 1 | Kết quả | Số bit |
|---|---|---|---|---|
| 1300 | 1300 - 1024 = 276; 276 - 256 = 20; 20 - 16 = 4; 4 - 4 = 0 | 10, 8, 4, 2 | 101 0001 0100₂ | 11 |
| 4821 | 4821 - 4096 = 725; 725 - 512 = 213; 213 - 128 = 85; 85 - 64 = 21; 21 - 16 = 5; 5 - 4 = 1; 1 - 1 = 0 | 12, 9, 7, 6, 4, 2, 0 | 1 0010 1101 0101₂ | 13 |
| 13000 | 13000 - 8192 = 4808; 4808 - 4096 = 712; 712 - 512 = 200; 200 - 128 = 72; 72 - 64 = 8; 8 - 8 = 0 | 13, 12, 9, 7, 6, 3 | 11 0010 1100 1000₂ | 14 |

Lỗi hay gặp: 1300 chọn 2048 (vượt quá số đang xét); quên các bit 0 ở giữa (1300 ra 1011 = 4 bit); nhóm 4 bit từ trái (1300 ra 1010 0010 100); 13000 dùng 4096 hai lần thay vì 8192 + 4096.

### N2 (câu 1: 45 điểm, 15 điểm mỗi mã; câu 2: 55 điểm, 3000 được 25, 45678 được 30)

| Mã đơn | Phép tính | Hệ 10 |
|---|---|---|
| `2B7` | 2·256 + 11·16 + 7·1 = 512 + 176 + 7 | 695 |
| `1F4A` | 1·4096 + 15·256 + 4·16 + 10·1 = 4096 + 3840 + 64 + 10 | 8010 |
| `9C0D` | 9·4096 + 12·256 + 0·16 + 13·1 = 36864 + 3072 + 0 + 13 | 39949 |

Câu 2:

- 3000 = 2048 + 512 + 256 + 128 + 32 + 16 + 8 (ướm số 7 bước: còn lại 952, 440, 184, 56, 24, 8, 0); dãy bit 1011 1011 1000₂; nhóm 4 bit từ phải: 1011 = B, 1011 = B, 1000 = 8; kết quả `BB8`.
- 45678 = 32768 + 8192 + 4096 + 512 + 64 + 32 + 8 + 4 + 2 (9 bước: còn lại 12910, 4718, 622, 110, 46, 14, 6, 2, 0); dãy bit 1011 0010 0110 1110₂; 1011 = B, 0010 = 2, 0110 = 6, 1110 = E; kết quả `B26E`.

Lỗi hay gặp: `1F4A` dùng 16 làm trọng số của chữ số thứ ba từ phải (đúng là 256); `9C0D` bỏ số hạng 0·16 rồi dồn vị trí, tính 9·256 + 12·16 + 13; 45678 quên các bit 0 ở vị trí 14, 11, 10, 8, 7, 4, 0.

### N3 (câu 1: 36 điểm, 12 điểm mỗi địa chỉ; câu 2: 40 điểm, mỗi địa chỉ 12 điểm đổi và 8 điểm tên thiết bị; câu 3: 24 điểm)

| Địa chỉ | Nhị phân 32 bit |
|---|---|
| `192.168.10.21` | 11000000.10101000.00001010.00010101 |
| `192.168.20.1` | 11000000.10101000.00010100.00000001 |
| `192.168.10.50` | 11000000.10101000.00001010.00110010 |

Câu 2: `11000000.10101000.00010100.00010101` = `192.168.20.21`, là `PC-DN-01`; `11000000.10101000.00001010.00001010` = `192.168.10.10`, là `SRV-01`.

Câu 3: không hợp lệ. Mỗi octet chỉ có 8 bit nên giá trị lớn nhất là 2⁸ - 1 = 255; số 260 = 1 0000 0100₂ cần 9 bit, không đặt vừa một octet. Ý cần có: 8 bit, lớn nhất 255, 260 cần 9 bit (8 điểm mỗi ý).

Lỗi hay gặp: octet 10 đổi thành 1010 (thiếu bốn số 0 đầu); nhầm 00010100 (20) với 00001010 (10) nên ghi nhầm `PC-DN-01` thành máy ở Hà Nội.

### N4 (câu 1: 64 điểm, 8 điểm mỗi dòng gồm 5 điểm dải và 3 điểm ghi chú; câu 2: 36 điểm)

| Địa chỉ | Dải RFC 1918 | Ghi chú |
|---|---|---|
| `172.31.200.5` | `172.16.0.0/12` | Octet 2 là 31, vẫn trong dải 16-31 |
| `172.32.0.1` | Không thuộc | Octet 2 là 32, vừa qua cuối dải |
| `172.15.255.1` | Không thuộc | Octet 2 là 15, trước đầu dải |
| `10.200.3.4` | `10.0.0.0/8` | Chỉ cần octet 1 là 10 |
| `192.169.10.21` | Không thuộc | Octet 2 là 169, không phải 168; dễ đọc nhầm với địa chỉ `PC-01` |
| `8.8.8.8` | Không thuộc | DNS công cộng của Google (`dns.google`) |
| `1.1.1.1` | Không thuộc | DNS công cộng của Cloudflare (`one.one.one.one`) |
| `203.0.113.25` | Không thuộc | Địa chỉ công cộng của văn phòng Hà Nội trong bối cảnh (dải dành cho tài liệu) |

Câu 2:

| Octet 2 | 8 bit | 4 bit đầu |
|---|---|---|
| 15 | 0000 1111 | 0000 (khác) |
| 16 | 0001 0000 | 0001 |
| 31 | 0001 1111 | 0001 |
| 32 | 0010 0000 | 0010 (khác) |

12 bit đầu cố định gồm 8 bit của octet 1 (172 = 10101100) và 4 bit đầu của octet 2 (0001). 4 bit sau của octet 2 thay đổi từ 0000 tới 1111, nên octet 2 đi từ 0001 0000 = 16 tới 0001 1111 = 31. Địa chỉ đầu `172.16.0.0`, địa chỉ cuối `172.31.255.255` (kiểm bằng `ipaddress`: `n[0]`, `n[-1]`). Chấm: bảng 4 dòng 16 điểm, giải thích 12 bit 10 điểm, địa chỉ đầu và cuối 10 điểm.

Lỗi hay gặp: nhớ sai dải là `172.16.0.0` tới `172.16.255.255` (như `/16`) nên xếp `172.31.200.5` vào "không thuộc"; coi mọi địa chỉ bắt đầu bằng 172 là địa chỉ riêng; kiểm `203.0.113.25` bằng `is_private` rồi kết luận thuộc RFC 1918 (xem lưu ý ở mục phép tính).

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Lời giải "do AI sinh" được cài 4 lỗi có chủ đích:

| Dòng | Lỗi | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| (a) | Quên các ô 0 ở giữa: chỉ ghi 9 bit, bỏ mất nhóm 0000 ở vị trí 7 đến 4 | 5130 = 1 0100 0000 1010₂ (13 bit, vị trí 12 đến 0) | `bin(5130)` = `0b1010000001010`; `int('101001010',2)` = 330, khác 5130 |
| (b) | Nhóm 4 bit từ trái, nhóm cuối chỉ còn 2 bit | Nhóm từ phải: 11 0110 1001 1110 0101, được 3 6 9 E 5, kết quả `369E5` | `hex(int('110110100111100101',2))` = `0x369e5` |
| (c) | Nhầm chữ số hệ 16: B = 12 | B = 11: 7·256 + 11·16 + 4 = 1792 + 176 + 4 = 1972 | `int('7B4',16)` = 1972 |
| (e) | Sai trọng số: lấy số đèn (10) làm số mũ của bit đầu; dãy 10 bit có vị trí từ 9 tới 0 | 2⁹ + 2¹ + 2⁰ = 512 + 2 + 1 = 515 | `int('1000000011',2)` = 515 |

Dòng (d) đúng, quyết định đúng là "giữ" (`hex(300)` = `0x12c`). Dòng cuối "Tất cả kết quả ... chính xác" là khẳng định không có căn cứ: quyết định đúng là "loại bỏ".

Chấm: mỗi lỗi tìm đúng và nêu đúng loại lỗi 15 điểm (60); giữ đúng dòng (d) và loại bỏ dòng cuối 10; lời giải sửa đúng cả bốn dòng 10; nhật ký đủ bốn cột, mỗi dòng có phép tính tay và kết quả Python tự chạy 20. Sinh viên chỉ ghi "sai, kết quả đúng là ..." mà không nêu loại lỗi (quên ô 0, nhóm từ trái, nhầm A-F, sai trọng số) được nửa điểm dòng đó. Sinh viên đánh dấu (d) là sai: trừ 5 điểm.

### P2 (câu 1: 30; câu 2: 20; câu 3: 25; câu 4: 25)

| Số | Kết quả hệ 2 | Số bước chia 2 | Số bước ướm số |
|---|---|---|---|
| 4100 | 1 0000 0000 0100₂ | 13 | 2 (4096, 4) |
| 255 | 1111 1111₂ | 8 | 8 (128, 64, 32, 16, 8, 4, 2, 1) |
| 1000 | 11 1110 1000₂ | 10 | 6 (512, 256, 128, 64, 32, 8) |

Câu 3: 65536 = 2¹⁶ = 1 và 16 số 0 (17 bit): chia 2 cần 17 bước, ướm số 1 bước. 65535 = 2¹⁶ - 1 = 16 bit 1: chia 2 cần 16 bước, ướm số 16 bước.

Câu 4, ý cần có: số bước chia 2 bằng số bit của kết quả; số bước ướm số bằng số bit 1; ướm số ít bước hơn khi kết quả có nhiều bit 0 (số gần với một lũy thừa của 2), hai cách bằng nhau khi mọi bit là 1. Chấp nhận thêm ý: ướm số đòi thuộc dãy lũy thừa của 2, chia 2 làm máy móc, ít nhầm hơn khi chưa thuộc dãy. Kết luận "ướm số luôn nhanh hơn" chỉ được nửa điểm câu 4.

### P3 (câu 1: 30; câu 2: 35; câu 3: 35)

Câu 1: MAC 48 bit: 48 ký tự ở hệ 2, 12 ký tự ở hệ 16. IPv4 `192.168.10.21`: 13 ký tự ở dạng thập phân có dấu chấm, 35 ký tự ở dạng 32 bit có 3 dấu chấm. Câu 2: 16 = 2⁴ nên 4 bit có đúng 16 tổ hợp (0000 tới 1111), mỗi tổ hợp ứng một chữ số 0-F; đọc MAC theo từng chữ số hệ 16 là biết ngay 4 bit tương ứng, không phải tính cả số; mỗi byte đúng 2 chữ số. Câu 3: chia 16 lấy dư: 3000 = 187·16 + 8; 187 = 11·16 + 11; 11 = 0·16 + 11; đọc ngược được B B 8, kết quả `BB8`; ít bước nhưng phải nhẩm chia cho 16. Đường vòng: nhiều bước hơn (ướm số rồi nhóm bit) nhưng mỗi bước là phép trừ và tra bảng 4 bit, ít nhầm; cùng ra `BB8`. Chấm theo đủ ý, phép tính đúng; không yêu cầu nói đường nào "tốt hơn".

### P4 (câu 1: 25; câu 2: 25; câu 3: 20; câu 4: 30)

1. Kết quả của sinh viên phải có ngày giờ, chép nguyên văn. Kết quả tham chiếu (2026-11-13): `nslookup 8.8.8.8 1.1.1.1` trả `Server: one.one.one.one`, `Address: 1.1.1.1`, `Name: dns.google`, `Address: 8.8.8.8`; `nslookup 1.1.1.1 1.1.1.1` trả `Name: one.one.one.one`, `Address: 1.1.1.1`. Mạng của sinh viên chặn truy vấn tới 1.1.1.1 thì ghi lại thông báo lỗi và giải thích, vẫn được điểm câu 1.
2. Hai dòng đầu: máy chủ DNS được hỏi (1.1.1.1, tên `one.one.one.one`, của Cloudflare). Hai dòng sau: câu trả lời, địa chỉ 8.8.8.8 có tên `dns.google` (của Google). Sinh viên hiểu ngược (8.8.8.8 là máy được hỏi): 0 điểm câu 2.
3. `8.8.8.8` = 00001000.00001000.00001000.00001000; `1.1.1.1` = 00000001.00000001.00000001.00000001; cả hai không thuộc RFC 1918, là địa chỉ công cộng.
4. Ý cần có: `8.8.8.8` là địa chỉ công cộng đã thuộc về DNS của Google, đặt cho `SRV-01` thì máy trong văn phòng muốn hỏi DNS `8.8.8.8` sẽ bị nhầm sang `SRV-01` hoặc không ra được Internet; mạng nội bộ phải dùng địa chỉ riêng RFC 1918 (ra Internet qua NAT của `R-01`, Session 01); địa chỉ đúng cho `SRV-01` là `192.168.10.10` như bảng địa chỉ. Không yêu cầu nêu chi tiết bảng định tuyến.

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: số đèn n phải là số nhỏ nhất có 2ⁿ >= số trạng thái (6 hoặc 7 trạng thái cần 3 đèn, 8 trạng thái vẫn 3 đèn, 9 trạng thái cần 4 đèn). Trạng thái "bình thường" không nên là 000 (đèn hỏng hoặc mất điện cũng ra 000): bài nào tự nêu được điều này cộng vào tiêu chí "sát thực tế". Kiểm tra mọi dãy bit trong bảng mã đổi đúng.
- S2: phải có đủ sáu hướng: 2 sang 10, 10 sang 2 (chia 2 và ướm số), 2 sang 16, 16 sang 2, 16 sang 10, và 10 sang 16. Chạy lại mọi ví dụ bằng Python khi chấm; ví dụ trùng số trong ngân hàng bài: trừ ở tiêu chí ví dụ.
- S3: chấp nhận mọi dải RFC 1918 không trùng `192.168.10.x` và `192.168.20.x`, ví dụ `192.168.30.x` hoặc `10.30.0.x`. Router nên dùng `.1` theo quy ước của Sao Biển (không bắt buộc). Octet `0` hoặc `255` ở vị trí thứ tư, hoặc octet lớn hơn 255: trừ ở tiêu chí đổi đúng. Bài dùng subnet mask làm lý do chính: trừ ở tiêu chí lập luận.
- S4: lệnh Python phải là lệnh thật kèm kết quả; chấm thử ngẫu nhiên 3 thẻ bằng cách chạy lại. Thẻ về RFC 1918 kiểm bằng `in ip_network(...)`, không bằng `is_private`.

## Mức AI

C1-C4, N1-N4, P2: AI-0 (bài tính toán, tự làm bằng tay; Python chỉ để tự kiểm tra). P3, P4, S1-S4: AI-1 (chỉ nhờ giải thích khái niệm). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ kèm phép tính tay và kết quả Python tự chạy.
