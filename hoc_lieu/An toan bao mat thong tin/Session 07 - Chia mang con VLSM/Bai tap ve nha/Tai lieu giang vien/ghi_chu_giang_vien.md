# Ghi chú giảng viên – Bài tập về nhà Session 07

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C1, C3, N1, N3, P1, S1. Bộ này phủ cả ba lesson: Lesson 01 (C1), Lesson 02 (C3, N1 phần chọn prefix, S1), Lesson 03 (N1, N3, P1, S1). Phương án thay thế: C2, C4, N2, N4, P3, S3 (Lesson 01: C4; Lesson 02: N2 bước 1; Lesson 03: C2, N2, N4, P3, S3). P2 dùng khi lớp còn yếu phần chia đều của Session 06; P4 dùng cho lớp khá.

Lesson liên quan từng bài: C1 L01; C2 L03 (bảng mask, dùng thêm Session 06); C3 L02; C4 L01; N1 L02 + L03; N2 L02 + L03; N3 L03; N4 L03; P1 L02 + L03; P2 L01 (so với chia đều Session 06); P3 L03 (dùng thêm Session 06: địa chỉ mạng, broadcast); P4 L02; S1 L02 + L03; S2 L01; S3 L03; S4 L01-L03. Mỗi lesson có ít nhất 4 bài.

Bài nào cũng phải có bước làm tay. Kết quả đúng mà chỉ dán kết quả Python, không có bước: tối đa 30% điểm của phần đó. Không có bài về định tuyến tĩnh, bảng định tuyến (Session 08); bài làm tự thêm lệnh `ip route` không được cộng điểm.

Các khối dùng trong ngân hàng đều mới, không trùng ví dụ nguồn (`192.168.0.0/22` với 500/200/100/15/2) và kế hoạch bối cảnh (`10.20.0.0/22`): `172.16.64.0/23` (Cần Thơ), `172.16.40.0/22` (Hải Phòng), `10.50.16.0/21` (TP. Hồ Chí Minh), `10.70.0.0/22` (Vinh), `172.20.8.0/23` (Bình Dương), `10.80.4.0/22` (Quảng Ninh), `192.168.40.0/24` (kho Đà Nẵng), `10.90.0.0/23` (Đà Lạt).

## Phép tính đã chạy lại

Mọi số trong đề và đáp án đã chạy lại bằng `python -c` với module `ipaddress` (CPython, Windows 11, ngày 2026-11-13). Với mỗi bảng VLSM, lệnh in từng mạng con (mạng, mask, số host tối đa, khả dụng đầu, khả dụng cuối, broadcast, đủ số host cần hay không), rồi in một dòng gồm: mọi mạng nằm trong khối, có cặp nào chồng lấn không, tổng địa chỉ dự phòng, tổng địa chỉ đã cấp cộng dự phòng, đã cấp cộng dự phòng gộp lại có đúng bằng khối không. Kết quả kiểm tra của mọi bảng VLSM là `True False <dự phòng> <cỡ khối> True`.

Các lệnh theo thứ tự: C1; C2 (hai lệnh); C3; C4; N1; N2; N3; N4; P1 (bảng AI); P1 (bảng đúng); P2 (chia đều); P2 (VLSM); P3; P4.

