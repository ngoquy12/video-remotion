# Public IP và Private IP

## 1. Bài toán: trang đăng nhập lạ ở khách sạn

*Hình 1.1: Sao Biển và khách sạn cùng dùng dải riêng 10.x bên trong; trên Internet mỗi bên chỉ hiện một địa chỉ công cộng*

Minh đi công tác Đà Lạt, được nhờ xem trang quản trị của `R-01` (`10.20.0.1` trong văn phòng). Nối Wi-Fi khách sạn, Minh gõ `10.20.0.1` và thấy một trang đăng nhập.

Chị Hạnh ngăn Minh nhập mật khẩu vì hai rủi ro: trang đó là router của khách sạn, cũng dùng `10.20.0.1`, nhập vào là lộ mật khẩu quản trị Sao Biển; và từ Internet không đi tới `10.20.0.1` của văn phòng, việc được nhờ không làm được.

Minh cần phân biệt địa chỉ riêng, địa chỉ công cộng và cách hai loại nối với nhau.

## 2. Khái niệm và cơ chế

### 2.1. Private IP theo RFC 1918

Private IP (địa chỉ riêng) là địa chỉ thuộc ba dải mà RFC 1918 dành cho mạng nội bộ.

| Dải | Số địa chỉ | Tương đương |
|---|---|---|
| `10.0.0.0/8` | 16.777.216 | 1 mạng lớp A |
| `172.16.0.0/12` | 1.048.576 | 16 mạng lớp B |
| `192.168.0.0/16` | 65.536 | 256 mạng lớp C |

- **Không được định tuyến trên Internet**: router trên Internet không chuyển gói có đích thuộc các dải này.
- **Chỉ dùng trong nội bộ** một tổ chức hay một gia đình, không cần xin cấp.
- **Dùng lại ở mọi nơi**: `192.168.1.5` có thể có cùng lúc ở hàng triệu mạng gia đình; Sao Biển và khách sạn cùng dùng `10.20.0.1`. Nhờ vậy mạng nội bộ không tốn địa chỉ công cộng.

### 2.2. Public IP

Public IP (địa chỉ công cộng) là địa chỉ được định tuyến trên Internet.

| Tiêu chí | Private IP | Public IP |
|---|---|---|
| Dùng ở đâu | Trong mạng nội bộ | Trên Internet |
| Trùng giữa các mạng | Được, mỗi nơi tự dùng | Không, mỗi địa chỉ một nơi dùng |
| Cách có | Tự đặt trong ba dải | Do nhà cung cấp Internet (ISP) cấp |
| Ở Sao Biển | `10.20.x.x` | `203.0.113.25` của `R-01` |

- **Dải dành cho tài liệu** (RFC 5737) như `203.0.113.0/24`, `198.51.100.0/24` chỉ dùng để viết ví dụ; bài dùng chúng đóng vai địa chỉ công cộng.

### 2.3. NAT nối hai miền địa chỉ

`R-01` đứng giữa mạng `10.20.x.x` và Internet, chạy NAT (chuyển đổi địa chỉ mạng, Session 01). Máy `10.20.0.21` mở website `198.51.100.40`:

| Đoạn đường | Nguồn | Đích |
|---|---|---|
| Máy tới `R-01` | `10.20.0.21` | `198.51.100.40` |
| `R-01` ra Internet | `203.0.113.25` | `198.51.100.40` |

Gói trả lời tới `203.0.113.25`; `R-01` đổi đích về `10.20.0.21` rồi chuyển vào LAN.

- **Nhiều máy riêng, một địa chỉ công cộng**: `R-01` phân biệt các phiên bằng số cổng (PAT).
- **Chiều vào**: gói từ Internet không thuộc phiên nào do máy bên trong mở thì `R-01` không có dòng chuyển đổi, không chuyển vào LAN (khi chưa cấu hình thêm).
- **NAT không thay tường lửa**: NAT đổi địa chỉ, còn lọc lưu lượng là việc của tường lửa.

### 2.4. Mô phỏng địa chỉ riêng và công cộng trên đường đi

Chọn tình huống rồi bấm Tiếp theo để xem gói đi tới đâu, `R-01` đổi địa chỉ thế nào và gói tới địa chỉ riêng từ Internet bị hủy ở đâu.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: xếp địa chỉ vào dải riêng (2.1), chọn địa chỉ gửi đối tác (2.2), đếm địa chỉ công cộng tiết kiệm nhờ NAT (2.3).

### 3.1. Địa chỉ nào là private IP
Tóm tắt: Áp dụng mục 2.1: kiểm địa chỉ có nằm trong ba dải RFC 1918.

Yêu cầu bài toán: Kiểm tra máy HN-NV `10.20.0.21`, máy ở nhà `192.168.1.5`, `R-01` phía ISP `203.0.113.25`, website `198.51.100.40` có thuộc RFC 1918 không.

Trong khung dưới, phép `in` hỏi địa chỉ có nằm trong một mạng không; `any(...)` trả `True` khi địa chỉ thuộc ít nhất một dải.

