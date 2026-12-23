# Nguyên lý định tuyến và bảng định tuyến

## 1. Bài toán: gói tin đi Đà Nẵng biến mất

*Hình 1.1: R-01 chuyển gói tới HN-SRV ra cổng g0/2 và hủy gói tới DN-NV*

Minh vừa gán địa chỉ cho ba cổng của `R-01`. Máy nhân viên Hà Nội đã mở được máy chủ ở HN-SRV, nhưng gửi báo giá cho DN-NV ở Đà Nẵng thì không có phản hồi.

Chị Hạnh nêu hai rủi ro nếu đoán mò: thay cáp, khởi động lại router mất cả buổi mà lỗi vẫn còn; Đà Nẵng không nhận được báo giá đúng hạn.

Minh cần hiểu router dựa vào đâu để quyết định gói tin đi đâu.

## 2. Khái niệm và cơ chế

### 2.1. Hành vi đọc: tra bảng theo IP đích

Router (bộ định tuyến) có hai hành vi: đọc bảng định tuyến để chuyển gói tin, và viết, tức xây dựng bảng đó.

- **Routing table** (bảng định tuyến): danh sách các tuyến; mỗi tuyến ghi một mạng đích và cách đi tới mạng đó.
- **Forwarding** (chuyển tiếp): IP đích thuộc mạng của một tuyến, router gửi gói ra cổng ghi trong tuyến.
- **Drop** (hủy): không tuyến nào chứa IP đích, router bỏ gói tin.

| Bước | Router làm gì |
|---|---|
| 1 | Nhận gói tin, đọc địa chỉ IP đích |
| 2 | So IP đích với dải địa chỉ của từng tuyến |
| 3 | Có tuyến khớp thì chuyển ra cổng của tuyến; không có thì hủy |

IP đích phải nằm giữa địa chỉ mạng và broadcast của tuyến; giống vài octet đầu là chưa đủ. Nếu một gói khớp nhiều tuyến, router chọn tuyến khớp dài nhất; phần này học sau.

### 2.2. Hành vi viết: bảng định tuyến nằm trên RAM

Hành vi viết là xây dựng bảng: thêm tuyến khi router biết thêm một mạng, bỏ tuyến khi mạng đó không còn tới được.

- **Một tuyến** đọc là: "muốn tới mạng `10.20.2.192/27` thì gửi ra cổng `g0/2`".
- **RAM** (bộ nhớ tạm): bảng định tuyến nằm trên RAM, mất điện thì bảng bị xóa trắng.
- **Xây lại**: khi bật lại, router đọc cấu hình đã lưu và các cổng đang hoạt động để viết lại bảng từ đầu.

### 2.3. Bảng của R-01 sau khi cấu hình địa chỉ

Lệnh `show ip route` in bảng định tuyến. Ngay sau khi ba cổng có địa chỉ và đã bật, bảng của `R-01` chỉ có các mạng nối thẳng vào cổng của nó (kết quả minh họa theo định dạng Cisco IOS):

<!-- static title="Bảng định tuyến minh họa của R-01 sau khi gán địa chỉ" -->
```text
R-01#show ip route
Codes: L - local, C - connected, S - static

      10.0.0.0/8 is variably subnetted, 6 subnets, 4 masks
C        10.20.0.0/23 is directly connected, GigabitEthernet0/1
L        10.20.0.1/32 is directly connected, GigabitEthernet0/1
C        10.20.2.192/27 is directly connected, GigabitEthernet0/2
L        10.20.2.193/32 is directly connected, GigabitEthernet0/2
C        10.20.2.224/30 is directly connected, GigabitEthernet0/0
L        10.20.2.225/32 is directly connected, GigabitEthernet0/0
```

- **C** (connected): mạng gắn với một cổng đang bật, ví dụ HN-NV `10.20.0.0/23` ở `GigabitEthernet0/1` (`g0/1`).
- **L** (local): chính địa chỉ của cổng, ghi `/32` vì chỉ một địa chỉ; gói tới đây là gửi cho router.
- **Không có dòng nào** cho DN-NV `10.20.2.0/25` hay DN-WIFI `10.20.2.128/26`: gói tới Đà Nẵng bị hủy.

### 2.4. Mô phỏng R-01 tra bảng định tuyến

Chọn tình huống rồi bấm Tiếp theo để xem `R-01` so IP đích với từng tuyến, rồi chuyển gói ra cổng hay hủy.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt 2.1 (tra bảng theo IP đích), 2.2 (bảng trên RAM), 2.3 (đọc bảng của `R-02`).

### 3.1. Ba gói tin đi vào R-01
Tóm tắt: Áp dụng mục 2.1: so IP đích với dải của từng tuyến để chọn cổng hoặc hủy.

Yêu cầu bài toán: Bảng của `R-01` có ba tuyến C: `10.20.0.0/23` ra `g0/1`, `10.20.2.192/27` ra `g0/2`, `10.20.2.224/30` ra `g0/0`. Xử lý ba gói có IP đích dưới đây.

