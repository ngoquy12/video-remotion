# Định hướng nghề nghiệp Network, System và Security

## Định hướng môn học
<!-- layout=cards -->

### Môn học này học gì
Tóm tắt: Môn đi từ nền tảng mạng máy tính theo định hướng CCNA rồi tới bảo mật hệ thống.

Môn An toàn bảo mật thông tin bắt đầu bằng nền tảng mạng máy tính, theo định hướng chứng chỉ CCNA của Cisco, rồi mới tới bảo mật. Lý do: muốn bảo vệ một hệ thống thì trước hết phải hiểu nó kết nối và hoạt động ra sao.

Buổi 01 có 7 lesson, thuộc phần nền tảng. Danh sách từng nhóm kiến thức được trình bày ở Lesson 02.

### Học xong bạn làm được gì
Tóm tắt: Năm việc bạn làm được sau buổi 01, từ nhận biết hướng nghề tới phân biệt các loại mạng.

- Nhận biết các hướng phát triển nghề nghiệp Network, System và Security.
- Giải thích mô hình Client–Server và quá trình truy cập một website.
- Phân biệt môi trường truyền dẫn cáp đồng, cáp quang và vô tuyến.
- Nhận biết Hub, Switch, Router, Access Point và thiết bị kết nối Internet.
- Phân biệt LAN, WAN, Internet và các khái niệm IP, DNS, HTTPS.

### Lợi ích cho bạn
Tóm tắt: Nền cho các buổi sau, cho việc làm mảng hạ tầng và cho cách học cùng AI.

- Buổi sau: mọi buổi học tiếp đều dùng lại khái niệm của buổi 01.
- Việc làm: mảng hạ tầng có các vị trí vận hành, quản trị, triển khai, tư vấn và thiết kế kiến trúc.
- Học cùng AI: bài đọc ở mức AI-1, bạn được nhờ AI giải thích hoặc ra câu hỏi luyện tập, không nhờ làm thay. Quiz ở mức AI-0, bạn tự làm.

## 1. Bài toán: ba việc khác nhau trong một tuần

*Hình 1.1: Ba hướng của mảng hạ tầng ở văn phòng Sao Biển, cùng dựa trên lập trình và tự động hóa*

Công ty du lịch Sao Biển có 12 nhân viên. Minh, nhân viên hỗ trợ IT mới vào, tuần đầu nhận ba việc: nối máy `PC-12` vào switch `SW-01`, cập nhật phần mềm Nginx trên máy chủ `SRV-01`, rà soát xem ai được sửa giá trên trang đặt tour.

Minh muốn theo nghề lâu dài nhưng chưa biết ba việc này thuộc hướng nào và nên học gì trước. Học dàn trải thì tốn thời gian mà không sâu ở hướng nào; đi phỏng vấn cũng không kể được mình đã làm gì.

Chị Hạnh, quản trị hệ thống, bảo Minh: cần biết mảng hạ tầng có những hướng nào, lộ trình chứng chỉ ra sao và nhà tuyển dụng hỏi gì.

## 2. Khái niệm và cơ chế

### 2.1. Ba hướng của mảng hạ tầng

Mảng hạ tầng CNTT gồm ba hướng có quan hệ chặt chẽ với nhau.

| Hướng | Lo việc gì | Việc của Minh |
|---|---|---|
| Network (mạng) | Kết nối, chuyển mạch, định tuyến | Nối `PC-12` vào `SW-01` |
| System (hệ thống) | Máy chủ và dịch vụ | Cập nhật Nginx trên `SRV-01` |
| Security (bảo mật) | Kiểm soát và bảo vệ hệ thống | Rà soát quyền sửa giá tour |

- **Chuyển mạch** (switching) là việc của switch, **định tuyến** (routing) là việc của router; hai thiết bị này được học ở Lesson 05.
- **Dịch vụ** là phần mềm chạy trên máy chủ để phục vụ người dùng, ví dụ trang đặt tour.
- **Lập trình và tự động hóa** hỗ trợ cả ba hướng: việc lặp lại nhiều lần được viết thành chương trình để máy tự làm.

### 2.2. Lộ trình chứng chỉ tham khảo

Hai lộ trình đều bắt đầu từ CCNA, chứng chỉ mạng của Cisco.

| Mục tiêu | Lộ trình tham khảo |
|---|---|
| Quản trị và thiết kế mạng | CCNA, sau đó CCNP |
| Security/Pentest | CCNA kết hợp Linux, Python và kiến thức an ninh mạng |

- **Pentest** (penetration testing, kiểm thử xâm nhập) là công việc thuộc hướng Security. Linux là một hệ điều hành, Python là một ngôn ngữ lập trình.
- **Security+ và CEH** là hai chứng chỉ bổ sung, chọn theo mục tiêu công việc.

### 2.3. Điều nhà tuyển dụng hỏi và các vị trí công việc

Khi tuyển dụng kỹ thuật, ứng viên cần trình bày được bốn ý:

- **Dự án** đã tham gia.
- **Thiết bị** đã vận hành.
- **Giao thức** (protocol) sử dụng: bộ quy tắc chung để các máy trao đổi dữ liệu, được học từ Lesson 03.
- **Cách xác định nguyên nhân và khắc phục sự cố**.

Công việc có thể ở vị trí vận hành, quản trị, triển khai, tư vấn hoặc thiết kế kiến trúc.

### 2.4. Mô phỏng một công việc chạm tới những hướng nào

