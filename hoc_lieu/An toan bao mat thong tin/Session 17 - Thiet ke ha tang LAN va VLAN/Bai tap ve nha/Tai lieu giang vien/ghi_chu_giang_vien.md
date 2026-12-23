# Ghi chú giảng viên – Bài tập về nhà Session 17

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C2, C4, N1, N2, P1, S2. Bộ này phủ đủ bốn lesson và đủ năm dạng bắt buộc của session: đếm broadcast domain và collision domain (C2), chọn lớp bảo mật và tiêu chí mạng đáng tin cậy (C4), thiết kế VLAN và mạng con cho văn phòng mới (N1), xét luồng giữa các VLAN (N2), phản biện thiết kế do AI sinh (P1). Phương án thay thế: C1, C3, N3, N4, P3, S3. P2 và P4 dùng cho lớp cần thêm phần so sánh, số liệu; S1 nên giao cùng C1; S4 nên giao sau P4.

Lesson liên quan từng bài: C1 L01; C2 L02 (và Session 01 Lesson 05); C3 L02 + L03; C4 L04 (và Session 04); N1 L01 + L03 (và Session 07); N2 L03 + L04; N3 L03 (và Session 06); N4 L02 + L03; P1 L02 + L03 + L04; P2 L02 + L03 + L04; P3 L04; P4 L01 + L02; S1 L01; S2 L01 đến L04; S3 L03 + L04; S4 L01 + L02 + L03. Lesson 01 có 6 bài, Lesson 02 có 8, Lesson 03 có 10, Lesson 04 có 7.

Bảng VLAN Hà Nội lấy nguyên từ đặc tả (mục 2 của `course_spec_ATBM_S12_S17.md`). Địa chỉ `PC-01`, `PC-02`, `PRN-01`, `SRV-01` theo bài đọc Session 15, 16. Thuật ngữ và thiết bị đối chiếu với bài đọc Lesson 01-04 của session (broadcast domain, collision domain, mạng phẳng, VLAN, trunk chỉ nêu tên, thiết bị tầng 3, ACL, VPN, IPsec, firewall, IPS/IDS, khả năng chịu lỗi, khả năng mở rộng, QoS, bảo mật; chính sách VLAN 99 hai luật như bài đọc Lesson 04). Bài đọc Lesson 03 đã có ví dụ `10.20.1.141` gửi `10.20.1.21`; bài đọc Lesson 04 đã có câu `KHACH-01` tới `SRV-01`, nên N2 dùng cặp máy khác (`PC-IT-02` tới `PC-KT-02`, `KHACH-01` tới `PRN-01`). Không bài nào yêu cầu lệnh cấu hình VLAN, trunk, định tuyến giữa VLAN hay firewall.

## Phép tính đã chạy lại

Mọi địa chỉ và số đếm đã chạy lại bằng `python -c` (CPython 3.14.0, Git Bash trên Windows 11, ngày 2026-11-13). Lệnh và kết quả:

Bảng VLAN Hà Nội (bối cảnh chung, N2, N3, N4, P4, S3):

```text
python -c "import ipaddress as I;V=['10.20.0.0/24','10.20.1.0/25','10.20.1.128/25','10.20.2.192/27','10.20.2.240/28'];B=I.ip_network('10.20.0.0/22');[print(n,I.ip_network(n).netmask,I.ip_network(n).num_addresses-2,I.ip_network(n)[1],I.ip_network(n).subnet_of(B)) for n in V];print(any(I.ip_network(a).overlaps(I.ip_network(b)) for a in V for b in V if a<b))"
10.20.0.0/24 255.255.255.0 254 10.20.0.1 True
10.20.1.0/25 255.255.255.128 126 10.20.1.1 True
10.20.1.128/25 255.255.255.128 126 10.20.1.129 True
10.20.2.192/27 255.255.255.224 30 10.20.2.193 True
10.20.2.240/28 255.255.255.240 14 10.20.2.241 True
False
```

N1, chọn prefix (số thiết bị + 1 gateway + 2 địa chỉ mạng và broadcast):

```text
python -c "import math;[print(v,n,32-math.ceil(math.log2(n+1+2)),2**math.ceil(math.log2(n+1+2))-2) for v,n in [(10,55),(20,25),(30,13),(40,5),(99,20)]]"
10 55 26 62
20 25 27 30
30 13 28 14
40 5 29 6
99 20 27 30
```

N1, bảng mạng (mạng, mask, số host, gateway, khả dụng đầu cho máy, khả dụng cuối, broadcast, nằm trong khối, chồng lấn `10.20.0.0/22`) và kiểm tra chồng lấn:

