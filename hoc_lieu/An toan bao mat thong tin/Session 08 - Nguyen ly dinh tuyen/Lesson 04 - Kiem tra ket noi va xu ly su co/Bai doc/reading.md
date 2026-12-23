# Kiểm tra kết nối và xử lý sự cố

## 1. Bài toán: thêm tuyến rồi mà vẫn không thông

*Hình 1.1: R-01 đã có tuyến đi tới DN-NV, R-02 chưa có tuyến về HN-NV nên ping không thành công*

Bảng của `R-01` mới chỉ có ba mạng nối vào cổng, nên báo giá gửi DN-NV bị hủy. Minh thêm tuyến tới Đà Nẵng trên `R-01`, thử lại vẫn không có phản hồi.

Chị Hạnh nêu hai rủi ro nếu sửa theo cảm tính: khởi động lại router giữa giờ làm là cắt mạng hai chi nhánh; xóa lệnh để thử dễ xóa nhầm cấu hình đúng.

Minh cần biết router học đường tới mạng ở xa thế nào và kiểm tra theo thứ tự.

## 2. Khái niệm và cơ chế

### 2.1. Mạng kết nối trực tiếp và mạng từ xa

Với một router, mọi mạng chỉ chia làm hai loại.

| Loại | Router biết đường thế nào | Với `R-01` |
|---|---|---|
| Directly connected (mạng kết nối trực tiếp) | Có một cổng đang hoạt động thuộc dải đó, router tự biết (dòng C) | HN-NV, HN-SRV, WAN |
| Remote network (mạng từ xa) | Router không tự học, phải được dạy | DN-NV, DN-WIFI |

- **Static routing** (định tuyến tĩnh): quản trị viên gõ từng tuyến; trong bảng là dòng S.
- **Dynamic routing** (định tuyến động): các router tự trao đổi tuyến bằng giao thức định tuyến như RIP, OSPF, EIGRP; học sau.
- **Về an toàn**: Session 04 đã nêu thông tin định tuyến có thể bị giả mạo. Tuyến tĩnh không học từ router khác nên tránh được kiểu chen tuyến này, đổi lại phải sửa tay khi mạng đổi.

### 2.2. Lệnh ip route và interface loopback

Cú pháp: `ip route <mạng đích> <mask> <next-hop>`. **Next hop** (bước nhảy tiếp theo) là địa chỉ của router kế tiếp, nằm cùng mạng với một cổng của router đang cấu hình. Với `R-01`, next hop là `10.20.2.226`, cổng `g0/0` của `R-02`.

<!-- static title="Hai tuyến tĩnh trên R-01, gõ trong chế độ configure terminal" -->
```text
ip route 10.20.2.0 255.255.255.128 10.20.2.226
ip route 10.20.2.128 255.255.255.192 10.20.2.226
```

- **Tuyến đi và tuyến về**: gói trả lời đi theo chiều ngược lại, nên `R-02` cũng cần tuyến tới HN-NV và HN-SRV qua `10.20.2.225`.
- **Interface loopback** (cổng ảo): cổng chỉ có trong phần mềm router, không cắm cáp, luôn bật khi router chạy; dùng để tạo mạng thử nghiệm không cần thêm thiết bị.

<!-- static title="Tạo interface loopback trên R-01 với mạng dự phòng 10.20.3.0/24" -->
```text
interface loopback 1
ip address 10.20.3.1 255.255.255.0
exit
```

### 2.3. Kiểm tra bằng show ip route và ping

Bảng của `R-01` sau khi thêm hai tuyến tĩnh (kết quả minh họa theo định dạng Cisco IOS):