```text
python -c "[print(n,next((2**k-2,k,32-k) for k in range(2,13) if 2**k-2>=n)) for n in [2,9,30,31,62,120,255,700]]"
python -c "import ipaddress as I;[print(p,I.ip_network('0.0.0.0/%d'%p).netmask,format(int(str(I.ip_network('0.0.0.0/%d'%p).netmask).split('.')[(p-1)//8]),'08b'),2**(32-p),2**(32-p)-2) for p in [22,19,20,21,23,25,26,28,30]]"
python -c "import ipaddress as I;[print(m,I.ip_network('0.0.0.0/'+m).prefixlen) for m in ['255.255.192.0','255.255.255.224','255.255.255.248']];print(format(253,'08b'))"
python -c "import itertools as T;S=[256,128,64,32,16,4];print(list(T.accumulate(S)),512-sum(S),sum(S)-128+256)"
python -c "import math;[print(n,254-n,32-math.ceil(math.log2(n+2)),2**math.ceil(math.log2(n+2))-2-n) for n in [12,45,100,2]];print(4*256,16+64+128+4)"
python -c "import ipaddress as I;B=I.ip_network('172.16.40.0/22');M=[I.ip_network(x) for x in ['172.16.40.0/23','172.16.42.0/25','172.16.42.128/26','172.16.42.192/28','172.16.42.208/30']];H=[300,100,40,12,2];D=[I.ip_network(x) for x in ['172.16.42.212/30','172.16.42.216/29','172.16.42.224/27','172.16.43.0/24']];A=M+D;[print(n,n.netmask,n.num_addresses-2,n[1],n[-2],n.broadcast_address,n.num_addresses-2>=h) for n,h in zip(M,H)];print(all(n.subnet_of(B) for n in A),any(a.overlaps(b) for i,a in enumerate(A) for b in A[i+1:]),sum(n.num_addresses for n in D),sum(n.num_addresses for n in A),list(I.collapse_addresses(A))==[B])"
python -c "import ipaddress as I;B=I.ip_network('10.50.16.0/21');M=[I.ip_network(x) for x in ['10.50.16.0/22','10.50.20.0/23','10.50.22.0/24','10.50.23.0/26','10.50.23.64/27','10.50.23.96/30','10.50.23.100/30']];H=[900,400,230,60,28,2,2];D=[I.ip_network(x) for x in ['10.50.23.104/29','10.50.23.112/28','10.50.23.128/25']];A=M+D;[print(n,n.netmask,n.num_addresses-2,n[1],n[-2],n.broadcast_address,n.num_addresses-2>=h) for n,h in zip(M,H)];print(all(n.subnet_of(B) for n in A),any(a.overlaps(b) for i,a in enumerate(A) for b in A[i+1:]),sum(n.num_addresses for n in D),sum(n.num_addresses for n in A),list(I.collapse_addresses(A))==[B])"
python -c "import ipaddress as I;[print(n,I.ip_network(n).netmask,I.ip_network(n)[1],I.ip_network(n)[2]) for n in ['10.70.3.0/30','10.70.0.0/23','10.70.2.0/24']];g=I.ip_interface('10.70.0.1/255.255.255.0');print(g.network,I.ip_address('10.70.1.50') in g.network,I.ip_address('10.70.1.50') in I.ip_network('10.70.0.0/23'))"
python -c "import ipaddress as I;B=I.ip_network('172.20.8.0/23');M=[I.ip_network(x) for x in ['172.20.8.0/24','172.20.9.0/26','172.20.9.64/30','172.20.9.128/26','172.20.9.96/27','172.20.9.68/30']];H=[200,40,2,50,20,2];D=[I.ip_network(x) for x in ['172.20.9.72/29','172.20.9.80/28','172.20.9.192/26']];A=M+D;[print(n,n.netmask,n.num_addresses-2,n[1],n[-2],n.broadcast_address,n.num_addresses-2>=h) for n,h in zip(M,H)];print(all(n.subnet_of(B) for n in A),any(a.overlaps(b) for i,a in enumerate(A) for b in A[i+1:]),sum(n.num_addresses for n in D),sum(n.num_addresses for n in A),list(I.collapse_addresses(A))==[B])"
python -c "import ipaddress as I;A=[I.ip_network(x) for x in ['10.80.4.0/30','10.80.4.8/29','10.80.4.0/24','10.80.5.0/25','10.80.5.128/27']];print([(str(a),str(b)) for i,a in enumerate(A) for b in A[i+1:] if a.overlaps(b)],A[3].netmask,A[4].num_addresses-2)"
python -c "import ipaddress as I;B=I.ip_network('10.80.4.0/22');M=[I.ip_network(x) for x in ['10.80.4.0/24','10.80.5.0/25','10.80.5.128/26','10.80.5.192/29','10.80.5.200/30']];H=[250,120,50,6,2];D=[I.ip_network(x) for x in ['10.80.5.204/30','10.80.5.208/28','10.80.5.224/27','10.80.6.0/23']];A=M+D;[print(n,n.netmask,n.num_addresses-2,n[1],n[-2],n.broadcast_address,n.num_addresses-2>=h) for n,h in zip(M,H)];print(all(n.subnet_of(B) for n in A),any(a.overlaps(b) for i,a in enumerate(A) for b in A[i+1:]),sum(n.num_addresses for n in D),sum(n.num_addresses for n in A),list(I.collapse_addresses(A))==[B])"
python -c "import ipaddress as I;B=I.ip_network('192.168.40.0/24');[print(p,len(list(B.subnets(new_prefix=p))),2**(32-p)-2) for p in [25,26]]"
python -c "import ipaddress as I;B=I.ip_network('192.168.40.0/24');M=[I.ip_network(x) for x in ['192.168.40.0/25','192.168.40.128/26','192.168.40.192/27','192.168.40.224/30']];H=[100,50,20,2];D=[I.ip_network(x) for x in ['192.168.40.228/30','192.168.40.232/29','192.168.40.240/28']];A=M+D;[print(n,n.netmask,n.num_addresses-2,n[1],n[-2],n.broadcast_address,n.num_addresses-2>=h) for n,h in zip(M,H)];print(all(n.subnet_of(B) for n in A),any(a.overlaps(b) for i,a in enumerate(A) for b in A[i+1:]),sum(n.num_addresses for n in D),sum(n.num_addresses for n in A),list(I.collapse_addresses(A))==[B])"
python -c "import ipaddress as I;N={k:I.ip_network(v) for k,v in [('NV','10.90.0.0/24'),('WIFI','10.90.1.0/26'),('SRV','10.90.1.64/28'),('WAN','10.90.1.80/30')]};[print(a,I.ip_interface(a).network,[k for k,n in N.items() if I.ip_interface(a).ip in n],[k for k,n in N.items() if I.ip_interface(a).ip==n.broadcast_address]) for a in ['10.90.1.70/26','10.90.0.255/24','10.90.1.65/24','10.90.1.20/26','10.90.1.84/30']];print(I.ip_network('10.90.1.0/24').overlaps(N['WIFI']),I.ip_address('10.90.1.1') in I.ip_network('10.90.1.64/26'))"
python -c "import math;f=lambda n:2**math.ceil(math.log2(n+2));g=[math.ceil(n*1.3) for n in [140,60,25]];print([f(n) for n in [140,60,25,2,2]],sum(f(n) for n in [140,60,25,2,2]),g,[f(n) for n in g],sum(f(n) for n in g)+8)"
```

