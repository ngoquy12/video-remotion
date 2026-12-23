# Bảng MAC và quá trình học địa chỉ

## 1. Bài toán: PC-08 đổi chỗ ngồi

*Hình 1.1: Ba cách bảng MAC của SW-01 thay đổi: thêm dòng mới, cập nhật cổng khi máy đổi cổng, xóa dòng khi hết thời gian lưu*

`PC-08` được dời bàn, cắm vào `Fa0/15` thay cho `Fa0/8`. Minh lo hai chuyện.

Nếu `SW-01` vẫn nhớ `PC-08` ở `Fa0/8`, frame gửi cho `PC-08` đi ra một cổng trống và tài liệu chị Lan gửi bị mất. Còn trong bảng của switch, dòng của `PC-07` biến mất dù máy vẫn cắm đúng chỗ, Minh mất nửa buổi lần dây.

## 2. Khái niệm và cơ chế

### 2.1. Bảng MAC (bảng CAM) và cách đọc

Bảng MAC ghi mỗi địa chỉ MAC đang nằm ở cổng nào. Switch Cisco lưu bảng trong bộ nhớ CAM (Content Addressable Memory, bộ nhớ tra theo nội dung) nên còn gọi là bảng CAM. Xem bảng bằng lệnh `show mac address-table`.

<!-- static title="Kết quả minh họa theo định dạng Cisco IOS (đã lược các dòng STATIC của chính switch)" -->
```text
SW-01#show mac address-table
          Mac Address Table
-------------------------------------------

Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
   1    aa00.0000.0005    DYNAMIC     Fa0/5
   1    aa00.0000.0006    DYNAMIC     Fa0/6
   1    aa00.0000.0050    DYNAMIC     Fa0/12
   1    aa00.0000.00f1    DYNAMIC     Fa0/24
Total Mac Addresses for this criterion: 4
```

| Cột | Ý nghĩa |
|---|---|
| `Vlan` | Mặc định là 1; bài này không xét |
| `Mac Address` | 3 nhóm 4 chữ số hệ 16: `aa00.0000.0050` là `AA:00:00:00:00:50` (`PRN-01`) |
| `Type` | `DYNAMIC`: switch tự học |
| `Ports` | Cổng của MAC đó |

- **Khởi động lại thì bảng trống**, switch học lại từ đầu.
- **Một MAC chỉ nằm ở một cổng**, nhưng một cổng có thể có nhiều MAC, ví dụ cổng nối sang switch khác (Lesson 04).

### 2.2. Học từ MAC nguồn và cổng vào

Với mỗi frame đi vào, switch so MAC nguồn và cổng vào với bảng. Switch không học MAC đích: frame chỉ cho biết người gửi ở cổng nào.

| MAC nguồn trong bảng | Switch làm gì |
|---|---|
| Chưa có | Thêm dòng mới: MAC nguồn, cổng vào |
| Đã có, cùng cổng vào | Giữ dòng, đếm lại thời gian lưu từ 0 |
| Đã có, khác cổng vào | Cập nhật: sửa cổng thành cổng vào mới |

- **Cập nhật cổng**: frame đầu tiên `PC-08` gửi từ `Fa0/15` làm dòng `aa00.0000.0008` đổi từ `Fa0/8` sang `Fa0/15`.
- **Máy chưa gửi frame nào** thì chưa có dòng trong bảng, dù cáp đã cắm.
- **Rút cáp khỏi một cổng**: switch Cisco xóa ngay các dòng học ở cổng đó; dòng cũ chỉ còn khi cổng cũ vẫn có kết nối.

### 2.3. Thời gian lưu (aging time)

- **Aging time** (thời gian lưu): thời gian giữ một dòng khi không có frame mới mang MAC nguồn đó, mặc định 300 giây trên switch Cisco.
- **Đếm lại từ 0** mỗi khi có frame mang MAC nguồn đó.
- **Hết hạn thì xóa**: máy đã tắt hay đã chuyển đi không để lại dòng cũ chỉ sai cổng.

<!-- static title="Kết quả minh họa theo định dạng Cisco IOS" -->
```text
SW-01#show mac address-table aging-time
Global Aging Time:  300
Vlan    Aging Time
----    ----------
```

| Dòng | Frame cuối | Bị xóa lúc nếu im lặng |
|---|---|---|
| `aa00.0000.00f1` (`R-01`) | 08:59:00 | 09:04:00 |

### 2.4. Mô phỏng bảng MAC theo chuỗi frame

Chọn tình huống rồi bấm Tiếp theo: mỗi bước là một frame hoặc mốc thời gian, bảng cho thấy `SW-01` thêm, cập nhật hay xóa dòng.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt ba ý của Mục 2: đọc kết quả `show mac address-table` (2.1), lần theo chuỗi frame để cập nhật bảng (2.2), tính dòng nào hết hạn (2.3).

### 3.1. Đọc bảng sau khi PC-08 đổi cổng
Tóm tắt: Áp dụng mục 2.1: đọc cột Mac Address và Ports để tìm cổng của từng máy.

Yêu cầu bài toán: Từ kết quả dưới đây, tìm cổng của `PRN-01` (`AA:00:00:00:00:50`), `PC-08` (`AA:00:00:00:00:08`) và giải thích vì sao thiếu `PC-07`.

<!-- static title="Kết quả minh họa theo định dạng Cisco IOS" -->
```text
Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
   1    aa00.0000.0005    DYNAMIC     Fa0/5
   1    aa00.0000.0008    DYNAMIC     Fa0/15
   1    aa00.0000.0050    DYNAMIC     Fa0/12
```