```text
python -c "import ipaddress as I;P=['10.20.4.0/26','10.20.4.64/27','10.20.4.96/27','10.20.4.128/28','10.20.4.144/29'];B=I.ip_network('10.20.4.0/24');[print(n,N.netmask,N.num_addresses-2,N[1],N[2],N[-2],N.broadcast_address,N.subnet_of(B),N.overlaps(I.ip_network('10.20.0.0/22'))) for n in P for N in [I.ip_network(n)]];print([(a,b) for a in P for b in P if a<b and I.ip_network(a).overlaps(I.ip_network(b))])"
10.20.4.0/26 255.255.255.192 62 10.20.4.1 10.20.4.2 10.20.4.62 10.20.4.63 True False
10.20.4.64/27 255.255.255.224 30 10.20.4.65 10.20.4.66 10.20.4.94 10.20.4.95 True False
10.20.4.96/27 255.255.255.224 30 10.20.4.97 10.20.4.98 10.20.4.126 10.20.4.127 True False
10.20.4.128/28 255.255.255.240 14 10.20.4.129 10.20.4.130 10.20.4.142 10.20.4.143 True False
10.20.4.144/29 255.255.255.248 6 10.20.4.145 10.20.4.146 10.20.4.150 10.20.4.151 True False
[]
```

N1, phần dự phòng:

```text
python -c "import ipaddress as I;r=[I.ip_network('10.20.4.0/24')];P=['10.20.4.0/26','10.20.4.64/27','10.20.4.96/27','10.20.4.128/28','10.20.4.144/29'];exec('for n in P:\n N=I.ip_network(n);r=[x for s in r for x in (s.address_exclude(N) if N.subnet_of(s) else [s])]');print(sorted(r))"
[IPv4Network('10.20.4.152/29'), IPv4Network('10.20.4.160/27'), IPv4Network('10.20.4.192/26')]
```

N2 (VLAN của từng máy, ACL luật 1 xét đích thuộc `10.20.0.0/22`):

```text
python -c "import ipaddress as I;V={10:'10.20.0.0/24',20:'10.20.1.0/25',30:'10.20.1.128/25',40:'10.20.2.192/27',99:'10.20.2.240/28'};M={'PC-01':'10.20.0.21','PC-02':'10.20.0.22','PRN-01':'10.20.0.50','PC-KT-01':'10.20.1.21','PC-KT-02':'10.20.1.23','PC-KT-03':'10.20.1.24','PC-IT-02':'10.20.1.142','SRV-01':'10.20.2.200','KHACH-01':'10.20.2.250'};[print(k,a,[v for v,n in V.items() if I.ip_address(a) in I.ip_network(n)]) for k,a in M.items()];A=I.ip_network('10.20.0.0/22');print('PRN-01 in /22',I.ip_address('10.20.0.50') in A,'web in /22',I.ip_address('198.51.100.40') in A,'PC-KT-02 in /22',I.ip_address('10.20.1.23') in A)"
PC-01 10.20.0.21 [10]
PC-02 10.20.0.22 [10]
PRN-01 10.20.0.50 [10]
PC-KT-01 10.20.1.21 [20]
PC-KT-02 10.20.1.23 [20]
PC-KT-03 10.20.1.24 [20]
PC-IT-02 10.20.1.142 [30]
SRV-01 10.20.2.200 [40]
KHACH-01 10.20.2.250 [99]
PRN-01 in /22 True web in /22 False PC-KT-02 in /22 True
```

N3 (nhãn `gateway` ở dòng WAN nghĩa là địa chỉ khả dụng đầu tiên của `10.20.2.224/30`, tức cổng `g0/0` của `R-01`):

```text
python -c "import ipaddress as I;V={10:'10.20.0.0/24',20:'10.20.1.0/25',30:'10.20.1.128/25',40:'10.20.2.192/27',99:'10.20.2.240/28','WAN':'10.20.2.224/30','DN-NV':'10.20.2.0/25'};L=['10.20.0.150','10.20.1.127','10.20.1.128','10.20.1.200','10.20.2.210','10.20.2.225','10.20.2.241','10.20.2.252','10.20.1.5','10.20.2.100'];[print(a,[(v,'mang' if x==N.network_address else 'broadcast' if x==N.broadcast_address else 'gateway' if x==N[1] else 'host',str(N[1])) for v,n in V.items() for N in [I.ip_network(n)] if x in N]) for a in L for x in [I.ip_address(a)]]"
10.20.0.150 [(10, 'host', '10.20.0.1')]
10.20.1.127 [(20, 'broadcast', '10.20.1.1')]
10.20.1.128 [(30, 'mang', '10.20.1.129')]
10.20.1.200 [(30, 'host', '10.20.1.129')]
10.20.2.210 [(40, 'host', '10.20.2.193')]
10.20.2.225 [('WAN', 'gateway', '10.20.2.225')]
10.20.2.241 [(99, 'gateway', '10.20.2.241')]
10.20.2.252 [(99, 'host', '10.20.2.241')]
10.20.1.5 [(20, 'host', '10.20.1.1')]
10.20.2.100 [('DN-NV', 'host', '10.20.2.1')]
```

