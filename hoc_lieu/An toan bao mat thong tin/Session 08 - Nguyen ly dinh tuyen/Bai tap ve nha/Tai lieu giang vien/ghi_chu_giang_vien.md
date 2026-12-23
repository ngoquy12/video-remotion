# Ghi chú giảng viên – Bài tập về nhà Session 08

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C1, C3, N1, N4, P1, S2. Bộ này phủ cả bốn lesson: Lesson 01 (C1, N1 phần địa chỉ cổng), Lesson 02 (N1, P1), Lesson 03 (C3), Lesson 04 (N1 tuyến tĩnh, N4, P1, S2). Phương án thay thế: C2, C4, N2, N3, P3, S1 (Lesson 01: S1; Lesson 02: C2, N2; Lesson 03: N2, N3, P3; Lesson 04: C4, N3, P3, S1). P2, P4, S3, S4 dùng cho lớp khá hoặc làm bài thay thế khi sinh viên đã nộp bài cùng mức.

Lesson liên quan từng bài: C1 L01 + L02 (dùng thêm Session 07); C2 L02; C3 L03; C4 L04; N1 L01 + L02 + L04; N2 L02 + L03 + L04 (loopback); N3 L03 + L04; N4 L02 + L04; P1 L02 + L04; P2 L04; P3 L03 + L04; P4 L03 + L04; S1 L01-L04; S2 L04; S3 L02 + L04; S4 L03 + L04. Mỗi lesson có ít nhất 3 bài (Lesson 01: C1, N1, S1).

Phân biệt với Session 07: ngân hàng Session 07 đã có nhiều bài VLSM (chọn prefix, chia khối, dự phòng) và bài gán địa chỉ cổng. Ở đây mọi khối đều đã chia sẵn; VLSM chỉ dùng để suy ra mask và địa chỉ cổng rồi chuyển sang cấu hình, bảng định tuyến, kiểm tra kết nối. Các khối của ngân hàng này đều mới, không trùng nhau, không trùng Session 07 và ví dụ nguồn (`192.168.48.0/21`): `10.110.8.0/22` (Hội An), `172.18.0.0/23` (Phú Quốc), `172.22.0.0/22` (Mũi Né), `10.120.0.0/22` (Tây Bắc), `172.24.0.0/22` (Buôn Ma Thuột, Pleiku), `192.168.72.0/22` (miền Trung), `10.130.0.0/23` (Vũng Tàu), `172.26.8.0/22` (Khánh Hòa); N4, P2, P3, S2 dùng kế hoạch `10.20.0.0/22` của đặc tả.

Quy ước chấm chung:

- Kết quả `show ip route` và `ping` trong đề và đáp án là minh họa theo định dạng Cisco IOS và Windows, không chạy trên thiết bị thật. Sinh viên dựng lại trên Packet Tracer có thể thấy khác biệt nhỏ về định dạng (dòng tiêu đề, khoảng trắng): không trừ điểm.
- Thứ tự trong khối lệnh một cổng theo quy ước `interface`, `no shutdown`, `ip address`, `exit`. Viết `ip address` trước `no shutdown` vẫn đúng trên thiết bị: không trừ điểm, nhưng nhắc quy ước.
- Lệnh `ip address` dùng ký hiệu `/n` thay mask thập phân là sai (IOS không nhận): 0 điểm cho dòng đó.
- Bài tự thêm tuyến mặc định `0.0.0.0 0.0.0.0` thay cho các tuyến cụ thể: không được điểm phần tuyến tĩnh (đề đã cấm), dù kết quả ping có thể thông.
- Không chấm cú pháp chi tiết như `end`, `copy running-config startup-config`; không yêu cầu nhưng ghi thêm đúng thì không trừ.

## Phép tính đã chạy lại

Mọi địa chỉ, mask, tuyến trong đề và đáp án đã chạy lại bằng `python -c` với module `ipaddress` (CPython, Windows 11, ngày 2026-11-13). Với bảng định tuyến, lệnh tra từng IP đích trên danh sách mạng của router (in dòng khớp hoặc `HUY` nếu không khớp dòng nào); với khối lệnh, lệnh kiểm next hop có nằm trong mạng kết nối trực tiếp của router không và mạng kết nối trực tiếp cộng tuyến tĩnh có đủ mọi mạng không. Các khối của ngân hàng đã được kiểm không chồng lấn nhau và không chồng lấn các khối của Session 07.

Các lệnh theo thứ tự: C1; C2; C3; N1; N2; N3; N4; P1; P2; P3; P4.