Chọn một công việc ở Sao Biển rồi bấm Tiếp theo để xem từng bước do hướng nào phụ trách và lập trình hỗ trợ ở đâu.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt ba ý của Mục 2: xếp việc vào đúng hướng (2.1), chọn lộ trình theo mục tiêu (2.2), chuẩn bị câu trả lời phỏng vấn (2.3).

### 3.1. Xếp việc trong tuần vào ba hướng
Tóm tắt: Áp dụng mục 2.1: bốn việc trong tuần đầu của Minh được xếp vào Network, System hoặc Security.

Yêu cầu bài toán: Minh ghi lại bốn việc đã làm trong tuần đầu ở Sao Biển. Xác định mỗi việc thuộc hướng nào.

| Việc | Hướng |
|---|---|
| Nối `PC-12` vào `SW-01` | Network |
| Cập nhật Nginx trên `SRV-01` | System |
| Rà soát quyền sửa giá tour | Security |
| Viết chương trình tự sao lưu danh sách 8 tour mỗi tối | System, có lập trình hỗ trợ |

Việc thứ tư cho thấy lập trình không phải hướng thứ tư: nó hỗ trợ một việc của hướng System.

### 3.2. Chọn lộ trình theo mục tiêu
Tóm tắt: Áp dụng mục 2.2: hai mục tiêu nghề của Minh dẫn tới hai lộ trình, đều bắt đầu từ CCNA.

Yêu cầu bài toán: Minh cân nhắc hai mục tiêu: quản trị và thiết kế mạng, hoặc Security/Pentest. Xác định lộ trình cho từng mục tiêu và phần chung.

| Mục tiêu của Minh | Học gì |
|---|---|
| Quản trị và thiết kế mạng | CCNA, sau đó CCNP |
| Security/Pentest | CCNA, Linux, Python, kiến thức an ninh mạng; bổ sung Security+ hoặc CEH nếu công việc cần |

Phần chung là CCNA, nên Minh có thể học CCNA ngay khi chưa chốt mục tiêu.

### 3.3. Chuẩn bị câu trả lời phỏng vấn
Tóm tắt: Áp dụng mục 2.3: một sự cố ở Sao Biển được ghi lại theo bốn ý nhà tuyển dụng hỏi.

Yêu cầu bài toán: Trang đặt tour từng không mở được vì Nginx trên `SRV-01` dừng sau một lần cập nhật. Minh ghi lại sự cố này theo bốn ý để dùng khi phỏng vấn.

| Ý cần trình bày | Minh ghi |
|---|---|
| Dự án | Hỗ trợ IT cho văn phòng Sao Biển, 12 nhân viên |
| Thiết bị | `SW-01`, `SRV-01`, 12 máy tính |
| Giao thức | HTTPS cho trang đặt tour |
| Xác định nguyên nhân và khắc phục | Kiểm tra kết nối, rồi kiểm tra Nginx; khởi động lại Nginx |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: coi ba hướng là ba việc tách rời

**Tình huống:** Trang đặt tour không mở được. Minh nghĩ "lỗi mạng là việc của Network" nên chỉ kiểm tra cáp và `SW-01`.

**Chạy thử:** xét lần lượt cả ba hướng.

| Hướng | Minh kiểm tra gì | Kết quả |
|---|---|---|
| Network | Cáp nối `PC-01`, `SW-01`, `SRV-01` | Bình thường |
| System | Nginx trên `SRV-01` | Đã dừng |
| Security | Ai đã cập nhật `SRV-01` đêm trước | Chưa xem |

Minh dừng ở dòng đầu và báo "không có lỗi", trong khi lỗi nằm ở dòng thứ hai.

**Vì sao:** theo mục 2.1, ba hướng có quan hệ chặt chẽ. Một dịch vụ cần cả kết nối, máy chủ và kiểm soát, nên sự cố có thể nằm ở bất kỳ hướng nào.

**Cách sửa:** đi hết ba dòng của bảng. Chị Hạnh khởi động lại Nginx, trang hiện đủ 8 tour.

### Bảng quyết định

| Câu hỏi | Cách xác định |
|---|---|
| Muốn quản trị và thiết kế mạng? | CCNA, sau đó CCNP |
| Muốn làm Security/Pentest? | CCNA kết hợp Linux, Python, kiến thức an ninh mạng |
| Chuẩn bị phỏng vấn thế nào? | Ghi mỗi việc đã làm theo bốn ý của mục 2.3 |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Tôi kể ba việc tôi đã làm với máy tính. Hãy hỏi tôi từng việc thuộc hướng Network, System hay Security, chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói lập trình là hướng thứ tư tách riêng, đối chiếu với bảng ở mục 2.1 và việc thứ tư ở mục 3.1.

**Câu 1.** Chị Hạnh giao Minh cập nhật Nginx trên `SRV-01`. Việc này thuộc hướng nào?
- A. Network, vì `SRV-01` nối vào `SW-01`
- B. System, vì đây là việc về máy chủ và dịch vụ
- C. Security, vì cập nhật là để bảo vệ hệ thống
- D. Lập trình, vì Nginx là một phần mềm

**Câu 2.** Minh chọn mục tiêu Security/Pentest. Lộ trình tham khảo nào phù hợp?
- A. CCNA, sau đó CCNP
- B. Security+ và CEH, bỏ qua CCNA
- C. CCNA kết hợp Linux, Python và kiến thức an ninh mạng
- D. Chỉ học Python rồi đi làm

Tài liệu tham khảo
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics

Tự học thêm: nội dung và điều kiện dự thi của CCNP, Security+ và CEH.
