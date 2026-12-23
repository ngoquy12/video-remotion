# Ghi chú giảng viên – Bài tập về nhà Session 12

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C1, C3, N1, N2, P1, S1. Bộ này phủ cả ba lesson: Lesson 01 (C1, P1), Lesson 02 (C3, P1, S1), Lesson 03 (C3, N1, N2, P1, S1). Phương án thay thế: C2, C4, N3, N4, P2, S3. P3 dùng cho lớp đã học kỹ Session 08 (tuyến tĩnh); P4 và S2 hợp với lớp khá; S4 nên giao sau N1 và N3.

Lesson liên quan từng bài: C1 L01; C2 L01; C3 L02 + L03; C4 L03; N1 L03; N2 L03; N3 L02; N4 L01 + L02 + L03; P1 L01 + L02 + L03; P2 L02 + L03; P3 L03; P4 L01 + L02; S1 L02 + L03; S2 L01 + L02 + L03; S3 L02 + L03; S4 L02 + L03. Lesson 01 có 6 bài, Lesson 02 có 10, Lesson 03 có 12.

Không trùng bài đã giao: Session 05 C4 và N4 (kiểm RFC 1918 của 12 địa chỉ, ranh giới `172.15`, `172.32` ở mức bit), Session 07 C4 (lãng phí khi cấp theo lớp). Session 12 dùng địa chỉ mới, thêm lớp A-E, dải đặc biệt, TTL, header, và bắt buộc bằng chứng là phép `in ip_network(...)`. Các ví dụ của bài đọc Lesson 01 (5 địa chỉ trong nhật ký `R-01`, bảng chọn lớp theo số host) và Lesson 03 (`PC-03` mang `169.254.37.12`, gói ping `45 / 00 3C / 80`, vòng lặp tới `10.20.2.245` với TTL 128 từ `PC-01`) không dùng lại.

Địa chỉ `SRV-01` = `10.20.2.200` và `PC-DN-01` = `10.20.2.21` là quy ước riêng của ngân hàng này, nằm trong HN-SRV và DN-NV của kế hoạch `10.20.0.0/22` (Session 07-08). Router `ISP-1` đến `ISP-7`, số router trên đường ra Internet và các giá trị TTL trả lời là minh họa.

## Phép tính đã chạy lại

Mọi địa chỉ, số đếm, giá trị header và TTL đã chạy lại bằng `python -c` (CPython 3.14.0, Windows 11, ngày 2026-11-13). Kiểm RFC 1918 và dải đặc biệt luôn bằng phép `in ipaddress.ip_network(...)`.

C1 (octet đầu ở hệ 2 và lớp):

```text
python -c "L=['10.20.2.200','126.10.20.30','127.0.0.1','128.0.5.9','172.24.10.5','191.200.3.4','198.51.100.40','223.1.2.3','239.255.255.250','240.1.1.1'];c=lambda o:'A' if 1<=o<=126 else 'loopback' if o==127 else 'B' if o<=191 else 'C' if o<=223 else 'D' if o<=239 else 'E';[print(a,format(int(a.split('.')[0]),'08b'),c(int(a.split('.')[0]))) for a in L]"
10.20.2.200 00001010 A
126.10.20.30 01111110 A
127.0.0.1 01111111 loopback
128.0.5.9 10000000 B
172.24.10.5 10101100 B
191.200.3.4 10111111 B
198.51.100.40 11000110 C
223.1.2.3 11011111 C
239.255.255.250 11101111 D
240.1.1.1 11110000 E
```

C2 (số mạng, số host, tổng số địa chỉ từng lớp, kiểm tổng bằng 2^32, phần trăm):

```text
python -c "A=126*2**24;B=2**14*2**16;C=2**21*2**8;D=16*2**24;E=16*2**24;Z=2*2**24;print(2**7,2**7-2,2**24-2,2**14,2**16-2,2**21,2**8-2);print(A,B,C,D,E,Z,A+B+C+D+E+Z==2**32);print([round(x/2**32*100,4) for x in (A,B,C,D,E)])"
128 126 16777214 16384 65534 2097152 254
2113929216 1073741824 536870912 268435456 268435456 33554432 True
[49.2188, 25.0, 12.5, 6.25, 6.25]
```

C3 (dải RFC 1918 và dải đặc biệt chứa từng địa chỉ):

