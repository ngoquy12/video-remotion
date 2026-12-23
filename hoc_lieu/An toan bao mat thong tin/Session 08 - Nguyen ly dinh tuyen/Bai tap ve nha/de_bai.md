# Bài tập về nhà – Session 08: Nguyên lý định tuyến

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: công ty du lịch Sao Biển đã quy hoạch lại địa chỉ bằng khối `10.20.0.0/22`. Văn phòng Hà Nội có router `R-01` (`g0/0` 10.20.2.225/30 nối WAN, `g0/1` 10.20.0.1/23 cho HN-NV, `g0/2` 10.20.2.193/27 cho HN-SRV); chi nhánh Đà Nẵng có router `R-02` (`g0/0` 10.20.2.226/30 nối WAN, `g0/1` 10.20.2.1/25 cho DN-NV, `g0/2` 10.20.2.129/26 cho DN-WIFI). Các văn phòng mới trong bài này là văn phòng hư cấu, mỗi văn phòng dùng một khối địa chỉ riêng và router riêng (từ `R-07` trở đi). Minh là nhân viên hỗ trợ IT, chị Hạnh là quản trị hệ thống.

Quy ước dùng trong mọi bài, trừ khi đề ghi khác:

- Cổng LAN của router nhận địa chỉ khả dụng đầu tiên của mạng con. Với đường WAN `/30` ghi dạng "WAN R-x – R-y", router ghi trước dùng địa chỉ khả dụng đầu tiên, router ghi sau dùng địa chỉ khả dụng thứ hai.
- Lệnh Cisco IOS viết đầy đủ, mỗi lệnh một dòng; khối lệnh của một cổng theo thứ tự `interface`, `no shutdown`, `ip address <địa chỉ> <mask>`, `exit`; mask ghi dạng thập phân. Được viết tắt tên cổng như `g0/1`.
- Tuyến tĩnh viết dạng `ip route <mạng> <mask> <next-hop>`. Không dùng tuyến mặc định `0.0.0.0 0.0.0.0` trong bài này.
- Kết quả lệnh `show ip route` và `ping` trong đề đều là kết quả minh họa theo định dạng Cisco IOS và Windows, không chạy trên thiết bị thật.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài, có lập luận ngắn cho từng dòng. Được dùng module `ipaddress` của Python để tự kiểm tra (ví dụ địa chỉ có thuộc một mạng không), nhưng phải ghi lệnh đã chạy. Được dựng lại sơ đồ trên Cisco Packet Tracer để thử, không bắt buộc. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Từ bảng VLSM tới địa chỉ cổng của R-07

Mức AI: AI-0.

Văn phòng Hội An dùng router `R-07`, nhận khối `10.110.8.0/22` và đã có bảng VLSM: HA-NV `10.110.8.0/23` trên `g0/1`, HA-WIFI `10.110.10.0/25` trên `g0/2`, WAN R-01 – R-07 `10.110.10.128/30` trên `g0/0`. Chị Hạnh muốn thêm một interface loopback `Loopback1` để thử kết nối, dùng mạng dự phòng `10.110.11.0/24`. Trước khi gõ lệnh, Minh phải lập bảng địa chỉ cổng. Sau đó Minh nhận bốn địa chỉ người dùng tự đặt cho máy: `10.110.9.200`, `10.110.10.127`, `10.110.10.100`, `10.110.10.135`.

Đầu vào: bảng VLSM và bốn địa chỉ trên.
Đầu ra: (1) bảng 4 dòng như mẫu; (2) bảng 4 dòng cho bốn địa chỉ: thuộc mạng con nào (hoặc "không thuộc mạng nào đã cấp"), có đặt được cho máy không, nếu được thì gateway là địa chỉ nào trên cổng nào của `R-07`.

| Mạng | Cổng | Mạng con | Mask | Địa chỉ cổng R-07 | Khả dụng cuối | Broadcast |
|---|---|---|---|---|---|---|
| HA-NV | `g0/1` | `10.110.8.0/23` | | | | |

| Địa chỉ | Thuộc mạng con | Đặt cho máy được không | Gateway, cổng |
|---|---|---|---|
| `10.110.9.200` | | | |

### C2. Sắp lại khối lệnh cấu hình R-08

