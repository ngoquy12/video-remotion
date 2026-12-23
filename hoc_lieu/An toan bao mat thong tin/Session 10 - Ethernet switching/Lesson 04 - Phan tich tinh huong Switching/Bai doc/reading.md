# Phân tích tình huống Switching

## 1. Bài toán: hai MAC trên cùng một cổng Gi0/1

*Hình 1.1: SW-01 và SW-02 nối nhau qua cổng uplink Gi0/1; mỗi switch có bảng MAC riêng và ghi cổng của chính nó*

Switch phòng họp `SW-02` nối với `SW-01` qua cổng uplink Gi0/1 của cả hai. Thấy bảng MAC của `SW-01` ghi `PC-09` và `PC-11` cùng ở Gi0/1, Minh định báo "có máy giả mạo".

Đọc sai bảng MAC gây hai hậu quả: báo động nhầm làm mất thời gian, và rút nhầm cáp của máy đang chạy khi xử lý sự cố.

Chị Hạnh giao Minh lần theo từng frame qua hai switch để biết mỗi dòng từ đâu ra.

## 2. Khái niệm và cơ chế

### 2.1. Lần theo một frame qua hai switch

Mỗi switch xử lý frame độc lập với bảng MAC riêng, theo bốn bước: cổng vào, học MAC nguồn, tra MAC đích, chọn forwarding, flooding hay filtering. Qua hai switch thì lặp hai lần.

| Máy | MAC | Cổng |
|---|---|---|
| `PC-01` | `AA:00:00:00:00:01` | Fa0/1 của `SW-01` |
| `SRV-01` | `AA:00:00:00:00:10` | Fa0/10 của `SW-01` |
| `PC-09` | `AA:00:00:00:00:09` | Fa0/1 của `SW-02` |
| `PC-11` | `AA:00:00:00:00:11` | Fa0/3 của `SW-02` |

Sau cúp điện, hai switch khởi động lại, bảng trống. Hai frame đầu:

| Frame | Switch | Cổng vào | Học | MAC đích | Cổng ra |
|---|---|---|---|---|---|
| 1. `PC-01` gửi `PC-09` | `SW-01` | Fa0/1 | `...:01` ở Fa0/1 | Chưa có | Flooding, trừ Fa0/1 (có Gi0/1) |
| | `SW-02` | Gi0/1 | `...:01` ở Gi0/1 | Chưa có | Flooding, trừ Gi0/1 |
| 2. `PC-09` trả lời | `SW-02` | Fa0/1 | `...:09` ở Fa0/1 | Gi0/1 | Gi0/1 |
| | `SW-01` | Gi0/1 | `...:09` ở Gi0/1 | Fa0/1 | Fa0/1 |

- **Tên cổng là của từng switch**: Fa0/1 của `SW-01` là `PC-01`, Fa0/1 của `SW-02` là `PC-09`.
- **Cổng vào trên switch thứ hai** là cổng uplink, nên `SW-02` ghi `PC-01` ở Gi0/1.

### 2.2. Nhiều MAC trên cùng một cổng uplink

Mỗi switch chỉ biết máy ở phía cổng nào: nhìn từ `SW-01`, mọi máy sau `SW-02` đều ở Gi0/1, và ngược lại.

- **Một cổng có thể mang nhiều MAC**: uplink mang MAC của mọi máy phía bên kia đã gửi frame.
- **Một MAC chỉ nằm ở một cổng** trên mỗi switch tại một thời điểm.
- **Frame giữa hai máy cùng phía** không đi qua switch kia.
- **Nhiều MAC trên một cổng nối máy** mới cần kiểm tra: có thể có switch nhỏ cắm thêm hoặc thiết bị lạ.

Lưu ý: nối vòng giữa các switch cần cơ chế chống lặp, học sau.

### 2.3. Máy chuyển sang cổng khác

Bảng MAC chỉ sửa khi máy gửi frame từ cổng mới. `PC-09` chuyển từ Fa0/1 của `SW-02` sang Fa0/15 của `SW-01`:

| Thời điểm | Dòng `...:09` trên `SW-01` | Dòng `...:09` trên `SW-02` |
|---|---|---|
| Trước khi chuyển | Gi0/1 | Fa0/1 |
| Vừa rút cáp | Gi0/1 (cũ, sai hướng) | Bị xóa vì cổng mất kết nối |
| `PC-09` gửi frame từ Fa0/15 | Fa0/15 (thay dòng cũ) | Chưa có |

- **Dòng cũ** trên `SW-01` còn tới khi `PC-09` gửi frame, hoặc hết thời gian lưu (aging time, mặc định 300 giây trên switch Cisco).

### 2.4. Mô phỏng chuỗi frame qua SW-01 và SW-02

Chọn tình huống rồi bấm Tiếp theo để xem frame đi qua switch nào, bảng MAC của mỗi switch đổi ra sao.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt ba ý của Mục 2: lần theo frame (2.1), nhiều MAC trên uplink (2.2), máy chuyển cổng (2.3).

### 3.1. PC-11 mở trang của SRV-01
Tóm tắt: Áp dụng mục 2.1: lần theo frame 3 và 4 qua hai switch.

Yêu cầu bài toán: Hai switch đã học `PC-01` và `PC-09`. `PC-11` (Fa0/3 của `SW-02`) gửi `SRV-01` (Fa0/10 của `SW-01`), rồi `SRV-01` trả lời. Lần theo hai frame.