```text
python -c "import ipaddress as I;R=['10.0.0.0/8','172.16.0.0/12','192.168.0.0/16'];S=['0.0.0.0/8','127.0.0.0/8','169.254.0.0/16','224.0.0.0/4','240.0.0.0/4','255.255.255.255/32'];[print(a,[r for r in R if I.ip_address(a) in I.ip_network(r)],[s for s in S if I.ip_address(a) in I.ip_network(s)]) for a in ['10.20.2.200','172.20.14.3','172.40.1.1','192.168.1.1','11.20.0.21','169.254.33.7','127.0.0.1','225.1.2.3','255.255.255.255','203.0.113.25']]"
10.20.2.200 ['10.0.0.0/8'] []
172.20.14.3 ['172.16.0.0/12'] []
172.40.1.1 [] []
192.168.1.1 ['192.168.0.0/16'] []
11.20.0.21 [] []
169.254.33.7 [] ['169.254.0.0/16']
127.0.0.1 [] ['127.0.0.0/8']
225.1.2.3 [] ['224.0.0.0/4']
255.255.255.255 [] ['240.0.0.0/4', '255.255.255.255/32']
203.0.113.25 [] []
```

C4 (dải của các địa chỉ trong phiếu; tuyến `0.0.0.0/0` khớp mọi địa chỉ, khác dải `0.0.0.0/8`):

```text
python -c "import ipaddress as I;S=['0.0.0.0/8','127.0.0.0/8','169.254.0.0/16','224.0.0.0/4','240.0.0.0/4','255.255.255.255/32'];[print(a,[s for s in S if I.ip_address(a) in I.ip_network(s)]) for a in ['169.254.71.12','127.0.0.1','0.0.0.0','255.255.255.255','239.1.1.10','245.10.0.1']];print(I.ip_network('0.0.0.0/0').num_addresses,I.ip_address('203.0.113.25') in I.ip_network('0.0.0.0/0'),I.ip_address('203.0.113.25') in I.ip_network('0.0.0.0/8'))"
169.254.71.12 ['169.254.0.0/16']
127.0.0.1 ['127.0.0.0/8']
0.0.0.0 ['0.0.0.0/8']
255.255.255.255 ['240.0.0.0/4', '255.255.255.255/32']
239.1.1.10 ['224.0.0.0/4']
245.10.0.1 ['240.0.0.0/4']
4294967296 True False
```

N1 (TTL qua từng router; router nào hủy; số router của hai trả lời):

```text
python -c "P=[(1,64,['R-01','R-02']),(2,128,['R-01']+['ISP-%d'%i for i in range(1,8)]),(3,3,['R-01']+['ISP-%d'%i for i in range(1,8)]),(4,1,[]),(5,1,['R-01']),(6,2,['R-02','R-01'])];f=lambda t,p:next(('huy tai '+r for i,r in enumerate(p) if t-i-1==0),'toi dich TTL=%d'%(t-len(p)));[print(n,t,len(p),f(t,p)) for n,t,p in P];print(64-56,64-61)"
1 64 2 toi dich TTL=62
2 128 8 toi dich TTL=120
3 3 8 huy tai ISP-2
4 1 0 toi dich TTL=1
5 1 1 huy tai R-01
6 2 2 huy tai R-01
8 3
```

N2 (byte 1 ở hệ 2, Version, IHL, độ dài header, Total Length, dữ liệu, TTL; số router của G1, G2):

```text
python -c "G=[('G1','45','0054','7E'),('G2','45','05DC','3F'),('G3','46','0030','01'),('G4','60',None,None)];[print(g,format(int(b,16),'08b'),int(b,16)>>4,int(b,16)&15,(int(b,16)&15)*4,l and int(l,16),l and int(l,16)-(int(b,16)&15)*4,t and int(t,16)) for g,b,l,t in G];print(128-0x7E,64-0x3F)"
G1 01000101 4 5 20 84 64 126
G2 01000101 4 5 20 1500 1480 63
G3 01000110 4 6 24 48 24 1
G4 01100000 6 0 0 None None None
2 1
```

N3 (địa chỉ nào thuộc RFC 1918 và kế hoạch `10.20.0.0/22`):

```text
python -c "import ipaddress as I;R=['10.0.0.0/8','172.16.0.0/12','192.168.0.0/16'];P=['10.20.0.0/22'];[print(a,[r for r in R if I.ip_address(a) in I.ip_network(r)],[p for p in P if I.ip_address(a) in I.ip_network(p)]) for a in ['10.20.0.21','10.20.2.21','10.20.2.200','198.51.100.40','203.0.113.25']]"
10.20.0.21 ['10.0.0.0/8'] ['10.20.0.0/22']
10.20.2.21 ['10.0.0.0/8'] ['10.20.0.0/22']
10.20.2.200 ['10.0.0.0/8'] ['10.20.0.0/22']
198.51.100.40 [] []
203.0.113.25 [] []
```

N4 (số địa chỉ từng dải, phần trùng, tổng, phần trăm, số khối `/22` trong `10.0.0.0/8`):