```text
python -c "import ipaddress as I;N=list(map(I.ip_network,['10.110.8.0/23','10.110.10.0/25','10.110.10.128/30','10.110.11.0/24']));[print(n,n.netmask,n[1],n[2],n[-2],n.broadcast_address) for n in N];[print(a,[str(n) for n in N if I.ip_address(a) in n],[str(n) for n in N if I.ip_address(a)==n.broadcast_address]) for a in ['10.110.9.200','10.110.10.127','10.110.10.100','10.110.10.135']];print(all(n.subnet_of(I.ip_network('10.110.8.0/22')) for n in N),any(a.overlaps(b) for i,a in enumerate(N) for b in N[i+1:]))"
python -c "import ipaddress as I;[print(n,n.netmask,n[1],n[2],n.subnet_of(I.ip_network('172.18.0.0/23'))) for n in map(I.ip_network,['172.18.0.0/24','172.18.1.0/30'])]"
python -c "import ipaddress as I;T=[('172.22.0.0/24','C g0/1'),('172.22.0.1/32','L g0/1'),('172.22.1.0/26','C g0/2'),('172.22.1.1/32','L g0/2'),('172.22.1.64/30','C g0/0'),('172.22.1.65/32','L g0/0'),('172.22.2.0/25','S via 172.22.1.66'),('172.22.2.128/27','S via 172.22.1.66')];print(len(T),len({I.ip_network(n).prefixlen for n,_ in T}),[n for n,o in T if I.ip_address('172.22.1.66') in I.ip_network(n)]);[print(d,[(n,o) for n,o in T if I.ip_address(d) in I.ip_network(n)] or 'HUY') for d in ['172.22.0.200','172.22.1.50','172.22.1.70','172.22.2.100','172.22.2.130','172.22.2.170','172.22.1.66','10.20.0.10']]"
python -c "import ipaddress as I;N=list(map(I.ip_network,['10.120.0.0/24','10.120.1.0/25','10.120.1.128/26','10.120.1.192/30','10.120.1.196/30']));[print(n,n.netmask,n[1],n[2],n.subnet_of(I.ip_network('10.120.0.0/22'))) for n in N];IF={'R-14':['10.120.1.193/30','10.120.0.1/24'],'R-15':['10.120.1.194/30','10.120.1.1/25','10.120.1.197/30'],'R-16':['10.120.1.198/30','10.120.1.129/26']};RT={'R-14':[('10.120.1.0/255.255.255.128','10.120.1.194'),('10.120.1.128/255.255.255.192','10.120.1.194'),('10.120.1.196/255.255.255.252','10.120.1.194')],'R-15':[('10.120.0.0/255.255.255.0','10.120.1.193'),('10.120.1.128/255.255.255.192','10.120.1.198')],'R-16':[('10.120.0.0/255.255.255.0','10.120.1.197'),('10.120.1.0/255.255.255.128','10.120.1.197'),('10.120.1.192/255.255.255.252','10.120.1.197')]};C={r:{I.ip_interface(x).network for x in IF[r]} for r in IF};S={r:{I.ip_network(m) for m,h in RT[r]} for r in RT};[print(r,all(any(I.ip_address(h) in c for c in C[r]) for m,h in RT[r]),C[r]|S[r]==set(N),bool(C[r]&S[r]),len(C[r]),len(S[r])) for r in IF]"
python -c "import ipaddress as I;N=list(map(I.ip_network,['172.24.0.0/23','172.24.2.0/25','172.24.2.128/26','172.24.2.192/27','172.24.2.224/30','172.24.3.0/24']));[print(n,n.netmask,n[1],n.subnet_of(I.ip_network('172.24.0.0/22'))) for n in N];print(any(a.overlaps(b) for i,a in enumerate(N) for b in N[i+1:]),I.ip_address('172.24.2.226') in N[4]);T=[('172.24.0.0/23','C g0/1'),('172.24.0.1/32','L g0/1'),('172.24.2.128/26','S via 172.24.2.226'),('172.24.2.192/27','S via 172.24.2.226'),('172.24.2.224/30','C g0/0'),('172.24.2.225/32','L g0/0'),('172.24.3.0/24','C Lo1'),('172.24.3.1/32','L Lo1')];print(len(T),len({I.ip_network(n).prefixlen for n,_ in T}),len(T)+2,len({I.ip_network(n).prefixlen for n,_ in T}|{25}));[print(d,[(n,o) for n,o in T if I.ip_address(d) in I.ip_network(n)] or 'HUY') for d in ['172.24.2.150','172.24.2.50','172.24.1.20']]"
python -c "import ipaddress as I;R={'R-19':[('192.168.72.0/24','C g0/1'),('192.168.73.192/30','C g0/0'),('192.168.73.0/25','S 192.168.73.194'),('192.168.73.128/26','S 192.168.73.194')],'R-20':[('192.168.73.0/25','C g0/1'),('192.168.73.192/30','C g0/0'),('192.168.73.196/30','C g0/2'),('192.168.72.0/24','S 192.168.73.193'),('192.168.73.128/26','S 192.168.73.198')],'R-21':[('192.168.73.128/26','C g0/1'),('192.168.73.196/30','C g0/0'),('192.168.73.0/25','S 192.168.73.197')]};[print(r,d,[x for x in R[r] if I.ip_address(d) in I.ip_network(x[0])] or 'HUY') for r,d in [('R-19','192.168.73.150'),('R-20','192.168.73.150'),('R-21','192.168.73.150'),('R-21','192.168.72.20'),('R-19','192.168.73.10'),('R-20','192.168.73.10'),('R-20','192.168.72.20'),('R-19','192.168.72.20'),('R-21','192.168.73.197')]];print(all(I.ip_network(x[0]).subnet_of(I.ip_network('192.168.72.0/22')) for v in R.values() for x in v))"
python -c "import ipaddress as I;R2=['10.20.2.224/30','10.20.2.0/25','10.20.2.128/26','10.20.2.192/27'];R1=['10.20.2.224/30','10.20.0.0/23','10.20.2.192/27','10.20.2.0/25','10.20.2.128/26'];[print('a R-02',d,[n for n in R2 if I.ip_address(d) in I.ip_network(n)] or 'HUY') for d in ['10.20.0.50','10.20.2.200']];print('a R-01',[n for n in R1 if I.ip_address('10.20.2.20') in I.ip_network(n)]);print('b',I.ip_interface('10.20.2.1/255.255.255.128').network,I.ip_address('10.20.2.20') in I.ip_network('10.20.2.0/25'));R1c=['10.20.0.0/24','10.20.0.1/32','10.20.2.0/25','10.20.2.128/26','10.20.2.192/27','10.20.2.193/32','10.20.2.224/30','10.20.2.225/32'];print('c',len(R1c),len({I.ip_network(n).prefixlen for n in R1c}),[n for n in R1c if I.ip_address('10.20.1.80') in I.ip_network(n)] or 'HUY',[n for n in R1c if I.ip_address('10.20.0.30') in I.ip_network(n)],I.ip_interface('10.20.1.80/255.255.254.0').network)"
python -c "import ipaddress as I;N=list(map(I.ip_network,['10.130.0.0/24','10.130.1.0/26','10.130.1.64/30']));[print(n,n.netmask,n[1],n[2],n.broadcast_address,n.subnet_of(I.ip_network('10.130.0.0/23'))) for n in N];print(I.ip_interface('10.130.0.1/255.255.255.128').network,I.ip_address('10.130.0.200') in I.ip_network('10.130.0.0/25'),I.ip_address('10.130.1.62') in N[2],I.ip_address('10.130.1.62') in N[1],I.ip_address('10.130.1.66') in N[2],I.ip_network('10.130.1.0/255.255.255.192'),I.ip_network('10.130.0.0/255.255.255.0'))"
python -c "f=lambda N,H=2,L=2:(N*L,H+(N-1)*L,N*L+N*(H+(N-1)*L));[print(N,f(N)) for N in [1,3,6,7]];print(f(7)[2]-f(6)[2],f(7)[0]-f(6)[0],6*(f(7)[1]-f(6)[1]),f(7)[1])"
python -c "import ipaddress as I;R0=['10.20.0.0/23','10.20.0.1/32','10.20.2.0/25','10.20.2.128/26','10.20.2.192/27','10.20.2.193/32','10.20.2.224/30','10.20.2.225/32'];print(len(R0),len({I.ip_network(n).prefixlen for n in R0}));E={'1':['10.20.0.0/23','10.20.2.192/27','10.20.2.224/30','10.20.3.0/24','S10.20.2.0/25','S10.20.2.128/26'],'2':['10.20.0.0/23','10.20.2.224/30','10.20.3.0/24','S10.20.2.0/25','S10.20.2.128/26'],'3':['10.20.0.0/23','10.20.3.0/24'],'4':['10.20.0.0/23','10.20.2.224/30','10.20.3.0/24','S10.20.2.0/25','S10.20.2.128/26']};[print(k,d,[n for n in v if I.ip_address(d) in I.ip_network(n.lstrip('S'))] or 'HUY') for k,v in E.items() for d in ['10.20.2.200','10.20.2.20']];print(I.ip_network('10.20.3.0/24').subnet_of(I.ip_network('10.20.0.0/22')),[n for n in ['10.20.0.0/23','10.20.2.192/27','10.20.2.0/25','10.20.2.128/26','10.20.2.224/30'] if I.ip_address('10.20.3.1') in I.ip_network(n)] or 'R-02 HUY',I.ip_address('10.20.2.226') in I.ip_network('10.20.2.224/30'))"
python -c "import ipaddress as I;N=list(map(I.ip_network,['172.26.8.0/24','172.26.9.0/25','172.26.9.128/26','172.26.9.192/30','172.26.9.196/30']));[print(n,n.netmask,n[1],n[2],n.subnet_of(I.ip_network('172.26.8.0/22'))) for n in N];R={'R-24':['172.26.8.0/24','172.26.9.192/30','172.26.9.0/25','172.26.9.128/26','172.26.9.196/30'],'R-25':['172.26.9.0/25','172.26.9.192/30','172.26.9.196/30','172.26.8.0/24','172.26.9.128/26'],'R-26':['172.26.9.128/26','172.26.9.196/30','172.26.9.0/25','172.26.9.192/30']};[print(r,d,[n for n in R[r] if I.ip_address(d) in I.ip_network(n)] or 'HUY') for r,d in [('R-25','172.26.8.10'),('R-24','172.26.9.198'),('R-25','172.26.9.198'),('R-26','172.26.8.10'),('R-24','172.26.9.140'),('R-25','172.26.9.140'),('R-26','172.26.9.10'),('R-24','172.26.9.197')]]"
python -c "import ipaddress as I;A=['10.110.8.0/22','172.18.0.0/23','172.22.0.0/22','10.120.0.0/22','172.24.0.0/22','192.168.72.0/22','10.130.0.0/23','172.26.8.0/22','10.20.0.0/22'];B=['172.16.64.0/23','172.16.40.0/22','10.50.16.0/21','10.70.0.0/22','172.20.8.0/23','10.80.4.0/22','192.168.40.0/24','10.90.0.0/23','192.168.48.0/21'];N=[I.ip_network(x) for x in A+B];print([(str(a),str(b)) for i,a in enumerate(N) for b in N[i+1:] if a.overlaps(b)])"
```

