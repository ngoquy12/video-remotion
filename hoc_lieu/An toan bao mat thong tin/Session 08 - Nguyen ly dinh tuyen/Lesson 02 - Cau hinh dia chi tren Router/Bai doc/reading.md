# Cấu hình địa chỉ trên Router

## 1. Bài toán: R-01 mới lắp chưa có địa chỉ

*Hình 1.1: Sáu cổng của R-01, R-02 cần địa chỉ và bốn dấu nhắc khi cấu hình một cổng*

Kế hoạch địa chỉ đã chốt. Chị Hạnh giao Minh đặt địa chỉ cho ba cổng của `R-01`; máy HN-NV đã khai default gateway `10.20.0.1`, địa chỉ của cổng `g0/1`.

Minh gặp hai sự cố. Gõ `configure terminal` ngay ở dấu nhắc `Router>` thì router báo lỗi, mất thời gian dò. Gán địa chỉ xong nhưng quên bật cổng, cả phòng HN-NV không tới được gateway nên không truy cập ra ngoài được.

Minh cần biết các chế độ dòng lệnh, lệnh gán địa chỉ và cách kiểm tra cổng đã bật.

## 2. Khái niệm và cơ chế

### 2.1. Các chế độ dòng lệnh và dấu nhắc

Router Cisco chạy hệ điều hành Cisco IOS, quản trị qua CLI (command-line interface, giao diện dòng lệnh). Mỗi chế độ có dấu nhắc riêng; router chưa đặt tên hiện tên mặc định `Router`.

| Chế độ | Dấu nhắc | Vào bằng | Dùng để |
|---|---|---|---|
| User EXEC (chế độ người dùng) | `R-01>` | Đăng nhập | Xem vài thông tin cơ bản |
| Privileged EXEC (chế độ đặc quyền) | `R-01#` | `enable` | Xem đầy đủ trạng thái, đi tiếp vào cấu hình |
| Global configuration (cấu hình chung) | `R-01(config)#` | `configure terminal` | Đổi cấu hình của cả router |
| Interface configuration (cấu hình cổng) | `R-01(config-if)#` | `interface g0/1` | Cấu hình riêng một cổng |

- **Đi theo thứ tự**: muốn cấu hình cổng phải qua đủ bốn dấu nhắc; `configure terminal` chỉ có ở chế độ đặc quyền.
- **`exit`** lùi về chế độ ngay trước.
- **Lệnh viết tắt**: IOS nhận phần đầu lệnh nếu không trùng lệnh khác, như `conf t`, `int g0/1`, `no sh`, `ip add`. Bài này viết đủ.

### 2.2. Đặt tên router và gán địa chỉ từng cổng

Ví dụ R1, R2 dùng bảng chữa bài `192.168.48.0/21` của Lesson 01.

<!-- static title="Cấu hình R1: tên và ba cổng" -->
```text
enable
configure terminal
hostname R1
interface g0/0
no shutdown
ip address 192.168.53.65 255.255.255.252
exit
interface g0/1
no shutdown
ip address 192.168.48.1 255.255.254.0
exit
interface g0/2
no shutdown
ip address 192.168.50.1 255.255.254.0
exit
```

<!-- static title="Cấu hình R2: tên và ba cổng" -->
```text
enable
configure terminal
hostname R2
interface g0/0
no shutdown
ip address 192.168.53.66 255.255.255.252
exit
interface g0/1
no shutdown
ip address 192.168.52.1 255.255.255.0
exit
interface g0/2
no shutdown
ip address 192.168.53.1 255.255.255.192
exit
```

- **`hostname R1`**: đặt tên router; dấu nhắc đổi ngay thành `R1(config)#`.
- **`interface g0/0`**: chọn cổng GigabitEthernet0/0; dấu nhắc thành `R1(config-if)#`.
- **`no shutdown`**: bật cổng; cổng router Cisco mặc định đang tắt.
- **`ip address <địa chỉ> <mask>`**: gán địa chỉ, mask viết dạng thập phân.
- **`exit`**: về cấu hình chung để chọn cổng tiếp theo. Trong một cổng, gõ `no shutdown` trước hay sau `ip address` đều cho cùng kết quả.

### 2.3. Kiểm tra cổng bằng show ip interface brief

