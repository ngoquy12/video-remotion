# Ghi chú giảng viên – Bài tập về nhà Session 13

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C1, C4, N1, N4, P1, S1. Bộ này phủ cả ba lesson: Lesson 01 (C1, N1, P1), Lesson 02 (C4, P1), Lesson 03 (N4, S1). Phương án thay thế: C2, C3, N2, N3, P3, S2 (Lesson 01: C2; Lesson 02: C3, N2, N3, S2; Lesson 03: N3, P3, S2). P2 dùng khi muốn nối lại Session 12; P4 dùng cho lớp khá, nhấn phần bảo mật.

Lesson liên quan từng bài: C1 L01; C2 L01; C3 L02; C4 L02 (link-local tự sinh của cổng router: L03); N1 L01; N2 L02; N3 L02 + L03 (gateway là link-local); N4 L03; P1 L01 + L02; P2 L01 + L02 (so với Session 12); P3 L03 (dùng EUI-64 của L02); P4 L02; S1 L03; S2 L02 + L03; S3 L03; S4 L01 + L02. Lesson 01 có 6 bài, Lesson 02 có 9 bài, Lesson 03 có 6 bài.

Bài tính toán phải có bước làm tay. Kết quả đúng mà chỉ dán kết quả Python, không có bước: tối đa 30% điểm của phần đó. Không có bài cấu hình tunnel, NAT64, định tuyến IPv6, NDP hay DAD (ngoài phạm vi); bài làm tự thêm các nội dung đó không được cộng điểm.

Mọi địa chỉ mới dùng dải tài liệu `2001:db8::/32`: `2001:db8:10::/64` (HN-NV, theo đặc tả), `2001:db8:20::/64` và khối `2001:db8:20::/48` (Đà Nẵng), `2001:db8:11::/64` (prefix mới ở N3), `2001:db8:77::/64` (Wi-Fi quán cà phê ở P4). MAC: bảng chung lấy theo đặc tả (`PC-0x`, `R-01`, `R-02`); MAC mới ở C4, N3, P1, P4 là MAC hư cấu, trừ OUI `00:00:0C` của Cisco ở C4. Ví dụ `1234.abcd.5678` của nguồn chỉ dùng làm dòng mẫu ở C4.

## Phép tính đã chạy lại

Mọi địa chỉ, phép rút gọn, khôi phục, phân loại và EUI-64 trong đề và đáp án đã chạy lại bằng `python -c` với module `ipaddress` (CPython 3.14, Windows 11, ngày 2026-11-13). EUI-64 tính bằng code: tách 6 byte MAC, đảo bit thứ 7 của byte đầu bằng phép XOR với 2 (`00000010`), chèn hai byte `ff fe` vào giữa, ghép 8 byte đầu của prefix rồi để `ipaddress` viết dạng chuẩn. Lỗi cú pháp lấy từ thông báo của `IPv6Address` (hàm `ip_address` chỉ báo chung "does not appear to be an IPv4 or IPv6 address").

Các lệnh theo thứ tự: C1; C2; C3; C4 (kèm dòng mẫu); N1 (hợp lệ hay không); N1 (hai nghĩa của địa chỉ (a)); N3 (gồm câu 2, câu 3); P1 (dòng 2, dòng 3, dòng 5, dòng 6); P1 (thông báo lỗi của dòng 2); P3; P4; S1 (kiểm tra mẫu).

