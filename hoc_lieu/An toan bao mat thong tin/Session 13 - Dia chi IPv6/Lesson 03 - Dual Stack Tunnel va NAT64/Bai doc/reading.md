# Dual Stack, Tunnel và NAT64

## 1. Bài toán: bật IPv6 mà không bỏ IPv4

*Hình 1.1: Ba cách để IPv4 và IPv6 cùng tồn tại: chạy song song, bọc gói trong đường hầm, dịch qua lại*

Nhà mạng cấp cho Sao Biển prefix IPv6 `2001:db8:10::/64` (dải dành cho tài liệu) cho mạng nhân viên Hà Nội HN-NV. Minh đề xuất tắt hẳn IPv4 cho gọn.

Chị Hạnh ngăn lại vì hai rủi ro. Máy in `PRN-01` đời cũ chỉ hiểu IPv4: cả phòng không in được hợp đồng. Hệ thống đặt vé của đối tác chỉ có IPv4: nhân viên không mở được, đơn bị dừng.

Minh cần biết các cách cho IPv4 và IPv6 cùng tồn tại, và cách bật IPv6 trên `R-01`.

## 2. Khái niệm và cơ chế

### 2.1. Ba cách IPv4 và IPv6 cùng tồn tại

Máy chỉ hiểu IPv4 không đọc được gói IPv6 và ngược lại. Nhiều thiết bị cũ không hỗ trợ IPv6, nên hai phiên bản phải cùng tồn tại.

| Cơ chế | Cách làm | Dùng khi |
|---|---|---|
| Dual stack | Một card mạng (NIC) có cả địa chỉ IPv4 và IPv6 | Thiết bị và đường đi hiểu cả hai |
| Tunnel | Bọc nguyên gói IPv6 trong một gói IPv4 | Hai mạng IPv6 nối qua đoạn chỉ có IPv4 |
| NAT64 | Dịch header IPv6 thành IPv4 và ngược lại | Máy chỉ IPv6 nói chuyện với máy chỉ IPv4 |

- **Dual stack** (ngăn xếp kép): đích có IPv6 thì gửi IPv6, đích chỉ có IPv4 thì gửi IPv4; hai luồng độc lập.
- **Tunnel** (đường hầm): router đầu vào thêm header IPv4; router giữa đường chỉ đọc header đó; router đầu ra bóc ra.
- **NAT64**: thay hẳn header, ghi nhớ cặp địa chỉ để dịch ngược gói trả lời.
- **Bảo mật**: IPv6 được thiết kế có hỗ trợ IPsec, nhưng mức an toàn phụ thuộc cấu hình và vận hành.

### 2.2. Cấu hình IPv6 trên cổng router

Ví dụ của nguồn, đổi sang dải tài liệu:

<!-- static title="Bật IPv6 và gán địa chỉ cho cổng g0/0" -->
```text
enable
configure terminal
ipv6 unicast-routing
interface g0/0
no shutdown
ipv6 address 2001:db8:abcd::1/64
exit
```

- **`ipv6 unicast-routing`** (cấu hình chung, mặc định tắt): cho router chuyển tiếp gói IPv6 và gửi RA (router advertisement, bản tin quảng bá của router).
- **`ipv6 address`**: prefix viết sau dấu `/`, không dùng mask thập phân.
- **Link-local tự sinh**: cổng có IPv6 là có ngay địa chỉ `fe80::...`, tạo từ MAC theo EUI-64 (Lesson 02).

<!-- static title="R1: kết quả minh họa theo định dạng Cisco IOS (rút gọn)" -->
```text
R1#show ipv6 interface g0/0
GigabitEthernet0/0 is up, line protocol is up
  IPv6 is enabled, link-local address is FE80::201:42FF:FE46:9701
  Global unicast address(es):
    2001:DB8:ABCD::1, subnet is 2001:DB8:ABCD::/64
  Joined group address(es):
    FF02::1
    FF02::2
```

