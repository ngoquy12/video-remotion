# Các loại địa chỉ IPv6

## 1. Bài toán: 12 máy cần địa chỉ IPv6

*Hình 1.1: PC-01 gửi RS, R-01 trả RA mang prefix /64, PC-01 ghép prefix với 64 bit tự tạo thành địa chỉ GUA*

Văn phòng Hà Nội đã có dải IPv6 `2001:db8:10::/64`. Minh định gõ tay địa chỉ cho 12 máy `PC-01` đến `PC-12`.

Chị Hạnh chỉ ra hai rủi ro: gõ tay 12 địa chỉ 128 bit dễ sai hoặc trùng; chọn sai cách cấp thì máy có địa chỉ nhưng thiếu DNS, không mở được `tour.saobien.example` bằng tên.

Minh cần biết các loại địa chỉ IPv6 và cách một máy tự lấy địa chỉ.

## 2. Khái niệm và cơ chế

### 2.1. Ba loại địa chỉ, không có broadcast

| Loại | Gửi tới | Ví dụ |
|---|---|---|
| Unicast | Một interface (cổng mạng) cụ thể | `2001:db8:10::1` |
| Multicast | Mọi interface tham gia một nhóm | `ff02::1`, `ff02::2` |
| Anycast | Interface gần nhất trong nhiều interface dùng chung địa chỉ | Nhiều máy chủ cùng dịch vụ |

- **IPv6 không có broadcast**. Nhóm `ff02::1` (mọi nút, all-nodes) gồm mọi thiết bị IPv6 trên link nên có tác dụng tương tự; `ff02::2` (mọi router, all-routers) gồm các router.

Trong unicast, hai loại cần nắm:

| Loại unicast | Phạm vi | So với IPv4 |
|---|---|---|
| GUA (global unicast address, địa chỉ định tuyến toàn cầu) | Đi được qua Internet | Giống địa chỉ công cộng |
| Link-local `fe80::/10` | Chỉ trên một link (đoạn mạng nối trực tiếp), router không chuyển ra ngoài | Gần ý "chỉ dùng nội bộ" |

- **`::/0`**: toàn bộ không gian IPv6, như `0.0.0.0/0` của IPv4.

Kiểm tra bằng Python: `.is_link_local` trả `True` nếu địa chỉ thuộc `fe80::/10`; `.is_multicast` trả `True` nếu là multicast.

<!-- sandbox -->
```python
from ipaddress import IPv6Address
for s in ['ff02::1', 'fe80::1', '2001:db8:10::1']:
    a = IPv6Address(s)
    print(s, a.is_link_local, a.is_multicast)
```

```text
ff02::1 False True
fe80::1 True False
2001:db8:10::1 False False
```

### 2.2. RS, RA và ba cách lấy GUA

PC mới bật chưa có GUA; nó tự tạo địa chỉ link-local để nói chuyện trên link rồi hỏi router.

- **RS** (router solicitation, lời mời router): PC gửi tới `ff02::2` để tìm router.
- **RA** (router advertisement, quảng bá của router): router trả lời, mang prefix (ví dụ `2001:db8:10::/64`), địa chỉ link-local của router và cờ báo cách lấy GUA.

| Cách | Địa chỉ | DNS |
|---|---|---|
| SLAAC (stateless address autoconfiguration, tự cấu hình không trạng thái), mặc định | PC tự tạo | Không được cấp, phải đặt tay |
| SLAAC + DHCPv6 không trạng thái | PC tự tạo | Hỏi thêm máy chủ DHCPv6 |
| DHCPv6 có trạng thái (stateful) | Máy chủ DHCPv6 cấp, cho thuê có thời hạn | Máy chủ DHCPv6 cấp |

- **Không trạng thái**: không máy chủ nào ghi lại máy nào giữ địa chỉ nào.

### 2.3. Tự tạo 64 bit sau: ngẫu nhiên hoặc EUI-64

RA cho 64 bit đầu (prefix); PC tự tạo 64 bit sau (interface ID) theo một trong hai cách:

- **Ngẫu nhiên**: không suy ngược ra card mạng; nhiều hệ điều hành mặc định dùng cách này.
- **EUI-64**: tạo từ địa chỉ MAC 48 bit trong ba bước.

| Bước | Việc làm | MAC `1234.abcd.5678` |
|---|---|---|
| 1 | Chia MAC 48 bit làm hai nửa 24 bit | `12:34:ab` và `cd:56:78` |
| 2 | Chèn `ff:fe` (16 bit) vào giữa: 48 + 16 = 64 bit | `12:34:ab:ff:fe:cd:56:78` |
| 3 | Đảo bit thứ 7 tính từ trái của byte đầu | `12` = `0001 0010` thành `0001 0000` = `10` |
| Kết quả | Interface ID | `1034:abff:fecd:5678` |

- **Ví dụ thứ hai**: MAC `0001.4246.9701` chèn `fffe`, byte đầu `00` đảo bit 7 thành `02`, ra `201:42ff:fe46:9701`.
- **Về bảo mật**: EUI-64 chứa MAC nên địa chỉ để lộ card mạng, giúp theo dõi một thiết bị qua nhiều mạng; cách ngẫu nhiên tránh được điều này.

### 2.4. Mô phỏng PC-01 tự lấy địa chỉ IPv6

Chọn tình huống, bấm Tiếp theo để xem `PC-01` gửi RS, nhận RA, rồi tạo GUA theo EUI-64 hoặc hỏi máy chủ DHCPv6.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: phân loại địa chỉ (2.1), chọn cách cấp (2.2), tính GUA của `PC-01` theo EUI-64 (2.3).