```text
python -c "import ipaddress as I;[print(I.IPv6Address(a).compressed) for a in ['2001:0db8:0010:0001:0000:0000:0000:00a0','2001:0db8:0000:0000:00ff:0000:0000:0000','2001:0db8:0020:0000:0000:0abc:0000:0000','fe80:0000:0000:0000:0a10:00ff:fe00:0b01','ff02:0000:0000:0000:0000:0000:0000:0002','2001:0db8:0010:0000:1000:0000:0000:0001']]"
python -c "import ipaddress as I;[print(a,len([g for g in a.split('::')[0].split(':') if g]),len([g for g in a.split('::')[1].split(':') if g]),I.IPv6Address(a).exploded) for a in ['2001:db8:10::1','2001:db8:a::1','2001:db8:10:ab::','::1:2:3','fe80::c0a8:1','2001:db8:0:5:1::f','ff02::1']]"
python -c "import ipaddress as I;[print(a,I.IPv6Address(a) in I.ip_network('2000::/3'),I.IPv6Address(a).is_link_local,I.IPv6Address(a).is_multicast) for a in ['2001:db8:10::1','fe80::1','ff02::1','ff02::2','2001:db8:20::25','fe80::2e0:4cff:fe68:1a2b','2001:db8:10:0:a800:ff:fe00:1']];print(I.ip_network('::/0').num_addresses==2**128)"
python -c "import ipaddress as I;e=lambda m:(lambda b:bytes([b[0]^2])+b[1:3]+bytes([255,254])+b[3:])(bytes.fromhex(m.replace('.','')));[print(m,format(int(m[:2],16),'08b'),format(int(m[:2],16)^2,'08b'),I.IPv6Address(bytes(8)+e(m)).exploded[20:],str(I.IPv6Address(bytes(8)+e(m)))[2:],I.IPv6Address(b'\xfe\x80'+bytes(6)+e(m))) for m in ['1234.abcd.5678','0000.0c12.3456','0213.c4a1.7b20','5c26.0a3f.91e4','aa00.0000.00f1']]"
python -c "import ipaddress as I
for a in ['2001:db8:5::a::1','2001:db8:10:1a2b3::1','2001:0db8:0000:0000:0000:0000:0000:00c1','2001:db8:10:0:0:0:0:0:1','fe80::a800:ff:fe00:h2','2001:DB8:10:0:0:1:0:0','2001:db8:20::1:0:0:0','2001:db8:10:1:2:3:4']:
  try: c=I.IPv6Address(a).compressed;print(a,'hop le',c,c==a)
  except ValueError as x: print(a,'|',x)"
python -c "import ipaddress as I;[print(I.IPv6Address('2001:db8:5:'+'0:'*k+'a:'+'0:'*(3-k)+'1').exploded) for k in (1,2)]"
python -c "import ipaddress as I;e=lambda m:(lambda b:bytes([b[0]^2])+b[1:3]+bytes([255,254])+b[3:])(bytes.fromhex(m.replace('.','')));[print(m,str(I.IPv6Address(bytes(8)+e(m)))[2:],I.IPv6Address(I.ip_network(p).network_address.packed[:8]+e(m)),I.IPv6Address(b'\xfe\x80'+bytes(6)+e(m))) for m,p in [('aa00.0000.0002','2001:db8:10::/64'),('aa00.0000.0003','2001:db8:10::/64'),('aa00.0000.0005','2001:db8:10::/64'),('aa00.0000.0033','2001:db8:10::/64'),('aa00.0000.0002','2001:db8:11::/64')]];print(I.IPv6Address('fe80::1') in I.ip_network('2001:db8:11::/64'),I.IPv6Address('fe80::1').is_link_local)"
python -c "import ipaddress as I;print(I.IPv6Address('2001:0db8:0000:0000:00a0:0000:0000:0001').compressed);[print(I.IPv6Address('2001:db8:'+'0:'*k+'a0:'+'0:'*(4-k)+'1').exploded) for k in (1,2,3)];b=bytes.fromhex('005056c00008');[print(x,format(b[0]^x,'08b'),str(I.IPv6Address(bytes(8)+bytes([b[0]^x])+b[1:3]+bytes([255,254])+b[3:]))[2:]) for x in (2,1)];print(I.IPv6Address('ff02::1').is_multicast,I.IPv6Address('fe80::10').is_link_local,I.IPv6Address('fe80::10').is_global,I.ip_network('2001:db8:10::/64').broadcast_address)"
python -c "import ipaddress as I
try: I.IPv6Address('2001:db8::a0::1')
except ValueError as x: print(x)"
python -c "import ipaddress as I;b=bytes.fromhex('bb00000000f2');print(format(b[0],'08b'),format(b[0]^2,'08b'),I.IPv6Address(b'\xfe\x80'+bytes(6)+bytes([b[0]^2])+b[1:3]+bytes([255,254])+b[3:]),I.ip_interface('10.20.2.1/25').netmask)"
python -c "import ipaddress as I
for a in ['2001:db8:10:0:a800:ff:fe00:7','2001:db8:77:0:a800:ff:fe00:7','2001:db8:10:0:3c4d:9e21:7a0b:5f16','2001:db8:10:0:21e:c9ff:fe5a:1b2c']:
  p=I.IPv6Address(a).packed[8:];e=p[3:5]==b'\xff\xfe';m=(bytes([p[0]^2])+p[1:3]+p[5:]).hex();print(a,e,m[:4]+'.'+m[4:8]+'.'+m[8:] if e else '-',p.hex())"
python -c "import ipaddress as I;B=I.ip_network('2001:db8:20::/48');A=[I.ip_network(x) for x in ['2001:db8:20::/64','2001:db8:20:1::/64']];print(all(n.subnet_of(B) for n in A),A[0].overlaps(A[1]),B.num_addresses//A[0].num_addresses)"
```