Mức AI: AI-0.

Văn phòng Phú Quốc có router mới, chưa đặt tên, dấu nhắc ban đầu là `Router>`. Kế hoạch: đặt tên `R-08`; `g0/0` nối WAN R-01 – R-08 `172.18.1.0/30`; `g0/1` nối PQ-NV `172.18.0.0/24`. Cấu hình cổng `g0/0` trước. Một đồng nghiệp chép các dòng lệnh lên giấy nhưng bị xáo trộn, lại lẫn một dòng gõ sai:

(a) `ip address 172.18.0.1 255.255.255.0`; (b) `configure terminal`; (c) `exit`; (d) `interface g0/1`; (e) `hostname R-08`; (f) `no shutdown`; (g) `ip address 172.18.1.2 255.255.255.252`; (h) `enable`; (i) `interface g0/0`; (j) `exit`; (k) `no shutdown`; (l) `ip address 172.18.0.1/24`.

Đầu vào: 12 dòng lệnh trên.
Đầu ra: (1) bảng 11 dòng theo đúng thứ tự gõ, ghi chữ cái của dòng và dấu nhắc đang hiện ngay trước khi gõ dòng đó; (2) dòng bị loại và lý do không quá 20 từ; (3) dấu nhắc hiện ra sau dòng cuối cùng.

| Thứ tự | Dòng | Lệnh | Dấu nhắc trước khi gõ |
|---|---|---|---|
| 1 | (h) | `enable` | `Router>` |

### C3. Tra bảng định tuyến của R-09

Mức AI: AI-0.

Văn phòng Mũi Né dùng router `R-09`; router kho `R-10` nằm ở đầu bên kia đường WAN. Minh chạy `show ip route` trên `R-09` và nhận được kết quả sau (minh họa theo định dạng Cisco IOS, đã lược phần chú thích các mã):

```text
R-09#show ip route
Codes: L - local, C - connected, S - static, ...

Gateway of last resort is not set

      172.22.0.0/16 is variably subnetted, 8 subnets, 6 masks
C        172.22.0.0/24 is directly connected, GigabitEthernet0/1
L        172.22.0.1/32 is directly connected, GigabitEthernet0/1
C        172.22.1.0/26 is directly connected, GigabitEthernet0/2
L        172.22.1.1/32 is directly connected, GigabitEthernet0/2
C        172.22.1.64/30 is directly connected, GigabitEthernet0/0
L        172.22.1.65/32 is directly connected, GigabitEthernet0/0
S        172.22.2.0/25 [1/0] via 172.22.1.66
S        172.22.2.128/27 [1/0] via 172.22.1.66
```

Phần trong ngoặc vuông không dùng trong bài này. `R-09` lần lượt nhận 8 gói tin có IP đích: (1) `172.22.0.200`; (2) `172.22.1.50`; (3) `172.22.1.70`; (4) `172.22.2.100`; (5) `172.22.2.130`; (6) `172.22.2.170`; (7) `172.22.1.66`; (8) `10.20.0.10`.

Đầu vào: bảng định tuyến và 8 IP đích.
Đầu ra: bảng 8 dòng; gói bị hủy ghi "hủy" và lý do không quá 15 từ.

| Gói | IP đích | Dòng khớp (mã, mạng) | Cổng ra | Next hop hoặc "giao trực tiếp" hoặc "hủy" |
|---|---|---|---|---|
| (1) | `172.22.0.200` | | | |

### C4. Mạng kết nối trực tiếp và mạng từ xa

Mức AI: AI-0.

Sao Biển nối ba văn phòng miền Tây thành một chuỗi: `R-11` (Châu Đốc) nối `R-12` (Long Xuyên), `R-12` nối `R-13` (Rạch Giá). Có 7 mạng, đặt tên M1 đến M7; mọi cổng đều đã bật và cắm dây:

| Router | `g0/0` | `g0/1` | `g0/2` hoặc `Loopback1` |
|---|---|---|---|
| `R-11` | M4 (WAN tới `R-12`) | M1 | `g0/2`: M2 |
| `R-12` | M4 (WAN tới `R-11`) | M5 (WAN tới `R-13`) | `g0/2`: M3 |
| `R-13` | M5 (WAN tới `R-12`) | M6 | `Loopback1`: M7 |

