# Tổng quan bảo mật theo từng tầng OSI

## 1. Bài toán: tủ rack không khóa

*Hình 1.1: Các lớp bảo vệ quanh SRV-01 và ba lớp bảo vệ của laptop*

Minh đề xuất bật TLS 1.3 cho trang đặt tour rồi coi như văn phòng đã an toàn.

Chị Hạnh chỉ ra hai rủi ro TLS không chặn được. Tủ rack chứa `SW-01`, `R-01`, `SRV-01` không khóa: ai đi ngang cũng rút được cáp, trang đặt tour ngừng đúng giờ chốt đơn. Laptop của chị Lan chứa danh sách khách hàng; mất máy là có thể lộ dữ liệu.

Minh cần xét bảo mật ở mọi tầng OSI, cộng thêm thiết bị và con người.

## 2. Khái niệm và cơ chế

### 2.1. Tầng nào cũng có điểm yếu

**Điểm yếu** hay **lỗ hổng** (vulnerability) là sai sót mà kẻ xấu có thể lợi dụng. Tầng OSI nào cũng có điểm yếu, nên mô hình bảo mật phải xét mọi tầng.

| Tầng | Ví dụ điểm yếu | Biện pháp |
|---|---|---|
| 7 Application | Ứng dụng do lập trình viên viết có lỗi | Kiểm thử, vá lỗi |
| 6 Presentation | Dữ liệu không mã hóa, hoặc dùng SSL cũ | TLS 1.2 hoặc TLS 1.3 |
| 4 Transport | Máy chủ bị làm ngập yêu cầu kết nối | Học ở Lesson 02 |
| 3 Network | Router học sai đường hoặc bị giả mạo | Học ở Lesson 02 |
| 2 Data Link | Thiết bị lạ trong LAN giả mạo địa chỉ | Học ở Lesson 03 |
| 1 Physical | Cáp bị rút, thiết bị bị lấy | Bảo mật vật lý, mục 2.2 |

- **TLS** thường được xếp ở tầng 6; SSL là tiền thân của TLS, không còn được khuyến nghị.
- **Defense in depth** (bảo vệ nhiều lớp): một lớp bị vượt qua thì lớp sau vẫn chặn.

### 2.2. Bảo mật vật lý và thiết bị đầu cuối

Switch, router, máy chủ đặt trong **tủ rack** (tủ khung lắp thiết bị) ở **phòng máy chủ** (server room); chỉ người có thẩm quyền được tiếp xúc.

| Biện pháp | Chặn rủi ro nào |
|---|---|
| Khóa, ít nhất một lớp cửa, khuyến nghị hai lớp trở lên | Mỗi lớp cửa bắt kẻ xấu tốn thêm thời gian |
| Bảo vệ, camera, cảnh báo xâm nhập | Người lạ vào mà không ai biết |
| Điều hòa, chống bụi, ẩm, chuột, côn trùng | Thiết bị hỏng vì môi trường |

**Thiết bị đầu cuối** (end device, endpoint) như máy tính, laptop, máy in, camera cần ba lớp:

- **Mật khẩu người dùng**: đăng nhập hệ điều hành; chỉ có tác dụng khi máy khởi động từ chính ổ đĩa đó.
- **Mật khẩu BIOS/UEFI**: BIOS là phần mềm khởi động trên bo mạch chủ; **UEFI** là bản kế nhiệm, nâng cao hơn BIOS. Mật khẩu này chặn người lạ đổi thiết lập khởi động.
- **BitLocker**: mã hóa ổ đĩa trên Windows; ổ đĩa tháo sang máy khác vẫn không đọc được nếu thiếu khóa.

### 2.3. Chính sách người dùng và yếu tố con người

**Chính sách người dùng** là quy định bắt buộc cho mọi nhân viên; biện pháp kỹ thuật vô ích nếu người dùng làm sai.

| Chính sách | Lý do |
|---|---|
| Đặt mật khẩu để **xác thực** (authentication) | Chỉ đúng người mới vào được |
| **Phân quyền tối thiểu** (least privilege): quyền vừa đủ cho công việc | Tài khoản bị lộ chỉ gây hại nhỏ |
| Cấm thay đổi kết cấu mạng | Không tự cắm thêm switch, router Wi-Fi |
| Cấm tự cài phần mềm khi chưa qua IT | Phần mềm lạ có thể chứa mã độc |
| Đào tạo nhân sự, kể cả kinh doanh | Người dùng nhận ra rủi ro thường gặp |

**Lãnh đạo** chưa thấy rủi ro thì không duyệt kinh phí, nhân lực; nhận thức của lãnh đạo có thể là rào cản lớn.

### 2.4. Mô phỏng các lớp bảo vệ của Sao Biển

Chọn một trong bốn sự cố ở Sao Biển, bấm Tiếp theo để xem lớp bảo vệ nào chặn được.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ lần lượt áp dụng mục 2.1, 2.2, 2.3.