<!-- static title="Bảng định tuyến minh họa của R-01 sau khi thêm tuyến tĩnh" -->
```text
R-01#show ip route
Codes: L - local, C - connected, S - static

      10.0.0.0/8 is variably subnetted, 8 subnets, 6 masks
C        10.20.0.0/23 is directly connected, GigabitEthernet0/1
L        10.20.0.1/32 is directly connected, GigabitEthernet0/1
S        10.20.2.0/25 [1/0] via 10.20.2.226
S        10.20.2.128/26 [1/0] via 10.20.2.226
C        10.20.2.192/27 is directly connected, GigabitEthernet0/2
L        10.20.2.193/32 is directly connected, GigabitEthernet0/2
C        10.20.2.224/30 is directly connected, GigabitEthernet0/0
L        10.20.2.225/32 is directly connected, GigabitEthernet0/0
```

- **S** (static): tuyến tĩnh; `via 10.20.2.226` là next hop. Số trong ngoặc vuông chưa cần đọc ở bài này.
- **ping**: gửi năm gói thử và chờ trả lời. Mỗi `!` là một gói có trả lời, mỗi `.` là một gói hết thời gian chờ.
- **source g0/1**: lấy `10.20.0.1` của cổng HN-NV làm nguồn, nên gói trả lời phải tìm đường về HN-NV, tức kiểm tra cả tuyến về.

<!-- static title="Kết quả ping minh họa theo định dạng Cisco IOS" -->
```text
R-01#ping 10.20.2.1 source g0/1
Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to 10.20.2.1, timeout is 2 seconds:
Packet sent with a source address of 10.20.0.1
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/2 ms
```

Ping thất bại in `.....` và `Success rate is 0 percent (0/5)`. Khi đó, kiểm tra theo thứ tự trong Bảng quyết định ở Mục 4.

### 2.4. Mô phỏng ping từ HN-NV tới DN-NV

Chọn tình huống rồi bấm Tiếp theo để xem gói thử, gói trả lời đi qua hai router và nơi gói bị hủy khi thiếu tuyến.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt 2.1 (phân loại mạng), 2.2 (viết lệnh ip route), 2.3 (đọc bảng để dự đoán ping).

### 3.1. Phân loại mạng nhìn từ R-02
Tóm tắt: Áp dụng mục 2.1: mạng có cổng thì tự biết, mạng ở xa thì phải cấu hình.

Yêu cầu bài toán: `R-02` có `g0/0` (WAN), `g0/1` (DN-NV), `g0/2` (DN-WIFI). Phân loại năm mạng của Sao Biển theo góc nhìn của `R-02`.

| Mạng | Loại với `R-02` | `R-02` biết đường nhờ |
|---|---|---|
| DN-NV, DN-WIFI, WAN | Kết nối trực tiếp | Dòng C, tự có |
| HN-NV, HN-SRV | Từ xa | Tuyến tĩnh do Minh gõ |

### 3.2. Tuyến về trên R-02
Tóm tắt: Áp dụng mục 2.2: R-02 cần tuyến tới hai mạng Hà Nội, next hop là R-01.

Yêu cầu bài toán: Viết lệnh để `R-02` tới HN-NV `10.20.0.0/23` và HN-SRV `10.20.2.192/27`. Next hop là `10.20.2.225`, cổng `g0/0` của `R-01`.

<!-- static title="Hai tuyến tĩnh trên R-02" -->
```text
ip route 10.20.0.0 255.255.254.0 10.20.2.225
ip route 10.20.2.192 255.255.255.224 10.20.2.225
```

### 3.3. R-02 có tới được loopback của R-01?
Tóm tắt: Áp dụng mục 2.3: đọc bảng để biết gói có tuyến hay bị hủy.

Yêu cầu bài toán: `R-01` vừa tạo loopback `10.20.3.1/24`. Đọc bảng minh họa của `R-02` và dự đoán gói tới `10.20.3.1`.

<!-- static title="Các dòng C và S trong bảng minh họa của R-02" -->
```text
S        10.20.0.0/23 [1/0] via 10.20.2.225
C        10.20.2.0/25 is directly connected, GigabitEthernet0/1
C        10.20.2.128/26 is directly connected, GigabitEthernet0/2
S        10.20.2.192/27 [1/0] via 10.20.2.225
C        10.20.2.224/30 is directly connected, GigabitEthernet0/0
```

