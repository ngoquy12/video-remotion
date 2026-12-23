# Phân tích địa chỉ mạng và broadcast

## 1. Bài toán: bốn phòng trong một khối địa chỉ

*Hình 1.1: Khối 192.168.10.0/23 mượn 2 bit thành bốn mạng /25, mỗi mạng có địa chỉ mạng và broadcast riêng*

Sao Biển mở rộng văn phòng Hà Nội. Chị Hạnh dự kiến dùng khối `192.168.10.0/23` và chia cho bốn phòng, nhờ Minh lập bảng địa chỉ của từng phòng.

Có hai rủi ro. Gán nhầm địa chỉ mạng hoặc địa chỉ broadcast của một phòng cho máy tính thì máy đó không dùng được địa chỉ để liên lạc. Cấp mạng quá lớn cho một phòng ít người thì khối địa chỉ hết sớm khi công ty cần thêm mạng.

Minh cần biết địa chỉ mạng, địa chỉ broadcast của từng mạng con và cấp mạng vừa đủ.

## 2. Khái niệm và cơ chế

### 2.1. Địa chỉ mạng, broadcast và host trong một mạng con

Mọi địa chỉ trong một mạng con có chung phần mạng; chỉ phần host phân biệt chúng.

- **Địa chỉ mạng** (network address): phần host toàn 0, dùng để gọi tên cả mạng, chính là mạng gốc.
- **Địa chỉ broadcast** (quảng bá): phần host toàn 1; gói tin gửi tới địa chỉ này đến mọi máy trong mạng con.
- **Địa chỉ host**: mọi địa chỉ còn lại, gán được cho máy.

<!-- static title="Mạng con 192.168.10.128/25: octet 4, dấu | là đường kẻ sau bit 25" -->
```text
Octet 4     Phần host   Loại              Địa chỉ
1|0000000   toàn 0      địa chỉ mạng      192.168.10.128
1|0000001   có 0, có 1  host đầu tiên     192.168.10.129
1|1111110   có 0, có 1  host cuối cùng    192.168.10.254
1|1111111   toàn 1      broadcast         192.168.10.255
```

Muốn phân loại một địa chỉ, chỉ xét phần host sau đường kẻ, không xét octet cuối có bằng 0 hay 255.

### 2.2. Mượn k bit cho 2^k mạng con

Chia một mạng là mượn k bit đầu của phần host đưa sang phần mạng. Mỗi tổ hợp của k bit cho một mạng con, nên có 2^k mạng con.

| Ví dụ | Giá trị |
|---|---|
| Mạng ban đầu | `192.168.10.0/23` |
| Mạng con cần có | /25 |
| Số bit mượn | k = 25 - 23 = 2 |
| Số mạng con | 2^2 = 4 (tổ hợp 00, 01, 10, 11) |
| Số host mỗi mạng con | 2^7 - 2 = 126 |

<!-- static title="Hai bit mượn là bit 24 và bit 25, nằm giữa hai dấu |" -->
```text
Bit mượn  Octet 3      Octet 4      Mạng con            Broadcast
00        0000101|0 .  0|0000000    192.168.10.0/25     192.168.10.127
01        0000101|0 .  1|0000000    192.168.10.128/25   192.168.10.255
10        0000101|1 .  0|0000000    192.168.11.0/25     192.168.11.127
11        0000101|1 .  1|0000000    192.168.11.128/25   192.168.11.255
```

- **Địa chỉ mạng** của mỗi mạng con: giữ bit mượn, 7 bit host toàn 0.
- **Broadcast** của mỗi mạng con: giữ bit mượn, 7 bit host toàn 1, nên bằng địa chỉ mạng con kế tiếp trừ 1.

Khung dưới chia khối bằng `.subnets(prefixlen_diff=2)` (tăng prefix thêm 2, tức mượn 2 bit) và in địa chỉ mạng, broadcast.