Lệnh cuối kiểm các khối không chồng lấn, kết quả `[]`. Kết quả các lệnh khác khớp đáp án dưới đây; ví dụ lệnh C3 in `8 6 ['172.22.1.64/30']` (8 dòng, 6 mask, next hop thuộc mạng WAN) rồi `HUY` ở các gói (3), (6), (8).

## Đáp án mức Cơ bản

### C1 (bảng 1: 15 điểm mỗi dòng; bảng 2: 10 điểm mỗi dòng)

| Mạng | Cổng | Mạng con | Mask | Địa chỉ cổng R-07 | Khả dụng cuối | Broadcast |
|---|---|---|---|---|---|---|
| HA-NV | `g0/1` | `10.110.8.0/23` | 255.255.254.0 | 10.110.8.1 | 10.110.9.254 | 10.110.9.255 |
| HA-WIFI | `g0/2` | `10.110.10.0/25` | 255.255.255.128 | 10.110.10.1 | 10.110.10.126 | 10.110.10.127 |
| WAN | `g0/0` | `10.110.10.128/30` | 255.255.255.252 | 10.110.10.130 (R-01 dùng .129) | 10.110.10.130 | 10.110.10.131 |
| Loopback | `Loopback1` | `10.110.11.0/24` | 255.255.255.0 | 10.110.11.1 | 10.110.11.254 | 10.110.11.255 |

