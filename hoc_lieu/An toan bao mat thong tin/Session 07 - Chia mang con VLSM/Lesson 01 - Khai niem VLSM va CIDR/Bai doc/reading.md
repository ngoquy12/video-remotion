# Khái niệm VLSM và CIDR

## 1. Bài toán: khối địa chỉ mới của Sao Biển

*Hình 1.1: Cùng 20 máy chủ, chia theo lớp phải nhận cả một /24, chia theo VLSM chỉ cần một /27*

Sao Biển mở rộng, phòng IT tập đoàn cấp cho công ty khối `10.20.0.0/22` (1024 địa chỉ); mọi mạng con phải nằm trong khối này. Năm mạng cần địa chỉ: nhân viên Hà Nội 400 máy, nhân viên Đà Nẵng 120, Wi-Fi khách Đà Nẵng 60, máy chủ Hà Nội 20, đường nối hai router 2.

Minh định cho mỗi mạng một /24. Chị Hạnh chỉ ra hai rủi ro: mạng 20 máy chủ nhận 254 địa chỉ, bỏ trống 234 mà mạng khác không dùng được; khối /22 chỉ chứa bốn /24, không đủ năm mạng, còn mạng 400 máy không vừa một /24.

Cần cách chia cho mỗi mạng con một cỡ riêng, vừa đủ nhu cầu: VLSM trên nền địa chỉ không phân lớp (CIDR).

## 2. Khái niệm và cơ chế

### 2.1. Classful: ba cỡ mạng cố định

Thời kỳ đầu, địa chỉ IPv4 chia theo lớp; ba lớp dùng cho máy là A, B, C, mỗi lớp có prefix length (độ dài tiền tố) cố định.

| Lớp | Prefix | Số host tối đa |
|---|---|---|
| A | /8 | 16777214 |
| B | /16 | 65534 |
| C | /24 | 254 |

- **Classful** (phân lớp): cỡ mạng chỉ là một trong ba mức trên, không có mức ở giữa.
- **Lãng phí**: mạng 10 người dùng vẫn nhận một /24, dùng 10 trong 254 địa chỉ khả dụng, bỏ trống 244. Doanh nghiệp nhỏ chưa thấy vấn đề; doanh nghiệp có hàng nghìn LAN sẽ thiếu không gian địa chỉ.

### 2.2. Classless, CIDR và VLSM

- **Classless** (không phân lớp): prefix length nhận bất kỳ giá trị nào từ /0 đến /32. Mọi giao thức IP hiện đại đều hỗ trợ địa chỉ classless.
- **CIDR** (Classless Inter-Domain Routing, định tuyến liên miền không phân lớp) là chuẩn thay cho cách phân lớp; cách viết `10.20.0.0/22` gọi là ký hiệu CIDR.
- **VLSM** (Variable Length Subnet Mask, mặt nạ mạng con có độ dài thay đổi): chia mạng con trên nền classless, mỗi mạng con trong cùng khối có prefix riêng, vừa với số host của nó.

| Cách chia khối `10.20.0.0/22` | Prefix các mạng con |
|---|---|
| Chia đều (Session 06) | Chung một prefix, ví dụ bốn /24 |
| VLSM | Mỗi mạng một prefix, ví dụ /23 cho 400 máy, /30 cho 2 router |

- **Nằm trong khối được cấp**: khi nhà cung cấp hay tập đoàn cấp một mạng gốc, mọi mạng con phải nằm trong mạng gốc đó; VLSM chỉ quyết định cách chia bên trong.

### 2.3. Bảng chọn kích thước mạng con

Mạng con có k bit host thì có 2^k địa chỉ, trong đó 2^k - 2 địa chỉ khả dụng (trừ địa chỉ mạng gốc và broadcast); prefix là 32 - k.

<!-- static title="Hai dãy số để chọn kích thước, mỗi cột ứng với một k" -->
```text
k             2    3    4    5    6    7    8    9    10    11
2^k           4    8    16   32   64   128  256  512  1024  2048
2^k - 2       2    6    14   30   62   126  254  510  1022  2046
Prefix 32-k   /30  /29  /28  /27  /26  /25  /24  /23  /22   /21
```

- **Quy tắc chọn**: trên dãy 2^k - 2, tìm số nhỏ nhất không nhỏ hơn số host cần; cột của số đó cho k và prefix.
- **Ví dụ 10 người dùng**: 6 nhỏ hơn 10, 14 không nhỏ hơn 10 nên chọn 14; k = 4, prefix 32 - 4 = /28, thừa 4 thay vì 244.

Khung dưới dựng lại bảng bằng `ipaddress`: `ip_network()` tạo một mạng, `.num_addresses` là tổng số địa chỉ, `.prefixlen` là prefix length.

<!-- sandbox -->
```python
import ipaddress
for k in range(2, 12):
    net = ipaddress.ip_network(f'10.20.0.0/{32 - k}')
    print(k, net.num_addresses, net.num_addresses - 2, f'/{net.prefixlen}')
```
```text
2 4 2 /30
3 8 6 /29
4 16 14 /28
5 32 30 /27
6 64 62 /26
7 128 126 /25
8 256 254 /24
9 512 510 /23
10 1024 1022 /22
11 2048 2046 /21
```

### 2.4. Mô phỏng dò bảng chọn prefix

Chọn một nhu cầu số host rồi bấm Tiếp theo: mỗi bước so nhu cầu với một ô của dãy 2^k - 2; ô đỏ còn nhỏ hơn nhu cầu, ô xanh là số được chọn.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: lãng phí khi chia theo lớp (2.1), chia đều không đáp ứng nên cần VLSM (2.2), dò bảng chọn cỡ (2.3).