```text
python -c "import ipaddress as I;R=['10.0.0.0/8','172.16.0.0/12','192.168.0.0/16'];S=['0.0.0.0/8','127.0.0.0/8','169.254.0.0/16','224.0.0.0/4','240.0.0.0/4','255.255.255.255/32'];n=lambda x:I.ip_network(x).num_addresses;[print(x,n(x),round(n(x)/2**32*100,4)) for x in R+S];r=sum(map(n,R));s=sum(map(n,S));print(r,round(r/2**32*100,4),s,I.ip_network(S[5]).subnet_of(I.ip_network(S[4])),s-1,r+s-1,round((r+s-1)/2**32*100,4),2**32-(r+s-1));print(n(R[0])//2**24,n(R[1])//2**16,n(R[2])//2**8,n(R[0])//n('10.20.0.0/22'))"
10.0.0.0/8 16777216 0.3906
172.16.0.0/12 1048576 0.0244
192.168.0.0/16 65536 0.0015
0.0.0.0/8 16777216 0.3906
127.0.0.0/8 16777216 0.3906
169.254.0.0/16 65536 0.0015
224.0.0.0/4 268435456 6.25
240.0.0.0/4 268435456 6.25
255.255.255.255/32 1 0.0
17891328 0.4166 570490881 True 570490880 588382208 13.6993 3706585088
1 16 256 16384
```

P1 (bằng chứng cho các dòng của câu trả lời AI):

```text
python -c "import ipaddress as I;a=I.ip_address;n=I.ip_network;print(2**32,2**7-2,[str(x) for x in (n('172.16.0.0/12')[0],n('172.16.0.0/12')[-1])],[a('169.254.33.7') in n(r) for r in ['10.0.0.0/8','172.16.0.0/12','192.168.0.0/16']],a('169.254.33.7') in n('169.254.0.0/16'),2**8-1,5*4,[str(x) for x in (n('224.0.0.0/4')[0],n('224.0.0.0/4')[-1])])"
4294967296 126 ['172.16.0.0', '172.31.255.255'] [False, False, False] True 255 20 ['224.0.0.0', '239.255.255.255']
```

P2 (lệnh của đồng nghiệp, rồi lệnh đã sửa):

```text
python -c "import ipaddress as I;[print(a, I.ip_address(a).is_private) for a in ['10.20.0.21','203.0.113.25','169.254.33.7','127.0.0.1','172.40.1.1','198.51.100.40']]"
10.20.0.21 True
203.0.113.25 True
169.254.33.7 True
127.0.0.1 True
172.40.1.1 False
198.51.100.40 True
python -c "import ipaddress as I;R=[I.ip_network(r) for r in ['10.0.0.0/8','172.16.0.0/12','192.168.0.0/16']];[print(a,any(I.ip_address(a) in r for r in R)) for a in ['10.20.0.21','203.0.113.25','169.254.33.7','127.0.0.1','172.40.1.1','198.51.100.40']]"
10.20.0.21 True
203.0.113.25 False
169.254.33.7 False
127.0.0.1 False
172.40.1.1 False
198.51.100.40 False
```

P3 (gói thứ k do `R-02` xử lý nếu k lẻ, `R-01` nếu k chẵn; router cuối cùng hủy gói; số lần qua WAN là số lần xử lý trừ 1):

```text
python -c "f=lambda t,a,b:[(k,(a,b)[(k-1)%2]) for k in range(1,t+1)][-1];c=lambda t,a:sum(1 for k in range(1,t+1) if k%2==1);print(f(64,'R-02','R-01'),c(64,'R-02'),64-c(64,'R-02'),64-1);print(f(255,'R-02','R-01'),c(255,'R-02'),255-c(255,'R-02'),255-1)"
(64, 'R-01') 32 32 63
(255, 'R-02') 128 127 254
```

P4 (nhu cầu của Sao Biển, cỡ khối, so nhu cầu thế giới, số khối `/22` trong `10.0.0.0/8`):

```text
python -c "import ipaddress as I;need=400+120+60+20+2;print(need,I.ip_network('10.20.0.0/22').num_addresses,2**32,16*10**9,round(16*10**9/2**32,2),I.ip_network('10.0.0.0/8').num_addresses//I.ip_network('10.20.0.0/22').num_addresses,4294967296-588382208)"
602 1024 4294967296 16000000000 3.73 16384 3706585088
```

## Đáp án mức Cơ bản

### C1 (10 điểm mỗi dòng: 2 octet hệ 2, 4 lớp, 2 prefix, 2 gán cho máy)