Kết quả chính: C3 cho GUA `True False False` (thuộc `2000::/3`), link-local `False True False`, multicast `False False True`. C4 dòng mẫu ra đúng `1034:abff:fecd:5678` như nguồn. N1: bốn thông báo lỗi `At most one '::' permitted`, `At most 4 characters permitted in '1a2b3'`, `Exactly 8 parts expected without '::'` (dòng d và h), `Only hex digits permitted in 'h2'`. P1: `fe80::10` cho `is_link_local True`, `is_global False`; `ip_network('2001:db8:10::/64').broadcast_address` trả `2001:db8:10:0:ffff:ffff:ffff:ffff` (xem lỗi hay gặp của P1). P3: `fe80::b900:ff:fe00:f2`. S1 mẫu: `True False 65536`.

## Đáp án mức Cơ bản

### C1 (14 điểm mỗi dòng: 4 sau quy tắc 1, 3 các dãy nhóm 0, 3 dãy chọn, 4 cách viết chuẩn; 16 điểm câu giải thích)

| Địa chỉ | Sau quy tắc 1 | Các dãy nhóm 0 | Dãy thay bằng `::` | Cách viết chuẩn |
|---|---|---|---|---|
| (1) | `2001:db8:10:1:0:0:0:a0` | nhóm 5-7 | nhóm 5-7 | `2001:db8:10:1::a0` |
| (2) | `2001:db8:0:0:ff:0:0:0` | nhóm 3-4; nhóm 6-8 | nhóm 6-8 (dài hơn) | `2001:db8:0:0:ff::` |
| (3) | `2001:db8:20:0:0:abc:0:0` | nhóm 4-5; nhóm 7-8 | nhóm 4-5 (bằng nhau, lấy dãy trước) | `2001:db8:20::abc:0:0` |
| (4) | `fe80:0:0:0:a10:ff:fe00:b01` | nhóm 2-4 | nhóm 2-4 | `fe80::a10:ff:fe00:b01` |
| (5) | `ff02:0:0:0:0:0:0:2` | nhóm 2-7 | nhóm 2-7 | `ff02::2` |
| (6) | `2001:db8:10:0:1000:0:0:1` | nhóm 4 (một nhóm); nhóm 6-7 | nhóm 6-7 | `2001:db8:10:0:1000::1` |

Câu giải thích: chỉ bỏ số 0 bên trái; các số 0 trong `1000` đứng bên phải chữ số 1 nên mang giá trị (`1000` hệ 16 là 4096, `1` là 1).

Lỗi hay gặp: ở (2) rút dãy đứng trước (`2001:db8::ff:0:0:0`): hợp lệ nhưng không chuẩn, trừ 4 điểm ô chuẩn; ở (6) viết `2001:db8:10::1000:0:0:1` (rút nhóm 0 đứng riêng); ở (4) viết `a10` thành `a1`. Chấp nhận chữ in hoa ở cột sau quy tắc 1 nhưng trừ 1 điểm ở ô chuẩn nếu viết hoa.

### C2 (14 điểm mỗi dòng: 2 bên trái, 2 bên phải, 3 số nhóm `::` thay, 7 địa chỉ đầy đủ; 16 điểm câu nhận xét)

| Địa chỉ | Nhóm bên trái | Nhóm bên phải | `::` thay | Địa chỉ đầy đủ |
|---|---|---|---|---|
| `2001:db8:a::1` | 3 | 1 | 4 | `2001:0db8:000a:0000:0000:0000:0000:0001` |
| `2001:db8:10:ab::` | 4 | 0 | 4 | `2001:0db8:0010:00ab:0000:0000:0000:0000` |
| `::1:2:3` | 0 | 3 | 5 | `0000:0000:0000:0000:0000:0001:0002:0003` |
| `fe80::c0a8:1` | 1 | 2 | 5 | `fe80:0000:0000:0000:0000:0000:c0a8:0001` |
| `2001:db8:0:5:1::f` | 5 | 1 | 2 | `2001:0db8:0000:0005:0001:0000:0000:000f` |
| `ff02::1` | 1 | 1 | 6 | `ff02:0000:0000:0000:0000:0000:0000:0001` |

