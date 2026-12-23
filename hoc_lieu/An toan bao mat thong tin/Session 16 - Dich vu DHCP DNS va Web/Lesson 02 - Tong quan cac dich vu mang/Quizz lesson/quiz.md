# Quiz Lesson 02 – Tổng quan các dịch vụ mạng

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một bảng phân loại chia dịch vụ mạng thành ba nhóm: dịch vụ IP, web, truyền tệp. Cặp dịch vụ nào thuộc nhóm dịch vụ IP?

- A. HTTP và HTTPS, vì cùng dùng để truyền trang web
- B. FTP và SMB, vì cùng dùng để gửi và chia sẻ tệp
- C. HTTPS và SMB, vì cùng chạy trên giao thức TCP
- D. DHCP và DNS, vì cùng lo phần địa chỉ IP cho máy

**Đáp án: D**

**Giải thích:** DHCP cấp địa chỉ IP cho máy, DNS đổi tên miền thành địa chỉ IP; cả hai thuộc nhóm dịch vụ IP. HTTP, HTTPS thuộc nhóm web; FTP, SMB thuộc nhóm truyền tệp.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ba nhóm dịch vụ mạng: dịch vụ IP (DHCP, DNS), web (HTTP, HTTPS), truyền tệp (FTP, SMB).

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một laptop mới được cắm vào mạng công ty, người dùng mở trình duyệt gõ tên miền của trang web nội bộ chạy HTTPS. Laptop dùng các dịch vụ theo thứ tự nào?

- A. DHCP để có địa chỉ IP, rồi DNS để đổi tên miền ra IP, rồi HTTPS để lấy trang
- B. DNS để đổi tên miền ra IP, rồi DHCP để có địa chỉ IP, rồi HTTPS để lấy trang
- C. HTTPS để kết nối trang trước, rồi DHCP và DNS chạy sau để bổ sung thông tin
- D. DHCP và HTTPS chạy cùng lúc, DNS chỉ dùng khi trang web không trả lời

**Đáp án: A**

**Giải thích:** Máy mới chưa có IP nên dùng DHCP trước. Có IP và địa chỉ máy chủ DNS rồi mới hỏi DNS. Có IP đích rồi mới bắt tay TCP tới port 443 để lấy trang.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại thứ tự dịch vụ khi một máy mới bật: DHCP, rồi DNS, rồi web, và lý do bước sau cần kết quả của bước trước.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bộ lọc giữa mạng nhân viên và máy chủ `10.20.2.200` có các luật sau, lưu lượng không khớp luật nào bị chặn:

```text
Luật  Giao thức  Port đích  Đích
1     UDP        53         10.20.2.200
2     TCP        443        10.20.2.200
```

Lưu lượng nào từ một máy nhân viên tới `10.20.2.200` bị chặn?

- A. Câu hỏi DNS gửi bằng UDP tới port 53
- B. Yêu cầu trang web HTTPS gửi bằng TCP tới port 443
- C. Mở thư mục dùng chung bằng SMB, TCP tới port 445
- D. Bắt tay ba bước tới port 443 trước khi lấy trang

**Đáp án: C**

**Giải thích:** SMB dùng TCP port 445, không khớp luật 1 (UDP 53) hay luật 2 (TCP 443) nên bị chặn. DNS và HTTPS, kể cả bắt tay tới port 443, đều khớp luật.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại port và giao thức tầng 4 của từng dịch vụ: DNS UDP 53, HTTPS TCP 443, SMB TCP 445.

## Câu 4 (So sánh – COMPARISON)

DHCP dùng UDP còn HTTPS dùng TCP. Cách giải thích nào đúng về sự khác nhau này?

- A. DHCP cần tới đủ từng byte nên dùng UDP, HTTPS cần nhanh nên dùng TCP
- B. Máy xin DHCP chưa có IP, phải gửi broadcast; HTTPS cần trang tới đủ từng byte qua một kết nối
- C. UDP chỉ chạy trên router còn TCP chỉ chạy trên máy chủ web
- D. Hai dịch vụ dùng giao thức nào cũng được, chỉ khác do thói quen của người cấu hình

**Đáp án: B**

**Giải thích:** Máy chưa có IP phải gửi broadcast, mà TCP cần kết nối giữa hai địa chỉ xác định nên DHCP dùng UDP. Trang web phải tới đủ từng byte nên HTTPS dùng TCP với xác nhận và gửi lại.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại lý do mỗi dịch vụ chọn UDP hoặc TCP: DHCP gửi broadcast khi chưa có IP, web và truyền tệp cần truyền tin cậy.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một máy mới cắm mạng không nhận được địa chỉ IP, trình duyệt báo không tìm thấy tên miền. Kỹ thuật viên định khởi động lại máy chủ DNS trước. Dự đoán nào đúng?

- A. Khởi động lại DNS không giúp gì; máy chưa có IP nên phải kiểm DHCP trước
- B. Khởi động lại DNS sẽ giúp máy nhận được địa chỉ IP ngay lập tức
- C. Máy sẽ vào được trang web vì DNS là dịch vụ chạy đầu tiên khi máy bật
- D. Máy sẽ dùng HTTPS để tự tìm ra địa chỉ IP thay cho DHCP

**Đáp án: A**

**Giải thích:** Thông báo không tìm thấy tên miền chỉ là hệ quả: máy chưa có IP và chưa biết máy chủ DNS nên bước DNS không chạy được. Bước hỏng đầu tiên là DHCP, phải kiểm từ đó.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại thứ tự DHCP, DNS, web: một bước hỏng thì các bước sau không chạy, nên kiểm từ bước hỏng đầu tiên.