P1 (thiết kế của AI, rồi bản đã sửa):

```text
python -c "import ipaddress as I;A=[('10','10.20.2.0/26'),('20','10.20.2.64/27'),('30','10.20.2.32/27'),('99','10.20.2.64/27')];[print(x,y,I.ip_network(a).overlaps(I.ip_network(b))) for i,(x,a) in enumerate(A) for (y,b) in A[i+1:]]"
10 20 False
10 30 True
10 99 False
20 30 False
20 99 True
30 99 False

python -c "import ipaddress as I;F=['10.20.2.0/26','10.20.2.64/27','10.20.2.96/27','10.20.2.128/26'];[print(n,N.netmask,N.num_addresses-2,N[1],N[-2],N.broadcast_address) for n in F for N in [I.ip_network(n)]];print([I.ip_network(a).overlaps(I.ip_network(b)) for a in F for b in F if a<b]);print([I.ip_network(n).subnet_of(I.ip_network('10.20.2.0/25')) for n in F[:3]])"
10.20.2.0/26 255.255.255.192 62 10.20.2.1 10.20.2.62 10.20.2.63
10.20.2.64/27 255.255.255.224 30 10.20.2.65 10.20.2.94 10.20.2.95
10.20.2.96/27 255.255.255.224 30 10.20.2.97 10.20.2.126 10.20.2.127
10.20.2.128/26 255.255.255.192 62 10.20.2.129 10.20.2.190 10.20.2.191
[False, False, False, False, False, False]
[True, True, True]
```

Số đếm C2, N4 (collision domain, broadcast domain) và P4:

```text
python -c "print('C2',1+2+1+3+1+1,3);print('N4',9+4+1,5+1,1+1);d=[1600,800,800,200,100];t=sum(d);print('P4',t,[round(x/t*100,1) for x in d],round(t/60,1),d[0],round(d[0]/60,1),t-d[0],round((t-d[0])/t*100,1))"
C2 9 3
N4 14 6 2
P4 3500 [45.7, 22.9, 22.9, 5.7, 2.9] 58.3 1600 26.7 1900 54.3
```

Thiết kế tham chiếu S2 (một trong nhiều cách đúng):

```text
python -c "import ipaddress as I;P=[('10 KINH-DOANH',30,'10.20.5.0/26'),('99 KHACH',25,'10.20.5.64/27'),('20 KE-TOAN',8,'10.20.5.96/28'),('30 KY-THUAT',6,'10.20.5.112/28'),('50 CAMERA',6,'10.20.5.128/28'),('60 VOICE',10,'10.20.5.144/28'),('40 MAY-CHU-IN',4,'10.20.5.160/29')];B=I.ip_network('10.20.5.0/24');[print(t,n,N,N.num_addresses-2,n+1<=N.num_addresses-2,N[1],N.subnet_of(B),N.overlaps(I.ip_network('10.20.0.0/22')) or N.overlaps(I.ip_network('10.20.4.0/24'))) for t,n,s in P for N in [I.ip_network(s)]];print([(a,b) for _,_,a in P for _,_,b in P if a<b and I.ip_network(a).overlaps(I.ip_network(b))])"
10 KINH-DOANH 30 10.20.5.0/26 62 True 10.20.5.1 True False
99 KHACH 25 10.20.5.64/27 30 True 10.20.5.65 True False
20 KE-TOAN 8 10.20.5.96/28 14 True 10.20.5.97 True False
30 KY-THUAT 6 10.20.5.112/28 14 True 10.20.5.113 True False
50 CAMERA 6 10.20.5.128/28 14 True 10.20.5.129 True False
60 VOICE 10 10.20.5.144/28 14 True 10.20.5.145 True False
40 MAY-CHU-IN 4 10.20.5.160/29 6 True 10.20.5.161 True False
[]
```

## Đáp án mức Cơ bản

### C1 (phần 1: 14 điểm mỗi dòng, 70 điểm; phần 2: 10 điểm mỗi phàn nàn, 30 điểm)

| Nhóm | Số thiết bị cần địa chỉ | Dịch vụ cần dùng | Ghi chú |
|---|---|---|---|
| Kinh doanh | 55 (52 máy + 3 máy in) | Phần mềm tour, in ấn, tệp trên máy chủ; Internet | Nhóm đông nhất |
| Kế toán | 25 | Dữ liệu lương, tệp, in ấn | Chỉ kế toán được xem dữ liệu lương |
| Kỹ thuật | 13 | Dịch vụ trên máy chủ | |
| Máy chủ | 5 | Cung cấp tệp, in ấn, phần mềm tour cho mọi phòng | Dịch vụ dùng chung |
| Khách | 20 (tối đa) | Chỉ Internet | Không được vào mạng nội bộ |