Lệnh `show ip interface brief` gõ ở chế độ đặc quyền, in mỗi cổng một dòng. Dưới đây là R1 khi cả R1 và R2 đã cấu hình xong.

<!-- static title="R1: kết quả minh họa theo định dạng Cisco IOS" -->
```text
R1#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.53.65   YES manual up                    up
GigabitEthernet0/1     192.168.48.1    YES manual up                    up
GigabitEthernet0/2     192.168.50.1    YES manual up                    up
```

- **IP-Address**: địa chỉ đã gán; cổng chưa gán ghi `unassigned`. **Method** `manual` nghĩa là gán bằng lệnh.
- **Status**: trạng thái tầng vật lý của cổng. **Protocol**: trạng thái tầng liên kết dữ liệu.

| Status / Protocol | Ý nghĩa | Việc cần làm |
|---|---|---|
| up / up | Cổng hoạt động | Không |
| administratively down / down | Cổng đang tắt bằng lệnh | Gõ `no shutdown` |
| down / down | Đã bật nhưng không có tín hiệu | Kiểm tra cáp và thiết bị đầu kia |

### 2.4. Mô phỏng gõ lệnh trên R-01

Chọn tình huống rồi bấm Tiếp theo để gõ từng lệnh, xem dấu nhắc đổi từ `Router>` tới `R-01(config-if)#` và trạng thái cổng `g0/1` thay đổi sau mỗi lệnh, kể cả khi quên `no shutdown` hoặc gõ sai chế độ.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ trên router Sao Biển: 3.1 áp dụng mục 2.1 (dấu nhắc), 3.2 áp dụng mục 2.2 (gán địa chỉ), 3.3 áp dụng mục 2.3 (kiểm tra cổng).

### 3.1. Từ dấu nhắc đầu tiên tới cổng g0/1
Tóm tắt: Áp dụng mục 2.1: mỗi lệnh đưa sang một chế độ, dấu nhắc cho biết đang ở đâu.

Yêu cầu bài toán: Router mới ở dấu nhắc `Router>`. Ghi dấu nhắc sau mỗi lệnh để đặt tên `R-01` rồi vào cấu hình cổng `g0/1`.

<!-- static title="Dấu nhắc sau mỗi lệnh trên R-01" -->
```text
Lệnh gõ                Dấu nhắc sau lệnh
(bắt đầu)              Router>
enable                 Router#
configure terminal     Router(config)#
hostname R-01          R-01(config)#
interface g0/1         R-01(config-if)#
exit                   R-01(config)#
exit                   R-01#
```

### 3.2. Cấu hình ba cổng của R-01
Tóm tắt: Áp dụng mục 2.2: mỗi cổng một nhóm interface, no shutdown, ip address, exit.

Yêu cầu bài toán: Viết đủ lệnh cho `R-01`: `g0/0` nối WAN `/30`, `g0/1` nối HN-NV `/23`, `g0/2` nối HN-SRV `/27`, mỗi cổng lấy địa chỉ trong kế hoạch.

<!-- static title="Cấu hình R-01 theo kế hoạch 10.20.0.0/22" -->
```text
enable
configure terminal
hostname R-01
interface g0/0
no shutdown
ip address 10.20.2.225 255.255.255.252
exit
interface g0/1
no shutdown
ip address 10.20.0.1 255.255.254.0
exit
interface g0/2
no shutdown
ip address 10.20.2.193 255.255.255.224
exit
```

`R-02` làm giống hệt, chỉ khác tên và ba dòng địa chỉ:

<!-- static title="Phần khác nhau khi cấu hình R-02" -->
```text
hostname R-02
interface g0/0   ip address 10.20.2.226 255.255.255.252   (WAN)
interface g0/1   ip address 10.20.2.1 255.255.255.128     (DN-NV)
interface g0/2   ip address 10.20.2.129 255.255.255.192   (DN-WIFI)
```

### 3.3. Đọc kết quả khi R-02 chưa cấu hình
Tóm tắt: Áp dụng mục 2.3: cổng WAN down / down vì đầu bên kia chưa bật.

Yêu cầu bài toán: `R-01` đã cấu hình xong, `R-02` chưa. Đọc kết quả và cho biết cổng nào chưa hoạt động, vì sao.