<!-- sandbox -->
```python
import ipaddress
block = ipaddress.ip_network('192.168.10.0/23')
for sub in block.subnets(prefixlen_diff=2):
    print(sub, sub.network_address, sub.broadcast_address)
```

```text
192.168.10.0/25 192.168.10.0 192.168.10.127
192.168.10.128/25 192.168.10.128 192.168.10.255
192.168.11.0/25 192.168.11.0 192.168.11.127
192.168.11.128/25 192.168.11.128 192.168.11.255
```

### 2.3. Vì sao phải tiết kiệm địa chỉ

Tài nguyên địa chỉ IP là hữu hạn; một doanh nghiệp lớn có thể có tới cả nghìn mạng LAN. Mỗi mạng cấp dư bao nhiêu địa chỉ thì khối chung mất bấy nhiêu.

| Phòng 50 người dùng | Số host tối đa | Địa chỉ thừa |
|---|---|---|
| Cấp /24 | 254 | 254 - 50 = 204 |
| Cấp /25 | 126 | 126 - 50 = 76 |
| Cấp /26 | 62 | 62 - 50 = 12 |

- **Địa chỉ thừa** = số host tối đa - số người dùng.
- **Mạng vừa đủ** là mạng nhỏ nhất vẫn chứa hết người dùng: /27 chỉ có 30 host, không đủ cho 50, nên chọn /26.

### 2.4. Mô phỏng mượn bit

Chọn số bit mượn từ khối `192.168.10.0/23` rồi bấm Tiếp theo để xem prefix mới, số mạng con và danh sách mạng con với địa chỉ mạng, broadcast.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: phân loại địa chỉ (2.1), mượn bit chia mạng Đà Nẵng (2.2), tính địa chỉ thừa cho phòng kế toán (2.3).

### 3.1. Phân loại bốn địa chỉ trong 192.168.12.0/22
Tóm tắt: Áp dụng mục 2.1: viết 10 bit host rồi xét toàn 0, toàn 1 hay lẫn.

Yêu cầu bài toán: Máy đối tác thuộc mạng `192.168.12.0/22`. Xác định mỗi địa chỉ trong khung dưới là địa chỉ mạng, host hay broadcast.

<!-- static title="Phần host 10 bit: 2 bit cuối octet 3 và cả octet 4" -->
```text
Địa chỉ          Octet 3       Octet 4     Phần host     Loại
192.168.12.0     000011|00 .   00000000    00 00000000   địa chỉ mạng
192.168.13.0     000011|01 .   00000000    01 00000000   host
192.168.13.255   000011|01 .   11111111    01 11111111   host
192.168.15.255   000011|11 .   11111111    11 11111111   broadcast
```

`192.168.13.0` và `192.168.13.255` đều là host hợp lệ dù octet cuối bằng 0 hoặc 255. Khung dưới kiểm tra lại bằng cách so với `.network_address` và `.broadcast_address`.

<!-- sandbox -->
```python
import ipaddress
net = ipaddress.ip_network('192.168.12.0/22')
for text in ['192.168.12.0', '192.168.13.0', '192.168.13.255', '192.168.15.255']:
    addr = ipaddress.ip_address(text)
    if addr == net.network_address:
        kind = 'địa chỉ mạng'
    elif addr == net.broadcast_address:
        kind = 'broadcast'
    else:
        kind = 'host'
    print(text, kind)
```

```text
192.168.12.0 địa chỉ mạng
192.168.13.0 host
192.168.13.255 host
192.168.15.255 broadcast
```

### 3.2. Chia LAN Đà Nẵng thành bốn mạng con
Tóm tắt: Áp dụng mục 2.2: mượn 2 bit từ /24 được bốn mạng /26.

Yêu cầu bài toán: Chia `192.168.20.0/24` của chi nhánh Đà Nẵng thành bốn mạng con bằng nhau. Liệt kê địa chỉ mạng và broadcast.

Bốn mạng con cần 2^k = 4 nên k = 2, prefix mới 24 + 2 = 26, phần host còn 6 bit (62 host).