| Câu hỏi | Trả lời |
|---|---|
| Gói từ `R-02` tới `10.20.3.1` | Không dòng nào khớp, bị hủy; ping không thành công |
| Cách sửa | Thêm trên `R-02` tuyến tới `10.20.3.0/24` qua `10.20.2.225` |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: chỉ thêm tuyến đi ở R-01, quên tuyến về ở R-02

**Tình huống:** Minh gõ hai lệnh `ip route` trên `R-01`, không gõ gì trên `R-02`, rồi chạy `ping 10.20.2.1 source g0/1` và nhận `.....`.

**Chạy thử:** lần theo một gói thử.

| Bước | Router tra IP | Kết quả |
|---|---|---|
| 1 | `R-01` tra `10.20.2.1` | Khớp S `10.20.2.0/25`, gửi tới `10.20.2.226` |
| 2 | `R-02` nhận, `10.20.2.1` là địa chỉ của nó | Tạo gói trả lời tới `10.20.0.1` |
| 3 | `R-02` tra `10.20.0.1` | Không tuyến nào khớp, hủy gói trả lời |
| 4 | `R-01` chờ 2 giây | In một dấu `.` |

**Vì sao:** theo mục 2.2, gói trả lời cần tuyến về; với `R-02`, HN-NV là mạng từ xa nên phải được cấu hình.

**Cách sửa:** gõ hai lệnh ở mục 3.2 trên `R-02`, ping lại với `source g0/1`, kết quả `!!!!!`.

### Bảng quyết định

Khi ping thất bại, kiểm tra `show ip route` trên từng router theo thứ tự:

| Dấu hiệu | Nguyên nhân thường gặp | Cách sửa |
|---|---|---|
| Thiếu dòng C của một cổng | Cổng chưa `no shutdown` hoặc chưa cắm cáp | Bật cổng, kiểm tra cáp |
| Dòng C sai dải, ví dụ `/24` thay cho `/23` | Sai địa chỉ hoặc mask | Gõ lại `ip address` |
| Thiếu dòng S tới mạng từ xa | Thiếu tuyến đi | `ip route` trên router gửi |
| Có dòng S, ping có `source` vẫn `.....` | Thiếu tuyến về | `ip route` trên router bên kia |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Mô tả cho tôi một sự cố ping giữa hai router để tôi tự tìm nguyên nhân; chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói chỉ cần tuyến trên `R-01` là ping thông, xem bước 3 trong bảng ở Mục 4.

**Câu 1.** Với `R-01`, mạng DN-WIFI `10.20.2.128/26` thuộc loại nào và `R-01` biết đường tới đó nhờ đâu?
- A. Kết nối trực tiếp, vì cùng bắt đầu bằng `10.20.2`
- B. Kết nối trực tiếp, nhờ dòng L của cổng `g0/0`
- C. Mạng từ xa, router tự học khi bật nguồn
- D. Mạng từ xa, nhờ tuyến tĩnh qua next hop `10.20.2.226`

**Câu 2.** Kết quả ping in `!!!!!` và `Success rate is 100 percent (5/5)`. Điều này cho biết gì?
- A. Năm gói thử đều hết thời gian chờ
- B. Cả năm gói thử đều nhận được gói trả lời
- C. Router đã tự thêm tuyến tĩnh hai chiều
- D. Cổng nguồn vừa được bật lại

Tài liệu tham khảo
- RFC 792, Internet Control Message Protocol: https://www.rfc-editor.org/rfc/rfc792
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics

Tự học thêm: thử thêm tuyến tới `10.20.3.0/24` trên `R-02` rồi ping `10.20.3.1` trong Packet Tracer.