Câu nhận xét: `::` nằm ở cuối (2) hay ở đầu (3) thì một bên có 0 nhóm; vẫn tính `::` bằng 8 trừ số nhóm còn lại.

Lỗi hay gặp: viết `a` thành `a000` (thêm 0 bên phải) thay vì `000a`; ở `2001:db8:0:5:1::f` quên đếm nhóm `0` đứng riêng nên ra 3 nhóm 0.

### C3 (10 điểm mỗi dòng: 5 loại, 2,5 dấu hiệu, 2,5 phạm vi; 20 điểm phần broadcast)

| Mục | Loại | Dấu hiệu nhận biết | Phạm vi có nghĩa |
|---|---|---|---|
| (1) `2001:db8:10::1` | GUA | Thuộc prefix `2001:db8:10::/64` | Toàn cầu, qua được router (cổng `g0/1` của `R-01`) |
| (2) `fe80::1` | Link-local | Thuộc `fe80::/10` | Chỉ trên link HN-NV |
| (3) `ff02::1` | Multicast mọi nút | Giá trị `ff02::1` | Mọi thiết bị IPv6 trên link |
| (4) `ff02::2` | Multicast mọi router | Giá trị `ff02::2` | Mọi router trên link |
| (5) `2001:db8:20::25` | GUA | Thuộc prefix `2001:db8:20::/64` của Đà Nẵng | Toàn cầu, qua được router |
| (6) `fe80::2e0:4cff:fe68:1a2b` | Link-local | Thuộc `fe80::/10` | Chỉ trên một link |
| (7) `::/0` | Toàn bộ không gian IPv6 | Prefix `/0` | Mọi địa chỉ IPv6, như `0.0.0.0/0` của IPv4 |
| (8) `2001:db8:10:0:a800:ff:fe00:1` | GUA | Thuộc prefix `2001:db8:10::/64` | Toàn cầu, qua được router (GUA của `PC-01`) |

Phần broadcast: IPv6 không có địa chỉ broadcast; nhóm multicast `ff02::1` (mọi nút) có tác dụng tương tự. Chấp nhận ghi "multicast" chung cho (3), (4) nếu cột phạm vi nêu đúng nhóm nhận.

Lỗi hay gặp: coi `ff02::1` là "địa chỉ broadcast của IPv6"; coi (6) là GUA vì đuôi dài; coi `::/0` là "một địa chỉ".

### C4 (17 điểm mỗi MAC: 3 sau khi chèn, 3 byte trước, 4 byte sau, 4 đầy đủ, 3 rút gọn; 32 điểm link-local của `R-01`)

Tổng: 4 MAC × 17 = 68; link-local của `R-01` 32 (16 kết quả, 16 bước ghép `fe80::` với interface ID).

| MAC | Sau khi chèn `fffe` | Byte đầu trước | Byte đầu sau | Interface ID đầy đủ | Rút gọn |
|---|---|---|---|---|---|
| `0000.0c12.3456` | `0000.0cff.fe12.3456` | `00000000` | `00000010` | `0200:0cff:fe12:3456` | `200:cff:fe12:3456` |
| `0213.c4a1.7b20` | `0213.c4ff.fea1.7b20` | `00000010` | `00000000` | `0013:c4ff:fea1:7b20` | `13:c4ff:fea1:7b20` |
| `5c26.0a3f.91e4` | `5c26.0aff.fe3f.91e4` | `01011100` | `01011110` | `5e26:0aff:fe3f:91e4` | `5e26:aff:fe3f:91e4` |
| `aa00.0000.00f1` | `aa00.00ff.fe00.00f1` | `10101010` | `10101000` | `a800:00ff:fe00:00f1` | `a800:ff:fe00:f1` |

Link-local tự sinh của `R-01` cổng `g0/1`: `fe80::a800:ff:fe00:f1`.

Lỗi hay gặp: đảo bit thứ 8 (`00` thành `01`, ra `100:cff:...`); đếm bit 7 từ phải (`aa` thành `ea`); ở MAC (2) tưởng "đảo" nghĩa là luôn bật lên 1, ra `0213` giữ nguyên; chèn `fffe` sai chỗ (sau 2 byte thay vì sau 3 byte).

