# Môi trường truyền dẫn mạng

## 1. Bài toán: nối mạng cho phòng họp mới

*Hình 1.1: Ba môi trường truyền dẫn ở văn phòng Sao Biển và dạng tín hiệu của từng loại*

Sao Biển vừa ngăn thêm một phòng họp vách kính ở cuối tầng. Minh định dùng một loại cáp cho mọi đoạn, kể cả đoạn chạy sát phòng máy thang máy, và hứa với chị Lan rằng Wi-Fi của `AP-01` chắc chắn tới được phòng họp.

Chị Hạnh chỉ ra hai rủi ro: cáp cạnh động cơ có thể bị nhiễu, mạng chập chờn đúng lúc tiếp khách; sóng qua vách kính có thể yếu, chị Lan không mở được trang đặt tour và lỡ đơn.

Muốn chọn đúng, Minh cần biết mỗi môi trường truyền dẫn mang tín hiệu gì và bị ảnh hưởng bởi điều gì.

## 2. Khái niệm và cơ chế

### 2.1. Cáp đồng

Môi trường truyền dẫn (media) là đường tín hiệu đi qua để nối hai thiết bị. Loại thứ nhất là cáp đồng.

| Đặc điểm | Cáp đồng |
|---|---|
| Dạng tín hiệu | Tín hiệu điện |
| Ví dụ | Cáp xoắn đôi Ethernet nối `PC-01` với `SW-01` |
| Chịu ảnh hưởng bởi | Khoảng cách và nhiễu điện từ |

- **Nhiễu điện từ** là tác động của thiết bị điện ở gần, ví dụ động cơ, lên tín hiệu điện trên cáp.

### 2.2. Cáp quang

Cáp quang không truyền điện mà truyền ánh sáng.

| Đặc điểm | Cáp quang |
|---|---|
| Dạng tín hiệu | Xung ánh sáng đi qua sợi quang |
| Nguồn sáng | Thường là LED hoặc laser, tùy công nghệ |

- **Xung ánh sáng** là các lần bật, tắt ánh sáng rất nhanh để biểu diễn dữ liệu.
- Vì tín hiệu không phải là điện, cáp quang là lựa chọn cần xét cho đoạn đi gần nguồn nhiễu điện từ.

### 2.3. Vô tuyến

Môi trường vô tuyến không cần dây: tín hiệu là sóng điện từ lan trong không gian.

| Công nghệ vô tuyến | Ví dụ |
|---|---|
| Wi-Fi | Laptop của chị Lan nối tới `AP-01` |
| Bluetooth | Tai nghe nối với điện thoại |
| Mạng di động, vệ tinh, Zigbee | Các công nghệ vô tuyến khác |

- **Phạm vi phủ sóng** của Wi-Fi hoặc Bluetooth không có một con số cố định.
- Phạm vi phụ thuộc **sáu yếu tố**: chuẩn, công suất, anten, băng tần, vật cản và môi trường triển khai.

### 2.4. Mô phỏng chọn môi trường truyền dẫn

Chọn một đoạn kết nối ở Sao Biển rồi bấm Tiếp theo để xem từng câu hỏi cần trả lời trước khi chọn môi trường.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt ba ý của Mục 2: cáp đồng (2.1), cáp quang (2.2), phạm vi phủ sóng vô tuyến (2.3).

### 3.1. Nối PC-03 với SW-01
Tóm tắt: Áp dụng mục 2.1: xét khoảng cách và nhiễu điện từ trước khi dùng cáp xoắn đôi.

Yêu cầu bài toán: `PC-03` đặt cùng phòng với `SW-01`. Xác định cáp xoắn đôi Ethernet có phù hợp không.

| Điều cần xét | Đoạn `PC-03` tới `SW-01` |
|---|---|
| Khoảng cách | Ngắn, cùng một phòng |
| Nhiễu điện từ | Ít, không đi gần động cơ |

Cả hai đều thuận lợi nên cáp xoắn đôi Ethernet phù hợp.