| IP đích | Tuyến khớp | Kết quả |
|---|---|---|
| `10.20.1.50` | `10.20.0.0/23` (dải `.0.0` đến `.1.255`) | Ra `g0/1` |
| `10.20.2.200` | `10.20.2.192/27` (dải `.192` đến `.223`) | Ra `g0/2` |
| `10.20.3.5` | Không có, chưa mạng nào dùng `10.20.3.x` | Hủy |

### 3.2. Bảng của R-01 qua một lần mất điện
Tóm tắt: Áp dụng mục 2.2: bảng nằm trên RAM, mất điện bị xóa, bật lại thì xây lại.

Yêu cầu bài toán: Phòng máy Hà Nội mất điện 10 phút rồi có điện lại. Cho biết bảng của `R-01` ở ba thời điểm.

| Thời điểm | Bảng định tuyến của `R-01` |
|---|---|
| Đang chạy | Ba tuyến C và ba dòng L của ba cổng |
| Mất điện | Không còn gì, RAM bị xóa |
| Bật lại, ba cổng lên | Router viết lại sáu dòng đó từ cấu hình đã lưu |

### 3.3. Đọc bảng của R-02
Tóm tắt: Áp dụng mục 2.3: dòng C, dòng L cho biết R-02 tự biết những mạng nào.

Yêu cầu bài toán: `R-02` ở Đà Nẵng đã gán địa chỉ cho ba cổng. Đọc các dòng C trong bảng minh họa dưới đây và cho biết gói tới `10.20.0.10` (máy HN-NV) đi đâu.

<!-- static title="Các dòng C trong bảng minh họa của R-02" -->
```text
C        10.20.2.0/25 is directly connected, GigabitEthernet0/1
C        10.20.2.128/26 is directly connected, GigabitEthernet0/2
C        10.20.2.224/30 is directly connected, GigabitEthernet0/0
```

| Câu hỏi | Trả lời |
|---|---|
| `R-02` biết mấy mạng? | Ba: DN-NV, DN-WIFI, WAN |
| Gói tới `10.20.0.10` | Không khớp tuyến nào, bị hủy |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: thấy vài octet đầu giống nhau thì nghĩ là khớp tuyến

**Tình huống:** Minh thấy bảng `R-01` có `10.20.2.192/27` và `10.20.2.224/30`, đều bắt đầu bằng `10.20.2`, nên kết luận gói tới `10.20.2.10` (DN-NV) sẽ đi được.

**Chạy thử:** so `10.20.2.10` với dải của từng tuyến.

| Tuyến | Dải địa chỉ | `10.20.2.10` nằm trong? |
|---|---|---|
| `10.20.0.0/23` | `10.20.0.0` đến `10.20.1.255` | Không |
| `10.20.2.192/27` | `10.20.2.192` đến `10.20.2.223` | Không |
| `10.20.2.224/30` | `10.20.2.224` đến `10.20.2.227` | Không |

**Vì sao:** theo mục 2.1, router so IP đích với cả dải của mạng do prefix xác định, không so vài octet đầu.

**Cách sửa:** viết dải của từng tuyến như bảng trên rồi mới kết luận. Muốn tới DN-NV, `R-01` cần thêm tuyến tới `10.20.2.0/25`, học ở Lesson 04.

### Bảng quyết định

| Câu hỏi | Trả lời |
|---|---|
| IP đích nằm trong dải của một tuyến? | Chuyển ra cổng ghi trong tuyến |
| Không tuyến nào chứa IP đích? | Hủy gói |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi một bảng định tuyến ba dòng và năm IP đích để tôi tự tra; chỉ chấm sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói `10.20.2.10` khớp `10.20.2.192/27`, đối chiếu bảng ở Mục 4: dải tuyến này là `.192` đến `.223`.

**Câu 1.** Bảng của `R-01` như mục 2.3. Gói có IP đích `10.20.2.220` đi đâu?
- A. Bị hủy, vì không tuyến nào kết thúc ở `.220`
- B. Ra cổng `g0/2`, vì khớp tuyến `10.20.2.192/27`
- C. Ra cổng `g0/0`, vì gần tuyến `10.20.2.224/30` nhất
- D. Ra cổng `g0/1`, vì khớp tuyến `10.20.0.0/23`

**Câu 2.** `R-01` đang chạy thì mất điện rồi bật lại. Nhận định nào đúng về bảng định tuyến?
- A. Bảng giữ nguyên vì được lưu cùng chỗ với cấu hình
- B. Bảng bị xóa, quản trị viên phải gõ lại từng dòng C
- C. Bảng nằm trên RAM nên bị xóa, router xây lại khi khởi động
- D. Bảng chỉ mất dòng L, các dòng C vẫn còn

Tài liệu tham khảo
- RFC 1812, Requirements for IP Version 4 Routers: https://www.rfc-editor.org/rfc/rfc1812
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics

Tự học thêm: cách thêm tuyến tới mạng của router khác học ở Lesson 04.
