# Ứng dụng hệ đếm trong mạng

## 1. Bài toán: địa chỉ nào là địa chỉ nội bộ

*Hình 1.1: Địa chỉ 192.168.10.21 của PC-01 là 32 bit, chia thành 4 octet*

Chị Hạnh giao Minh lập danh sách địa chỉ IP trong nhật ký của Sao Biển và đánh dấu địa chỉ nội bộ, gồm cả `192.168.10.21`, `172.16.15.127`, `172.32.0.1`.

Có hai rủi ro: ghi một octet lớn hơn 255, như `192.168.10.256`, làm cấu hình không dùng được; coi mọi địa chỉ 172.x là nội bộ thì một địa chỉ bên ngoài bị xếp nhầm vào danh sách tin cậy.

Cả hai lỗi tránh được khi nhìn địa chỉ IPv4 dưới dạng nhị phân.

## 2. Khái niệm và cơ chế

### 2.1. Địa chỉ IPv4 là 32 bit

Địa chỉ IPv4 là dãy 32 bit, chia thành 4 octet (nhóm 8 bit, tức 1 byte). Mỗi octet viết ở hệ 10, cách nhau bằng dấu chấm.

- **Octet** có 8 bit với trọng số 128, 64, 32, 16, 8, 4, 2, 1.
- **Giá trị một octet** từ `00000000` = 0 tới `11111111` = 255; số 256 cần 9 bit.
- **Đổi một octet**: ướm số, rồi viết đủ 8 bit, thêm 0 bên trái.

| Octet của `192.168.1.13` | Ướm số | Hệ 2 (8 bit) |
|---|---|---|
| 192 | 128 + 64 | `11000000` |
| 168 | 128 + 32 + 8 | `10101000` |
| 1 | 1 | `00000001` |
| 13 | 8 + 4 + 1 | `00001101` |

Vậy `192.168.1.13` = `11000000.10101000.00000001.00001101`.

### 2.2. Xem địa chỉ của máy và máy chủ DNS công cộng

Trên Windows, bấm Windows + R, gõ `cmd`, rồi chạy `ipconfig`. Kết quả dưới là minh họa dựng theo `PC-01`, không chép từ máy thật.

<!-- static title="Kết quả ipconfig trên PC-01 (minh họa, đã rút gọn)" -->
```text
Ethernet adapter Ethernet:
   IPv4 Address. . . . . . . . . . . : 192.168.10.21
   Default Gateway . . . . . . . . . : 192.168.10.1
```

- **IPv4 Address** là địa chỉ IPv4 của máy.
- **Default Gateway** (cổng mặc định) là router nhận gói tin đi ra mạng khác, ở đây là `R-01`.
- **Máy chủ DNS công cộng**: `8.8.8.8` của Google, `1.1.1.1` của Cloudflare. `nslookup <địa chỉ> 1.1.1.1` hỏi máy chủ `1.1.1.1` địa chỉ đó gắn với tên nào.

<!-- static title="Kết quả chạy thật ngày 2026-11-13, Windows 11" -->
```text
> nslookup 8.8.8.8 1.1.1.1
Server:  one.one.one.one
Address:  1.1.1.1

Name:    dns.google
Address:  8.8.8.8
```

### 2.3. Dải địa chỉ riêng theo RFC 1918

RFC 1918 dành ba dải địa chỉ riêng (private) cho mạng nội bộ, không được định tuyến trên Internet công cộng. Ký hiệu `/8`, `/12`, `/16` là số bit đầu cố định; các bit còn lại tùy ý.

| Dải | Bit đầu cố định | Từ | Đến |
|---|---|---|---|
| `10.0.0.0/8` | 10 | `10.0.0.0` | `10.255.255.255` |
| `172.16.0.0/12` | 172 và `0001` | `172.16.0.0` | `172.31.255.255` |
| `192.168.0.0/16` | 192.168 | `192.168.0.0` | `192.168.255.255` |

- **Dải /12** cần hệ 2: octet hai giữ 4 bit đầu `0001`, 4 bit sau tùy ý, nên chạy từ `00010000` = 16 tới `00011111` = 31.
- **Địa chỉ công cộng** như `8.8.8.8` không thuộc dải nào ở trên.

### 2.4. Mô phỏng đổi địa chỉ IPv4 và xếp dải

Chọn tình huống rồi bấm Tiếp theo để xem từng octet đổi sang 8 bit và so bit đầu với dải RFC 1918.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: đổi địa chỉ của `PC-01` sang nhị phân (2.1), đọc kết quả `ipconfig` và `nslookup` (2.2), xếp địa chỉ vào dải RFC 1918 (2.3).

### 3.1. Đổi địa chỉ của PC-01 sang nhị phân
Tóm tắt: Áp dụng mục 2.1: ướm số từng octet của 192.168.10.21, viết đủ 8 bit.

Yêu cầu bài toán: Đổi `192.168.10.21`, địa chỉ của `PC-01`, sang dạng 32 bit.

| Octet | Ướm số | Hệ 2 |
|---|---|---|
| 192 | 128 + 64 | `11000000` |
| 168 | 128 + 32 + 8 | `10101000` |
| 10 | 8 + 2 | `00001010` |
| 21 | 16 + 4 + 1 | `00010101` |

