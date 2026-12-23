# Tính toán số host và subnet

## 1. Bài toán: một địa chỉ /22 và một LAN cần tách đôi

*Hình 1.1: Đường kẻ sau bit 22 chia địa chỉ thành phần mạng và phần host; LAN /24 tách thành hai mạng /25*

Chị Hạnh giao Minh hai việc: cho biết máy đối tác có địa chỉ `192.168.15.123/22` thuộc mạng nào, dùng được những địa chỉ nào; rồi tách LAN Hà Nội `192.168.10.0/24` thành hai mạng, một cho máy có dây, một để dành cho thiết bị Wi-Fi.

Có hai rủi ro. Quen tay với /24, Minh có thể ghi mạng gốc là `192.168.15.0`, cấu hình nhầm dải và máy không liên lạc được với máy cùng mạng. Chia LAN mà không tính số host thì một nửa có thể thiếu địa chỉ.

Cả hai việc giải được bằng một quy trình 4 bước trên bảng bit.

## 2. Khái niệm và cơ chế

### 2.1. Quy trình 4 bước cho một địa chỉ có prefix

Với một địa chỉ kèm prefix length (độ dài tiền tố) n, trả lời bốn câu hỏi theo thứ tự.

| Bước | Câu hỏi | Cách tính |
|---|---|---|
| 1 | Prefix length | n bit đầu là phần mạng, 32 - n bit sau là phần host |
| 2 | Mạng gốc | AND địa chỉ với subnet mask: phần host thành toàn 0 |
| 3 | Số host tối đa | 2^(32 - n) - 2 |
| 4 | Khả dụng đầu, cuối | Mạng gốc + 1; broadcast - 1 (broadcast có phần host toàn 1) |

<!-- static title="Bảng bit của 192.168.15.123/22, dấu | là đường kẻ sau bit 22" -->
```text
                  Octet 1  Octet 2  Octet 3     Octet 4
Địa chỉ           11000000.10101000.000011|11.01111011  = 192.168.15.123
Mask /22          11111111.11111111.111111|00.00000000  = 255.255.252.0
Mạng gốc (AND)    11000000.10101000.000011|00.00000000  = 192.168.12.0
Phần host toàn 1  11000000.10101000.000011|11.11111111  = 192.168.15.255
```

- **Bước 1**: 22 = 8 + 8 + 6, đường kẻ nằm giữa octet 3: 6 bit mạng `000011`, 2 bit host `11`.
- **Bước 2**: octet 3 thành `00001100` = 12, octet 4 thành 0, mạng gốc là `192.168.12.0`.
- **Bước 3**: 10 bit host, 2^10 - 2 = 1022. Trừ 2 vì địa chỉ mạng gốc và broadcast không gán cho máy.
- **Bước 4**: khả dụng từ `192.168.12.1` đến `192.168.15.254`.

Khung dưới kiểm tra lại bằng module `ipaddress`: `ip_interface()` đọc địa chỉ kèm prefix, `.network` là mạng gốc, `.num_addresses` là tổng số địa chỉ.

<!-- sandbox -->
```python
import ipaddress
pc = ipaddress.ip_interface('192.168.15.123/22')
net = pc.network
print(net, net.netmask)
print(net.num_addresses - 2)
print(net.network_address + 1, net.broadcast_address - 1)
```

```text
192.168.12.0/22 255.255.252.0
1022
192.168.12.1 192.168.15.254
```

### 2.2. Chia mạng con và kích thước mạng

**Subnetting** (chia mạng con) là chia một mạng lớn thành nhiều mạng nhỏ hơn. Mạng lớn hơn là mạng có nhiều host hơn.

| Prefix | Số bit host | Tổng số địa chỉ | Số host tối đa |
|---|---|---|---|
| /0 | 32 | 4294967296 | Toàn bộ IPv4 |
| /16 | 16 | 65536 | 65534 |
| /24 | 8 | 256 | 254 |
| /25 | 7 | 128 | 126 |