Đầu vào: bảng trên.
Đầu ra: (1) bảng 3 dòng như mẫu; (2) tổng số lệnh `ip route` cần cho cả ba router để mỗi router đi được tới cả 7 mạng; (3) chị Hạnh tắt cổng `g0/2` của `R-12` (lệnh `shutdown`): M3 còn là mạng kết nối trực tiếp của `R-12` không, và một gói từ M1 gửi tới M3 dừng ở router nào; trả lời trong 3 câu.

| Router | Mạng kết nối trực tiếp | Mạng từ xa | Số lệnh `ip route` cần |
|---|---|---|---|
| `R-11` | | | |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Cấu hình ba router vùng Tây Bắc

Mức AI: AI-0.

Sao Biển mở ba điểm bán tour nối thành chuỗi: `R-14` (Sa Pa) nối `R-15` (Lào Cai), `R-15` nối `R-16` (Hà Giang). Khối `10.120.0.0/22` đã được chia như sau, các router mới xuất xưởng, dấu nhắc ban đầu là `Router>`:

| Mạng | Mạng con | Router và cổng |
|---|---|---|
| SP-NV | `10.120.0.0/24` | `R-14` `g0/1` |
| LC-NV | `10.120.1.0/25` | `R-15` `g0/1` |
| HG-NV | `10.120.1.128/26` | `R-16` `g0/1` |
| WAN1 (WAN R-14 – R-15) | `10.120.1.192/30` | `R-14` `g0/0`, `R-15` `g0/0` |
| WAN2 (WAN R-15 – R-16) | `10.120.1.196/30` | `R-15` `g0/2`, `R-16` `g0/0` |

Yêu cầu: mỗi router phải đi được tới cả 5 mạng trong bảng bằng mạng kết nối trực tiếp hoặc tuyến tĩnh.

Đầu vào: bảng trên.
Đầu ra: (1) bảng 7 dòng địa chỉ cổng như mẫu; (2) khối lệnh đầy đủ cho từng router, từ `enable` tới lệnh `ip route` cuối cùng, mỗi lệnh một dòng; (3) số dòng mã C, L, S mà `show ip route` trên `R-15` sẽ có sau khi cấu hình xong.

| Router | Cổng | Địa chỉ | Mask |
|---|---|---|---|
| `R-14` | `g0/0` | | |

### N2. Router tự viết bảng định tuyến

Mức AI: AI-0.

Chi nhánh Buôn Ma Thuột dùng router `R-17`, nối router Pleiku `R-18` qua đường WAN R-17 – R-18 `172.24.2.224/30`. Pleiku có hai mạng `172.24.2.128/26` và `172.24.2.192/27`. Minh gõ trên `R-17` các lệnh sau; mọi cổng vật lý đã cắm dây tới thiết bị đang chạy:

```text
enable
configure terminal
hostname R-17
interface g0/0
no shutdown
ip address 172.24.2.225 255.255.255.252
exit
interface g0/1
no shutdown
ip address 172.24.0.1 255.255.254.0
exit
interface g0/2
ip address 172.24.2.1 255.255.255.128
exit
interface loopback 1
ip address 172.24.3.1 255.255.255.0
exit
ip route 172.24.2.128 255.255.255.192 172.24.2.226
ip route 172.24.2.192 255.255.255.224 172.24.2.226
```

Đầu vào: khối lệnh trên.
Đầu ra: (1) các dòng bảng định tuyến `R-17` tự xây dựng, xếp theo địa chỉ tăng dần, theo mẫu; (2) mạng nào trong cấu hình chưa có mặt trong bảng, vì sao, lệnh bổ sung và các dòng mới xuất hiện; (3) với bảng ở câu (1), gói tới `172.24.2.150`, `172.24.2.50`, `172.24.1.20` đi cổng nào hay bị hủy; (4) điều gì xảy ra với bảng khi `R-17` mất điện và khi có điện lại (cấu hình đã được lưu), trả lời trong 2 câu.

| Mã | Mạng/prefix | Cổng hoặc next hop |
|---|---|---|
| C | `172.24.0.0/23` | `g0/1` |

### N3. Lần theo gói tin qua ba router miền Trung