## Đáp án mức Nâng cao

### N1 (10 điểm mỗi dòng bảng; 20 điểm phần 2, 10 mỗi địa chỉ)

| Địa chỉ | Hợp lệ? | Lỗi (nếu sai) | Cách viết chuẩn | Gốc đã chuẩn? |
|---|---|---|---|---|
| (a) `2001:db8:5::a::1` | Không | `::` dùng hai lần | | |
| (b) `2001:db8:10:1a2b3::1` | Không | Nhóm `1a2b3` có 5 chữ số (tối đa 4, 16 bit) | | |
| (c) `2001:0db8:0000:...:00c1` | Có | | `2001:db8::c1` | Chưa (chưa bỏ số 0, chưa dùng `::`) |
| (d) `2001:db8:10:0:0:0:0:0:1` | Không | 9 nhóm, quá 128 bit | | |
| (e) `fe80::a800:ff:fe00:h2` | Không | `h` không phải chữ số hệ 16 | | |
| (f) `2001:DB8:10:0:0:1:0:0` | Có | | `2001:db8:10::1:0:0` | Chưa (chữ hoa, chưa rút; hai dãy dài bằng nhau nên rút dãy trước) |
| (g) `2001:db8:20::1:0:0:0` | Có | | `2001:db8:20:0:1::` | Chưa (`::` đang thay 1 nhóm, phải thay dãy 3 nhóm) |
| (h) `2001:db8:10:1:2:3:4` | Không | Chỉ 7 nhóm và không có `::` | | |

Phần 2: ngoài `::` có 5 nhóm, hai chỗ `::` chia nhau 3 nhóm 0, mỗi chỗ ít nhất 1 nhóm, nên có đúng 2 nghĩa: `2001:0db8:0005:0000:000a:0000:0000:0001` và `2001:0db8:0005:0000:0000:000a:0000:0001`.

Lỗi hay gặp: coi (g) là sai vì "phải rút dãy dài nhất" (đó là quy tắc viết chuẩn, không phải quy tắc hợp lệ); liệt kê thêm nghĩa có 0 nhóm ở một chỗ `::`; coi (c) sai vì viết đủ số 0.

### N2 (12 điểm mỗi dòng bảng: 8 lựa chọn, 4 lý do; 32 điểm thứ tự; 20 điểm thông tin RA)

| Nhu cầu | Cách lấy địa chỉ | Lý do |
|---|---|---|
| (1) | SLAAC | Chỉ cần tự có địa chỉ, DNS đã đặt tay |
| (2) | SLAAC + DHCPv6 không trạng thái | Tự tạo địa chỉ, hỏi thêm DNS từ máy chủ DHCPv6 |
| (3) | DHCPv6 có trạng thái | Máy chủ cấp, ghi nhận việc cấp và thời hạn thuê |
| (4) | SLAAC | Đơn giản nhất, không có máy chủ quản lý địa chỉ |

Thứ tự: C, E, A, D, B (bật lên chưa có GUA, gửi RS, `R-01` trả RA, ghép prefix với interface ID, có GUA). Chấm thứ tự: đúng cả 5 được 32; mỗi cặp liền kề sai trừ 8.

Thông tin RA (10 điểm mỗi ý, tối đa 20): prefix và độ dài prefix (`2001:db8:10::/64`); cách lấy địa chỉ (SLAAC, DHCPv6...); địa chỉ link-local của router (PC dùng làm gateway). Hai trong ba ý là đủ điểm.

Lỗi hay gặp: chọn DHCPv6 có trạng thái cho (2) vì "cần DNS"; xếp RA trước RS. Đề và đáp án theo cách chia ba phương thức của bài học (SLAAC không nhận DNS từ máy chủ); sinh viên tự tìm hiểu và nêu thêm rằng RA cũng có thể mang DNS (RDNSS, RFC 8106) thì không trừ điểm, khen thêm.

### N3 (60 điểm bảng: 20 mỗi máy, 5 mỗi cột interface ID, GUA, link-local, gateway; 15 điểm câu 2; 25 điểm câu 3)

