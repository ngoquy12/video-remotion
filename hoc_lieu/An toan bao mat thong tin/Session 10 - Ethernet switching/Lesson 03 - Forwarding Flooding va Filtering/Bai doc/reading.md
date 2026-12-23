# Forwarding, Flooding và Filtering

## 1. Bài toán: PC-07 nhìn thấy frame không phải của nó

*Hình 1.1: Ba cách SW-01 xử lý một frame: gửi đúng một cổng, gửi tràn ra mọi cổng trừ cổng vào, hoặc không gửi đi đâu*

Sao Biển vừa lắp thêm `PC-05` đến `PC-08` vào cổng Fa0/5 đến Fa0/8 của `SW-01`. Được chị Hạnh cho phép, Minh bật Wireshark trên `PC-07` và thấy cả frame không gửi cho `PC-07`.

Minh lo hai điều: máy lạ cắm vào cổng trống cũng nhận bản sao dữ liệu, và frame thừa chiếm đường truyền cả văn phòng.

Để biết khi nào frame ra mọi cổng là bình thường, Minh cần nắm ba hành vi của switch: forwarding, flooding và filtering.

## 2. Khái niệm và cơ chế

### 2.1. Forwarding: gửi đúng một cổng

Với mỗi frame đi vào, switch học MAC nguồn cùng cổng vào vào bảng MAC (bảng CAM), rồi tra MAC đích để quyết định. Bảng MAC của `SW-01` lúc 9 giờ:

| Địa chỉ MAC | Cổng | Thiết bị |
|---|---|---|
| `AA:00:00:00:00:05` | Fa0/5 | `PC-05` |
| `AA:00:00:00:00:06` | Fa0/6 | `PC-06` |
| `AA:00:00:00:00:50` | Fa0/12 | `PRN-01` |
| `AA:00:00:00:00:09` | Gi0/1 | `PC-09`, sau `SW-02` |
| `AA:00:00:00:00:11` | Gi0/1 | `PC-11`, sau `SW-02` |

- **Unicast** (đơn hướng): MAC đích là địa chỉ của đúng một thiết bị.
- **Forwarding** (chuyển tiếp): MAC đích có trong bảng, ở cổng khác cổng vào; switch chỉ gửi ra đúng cổng đó.
- **Cổng uplink** Gi0/1 nối sang `SW-02` nên mang nhiều MAC.

### 2.2. Flooding: gửi tràn khi chưa biết đích

**Flooding** (làm tràn, gửi tràn) là gửi frame ra mọi cổng đang hoạt động, trừ cổng vào, trong ba trường hợp:

| MAC đích | Ví dụ | Vì sao gửi tràn |
|---|---|---|
| Unicast chưa có trong bảng | `AA:00:00:00:00:08` | Chưa biết máy đích ở cổng nào |
| Broadcast | `FF:FF:FF:FF:FF:FF` | Gửi cho mọi máy trong LAN |
| Multicast | `01:00:5E:00:00:FB` | Gửi cho một nhóm máy |

- **Broadcast** (quảng bá) và **multicast** (đa hướng): ở cơ chế cơ bản, switch không tra bảng mà gửi tràn (lọc multicast là tính năng riêng, học sau).
- **Card mạng** so MAC đích với MAC của mình, không khớp thì bỏ frame. Wireshark đặt card ở chế độ nhận mọi frame (promiscuous mode) nên vẫn thấy: frame gửi tràn không còn kín.

### 2.3. Filtering: không gửi khi đích ở chính cổng vào

**Filtering** (lọc): MAC đích có trong bảng và trùng cổng vào. Máy đích ở phía cổng vào đã nhận frame từ phía đó, nên switch bỏ frame.

| Frame vào Gi0/1 | Tra bảng | Quyết định |
|---|---|---|
| Từ `PC-09` gửi `PC-11` | `AA:00:00:00:00:11` ở Gi0/1 | Filtering, không gửi |
| Từ `PC-09` gửi `PRN-01` | `AA:00:00:00:00:50` ở Fa0/12 | Forwarding ra Fa0/12 |

- **Học vẫn diễn ra** cả khi frame bị lọc: MAC nguồn vẫn được ghi hoặc làm mới.

### 2.4. Mô phỏng ba hành vi của SW-01

Chọn loại frame (unicast đã biết, unicast chưa biết, broadcast, đích cùng cổng vào) rồi bấm Tiếp theo để xem `SW-01` học, tra bảng và chọn cổng ra.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt ba ý của Mục 2: forwarding (2.1), flooding (2.2), filtering (2.3).

### 3.1. In tài liệu từ PC-05
Tóm tắt: Áp dụng mục 2.1: MAC đích có trong bảng nên frame chỉ ra Fa0/12.

Yêu cầu bài toán: `PC-05` ở Fa0/5 gửi lệnh in tới `PRN-01`; bảng có `AA:00:00:00:00:50` ở Fa0/12. Xác định cổng ra.

| Bước | Kết quả |
|---|---|
| Học MAC nguồn `...:05` | Đã có ở Fa0/5, làm mới |
| Tra MAC đích `...:50` | Fa0/12, khác cổng vào: forwarding |