Mức AI: AI-0.

Ba văn phòng nối thành chuỗi: `R-19` (Phong Nha) nối `R-20` (Đồng Hới) qua WAN1 `192.168.73.192/30` (R-19 `.193`, R-20 `.194`); `R-20` nối `R-21` (Đông Hà) qua WAN2 `192.168.73.196/30` (R-20 `.197`, R-21 `.198`). Bảng định tuyến minh họa của ba router:

| Router | Mã | Mạng | Cổng hoặc next hop |
|---|---|---|---|
| `R-19` | C | `192.168.72.0/24` | `g0/1` |
| `R-19` | C | `192.168.73.192/30` | `g0/0` |
| `R-19` | S | `192.168.73.0/25` | via `192.168.73.194` |
| `R-19` | S | `192.168.73.128/26` | via `192.168.73.194` |
| `R-20` | C | `192.168.73.0/25` | `g0/1` |
| `R-20` | C | `192.168.73.192/30` | `g0/0` |
| `R-20` | C | `192.168.73.196/30` | `g0/2` |
| `R-20` | S | `192.168.72.0/24` | via `192.168.73.193` |
| `R-20` | S | `192.168.73.128/26` | via `192.168.73.198` |
| `R-21` | C | `192.168.73.128/26` | `g0/1` |
| `R-21` | C | `192.168.73.196/30` | `g0/0` |
| `R-21` | S | `192.168.73.0/25` | via `192.168.73.197` |

Các dòng L đã lược. Máy `PC-PN` (`192.168.72.20`, gateway `192.168.72.1` trên `R-19`) ping máy Đông Hà `192.168.73.150`, sau đó ping máy Đồng Hới `192.168.73.10`.

Đầu vào: ba bảng và hai lệnh ping.
Đầu ra: (1) bảng lần theo gói yêu cầu và gói trả lời của từng lần ping, mỗi router một dòng, như mẫu; (2) kết quả mỗi lần ping (thông hay `Request timed out.`); (3) lệnh sửa và router phải gõ lệnh đó.

| Lần ping | Gói | Router | Dòng khớp | Cổng ra | Next hop, "giao trực tiếp" hoặc "hủy" |
|---|---|---|---|---|---|
| 1 | Yêu cầu | `R-19` | | | |

### N4. Ba phiếu sự cố giữa Hà Nội và Đà Nẵng

Mức AI: AI-0.

Ba phiếu xảy ra vào ba ngày khác nhau, mỗi lần chỉ một lỗi, còn lại đúng bối cảnh chung. Kết quả `ping` và `show ip route` đều là minh họa.

Phiếu (a): HN-NV `10.20.0.50` ping DN-NV `10.20.2.20`: 4 dòng `Request timed out.`; HN-SRV `10.20.2.200` ping `10.20.2.20`: thông. Dòng S trên `R-01`: `S 10.20.2.0/25 [1/0] via 10.20.2.226`, `S 10.20.2.128/26 [1/0] via 10.20.2.226`. Dòng S duy nhất trên `R-02`: `S 10.20.2.192/27 [1/0] via 10.20.2.225`.

Phiếu (b): máy DN-NV ping gateway `10.20.2.1`: `Request timed out.`; DN-WIFI bình thường; cáp và switch tốt. Nhật ký lệnh cho `g0/1` của `R-02`: `interface g0/1`, `ip address 10.20.2.1 255.255.255.128`, `exit`. Bảng của `R-02` có C, L của `g0/0`, `g0/2` và hai dòng S, không dòng nào chứa `GigabitEthernet0/1`.

Phiếu (c): HN-NV `10.20.0.30` ping `10.20.2.20`: thông; HN-NV `10.20.1.80` (mask 255.255.254.0, gateway `10.20.0.1`) ping gateway: `Request timed out.`. Bảng của `R-01` có dòng `C 10.20.0.0/24 is directly connected, GigabitEthernet0/1`.

Đầu vào: ba phiếu trên.
Đầu ra: bảng 3 dòng như mẫu; lệnh sửa viết đầy đủ, mỗi lệnh một dòng.