| Địa chỉ | Thuộc mạng con | Đặt cho máy được không | Gateway, cổng |
|---|---|---|---|
| `10.110.9.200` | HA-NV | Được | 10.110.8.1 trên `g0/1` |
| `10.110.10.127` | HA-WIFI | Không: là broadcast của HA-WIFI | Không có |
| `10.110.10.100` | HA-WIFI | Được | 10.110.10.1 trên `g0/2` |
| `10.110.10.135` | Không thuộc mạng nào đã cấp (nằm trong phần dự phòng `10.110.10.132/30`, `10.110.10.136/29`...) | Không: `R-07` không có cổng nào thuộc dải này | Không có |

Lỗi hay gặp: dùng 255.255.255.0 cho HA-NV `/23` (lỗi Session 07 hay gặp lại); gán `R-07` địa chỉ .129 của WAN (quên quy ước router ghi sau dùng địa chỉ thứ hai); cho rằng `10.110.9.200` không thuộc HA-NV vì "octet 3 là 9 chứ không phải 8". Ô dự phòng ở dòng 4 chỉ cần ghi "không thuộc mạng nào đã cấp".

### C2 (thứ tự 11 dòng × 5 = 55; dấu nhắc 11 dòng × 3 = 33; dòng loại và lý do 8; dấu nhắc cuối 4)

| Thứ tự | Dòng | Lệnh | Dấu nhắc trước khi gõ |
|---|---|---|---|
| 1 | (h) | `enable` | `Router>` |
| 2 | (b) | `configure terminal` | `Router#` |
| 3 | (e) | `hostname R-08` | `Router(config)#` |
| 4 | (i) | `interface g0/0` | `R-08(config)#` |
| 5 | (f) hoặc (k) | `no shutdown` | `R-08(config-if)#` |
| 6 | (g) | `ip address 172.18.1.2 255.255.255.252` | `R-08(config-if)#` |
| 7 | (c) hoặc (j) | `exit` | `R-08(config-if)#` |
| 8 | (d) | `interface g0/1` | `R-08(config)#` |
| 9 | (k) hoặc (f) | `no shutdown` | `R-08(config-if)#` |
| 10 | (a) | `ip address 172.18.0.1 255.255.255.0` | `R-08(config-if)#` |
| 11 | (j) hoặc (c) | `exit` | `R-08(config-if)#` |

Dòng loại: (l) `ip address 172.18.0.1/24`, vì lệnh `ip address` trên Cisco IOS nhận mask thập phân, không nhận ký hiệu `/24`; thiết bị báo lỗi cú pháp (minh họa: `% Invalid input detected at '^' marker.`). Dấu nhắc sau dòng cuối: `R-08(config)#`. Các dòng (f), (k) giống nhau, (c), (j) giống nhau nên đổi chỗ cho nhau đều đúng. Lỗi hay gặp: giữ `Router(config)#` sau lệnh `hostname` (tên mới có hiệu lực ngay); đặt `hostname` trước `configure terminal`.

### C3 (12,5 điểm mỗi gói: dòng khớp 5, cổng ra và next hop hoặc hủy 7,5)

| Gói | IP đích | Dòng khớp | Cổng ra | Next hop, giao trực tiếp hoặc hủy |
|---|---|---|---|---|
| (1) | `172.22.0.200` | C `172.22.0.0/24` | `g0/1` | Giao trực tiếp |
| (2) | `172.22.1.50` | C `172.22.1.0/26` | `g0/2` | Giao trực tiếp |
| (3) | `172.22.1.70` | Không có (`172.22.1.64/30` chỉ gồm .64 đến .67) | Không | Hủy |
| (4) | `172.22.2.100` | S `172.22.2.0/25` | `g0/0` | Next hop `172.22.1.66` |
| (5) | `172.22.2.130` | S `172.22.2.128/27` | `g0/0` | Next hop `172.22.1.66` |
| (6) | `172.22.2.170` | Không có (`172.22.2.128/27` chỉ tới .159) | Không | Hủy |
| (7) | `172.22.1.66` | C `172.22.1.64/30` | `g0/0` | Giao trực tiếp (đó là `R-10`) |
| (8) | `10.20.0.10` | Không có, và "Gateway of last resort is not set" | Không | Hủy |

Cổng ra của gói (4), (5) suy ra từ next hop `172.22.1.66` thuộc dòng C `172.22.1.64/30` trên `GigabitEthernet0/0`. Lỗi hay gặp: gói (3) chọn `g0/0` vì "172.22.1.70 gần 172.22.1.64"; gói (6) chọn dòng `/27` vì cùng octet 3; gói (8) gửi "ra WAN cho chắc". Nhấn mạnh: không có tuyến thì router hủy, không đoán.

### C4 (bảng 3 dòng × 20 = 60; tổng số `ip route` 15; câu 3: 25)