Phàn nàn: giờ cao điểm mạng chậm là hiệu năng; ai cắm dây cũng vào được máy kế toán là bảo mật; đổi chỗ phải đi dây lại là quản lý.

Lỗi hay gặp: ghi kinh doanh 52 (quên 3 máy in); ghi khách 0 vì "khách không phải nhân viên". Số 55, 25, 13, 5, 20 dùng lại ở N1.

### C2 (phần 1: 50 điểm; phần 2: 50 điểm)

Collision domain: 9.

| Miền | Gồm |
|---|---|
| 1 | `HUB-01` cùng `PC-T1`, `PC-T2`, `PC-T3` và đoạn cáp `HUB-01` – `SW-A` `Fa0/1` |
| 2, 3 | `SW-A` `Fa0/2` – `PC-T4`; `SW-A` `Fa0/3` – `PC-T5` |
| 4 | `SW-A` `Gi0/1` – `R-01` `g0/1` |
| 5, 6, 7 | `SW-B` `Fa0/1` – `PC-T6`; `Fa0/2` – `PC-T7`; `Fa0/3` – `PRN-T` |
| 8 | `SW-B` `Gi0/1` – `R-01` `g0/2` |
| 9 | `R-01` `g0/0` – `R-02` `g0/0` |

Broadcast domain: 3. (1) phía `g0/1`: `PC-T1` đến `PC-T5`, `HUB-01`, `SW-A`; (2) phía `g0/2`: `PC-T6`, `PC-T7`, `PRN-T`, `SW-B`; (3) đường `R-01` – `R-02`.

Broadcast của `PC-T1`: `HUB-01` lặp tới `PC-T2`, `PC-T3` và `SW-A`; `SW-A` gửi tràn tới `PC-T4`, `PC-T5` và `R-01` `g0/1`. `R-01` nhận nhưng không chuyển tiếp, nên `PC-T6`, `PC-T7`, `PRN-T` không nhận.

Chấm phần 1: số broadcast domain 10, liệt kê 15; số collision domain 10, liệt kê 15. Phần 2: bốn thiết bị đầu cuối nhận được 30; dừng ở `R-01` 20.

Lỗi hay gặp: đếm 3 collision domain cho ba máy cắm Hub; đếm 1 broadcast domain cho cả sơ đồ (quên router chia broadcast domain); đếm mỗi cổng switch là một broadcast domain; quên đường WAN.

### C3 (12,5 điểm mỗi dòng: 7,5 điểm Đúng/Sai, 5 điểm lý do hoặc phát biểu viết lại)

| Phát biểu | Đáp án | Phát biểu đúng hoặc lý do |
|---|---|---|
| 1 | Đúng | Mỗi VLAN là một LAN ảo, một broadcast domain |
| 2 | Sai | `PC-01` (VLAN 10) và `PC-KT-01` (VLAN 20) khác VLAN, phải qua `R-01` dù cùng switch |
| 3 | Sai | `PC-KT-01` ở VLAN 20, `PC-IT-01` ở VLAN 30; ARP request chỉ đi trong VLAN 20 |
| 4 | Đúng | Mặc định mọi cổng cùng một VLAN, tức một LAN |
| 5 | Đúng | Cách cũ mỗi LAN một switch; VLAN chia một switch thành nhiều LAN ảo |
| 6 | Sai | Khác VLAN vẫn cần định tuyến ở thiết bị tầng 3 |
| 7 | Đúng | Mỗi VLAN một mạng con trong bảng VLAN Hà Nội |
| 8 | Đúng | Đổi VLAN của cổng, không đi lại dây (lợi ích dễ quản lý). Lưu ý máy cũng phải nhận địa chỉ trong `10.20.1.0/25` |

### C4 (12,5 điểm mỗi dòng: 8 điểm lựa chọn, 4,5 điểm lý do)

| Nhu cầu | Đáp án |
|---|---|
| 1 | ACL (danh sách luật cho phép, chặn theo địa chỉ trên router hiện có) |
| 2 | VPN (IPsec): đường hầm mã hóa qua Internet |
| 3 | Firewall: lọc gói, bao gồm và mở rộng hơn ACL; firewall thế hệ mới có cả định tuyến |
| 4 | IPS/IDS: phát hiện, ngăn chặn xâm nhập |
| 5 | Khả năng chịu lỗi (có đường dự phòng) |
| 6 | Khả năng mở rộng |
| 7 | QoS (ưu tiên lưu lượng quan trọng) |
| 8 | Bảo mật |

Chấp nhận "Firewall" ở dòng 1 nếu sinh viên ghi rõ firewall cũng làm được nhưng đề yêu cầu dùng `R-01` hiện có; khi đó cho 8/12,5. Không chấp nhận ACL ở dòng 4: ACL chỉ so địa chỉ và cổng, không nhận diện dấu hiệu xâm nhập.

## Đáp án mức Nâng cao