| Địa chỉ | Octet đầu ở hệ 2 | Lớp | Prefix mặc định | Gán cho máy? |
|---|---|---|---|---|
| `10.20.2.200` | `00001010` | A | /8 | Có |
| `126.10.20.30` | `01111110` | A | /8 | Có |
| `127.0.0.1` | `01111111` | Không xếp lớp: octet 127 dành cho loopback | Không áp dụng | Không, máy chỉ tự gửi cho chính nó |
| `128.0.5.9` | `10000000` | B | /16 | Có |
| `172.24.10.5` | `10101100` | B | /16 | Có |
| `191.200.3.4` | `10111111` | B | /16 | Có |
| `198.51.100.40` | `11000110` | C | /24 | Có |
| `223.1.2.3` | `11011111` | C | /24 | Có |
| `239.255.255.250` | `11101111` | D | Không có | Không, multicast |
| `240.1.1.1` | `11110000` | E | Không có | Không, dự trữ |

Lỗi hay gặp: xếp `127.0.0.1` vào lớp A vì bit đầu là `0`; xếp `126.10.20.30` vào "loopback" vì nhầm 126 với 127; xếp `172.24.10.5` là "địa chỉ riêng" thay vì ghi lớp (bài hỏi lớp, không hỏi riêng hay công cộng); viết octet đầu thiếu bit 0 ở đầu (`1010` thay vì `00001010`).

### C2 (bảng 60 điểm, 12 mỗi dòng; câu 2: 20; câu 3: 20)

| Lớp | Số mạng dùng được | Số host mỗi mạng | Tổng số địa chỉ của lớp |
|---|---|---|---|
| A | 2^7 - 2 = 126 | 2^24 - 2 = 16.777.214 | 126 × 2^24 = 2.113.929.216 |
| B | 2^14 = 16.384 | 2^16 - 2 = 65.534 | 16.384 × 2^16 = 1.073.741.824 |
| C | 2^21 = 2.097.152 | 2^8 - 2 = 254 | 2.097.152 × 2^8 = 536.870.912 |
| D | Không chia mạng | Không áp dụng | 16 × 2^24 = 268.435.456 |
| E | Không chia mạng | Không áp dụng | 16 × 2^24 = 268.435.456 |

2. Hai nhóm octet đầu 0 và 127: 2 × 2^24 = 33.554.432. Tổng 2.113.929.216 + 1.073.741.824 + 536.870.912 + 268.435.456 + 268.435.456 + 33.554.432 = 4.294.967.296 = 2^32, không thiếu không thừa.
3. A 49,22%; B 25,00%; C 12,50%; D 6,25%; E 6,25%. Chấp nhận A ghi 50% nếu sinh viên nói rõ đó là cả nửa không gian có bit đầu `0` (gồm 0 và 127).

Lỗi hay gặp: lấy 128 mạng cho lớp A; lấy 2^16 = 65.536 làm số host lớp B (quên trừ địa chỉ mạng và broadcast); tính tổng lớp bằng số mạng nhân số host đã trừ 2.

### C3 (10 điểm mỗi dòng: 4 loại, 3 dải, 3 bằng chứng)

| Địa chỉ | Loại | Dải chứa địa chỉ |
|---|---|---|
| `10.20.2.200` | Riêng | `10.0.0.0/8` |
| `172.20.14.3` | Riêng | `172.16.0.0/12` |
| `172.40.1.1` | Công cộng | Không thuộc dải nào (ngoài `172.16.0.0` – `172.31.255.255`) |
| `192.168.1.1` | Riêng | `192.168.0.0/16` |
| `11.20.0.21` | Công cộng | Không thuộc dải nào (octet đầu 11, không phải 10) |
| `169.254.33.7` | Đặc biệt | `169.254.0.0/16`, APIPA |
| `127.0.0.1` | Đặc biệt | `127.0.0.0/8`, loopback |
| `225.1.2.3` | Đặc biệt | `224.0.0.0/4`, multicast |
| `255.255.255.255` | Đặc biệt | `255.255.255.255`, broadcast (dải hẹp hơn `240.0.0.0/4`) |
| `203.0.113.25` | Công cộng (quy ước của ngân hàng) | Không thuộc RFC 1918 và không thuộc bảng dải đặc biệt |

Bằng chứng: chấp nhận mọi lệnh `python -c` dùng phép `in ipaddress.ip_network(...)` có kết quả chép nguyên. Bài dùng `is_private` mất toàn bộ điểm bằng chứng và thường sai ở `169.254.33.7`, `127.0.0.1`, `255.255.255.255`, `203.0.113.25` (cả bốn cho `True`). Ghi `255.255.255.255` là "dự trữ" được 7/10 điểm dòng đó.

### C4 (mỗi phiếu 100/6 điểm: 1/3 dải, 1/3 ý nghĩa, 1/3 việc tiếp theo)