- **Prefix càng nhỏ, mạng càng lớn**: bớt 1 bit mạng thì thêm 1 bit host, số địa chỉ gấp đôi.
- **/0** không có bit mạng, gồm cả 2^32 địa chỉ IPv4 (hơn 4 tỉ).
- **Mạng con** (subnet) nằm trọn trong mạng được chia nên có prefix lớn hơn.

### 2.3. Chia 192.168.10.0/24 thành hai mạng /25

Chuyển bit đầu của phần host (bit 25) sang phần mạng. Bit này nhận 0 hoặc 1 nên có đúng hai mạng con.

<!-- static title="Bit 25 quyết định mạng con, dấu | là đường kẻ sau bit 25" -->
```text
Mạng ban đầu /24   11000000.10101000.00001010.00000000  = 192.168.10.0/24
Bit 25 = 0         11000000.10101000.00001010.0|0000000 = 192.168.10.0/25
Bit 25 = 1         11000000.10101000.00001010.1|0000000 = 192.168.10.128/25
```

| Mạng con | Số host | Khả dụng đầu – cuối | Broadcast |
|---|---|---|---|
| `192.168.10.0/25` | 126 | `.1` – `.126` | `.127` |
| `192.168.10.128/25` | 126 | `.129` – `.254` | `.255` |

- **Mask /25** là `255.255.255.128`; mỗi mạng con bằng nửa mạng ban đầu.
- **Tổng số host giảm**: 2 x 126 = 252 < 254, vì mỗi mạng con có riêng địa chỉ mạng gốc và broadcast.

### 2.4. Mô phỏng quy trình 4 bước

Chọn một địa chỉ rồi bấm Tiếp theo để xem từng bước: đặt đường kẻ, AND ra mạng gốc, tính số host, rồi tìm địa chỉ khả dụng đầu và cuối.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: quy trình 4 bước (2.1), so kích thước mạng (2.2), xếp thiết bị vào hai mạng /25 (2.3).

### 3.1. Bốn bước cho 192.168.21.200/23
Tóm tắt: Áp dụng mục 2.1: đường kẻ sau bit 23, AND octet 3, tính 2^9 - 2.

Yêu cầu bài toán: Chi nhánh Đà Nẵng thử cấu hình một máy là `192.168.21.200/23`. Tìm mạng gốc, số host tối đa, địa chỉ khả dụng đầu và cuối.

<!-- static title="Bảng bit của 192.168.21.200/23, dấu | là đường kẻ sau bit 23" -->
```text
Địa chỉ           11000000.10101000.0001010|1.11001000  = 192.168.21.200
Mạng gốc (AND)    11000000.10101000.0001010|0.00000000  = 192.168.20.0
Phần host toàn 1  11000000.10101000.0001010|1.11111111  = 192.168.21.255
```

| Bước | Kết quả |
|---|---|
| 1 | 23 = 8 + 8 + 7, đường kẻ trước bit cuối của octet 3 |
| 2 | Octet 3 `00010101` thành `00010100` = 20, mạng gốc `192.168.20.0` |
| 3 | 2^9 - 2 = 510 host |
| 4 | Khả dụng `192.168.20.1` – `192.168.21.254` |

### 3.2. Xếp bốn mạng theo kích thước
Tóm tắt: Áp dụng mục 2.2: prefix nhỏ hơn thì mạng lớn hơn, nhiều host hơn.

Yêu cầu bài toán: Xếp bốn mạng /25, /24, /23, /22 trong khung dưới từ lớn đến nhỏ.

<!-- static title="Bốn mạng xếp từ lớn đến nhỏ" -->
```text
Mạng               Bit host   Số host tối đa
192.168.12.0/22    10         1022
192.168.20.0/23     9          510
192.168.10.0/24     8          254
192.168.10.0/25     7          126
```

Mạng `/25` có thể là mạng con của `/24` cùng địa chỉ đầu; chiều ngược lại thì không, vì mạng con phải có prefix lớn hơn.

### 3.3. Xếp thiết bị Sao Biển vào hai mạng /25
Tóm tắt: Áp dụng mục 2.3: bit 25 bằng 0 hay 1 cho biết thiết bị thuộc nửa nào.