| Router | Mạng kết nối trực tiếp | Mạng từ xa | Số lệnh `ip route` cần |
|---|---|---|---|
| `R-11` | M1, M2, M4 | M3, M5, M6, M7 | 4 |
| `R-12` | M3, M4, M5 | M1, M2, M6, M7 | 4 |
| `R-13` | M5, M6, M7 | M1, M2, M3, M4 | 4 |

Tổng 12 lệnh `ip route`. Câu 3: sau `shutdown`, `g0/2` không còn hoạt động nên M3 không còn là mạng kết nối trực tiếp của `R-12`; dòng C, L của M3 biến mất khỏi bảng. Gói từ M1 tới M3 vẫn được `R-11` chuyển sang `R-12` theo tuyến tĩnh, nhưng `R-12` không còn dòng nào khớp M3 nên hủy gói. Gói dừng ở `R-12`. Lỗi hay gặp: coi M7 (loopback) là mạng từ xa của `R-13`; không tính các mạng WAN ở xa (M4 với `R-13`, M5 với `R-11`).

## Đáp án mức Nâng cao

### N1 (bảng địa chỉ 7 dòng × 3 = 21; `enable`, `configure terminal`, `hostname` mỗi router 3; 7 khối cổng × 3 = 21; 8 lệnh `ip route` × 5 = 40; câu 3: 9)

| Router | Cổng | Địa chỉ | Mask |
|---|---|---|---|
| `R-14` | `g0/0` | 10.120.1.193 | 255.255.255.252 |
| `R-14` | `g0/1` | 10.120.0.1 | 255.255.255.0 |
| `R-15` | `g0/0` | 10.120.1.194 | 255.255.255.252 |
| `R-15` | `g0/1` | 10.120.1.1 | 255.255.255.128 |
| `R-15` | `g0/2` | 10.120.1.197 | 255.255.255.252 |
| `R-16` | `g0/0` | 10.120.1.198 | 255.255.255.252 |
| `R-16` | `g0/1` | 10.120.1.129 | 255.255.255.192 |

```text
enable
configure terminal
hostname R-14
interface g0/0
no shutdown
ip address 10.120.1.193 255.255.255.252
exit
interface g0/1
no shutdown
ip address 10.120.0.1 255.255.255.0
exit
ip route 10.120.1.0 255.255.255.128 10.120.1.194
ip route 10.120.1.128 255.255.255.192 10.120.1.194
ip route 10.120.1.196 255.255.255.252 10.120.1.194
```

```text
enable
configure terminal
hostname R-15
interface g0/0
no shutdown
ip address 10.120.1.194 255.255.255.252
exit
interface g0/1
no shutdown
ip address 10.120.1.1 255.255.255.128
exit
interface g0/2
no shutdown
ip address 10.120.1.197 255.255.255.252
exit
ip route 10.120.0.0 255.255.255.0 10.120.1.193
ip route 10.120.1.128 255.255.255.192 10.120.1.198
```

```text
enable
configure terminal
hostname R-16
interface g0/0
no shutdown
ip address 10.120.1.198 255.255.255.252
exit
interface g0/1
no shutdown
ip address 10.120.1.129 255.255.255.192
exit
ip route 10.120.0.0 255.255.255.0 10.120.1.197
ip route 10.120.1.0 255.255.255.128 10.120.1.197
ip route 10.120.1.192 255.255.255.252 10.120.1.197
```

Câu 3: bảng của `R-15` có 3 dòng C, 3 dòng L, 2 dòng S. Lỗi hay gặp: `R-14` dùng next hop là địa chỉ của chính nó (`10.120.1.193`); `R-14` gửi tới HG-NV với next hop `10.120.1.198` (không cùng mạng với cổng nào của `R-14`); quên tuyến tới WAN ở xa (đề yêu cầu đủ 5 mạng); `R-15` thêm tuyến tới WAN1, WAN2 dù đó là mạng kết nối trực tiếp (thừa, trừ 2 điểm).

### N2 (câu 1: 8 dòng × 6 = 48; câu 2: 22; câu 3: 3 × 6 = 18; câu 4: 12)

Câu 1, kết quả minh họa theo định dạng Cisco IOS:

```text
R-17#show ip route
Codes: L - local, C - connected, S - static, ...

Gateway of last resort is not set

      172.24.0.0/16 is variably subnetted, 8 subnets, 6 masks
C        172.24.0.0/23 is directly connected, GigabitEthernet0/1
L        172.24.0.1/32 is directly connected, GigabitEthernet0/1
S        172.24.2.128/26 [1/0] via 172.24.2.226
S        172.24.2.192/27 [1/0] via 172.24.2.226
C        172.24.2.224/30 is directly connected, GigabitEthernet0/0
L        172.24.2.225/32 is directly connected, GigabitEthernet0/0
C        172.24.3.0/24 is directly connected, Loopback1
L        172.24.3.1/32 is directly connected, Loopback1
```

Sinh viên chỉ cần 8 dòng theo bảng mẫu (mã, mạng/prefix, cổng hoặc next hop); không bắt buộc dòng tiêu đề.

Câu 2 (lý do 12, lệnh 5, hai dòng mới 5): mạng `172.24.2.0/25` chưa có vì khối lệnh của `g0/2` thiếu `no shutdown`, cổng chưa hoạt động nên router không coi đó là mạng kết nối trực tiếp. Lệnh: `interface g0/2`, `no shutdown`, `exit`. Hai dòng mới: `C 172.24.2.0/25` trên `g0/2`, `L 172.24.2.1/32` trên `g0/2` (bảng thành 10 dòng, 7 mask). Interface loopback hoạt động ngay khi tạo, không cần `no shutdown`; sinh viên ghi thêm lệnh này cho loopback không bị trừ.