### N1 (phần 1: 14 điểm mỗi dòng, 70 điểm; phần 2: 10 điểm; phần 3: 20 điểm)

| VLAN | Mạng | Mask | Số host tối đa | Gateway | Khả dụng cho máy | Broadcast |
|---|---|---|---|---|---|---|
| 10 KINH-DOANH (55) | `10.20.4.0/26` | 255.255.255.192 | 62 | `10.20.4.1` | `10.20.4.2` – `10.20.4.62` | `10.20.4.63` |
| 20 KE-TOAN (25) | `10.20.4.64/27` | 255.255.255.224 | 30 | `10.20.4.65` | `10.20.4.66` – `10.20.4.94` | `10.20.4.95` |
| 99 KHACH (20) | `10.20.4.96/27` | 255.255.255.224 | 30 | `10.20.4.97` | `10.20.4.98` – `10.20.4.126` | `10.20.4.127` |
| 30 KY-THUAT (13) | `10.20.4.128/28` | 255.255.255.240 | 14 | `10.20.4.129` | `10.20.4.130` – `10.20.4.142` | `10.20.4.143` |
| 40 MAY-CHU (5) | `10.20.4.144/29` | 255.255.255.248 | 6 | `10.20.4.145` | `10.20.4.146` – `10.20.4.150` | `10.20.4.151` |

Dự phòng: `10.20.4.152/29`, `10.20.4.160/27`, `10.20.4.192/26`.

Trong mỗi dòng: mạng 4, mask 2, số host 2, gateway 2, khả dụng 2, broadcast 2. Hai trường hợp biên: kỹ thuật 13 + 1 = 14 vừa đúng /28; máy chủ 5 + 1 = 6 vừa đúng /29. Sinh viên quên cộng gateway vẫn ra cùng prefix ở bài này, nhưng phải ghi phép tính có gateway mới đủ điểm phần 1. Đặt VLAN 99 trước VLAN 20 sai quy ước: trừ 4 điểm mỗi dòng bị đổi, vẫn cộng các cột tính nhất quán. Phần 3 phải có kiểm tra cả ba ý (trong khối, không chồng lấn nhau, không chồng lấn `10.20.0.0/22`) và kết quả chép nguyên; thiếu một ý trừ 7 điểm.

### N2 (12,5 điểm mỗi dòng: 3 điểm cùng VLAN, 3 điểm qua `R-01`, 4 điểm kết quả, 2,5 điểm lý do)

| Luồng | Cùng VLAN? | Qua `R-01`? | Kết quả | Lý do |
|---|---|---|---|---|
| 1 `PC-KT-01` – `PC-KT-02` | Có (20) | Không | Tới được | Cùng VLAN, `SW-01` chuyển frame trực tiếp |
| 2 `PC-01` – `SRV-01` | Không (10, 40) | Có | Tới được | Khác VLAN, `R-01` định tuyến; VLAN 10 không có ACL |
| 3 `PC-IT-02` – `PC-KT-02` | Không (30, 20) | Có | Tới được | `10.20.1.142` thuộc `/25` thứ hai, khác VLAN dù cùng `10.20.1.x` |
| 4 `KHACH-01` – `PRN-01` | Không (99, 10) | Có | Bị chặn | Luật 1: nguồn trong `10.20.2.240/28`, đích `10.20.0.50` trong `10.20.0.0/22` |
| 5 `KHACH-01` – `198.51.100.40` | Không (đích ở Internet) | Có | Tới được | Đích ngoài `10.20.0.0/22`, luật 2 cho phép |
| 6 `PC-KT-03` – `PC-KT-01` | Có (20) | Không | Tới được | Cùng VLAN, khác switch; frame đi qua đường trunk, không lên tầng 3 |
| 7 `PC-KT-02` – `KHACH-01` | Không (20, 99) | Có | Chỉ đi được một chiều | Yêu cầu tới được; phản hồi từ VLAN 99 tới `10.20.1.23` bị luật 1 chặn |
| 8 `PC-02` – `PRN-01` | Có (10) | Không | Tới được | Cùng VLAN 10 trên `SW-01` |

Lỗi hay gặp: luồng 3 ghi "cùng mạng `10.20.1.0`" (đọc theo /24); luồng 6 ghi "qua `R-01` vì khác switch"; luồng 7 ghi "tới được vì ACL chỉ chặn khách" (quên phản hồi đi theo chiều ngược lại).

### N3 (10 điểm mỗi dòng: 3 điểm VLAN, 3 điểm loại, 2 điểm dùng được hay không, 2 điểm gateway)