### 3.1. Phân loại địa chỉ trong bản ghi của Minh
Tóm tắt: Áp dụng mục 2.1: nhận loại địa chỉ qua phần đầu ff02, fe80 hay 2001:db8.

Yêu cầu bài toán: Xác định loại của bốn địa chỉ Minh thấy trên link văn phòng.

| Địa chỉ | Loại | Ý nghĩa |
|---|---|---|
| `ff02::1` | Multicast | Mọi thiết bị trên link |
| `ff02::2` | Multicast | Mọi router, ví dụ `R-01` |
| `fe80::1` | Link-local | Chỉ trên link này |
| `2001:db8:10::1` | GUA (dải tài liệu) | Định tuyến ra ngoài được |

### 3.2. Chọn cách cấp địa chỉ cho Sao Biển
Tóm tắt: Áp dụng mục 2.2: chọn cách theo nhu cầu DNS và nhu cầu quản lý địa chỉ.

Yêu cầu bài toán: Chọn cách lấy GUA cho ba nhu cầu ở văn phòng Hà Nội.

| Nhu cầu | Cách chọn |
|---|---|
| Máy thử nghiệm, DNS đã đặt tay | SLAAC |
| 12 máy nhân viên mở `tour.saobien.example` bằng tên | SLAAC + DHCPv6 không trạng thái: tự tạo địa chỉ, hỏi thêm DNS |
| Cần biết máy nào giữ địa chỉ nào | DHCPv6 có trạng thái: máy chủ ghi nhận việc cấp |

### 3.3. Tính GUA của PC-01 theo EUI-64
Tóm tắt: Áp dụng mục 2.3: chèn ff:fe, đảo bit 7, ghép sau prefix 2001:db8:10::/64.

Yêu cầu bài toán: `PC-01` có MAC `AA:00:00:00:00:01`, dùng SLAAC với EUI-64, nhận prefix `2001:db8:10::/64`. Tính GUA của `PC-01`.

| Bước | Kết quả |
|---|---|
| Chèn `ff:fe` | `AA:00:00:ff:fe:00:00:01` |
| Byte đầu `AA` = `1010 1010` | Đảo bit 7: `1010 1000` = `A8` |
| Interface ID | `a800:00ff:fe00:0001` |
| Ghép prefix | `2001:0db8:0010:0000:a800:00ff:fe00:0001` |

<!-- sandbox -->
```python
from ipaddress import IPv6Address
print(IPv6Address('2001:0db8:0010:0000:a800:00ff:fe00:0001').compressed)
```

```text
2001:db8:10:0:a800:ff:fe00:1
```

Nhóm 4 là nhóm 0 đứng riêng nên giữ `0`.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: đảo nhầm bit thứ 7 tính từ phải

**Tình huống:** Minh tính EUI-64 cho `PC-01` (MAC `AA:00:00:00:00:01`) nhưng đếm bit 7 của byte `AA` từ bên phải.

**Chạy thử:** so hai cách đếm trên byte đầu.

| Cách đếm | Bit 7 trong `1010 1010` | Sau khi đảo | Byte đầu |
|---|---|---|---|
| Từ phải (sai) | Chữ số thứ 2 từ trái, đang là 0 | `1110 1010` | `EA` |
| Từ trái (đúng) | Chữ số thứ 7 từ trái, đang là 1 | `1010 1000` | `A8` |

**Vì sao:** theo mục 2.3, bit đảo là bit thứ 7 tính từ trái. Đếm nhầm cho interface ID `ea00:ff:fe00:1`, sai địa chỉ của `PC-01`.

**Cách sửa:** viết byte đầu thành 8 bit, đếm từ trái, đảo bit thứ 7 (trọng số 2); đối chiếu với `2001:db8:10:0:a800:ff:fe00:1`.

### Bảng quyết định

| Câu hỏi | Câu trả lời |
|---|---|
| Cần gửi cho mọi thiết bị trên link? | Multicast `ff02::1`, IPv6 không có broadcast |
| Địa chỉ bắt đầu bằng `fe80`? | Link-local, chỉ dùng trên link |
| Cần DNS, vẫn tự tạo địa chỉ? | SLAAC + DHCPv6 không trạng thái |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 3 địa chỉ MAC để tôi tự tính interface ID theo EUI-64. Chỉ chấm sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI tính MAC `AA:00:00:00:00:01` ra byte đầu khác `A8`, đối chiếu bảng ở ví dụ 3.3.

**Câu 1.** `PC-01` vừa bật, chưa có GUA. Nó gửi RS tới địa chỉ nào để hỏi router?
- A. `ff02::1`, nhóm mọi nút
- B. `ff02::2`, nhóm mọi router
- C. `fe80::/10`, dải link-local
- D. `::/0`, toàn bộ không gian IPv6

**Câu 2.** RA của router báo dùng SLAAC, không có DHCPv6. Máy nhận được gì và còn thiếu gì?
- A. Nhận địa chỉ do máy chủ cấp, thiếu prefix
- B. Nhận DNS, thiếu địa chỉ GUA
- C. Nhận prefix để tự tạo GUA, thiếu thông tin DNS
- D. Nhận địa chỉ broadcast, thiếu link-local

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- RFC 4862, IPv6 Stateless Address Autoconfiguration: https://www.rfc-editor.org/rfc/rfc4862

Tự học thêm: dual stack, tunnel, NAT64 (Lesson 03).