Kết quả chính: dòng kiểm tra của N1 `True False 300 1024 True`; N2 `True False 152 2048 True`; N4 `True False 88 512 True`; P1 bảng đúng `True False 564 1024 True`; P2 `True False 28 256 True`. Bảng AI của P1 có hai cặp chồng lấn: (`10.80.4.0/30`, `10.80.4.0/24`) và (`10.80.4.8/29`, `10.80.4.0/24`); mask đúng của `/25` là 255.255.255.128; `/27` chỉ có 30 host. Mask 255.255.253.0 không tạo được mạng (`ipaddress` báo lỗi) vì 253 = `11111101`.

## Đáp án mức Cơ bản

### C1 (10 điểm mỗi dòng: 3 số host tối đa, 2 k, 3 prefix, 2 còn trống; 20 điểm phần giải thích)

| Nhóm | Số host cần | Số host tối đa chọn | k | Prefix | Còn trống |
|---|---|---|---|---|---|
| (1) | 2 | 2 | 2 | /30 | 0 |
| (2) | 9 | 14 | 4 | /28 | 5 |
| (3) | 30 | 30 | 5 | /27 | 0 |
| (4) | 31 | 62 | 6 | /26 | 31 |
| (5) | 62 | 62 | 6 | /26 | 0 |
| (6) | 120 | 126 | 7 | /25 | 6 |
| (7) | 255 | 510 | 9 | /23 | 255 |
| (8) | 700 | 1022 | 10 | /22 | 322 |

Giải thích: 30 = 2^5 - 2 nên 5 bit host vừa đủ (/27); 31 lớn hơn 30 nên phải dùng 6 bit host, số host tối đa nhảy lên 62 (/26).

Lỗi hay gặp: chọn theo dãy 2^k thay vì 2^k - 2 (nhóm (3) chọn 32, ra /27 nhưng lập luận sai; nhóm (5) chọn 64 rồi cho rằng 62 host vừa /26 là "thiếu 2"); nhóm (7) chọn /24 vì 255 "gần 254".