| Phiếu | Dấu hiệu quyết định | Nguyên nhân | Router, cổng | Lệnh sửa |
|---|---|---|---|---|
| (a) | | | | |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện cấu hình do AI sinh cho văn phòng Vũng Tàu

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Văn phòng Vũng Tàu có `R-22` và router quầy bến tàu `R-23`. Khối `10.130.0.0/23` đã chia: VT-NV `10.130.0.0/24` trên `R-22` `g0/1`; BT-NV `10.130.1.0/26` trên `R-23` `g0/1`; WAN R-22 – R-23 `10.130.1.64/30` trên `g0/0` của cả hai. Minh nhờ một trợ lý AI viết cấu hình để hai mạng LAN liên lạc được và nhận câu trả lời "đã kiểm tra, dán vào là chạy":

```text
1  ! R-22
2  enable
3  configure terminal
4  hostname R-22
5  interface g0/0
6  no shutdown
7  ip address 10.130.1.65 255.255.255.252
8  exit
9  interface g0/1
10 no shutdown
11 ip address 10.130.0.1 255.255.255.128
12 exit
13 ip route 10.130.1.0 255.255.255.192 10.130.1.62
14 ! R-23
15 enable
16 configure terminal
17 hostname R-23
18 interface g0/0
19 ip address 10.130.1.66 255.255.255.252
20 exit
21 interface g0/1
22 no shutdown
23 ip address 10.130.1.1 255.255.255.192
24 exit
25 Ghi chú: R-23 không cần lệnh ip route vì R-23 tự học được đường về 10.130.0.0/24 qua đường WAN.
```

Đầu vào: câu trả lời trên (số ở đầu dòng chỉ để tham chiếu).
Đầu ra: (1) chỉ ra mọi chỗ sai, mỗi chỗ kèm bằng chứng (lệnh `python -c` với module `ipaddress` và kết quả bạn tự chạy, hoặc kết quả Packet Tracer bạn tự dựng, hoặc dẫn chiếu bài đọc); (2) khối lệnh đã sửa cho hai router; (3) bảng nhật ký.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lý do | Bằng chứng |
|---|---|---|---|

### P2. Tuyến tĩnh khi Sao Biển mở thêm chi nhánh

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; phép đếm tự làm).

Hiện `R-01` có 2 mạng LAN (HN-NV, HN-SRV), `R-02` có 2 mạng LAN (DN-NV, DN-WIFI), nên cần 4 lệnh `ip route` để mọi LAN liên lạc được. Ban giám đốc dự kiến mở thêm chi nhánh. Mỗi chi nhánh có một router, 2 mạng LAN, một đường WAN nối thẳng về `R-01`; liên lạc giữa hai chi nhánh đi qua `R-01`. Chỉ tính tuyến tới các mạng LAN, không tính tới các đường WAN.

Đầu vào: mô tả trên; số chi nhánh (kể cả Đà Nẵng) là 1, 3 và 6.
Đầu ra: (1) bảng như mẫu, kèm công thức bạn dùng; (2) khi có chi nhánh thứ 7, phải sửa cấu hình trên bao nhiêu router đang chạy và thêm tổng cộng bao nhiêu lệnh `ip route`; (3) đoạn 4-5 câu so sánh định tuyến tĩnh với định tuyến động (RIP, OSPF, EIGRP chỉ nêu tên) cho Sao Biển, nêu một rủi ro về an toàn vận hành khi phải gõ tay quá nhiều tuyến và cách giảm rủi ro đó.

| Số chi nhánh | Số `ip route` trên R-01 | Số `ip route` trên mỗi router chi nhánh | Tổng số `ip route` |
|---|---|---|---|
| 1 | 2 | 2 | 4 |

### P3. Bảng định tuyến của R-01 thay đổi theo sự kiện

Mức AI: AI-0.

Bảng định tuyến minh họa của `R-01` lúc 8 giờ sáng có 8 dòng: C và L cho `g0/1` (10.20.0.0/23), `g0/2` (10.20.2.192/27), `g0/0` (10.20.2.224/30), cùng hai dòng `S 10.20.2.0/25 [1/0] via 10.20.2.226` và `S 10.20.2.128/26 [1/0] via 10.20.2.226`. Trong ngày lần lượt có bốn sự kiện: (1) Minh tạo `interface loopback 1` với `ip address 10.20.3.1 255.255.255.0`; (2) chị Hạnh tắt `g0/2` bằng lệnh `shutdown` để bảo trì phòng máy chủ; (3) cáp WAN ở `g0/0` bị đứt, cổng ngừng hoạt động; (4) tòa nhà mất điện rồi có điện lại, cáp WAN đã nối xong, cấu hình lúc trước khi mất điện đã được lưu.