| Địa chỉ | VLAN | Loại địa chỉ | Dùng cho máy | Gateway cần đặt |
|---|---|---|---|---|
| `10.20.0.150` | 10 | Host | Được | `10.20.0.1` |
| `10.20.1.127` | 20 | Broadcast của `10.20.1.0/25` | Không | Không áp dụng |
| `10.20.1.128` | 30 | Địa chỉ mạng `10.20.1.128/25` | Không | Không áp dụng |
| `10.20.1.200` | 30 | Host | Được | `10.20.1.129` |
| `10.20.2.210` | 40 | Host | Được | `10.20.2.193` |
| `10.20.2.225` | Không thuộc VLAN nào | Thuộc WAN `10.20.2.224/30`, đang là cổng `g0/0` của `R-01` | Không | Không áp dụng |
| `10.20.2.241` | 99 | Trùng gateway VLAN 99 | Không | Không áp dụng |
| `10.20.2.252` | 99 | Host | Được | `10.20.2.241` |
| `10.20.1.5` | 20 | Host | Được | `10.20.1.1` |
| `10.20.2.100` | Không thuộc VLAN nào của Hà Nội | Thuộc DN-NV `10.20.2.0/25` của Đà Nẵng | Không (ở Hà Nội) | Không áp dụng |

Phần lệnh `python -c` không tính điểm riêng nhưng bắt buộc; thiếu lệnh trừ 10 điểm tổng. Lỗi hay gặp: coi `10.20.1.128` là host của VLAN 20 vì đọc VLAN 20 là `10.20.1.0/24`; coi `10.20.2.241` là host hợp lệ.

### N4 (phần 1: 30 điểm; phần 2: 30 điểm; phần 3: 40 điểm)

| Trường hợp | Broadcast domain | Collision domain | Cổng ra trên `SW-02` | Cổng ra trên `SW-01` | Thiết bị nhận |
|---|---|---|---|---|---|
| Có 5 VLAN | 6 (5 VLAN + WAN) | 14 | `Gi0/1` | `Fa0/9`, `Fa0/10`, `Fa0/24` | `PC-KT-01`, `PC-KT-02`, `R-01` |
| Một VLAN | 2 (LAN + WAN) | 14 | `Fa0/1`, `Fa0/2`, `Fa0/4`, `Gi0/1` | `Fa0/1`, `Fa0/2`, `Fa0/3`, `Fa0/9`, `Fa0/10`, `Fa0/15`, `Fa0/21`, `Fa0/24` | `PC-IT-02`, `PC-IT-03`, `AP-02`, `PC-01`, `PC-02`, `PRN-01`, `PC-KT-01`, `PC-KT-02`, `PC-IT-01`, `SRV-01` và `R-01` |

Collision domain 14 = 9 đoạn cáp ở `SW-01` (`Fa0/1`, `Fa0/2`, `Fa0/3`, `Fa0/9`, `Fa0/10`, `Fa0/15`, `Fa0/21`, `Fa0/24`, `Gi0/1`) + 4 đoạn ở `SW-02` (`Fa0/1` đến `Fa0/4`; đoạn `Gi0/1` – `Gi0/1` đã tính) + 1 đường WAN. VLAN không đổi số collision domain. `R-01` nhận ARP request trên cổng của VLAN 20 nhưng không chuyển broadcast sang mạng khác.

Chấm phần 1: broadcast domain 15, collision domain 15. Phần 2: cổng `SW-02` 10, cổng `SW-01` 10, thiết bị nhận 10. Phần 3: 10 điểm mỗi cột. Lỗi hay gặp: tính `Gi0/1` hai lần (ra 15 collision domain); quên `Fa0/24` vì "router không thuộc VLAN".

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Câu trả lời "do AI sinh" được cài 4 lỗi có chủ đích:

| Lỗi | Dòng | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| Switch chia broadcast domain | 1 | Switch tầng 2 chia collision domain (mỗi cổng một miền), không chia broadcast domain; không có VLAN thì cả switch là một broadcast domain. VLAN cần cho cả hiệu năng, bảo mật, quản lý | Khái niệm Lesson 02; ví dụ ARP request gửi tràn ra mọi cổng |
| Mạng con chồng lấn | 4 | VLAN 30 `10.20.2.96/27`, gateway `10.20.2.97` | `overlaps` cho VLAN 10 và VLAN 30 ra `True`; `10.20.2.32/27` nằm trong `10.20.2.0/26` |
| Khách chung mạng con với kế toán | 5 | VLAN 99 dùng DN-WIFI `10.20.2.128/26`, gateway `10.20.2.129` (50 + 1 = 51, không vượt 62) | Cùng mạng con thì không còn ranh giới tầng 3 để đặt ACL; `overlaps` VLAN 20 và VLAN 99 ra `True` |
| Khác VLAN gửi trực tiếp | 6 | Máy khác VLAN không gửi frame trực tiếp cho nhau; phải qua `R-02` (thiết bị tầng 3) dù cùng switch | Mâu thuẫn với chính dòng 8; khái niệm Lesson 03 |