Cổng tham gia nhóm `FF02::1` (mọi nút) và `FF02::2` (mọi router). Giữ thêm `ip address` cũ thì cổng chạy dual stack.

### 2.3. PC lấy link-local của router làm gateway

PC để chế độ tự động (SLAAC) ghép prefix `/64` trong RA với interface ID thành GUA (địa chỉ unicast toàn cầu). RA gửi từ link-local của router, nên PC lấy địa chỉ đó làm default gateway.

- **Đủ dùng**: gateway chỉ cần tới được trên cùng link, và mọi cổng IPv6 đều có link-local.
- **Không đổi khi đổi prefix**: GUA của PC đổi theo prefix mới, gateway giữ nguyên.
- **Dễ nhớ**: lệnh `ipv6 address fe80::1 link-local` trong cổng thay link-local tự sinh bằng `fe80::1`; PC trong ví dụ của nguồn nhận gateway `FE80::1` như vậy.

### 2.4. Mô phỏng gói tin qua mạng hỗn hợp IPv4 và IPv6

Chọn cơ chế rồi bấm Tiếp theo để xem gói từ `PC-01` qua `R-01`, mạng giữa, thiết bị biên: header nào được đọc, thêm, bóc hay dịch ở từng bước.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ ở Sao Biển: 3.1 áp dụng mục 2.1, 3.2 áp dụng mục 2.2, 3.3 áp dụng mục 2.3.

### 3.1. Chọn cơ chế cho ba nhu cầu
Tóm tắt: Áp dụng mục 2.1: xem hai đầu và đoạn giữa hiểu phiên bản nào.

Yêu cầu bài toán: Chọn cơ chế cho ba nhu cầu, giả định đường WAN thuê giữa `R-01` và `R-02` chỉ chạy IPv4.

| Nhu cầu | Đoạn giữa | Cơ chế |
|---|---|---|
| Máy mới ở HN-NV dùng IPv6, vẫn in ra `PRN-01` chỉ IPv4 | Cùng LAN | Dual stack |
| Mạng IPv6 Hà Nội tới mạng IPv6 Đà Nẵng | WAN chỉ IPv4 | Tunnel |
| Máy chỉ IPv6 mở hệ thống đặt vé `192.0.2.80` | Nhà mạng | NAT64 |

### 3.2. Bật dual stack trên cổng g0/1 của R-01
Tóm tắt: Áp dụng mục 2.2: giữ IPv4 cũ, thêm IPv6 và link-local cho cổng.

Yêu cầu bài toán: Cổng `g0/1` của `R-01` đang có `10.20.0.1/23` cho HN-NV. Thêm `2001:db8:10::1/64` và link-local `fe80::1`.

<!-- static title="R-01: thêm IPv6 cho cổng HN-NV" -->
```text
enable
configure terminal
ipv6 unicast-routing
interface g0/1
ipv6 address 2001:db8:10::1/64
ipv6 address fe80::1 link-local
exit
```

<!-- static title="R-01: kết quả minh họa theo định dạng Cisco IOS" -->
```text
R-01#show ipv6 interface brief
GigabitEthernet0/1     [up/up]
    FE80::1
    2001:DB8:10::1
```

`g0/1` vẫn giữ `10.20.0.1`: `PRN-01` in bằng IPv4 như cũ.

### 3.3. Kiểm tra địa chỉ PC-01 nhận được
Tóm tắt: Áp dụng mục 2.3: GUA nằm trong prefix, gateway link-local nằm ngoài prefix.

Yêu cầu bài toán: `PC-01` (MAC `AA:00:00:00:00:01`) để chế độ tự động. Kiểm tra GUA và gateway nó nhận được so với prefix của LAN.

<!-- sandbox -->
```python
import ipaddress
lan = ipaddress.ip_network('2001:db8:10::/64')
pc = ipaddress.ip_address('2001:db8:10:0:a800:ff:fe00:1')
gw = ipaddress.ip_address('fe80::1')
print(pc in lan, pc.is_link_local)
print(gw in lan, gw.is_link_local)
```

