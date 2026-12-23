# Cấu trúc địa chỉ IPv4

## 1. Bài toán: mạng văn phòng chứa được bao nhiêu máy

*Hình 1.1: Dải 192.168.10.0/24 của văn phòng Hà Nội: 24 bit đầu là phần mạng, 8 bit cuối là phần host*

Sao Biển sắp nhận thêm nhân viên. Chị Hạnh hỏi Minh: dải `192.168.10.0/24` của văn phòng Hà Nội còn đặt thêm được bao nhiêu máy?

Minh định trả lời 256 vì octet cuối chạy từ 0 tới 255. Hai rủi ro: gán `192.168.10.255` cho máy in mới thì máy in không làm việc đúng; mua thiết bị theo con số 256 trong khi dải chỉ cho 254 máy.

Minh cần đọc được ký hiệu `/24` và cách địa chỉ IPv4 chia thành phần mạng và phần host.

## 2. Khái niệm và cơ chế

### 2.1. IPv4 là 32 bit, viết thành 4 octet

Hiện nay có hai phiên bản địa chỉ IP: IPv4 và IPv6. Bài này học IPv4.

- **Địa chỉ IPv4** là một dãy 32 bit nhị phân, chia thành 4 octet (nhóm 8 bit, tức 1 byte).
- **Cách viết thông dụng**: mỗi octet viết ở hệ 10, từ 0 tới 255, các octet cách nhau bằng một dấu chấm.
- **Địa chỉ hợp lệ** có đúng 4 octet, mỗi octet từ 0 đến 255.

| Octet của `PC-01` (`192.168.10.21`) | Hệ 10 | Hệ 2 (8 bit) |
|---|---|---|
| Octet 1 | 192 | `11000000` |
| Octet 2 | 168 | `10101000` |
| Octet 3 | 10 | `00001010` |
| Octet 4 | 21 | `00010101` |

### 2.2. Prefix length chia phần mạng và phần host

`192.168.10.0/24` là tên một dải mạng; số sau dấu `/` là prefix length (độ dài tiền tố).

- **Prefix length** `/n` cho biết n bit đầu của địa chỉ dành cho dải mạng.
- **Phần mạng** (network portion) là n bit đầu, giống nhau với mọi máy trong dải.
- **Phần host** (host portion) là 32 - n bit còn lại, khác nhau giữa các máy. Host là thiết bị được gán địa chỉ: máy tính, máy in, cổng router.

| Dải | Bit phần mạng | Bit phần host | Ở Sao Biển |
|---|---|---|---|
| `192.168.10.0/24` | 24 (3 octet đầu) | 32 - 24 = 8 | LAN Hà Nội |
| `192.168.20.0/24` | 24 (3 octet đầu) | 8 | LAN Đà Nẵng |

Với `/24`, ranh giới rơi đúng sau octet 3: `PC-01` có phần mạng `11000000.10101000.00001010` (192.168.10) và phần host `00010101` (21).

### 2.3. Số host tối đa của một dải

Phần host có h = 32 - n bit nên tạo được 2^h tổ hợp khác nhau. Hai tổ hợp không được gán cho host:

- **Phần host toàn bit 0** là địa chỉ mạng (network address), đại diện cho cả dải, ví dụ `192.168.10.0`.
- **Phần host toàn bit 1** là địa chỉ broadcast (gửi tới mọi máy trong dải), ví dụ `192.168.10.255`.
- **Công thức**: số host tối đa = 2^(32 - n) - 2.

| Prefix | Bit host h | 2^h | Số host tối đa |
|---|---|---|---|
| `/24` | 8 | 256 | 254 |
| `/25` | 7 | 128 | 126 |
| `/30` | 2 | 4 | 2 |

Trong Python, `ipaddress.ip_network()` đọc một dải; `.hosts()` liệt kê địa chỉ gán được cho host, `len(list(...))` đếm chúng.

<!-- sandbox -->
```python
import ipaddress
net = ipaddress.ip_network('192.168.10.0/24')
print(net.num_addresses, len(list(net.hosts())))
```

```text
256 254
```

### 2.4. Mô phỏng tính số host theo prefix length

Chọn một prefix length rồi bấm Tiếp theo để xem từng bước: tách bit mạng và bit host, tính 2^h, trừ 2 để ra số host tối đa.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: kiểm tra cách viết địa chỉ IPv4 (2.1), tách phần mạng và phần host để so hai máy (2.2), tính số host tối đa của năm dải (2.3).

### 3.1. Kiểm tra địa chỉ trong danh sách thiết bị
Tóm tắt: Áp dụng mục 2.1: địa chỉ hợp lệ có đúng 4 octet, mỗi octet từ 0 đến 255.

Yêu cầu bài toán: Danh sách thiết bị Minh ghi tay có ba địa chỉ dưới. Địa chỉ nào viết đúng dạng IPv4?