Yêu cầu bài toán: LAN Hà Nội `192.168.10.0/24` chia thành `192.168.10.0/25` và `192.168.10.128/25`. Xếp các thiết bị trong khung dưới vào mạng con.

<!-- static title="Octet 4 ở hệ 2, bit đầu là bit 25" -->
```text
Thiết bị        Địa chỉ          Octet 4    Mạng con
R-01            192.168.10.1     00000001   192.168.10.0/25
PC-01           192.168.10.21    00010101   192.168.10.0/25
PRN-01          192.168.10.50    00110010   192.168.10.0/25
Wi-Fi dự kiến   192.168.10.200   11001000   192.168.10.128/25
```

Máy có dây hiện tại đều có octet 4 nhỏ hơn 128 nên giữ nguyên địa chỉ. Khung dưới dùng `.subnets(new_prefix=25)` để chia và in địa chỉ khả dụng đầu, cuối.

<!-- sandbox -->
```python
import ipaddress
lan = ipaddress.ip_network('192.168.10.0/24')
for sub in lan.subnets(new_prefix=25):
    print(sub, sub.network_address + 1, sub.broadcast_address - 1)
```

```text
192.168.10.0/25 192.168.10.1 192.168.10.126
192.168.10.128/25 192.168.10.129 192.168.10.254
```

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: với mọi prefix đều chỉ đặt octet cuối bằng 0

**Tình huống:** Minh tính mạng gốc của `192.168.15.123/22` bằng cách đổi octet cuối thành 0 như với /24, ra `192.168.15.0`.

**Chạy thử:** AND từng octet với mask `255.255.252.0`.

| Octet | Địa chỉ | Mask | Kết quả AND |
|---|---|---|---|
| 1 | `11000000` | `11111111` | 192 |
| 2 | `10101000` | `11111111` | 168 |
| 3 | `00001111` | `11111100` | `00001100` = 12 |
| 4 | `01111011` | `00000000` | 0 |

Mạng gốc đúng là `192.168.12.0`. Cách của Minh chỉ còn 254 host thay vì 1022.

**Vì sao:** theo mục 2.1, đường kẻ nằm sau bit 22, giữa octet 3; hai bit cuối của octet 3 thuộc phần host nên cũng thành 0. Chỉ với /24 đường kẻ mới trùng ranh giới octet.

**Cách sửa:** tìm octet chứa đường kẻ (22 = 8 + 8 + 6, octet 3) rồi AND đúng octet đó; chạy lại khung kiểm tra ở mục 2.1 để đối chiếu.

### Bảng quyết định

| Câu hỏi | Cách làm |
|---|---|
| Đường kẻ nằm ở octet nào? | Tách n thành các số 8: /22 = 8 + 8 + 6, octet 3 |
| Octet nào giữ, octet nào thành 0? | Trước đường kẻ giữ, sau đường kẻ thành 0, octet bị cắt thì AND |
| Mạng nào lớn hơn? | Mạng có prefix nhỏ hơn |
| Muốn chia đôi một mạng? | Chuyển 1 bit host sang phần mạng, prefix tăng 1 |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 3 địa chỉ IPv4 có prefix từ /20 đến /26 để tôi tự làm 4 bước. Chỉ chấm sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói mạng gốc của `192.168.15.123/22` là `192.168.15.0`, đối chiếu bảng AND ở Mục 4: octet 3 ra 12.

**Câu 1.** Mạng `192.168.20.0/23` có tối đa bao nhiêu host?
- A. 254
- B. 510
- C. 512
- D. 1022

**Câu 2.** Trong bốn mạng sau, mạng nào lớn nhất?
- A. `172.16.0.0/16`
- B. `192.168.12.0/22`
- C. `192.168.10.0/24`
- D. `192.168.10.128/25`

Tài liệu tham khảo
- RFC 950, Internet Standard Subnetting Procedure: https://www.rfc-editor.org/rfc/rfc950
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: địa chỉ mạng và broadcast khi chia thành 4 hoặc 8 mạng con được học ở lesson tiếp theo.