Chỉ `PRN-01` nhận frame; `PC-07` không thấy lệnh in này.

### 3.2. Hai frame PC-07 nhìn thấy
Tóm tắt: Áp dụng mục 2.2: unicast chưa biết và broadcast đều được gửi tràn.

Yêu cầu bài toán: `PC-08` chưa gửi frame nào nên bảng chưa có `AA:00:00:00:00:08`. Giải thích hai frame Minh thấy trên `PC-07`.

| Frame | MAC đích | Hành vi | Cổng ra |
|---|---|---|---|
| `PC-06` gửi `PC-08` | `...:08`, chưa có | Flooding | Mọi cổng trừ Fa0/6 |
| `PC-05` hỏi MAC của `192.168.10.1` | `FF:FF:FF:FF:FF:FF` | Flooding | Mọi cổng trừ Fa0/5 |

Frame thứ hai là ARP (giao thức hỏi MAC từ địa chỉ IP). Card mạng `PC-07` bỏ frame thứ nhất nhưng Wireshark vẫn ghi lại; cả hai đều bình thường.

### 3.3. Frame quay về từ SW-02
Tóm tắt: Áp dụng mục 2.3: MAC đích ở chính cổng vào Gi0/1 nên frame bị lọc.

Yêu cầu bài toán: Minh vừa cắm lại cáp của `PC-11` trên `SW-02`; cổng mất kết nối nên `SW-02` xóa dòng của `PC-11`, còn `SW-01` vẫn giữ `AA:00:00:00:00:11` ở Gi0/1. `SW-02` gửi tràn frame từ `PC-09` tới `PC-11`, một bản vào Gi0/1 của `SW-01`. `SW-01` làm gì?

| Bước | Kết quả |
|---|---|
| Học MAC nguồn `...:09` | Đã có ở Gi0/1, làm mới |
| Tra MAC đích `...:11` | Gi0/1, trùng cổng vào: filtering |

`PC-11` đã nhận frame từ `SW-02`; phía `SW-01` không máy nào nhận bản sao.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: nghĩ switch học cả MAC đích khi gửi tràn

**Tình huống:** thấy frame `PC-06` gửi `PC-08` bị gửi tràn, Minh ghi "từ giờ `SW-01` đã biết `PC-08` ở Fa0/8".

**Chạy thử:** `PC-08` đang tắt, `PC-06` gửi hai lần, rồi `PC-08` bật lên và trả lời.

| Frame | Dòng của `AA:00:00:00:00:08` | Hành vi |
|---|---|---|
| 1. `PC-06` gửi `PC-08` | Chưa có | Flooding |
| 2. `PC-06` gửi lại | Vẫn chưa có | Flooding |
| 3. `PC-08` gửi `PC-06` | Học: Fa0/8 | Forwarding ra Fa0/6 |
| 4. `PC-06` gửi `PC-08` | Fa0/8 | Forwarding ra Fa0/8 |

**Vì sao:** theo mục 2.1, switch chỉ học từ MAC nguồn; gửi tràn không cho biết máy đích ở đâu. Chỉ khi `PC-08` tự gửi (frame 3) bảng mới có dòng của nó.

**Cách sửa:** muốn biết switch đã học một máy chưa, kiểm tra máy đó đã gửi frame vào switch chưa.

### Bảng quyết định

| MAC đích của frame | Tra bảng MAC | Hành vi | Cổng ra |
|---|---|---|---|
| Broadcast `FF:FF:FF:FF:FF:FF` | Không tra | Flooding | Mọi cổng trừ cổng vào |
| Multicast | Không tra (cơ chế cơ bản) | Flooding | Mọi cổng trừ cổng vào |
| Unicast | Không có | Flooding | Mọi cổng trừ cổng vào |
| Unicast | Có, khác cổng vào | Forwarding | Đúng một cổng |
| Unicast | Có, trùng cổng vào | Filtering | Không cổng nào |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 5 frame khác MAC đích và cổng vào, hỏi tôi switch forwarding, flooding hay filtering; chỉ nhận xét sau khi tôi trả lời."
- Kiểm chứng: nếu AI nói switch học MAC đích, đối chiếu bảng ở Mục 4: dòng của `PC-08` chỉ có từ frame 3.

**Câu 1.** Frame từ `PC-06` (Fa0/6) có MAC đích `AA:00:00:00:00:10`, bảng ghi địa chỉ này ở Fa0/10. Switch làm gì?
- A. Gửi tràn, trừ Fa0/6
- B. Chỉ gửi ra Fa0/10
- C. Bỏ frame vì đích đã có trong bảng
- D. Gửi ra Fa0/10 và Fa0/6

**Câu 2.** Frame đi vào Fa0/12 có MAC đích `FF:FF:FF:FF:FF:FF`. Frame ra những cổng nào?
- A. Chỉ Fa0/24 của router
- B. Không cổng nào, vì bảng không có broadcast
- C. Mọi cổng đang hoạt động trừ Fa0/12
- D. Mọi cổng kể cả Fa0/12

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: trên máy được phép, lọc Wireshark `eth.dst == ff:ff:ff:ff:ff:ff` và đếm frame broadcast trong một phút.