| Phiếu | Dải hoặc cách viết | Ý nghĩa | Kết luận hoặc việc tiếp theo |
|---|---|---|---|
| (a) | `169.254.0.0/16` (APIPA) | Laptop xin địa chỉ qua DHCP thất bại, tự gán | Kiểm tra kết nối tới `AP-01` và dịch vụ DHCP; không đặt tay địa chỉ để che lỗi |
| (b) | `127.0.0.0/8` (loopback) | Chồng giao thức TCP/IP của `PC-07` chạy; gói loopback không rời máy | Lỗi nằm từ card mạng ra ngoài: kiểm tra cáp, cổng switch, cấu hình địa chỉ |
| (c) | `0.0.0.0/0` là tuyến mặc định, không phải dải `0.0.0.0/8` | Prefix 0 khớp mọi địa chỉ IPv4 (4.294.967.296 địa chỉ) | Trả lời đồng nghiệp: đây là cách viết tuyến; `203.0.113.25` khớp `0.0.0.0/0` nhưng không thuộc `0.0.0.0/8` |
| (d) | `0.0.0.0` thuộc `0.0.0.0/8`; `255.255.255.255` là broadcast | Máy chưa có địa chỉ gửi tới mọi máy trong mạng cục bộ; router không chuyển ra ngoài | Bình thường lúc máy đang xin địa chỉ, không cần xử lý |
| (e) | `224.0.0.0/4` (multicast) | Gửi tới một nhóm máy đã đăng ký nhận | Bình thường; không gán địa chỉ này cho một máy |
| (f) | `240.0.0.0/4` (dự trữ) | Không gán cho máy trên mạng thông thường | Đổi sang một địa chỉ khả dụng còn trống trong HN-NV `10.20.0.0/23` |

Lỗi hay gặp: kết luận ở (b) "card mạng tốt"; ở (c) coi tuyến mặc định là dải "mạng này"; ở (d) chỉ ghi một trong hai địa chỉ.

## Đáp án mức Nâng cao

### N1 (bảng 72 điểm, 12 mỗi dòng; câu 2: 28 điểm, 14 mỗi trả lời)

| Gói | TTL ban đầu | Các router trên đường | Kết quả |
|---|---|---|---|
| (1) | 64 | `R-01`, `R-02` | Tới `PC-DN-01` với TTL 62 |
| (2) | 128 | `R-01`, `ISP-1` đến `ISP-7` (8 router) | Tới website với TTL 120 |
| (3) | 3 | `R-01` (còn 2), `ISP-1` (còn 1), `ISP-2` (về 0) | `ISP-2` hủy gói |
| (4) | 1 | Không có router (`PRN-01` cùng HN-NV) | Tới `PRN-01` với TTL 1 |
| (5) | 1 | `R-01` (về 0) | `R-01` hủy gói |
| (6) | 2 | `R-02` (còn 1), `R-01` (về 0) | `R-01` hủy gói |

2. Website: 64 - 56 = 8 router. Máy chủ DNS: 64 - 61 = 3 router.

Lỗi hay gặp: ở (3) ghi `ISP-3` (đếm lệch một router); ở (4) trừ 1 vì nghĩ switch cũng giảm TTL; ở (5) cho rằng gói TTL 1 vẫn tới vì "chưa về 0" (router giảm trước rồi mới xét); ở (1) cộng thêm máy đích vào số lần giảm.

### N2 (bảng 60 điểm, 15 mỗi gói; câu 2: 15; câu 3: 15; câu 4: 10)

| Gói | Byte 1 (8 bit) | Version | Header (byte) | Total Length (byte) | Dữ liệu sau header (byte) | TTL |
|---|---|---|---|---|---|---|
| G1 | `0100 0101` | 4 | 5 × 4 = 20 | `00 54` = 84 | 84 - 20 = 64 | `7E` = 126 |
| G2 | `0100 0101` | 4 | 5 × 4 = 20 | `05 DC` = 1500 | 1500 - 20 = 1480 | `3F` = 63 |
| G3 | `0100 0110` | 4 | 6 × 4 = 24 | `00 30` = 48 | 48 - 24 = 24 | `01` = 1 |
| G4 | `0110 0000` | 6 | Không đọc | Không đọc | Không đọc | Không đọc |

2. G1: 128 - 126 = 2 router. G2: 64 - 63 = 1 router.
3. `R-01` giảm TTL của G3 từ 1 về 0 và hủy gói, không chuyển sang mạng khác.
4. Version bằng 6 nên G4 là gói IPv6, header có cấu trúc khác (Session 13); áp bảng IPv4 sẽ ra số vô nghĩa.

G3 có header 24 byte, dài hơn 20 byte thường gặp; sinh viên chỉ cần tính đúng 6 × 4, không cần giải thích phần thêm. Lỗi hay gặp: lấy IHL làm số byte (5 byte); quên trừ header khi tính dữ liệu; đọc `3F` thành 36 hoặc `05DC` thành 1.436.

### N3 (mỗi tình huống 100/6 điểm: 1/2 hai cột địa chỉ, 1/4 cột đổi địa chỉ, 1/4 lý do)