<!-- sandbox -->
```python
import ipaddress
rieng = [ipaddress.ip_network(n) for n in ('10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16')]
for a in ('10.20.0.21', '192.168.1.5', '203.0.113.25', '198.51.100.40'):
    ip = ipaddress.ip_address(a)
    print(a, any(ip in n for n in rieng))
```
```text
10.20.0.21 True
192.168.1.5 True
203.0.113.25 False
198.51.100.40 False
```

### 3.2. Gửi đối tác địa chỉ nào
Tóm tắt: Áp dụng mục 2.2: đối tác chỉ thấy địa chỉ công cộng của R-01.

Yêu cầu bài toán: Khách sạn đối tác chỉ cho một danh sách địa chỉ vào hệ thống đặt phòng. Sao Biển gửi địa chỉ nào?

| Ứng viên | Loại | Gửi đối tác? |
|---|---|---|
| `10.20.0.21`, máy chị Lan | Private | Không, đối tác không thấy |
| `10.20.0.1`, `R-01` phía LAN | Private | Không, đối tác không thấy |
| `203.0.113.25`, `R-01` phía ISP | Public | Có |

Nếu đối tác cũng dùng dải 10.x, khai `10.20.x.x` còn cho phép nhầm máy của chính họ.

### 3.3. Hà Nội cần bao nhiêu địa chỉ công cộng
Tóm tắt: Áp dụng mục 2.3: 420 máy riêng ra Internet qua một địa chỉ công cộng.

Yêu cầu bài toán: HN-NV (400 máy) và HN-SRV (20 máy chủ) ra Internet qua `R-01`. Cần bao nhiêu địa chỉ công cộng?

| Phương án | Địa chỉ công cộng cần |
|---|---|
| Mỗi máy một địa chỉ công cộng | 420 |
| Private IP trong `10.20.0.0/22` và NAT trên `R-01` | 1, là `203.0.113.25` |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: dùng is_private để kiểm RFC 1918

**Tình huống:** Minh viết đoạn Python lọc nhật ký, coi địa chỉ có `.is_private` bằng `True` là máy nội bộ Sao Biển.

**Chạy thử:** in `.is_private` của ba địa chỉ, so với kết quả kiểm ba dải ở mục 3.1.

<!-- sandbox -->
```python
import ipaddress
for a in ('10.20.0.21', '203.0.113.25', '8.8.8.8'):
    print(a, ipaddress.ip_address(a).is_private)
```
```text
10.20.0.21 True
203.0.113.25 True
8.8.8.8 False
```

| Địa chỉ | `.is_private` | Thuộc RFC 1918 |
|---|---|---|
| `10.20.0.21` | True | Có |
| `203.0.113.25` | True | Không, dải tài liệu |
| `8.8.8.8` | False | Không |

**Vì sao:** `.is_private` trả `True` cho mọi dải không được định tuyến toàn cầu, kể cả dải tài liệu (mục 2.2), rộng hơn ba dải RFC 1918 (mục 2.1).

**Cách sửa:** kiểm bằng phép `in` với ba dải như khung ở mục 3.1, rồi chạy lại với `203.0.113.25` để chắc kết quả là `False`.

### Bảng quyết định

| Câu hỏi | Cách xác định |
|---|---|
| Có thuộc RFC 1918? | Phép `in` với ba dải, không dùng `.is_private` |
| Khai địa chỉ cho đối tác? | Địa chỉ công cộng của `R-01` |
| Gõ địa chỉ 10.x khi ở ngoài văn phòng? | Không nhập mật khẩu, đó là thiết bị của mạng đang nối |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 6 địa chỉ IPv4 để tự xếp private hay public. Chỉ chấm sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI xếp `203.0.113.25` vào RFC 1918, chạy lại khung ở mục 3.1: kết quả là `False`.

**Câu 1.** Địa chỉ `172.20.5.9` có được định tuyến trên Internet không?
- A. Có, vì chỉ dải 10.x và 192.168.x là địa chỉ riêng
- B. Không, vì nằm trong `172.16.0.0/12` của RFC 1918
- C. Có, vì địa chỉ lớp B luôn là địa chỉ công cộng
- D. Không, vì mọi địa chỉ bắt đầu bằng 172 đều dành riêng

**Câu 2.** Vì sao hàng triệu mạng gia đình cùng dùng `192.168.1.0/24` mà không xung đột trên Internet?
- A. ISP đổi mỗi nhà sang một dải 192.168 khác
- B. Mỗi nhà chỉ được nối mạng vào giờ khác nhau
- C. Router mỗi nhà đổi nguồn thành địa chỉ công cộng riêng biệt
- D. Router trên Internet tự chọn nhà gần nhất

Tài liệu tham khảo
- RFC 1918, Address Allocation for Private Internets: https://www.rfc-editor.org/rfc/rfc1918
- RFC 5737, IPv4 Address Blocks Reserved for Documentation: https://www.rfc-editor.org/rfc/rfc5737
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: chạy `ipconfig` ở nhà và kiểm IPv4 Address có thuộc dải RFC 1918 không.