### 3.1. Lãng phí nếu Sao Biển chia theo lớp
Tóm tắt: Áp dụng mục 2.1: bốn mạng nhỏ nhận bốn /24, bỏ trống 814 địa chỉ khả dụng.

Yêu cầu bài toán: Bốn mạng DN-NV 120 máy, DN-WIFI 60, HN-SRV 20, WAN 2, mỗi mạng nhận một /24 (254 địa chỉ khả dụng). Tính số địa chỉ bỏ trống.

| Mạng | Nhu cầu | Bỏ trống |
|---|---|---|
| DN-NV | 120 | 134 |
| DN-WIFI | 60 | 194 |
| HN-SRV | 20 | 234 |
| WAN | 2 | 252 |
| Tổng | 202 | 814 |

Mạng HN-NV 400 máy không vừa /24; mức lớp kế tiếp là /16, lớn hơn cả khối /22.

### 3.2. Chia đều khối 10.20.0.0/22 có đủ không
Tóm tắt: Áp dụng mục 2.2: không prefix chung nào vừa chứa 400 máy vừa đủ năm mạng.

Yêu cầu bài toán: Khối `10.20.0.0/22` cần năm mạng con, mạng lớn nhất 400 máy. Thử chia đều theo /23, /24, /25.

| Prefix chung | Số mạng con | Host mỗi mạng | Kết quả |
|---|---|---|---|
| /23 | 2 | 510 | Thiếu 3 mạng |
| /24 | 4 | 254 | Thiếu 1 mạng, 400 máy không vừa |
| /25 | 8 | 126 | 400 máy không vừa |

Với VLSM, mạng 400 máy nhận /23, các mạng nhỏ nhận prefix dài hơn trong phần còn lại; cỡ từng mạng được tính ở Lesson 02.

### 3.3. Chọn cỡ cho mạng máy chủ HN-SRV
Tóm tắt: Áp dụng mục 2.3: dò dãy 2^k - 2 cho 20, 30 và 31 máy chủ.

Yêu cầu bài toán: Mạng HN-SRV có 20 máy chủ, dự kiến tăng lên 30, có thể 31. Chọn prefix cho từng mức.

| Số host cần | Số dò được | Prefix | Thừa |
|---|---|---|---|
| 20 | 30 | /27 | 10 |
| 30 | 30 | /27 | 0 |
| 31 | 62 | /26 | 31 |

Nhu cầu 30 vẫn chọn 30 vì quy tắc là "không nhỏ hơn". Khung dưới đếm thử trên một /27 và một /26 ở đầu khối: `.netmask` là subnet mask, `.hosts()` liệt kê địa chỉ khả dụng.

<!-- sandbox -->
```python
import ipaddress
for p in (27, 26):
    net = ipaddress.ip_network(f'10.20.0.0/{p}')
    print(f'/{p}', net.netmask, len(list(net.hosts())))
```
```text
/27 255.255.255.224 30
/26 255.255.255.192 62
```

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: dò trên dãy 2^k thay vì dãy 2^k - 2

**Tình huống:** Minh chọn cỡ cho một mạng 16 thiết bị, thấy 2^4 = 16 nên ghi /28.

**Chạy thử:** đếm các địa chỉ của một mạng /28.

| Địa chỉ trong /28 | Số lượng | Gán cho thiết bị |
|---|---|---|
| Địa chỉ mạng gốc | 1 | Không |
| Địa chỉ broadcast | 1 | Không |
| Khả dụng | 14 | Thiết bị 15 và 16 không có địa chỉ |

**Vì sao:** theo mục 2.3, số host gán được là 2^k - 2; dãy 2^k đếm cả địa chỉ mạng gốc và broadcast.

**Cách sửa:** dò dãy 2^k - 2: 14 nhỏ hơn 16, 30 không nhỏ hơn 16, chọn /27.

### Bảng quyết định

| Số host cần | Prefix |
|---|---|
| 1 đến 2 | /30 |
| 3 đến 6 | /29 |
| 7 đến 14 | /28 |
| 15 đến 30 | /27 |
| 31 đến 62 | /26 |
| 63 đến 126 | /25 |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 5 nhu cầu số host và hỏi tôi prefix phù hợp. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói 16 host dùng /28, đối chiếu bảng ở Mục 4: /28 chỉ có 14 địa chỉ khả dụng.

**Câu 1.** Một mạng cần 50 host. Theo quy tắc chọn trên dãy 2^k - 2, prefix phù hợp nhất là gì?
- A. /27, vì 2^5 = 32 gần 50 nhất
- B. /26, vì 62 là số nhỏ nhất không nhỏ hơn 50
- C. /25, để dư ít nhất 50 địa chỉ
- D. /24, vì lớp C đủ cho mọi LAN nhỏ

**Câu 2.** Phát biểu nào mô tả đúng VLSM?
- A. Mọi mạng con trong khối dùng chung một prefix
- B. Mỗi mạng con chỉ chọn một trong /8, /16, /24
- C. Trong cùng khối được cấp, mỗi mạng con có prefix riêng theo số host
- D. Mạng con được lấy thêm địa chỉ ngoài khối khi thiếu

Tài liệu tham khảo
- RFC 4632, Classless Inter-domain Routing (CIDR): https://www.rfc-editor.org/rfc/rfc4632
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: xem subnet mask của máy mình bằng `ipconfig`, đổi ra prefix length rồi tra bảng 2^k - 2 để biết mạng đó có tối đa bao nhiêu host.