Câu 3: `172.24.2.150` khớp S `172.24.2.128/26`, đi `g0/0` tới next hop `172.24.2.226`; `172.24.2.50` không khớp dòng nào, hủy (dù đã gõ địa chỉ cho `g0/2`); `172.24.1.20` khớp C `172.24.0.0/23`, giao trực tiếp ra `g0/1`.

Câu 4: bảng định tuyến nằm trên RAM nên mất điện là mất toàn bộ bảng; khi có điện lại, router xây lại bảng từ cấu hình đã lưu: các dòng C, L khi cổng hoạt động trở lại, các dòng S từ lệnh `ip route`. Lỗi hay gặp: viết dòng C, L cho `g0/2` vì "đã gõ địa chỉ"; viết dòng S với cổng ra thay vì next hop (chấp nhận nếu ghi đúng cả hai).

### N3 (câu 1 lần ping 1: chiều đi 3 dòng × 8 = 24, chiều về 16; lần ping 2: 4 dòng × 7,5 = 30; câu 3: router 10, lệnh 20)

| Lần ping | Gói | Router | Dòng khớp | Cổng ra | Next hop, giao trực tiếp hoặc hủy |
|---|---|---|---|---|---|
| 1 | Yêu cầu tới `192.168.73.150` | `R-19` | S `192.168.73.128/26` | `g0/0` | `192.168.73.194` |
| 1 | Yêu cầu | `R-20` | S `192.168.73.128/26` | `g0/2` | `192.168.73.198` |
| 1 | Yêu cầu | `R-21` | C `192.168.73.128/26` | `g0/1` | Giao trực tiếp |
| 1 | Trả lời tới `192.168.72.20` | `R-21` | Không có | Không | Hủy |
| 2 | Yêu cầu tới `192.168.73.10` | `R-19` | S `192.168.73.0/25` | `g0/0` | `192.168.73.194` |
| 2 | Yêu cầu | `R-20` | C `192.168.73.0/25` | `g0/1` | Giao trực tiếp |
| 2 | Trả lời tới `192.168.72.20` | `R-20` | S `192.168.72.0/24` | `g0/0` | `192.168.73.193` |
| 2 | Trả lời | `R-19` | C `192.168.72.0/24` | `g0/1` | Giao trực tiếp |

Kết quả: lần 1 `Request timed out.` (gói yêu cầu tới nơi, gói trả lời bị hủy ở `R-21`); lần 2 thông. Lệnh sửa trên `R-21`: `ip route 192.168.72.0 255.255.255.0 192.168.73.197` (gõ trong chế độ cấu hình). Lỗi hay gặp: kết luận "R-19 thiếu tuyến" vì ping xuất phát từ Phong Nha; chỉ lần theo chiều đi. Nếu sinh viên nêu thêm `R-21` cũng không có tuyến tới WAN1 `192.168.73.192/30` (đúng, nhưng không ảnh hưởng hai lần ping này): ghi nhận, không cộng điểm.

### N4 (phiếu (a): dấu hiệu 9, nguyên nhân 15, lệnh 10; phiếu (b), (c): 8, 15, 10)

| Phiếu | Dấu hiệu quyết định | Nguyên nhân | Router, cổng | Lệnh sửa |
|---|---|---|---|---|
| (a) | HN-SRV thông còn HN-NV không; `R-01` có tuyến đi tới DN-NV; `R-02` chỉ có S tới `10.20.2.192/27` | Thiếu tuyến về: `R-02` không có tuyến tới HN-NV `10.20.0.0/23`, gói trả lời bị hủy ở `R-02` | `R-02` | `configure terminal`, `ip route 10.20.0.0 255.255.254.0 10.20.2.225`, `exit` |
| (b) | Không có dòng C, L nào trên `GigabitEthernet0/1`; nhật ký lệnh thiếu `no shutdown`; cáp, switch tốt | Cổng `g0/1` của `R-02` chưa bật | `R-02` `g0/1` | `configure terminal`, `interface g0/1`, `no shutdown`, `exit`, `exit` |
| (c) | Máy `10.20.0.30` thông, máy `10.20.1.80` không tới được cả gateway; dòng C là `/24` thay vì `/23` | Sai mask trên `g0/1` của `R-01` (255.255.255.0 thay vì 255.255.254.0): router coi cổng chỉ thuộc `10.20.0.0/24`, không có dòng nào khớp `10.20.1.80` nên gói trả lời bị hủy | `R-01` `g0/1` | `configure terminal`, `interface g0/1`, `ip address 10.20.0.1 255.255.254.0`, `exit`, `exit` |

Phiếu (c): gõ lại `ip address` với mask đúng sẽ thay địa chỉ cũ, không cần xóa trước. Không yêu cầu giải thích ARP. Lỗi hay gặp: phiếu (a) sửa trên `R-01` (vì "máy hỏng ở Hà Nội"); phiếu (b) kết luận "đứt cáp" dù đề đã loại trừ; phiếu (c) sửa mask trên máy `10.20.1.80` thành `/24` (làm máy đó rời mạng HN-NV theo kế hoạch). Chấp nhận lệnh sửa không có `configure terminal`, `exit` nếu ghi rõ đang ở chế độ cấu hình.

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Câu trả lời "do AI sinh" được cài 4 lỗi có chủ đích, cộng lời khẳng định "đã kiểm tra, dán vào là chạy" là sai:

| Lỗi | Vị trí | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| Sai mask | Dòng 11 | `ip address 10.130.0.1 255.255.255.0` | `ip_interface('10.130.0.1/255.255.255.128').network` cho `10.130.0.0/25`; `10.130.0.200 in 10.130.0.0/25` là `False`: máy .128 đến .254 của VT-NV nằm ngoài dải cổng |
| Next hop không cùng mạng với cổng | Dòng 13 | `ip route 10.130.1.0 255.255.255.192 10.130.1.66` | `10.130.1.62` thuộc `10.130.1.0/26` (mạng ở xa), không thuộc `10.130.1.64/30` hay `10.130.0.0/24` của `R-22`; IOS nhận lệnh nhưng không đưa tuyến vào bảng (minh họa) |
| Quên `no shutdown` | Dòng 18-20 | Thêm `no shutdown` sau `interface g0/0` của `R-23` | Đường WAN không hoạt động, bảng `R-23` không có dòng C cho `10.130.1.64/30` |
| Thiếu tuyến về | Dòng 25 | Thêm trên `R-23`: `ip route 10.130.0.0 255.255.255.0 10.130.1.65` | Router không tự học mạng từ xa (Lesson 04); không có dòng này gói trả lời về VT-NV bị hủy ở `R-23` |

Các dòng 1-10, 12, 14-17, 21-24 đúng, quyết định đúng là "giữ"; dòng 18-20 "sửa" (thêm một dòng); dòng 25 "loại bỏ" và thay bằng lệnh `ip route`. Chấm: mỗi lỗi tìm đúng kèm bằng chứng 15 điểm (60); khối lệnh đã sửa đúng cho hai router 20; nhật ký đủ bốn cột, có bằng chứng tự chạy 20. Sinh viên chỉ tìm được lỗi `no shutdown` và lỗi thiếu tuyến về thường là đọc lướt; lỗi next hop `.62` dễ bị bỏ qua vì địa chỉ "trông giống" địa chỉ của `R-23`.

### P2 (câu 1: 40; câu 2: 20; câu 3: 40)

| Số chi nhánh | Số `ip route` trên R-01 | Số `ip route` trên mỗi router chi nhánh | Tổng số `ip route` |
|---|---|---|---|
| 1 | 2 | 2 | 4 |
| 3 | 6 | 6 | 24 |
| 6 | 12 | 12 | 84 |

Công thức với N chi nhánh: `R-01` cần 2N tuyến; mỗi chi nhánh cần 2 (LAN Hà Nội) + 2(N - 1) (LAN các chi nhánh khác) = 2N; tổng 2N + N × 2N. Câu 2: khi có chi nhánh thứ 7 phải sửa 7 router đang chạy (`R-01` và 6 chi nhánh cũ) và cấu hình router mới; thêm 28 lệnh (`R-01` thêm 2, mỗi chi nhánh cũ thêm 2 là 12, router mới 14). Câu 3 cần có: tĩnh dễ hiểu, kiểm soát rõ từng đường, không tốn tài nguyên trao đổi giữa router, nhưng phải gõ tay và không tự đổi đường khi một đường hỏng; động (RIP, OSPF, EIGRP) để router tự trao đổi và tự cập nhật bảng, hợp khi số router lớn. Rủi ro: gõ nhầm mạng, mask hay next hop làm một chi nhánh mất kết nối hoặc lưu lượng đi sai đường; giảm bằng phiếu thay đổi có duyệt, kiểm tra `show ip route` và `ping` trước sau, ghi nhật ký. Không yêu cầu cấu hình hay so sánh chi tiết giữa RIP, OSPF, EIGRP; bài đi sâu vào cơ chế các giao thức này không được cộng điểm.

### P3 (câu 1: 4 dòng × 15 = 60, mỗi dòng: thay đổi 8, tra 2 gói 7; câu 2: 20; câu 3: 20)

| Sau sự kiện | Dòng thêm vào | Dòng mất đi | Gói tới `10.20.2.200` | Gói tới `10.20.2.20` |
|---|---|---|---|---|
| (1) | C `10.20.3.0/24` Loopback1, L `10.20.3.1/32` | Không | `g0/2`, giao trực tiếp | `g0/0`, next hop `10.20.2.226` |
| (2) | Không | C `10.20.2.192/27`, L `10.20.2.193/32` | Hủy | `g0/0`, next hop `10.20.2.226` |
| (3) | Không | C `10.20.2.224/30`, L `10.20.2.225/32`, hai dòng S | Hủy | Hủy |
| (4) | Trong lúc mất điện bảng mất hết; có điện lại: xây lại C, L của `g0/1`, `g0/0`, Loopback1 và hai dòng S | So với sau (3): không mất thêm; `g0/2` vẫn tắt nên không có dòng của HN-SRV | Hủy | `g0/0`, next hop `10.20.2.226` |

Câu 2: gói từ `10.20.2.20` tới gateway `R-02`; `R-02` không có dòng nào khớp `10.20.3.1` nên hủy ngay tại `R-02`. Lệnh sửa trên `R-02`: `ip route 10.20.3.0 255.255.255.0 10.20.2.225`. `R-01` đã có tuyến về DN-NV nên không cần sửa thêm. Câu 3: next hop `10.20.2.226` chỉ tới được qua mạng kết nối trực tiếp `10.20.2.224/30`; khi `g0/0` ngừng hoạt động, dòng C đó mất nên router không còn biết đường tới next hop và gỡ các tuyến tĩnh khỏi bảng, dù lệnh `ip route` vẫn nằm trong cấu hình; cổng hoạt động lại thì các dòng S tự xuất hiện lại. Chấp nhận câu trả lời "dòng S còn nhưng không dùng được" nếu giải thích đúng lý do next hop. Lỗi hay gặp: sự kiện (4) ghi lại cả dòng của `g0/2` (quên trạng thái `shutdown` đã lưu).