| Frame | Switch | Học | Cổng ra |
|---|---|---|---|
| 3. `PC-11` gửi `SRV-01` | `SW-02` | `...:11` ở Fa0/3 | Flooding: Fa0/1, Gi0/1 |
| | `SW-01` | `...:11` ở Gi0/1 | Flooding, trừ Gi0/1 |
| 4. `SRV-01` trả lời | `SW-01` | `...:10` ở Fa0/10 | Gi0/1 |
| | `SW-02` | `...:10` ở Gi0/1 | Fa0/3 |

### 3.2. Đọc bảng MAC sau bốn frame
Tóm tắt: Áp dụng mục 2.2: hai MAC trên Gi0/1 của SW-01 là bình thường.

Yêu cầu bài toán: Sau frame 1-4, đọc bảng của hai switch và xét frame 5: `PC-09` gửi `PC-11`.

| MAC | `SW-01` | `SW-02` |
|---|---|---|
| `...:01` (`PC-01`) | Fa0/1 | Gi0/1 |
| `...:10` (`SRV-01`) | Fa0/10 | Gi0/1 |
| `...:09` (`PC-09`) | Gi0/1 | Fa0/1 |
| `...:11` (`PC-11`) | Gi0/1 | Fa0/3 |

Hai MAC ở Gi0/1 của `SW-01` là hai máy phòng họp, không phải giả mạo. Frame 5: `SW-02` forwarding ra Fa0/3; `SW-01` không thấy frame.

### 3.3. SRV-01 gửi cho PC-09 vừa chuyển chỗ
Tóm tắt: Áp dụng mục 2.3: dòng cũ làm frame đi sai hướng cho tới khi máy gửi frame.

Yêu cầu bài toán: `PC-09` vừa chuyển sang Fa0/15 của `SW-01`; `SW-01` còn dòng cũ `...:09` ở Gi0/1, `SW-02` đã xóa dòng của nó. Lần theo hai frame.

| Frame | `SW-01` | `SW-02` | `PC-09` nhận? |
|---|---|---|---|
| `SRV-01` gửi `PC-09` | Forwarding ra Gi0/1 | Chưa có `...:09`: flooding, trừ Gi0/1 | Không |
| `PC-09` gửi `SRV-01` | Học `...:09` ở Fa0/15; ra Fa0/10 | Không thấy frame | Là bên gửi |
| `SRV-01` gửi `PC-09` | Forwarding ra Fa0/15 | Không thấy frame | Có |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: dùng tên cổng của switch này cho switch kia

**Tình huống:** `PC-09` mất mạng; thấy bảng `SW-02` ghi `...:09` ở Fa0/1, Minh ra `SW-01` rút cáp Fa0/1 cắm lại.

**Chạy thử:** đọc dòng `...:09` trên từng switch.

| Switch | Dòng `...:09` | Ý nghĩa đúng |
|---|---|---|
| `SW-02` | Fa0/1 | Cáp `PC-09` cắm ở đây |
| `SW-01` | Gi0/1 | `PC-09` ở phía `SW-02` |
| `SW-01` | Fa0/1 là `...:01` | Cổng của `PC-01`: rút nhầm máy chị Lan |

**Vì sao:** mỗi switch có bảng và tên cổng riêng (mục 2.1); dòng trên uplink chỉ cho biết hướng (mục 2.2).

**Cách sửa:** tra từ switch gần nhất; gặp cổng uplink thì sang switch bên kia tra tiếp, tới khi gặp cổng nối máy.

### Bảng quyết định

| Thấy trong bảng MAC | Kết luận |
|---|---|
| MAC ở một cổng nối máy | Máy cắm trực tiếp vào cổng đó |
| Nhiều MAC ở cổng uplink | Bình thường; tra tiếp trên switch bên kia |
| Nhiều MAC ở một cổng nối máy | Cần kiểm tra: switch nhỏ cắm thêm hoặc thiết bị lạ |
| Máy vừa đổi cổng, bảng còn cổng cũ | Chờ máy gửi frame hoặc dòng cũ hết hạn |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 4 frame qua hai switch nối uplink, hỏi tôi bảng MAC từng switch sau mỗi frame; chỉ nhận xét sau khi tôi trả lời."
- Kiểm chứng: nếu AI cho rằng hai MAC trên một cổng uplink là bất thường, đối chiếu bảng sau bốn frame ở mục 3.2.

**Câu 1.** Bảng của hai switch đang trống. `PC-01` gửi `PC-09`. Sau frame này, `SW-02` có dòng nào?
- A. `...:09` ở Fa0/1
- B. `...:01` ở Fa0/1
- C. `...:01` ở Gi0/1
- D. Chưa có dòng nào

**Câu 2.** Hai bảng đã đầy đủ như sau frame 4. `PC-11` gửi `PC-09`. Switch nào xử lý frame?
- A. Chỉ `SW-02`, ra Fa0/1
- B. Cả hai switch, vì frame đi qua Gi0/1
- C. Chỉ `SW-01`, ra Gi0/1
- D. `SW-02` gửi tràn, trừ Fa0/3

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: vẽ hai switch ở phòng lab, lần theo bốn frame rồi so với bảng MAC thật.