<!-- static title="R-01: kết quả minh họa theo định dạng Cisco IOS" -->
```text
R-01#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     10.20.2.225     YES manual down                  down
GigabitEthernet0/1     10.20.0.1       YES manual up                    up
GigabitEthernet0/2     10.20.2.193     YES manual up                    up
```

Cổng `g0/0` đã có địa chỉ và đã bật, nhưng đầu bên kia trên `R-02` còn tắt nên không có tín hiệu. Cấu hình `R-02` xong, dòng này thành up / up.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp 1: quên no shutdown

**Tình huống:** Minh gõ `interface g0/1`, `ip address 10.20.0.1 255.255.254.0`, `exit` trên `R-01`, bỏ qua `no shutdown`.

**Chạy thử:** dòng của `g0/1` trong `show ip interface brief` (minh họa).

| Bước | IP-Address | Status / Protocol |
|---|---|---|
| Trước khi cấu hình | `unassigned` | administratively down / down |
| Sau `ip address`, `exit` | `10.20.0.1` | administratively down / down |
| Thêm `no shutdown` | `10.20.0.1` | up / up |

**Vì sao:** theo mục 2.2, cổng router Cisco mặc định tắt; `ip address` chỉ gán địa chỉ, không bật cổng.

**Cách sửa:** vào lại cổng, gõ `no shutdown`; mỗi lần cấu hình xong một router, chạy `show ip interface brief` để chắc mọi cổng đang dùng là up / up.

### Lỗi thường gặp 2: gõ lệnh cấu hình ở chế độ người dùng

**Tình huống:** router vừa khởi động, ở `Router>` Minh gõ ngay `configure terminal`.

**Chạy thử:** kết quả minh họa theo định dạng Cisco IOS.

<!-- static title="Router từ chối lệnh ở chế độ người dùng (minh họa)" -->
```text
Router>configure terminal
       ^
% Invalid input detected at '^' marker.
```

| Dấu nhắc | Lệnh | Kết quả |
|---|---|---|
| `Router>` | `configure terminal` | Bị từ chối |
| `Router>` | `enable` | Sang `Router#` |
| `Router#` | `configure terminal` | Được nhận |

**Vì sao:** theo mục 2.1, `configure terminal` chỉ có ở chế độ đặc quyền.

**Cách sửa:** gõ `enable` trước; nhìn dấu nhắc trước mỗi lệnh cấu hình.

### Bảng quyết định

| Muốn làm | Ở dấu nhắc | Lệnh |
|---|---|---|
| Vào cấu hình chung | `R-01>` | `enable`, `configure terminal` |
| Đổi tên router | `R-01(config)#` | `hostname` |
| Chọn cổng | `R-01(config)#` | `interface g0/1` |
| Gán địa chỉ, bật cổng | `R-01(config-if)#` | `ip address`, `no shutdown` |
| Xem cổng đã bật chưa | `R-01#` | `show ip interface brief` |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Đưa tôi từng dấu nhắc router Cisco, hỏi lệnh tiếp theo để gán địa chỉ một cổng; chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói gõ `ip address` là cổng tự bật, đối chiếu bảng Lỗi 1 ở Mục 4: cổng vẫn administratively down.

**Câu 1.** Minh đang ở `R-01(config-if)#` sau lệnh `interface g0/2` (HN-SRV `10.20.2.192/27`). Dòng nào gán đúng địa chỉ cho cổng?
- A. `ip address 10.20.2.192 255.255.255.224`
- B. `ip address 10.20.2.193 255.255.255.192`
- C. `ip address 10.20.2.193/27`
- D. `ip address 10.20.2.193 255.255.255.224`

**Câu 2.** Trên `R-02`, cổng `g0/1` có địa chỉ `10.20.2.1` nhưng Status là administratively down. Minh cần làm gì?
- A. Gõ lại `ip address 10.20.2.1 255.255.255.128`
- B. Vào `interface g0/1` rồi gõ `no shutdown`
- C. Kiểm tra cáp nối `R-01` với `R-02`
- D. Gõ `hostname R-02` lần nữa

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: router dùng các mạng vừa gán để chuyển gói tin ra sao, học ở Lesson 03.
