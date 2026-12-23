# Quiz Lesson 02 – Port và phân loại cổng dịch vụ

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một máy chủ chạy cùng lúc dịch vụ web và dịch vụ phân giải tên miền trên cùng một địa chỉ IP. Trường nào trong segment cho tầng 4 của máy chủ biết phải chuyển dữ liệu cho dịch vụ nào?

- A. Port nguồn do máy khách chọn
- B. Địa chỉ IP đích trong header tầng 3
- C. Port đích trong header tầng 4
- D. Địa chỉ MAC đích trong header tầng 2

**Đáp án: C**

**Giải thích:** IP và MAC đích giống nhau với mọi dịch vụ trên máy chủ. Port đích ghi dịch vụ nhận, ví dụ 443 cho web HTTPS, 53 cho DNS.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của port đích: đây là trường máy nhận dùng để chọn dịch vụ đang lắng nghe.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một segment TCP tới đúng IP của máy chủ, port đích là 8080, nhưng trên máy chủ không có dịch vụ nào lắng nghe TCP 8080. Máy chủ xử lý segment này theo trình tự nào?

- A. Tầng 4 đọc port đích 8080, không tìm thấy dịch vụ lắng nghe, kết nối bị từ chối
- B. Tầng 4 chuyển segment cho dịch vụ web ở port 80 vì gần với 8080 nhất
- C. Tầng 3 trả segment về máy khách vì IP đích không khớp với máy chủ
- D. Tầng 4 giữ segment trong bộ đệm cho tới khi có dịch vụ mở port 8080

**Đáp án: A**

**Giải thích:** Bản tin đã tới đúng máy nhờ IP. Tầng 4 tìm dịch vụ theo port đích; không có dịch vụ nào lắng nghe 8080 nên kết nối bị từ chối, máy khách báo không kết nối được.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách máy nhận dùng port đích: tầng 4 chỉ giao dữ liệu cho dịch vụ đang lắng nghe đúng port đó, không đoán sang port khác.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Kết quả liệt kê các port đang lắng nghe trên một máy chủ như sau:

```text
Proto  Local Address      State
TCP    0.0.0.0:22         LISTENING
TCP    0.0.0.0:80         LISTENING
UDP    0.0.0.0:53
```

Máy chủ này đang cung cấp những dịch vụ nào?

- A. Telnet, HTTPS và DHCP
- B. RDP, HTTP và DNS
- C. SSH, HTTPS và DHCP
- D. SSH, HTTP và DNS

**Đáp án: D**

**Giải thích:** Port 22 là SSH, port 80 là HTTP, port 53 trên UDP là DNS. Telnet dùng 23, HTTPS dùng 443, DHCP máy chủ dùng 67, RDP dùng 3389.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại bảng port quen thuộc: 22 SSH, 23 Telnet, 53 DNS, 67 và 68 DHCP, 80 HTTP, 443 HTTPS, 3389 RDP.

## Câu 4 (So sánh – COMPARISON)

Trong một kết nối, phía máy chủ dùng port 443 còn phía máy khách dùng port 51001. Hai port này khác nhau thế nào?

- A. 443 do máy khách chọn ngẫu nhiên, 51001 do IANA quy ước cho HTTPS
- B. 443 là port well-known cố định của dịch vụ, 51001 là port tạm thời trong dải dynamic
- C. Cả hai đều là port registered, chỉ khác nhau về giao thức tầng 4
- D. 443 thuộc dải dynamic, 51001 thuộc dải well-known

**Đáp án: B**

**Giải thích:** 443 nằm trong 0-1023, là port quy ước của HTTPS. 51001 nằm trong 49152-65535, do máy khách tự chọn tạm thời cho kết nối.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ba dải port của IANA: well-known 0-1023, registered 1024-49151, dynamic/private 49152-65535.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một bạn sinh viên cho rằng RDP được dùng rất rộng rãi nên port 3389 của RDP thuộc dải well-known. Nhận định nào đúng?

- A. Đúng, vì mọi port của dịch vụ phổ biến đều thuộc dải well-known
- B. Đúng, vì dải well-known kéo dài tới port 49151
- C. Chưa đúng, vì 3389 lớn hơn 1023 nên thuộc dải registered
- D. Chưa đúng, vì 3389 thuộc dải dynamic dành cho máy khách

**Đáp án: C**

**Giải thích:** Dải được xác định theo số port, không theo mức phổ biến. 3389 nằm trong 1024-49151 nên là port registered.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại mốc của ba dải port: chỉ port từ 0 đến 1023 là well-known, dù dịch vụ dùng port lớn hơn có phổ biến đến đâu.