Kết quả: `11000000.10101000.00001010.00010101`. Trong khung dưới, `format(x, '08b')` viết `x` ở hệ 2 đủ 8 chữ số; `print()` in kết quả.

<!-- sandbox -->
```python
print(format(192, '08b'), format(168, '08b'))
print(format(10, '08b'), format(21, '08b'))
```

```text
11000000 10101000
00001010 00010101
```

### 3.2. Đọc kết quả ipconfig và nslookup
Tóm tắt: Áp dụng mục 2.2: tìm địa chỉ máy, cổng mặc định, tên hai máy chủ DNS.

Yêu cầu bài toán: Từ `ipconfig` minh họa trên `PC-01` (IPv4 Address `192.168.10.21`, Default Gateway `192.168.10.1`), lần chạy `nslookup 8.8.8.8 1.1.1.1` (tên `dns.google`) và lần chạy dưới, điền bảng.

<!-- static title="Kết quả chạy thật ngày 2026-11-13, Windows 11" -->
```text
> nslookup 1.1.1.1 1.1.1.1
Server:  one.one.one.one
Address:  1.1.1.1

Name:    one.one.one.one
Address:  1.1.1.1
```

| Câu hỏi | Trả lời |
|---|---|
| Địa chỉ IPv4 của `PC-01` | `192.168.10.21` |
| Cổng mặc định | `192.168.10.1`, router `R-01` |
| Tên gắn với `8.8.8.8` | `dns.google` |
| Tên gắn với `1.1.1.1` | `one.one.one.one` |

### 3.3. Xếp bốn địa chỉ vào dải RFC 1918
Tóm tắt: Áp dụng mục 2.3: so các bit đầu cố định để biết địa chỉ thuộc dải riêng nào.

Yêu cầu bài toán: Xếp năm địa chỉ dưới vào dải RFC 1918 phù hợp.

| Địa chỉ | Bit đầu cần so | Dải |
|---|---|---|
| `10.15.25.123` | octet đầu 10 | `10.0.0.0/8` |
| `10.0.0.213` | octet đầu 10 | `10.0.0.0/8` |
| `192.168.100.200` | hai octet đầu 192.168 | `192.168.0.0/16` |
| `172.16.15.127` | 172, octet hai 16 = `0001 0000` | `172.16.0.0/12` |
| `8.8.8.8` | octet đầu 8 | Không thuộc dải riêng |

Khung dưới in 16, 31, 32 ở hệ 2 để so 4 bit đầu với `0001`.

<!-- sandbox -->
```python
print(format(16, '08b'))
print(format(31, '08b'))
print(format(32, '08b'))
```

```text
00010000
00011111
00100000
```

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: coi mọi địa chỉ 172.x.x.x là địa chỉ riêng

**Tình huống:** Minh đánh dấu `172.32.0.1` là địa chỉ nội bộ vì nó bắt đầu bằng 172.

**Chạy thử:** so 4 bit đầu của octet hai với `0001`.

| Địa chỉ | Octet hai ở hệ 2 | Thuộc `/12`? |
|---|---|---|
| `172.16.15.127` | `00010000` | Có |
| `172.31.255.255` | `00011111` | Có |
| `172.32.0.1` | `00100000` | Không, 4 bit đầu `0010` |

**Vì sao:** theo mục 2.3, dải `/12` cố định 12 bit đầu, gồm cả 4 bit đầu của octet hai.

**Cách sửa:** với địa chỉ 172.x, kiểm tra octet hai nằm trong 16 đến 31 (dải `172.16.0.0` đến `172.31.255.255`).

### Bảng quyết định

| Câu hỏi | Cách kiểm tra |
|---|---|
| Một octet có hợp lệ không? | Nằm trong 0 đến 255 |
| Địa chỉ của máy đang dùng là gì? | Chạy `ipconfig`, đọc dòng IPv4 Address |
| Địa chỉ có thuộc dải riêng không? | So bit đầu với `10/8`, `172.16/12`, `192.168/16` |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 5 địa chỉ IPv4 để tôi tự xếp vào dải RFC 1918. Chỉ chấm sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI xếp `172.32.0.1` vào dải riêng, đối chiếu Mục 4: octet hai 32 = `00100000`, 4 bit đầu `0010`, không phải `0001`.

**Câu 1.** Octet 255 viết ở hệ 2 đủ 8 bit là gì?
- A. `11111110`
- B. `10000000`
- C. `11111111`
- D. `100000000`

**Câu 2.** Địa chỉ `172.20.1.5` thuộc dải nào?
- A. `172.16.0.0/12`, vì 20 = `00010100` có 4 bit đầu `0001`
- B. `10.0.0.0/8`, vì octet cuối nhỏ hơn 10
- C. `192.168.0.0/16`, vì mọi địa chỉ nội bộ đều thuộc dải này
- D. Không thuộc dải riêng nào, vì octet hai khác 16

Tài liệu tham khảo
- RFC 1918, Address Allocation for Private Internets: https://www.rfc-editor.org/rfc/rfc1918
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: subnet mask và cách chia mạng con cũng dựa trên các phép đổi nhị phân này, chưa học trong bài.