Dòng 2, 3, 7, 8 đúng, quyết định đúng là "giữ" (40 + 1 = 41 không vượt 62 nên /26 đúng; 20 + 1 = 21 không vượt 30 nên /27 đúng). Bảng VLAN đã sửa: VLAN 10 `10.20.2.0/26` gateway `10.20.2.1`; VLAN 20 `10.20.2.64/27` gateway `10.20.2.65`; VLAN 30 `10.20.2.96/27` gateway `10.20.2.97`; VLAN 99 `10.20.2.128/26` gateway `10.20.2.129`. Ba mạng đầu lấp đầy `10.20.2.0/25`.

Chấm: mỗi lỗi tìm đúng và có bằng chứng 15 điểm (60); bảng VLAN đã sửa đúng và có kết quả `python -c` 15; nhật ký đủ 8 dòng, bốn cột 25. Sinh viên đánh dấu dòng 7 hoặc 8 là sai: trừ 5 điểm mỗi dòng. Sinh viên chỉ thấy lỗi dòng 4, 5 mà bỏ qua dòng 1, 6 thường là chỉ kiểm địa chỉ bằng máy mà không đọc phần khái niệm.

### P2

Đáp án tham chiếu: A cần 4 switch, 4 cổng LAN trên router, 4 broadcast domain; B cần 1 switch, 1 cổng router nối qua đường trunk, vẫn 4 broadcast domain. Chuyển chỗ: A phải đi dây sang switch khác (hoặc chuyển máy), B chỉ đổi VLAN của cổng. Switch hỏng: A chỉ mất một nhóm, B mất cả 4 nhóm (điểm yếu của B). Thêm nhóm thứ năm: A cần thêm switch và cổng router, B thêm một VLAN nếu còn cổng. Ở cả hai phương án, gói từ kế toán sang kinh doanh đều qua tầng 3. Kết luận hợp lý: chọn B cho tiết kiệm và dễ quản lý, kèm biện pháp giảm rủi ro một điểm hỏng (switch dự phòng, nguồn dự phòng).

Chấm: bảng 6 tiêu chí 48 (8 điểm mỗi tiêu chí); câu (2) 20 (trừ hết nếu ghi B "không cần tầng 3 vì cùng switch"); kết luận có nêu điểm yếu 32.

### P3

Đáp án tham chiếu: chịu lỗi chưa đạt (một router, một nhà mạng, một sợi cáp giữa hai switch); mở rộng đạt một phần (còn `10.20.3.0/24` và vài khối nhỏ, nhưng thêm phòng lớn sẽ khó); QoS chưa đạt (họp video bị giật khi tải tệp lớn); bảo mật đạt một phần (có VLAN và ACL, chưa có firewall, IPS/IDS). Đề xuất ở mức khái niệm: đường Internet thứ hai hoặc liên kết đôi giữa switch; xin thêm khối địa chỉ hoặc để dành mạng lớn; QoS ưu tiên thoại, hình; firewall và IPS/IDS ở biên. Mô hình hai switch lõi là tham khảo, không bắt buộc cho 400 người.

Chấm: bảng bốn tiêu chí có bằng chứng từ hiện trạng 40; đề xuất có cái giá phải trả 30; thứ tự ưu tiên có lý do 30. Trừ điểm nếu đề xuất là lệnh cấu hình hoặc đánh giá "đạt" mọi tiêu chí.

### P4

1. Tổng 3.500 frame; kinh doanh 45,7%, kế toán 22,9%, kỹ thuật 22,9%, máy chủ 5,7%, khách 2,9%; trung bình khoảng 58,3 frame mỗi giây.
2. Sau khi chia VLAN, `PC-05` (VLAN 10) chỉ nhận broadcast của VLAN 10: 1.600 frame (khoảng 26,7 mỗi giây), giảm 1.900 frame, tức 54,3%.
3. Khách mở được thư mục kế toán: bảo mật; VLAN 99 tách khách khỏi LAN kế toán, nhưng muốn chặn luồng giữa VLAN phải có ACL hoặc firewall trên thiết bị tầng 3. Đổi chỗ phải đi dây: quản lý; VLAN giải quyết bằng đổi VLAN của cổng.
4. Ví dụ: broadcast trong chính VLAN 10 vẫn còn (cần chia nhỏ hơn hoặc giảm nguồn phát); lưu lượng unicast lớn (tải tệp) vẫn gây nghẽn (cần QoS, nâng băng thông); VLAN không phát hiện xâm nhập (cần IPS/IDS).

