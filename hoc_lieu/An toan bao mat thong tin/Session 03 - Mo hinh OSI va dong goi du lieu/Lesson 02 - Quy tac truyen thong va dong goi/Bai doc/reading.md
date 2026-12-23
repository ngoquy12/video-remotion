# Quy tắc truyền thông và đóng gói

## 1. Bài toán: thông báo đơn tour mới bị lỗi chữ và gửi nhầm người

*Hình 1.1: Thông báo từ SRV-01 hiện sai chữ và tới cả những máy không cần nhận*

Minh cài phần mềm thông báo trên `SRV-01` để báo đơn tour mới cho nhóm kinh doanh `PC-01` đến `PC-04`. Ngày đầu, chị Lan nhận dòng "Tour má»›i" thay cho "Tour mới", còn `PC-05` đến `PC-12` cũng nhận thông báo.

Hai rủi ro: nhân viên kinh doanh đọc không ra nên bỏ lỡ đơn, và thông tin đơn của khách tới tay người không cần biết.

Chị Hạnh nhắc: hai bên phải cùng theo các quy tắc truyền thông về mã hóa, định dạng, kích thước, thời gian và cách chuyển phát.

## 2. Khái niệm và cơ chế

### 2.1. Mã hóa thông điệp, định dạng và đóng gói

| Quy tắc | Hai bên thống nhất điều gì | Ví dụ |
|---|---|---|
| Mã hóa thông điệp | Dạng biểu diễn | Theo UTF-8, "ớ" là `E1 BB 9B` |
| Định dạng và đóng gói | Cấu trúc bản tin | Phần ghi nguồn, đích đứng trước dữ liệu |

- **Mã hóa thông điệp** (encoding) là đổi thông tin sang dạng thiết bị và đường truyền dùng được: chữ thành byte, bit thành tín hiệu điện hay sóng Wi-Fi. Bên nhận đổi ngược lại (decoding). Encoding không nhằm che giấu: ai biết quy ước đều đọc được.
- **Mã hóa bảo mật** (encryption) biến dữ liệu để chỉ bên có khóa đọc được, ví dụ TLS. Cùng gọi là "mã hóa" nhưng là hai việc khác nhau.
- **Định dạng và đóng gói** (formatting and encapsulation): giao thức quy định cấu trúc bắt buộc của bản tin, như phong bì ghi người gửi, người nhận đúng chỗ. Bản tin sai cấu trúc bị hủy (drop).

### 2.2. Kích thước và thời gian

| Quy tắc | Hai bên thống nhất điều gì |
|---|---|
| Kích thước | Bản tin nhỏ nhất, lớn nhất |
| Thời gian phản hồi | Chờ trả lời bao lâu |
| Hello time, dead time | Bao lâu báo còn hoạt động; im lặng bao lâu thì coi là ngừng |

- **Kích thước** (message size): bản tin ngoài mức tối thiểu, tối đa bị hủy. Dữ liệu lớn phải chia thành nhiều phần đánh số, như muốn nhét ổ bánh mì vào chai nước thì xé nhỏ từng miếng.
- **Thời gian phản hồi** (response timeout): quá hạn chưa có trả lời thì bên gửi gửi lại hoặc báo lỗi.
- **Hello time** là chu kỳ gửi bản tin hello báo còn hoạt động. **Dead time**: quá khoảng này không nhận hello nào thì coi bên kia đã ngừng. Mỗi giao thức có giá trị riêng.

### 2.3. Tùy chọn chuyển phát: unicast, broadcast, multicast

| Kiểu | Đích | Ở Sao Biển |
|---|---|---|
| Unicast | Một đích cụ thể | `SRV-01` gửi xác nhận đơn cho `PC-01` |
| Broadcast | Mọi thiết bị trong cùng mạng LAN | Báo bảo trì trang đặt tour cho cả văn phòng |
| Multicast | Một nhóm đích | Báo đơn mới cho nhóm `PC-01` đến `PC-04` |

- **Unicast** (đơn hướng): khi `PC-01` trả lời, nó thành nguồn, `SRV-01` thành đích.
- **Broadcast** (quảng bá) chỉ đi trong một mạng LAN; `R-01` không chuyển ra ngoài nên `PC-DN-01` ở Đà Nẵng không nhận.
- **Multicast** (đa hướng) gửi tới một nhóm đích; thiết bị không thuộc nhóm không xử lý bản tin.

### 2.4. Mô phỏng ba cách chuyển phát

Chọn unicast, broadcast hoặc multicast rồi bấm Tiếp theo để xem máy nào ở Sao Biển nhận và xử lý thông báo từ `SRV-01`.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: mã hóa thông điệp (2.1), kích thước (2.2), kiểu chuyển phát (2.3).

### 3.1. Vì sao "Tour mới" hiện thành "Tour má»›i"
Tóm tắt: Áp dụng mục 2.1: hai bên đọc cùng dãy byte theo hai quy ước khác nhau.

Yêu cầu bài toán: `SRV-01` gửi "Tour mới" theo UTF-8. Giải thích vì sao `PC-01` hiện sai và cách sửa.