| Máy | MAC | Interface ID | GUA | Link-local | Gateway |
|---|---|---|---|---|---|
| `PC-02` | `aa00.0000.0002` | `a800:ff:fe00:2` | `2001:db8:10:0:a800:ff:fe00:2/64` | `fe80::a800:ff:fe00:2` | `fe80::1` |
| `PC-03` | `aa00.0000.0003` | `a800:ff:fe00:3` | `2001:db8:10:0:a800:ff:fe00:3/64` | `fe80::a800:ff:fe00:3` | `fe80::1` |
| `PC-05` | `aa00.0000.0005` | `a800:ff:fe00:5` | `2001:db8:10:0:a800:ff:fe00:5/64` | `fe80::a800:ff:fe00:5` | `fe80::1` |

Câu 2: `2001:db8:10:0:a800:ff:fe00:33` (interface ID theo MAC mới `a800:ff:fe00:33`).

Câu 3: GUA của `PC-02` thành `2001:db8:11:0:a800:ff:fe00:2`; gateway vẫn là `fe80::1` vì gateway là link-local của `R-01`, không phụ thuộc prefix nhà mạng cấp (`fe80::1` không thuộc `2001:db8:11::/64` nhưng là link-local).

Lỗi hay gặp: viết `2001:db8:10::a800:ff:fe00:2` (rút nhóm 0 đứng riêng); ghi gateway là `2001:db8:10::1` (chấp nhận 2 trên 5 điểm ô gateway nếu giải thích là GUA của cổng router, nhưng nhắc rằng PC nhận gateway từ RA, gửi từ link-local); ở câu 2 giữ nguyên interface ID cũ.

### N4 (mỗi dòng 100/6 điểm: 2/3 cho cơ chế, 1/3 cho hai đầu, đoạn giữa và lý do)

| Nhu cầu | Hai đầu | Đoạn giữa | Cơ chế |
|---|---|---|---|
| (1) | `PC-01` cần cả hai; đích một bên IPv4, một bên IPv6 | Mạng hiểu cả hai | Dual stack |
| (2) | IPv6 và IPv6 | WAN chỉ IPv4 | Tunnel |
| (3) | Máy khách chỉ IPv6, hệ thống đặt vé chỉ IPv4 | Nhà mạng | NAT64 |
| (4) | `SRV-01` phục vụ khách IPv4 và khách IPv6 | Mạng hiểu cả hai | Dual stack |
| (5) | IPv6 và IPv6 | Mạng nhà cung cấp chỉ IPv4 | Tunnel |
| (6) | Máy chỉ IPv6, máy in chỉ IPv4 | Cùng LAN | NAT64 |

Ở (6), nếu sinh viên đề xuất thêm IPv4 cho nhóm máy mới (chuyển sang dual stack) kèm lý do rõ, cho 2/3 số điểm dòng: đề nói máy "chỉ có IPv6", nên đáp án theo đề là NAT64.

Lỗi hay gặp: chọn NAT64 cho (2), (5) vì "có IPv4 ở giữa"; chọn tunnel cho (3) (tunnel không giúp máy chỉ IPv6 nói chuyện với máy chỉ IPv4).

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Câu trả lời "do AI sinh" được cài 4 lỗi có chủ đích:

| Lỗi | Vị trí | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| `::` dùng nhiều lần | Dòng 2 | `::` chỉ dùng một lần; cách viết chuẩn `2001:db8::a0:0:0:1` | `IPv6Address('2001:db8::a0::1')` báo `At most one '::' permitted`; chuỗi của AI có 3 nghĩa (`a0` ở nhóm 4, 5 hoặc 6) |
| IPv6 có broadcast | Dòng 3 | IPv6 không có broadcast; `ff02::1` là nhóm multicast mọi nút, có tác dụng tương tự | `IPv6Address('ff02::1').is_multicast` trả `True`; RFC 4291 mục 2 |
| Đảo bit thứ 8 | Dòng 5 | Đảo bit thứ 7: byte đầu `00000000` thành `00000010`, interface ID `250:56ff:fec0:8` | Làm tay hệ 2; AI đảo bit 8 ra `00000001`, tức `150:56ff:fec0:8` |
| Link-local định tuyến ra Internet | Dòng 6 | Link-local chỉ có nghĩa trên một link, router không chuyển ra ngoài; trang cho khách bên ngoài phải dùng GUA | `IPv6Address('fe80::10').is_link_local` trả `True`, `.is_global` trả `False`; RFC 4291 mục 2.5.6 |

Dòng 1 và dòng 4 đúng, quyết định đúng là "giữ". Chấm: mỗi lỗi tìm đúng kèm bằng chứng 15 điểm (60); bản sửa đủ 6 dòng 15; nhật ký đủ bốn cột, có lệnh và kết quả tự chạy 25.