<!-- static title="Octet 4, hai bit mượn đứng trước dấu |" -->
```text
Bit mượn  Octet 4     Mạng con            Broadcast
00        00|000000   192.168.20.0/26     192.168.20.63
01        01|000000   192.168.20.64/26    192.168.20.127
10        10|000000   192.168.20.128/26   192.168.20.191
11        11|000000   192.168.20.192/26   192.168.20.255
```

### 3.3. Địa chỉ thừa của phòng kế toán
Tóm tắt: Áp dụng mục 2.3: so số host tối đa với 20 người để chọn mạng vừa đủ.

Yêu cầu bài toán: Phòng kế toán có 20 người dùng. Tính địa chỉ thừa khi cấp /24, /25, /26, /27.

| Mạng cấp | Số host tối đa | Địa chỉ thừa |
|---|---|---|
| /24 | 254 | 234 |
| /25 | 126 | 106 |
| /26 | 62 | 42 |
| /27 | 30 | 10 |

/28 chỉ có 14 host, không đủ, nên /27 là mạng vừa đủ. Cách cấp nhiều kích thước khác nhau trong cùng một khối được học ở Session 07.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: thấy octet cuối bằng 0 thì cho là địa chỉ mạng

**Tình huống:** Minh định bỏ `192.168.13.0` khỏi danh sách cấp cho máy trong mạng `192.168.12.0/22` vì cho rằng octet cuối bằng 0 là địa chỉ mạng.

**Chạy thử:** đi lần lượt các địa chỉ của mạng, xét 10 bit host.

| Địa chỉ | Phần host | Loại |
|---|---|---|
| `192.168.12.0` | `00 00000000` | Địa chỉ mạng |
| `192.168.12.255` | `00 11111111` | Host |
| `192.168.13.0` | `01 00000000` | Host |
| `192.168.15.254` | `11 11111110` | Host cuối cùng |
| `192.168.15.255` | `11 11111111` | Broadcast |

**Vì sao:** theo mục 2.1, loại địa chỉ do phần host quyết định. Với /22, phần host gồm 2 bit cuối của octet 3 và cả octet 4; ở `192.168.13.0` hai bit đó là `01`, không toàn 0.

**Cách sửa:** đặt đường kẻ theo prefix, viết đủ phần host rồi mới phân loại; chạy lại khung kiểm tra ở mục 3.1 để đối chiếu.

### Bảng quyết định

| Câu hỏi | Cách làm |
|---|---|
| Địa chỉ này thuộc loại nào? | Phần host toàn 0: mạng; toàn 1: broadcast; còn lại: host |
| Cần bao nhiêu bit mượn? | Số nhỏ nhất k có 2^k không ít hơn số mạng con cần |
| Broadcast của một mạng con? | Địa chỉ mạng con kế tiếp trừ 1 |
| Cấp mạng cỡ nào? | Mạng nhỏ nhất có số host tối đa không ít hơn số người dùng |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi một khối /23 và số bit mượn để tôi tự liệt kê địa chỉ mạng, broadcast từng mạng con. Chỉ chấm sau khi tôi làm, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói `192.168.13.0` là địa chỉ mạng trong `192.168.12.0/22`, đối chiếu bảng ở Mục 4: phần host là `01 00000000`.

**Câu 1.** Địa chỉ broadcast của mạng con `192.168.10.0/25` là gì?
- A. `192.168.10.255`
- B. `192.168.10.128`
- C. `192.168.10.127`
- D. `192.168.10.126`

**Câu 2.** Mượn 3 bit từ khối `192.168.10.0/23` thì được bao nhiêu mạng con và prefix mới là bao nhiêu?
- A. 3 mạng con /26
- B. 6 mạng con /25
- C. 8 mạng con /24
- D. 8 mạng con /26

Tài liệu tham khảo
- RFC 950, Internet Standard Subnetting Procedure: https://www.rfc-editor.org/rfc/rfc950
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: thử mượn 3 bit từ `192.168.20.0/24` và tự liệt kê tám mạng /27.