Đầu vào: bảng lúc 8 giờ và bốn sự kiện.
Đầu ra: (1) bảng 4 dòng như mẫu; (2) sau sự kiện (1), máy DN-NV `10.20.2.20` ping `10.20.3.1` không thông: gói dừng ở router nào, vì sao, lệnh sửa; (3) giải thích trong 3 câu vì sao ở sự kiện (3) các dòng S cũng không dùng được dù không ai xóa lệnh `ip route`.

| Sau sự kiện | Dòng thêm vào | Dòng mất đi | Gói tới `10.20.2.200` | Gói tới `10.20.2.20` |
|---|---|---|---|---|
| (1) | | | | |

### P4. Khoanh vùng lỗi từ chín lần ping

Mức AI: AI-0.

Ba văn phòng Khánh Hòa nối thành chuỗi: `R-24` (Cam Ranh, LAN `172.26.8.0/24`, gateway `.8.1`) nối `R-25` (Ninh Hòa, LAN `172.26.9.0/25`, gateway `.9.1`) qua WAN1 `172.26.9.192/30` (R-24 `.193`, R-25 `.194`); `R-25` nối `R-26` (Tuy Hòa, LAN `172.26.9.128/26`, gateway `.9.129`) qua WAN2 `172.26.9.196/30` (R-25 `.197`, R-26 `.198`). Bảng của `R-24` (minh họa) có đủ C cho hai mạng của nó và ba dòng S tới `172.26.9.0/25`, `172.26.9.128/26`, `172.26.9.196/30` qua `172.26.9.194`.

Kết quả ping minh họa. Từ `PC-A` (`172.26.8.10`): (1) `172.26.8.1` thông; (2) `172.26.9.193` thông; (3) `172.26.9.194` thông; (4) `172.26.9.10` thông; (5) `172.26.9.197` thông; (6) `172.26.9.198` không thông; (7) `172.26.9.140` không thông. Từ `PC-B` (`172.26.9.10`): (8) `172.26.9.140` thông; (9) `172.26.9.198` thông.

Đầu vào: sơ đồ, bảng của `R-24`, chín kết quả ping.
Đầu ra: (1) bảng 9 dòng như mẫu; (2) kết luận lỗi nằm ở router nào, loại lỗi gì, loại trừ được những khả năng nào nhờ ping nào; (3) lệnh kiểm tra tiếp theo và lệnh sửa.

| Ping | Đường đi của gói yêu cầu và gói trả lời | Điều chứng minh được |
|---|---|---|
| (1) | | |

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Thiết kế và cấu hình mạng cho văn phòng mới

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; bảng, lệnh và lý do tự làm).

Sao Biển mở một văn phòng mới do bạn chọn, gồm hai hoặc ba router. Bạn đóng vai Minh: tự đặt ít nhất ba mạng LAN có số host cụ thể và các đường WAN giữa các router; chọn một khối trong dải `172.16.0.0/12` hoặc `10.0.0.0/8`, không trùng khối nào đã dùng ở Session 07 và 08.

Đầu vào: yêu cầu trên.
Đầu ra: (1) bảng VLSM (mạng con, mask, địa chỉ cổng router); (2) khối lệnh đầy đủ cho mọi router, gồm địa chỉ cổng và tuyến tĩnh, mỗi lệnh một dòng; (3) bảng định tuyến dự kiến của từng router (mã C, L, S, mạng, cổng hoặc next hop), ghi rõ là minh họa; (4) kế hoạch kiểm thử ít nhất 4 lệnh `ping`, mỗi lệnh ghi kết quả mong đợi và điều nó chứng minh, kèm lệnh `python -c` với module `ipaddress` đã chạy để kiểm tra địa chỉ.