### C2 (phần 1: 8 điểm mỗi dòng, gồm mask 4, octet ranh giới 2, hai số đếm 2; phần 2: 9 điểm mỗi dòng)

| Prefix | Mask thập phân | Octet ranh giới (hệ 2) | Tổng số địa chỉ | Số host tối đa |
|---|---|---|---|---|
| `/19` | 255.255.224.0 | octet 3: `11100000` | 8192 | 8190 |
| `/20` | 255.255.240.0 | octet 3: `11110000` | 4096 | 4094 |
| `/21` | 255.255.248.0 | octet 3: `11111000` | 2048 | 2046 |
| `/23` | 255.255.254.0 | octet 3: `11111110` | 512 | 510 |
| `/25` | 255.255.255.128 | octet 4: `10000000` | 128 | 126 |
| `/26` | 255.255.255.192 | octet 4: `11000000` | 64 | 62 |
| `/28` | 255.255.255.240 | octet 4: `11110000` | 16 | 14 |
| `/30` | 255.255.255.252 | octet 4: `11111100` | 4 | 2 |

| Mask | Prefix |
|---|---|
| 255.255.192.0 | `/18` |
| 255.255.255.224 | `/27` |
| 255.255.255.248 | `/29` |
| 255.255.253.0 | Không hợp lệ: 253 = `11111101`, có bit 0 xen giữa các bit 1 |

Lỗi hay gặp: ghi `/23` là 255.255.255.254 (đặt nhầm octet); coi 255.255.253.0 là `/23` hay `/22` vì "gần" 254 và 252.

### C3 (bảng: 8 điểm mỗi dòng, 5 cho prefix và thứ tự, 3 cho số địa chỉ và cộng dồn; kết luận 22; câu 3 30)

| Thứ tự | Mạng | Số host cần | Prefix | Số địa chỉ | Cộng dồn |
|---|---|---|---|---|---|
| 1 | CT-NV | 220 | /24 | 256 | 256 |
| 2 | CT-WIFI | 100 | /25 | 128 | 384 |
| 3 | CT-KHO | 50 | /26 | 64 | 448 |
| 4 | CT-CAM | 25 | /27 | 32 | 480 |
| 5 | CT-SRV | 10 | /28 | 16 | 496 |
| 6 | WAN | 2 | /30 | 4 | 500 |

Kết luận: khối `/23` có 512 địa chỉ, đủ chỗ, dư 12 địa chỉ. Câu 3: CT-WIFI 130 host cần /24 (256 địa chỉ, vì 126 < 130); tổng mới 500 - 128 + 256 = 628 > 512, khối không còn đủ.

Lỗi hay gặp: cộng số host cần (220 + 100 + ... = 407) thay vì cộng số địa chỉ của mạng con; không sắp xếp lớn trước.

### C4 (bảng 15 điểm mỗi dòng; hai tổng 10 điểm mỗi tổng; câu kết luận 20)

| Mạng | Số host cần | Bỏ trống với /24 | Prefix VLSM | Bỏ trống với VLSM |
|---|---|---|---|---|
| Kế toán | 12 | 242 | /28 | 2 |
| Kinh doanh | 45 | 209 | /26 | 17 |
| Wi-Fi khách | 100 | 154 | /25 | 26 |
| WAN | 2 | 252 | /30 | 0 |

Tổng số địa chỉ: classful 4 * 256 = 1024; VLSM 16 + 64 + 128 + 4 = 212. VLSM là cách classless: prefix chọn theo nhu cầu, không bị buộc vào /8, /16, /24.

## Đáp án mức Nâng cao

### N1 (các bước chia 20; bảng 10 điểm mỗi dòng; dự phòng 20, mỗi mạng 5; WAN 10)

Các bước chia dần:

| Khối đang chia | Cấp | Phần để lại |
|---|---|---|
| `172.16.40.0/22` | HP-NV `172.16.40.0/23` | `172.16.42.0/23` |
| `172.16.42.0/23` | chia tiếp nửa đầu `172.16.42.0/24` | `172.16.43.0/24` |
| `172.16.42.0/24` | HP-WIFI `172.16.42.0/25` | `172.16.42.128/25` |
| `172.16.42.128/25` | HP-CAM `172.16.42.128/26` | `172.16.42.192/26` |
| `172.16.42.192/26` | chia tiếp nửa đầu `172.16.42.192/27` | `172.16.42.224/27` |
| `172.16.42.192/27` | HP-SRV `172.16.42.192/28` | `172.16.42.208/28` |
| `172.16.42.208/28` | chia tiếp tới `/30` | `172.16.42.216/29`, `172.16.42.212/30` |
| | WAN `172.16.42.208/30` | |

| Mạng | Host cần | Mạng con | Mask | Host tối đa | Cổng router | Khả dụng đầu – cuối | Broadcast |
|---|---|---|---|---|---|---|---|
| HP-NV | 300 | `172.16.40.0/23` | 255.255.254.0 | 510 | 172.16.40.1 | 172.16.40.1 – 172.16.41.254 | 172.16.41.255 |
| HP-WIFI | 100 | `172.16.42.0/25` | 255.255.255.128 | 126 | 172.16.42.1 | 172.16.42.1 – 172.16.42.126 | 172.16.42.127 |
| HP-CAM | 40 | `172.16.42.128/26` | 255.255.255.192 | 62 | 172.16.42.129 | 172.16.42.129 – 172.16.42.190 | 172.16.42.191 |
| HP-SRV | 12 | `172.16.42.192/28` | 255.255.255.240 | 14 | 172.16.42.193 | 172.16.42.193 – 172.16.42.206 | 172.16.42.207 |
| WAN | 2 | `172.16.42.208/30` | 255.255.255.252 | 2 | 172.16.42.210 (`R-03`) | 172.16.42.209 – 172.16.42.210 | 172.16.42.211 |

Dự phòng: `172.16.42.212/30`, `172.16.42.216/29`, `172.16.42.224/27`, `172.16.43.0/24`; tổng 4 + 8 + 32 + 256 = 300 địa chỉ (bằng 1024 - 724). WAN: `R-01` dùng 172.16.42.209, `R-03` dùng 172.16.42.210.

Lỗi hay gặp: HP-SRV 12 host chọn `/29` (6 host); dự phòng chỉ ghi `172.16.43.0/24`; WAN ghi `R-03` là .209 (trái quy ước chung của đề, trừ 5 điểm phần WAN nếu không giải thích).

### N2 (bước 1: 14; bảng 8 điểm mỗi dòng, 56; dự phòng 6 điểm mỗi mạng, 18; kiểm tra 12)

Bước 1: CSKH /22 (1024), NV /23 (512), WIFI /24 (256), CAM /26 (64), SRV /27 (32), WAN1 /30 (4), WAN2 /30 (4); tổng 1896, không vượt 2048, khối đủ.

| Mạng | Host cần | Mạng con | Mask | Cổng router | Khả dụng cuối | Broadcast |
|---|---|---|---|---|---|---|
| CSKH | 900 | `10.50.16.0/22` | 255.255.252.0 | 10.50.16.1 | 10.50.19.254 | 10.50.19.255 |
| NV | 400 | `10.50.20.0/23` | 255.255.254.0 | 10.50.20.1 | 10.50.21.254 | 10.50.21.255 |
| WIFI | 230 | `10.50.22.0/24` | 255.255.255.0 | 10.50.22.1 | 10.50.22.254 | 10.50.22.255 |
| CAM | 60 | `10.50.23.0/26` | 255.255.255.192 | 10.50.23.1 | 10.50.23.62 | 10.50.23.63 |
| SRV | 28 | `10.50.23.64/27` | 255.255.255.224 | 10.50.23.65 | 10.50.23.94 | 10.50.23.95 |
| WAN1 | 2 | `10.50.23.96/30` | 255.255.255.252 | 10.50.23.98 (trụ sở), `R-01` 10.50.23.97 | 10.50.23.98 | 10.50.23.99 |
| WAN2 | 2 | `10.50.23.100/30` | 255.255.255.252 | 10.50.23.102 (trụ sở), `R-02` 10.50.23.101 | 10.50.23.102 | 10.50.23.103 |

Dự phòng: `10.50.23.104/29`, `10.50.23.112/28`, `10.50.23.128/25` (8 + 16 + 128 = 152). Kiểm tra: 1896 + 152 = 2048, bằng khối `/21`.