| Tình huống | Địa chỉ khi gói rời máy gửi | Địa chỉ bên nhận thấy | `R-01` có đổi không | Lý do |
|---|---|---|---|---|
| (1) | Nguồn `10.20.0.21` | `SRV-01` thấy `10.20.0.21` | Không | Hai mạng con nội bộ, `R-01` chỉ định tuyến |
| (2) | Nguồn `10.20.2.21` | `SRV-01` thấy `10.20.2.21` | Không | Lưu lượng Hà Nội – Đà Nẵng đi WAN nội bộ, giữ nguyên địa chỉ |
| (3) | Nguồn `10.20.0.21` | Website thấy `203.0.113.25` | Có, NAT ra ngoài | Địa chỉ riêng không được định tuyến trên Internet |
| (4) | Đích `203.0.113.25` | `PC-01` nhận với đích `10.20.0.21` | Có, đổi ngược | `R-01` nhớ phiên đã NAT để trả về đúng máy |
| (5) | Nguồn là địa chỉ của máy khách; đích `10.20.2.200` | Gói không tới `SRV-01` | Không, gói không tới `R-01` | Địa chỉ riêng không được định tuyến trên Internet |
| (6) | Cả hai máy nguồn `10.20.0.21` | Website thấy `203.0.113.25` và địa chỉ công cộng của công ty kia | `R-01` đổi cho `PC-01`; router công ty kia đổi cho máy của họ | Địa chỉ riêng dùng lại được ở mọi nơi, ra Internet đã thành hai địa chỉ công cộng khác nhau |

Lỗi hay gặp: ghi NAT ở (1), (2) vì "đi qua router là có NAT"; ở (5) ghi "R-01 chặn gói" (gói không tới được `R-01`); ở (6) kết luận hai máy xung đột địa chỉ. Không yêu cầu nêu cách cấu hình NAT.

### N4 (bảng 45 điểm, 5 mỗi dòng; câu 2: 30; câu 3: 10; câu 4: 15)

| Dải | Số địa chỉ | Tương đương | Ghi chú trùng |
|---|---|---|---|
| `10.0.0.0/8` | 2^24 = 16.777.216 | 1 mạng lớp A | Không |
| `172.16.0.0/12` | 2^20 = 1.048.576 | 16 mạng lớp B (`172.16` đến `172.31`) | Không |
| `192.168.0.0/16` | 2^16 = 65.536 | 256 mạng lớp C (`192.168.0` đến `192.168.255`) | Không |
| `0.0.0.0/8` | 2^24 = 16.777.216 | Cỡ 1 mạng /8, octet đầu 0 | Không |
| `127.0.0.0/8` | 2^24 = 16.777.216 | Cỡ 1 mạng /8, octet đầu 127 | Không |
| `169.254.0.0/16` | 2^16 = 65.536 | Cỡ 1 mạng lớp B | Không |
| `224.0.0.0/4` | 2^28 = 268.435.456 | Toàn bộ lớp D | Không |
| `240.0.0.0/4` | 2^28 = 268.435.456 | Toàn bộ lớp E | Chứa `255.255.255.255` |
| `255.255.255.255` | 1 | Một địa chỉ | Nằm trong `240.0.0.0/4`, không cộng thêm |

2. RFC 1918: 17.891.328 (0,4166%). Dải đặc biệt: 570.490.881 - 1 = 570.490.880. Tổng chung: 588.382.208, chiếm 13,6993% không gian IPv4.
3. Còn lại 4.294.967.296 - 588.382.208 = 3.706.585.088 địa chỉ. Đây mới là con số theo các bảng đã học; thực tế còn các dải dành riêng khác (ví dụ dải tài liệu `198.51.100.0/24`, `203.0.113.0/24`), nên số dùng được còn ít hơn. Sinh viên nêu được ý này cộng tối đa 5 điểm thưởng nhưng tổng không quá 100.
4. 2^24 / 2^10 = 16.384 khối.

Lỗi hay gặp: cộng `255.255.255.255` thành 570.490.881 (trừ 10 điểm câu 2); lấy 2^12 cho `/12`; ghi `172.16.0.0/12` tương đương 12 mạng lớp B.

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Câu trả lời "do AI sinh" được cài 4 lỗi có chủ đích:

| Lỗi | Dòng | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| Lớp A có 128 mạng dùng được, octet đầu 0 đến 127 | 2 | Octet đầu 1 đến 126, 126 mạng dùng được; 0 và 127 dành riêng; mỗi mạng 16.777.214 host (phần này đúng) | `2**7-2` cho 126; bài đọc Lesson 01 mục 2.3 |
| `169.254.x.x` là địa chỉ riêng RFC 1918 do DHCP cấp | 4 | `169.254.0.0/16` là APIPA, máy tự gán khi xin địa chỉ qua DHCP thất bại; không thuộc RFC 1918; router không chuyển tiếp | Phép `in` với ba dải RFC 1918 cho `[False, False, False]`, với `169.254.0.0/16` cho `True` |
| Ping `127.0.0.1` chứng tỏ card mạng và đường ra Internet tốt | 5 | Chỉ chứng tỏ chồng giao thức TCP/IP của chính máy chạy; gói không rời máy; phải ping tiếp gateway | Bài đọc Lesson 03 mục 2.1 và mục 4 (rút cáp vẫn ping loopback được) |
| TTL tối đa 256 | 7 | Tối đa 2^8 - 1 = 255; phần "mỗi router giảm 1, về 0 thì hủy" giữ nguyên | `2**8-1` cho 255; 256 cần 9 bit |

Dòng 1, 3, 6, 8 đúng, quyết định đúng là "giữ" (bằng chứng trong lệnh P1 ở mục Phép tính: 4294967296; `172.16.0.0` đến `172.31.255.255`; 20; `224.0.0.0` đến `239.255.255.255`). Dòng cuối "đã được kiểm chứng đầy đủ" là "loại bỏ" vì không có giá trị kiểm chứng và trái với 4 lỗi đã tìm ra. Dòng 7 là "sửa", không phải "loại bỏ", vì nửa sau đúng.

Chấm: mỗi lỗi tìm đúng kèm bằng chứng 15 điểm (60); bản sửa đúng cả 4 chỗ, giữ nguyên các dòng đúng 15; nhật ký đủ 9 dòng, đủ bốn cột, bằng chứng là kết quả lệnh thật hoặc dẫn chiếu đúng mục bài đọc 25. Sinh viên chỉ ra 2 lỗi TTL và 127.0.0.1 thường là hỏi lại AI khác mà không tự chạy phép `in`; sinh viên "sửa" cả dòng 3 (đổi `/12` thành `/16`) là chưa đối chiếu.

### P2

1. Kết quả tham chiếu: như mục Phép tính (Python 3.14.0): `True` cho `10.20.0.21`, `203.0.113.25`, `169.254.33.7`, `127.0.0.1`, `198.51.100.40`; `False` cho `172.40.1.1`. Kết quả `is_private` ở một số dải có thể khác giữa các phiên bản Python; chấp nhận nếu sinh viên chép nguyên và ghi phiên bản.
2. Bảng:

| Địa chỉ | `is_private` | Thuộc RFC 1918? | Thực chất là gì |
|---|---|---|---|
| `10.20.0.21` | `True` | Có (`10.0.0.0/8`) | Địa chỉ riêng của `PC-01` |
| `203.0.113.25` | `True` | Không | Dải tài liệu; trong bài là địa chỉ công cộng của Sao Biển |
| `169.254.33.7` | `True` | Không | APIPA, máy xin DHCP thất bại |
| `127.0.0.1` | `True` | Không | Loopback |
| `172.40.1.1` | `False` | Không | Công cộng, ngoài `172.16.0.0/12` |
| `198.51.100.40` | `True` | Không | Dải tài liệu; trong bài là website công khai |

3. Lệnh đã sửa như mục Phép tính: chỉ `10.20.0.21` cho `True`.
4. Ý chính: `is_private` trả `True` cho mọi địa chỉ không được định tuyến toàn cầu theo danh sách dải dành riêng (gồm loopback, link-local, dải tài liệu...), rộng hơn ba dải RFC 1918. Dùng lệnh cũ, nhật ký sẽ bỏ qua lưu lượng của địa chỉ công cộng `203.0.113.25`, website `198.51.100.40` và máy mang `169.254.x.x` (dấu hiệu DHCP lỗi), tức là bỏ sót đúng những dòng cần xem.

Chấm: 20 + 30 + 25 + 25. Lệnh sửa vẫn dùng `is_private` hoặc so chuỗi đầu địa chỉ (`startswith('172.')`) được 0 điểm câu 3.

### P3

1. TTL 64: `R-02` xử lý 32 lần, `R-01` 32 lần; `R-01` hủy gói ở lần xử lý thứ 64; gói qua đường WAN 63 lần. TTL 255: `R-02` xử lý 128 lần, `R-01` 127 lần; `R-02` hủy gói ở lần thứ 255; gói qua WAN 254 lần. Đoạn từ `PC-DN-01` tới `R-02` là LAN, không tính là qua WAN.
2. Bảng so sánh mong đợi:

| Tiêu chí | Vòng lặp tầng 3 | Vòng lặp tầng 2 |
|---|---|---|
| Đơn vị dữ liệu chạy vòng | Gói IP | Frame Ethernet |
| Trường đếm ngược | TTL 8 bit, mỗi router giảm 1 | Không có |
| Thời gian tồn tại | Hữu hạn, nhiều nhất 255 router xử lý | Không giới hạn, tới khi gỡ cáp hoặc tắt switch |
| Hậu quả | Tốn băng thông WAN, gói tới `10.20.3.0/24` bị hủy | Frame broadcast quay vòng và bị gửi tràn liên tục, switch treo rất nhanh, cả LAN ngừng |
| Cách chống | TTL có sẵn; sửa tuyến sai | STP trên switch có quản trị (học sau) |