### 3.1. Xếp ba điểm yếu theo tầng
Tóm tắt: Áp dụng mục 2.1: mỗi điểm yếu thuộc một tầng và có biện pháp riêng.

Yêu cầu bài toán: Xếp ba điểm yếu ở Sao Biển vào tầng và chọn biện pháp.

| Điểm yếu | Tầng | Biện pháp |
|---|---|---|
| Trang đặt tour có lỗi trong mã nguồn | 7 | Sửa lỗi, vá |
| `SRV-01` vẫn chấp nhận SSL cũ | 6 | Chỉ bật TLS 1.2, 1.3 |
| Cáp nguồn `SRV-01` rút ra được | 1 | Khóa tủ rack |

### 3.2. Rà soát tủ rack và laptop
Tóm tắt: Áp dụng mục 2.2: so hiện trạng với từng biện pháp vật lý và thiết bị đầu cuối.

Yêu cầu bài toán: Tủ rack chứa `SW-01`, `R-01`, `SRV-01` không khóa. Laptop của chị Lan có mật khẩu đăng nhập, chưa có mật khẩu UEFI, chưa bật BitLocker. Ghi việc cần làm.

| Hạng mục | Hiện trạng | Việc cần làm |
|---|---|---|
| Lớp cửa | Không có | Khóa tủ, đặt tủ trong phòng có khóa: hai lớp |
| Mật khẩu UEFI | Chưa có | Đặt mật khẩu |
| BitLocker | Chưa bật | Bật mã hóa ổ đĩa |

### 3.3. Chọn chính sách cho ba việc
Tóm tắt: Áp dụng mục 2.3: mỗi việc làm sai của người dùng ứng với một chính sách.

Yêu cầu bài toán: Chọn chính sách ngăn từng việc xảy ra ở Sao Biển.

| Việc xảy ra | Chính sách |
|---|---|
| Nhân viên cắm router Wi-Fi riêng vào `SW-01` | Cấm thay đổi kết cấu mạng |
| Chị Lan tự tải phần mềm nén ảnh về cài | Cấm tự cài khi chưa qua IT |
| Tài khoản kinh doanh có quyền quản trị `SRV-01` | Phân quyền tối thiểu |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: có mật khẩu đăng nhập là dữ liệu an toàn

**Tình huống:** laptop của chị Lan có mật khẩu Windows, chưa bật BitLocker; Minh ghi "dữ liệu an toàn khi mất máy".

**Chạy thử:** xét việc người nhặt được laptop có thể làm.

| Bước | Việc xảy ra | Lớp có tác dụng | Kết quả |
|---|---|---|---|
| 1 | Bật máy, khởi động từ ổ đĩa của máy | Mật khẩu người dùng | Không vào được |
| 2 | Tháo ổ đĩa, gắn sang máy khác | Không lớp nào | Đọc được danh sách khách hàng |
| 3 | Như bước 2, khi đã bật BitLocker | BitLocker | Chỉ thấy dữ liệu mã hóa |

**Vì sao:** theo mục 2.2, mật khẩu người dùng chỉ chặn việc đăng nhập; dữ liệu trên ổ vẫn đọc được.

**Cách sửa:** máy nào mang ra ngoài cũng bật BitLocker, đặt mật khẩu UEFI, rồi xét lại ba bước.

### Bảng quyết định

| Câu hỏi | Biện pháp |
|---|---|
| Thiết bị mạng, máy chủ đặt ở đâu? | Tủ rack khóa trong phòng có khóa |
| Máy có thể bị mất? | Mật khẩu người dùng, BIOS/UEFI, BitLocker |
| Dữ liệu đi trên mạng? | TLS 1.2 hoặc TLS 1.3 |
| Nhân viên cần quyền tới đâu? | Phân quyền tối thiểu |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Đưa tôi 5 điểm yếu của một văn phòng nhỏ, hỏi mỗi điểm yếu thuộc tầng OSI nào. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói mật khẩu đăng nhập đủ bảo vệ dữ liệu khi mất máy, đối chiếu bước 2 của bảng chạy thử ở Mục 4.

**Câu 1.** `SRV-01` vẫn chấp nhận kết nối SSL cũ. Biện pháp nào đúng tầng?
- A. Khóa tủ rack chứa `SRV-01`
- B. Đặt mật khẩu UEFI cho `SRV-01`
- C. Phân quyền tối thiểu cho nhân viên
- D. Chỉ bật TLS 1.2 và TLS 1.3

**Câu 2.** Minh muốn ngăn người lạ đổi thiết lập khởi động của `PC-01`. Cần đặt mật khẩu nào?
- A. Mật khẩu Wi-Fi của `AP-01`
- B. Mật khẩu đăng nhập Windows
- C. Mật khẩu BIOS/UEFI
- D. Mật khẩu trang đặt tour

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Microsoft, BitLocker overview: https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/
- RFC 8446, TLS 1.3: https://www.rfc-editor.org/rfc/rfc8446

Tự học thêm: xem mỗi thiết bị đầu cuối ở nhà đang có lớp bảo vệ nào.
