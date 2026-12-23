# Nguy cơ ARP Spoofing và phòng vệ

## 1. Bài toán: sau buổi họp với đối tác

*Hình 1.1: Sau buổi họp, bảng ARP của PC-01 cho ba IP cùng trỏ về MAC của laptop đối tác*

Sau buổi họp với đối tác, nhiều máy phòng kinh doanh lúc mất mạng lúc chậm. Trong bảng ARP của `PC-01`, IP gateway `10.20.0.1` trỏ tới MAC `CC:00:00:00:00:77` của `LAPTOP-DT`, laptop đối tác vẫn cắm ở phòng họp, có thể nhiễm mã độc mà chủ máy không biết.

Hai rủi ro: dữ liệu khách đặt tour đi qua máy lạ và có thể bị đọc; mạng gián đoạn giờ chốt đơn thì khách hủy tour.

Minh cần biết vì sao ARP dễ bị lợi dụng, nhận dấu hiệu trên bảng ARP và chọn lớp phòng vệ.

## 2. Khái niệm và cơ chế

### 2.1. Điểm yếu: ARP tin mọi bản tin nhận được

ARP không có bước xác thực (authentication, kiểm tra danh tính bên gửi).

| ARP làm | ARP không làm |
|---|---|
| Ghi cặp IP – MAC từ bản tin nhận được | Kiểm tra bên gửi có thật là chủ IP đó |
| Cập nhật dòng đã có khi bản tin mang MAC mới | Báo cho người dùng khi MAC đổi |

- **Ghi đè**: theo RFC 826, máy nhận bản tin ARP mang IP đã có trong bảng thì thay MAC cũ bằng MAC mới.
- **Bản tin không ai hỏi** vẫn được nhận; gratuitous ARP (máy tự thông báo IP – MAC của mình) là cơ chế hợp lệ dựa vào đó. Vì vậy một bản tin mang cặp sai là đủ làm sai cache máy khác.

### 2.2. Poisoning, spoofing và dấu hiệu trên bảng ARP

- **ARP poisoning** (đầu độc ARP): cache bị ghi nhiều ánh xạ sai, frame đi tới MAC sai hoặc không tồn tại; máy mất mạng, chậm, có thể treo.
- **ARP spoofing** (giả mạo ARP): máy lạ nhận là chủ IP khác, thường là gateway, để chuyển hướng hoặc nghe lén lưu lượng. Nếu nó vẫn chuyển lưu lượng đi tiếp, nạn nhân không nhận ra.
- Nhiều tài liệu dùng hai tên thay cho nhau; ở đây phân biệt theo hậu quả.

| Dấu hiệu trên bảng ARP | Vì sao đáng ngờ |
|---|---|
| Một MAC ứng với nhiều IP | Mỗi máy trong LAN thường chỉ có một IP |
| MAC của `10.20.0.1` khác `AA:00:00:00:00:F1` | `R-01` không đổi card mạng thì MAC không đổi |
| MAC không có trong danh sách thiết bị | Có thiết bị lạ trong LAN |

### 2.3. Phòng vệ nhiều lớp

Theo nguyên tắc phòng thủ nhiều lớp (defense in depth), không biện pháp nào đủ một mình.

| Lớp | Biện pháp | Công dụng |
|---|---|---|
| Máy quan trọng | Mục ARP tĩnh (static) cho gateway | Bản tin ARP không ghi đè được dòng này |
| Giám sát | Phần mềm ghi cặp IP – MAC, cảnh báo khi đổi | Phát hiện sớm |
| Chính sách | Không cắm thiết bị lạ vào LAN nhân viên; khách dùng Wi-Fi riêng | Không có máy lạ trong LAN |
| Switch có quản trị | DAI (Dynamic ARP Inspection) | Loại bản tin ARP có cặp IP – MAC không hợp lệ |
| Switch có quản trị | Port security | Giới hạn MAC được phép trên mỗi cổng |
| Ứng dụng | HTTPS | Lưu lượng bị chuyển hướng vẫn được mã hóa |

- **Giới hạn**: mục tĩnh phải sửa tay khi `R-01` đổi card mạng và chỉ bảo vệ máy được cài; HTTPS giữ bí mật nội dung nhưng không chống mất mạng.

### 2.4. Mô phỏng bảng ARP bị ghi sai

Chọn tình huống, bấm Tiếp theo để xem bảng ARP và đường đi của frame khi bị giả mạo, bị đầu độc, và khi có mục tĩnh cùng DAI.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: ARP ghi mọi bản tin (2.1), đọc dấu hiệu trên bảng ARP (2.2), chọn lớp phòng vệ (2.3).

### 3.1. PC-01 ghi những bản tin nào
Tóm tắt: Áp dụng mục 2.1: ARP ghi mọi bản tin, không phân biệt đúng sai.

Yêu cầu bài toán: `PC-01` lần lượt nhận ba bản tin ARP dưới. Sau mỗi bản tin, dòng `10.20.0.1` trong cache là gì?