Lỗi hay gặp: dùng `ip_network('2001:db8:10::/64').broadcast_address` (trả `2001:db8:10:0:ffff:ffff:ffff:ffff`) làm "bằng chứng" IPv6 có broadcast. Thuộc tính này chỉ là địa chỉ cuối của dải, có sẵn cho cả IPv6 vì module dùng chung lớp; giao thức IPv6 không có broadcast. Sinh viên chỉ tìm được lỗi dòng 2 và 3 thường là hỏi lại AI mà không tự tính EUI-64.

### P2

Tiêu chí, 25 điểm mỗi tiêu chí: (1) bảng đúng 6 tiêu chí; (2) cặp "tương đương giả" giải thích đúng; (3) nhận xét bảo mật thận trọng, đúng; (4) dùng ví dụ cụ thể của Sao Biển (`10.20.0.1`, `203.0.113.25`, `2001:db8:10::1`, `fe80::1`).

Nội dung mong đợi của bảng: 32 bit và 2^32 với 128 bit và khoảng 3,4 × 10^38; 4 octet hệ 10 dấu chấm với 8 nhóm hệ 16 dấu hai chấm, có rút gọn; IP công cộng với GUA; RFC 1918 và `169.254.0.0/16` với link-local `fe80::/10`; broadcast `255.255.255.255` với multicast `ff02::1`; APIPA khi DHCP thất bại với link-local tự tạo và SLAAC.

Cặp mong đợi: link-local `fe80::/10` và địa chỉ riêng RFC 1918. Địa chỉ RFC 1918 đi qua được nhiều router bên trong công ty (ví dụ `10.20.0.0/23` tới `10.20.2.0/25` qua `R-01`, `R-02`), còn link-local không qua router nào; về phạm vi, link-local gần với `169.254.0.0/16` hơn. Chấp nhận cặp broadcast và `ff02::1` (một bên là broadcast, một bên là multicast các máy tham gia nhóm) nếu giải thích đúng.

Nhận xét bảo mật mong đợi: IPv6 được thiết kế có hỗ trợ IPsec nhưng không tự bật; mức an toàn phụ thuộc cấu hình và vận hành; chạy dual stack là có thêm một đường đi cần luật lọc riêng. Bài khẳng định "IPv6 an toàn hơn" hay đưa tỉ lệ phần trăm hạ tầng dùng IPv6 không có nguồn: 0 điểm tiêu chí (3).

### P3

Bốn lỗi cài sẵn:

| Vị trí | Lỗi | Hậu quả cho DN-NV |
|---|---|---|
| Đầu khối (thiếu lệnh) | Thiếu `ipv6 unicast-routing` ở cấu hình chung (`R-02` chưa từng bật IPv6) | `R-02` không chuyển tiếp IPv6, không gửi RA; máy chỉ có link-local, không có GUA |
| `no ip address` | Xóa địa chỉ IPv4 `10.20.2.1/25` của cổng | Mất dual stack; máy chỉ có IPv4 (máy in, máy cũ) mất gateway |
| `ipv6 address 2001:db8:20::1 ffff:ffff:ffff:ffff::` | Viết prefix dạng mask; IPv6 dùng `/64` liền sau địa chỉ | Lệnh bị từ chối, cổng không có GUA |
| Ghi chú gateway | Cổng IPv6 luôn có thêm link-local; PC lấy link-local (nguồn của RA) làm gateway | Ghi sai tài liệu, hỗ trợ viên kiểm tra sai chỗ khi sự cố |

Khối lệnh đã sửa (mẫu):

```text
enable
configure terminal
ipv6 unicast-routing
interface g0/1
ipv6 address 2001:db8:20::1/64
exit
```

Nếu khối của Minh đã chạy, phải thêm `ip address 10.20.2.1 255.255.255.128` trong `interface g0/1` để khôi phục IPv4. Thêm `no shutdown` không trừ điểm (cổng đang chạy IPv4 nên đã bật).

Gateway thật: MAC `bb00.0000.00f2`; chèn `fffe` được `bb00.00ff.fe00.00f2`; byte đầu `10111011` đảo bit 7 thành `10111001` = `b9`; link-local `fe80::b900:ff:fe00:f2`.

Chấm: mỗi lỗi kèm hậu quả đúng 15 điểm (60); khối lệnh sửa đúng cú pháp, giữ IPv4 20; gateway đúng kèm bước tính 20.