Với WAN2, đầu bên kia là `R-02`; chấp nhận bài nào ghi `R-02` dùng địa chỉ khả dụng đầu tiên theo tinh thần quy ước. Lỗi hay gặp: CAM 60 host chọn `/27`; WIFI 230 chọn `/25`; quên mạng `/25` dự phòng cuối khối.

### N3 (bảng 10 điểm mỗi dòng; khối lệnh 40, mỗi cổng 12 và 4 điểm cho mỗi lệnh một dòng đúng thứ tự; phần 3 30)

| Cổng | Mạng | Địa chỉ cổng | Mask |
|---|---|---|---|
| `g0/0` | `10.70.3.0/30` | 10.70.3.2 (`R-01` là 10.70.3.1) | 255.255.255.252 |
| `g0/1` | `10.70.0.0/23` | 10.70.0.1 | 255.255.254.0 |
| `g0/2` | `10.70.2.0/24` | 10.70.2.1 | 255.255.255.0 |

```text
interface g0/0
no shutdown
ip address 10.70.3.2 255.255.255.252
exit
interface g0/1
no shutdown
ip address 10.70.0.1 255.255.254.0
exit
interface g0/2
no shutdown
ip address 10.70.2.1 255.255.255.0
exit
```

Phần 3: đồng nghiệp dùng mask 255.255.255.0 cho mạng `/23`, router hiểu cổng `g0/1` thuộc `10.70.0.0/24` (15 điểm). Máy `10.70.1.50` thuộc `10.70.0.0/23` nhưng nằm ngoài `10.70.0.0/24`, nên router không coi là cùng mạng với `g0/1` (15 điểm). Đây chính là chỗ nguồn ghi sai (mục 8 đặc tả: "ip add ... 255.255.255.0" cho mạng `/23`).

Thứ tự `no shutdown` và `ip address` trong một cổng đổi chỗ cho nhau vẫn đúng; không trừ điểm. Trừ điểm nếu gộp nhiều lệnh trên một dòng hoặc dùng địa chỉ mạng (10.70.0.0) làm địa chỉ cổng.

### N4 (bảng 20 điểm mỗi dòng; dự phòng còn lại 20; câu 3 20)

| Mạng mới | Host cần | Prefix | Lấy từ dự phòng | Mạng con cấp | Cổng router | Broadcast |
|---|---|---|---|---|---|---|
| KHO-CAM | 50 | /26 | `172.20.9.128/25` (chia đôi, cấp nửa đầu) | `172.20.9.128/26` | 172.20.9.129 | 172.20.9.191 |
| KHO-WIFI | 20 | /27 | `172.20.9.96/27` (vừa đúng) | `172.20.9.96/27` | 172.20.9.97 | 172.20.9.127 |
| WAN dự phòng | 2 | /30 | `172.20.9.68/30` (vừa đúng) | `172.20.9.68/30` | 172.20.9.70 (kho), 172.20.9.69 (`R-01`) | 172.20.9.71 |

Dự phòng còn lại: `172.20.9.72/29`, `172.20.9.80/28`, `172.20.9.192/26`; tổng 8 + 16 + 64 = 88. Câu 3: 70 host cần `/25` (128 địa chỉ, vì 62 < 70); chỉ còn 88 địa chỉ và mạng lớn nhất là `/26`, nên không cấp được trong khối này.

Lỗi hay gặp: cấp KHO-WIFI bằng cách chia `172.20.9.128/25` (sai quy tắc "nhỏ nhất đủ chứa"); cho rằng 70 host vừa `/26`.

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Bảng "do AI sinh" được cài 4 lỗi có chủ đích:

| Lỗi | Vị trí | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| Cấp nhỏ trước làm chồng lấn | Dòng "Thứ tự cấp", dòng WAN, SRV, NV và câu "không chồng lấn" | Cấp lớn trước: NV, WIFI, CAM, SRV, WAN | `overlaps()` cho hai cặp chồng: `10.80.4.0/30` với `10.80.4.0/24`, `10.80.4.8/29` với `10.80.4.0/24` |
| Prefix thiếu host | Dòng CAM | `10.80.5.128/26`, 255.255.255.192, 62 host | 2^5 - 2 = 30 < 50 |
| Sai mask thập phân | Dòng WIFI | 255.255.255.128 | `/25` là 25 bit 1: octet 4 `10000000` = 128 |
| Bỏ sót dự phòng | Dòng "Dự phòng" | Thêm `10.80.5.204/30`, `10.80.5.208/28`, `10.80.5.224/27` (52 địa chỉ) | Đã cấp 460 + dự phòng 564 = 1024; gộp lại đúng `10.80.4.0/22` |