3. Kết luận: tầng 3 tự giới hạn nhờ TTL, tầng 2 không; sửa bằng cách xóa tuyến sai (xóa cả hai tuyến tới `10.20.3.0/24`, hoặc ít nhất tuyến trên `R-01` để `R-01` không còn tuyến khớp và hủy gói ngay).

Chấm: câu 1: 40 (mỗi gói 20: số lần 10, router hủy 5, số lần qua WAN 5); câu 2: 35; câu 3: 25. Nếu sinh viên lập luận rằng `R-01` có tuyến mặc định ra nhà mạng nên sau khi xóa tuyến sai gói sẽ đi ra nhà mạng rồi bị hủy ở đó: chấp nhận, đúng với lý do địa chỉ riêng không được định tuyến trên Internet. Không yêu cầu cấu hình STP.

### P4

Tham chiếu: tổng nhu cầu 400 + 120 + 60 + 20 + 2 = 602 địa chỉ, kế hoạch đang dùng khối `/22` = 1.024 địa chỉ riêng. Mỗi máy một địa chỉ công cộng: cần ít nhất 602 địa chỉ công cộng (thực tế phải xin cả khối); địa chỉ riêng cộng NAT: 1 địa chỉ công cộng `203.0.113.25`. So sánh toàn cầu: khoảng 16 tỷ địa chỉ cần so với 4.294.967.296, gấp khoảng 3,73 lần. Dải `10.0.0.0/8` chứa 16.384 khối cỡ `/22`, và mọi công ty đều dùng lại được.

Bảng ba kỹ thuật mong đợi: địa chỉ riêng (dùng lại ở mọi mạng nội bộ, không tiêu tốn địa chỉ công cộng); NAT (nhiều máy dùng chung một địa chỉ công cộng khi ra Internet); chia mạng con (cấp vừa đủ cho từng mạng thay vì cả một lớp, ví dụ HN-SRV chỉ dùng `/27`). Hạn chế của địa chỉ riêng: máy ngoài Internet không gõ trực tiếp địa chỉ riêng được; muốn cho khách vào phải công bố qua địa chỉ công cộng (website ở `198.51.100.40`).

Chấm 4 × 25: số liệu đúng và có phép tính; mô tả ba kỹ thuật đúng, ví dụ đúng của Sao Biển; câu trả lời thực tập sinh lập luận chặt, có hạn chế; nêu đúng hướng dài hạn là IPv6 ở mức một câu (không trình bày chi tiết IPv6). Không yêu cầu cấu hình NAT.

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: phiếu tối thiểu phải có các dòng `169.254.x.x` (DHCP lỗi), `0.0.0.0` (chưa có địa chỉ), địa chỉ trong `10.20.0.0/22` (bình thường), địa chỉ riêng ngoài kế hoạch (đặt tay sai), địa chỉ công cộng trên máy nhân viên (đặt tay sai). Thứ tự kiểm tra mong đợi: `ping 127.0.0.1`, rồi `ping` gateway của mạng, rồi trang đặt tour. Trừ điểm nếu phiếu khuyên người dùng tự đặt địa chỉ tĩnh.
- S2: kiểm từng ô số liệu (126 mạng lớp A, 16.384, 2.097.152, 254, TTL tối đa 255, IHL đơn vị 4 byte). Lệnh mẫu dùng `is_private`: 0 điểm tiêu chí lệnh mẫu. Thứ tự xếp loại đúng là dải đặc biệt trước, rồi RFC 1918, còn lại là công cộng.
- S3: quy trình đủ ba lớp kiểm tra: không thuộc dải đặc biệt, thuộc RFC 1918, nằm đúng mạng con dự định và không phải địa chỉ mạng, broadcast, gateway hay địa chỉ đã cấp. Hai đề xuất bị loại phải ở hai bước khác nhau. Kết quả lệnh giống hệt từng ký tự của bạn khác: nghi sao chép.
- S4: kiểm TTL từng chặng theo đúng số router sinh viên vẽ; địa chỉ nguồn đổi từ riêng sang `203.0.113.25` đúng tại `R-01`. Bài đề xuất cách tấn công hoặc lệnh dò mạng người khác: 0 điểm tiêu chí tương ứng.

## Mức AI

C1-C4, N1-N4, P3: AI-0. P2, P4, S1-S4: AI-1 (chỉ nhờ AI giải thích khái niệm; số liệu, lệnh và kết quả tự làm). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ.
