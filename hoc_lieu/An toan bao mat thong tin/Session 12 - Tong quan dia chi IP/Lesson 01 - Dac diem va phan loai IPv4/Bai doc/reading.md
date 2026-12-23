# Đặc điểm và phân loại IPv4

## 1. Bài toán: địa chỉ còn trống cho máy in mới

*Hình 1.1: Octet đầu của một địa chỉ IPv4 cho biết địa chỉ thuộc lớp nào; chỉ lớp A, B, C dùng để gán cho máy*

Phòng kinh doanh Hà Nội có máy in mới. Minh thấy `224.1.1.50` chưa máy nào dùng nên định gán cho máy in. Minh còn đề xuất xin cho mỗi máy một địa chỉ dùng thẳng trên Internet, vì IPv4 có hơn bốn tỷ địa chỉ.

Chị Hạnh chỉ ra hai rủi ro: `224.1.1.50` không phải loại địa chỉ gán cho một máy, chị Lan sẽ không in được; bốn tỷ địa chỉ không đủ cho hơn tám tỷ người, mỗi người vài thiết bị.

Minh cần nắm đặc điểm của IPv4 và cách địa chỉ IPv4 được phân lớp.

## 2. Khái niệm và cơ chế

### 2.1. IPv4 có 32 bit và giới hạn 2^32 địa chỉ

IP (Internet Protocol, giao thức Internet) hiện có hai phiên bản dùng song song.

| Phiên bản | Độ dài địa chỉ | Ví dụ |
|---|---|---|
| IPv4 | 32 bit, 4 octet | `10.20.0.21` (máy HN-NV) |
| IPv6 | 128 bit | `2001:db8::21`, học ở Session 13 |

- **Tổng số địa chỉ IPv4** là 2^32 = 4.294.967.296, từ `0.0.0.0` tới `255.255.255.255`.
- **Không đủ dùng**: số người nhân số thiết bị mỗi người vượt xa con số này (mục 3.1).
- **Kỹ thuật tiết kiệm** ra đời từ đó: địa chỉ riêng (Lesson 02), NAT (Session 01), chia mạng con (Session 06, 07).

Trong khung dưới, `.version` cho biết phiên bản; `int()` đổi địa chỉ thành số nguyên, địa chỉ lớn nhất là 2^32 - 1 vì đếm từ 0.

<!-- sandbox -->
```python
import ipaddress
print(ipaddress.ip_address('10.20.0.21').version)
print(ipaddress.ip_address('2001:db8::21').version)
print(int(ipaddress.ip_address('255.255.255.255')) + 1)
```
```text
4
6
4294967296
```

### 2.2. Năm lớp A đến E theo octet đầu

Thời kỳ đầu, địa chỉ IPv4 được chia thành năm lớp. Lớp đọc từ vài bit đầu của octet đầu.

| Lớp | Octet đầu | Bit đầu cố định | Prefix mặc định | Mục đích |
|---|---|---|---|---|
| A | 1 đến 126 | `0` | /8 | Gán cho máy, mạng rất lớn |
| B | 128 đến 191 | `10` | /16 | Gán cho máy, mạng vừa |
| C | 192 đến 223 | `110` | /24 | Gán cho máy, mạng nhỏ |
| D | 224 đến 239 | `1110` | Không có | Multicast |
| E | 240 đến 255 | `1111` | Không có | Dự trữ |

- **Octet đầu 0 và 127** có bit đầu `0` nhưng dành riêng; 127 là loopback (máy tự gửi cho chính nó), học ở Lesson 03.
- **Multicast** (truyền tới một nhóm): một gói gửi tới các máy đã đăng ký nhận; địa chỉ lớp D không phải địa chỉ của một máy.
- **Dự trữ**: lớp E dành cho thử nghiệm.

### 2.3. Số mạng và số host của lớp A, B, C

Phần mạng gồm các bit thuộc prefix mặc định, trừ các bit đầu cố định; phần host là các bit còn lại. Mỗi mạng có 2^(số bit host) - 2 host, trừ địa chỉ mạng và broadcast.

| Lớp | Bit mạng tự do | Số mạng | Bit host | Số host mỗi mạng |
|---|---|---|---|---|
| A | 8 - 1 = 7 | 128, dùng được 126 | 24 | 16.777.214 |
| B | 16 - 2 = 14 | 16.384 | 16 | 65.534 |
| C | 24 - 3 = 21 | 2.097.152 | 8 | 254 |

- **Lớp A**: 2^7 = 128 giá trị octet đầu (0 đến 127), bỏ 0 và 127 còn 126 mạng.
- **Lớp B, kiểm tra bằng thập phân**: 64 giá trị octet đầu (128 đến 191) nhân 256 giá trị octet hai, ra 16.384.

<!-- sandbox -->
```python
for lop, bit_mang, bit_host in (('A', 7, 24), ('B', 14, 16), ('C', 21, 8)):
    print(lop, 2 ** bit_mang, 2 ** bit_host - 2)
```
```text
A 128 16777214
B 16384 65534
C 2097152 254
```

### 2.4. Mô phỏng xếp lớp một địa chỉ