Bảng đúng:

| Mạng | Mạng con | Mask | Host tối đa | Cổng router | Broadcast |
|---|---|---|---|---|---|
| NV | `10.80.4.0/24` | 255.255.255.0 | 254 | 10.80.4.1 | 10.80.4.255 |
| WIFI | `10.80.5.0/25` | 255.255.255.128 | 126 | 10.80.5.1 | 10.80.5.127 |
| CAM | `10.80.5.128/26` | 255.255.255.192 | 62 | 10.80.5.129 | 10.80.5.191 |
| SRV | `10.80.5.192/29` | 255.255.255.248 | 6 | 10.80.5.193 | 10.80.5.199 |
| WAN | `10.80.5.200/30` | 255.255.255.252 | 2 | 10.80.5.202 (văn phòng), 10.80.5.201 (`R-01`) | 10.80.5.203 |

Dự phòng đúng: `10.80.5.204/30`, `10.80.5.208/28`, `10.80.5.224/27`, `10.80.6.0/23`.

Quyết định đúng trong nhật ký: dòng NV giữ (mạng con, mask, số host đều đúng); dòng WIFI sửa mask; dòng CAM sửa prefix; dòng WAN và SRV sửa địa chỉ (giữ prefix `/30`, `/29`); dòng "Thứ tự cấp" loại bỏ; câu "mọi mạng nằm trong khối" giữ (đúng), câu "không chồng lấn" loại bỏ. Lưu ý: bảng AI còn để lỗ trống `10.80.4.4` – `10.80.4.7` giữa WAN và SRV; sinh viên nêu thêm được cộng vào phần bằng chứng, không bắt buộc.

Chấm: mỗi lỗi tìm đúng kèm bằng chứng 15 điểm (60); bảng sửa đúng và dự phòng đủ 20; nhật ký đủ bốn cột, có lệnh và kết quả tự chạy 20. Bài chỉ tìm được lỗi mask và lỗi CAM thường là đọc từng dòng riêng lẻ mà không kiểm chồng lấn giữa các dòng.

### P2 (câu 1: 35; câu 2: 40; câu 3: 25)

1. Chia đều cần ít nhất 4 mạng con: `/26` (mượn 2 bit), 4 mạng `192.168.40.0/26`, `.64/26`, `.128/26`, `.192/26`, mỗi mạng 62 host; thiết bị kho 100 host không đáp ứng được. Chia 2 mạng `/25` (126 host mỗi mạng) đủ cho 100 host nhưng chỉ có 2 mạng cho 4 nhu cầu.
2. VLSM:

| Mạng | Mạng con | Mask | Cổng router | Broadcast |
|---|---|---|---|---|
| Thiết bị kho | `192.168.40.0/25` | 255.255.255.128 | 192.168.40.1 | 192.168.40.127 |
| Nhân viên | `192.168.40.128/26` | 255.255.255.192 | 192.168.40.129 | 192.168.40.191 |
| Camera | `192.168.40.192/27` | 255.255.255.224 | 192.168.40.193 | 192.168.40.223 |
| WAN | `192.168.40.224/30` | 255.255.255.252 | 192.168.40.226 (kho), 192.168.40.225 (đầu kia) | 192.168.40.227 |

Dự phòng: `192.168.40.228/30`, `192.168.40.232/29`, `192.168.40.240/28` (28 địa chỉ). Với WAN chấp nhận .225 hoặc .226 nếu sinh viên nêu rõ đầu nào dùng địa chỉ nào.

3. Kết luận mong đợi: chọn VLSM vì là cách duy nhất vừa đủ bốn mạng trong một `/24`; chia đều đơn giản hơn nhưng hoặc thiếu host, hoặc thiếu số mạng.

