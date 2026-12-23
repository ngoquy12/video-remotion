# Prefix Length và Subnet Mask

## 1. Bài toán: điền gì vào ô Subnet mask

*Hình 1.1: Phép AND giữa địa chỉ 192.168.10.21 và subnet mask 255.255.255.0 cho mạng gốc 192.168.10.0*

Minh cài lại Windows cho `PC-01`, đặt địa chỉ `192.168.10.21` và gõ đại `255.255.0.0` vào ô "Subnet mask".

Hai rủi ro: `PC-01` coi `PC-DN-01` (`192.168.20.21`) là máy cùng LAN nên không gửi gói tin qua `R-01`, mất liên lạc với Đà Nẵng; Minh không biết địa chỉ nào còn gán được cho máy mới.

Cả hai câu hỏi được trả lời bằng subnet mask và phép AND.

## 2. Khái niệm và cơ chế

### 2.1. Subnet mask là cách viết khác của prefix length

Subnet mask (mặt nạ mạng con) viết giống một địa chỉ IPv4: 32 bit, 4 octet, cách nhau bằng dấu chấm.

- **Cấu trúc**: dãy bit 1 liên tục, rồi dãy bit 0 liên tục.
- **Quan hệ với prefix length**: số bit 1 bằng prefix length.
- **Đổi sang hệ 10**: octet toàn bit 1 là 255, toàn bit 0 là 0, octet còn lại cộng trọng số các bit 1.

| Prefix | Subnet mask ở hệ 2 | Hệ 10 |
|---|---|---|
| `/24` | `11111111.11111111.11111111.00000000` | `255.255.255.0` |
| `/25` | `11111111.11111111.11111111.10000000` | `255.255.255.128` |

`255.255.0.255` không phải subnet mask: sau dãy bit 0 lại có bit 1.

### 2.2. Phép AND tìm mạng gốc

Subnet mask giúp thiết bị xác định mạng gốc (địa chỉ mạng) mà nó đứng: lấy địa chỉ AND với mask, từng cặp bit.

- **Phép AND** (và logic) gần giống phép nhân: x AND 1 = x, x AND 0 = 0.
- **Kết quả**: bit phần mạng (gặp bit 1) giữ nguyên, bit phần host (gặp bit 0) thành 0.
- **Cùng LAN**: LAN là mạng trong một khu vực nhỏ như văn phòng, trường học. Máy cùng mạng gốc thuộc cùng LAN, gửi trực tiếp cho nhau; khác mạng gốc thì gửi qua router.

| Dòng | Octet 1 | Octet 2 | Octet 3 | Octet 4 |
|---|---|---|---|---|
| Địa chỉ `192.168.1.13` | `11000000` | `10101000` | `00000001` | `00001101` |
| Mask `/24` | `11111111` | `11111111` | `11111111` | `00000000` |
| Kết quả AND | `11000000` | `10101000` | `00000001` | `00000000` |
| Hệ 10 | 192 | 168 | 1 | 0 |

Mạng gốc là `192.168.1.0/24`. Trong Python, `ip_interface()` đọc địa chỉ kèm prefix; `.netmask` là mask, `.network` là mạng gốc.

<!-- sandbox -->
```python
import ipaddress
pc = ipaddress.ip_interface('192.168.1.13/24')
print(pc.netmask, pc.network)
```

```text
255.255.255.0 192.168.1.0/24
```

### 2.3. Địa chỉ khả dụng đầu tiên và cuối cùng

Địa chỉ gán được cho host nằm giữa mạng gốc và broadcast.

- **Địa chỉ khả dụng đầu tiên** = mạng gốc + 1: phần host là `0...01`.
- **Địa chỉ broadcast**: phần host toàn bit 1.
- **Địa chỉ khả dụng cuối cùng** = broadcast - 1: phần host là `1...10`.

| Địa chỉ trong `192.168.1.0/24` | Phần host (octet 4) | Hệ 10 |
|---|---|---|
| Mạng gốc | `00000000` | `192.168.1.0` |
| Khả dụng đầu tiên | `00000001` | `192.168.1.1` |
| Khả dụng cuối cùng | `11111110` | `192.168.1.254` |
| Broadcast | `11111111` | `192.168.1.255` |

### 2.4. Mô phỏng phép AND từng octet

Chọn một địa chỉ có prefix rồi bấm Tiếp theo để xem phép AND từng octet, mạng gốc, địa chỉ khả dụng đầu tiên, cuối cùng và broadcast.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: đổi prefix sang mask (2.1), dùng phép AND xét cùng LAN (2.2), tìm dải khả dụng của LAN Hà Nội (2.3).

### 3.1. Đổi prefix của ba dải địa chỉ riêng sang mask
Tóm tắt: Áp dụng mục 2.1: viết số bit 1 bằng prefix, rồi đổi từng octet sang hệ 10.