| Ký tự | Byte theo UTF-8 |
|---|---|
| `Tour m` (6 ký tự, có dấu cách) | `54 6F 75 72 20 6D` |
| `ớ` | `E1 BB 9B` |
| `i` | `69` |

| `PC-01` đọc 10 byte theo | Hiển thị |
|---|---|
| UTF-8 | Tour mới |
| Windows-1252 | Tour má»›i |

Windows-1252 đọc mỗi byte thành một ký tự nên 3 byte của "ớ" thành "á»›". Sửa: hai bên thống nhất UTF-8.

### 3.2. Chia tệp lịch trình tour
Tóm tắt: Áp dụng mục 2.2: tệp 3.500 byte, tối đa 1.000 byte mỗi phần, chia thành 4 phần.

Yêu cầu bài toán: `SRV-01` gửi tệp lịch trình tour 3.500 byte cho `PC-01`, giả định mỗi bản tin mang tối đa 1.000 byte dữ liệu (số chọn để dễ tính). Chia tệp thế nào?

| Phần | Byte của tệp | Số byte |
|---|---|---|
| 1 | 1 đến 1.000 | 1.000 |
| 2 | 1.001 đến 2.000 | 1.000 |
| 3 | 2.001 đến 3.000 | 1.000 |
| 4 | 3.001 đến 3.500 | 500 |

`PC-01` ghép bốn phần theo số thứ tự.

### 3.3. Chọn kiểu chuyển phát
Tóm tắt: Áp dụng mục 2.3: ba thông báo, ba nhóm người nhận, ba kiểu chuyển phát.

Yêu cầu bài toán: Chọn kiểu chuyển phát cho ba thông báo do `SRV-01` gửi trong văn phòng `192.168.10.x`.

| Thông báo | Ai cần nhận | Kiểu |
|---|---|---|
| Xác nhận đơn của chị Lan | Chỉ `PC-01` | Unicast |
| Bảo trì trang đặt tour lúc 18 giờ | Mọi máy trong văn phòng | Broadcast |
| Có đơn tour mới | Nhóm kinh doanh `PC-01` đến `PC-04` | Multicast |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: coi mã hóa thông điệp là đã bảo mật

**Tình huống:** Minh nói thông báo "đã mã hóa UTF-8" nên gửi kèm số điện thoại khách cũng an toàn.

**Chạy thử:** một máy lạ trong mạng chép được dãy byte của "Tour mới".

| Bước | Dữ liệu |
|---|---|
| Bản gốc trên `SRV-01` | Tour mới |
| Sau encoding UTF-8 | `54 6F 75 72 20 6D E1 BB 9B 69` |
| Máy lạ đọc theo UTF-8 | Tour mới, đọc được toàn bộ |

**Vì sao:** theo mục 2.1, encoding chỉ đổi cách biểu diễn theo một quy ước công khai, không có khóa. Ai biết UTF-8 đều đổi ngược lại được.

**Cách sửa:** dữ liệu cần bí mật phải dùng encryption, ví dụ gửi qua kết nối có TLS. Encoding vẫn cần, chỉ để hai bên hiểu chữ.

### Bảng quyết định

| Hiện tượng hoặc nhu cầu | Quy tắc cần xem |
|---|---|
| Chữ hiện thành ký tự lạ | Mã hóa thông điệp: hai bên cùng UTF-8 chưa? |
| Dữ liệu cần giữ bí mật | Encryption, không phải encoding |
| Dữ liệu lớn hơn mức tối đa | Kích thước: chia nhỏ, đánh số |
| Chỉ một nhóm máy cần nhận | Multicast, không dùng broadcast |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi 5 câu phân biệt unicast, broadcast, multicast và encoding với encryption. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án."
- Kiểm chứng: nếu AI nói UTF-8 giữ được bí mật, đối chiếu bảng ở Mục 4: dãy `54 6F 75 72 20 6D E1 BB 9B 69` đọc ra "Tour mới".

**Câu 1.** Ảnh tour 2.500 byte, mỗi bản tin mang tối đa 1.000 byte. Ảnh được chia thế nào?
- A. 1 phần 2.500 byte
- B. 2 phần, mỗi phần 1.250 byte
- C. 3 phần: 1.000, 1.000 và 500 byte
- D. 25 phần, mỗi phần 100 byte

**Câu 2.** `SRV-01` gửi multicast tới nhóm `PC-01` đến `PC-04`. `PC-07` làm gì với bản tin?
- A. Không xử lý, vì không thuộc nhóm đích
- B. Hiện thông báo như các máy trong nhóm
- C. Chuyển tiếp bản tin cho `PC-DN-01`
- D. Trả lời `SRV-01` thay cho `PC-01`

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- RFC 3629, UTF-8, a transformation format of ISO 10646: https://www.rfc-editor.org/rfc/rfc3629

Tự học thêm: dùng Notepad lưu dòng "Tour mới" theo UTF-8 rồi xem kích thước tệp có đúng 10 byte không.