### 3.2. Đoạn cáp cạnh phòng máy thang máy
Tóm tắt: Áp dụng mục 2.2: đoạn đi sát động cơ nên xét môi trường truyền ánh sáng.

Yêu cầu bài toán: Đoạn từ `SW-01` tới phòng họp chạy sát phòng máy thang máy. So sánh hai phương án.

| Phương án | Dạng tín hiệu | Khi đi sát động cơ |
|---|---|---|
| Cáp xoắn đôi Ethernet | Tín hiệu điện | Chịu ảnh hưởng của nhiễu điện từ |
| Cáp quang | Xung ánh sáng | Tín hiệu không phải là điện |

Chị Hạnh chọn cáp quang cho đoạn này.

### 3.3. Laptop trong phòng họp vách kính
Tóm tắt: Áp dụng mục 2.3: phạm vi Wi-Fi phụ thuộc nhiều yếu tố, phải thử tại chỗ.

Yêu cầu bài toán: Chị Lan mang laptop từ bàn làm việc vào phòng họp, vẫn dùng Wi-Fi của `AP-01`. Chỉ ra yếu tố đã thay đổi.

| Yếu tố | Ở bàn làm việc | Trong phòng họp |
|---|---|---|
| Chuẩn, công suất, anten, băng tần | Của `AP-01` | Không đổi |
| Vật cản | Không có | Vách kính và cửa |
| Môi trường triển khai | Gần `AP-01` | Cuối tầng |

Hai yếu tố đã đổi, nên kết quả ở bàn làm việc không dùng để kết luận cho phòng họp.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: coi phạm vi Wi-Fi là một con số cố định

**Tình huống:** Minh mở được trang đặt tour bằng Wi-Fi ở bàn mình và báo "sóng của `AP-01` phủ cả tầng".

**Chạy thử:** chị Lan mở `tour.saobien.example` trên laptop ở hai vị trí.

| Vị trí | Vật cản tới `AP-01` | Kết quả |
|---|---|---|
| Bàn của Minh | Không có | Hiện đủ 8 tour |
| Phòng họp, cửa đóng | Vách kính và cửa | Trang tải dở rồi dừng |

**Vì sao:** theo mục 2.3, phạm vi phủ sóng phụ thuộc sáu yếu tố. Tới phòng họp, vật cản và môi trường đã đổi nên kết quả đổi theo.

**Cách sửa:** thử tại đúng vị trí sẽ dùng. Chị Hạnh đặt thêm một access point trong phòng họp, nối dây về `SW-01` theo tuyến cáp ở mục 3.2; thử lại, trang hiện đủ 8 tour.

### Bảng quyết định

| Câu hỏi | Lựa chọn cần xét |
|---|---|
| Thiết bị cố định, đoạn ngắn, ít nhiễu? | Cáp xoắn đôi Ethernet |
| Đoạn đi gần nguồn nhiễu điện từ? | Cáp quang |
| Thiết bị di chuyển, không cắm dây? | Vô tuyến, thử tại vị trí dùng |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi 5 câu về cáp đồng, cáp quang và vô tuyến. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nêu một con số phạm vi Wi-Fi cố định, đối chiếu với sáu yếu tố ở mục 2.3 và bảng hai vị trí ở Mục 4.

**Câu 1.** Đoạn cáp quang từ `SW-01` tới phòng họp truyền dữ liệu bằng gì?
- A. Tín hiệu điện trong dây đồng
- B. Xung ánh sáng từ LED hoặc laser
- C. Sóng điện từ phát qua anten
- D. Tín hiệu điện trong dây xoắn đôi

**Câu 2.** Kết nối nào ở Sao Biển dùng môi trường vô tuyến?
- A. `PC-01` nối `SW-01` bằng cáp xoắn đôi
- B. `SW-01` nối phòng họp bằng cáp quang
- C. Laptop nối `AP-01` bằng Wi-Fi
- D. `SRV-01` nối `SW-01` bằng cáp xoắn đôi

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: ghi lại vật cản giữa điện thoại và bộ phát Wi-Fi ở nhà.