### P4 (câu 1: 9 dòng, 40; câu 2: 30; câu 3: 30)

| Ping | Đường đi | Điều chứng minh được |
|---|---|---|
| (1) | `PC-A` tới `R-24` và về | `PC-A` và `g0/1` của `R-24` đúng địa chỉ, cổng đang hoạt động |
| (2) | `PC-A` tới `R-24`, router tự trả lời | `R-24` đã có địa chỉ `.193`; chưa chứng minh được đường WAN1 |
| (3) | Qua WAN1 tới `R-25`, `R-25` trả lời qua dòng C WAN1 | WAN1 hoạt động hai đầu |
| (4) | Đi: `R-24` (dòng S) tới `R-25` (dòng C) tới `PC-B`; về: `R-25` (S `172.26.8.0/24`) tới `R-24` | `R-25` có tuyến về LAN Cam Ranh; hai đầu WAN1 đúng |
| (5) | `R-24` (S `172.26.9.196/30`) tới `R-25`, `R-25` tự trả lời | `R-25` `g0/2` có địa chỉ; `R-24` có tuyến tới WAN2 |
| (6) | Gói yêu cầu tới `R-26`; gói trả lời từ `R-26` tới `172.26.8.10` không thông | Lỗi ở chiều về từ `R-26` hoặc ở `R-26` |
| (7) | Yêu cầu tới `PC-C`; trả lời qua gateway `R-26` không thông | Cùng điểm dừng với (6) |
| (8) | `PC-B` qua `R-25`, WAN2, `R-26` tới `PC-C` và về, thông | WAN2, `R-26` `g0/1`, `PC-C`, tuyến của `R-25` tới LAN Tuy Hòa, tuyến của `R-26` về LAN Ninh Hòa đều tốt |
| (9) | `PC-B` tới `R-26` `g0/0` thông | `g0/0` của `R-26` đang hoạt động |

Câu 2: lỗi ở `R-26`, thiếu (hoặc sai next hop) tuyến về `172.26.8.0/24`. Loại trừ: cổng chưa bật hay sai địa chỉ trên WAN2, `R-26` (ping 8, 9); `R-24` thiếu tuyến đi (bảng `R-24` đủ ba dòng S); `R-25` thiếu tuyến (ping 4, 5, 8); `PC-C` sai gateway (ping 8). Câu 3: chạy `show ip route` trên `R-26` để xác nhận; sửa bằng `ip route 172.26.8.0 255.255.255.0 172.26.9.197`. Lỗi hay gặp: kết luận lỗi ở `R-24` vì mọi ping hỏng đều xuất phát từ `PC-A`.

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: khối không được trùng các khối của Session 07 (`172.16.64.0/23`, `172.16.40.0/22`, `10.50.16.0/21`, `10.70.0.0/22`, `172.20.8.0/23`, `10.80.4.0/22`, `192.168.40.0/24`, `10.90.0.0/23`) và Session 08 (danh sách ở đầu tài liệu, kể cả `10.20.0.0/22`). Thiếu tuyến về ở bất kỳ router nào: tối đa 10 điểm tiêu chí khối lệnh. Bảng định tuyến dự kiến phải ghi "minh họa"; giảng viên đối chiếu số dòng C, L, S với khối lệnh. Dùng tuyến mặc định thay tuyến cụ thể: 0 điểm phần tuyến.
- S2: thứ tự mong đợi: ping gateway từ máy người dùng; xem `show ip route` của router nguồn (dòng C của LAN có đúng prefix không, có dòng S tới mạng đích không); ping cổng WAN đầu bên kia; xem `show ip route` của router đích (có tuyến về không, cổng LAN đích có dòng C không); ping máy đích từ router đích hoặc từ một máy khác cùng văn phòng để khoanh vùng. Phải phủ ba nhóm lỗi; thiếu kiểm tra tuyến về: tối đa 10 điểm tiêu chí phủ lỗi.
- S3: lệnh cho Phú Quốc: trên `R-01` `ip route 172.18.0.0 255.255.255.0 172.18.1.2`; trên `R-08` `ip route 10.20.0.0 255.255.254.0 172.18.1.1` và `ip route 10.20.2.192 255.255.255.224 172.18.1.1` (cổng `g0/0` của `R-08` là `172.18.1.2`, đầu `R-01` là `172.18.1.1` theo quy ước; `R-01` cần thêm một cổng nối WAN này, sinh viên tự chọn tên cổng). Cách quay lui chấp nhận lệnh `no ip route ...` cùng tham số (sinh viên tự tra). Tiêu chí phân quyền: phải có người duyệt khác người thực hiện và ghi nhật ký. Không yêu cầu tuyến cho Đà Nẵng; làm thêm đúng thì ghi nhận.
- S4: đề có nhiều hơn một lỗi hoặc có nhiều cách giải thích kết quả: trừ ở tiêu chí "chỉ có một đáp án". Tệp `.pkt` sau khi sửa phải ping thông; giảng viên mở thử một tệp bất kỳ. Lỗi nằm ngoài nội dung đã học (ACL, NAT, OSPF): 0 điểm tiêu chí lỗi thuộc nội dung đã học.

## Mức AI

C1-C4, N1-N4, P3, P4: AI-0 (bài tra bảng, tính và lần theo gói). P2: AI-1 cho câu 3 (chỉ nhờ giải thích khái niệm), phép đếm tự làm. S1-S4: AI-1. P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ kèm bằng chứng tự chạy.