### P4

| Địa chỉ | Dấu hiệu EUI-64? | MAC suy ngược | Máy của Sao Biển |
|---|---|---|---|
| (1) `2001:db8:10:0:a800:ff:fe00:7` | Có: `ff:fe` ở giữa interface ID (`a800:00ff:fe00:0007`) | `aa00.0000.0007` (`a8` đảo bit 7 thành `aa`) | `PC-07` |
| (2) `2001:db8:77:0:a800:ff:fe00:7` | Có | `aa00.0000.0007` | `PC-07`, dùng ở quán cà phê |
| (3) `2001:db8:10:0:3c4d:9e21:7a0b:5f16` | Không | Không suy ngược được (ngẫu nhiên) | Không xác định |
| (4) `2001:db8:10:0:21e:c9ff:fe5a:1b2c` | Có | `001e.c95a.1b2c` (`02` đảo thành `00`) | Không có trong bảng MAC: thiết bị lạ trong HN-NV |

Dòng (1) và (2) là cùng một card mạng: prefix khác (văn phòng và quán cà phê) nhưng interface ID giống hệt. Rủi ro: interface ID theo EUI-64 giữ nguyên khi đổi mạng, nên bên ngoài theo dõi được một thiết bị qua nhiều nơi và biết MAC (cả hãng sản xuất qua OUI). Đề xuất: máy nhân viên tạo interface ID ngẫu nhiên; dòng (4) cần kiểm tra theo chính sách thiết bị lạ.

Chấm: bảng 40 (10 mỗi dòng); câu 2 20; câu 3 40 (rủi ro 20, đề xuất 20). Dấu hiệu `ff:fe` là dấu hiệu rất mạnh, không phải chứng minh tuyệt đối; sinh viên nêu ý này được khen. Bài nêu cách dùng thông tin này để theo dõi người khác: không chấm phần đó và nhắc quy định.

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: DN-NV bắt buộc `2001:db8:20::/64`; DN-WIFI là bất kỳ `/64` khác trong khối (ví dụ `2001:db8:20:1::/64`), khối có 65.536 mạng `/64`. Khối lệnh phải có `ipv6 unicast-routing`, hai `interface`, hai `ipv6 address .../64`, không có `no ip address`. Cách lấy địa chỉ hợp lý: DN-NV dùng SLAAC + DHCPv6 không trạng thái (cần DNS nội bộ) hoặc DHCPv6 có trạng thái (cần quản lý); DN-WIFI dùng SLAAC. Không yêu cầu lệnh cấu hình DHCPv6 (ngoài phạm vi). Lệnh kiểm tra mẫu ở mục phép tính, kết quả `True False 65536`.
- S2: thứ tự mong đợi: PC có link-local `fe80::` không; PC có gateway `fe80::...` không (không có nghĩa là chưa nhận RA); cổng router có `ipv6 address` và đang up; router đã có `ipv6 unicast-routing`; prefix là `/64`; cách lấy địa chỉ (SLAAC hay DHCPv6) khớp cấu hình. Kết quả `show` ghi minh họa. Phải có 2 lần thử phiếu.
- S3: mong đợi: giai đoạn 1 dual stack ở HN-NV và `SRV-01`; giai đoạn 2 tunnel cho WAN Hà Nội – Đà Nẵng; giai đoạn 3 Wi-Fi khách chỉ IPv6 với NAT64 tới hệ thống đặt vé. `PRN-01` và hệ thống đối tác giữ IPv4. Rủi ro đúng: luật lọc chỉ viết cho IPv4; RA giả mạo hay thiết bị lạ trên LAN (chỉ mức khái niệm, phòng ngừa bằng chính sách và giám sát); lộ MAC qua EUI-64. Bài có bước thực hiện tấn công: 0 điểm tiêu chí rủi ro.
- S4: giảng viên chạy lại mọi lệnh `python -c` của sinh viên. Câu EUI-64 phải có MAC có bit thứ 7 bằng 1 (byte đầu như `02`, `aa`, `5e`). Câu trùng địa chỉ trong ngân hàng hay bài đọc: trừ ở tiêu chí cuối.

## Mức AI

C1-C4, N1-N4, P3: AI-0 (bài tính toán, có một đáp án). P2, P4, S1-S4: AI-1 (chỉ nhờ AI giải thích khái niệm; tính toán và kết luận tự làm). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ kèm bằng chứng tự chạy.