Yêu cầu bài toán: Viết subnet mask của ba dải riêng `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.

| Dải | Số bit 1 theo octet | Mask |
|---|---|---|
| `10.0.0.0/8` | 8, 0, 0, 0 | `255.0.0.0` |
| `172.16.0.0/12` | 8, 4, 0, 0 | `255.240.0.0` |
| `192.168.0.0/16` | 8, 8, 0, 0 | `255.255.0.0` |

Với `/12`, octet 2 là `11110000` = 128 + 64 + 32 + 16 = 240.

### 3.2. PC-01 cùng LAN với máy nào
Tóm tắt: Áp dụng mục 2.2: AND địa chỉ với mask, so mạng gốc của các máy.

Yêu cầu bài toán: Ba máy dùng mask `255.255.255.0`. `PC-01` là `192.168.10.21`, `PC-02` là `192.168.10.22`, `PC-DN-01` là `192.168.20.21`. Máy nào cùng LAN với `PC-01`?

Ba octet đầu gặp 255 nên giữ nguyên, octet 4 gặp 0 nên thành 0; mạng gốc của `PC-01` là `192.168.10.0`.

| Máy | Mạng gốc | Cùng LAN với `PC-01`? |
|---|---|---|
| `PC-02` | `192.168.10.0` | Có, gửi trực tiếp |
| `PC-DN-01` | `192.168.20.0` | Không, gửi qua `R-01` |

### 3.3. Dải địa chỉ khả dụng của LAN Hà Nội
Tóm tắt: Áp dụng mục 2.3: mạng gốc + 1 và broadcast - 1 cho hai đầu dải khả dụng.

Yêu cầu bài toán: Từ `PC-01` (`192.168.10.21/24`), tìm mạng gốc, hai đầu dải khả dụng và broadcast.

| Mạng gốc | Khả dụng đầu tiên | Khả dụng cuối cùng | Broadcast |
|---|---|---|---|
| `192.168.10.0` | `192.168.10.1` (`R-01`) | `192.168.10.254` | `192.168.10.255` |

Khung dưới kiểm lại: `.hosts()` liệt kê địa chỉ khả dụng, `[0]` lấy phần tử đầu, `[-1]` phần tử cuối.

<!-- sandbox -->
```python
import ipaddress
net = ipaddress.ip_interface('192.168.10.21/24').network
hosts = list(net.hosts())
print(net, hosts[0], hosts[-1], net.broadcast_address)
```

```text
192.168.10.0/24 192.168.10.1 192.168.10.254 192.168.10.255
```

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: điền mask không khớp với prefix của dải

**Tình huống:** LAN Hà Nội là `192.168.10.0/24`, nhưng Minh điền mask `255.255.0.0` (tức `/16`) cho `PC-01`.

**Chạy thử:** AND địa chỉ `PC-01` và `PC-DN-01` với mask đang điền.

| Phép tính | Octet 3 | Octet 4 | Mạng gốc |
|---|---|---|---|
| `PC-01` `192.168.10.21` AND `255.255.0.0` | 10 AND 0 = 0 | 21 AND 0 = 0 | `192.168.0.0` |
| `PC-DN-01` `192.168.20.21` AND `255.255.0.0` | 20 AND 0 = 0 | 21 AND 0 = 0 | `192.168.0.0` |

Hai mạng gốc trùng nhau nên `PC-01` gửi trực tiếp, không qua `R-01`.

**Vì sao:** theo mục 2.2, mask quyết định bit nào là phần mạng. Mask `/16` xóa cả octet 3 nên `192.168.10.x` và `192.168.20.x` bị coi là một dải; `PC-01` tìm `PC-DN-01` ngay trong LAN Hà Nội, nơi không có máy đó.

**Cách sửa:** điền mask đúng prefix của dải, `/24` là `255.255.255.0`. AND lại được `192.168.10.0` và `192.168.20.0`, khác nhau, nên gói tin đi qua `R-01`.

### Bảng quyết định

| Câu hỏi | Cách làm |
|---|---|
| Mask của prefix `/n`? | n bit 1 rồi 32 - n bit 0 |
| Máy đứng ở mạng gốc nào? | Địa chỉ AND mask |
| Hai máy có cùng LAN? | So mạng gốc của hai máy |
| Địa chỉ nào gán được cho host? | Từ mạng gốc + 1 tới broadcast - 1 |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 3 địa chỉ IPv4 kèm prefix để tôi tự làm phép AND tìm mạng gốc. Chỉ chấm sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: chạy khung `ip_interface()` ở mục 2.2 với từng địa chỉ AI đưa, so `.network` với mạng gốc AI chấm.

**Câu 1.** Subnet mask của prefix `/16` viết ở hệ 10 là gì?
- A. `255.255.255.0`
- B. `255.255.0.0`
- C. `0.0.255.255`
- D. `255.0.0.0`

**Câu 2.** Một máy có địa chỉ `172.16.15.127/16`. Mạng gốc của máy là gì?
- A. `172.16.15.0`
- B. `172.0.0.0`
- C. `172.16.15.127`
- D. `172.16.0.0`

Tài liệu tham khảo
- RFC 950, Internet Standard Subnetting Procedure: https://www.rfc-editor.org/rfc/rfc950
- Python, module ipaddress: https://docs.python.org/3/library/ipaddress.html
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: chạy `ipconfig` trên máy mình, đọc dòng Subnet Mask rồi tự làm phép AND để tìm mạng gốc.