Chọn một địa chỉ rồi bấm Tiếp theo: octet đầu đổi sang 8 bit, so lần lượt từng bit đầu cho tới khi biết lớp và biết có gán được cho máy không.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: ước lượng nhu cầu địa chỉ (2.1), xếp lớp địa chỉ trong nhật ký (2.2), chọn lớp theo số host (2.3).

### 3.1. Bao nhiêu địa chỉ cho mỗi người
Tóm tắt: Áp dụng mục 2.1: so nhu cầu với 4.294.967.296 địa chỉ IPv4.

Yêu cầu bài toán: Hơn 8 tỷ người, mỗi người 2 thiết bị. IPv4 có đủ địa chỉ không?

Cần ít nhất 8 tỷ × 2 = 16 tỷ, hơn 3,7 lần tổng số IPv4; mỗi người 1 thiết bị đã thiếu khoảng 3,7 tỷ.

### 3.2. Xếp lớp năm địa chỉ trong nhật ký
Tóm tắt: Áp dụng mục 2.2: đọc bit đầu của octet đầu để biết lớp và mục đích.

Yêu cầu bài toán: Xếp lớp năm địa chỉ trong nhật ký của `R-01` ở cột đầu bảng dưới.

| Địa chỉ | Octet đầu ở hệ 2 | Lớp | Gán cho máy? |
|---|---|---|---|
| `10.20.0.21` | `00001010` | A | Có |
| `172.31.0.10` | `10101100` | B | Có |
| `203.0.113.25` | `11001011` | C | Có |
| `224.1.1.50` | `11100000` | D | Không, multicast |
| `245.0.0.1` | `11110101` | E | Không, dự trữ |

`10.20.0.21` thuộc lớp A dù Sao Biển chỉ dùng khối `/22`: lớp là nhãn theo octet đầu, còn mạng hiện đại chia theo CIDR (Session 07).

### 3.3. Chọn lớp theo số host cần
Tóm tắt: Áp dụng mục 2.3: lớp nhỏ nhất đủ host và số host bỏ trống.

Yêu cầu bài toán: Ba tổ chức cần 200, 1.000 và 70.000 host. Theo cách phân lớp, mỗi tổ chức nhận một mạng của lớp nhỏ nhất đủ chỗ. Tính số host bỏ trống.

| Số host cần | Lớp nhận | Host mỗi mạng | Bỏ trống |
|---|---|---|---|
| 200 | C | 254 | 54 |
| 1.000 | B | 65.534 | 64.534 |
| 70.000 | A | 16.777.214 | 16.707.214 |

Tổ chức 70.000 host bỏ trống hơn 99% mạng lớp A: một lý do IPv4 cạn nhanh.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: gán địa chỉ lớp D cho máy in vì thấy còn trống

**Tình huống:** Minh gán `224.1.1.50` cho máy in mới vì chưa máy nào dùng địa chỉ này.

**Chạy thử:** xếp lớp `224.1.1.50` theo từng bit đầu của octet đầu.

| Bước | Kết quả |
|---|---|
| Đổi 224 sang hệ 2 | `11100000` |
| Bit 1, 2, 3 đều là `1` | Không phải A, B, C |
| Bit 4 là `0` | Lớp D, không phải địa chỉ của một máy |

**Vì sao:** theo mục 2.2, chỉ lớp A, B, C gán cho máy; lớp D là địa chỉ nhóm, "chưa ai dùng" không có nghĩa là gán được.

**Cách sửa:** chọn một địa chỉ khả dụng còn trống trong mạng HN-NV `10.20.0.0/23` (`10.20.0.1` tới `10.20.1.254`), rồi xếp lớp lại trước khi gán.

### Bảng quyết định

| Octet đầu | Lớp | Gán cho máy? |
|---|---|---|
| 1 đến 223, trừ 127 | A, B, C | Có |
| 224 đến 239 | D | Không, multicast |
| 240 đến 255 | E | Không, dự trữ |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 6 địa chỉ IPv4 để tôi tự xếp lớp A đến E. Chỉ chấm sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói lớp A có 128 mạng dùng được, đối chiếu mục 2.3: octet đầu 0 và 127 dành riêng, còn 126.

**Câu 1.** Địa chỉ `190.10.5.1` thuộc lớp nào?
- A. Lớp A, vì octet đầu nhỏ hơn 192
- B. Lớp C, vì có 4 octet
- C. Lớp B, vì octet đầu từ 128 đến 191
- D. Lớp D, vì octet đầu lớn hơn 127

**Câu 2.** Vì sao một mạng lớp C có 254 host?
- A. Có 8 bit host, 2^8 = 256, trừ địa chỉ mạng và broadcast
- B. Có 24 bit host, chia đều cho 256 mạng
- C. Octet đầu từ 192 tới 223 có đúng 254 giá trị
- D. Lớp C dự trữ 2 địa chỉ cho multicast

Tài liệu tham khảo
- RFC 791, Internet Protocol: https://www.rfc-editor.org/rfc/rfc791
- RFC 1112, Host Extensions for IP Multicasting: https://www.rfc-editor.org/rfc/rfc1112
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: chạy `ipconfig` trên máy mình, đọc octet đầu của IPv4 Address rồi xếp lớp theo bảng quyết định.