Tiêu chí: quy hoạch đúng và không chồng lấn; khối lệnh đúng mask, next hop cùng mạng với cổng, đủ tuyến cả đi lẫn về; bảng định tuyến dự kiến khớp khối lệnh; kế hoạch kiểm thử đi từ gần đến xa và có bằng chứng kiểm tra.

### S2. Phiếu xử lý sự cố "không liên lạc được với văn phòng khác"

Mức AI: AI-1.

Từ khi có hai văn phòng, phòng IT thường nhận phiếu "máy ở Hà Nội không vào được máy chủ ở Đà Nẵng". Chị Hạnh muốn Minh soạn một phiếu một trang để nhân viên trực IT làm theo thứ tự, chỉ dùng `ping` và `show ip route`.

Đầu vào: bối cảnh chung (`R-01`, `R-02`, kế hoạch `10.20.0.0/22`) và ba nhóm lỗi đã học: cổng chưa bật, sai địa chỉ hoặc mask, thiếu tuyến (cả tuyến đi lẫn tuyến về).
Đầu ra: (1) phiếu dạng bảng, tối thiểu 6 dòng, mỗi dòng gồm bước kiểm tra, lệnh cụ thể (địa chỉ thật của Sao Biển), dấu hiệu đạt, nghi vấn khi không đạt; (2) thử phiếu với 2 sự cố tự đặt, ghi từng bước dừng ở đâu và kết luận.

Tiêu chí: thứ tự đi từ máy người dùng ra xa dần; mỗi dòng kiểm tra đúng một thứ; phủ đủ ba nhóm lỗi, có kiểm tra tuyến về; hai lần thử ghi rõ và khớp phiếu.

### S3. Quy trình thay đổi tuyến tĩnh an toàn

Mức AI: AI-1.

Một tuyến tĩnh gõ sai có thể làm cả chi nhánh mất kết nối hoặc đưa lưu lượng đi sai hướng. Chị Hạnh quy định: mọi thay đổi bảng định tuyến trên router của Sao Biển phải có phiếu yêu cầu được duyệt trước. Việc đầu tiên áp dụng quy định là nối văn phòng Phú Quốc (`R-08`, PQ-NV `172.18.0.0/24`, WAN R-01 – R-08 `172.18.1.0/30`) với văn phòng Hà Nội.

Đầu vào: quy định trên và thông tin văn phòng Phú Quốc.
Đầu ra: (1) mẫu phiếu yêu cầu thay đổi gồm ít nhất các mục: mục đích, router, người thực hiện, người duyệt, thời gian, lệnh sẽ gõ, kiểm tra trước, kiểm tra sau, cách quay lui; (2) phiếu đã điền cho việc nối Phú Quốc với các mạng HN-NV và HN-SRV, lệnh viết đầy đủ trên cả hai router; (3) 3 câu giải thích vì sao quy trình này giúp an toàn vận hành.

Tiêu chí: mẫu phiếu đủ mục và dùng được ngay; lệnh đúng mạng, mask, next hop, đủ hai chiều; kiểm tra trước và sau cụ thể bằng `show ip route`, `ping`; có phân quyền, phê duyệt và cách quay lui rõ ràng.

### S4. Ra đề sự cố định tuyến cho bạn cùng lớp

Mức AI: AI-1.

Nhóm học tập muốn luyện tìm lỗi. Mỗi bạn dựng một sơ đồ 2-3 router trên Cisco Packet Tracer theo bối cảnh Sao Biển, cài đúng một lỗi rồi đưa bạn khác tìm.

Đầu vào: kiến thức Lesson 01-04 của Session 08.
Đầu ra: (1) đề gồm sơ đồ, bảng địa chỉ, kết quả ít nhất 3 lệnh `ping` và một kết quả `show ip route` (ghi rõ lấy từ Packet Tracer), đủ để tìm ra lỗi mà không cần mở tệp; (2) đáp án: lỗi, vị trí, cách suy luận từ dữ kiện, lệnh sửa; (3) tệp `.pkt` trước và sau khi sửa; (4) bài giải của một bạn khác và nhận xét của bạn về bài giải đó.

Tiêu chí: đề đủ dữ kiện và chỉ có một đáp án; lỗi thuộc nội dung đã học và được giải thích; đáp án đúng, tệp sau khi sửa ping thông; nhận xét bài giải cụ thể.