| Bản tin | Cặp IP – MAC mang theo | Dòng `10.20.0.1` sau đó |
|---|---|---|
| 1. Reply của `R-01` cho câu hỏi của `PC-01` | `10.20.0.1` – `...:F1` | `...:F1` |
| 2. `PC-02` tự thông báo | `10.20.0.22` – `...:02` | `...:F1`, không đổi |
| 3. `LAPTOP-DT` gửi, không ai hỏi | `10.20.0.1` – `...:77` | `...:77`, bị ghi đè |

### 3.2. Đọc dấu hiệu trên hai bảng ARP
Tóm tắt: Áp dụng mục 2.2: một MAC nhiều IP là giả mạo; MAC không tồn tại gây mất mạng.

Yêu cầu bài toán: `R-01` có MAC `aa-00-00-00-00-f1`. Xếp mỗi bảng ARP dưới vào spoofing hay poisoning.

<!-- static title="Bảng ARP của PC-01 và PC-02 (minh họa, đã rút gọn)" -->
```text
PC-01:  10.20.0.1     cc-00-00-00-00-77   dynamic
        10.20.0.22    cc-00-00-00-00-77   dynamic
        10.20.0.150   cc-00-00-00-00-77   dynamic
PC-02:  10.20.0.1     cc-00-00-00-00-00   dynamic
```

| Máy | Dấu hiệu | Kết luận |
|---|---|---|
| `PC-01` | Một MAC ba IP; MAC gateway đã đổi | Spoofing |
| `PC-02` | MAC gateway không thuộc thiết bị nào | Poisoning: mất mạng |

### 3.3. Chọn lớp phòng vệ cho từng chỗ
Tóm tắt: Áp dụng mục 2.3: mỗi chỗ yếu ứng với một lớp phòng vệ.

Yêu cầu bài toán: Chọn biện pháp cho bốn chỗ chị Hạnh cần bảo vệ.

| Chỗ cần bảo vệ | Biện pháp |
|---|---|
| `PC-01` nhập thông tin khách | Mục ARP tĩnh cho `10.20.0.1` |
| Ổ mạng phòng họp | Chính sách thiết bị lạ, port security |
| Toàn bộ LAN nhân viên | Giám sát, DAI trên switch có quản trị |
| Đăng nhập `tour.saobien.example` | HTTPS |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: xóa bảng ARP rồi coi như đã xử lý

**Tình huống:** Minh xóa bảng ARP của `PC-01` (`arp -d *`, cần quyền quản trị), thấy mạng chạy lại liền báo xong; `LAPTOP-DT` vẫn cắm.

**Chạy thử:** theo dõi cache của `PC-01`.

| Thời điểm | Dòng `10.20.0.1` | Frame ra ngoài tới |
|---|---|---|
| 1. Ngay sau khi xóa | Không có | Chưa gửi |
| 2. `PC-01` hỏi, `R-01` trả lời | `...:F1` | `R-01` |
| 3. `LAPTOP-DT` lại gửi bản tin sai | `...:77` | `LAPTOP-DT` |

**Vì sao:** theo mục 2.1, `PC-01` ghi đè theo mọi bản tin nhận được; nguồn gửi bản tin sai vẫn ở trong LAN.

**Cách sửa:** tìm cổng có MAC `CC:00:00:00:00:77` trong bảng MAC của switch, ngắt thiết bị theo quy trình, báo cáo; rồi mới xóa cache và bổ sung các lớp ở mục 2.3.

### Bảng quyết định

| Dấu hiệu | Việc làm |
|---|---|
| MAC gateway khác danh sách | Báo IT, tìm cổng của MAC đó |
| Một MAC nhiều IP | Nghi spoofing, tìm và ngắt thiết bị |
| MAC gateway không thuộc thiết bị nào | Nghi poisoning, tìm nguồn bản tin sai |
| Khách muốn cắm máy vào LAN | Từ chối, cho dùng Wi-Fi khách |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi một bảng ARP có dòng đáng ngờ, hỏi tôi dấu hiệu và lớp phòng vệ. Không đưa đáp án trước khi tôi trả lời."
- Kiểm chứng: nếu AI nói xóa bảng ARP là đủ, đối chiếu bảng ba thời điểm ở Mục 4.

**Câu 1.** Bảng ARP của `PC-01` có `10.20.0.1` và `10.20.0.22` cùng MAC `cc-00-00-00-00-77`. Dấu hiệu này gợi ý điều gì?
- A. `R-01` vừa được thay card mạng
- B. `PC-02` đổi IP thành `10.20.0.1`
- C. Bảng ARP đầy nên ghi trùng MAC
- D. Một máy đang nhận là chủ của nhiều IP, nghi ARP spoofing

**Câu 2.** Mục ARP tĩnh cho gateway trên `PC-01` có tác dụng gì?
- A. Bản tin ARP sai không ghi đè được dòng gateway trên `PC-01`
- B. Switch loại mọi bản tin ARP sai
- C. Mọi máy trong LAN được bảo vệ
- D. Nội dung lưu lượng của `PC-01` được mã hóa

Tài liệu tham khảo
- RFC 826, giao thức ARP: https://www.rfc-editor.org/rfc/rfc826
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: cấu hình DAI và port security thuộc nhóm bảo mật tầng 2 của CCNA.