### P3 (20 điểm mỗi phiếu: 6 xác định mạng con, 8 lỗi, 6 cách sửa)

| Phiếu | Địa chỉ thuộc mạng con nào | Lỗi | Cách sửa |
|---|---|---|---|
| (a) | SRV `10.90.1.64/28` | Địa chỉ của mạng khác; với mask /26 máy tự tính mạng `10.90.1.64/26`, gateway `10.90.1.1` nằm ngoài mạng của máy | Chọn một địa chỉ chưa dùng trong `10.90.1.2` – `10.90.1.62` |
| (b) | NV `10.90.0.0/24` | `10.90.0.255` là broadcast, không gán cho máy | Chọn địa chỉ chưa dùng trong `10.90.0.2` – `10.90.0.254` |
| (c) | SRV `10.90.1.64/28` | Mask /24 làm router hiểu cổng thuộc `10.90.1.0/24`, chồng lên WIFI và WAN đang dùng trên cổng khác | `ip address 10.90.1.65 255.255.255.240` |
| (d) | WIFI `10.90.1.0/26` | Không lỗi | Không cần |
| (e) | Không thuộc mạng con nào đã cấp (phần dự phòng `10.90.1.84/30`) | Đường WAN `10.90.1.80/30` chỉ có `.81`, `.82`; `.84` nằm ngoài | Đặt đầu `R-01` là `10.90.1.82/30` |

Ở (c), Cisco IOS thường từ chối địa chỉ chồng lấn với cổng khác và báo lỗi trùng lấn (kết quả minh họa theo định dạng Cisco IOS, không chạy thật); sinh viên chỉ cần nêu chồng lấn. Ở (a) chấp nhận "thuộc khối Đà Lạt nhưng nằm trong dải SRV".

### P4 (câu 1: 40; câu 2: 30; câu 3: 30)

| Mạng | Hiện tại | Prefix hiện tại | Sau hai năm | Prefix sau hai năm |
|---|---|---|---|---|
| Nhân viên | 140 | /24 (256) | 182 | /24 (256) |
| Wi-Fi khách | 60 | /26 (64) | 78 | /25 (128) |
| Máy chủ | 25 | /27 (32) | 33 | /26 (64) |
| WAN 1, WAN 2 | 2, 2 | /30, /30 (8) | 2, 2 | /30, /30 (8) |
| Tổng địa chỉ | | 360 | | 456 |

Khối `/24` (256) không đủ ở cả hai thời điểm; `/23` (512) đủ cả hai, dư 56 sau hai năm; `/22` (1024) đủ nhưng bỏ trống hơn một nửa. Đề xuất `/23`. Lỗi hay gặp: nhân 1,3 vào số địa chỉ của mạng con thay vì vào số host; làm tròn 32,5 xuống 32 (máy chủ vẫn `/27`).

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: khối phải trong `10.0.0.0/8` và không trùng các khối của ngân hàng (`10.20.0.0/22`, `10.50.16.0/21`, `10.70.0.0/22`, `10.80.4.0/22`, `10.90.0.0/23`). Dự phòng dưới 25% khối: tối đa 10 điểm tiêu chí dự phòng. Lệnh kiểm tra phải in được kết quả chồng lấn và nằm trong khối; giảng viên chạy lại một lệnh bất kỳ.
- S2: bảng tra phải đúng mọi ô (đối chiếu đáp án C2 và bảng ở Lesson 01); không yêu cầu phạm vi octet đầu của từng lớp A, B, C; ghi đúng thì không trừ.
- S3: quy ước không được dùng địa chỉ mạng hay broadcast; khối lệnh phải đúng mask từng mạng (lỗi `/23` dùng 255.255.255.0 là lỗi nặng, 0 điểm tiêu chí khối lệnh). Không yêu cầu lệnh `enable`, `configure terminal` (Session 08).
- S4: đề có khối quá dư (dự phòng hơn 75% khối) bị trừ ở tiêu chí đề rõ. Đáp án phải có lệnh `python -c` và kết quả; giảng viên chạy lại.

## Mức AI

C1-C4, N1-N4, P2, P3, P4: AI-0 (bài tính toán). S1-S4: AI-1 (chỉ nhờ giải thích khái niệm). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ kèm bằng chứng tự chạy.