```text
True False
False True
```

Gateway `fe80::1` không thuộc prefix nhưng là link-local, nên vẫn dùng được.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp 1: quên ipv6 unicast-routing

**Tình huống:** Minh chỉ gõ `ipv6 address` trong `interface g0/1`, bỏ qua `ipv6 unicast-routing`.

**Chạy thử:** `PC-01` để chế độ tự động.

| Bước | `R-01` | `PC-01` |
|---|---|---|
| Chỉ có `ipv6 address` | Không gửi RA | Chỉ có link-local, không GUA, không gateway |
| Thêm `ipv6 unicast-routing` | Gửi RA mang `2001:db8:10::/64` | Có GUA, gateway `fe80::1` |

**Vì sao:** theo mục 2.2, thiếu lệnh này router không chuyển tiếp IPv6 và không gửi RA, PC không có prefix để tạo GUA.

**Cách sửa:** gõ `ipv6 unicast-routing` ở cấu hình chung, rồi xem lại IPv6 Address trên `PC-01`.

### Lỗi thường gặp 2: chỉ đặt luật lọc cho IPv4

**Tình huống:** bật dual stack xong, Minh chỉ viết luật IPv4 chặn truy cập từ Internet vào cổng quản trị của `PC-01`, vì nghĩ IPv6 vốn bảo mật hơn.

**Chạy thử:** hai kết nối từ Internet vào cùng cổng quản trị.

| Kết nối | Luật khớp | Kết quả |
|---|---|---|
| Qua IPv4 | Luật chặn IPv4 | Bị chặn |
| Qua IPv6, tới GUA của `PC-01` | Không có | Đi qua |

**Vì sao:** theo mục 2.1, dual stack là hai luồng độc lập; luật IPv4 không áp lên IPv6, và hỗ trợ IPsec không có nghĩa đã bật.

**Cách sửa:** mỗi khi bật IPv6 trên một cổng, viết luật lọc tương ứng cho IPv6 rồi thử kết nối bằng cả hai phiên bản.

### Bảng quyết định

| Câu hỏi | Chọn |
|---|---|
| Đường đi hiểu cả hai, còn máy cũ chỉ IPv4? | Dual stack |
| Hai mạng IPv6 nối qua đoạn chỉ IPv4? | Tunnel |
| Máy chỉ IPv6 cần tới máy chỉ IPv4? | NAT64 |
| PC tự động không có GUA? | Kiểm tra `ipv6 unicast-routing` |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 4 tình huống mạng có IPv4 và IPv6, hỏi tôi chọn dual stack, tunnel hay NAT64; chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói gateway IPv6 phải thuộc prefix của LAN, chạy lại khung Python ở mục 3.3: `fe80::1` nằm ngoài prefix nhưng là link-local.

**Câu 1.** Cổng `g0/1` của `R-01` chạy dual stack, `PRN-01` chỉ có IPv4. `PC-01` gửi lệnh in bằng phiên bản nào?
- A. IPv6, vì `PC-01` đã có GUA
- B. IPv4, vì đích chỉ có địa chỉ IPv4
- C. IPv6 bọc trong IPv4, vì máy in đời cũ
- D. Không gửi được khi thiếu NAT64

**Câu 2.** Gói IPv6 từ Hà Nội tới Đà Nẵng đi qua tunnel trên WAN chỉ có IPv4. Router giữa đường đọc header nào?
- A. Header IPv6 của gói gốc
- B. Cả hai header, lần lượt từng lớp
- C. Header IPv4 do `R-01` thêm vào
- D. Không đọc header, chỉ xét địa chỉ MAC

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- RFC 4213, Basic Transition Mechanisms for IPv6 Hosts and Routers: https://www.rfc-editor.org/rfc/rfc4213
- RFC 6146, Stateful NAT64: https://www.rfc-editor.org/rfc/rfc6146

Tự học thêm: xem máy tính ở nhà (`ipconfig`) có đang chạy dual stack không.