Chấm: 25 điểm mỗi ý. Ý 2 sai nếu sinh viên trừ cả broadcast của kinh doanh.

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: phiếu phải hỏi được dữ liệu như C1 (số người, máy in, dịch vụ dùng chung, ai được xem gì, khách cần gì). Trừ điểm nếu câu hỏi dùng thuật ngữ ("bạn cần bao nhiêu VLAN?").
- S2: thiết kế tham chiếu (một trong nhiều cách đúng): VLAN 10 kinh doanh `10.20.5.0/26`; VLAN 99 khách `10.20.5.64/27`; VLAN 20 kế toán `10.20.5.96/28`; VLAN 30 kỹ thuật `10.20.5.112/28`; VLAN 50 camera `10.20.5.128/28`; VLAN 60 IP phone `10.20.5.144/28`; VLAN 40 máy chủ và máy in `10.20.5.160/29`. Lưu ý 30 nhân viên kinh doanh + 1 gateway = 31 không vừa /27. Chấp nhận gộp máy in vào VLAN phòng ban, gộp camera vào máy chủ nếu có lý do. Ma trận luồng phải có khách chỉ ra Internet và kế toán được bảo vệ. Thiếu kết quả `python -c`: 0 điểm tiêu chí địa chỉ.
- S3: ma trận mong đợi: mọi VLAN tới `SRV-01` ở dịch vụ phần mềm tour; chỉ VLAN 20 tới dữ liệu lương; VLAN 30 tới mọi VLAN để quản trị; VLAN 99 chỉ ra Internet. Kế hoạch kiểm thử phải có ít nhất 2 luồng phải bị chặn (ví dụ `KHACH-01` tới `SRV-01`, `PC-01` tới dữ liệu lương). Bài viết lệnh ACL thay cho mô tả bằng lời không trừ điểm nhưng không cộng thêm.
- S4: không yêu cầu giá thiết bị thật; số tiền nếu có phải ghi giả định. Bắt buộc nêu VLAN cần thiết bị tầng 3 và không thay được firewall; thiếu ý này 0 điểm tiêu chí "nêu cả giới hạn".

## Lỗi hay gặp chung

- Đếm broadcast domain theo số cổng switch (nhầm với collision domain); quên router chia broadcast domain.
- Đọc `10.20.1.0/25` và `10.20.1.128/25` thành một mạng `10.20.1.0/24`, kết luận kế toán và kỹ thuật "cùng mạng".
- Cho rằng hai máy cắm cùng switch thì gửi trực tiếp cho nhau dù khác VLAN.
- Quên cộng gateway khi chọn prefix; chọn prefix chỉ theo số máy.
- Coi ACL, firewall, IPS/IDS là một; coi QoS là tính năng bảo mật.

## Mức AI

C1-C4, N1-N4: AI-0. P2, P3, P4, S1-S4: AI-1 (chỉ nhờ giải thích khái niệm, gợi ý câu hỏi; tính toán và kết luận tự làm, có kiểm chứng bằng `ipaddress`). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ.

## Chỗ suy diễn ngoài nguồn

- Văn phòng Hải Phòng (khối `10.20.4.0/24`), văn phòng đại diện Huế (P2), văn phòng Cần Thơ (khối `10.20.5.0/24`), switch `SW-DN-01` ở Đà Nẵng, nhu cầu từng phòng ở C1, N1, P1, P2, S2 là giả định của ngân hàng bài; hai khối mới nằm ngoài `10.20.0.0/22` để không đụng loopback minh họa `10.20.3.1/24` của Session 08.
- `PC-KT-01` (`10.20.1.21`, `SW-01` `Fa0/9`), `PC-IT-01` (`10.20.1.141`, `Fa0/15`), `KHACH-01` (`10.20.2.250`), dải cổng VLAN 10 `Fa0/1`-`Fa0/8`, VLAN 20 `Fa0/9`-`Fa0/14`, VLAN 30 `Fa0/15`-`Fa0/20` và trunk `Fa0/24` tới `R-01` lấy theo bài đọc Lesson 03, 04. Các tên còn lại (`PC-KT-02`, `PC-KT-03`, `PC-IT-02`, `PC-IT-03`, `AP-02`), cổng `Fa0/21` của `SRV-01`, `SW-02` nối bằng `Gi0/1` là quy ước riêng của ngân hàng (đã kiểm thuộc đúng VLAN). Số máy Hà Nội (200, 100, 100, 20, 10) theo đặc tả mục 2.
- `R-01` giữ gateway mọi VLAN qua một đường trunk tới `SW-01` `Fa0/24`; Session 08 đặt HN-SRV ở cổng `g0/2`. Ngân hàng không xét cổng vật lý nào của `R-01` mang VLAN 40, chỉ dùng ý "khác VLAN phải qua tầng 3".
- ACL ở N2 là quy ước của đề (xét từng gói riêng lẻ, không nhớ trạng thái kết nối) để luồng 7 có một đáp án.
- Số liệu broadcast ở P4 là số giả định cho bài tập, đã ghi rõ trong đề.
- Mô hình hai switch lõi ở P3 dựa theo Hình 5 của nguồn (sơ đồ core, distribution, access có đường dự phòng); chỉ dùng làm tham khảo cho tiêu chí chịu lỗi.