| Hỏi | Trả lời |
|---|---|
| `PRN-01` | `Fa0/12` |
| `PC-08` | `Fa0/15`, cổng mới |
| Thiếu `PC-07` | Chưa gửi frame, hoặc im lặng quá 300 giây |

### 3.2. Lần theo ba frame
Tóm tắt: Áp dụng mục 2.2: mỗi frame thêm dòng, đếm lại thời gian hoặc cập nhật cổng.

Yêu cầu bài toán: Bảng đang có `aa00.0000.0005` ở `Fa0/5`, `aa00.0000.0008` ở `Fa0/8`; `PC-08` đã dời sang `Fa0/15`. Ghi thay đổi của bảng sau từng frame.

| Frame | Cổng vào | Thay đổi bảng MAC |
|---|---|---|
| 1. `PC-06` gửi `PRN-01` | `Fa0/6` | Thêm `aa00.0000.0006` ở `Fa0/6` |
| 2. `PC-05` gửi `PC-06` | `Fa0/5` | Đã có, cùng cổng: đếm lại thời gian lưu |
| 3. `PC-08` gửi `PRN-01` | `Fa0/15` | Đã có ở `Fa0/8`: cập nhật sang `Fa0/15` |

### 3.3. Dòng nào còn lúc 09:01:00
Tóm tắt: Áp dụng mục 2.3: lấy giờ frame cuối cộng 300 giây để biết lúc dòng bị xóa.

Yêu cầu bài toán: Aging time 300 giây, không có frame nào khác ngoài các frame cuối ghi dưới đây. Lúc 09:01:00 bảng còn dòng nào?

| Dòng | Frame cuối lúc | Bị xóa lúc | Lúc 09:01:00 |
|---|---|---|---|
| `PC-05` | 09:00:30 | 09:05:30 | Còn |
| `PC-06` | 08:55:50 | 09:00:50 | Đã xóa |
| `PC-07` | 08:56:30 | 09:01:30 | Còn, sắp xóa |
| `PRN-01` | 08:57:10 | 09:02:10 | Còn |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp 1: nghĩ rằng switch học cả MAC đích

**Tình huống:** `PRN-01` đang tắt; `PC-05` gửi ba lệnh in tới nó, bảng không có `aa00.0000.0050` nên Minh báo "switch không học".

**Chạy thử:** bảng ban đầu trống.

| Frame | Bảng MAC sau frame |
|---|---|
| 1. `PC-05` gửi `PRN-01` | `aa00.0000.0005` ở `Fa0/5` |
| 2, 3. `PC-05` gửi tiếp | Không thêm dòng, chỉ đếm lại thời gian của `PC-05` |

**Vì sao:** theo mục 2.2, switch chỉ học MAC nguồn. `PRN-01` chưa gửi frame nào nên không có dòng của nó.

**Cách sửa:** bật `PRN-01` và in một trang thử; khi `PRN-01` gửi frame, bảng thêm `aa00.0000.0050` ở `Fa0/12`.

### Lỗi thường gặp 2: thấy dòng biến mất thì kết luận cáp hỏng

**Tình huống:** `PC-07` không dùng mạng một lúc; Minh không thấy dòng của nó và định thay cáp.

**Chạy thử:** aging time 300 giây.

| Thời điểm | Sự việc | Dòng `aa00.0000.0007` |
|---|---|---|
| 10:00:00 | `PC-07` gửi frame cuối | Có, `Fa0/7`, đếm từ 0 |
| 10:03:00 | Không có frame | Có, đã 180 giây |
| 10:05:00 | Đủ 300 giây | Bị xóa |
| 10:05:20 | `PC-07` mở trang đặt tour | Học lại ở `Fa0/7` |

**Vì sao:** theo mục 2.3, dòng hết hạn sau 300 giây không có frame; mất dòng không có nghĩa cáp hỏng.

**Cách sửa:** cho máy gửi dữ liệu rồi xem lại bảng; chỉ kiểm tra cáp khi máy đã gửi mà vẫn không có dòng.

### Bảng quyết định

| Thấy trong bảng | Kết luận |
|---|---|
| Thiếu dòng của máy đang bật | Chưa gửi frame hoặc im lặng quá 300 giây |
| MAC ở cổng khác trước | Máy đã đổi cổng; sửa sơ đồ cổng |
| Bảng trống sau khởi động lại | Bình thường, switch học lại |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 4 frame đi vào một switch Cisco kèm thời điểm để tôi tự ghi bảng MAC. Chỉ chấm sau khi tôi nộp, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói switch học MAC đích, đối chiếu bảng chạy thử ở Lỗi thường gặp 1: `PRN-01` không có dòng.

**Câu 1.** Bảng có `aa00.0000.0008` ở `Fa0/8`. `PC-08` dời sang `Fa0/15` rồi gửi một frame. Bảng sau frame này thế nào?
- A. Hai dòng: `aa00.0000.0008` ở `Fa0/8` và ở `Fa0/15`
- B. Một dòng: `aa00.0000.0008` ở `Fa0/15`
- C. Một dòng: `aa00.0000.0008` vẫn ở `Fa0/8`
- D. Không còn dòng nào của `PC-08`

**Câu 2.** Aging time 300 giây. `PC-06` gửi frame cuối lúc 10:00:00 rồi không gửi gì thêm. Dòng của `PC-06` bị xóa lúc nào?
- A. 10:00:00
- B. 10:03:00
- C. Không bao giờ, vì cáp vẫn cắm
- D. 10:05:00

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: trong Cisco Packet Tracer, cho hai máy ping nhau rồi xem `show mac address-table`.