| Thiết bị | Địa chỉ ghi | Đúng dạng? | Lý do |
|---|---|---|---|
| `SRV-01` | `192.168.10.10` | Có | 4 octet, đều trong 0 đến 255 |
| Máy in mới | `192.168.10.256` | Không | 256 cần 9 bit, vượt 255 |
| Máy mới | `192.168.10` | Không | Chỉ có 3 octet, thiếu 8 bit |

### 3.2. So phần mạng của ba máy
Tóm tắt: Áp dụng mục 2.2: với /24, so 24 bit đầu để biết hai máy có chung dải.

Yêu cầu bài toán: Với prefix `/24`, cho biết `PC-01` (`192.168.10.21`), `SRV-01` (`192.168.10.10`) và `PC-DN-01` (`192.168.20.21`) có thuộc dải `192.168.10.0/24` không.

| Máy | Phần mạng (24 bit) | Phần host (8 bit) | Thuộc `192.168.10.0/24`? |
|---|---|---|---|
| `PC-01` | 192.168.10 | 21 = `00010101` | Có |
| `SRV-01` | 192.168.10 | 10 = `00001010` | Có |
| `PC-DN-01` | 192.168.20 | 21 = `00010101` | Không, octet 3 là 20 |

Cùng phần host 21 nhưng khác phần mạng nên `PC-01` và `PC-DN-01` ở hai dải khác nhau. Khung dưới kiểm lại bằng phép `in`.

<!-- sandbox -->
```python
import ipaddress
lan_hn = ipaddress.ip_network('192.168.10.0/24')
for ip in ['192.168.10.21', '192.168.10.10', '192.168.20.21']:
    print(ip, ipaddress.ip_address(ip) in lan_hn)
```

```text
192.168.10.21 True
192.168.10.10 True
192.168.20.21 False
```

### 3.3. Tính số host tối đa của năm dải
Tóm tắt: Áp dụng mục 2.3: lấy h = 32 - n, tính 2^h rồi trừ 2.

Yêu cầu bài toán: Tính số host tối đa của các dải có prefix `/25`, `/30`, `/19`, `/22`, `/16`.

| Prefix | h = 32 - n | 2^h | Số host tối đa |
|---|---|---|---|
| `/25` | 7 | 128 | 126 |
| `/30` | 2 | 4 | 2 |
| `/19` | 13 | 8192 | 8190 |
| `/22` | 10 | 1024 | 1022 |
| `/16` | 16 | 65536 | 65534 |

Prefix càng lớn thì phần host càng ngắn, dải càng ít host.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: tính số host bằng 2^h mà quên trừ 2

**Tình huống:** Minh tính dải `192.168.10.0/24` có 2^8 = 256 host và gán `192.168.10.255` cho máy in mới.

**Chạy thử:** liệt kê vài giá trị của phần host 8 bit trong dải `192.168.10.0/24`.

| Phần host | Địa chỉ | Gán cho host được? |
|---|---|---|
| `00000000` | `192.168.10.0` | Không, đây là địa chỉ mạng |
| `00000001` | `192.168.10.1` | Có, đang là `R-01` |
| `11111110` | `192.168.10.254` | Có |
| `11111111` | `192.168.10.255` | Không, đây là địa chỉ broadcast |

**Vì sao:** theo mục 2.3, phần host toàn bit 0 và toàn bit 1 đã dành cho địa chỉ mạng và địa chỉ broadcast. Gói tin gửi tới địa chỉ broadcast được hiểu là gửi cho mọi máy trong dải.

**Cách sửa:** luôn tính 2^(32 - n) - 2; với `/24` được 254, các địa chỉ gán được từ `192.168.10.1` tới `192.168.10.254`. Đặt cho máy in một địa chỉ còn trống trong khoảng đó.

### Bảng quyết định

| Câu hỏi | Cách làm |
|---|---|
| Địa chỉ có viết đúng dạng IPv4? | Đủ 4 octet, mỗi octet từ 0 đến 255 |
| Phần mạng dài bao nhiêu bit? | Bằng prefix length n |
| Dải có tối đa bao nhiêu host? | 2^(32 - n) - 2 |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 5 prefix length để tôi tự tính số host tối đa. Chỉ chấm sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói `/24` có 256 host, đối chiếu khung chạy ở mục 2.3: `len(list(net.hosts()))` in ra 254.

**Câu 1.** Dải `192.168.10.0/24` có bao nhiêu bit dành cho phần host?
- A. 24 bit
- B. 8 bit
- C. 32 bit
- D. 4 bit

**Câu 2.** Một dải có prefix `/27`. Số host tối đa là bao nhiêu?
- A. 32
- B. 25
- C. 30
- D. 27

Tài liệu tham khảo
- RFC 791, Internet Protocol: https://www.rfc-editor.org/rfc/rfc791
- Python, module ipaddress: https://docs.python.org/3/library/ipaddress.html
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: ghi lại địa chỉ IPv4 của máy mình bằng `ipconfig` rồi đoán phần mạng nếu prefix là /24.
