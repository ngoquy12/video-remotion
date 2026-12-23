# Quiz Lesson 02 – Bảo mật tầng Transport và Network

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một luật lọc trên router được ghi: "Cho phép, nguồn 10.0.5.x, đích 10.0.9.20, TCP cổng 443". Thành phần nào của luật thuộc tầng 4 Transport?

- A. Địa chỉ nguồn 10.0.5.x của các máy gửi
- B. Địa chỉ đích 10.0.9.20 của máy chủ
- C. Hành động "cho phép" ghi ở đầu luật
- D. Giao thức TCP cùng với cổng đích 443

**Đáp án: D**

**Giải thích:** Địa chỉ IP nguồn và đích thuộc tầng 3; giao thức TCP và cổng thuộc tầng 4. ACL làm việc ở cả hai tầng nên một luật có thể ghi cả địa chỉ và cổng.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại các trường mà ACL dùng để lọc: địa chỉ IP ở tầng 3, giao thức và cổng ở tầng 4.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Trình duyệt trên một máy khách mở kết nối TCP tới máy chủ web trước khi gửi dữ liệu. Trình tự các gói mở kết nối là gì?

- A. Máy khách gửi SYN, máy chủ trả SYN-ACK và giữ chỗ chờ, máy khách gửi ACK
- B. Máy chủ gửi SYN, máy khách trả SYN-ACK, máy chủ gửi ACK rồi giữ chỗ chờ
- C. Máy khách gửi ACK, máy chủ trả SYN, máy khách gửi SYN-ACK để hoàn tất
- D. Máy khách gửi SYN-ACK, máy chủ trả ACK, kết nối mở ngay không cần chờ

**Đáp án: A**

**Giải thích:** Máy khách xin mở bằng SYN, máy chủ trả SYN-ACK và giữ chỗ cho kết nối dở dang, máy khách gửi ACK thì kết nối mở. SYN flooding lợi dụng việc máy chủ giữ chỗ ở bước thứ hai.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách TCP mở kết nối: SYN, SYN-ACK, ACK, và máy chủ giữ chỗ chờ sau khi trả SYN-ACK.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một router có bảng ACL, xét từ trên xuống:

```text
Luật 1  Cho phép  nguồn 10.0.5.x  đích 10.0.9.20  UDP cổng 53
Luật 2  Cho phép  nguồn 10.0.5.x  đích 10.0.9.20  TCP cổng 443
Luật 3  Chặn      nguồn 10.0.5.x  đích 10.0.9.20  mọi gói
```

Gói đi qua router có nguồn 10.0.5.7, đích 10.0.9.20, TCP cổng 53. Router xử lý thế nào?

- A. Cho qua theo luật 1, vì cổng đích 53 khớp
- B. Cho qua theo luật 2, vì giao thức TCP khớp
- C. Chặn theo luật 3, vì luật 1 cần UDP, luật 2 cần cổng 443
- D. Chặn theo luật ngầm định, vì gói không khớp luật nào

**Đáp án: C**

**Giải thích:** Luật 1 không khớp giao thức (cần UDP), luật 2 không khớp cổng (cần 443). Luật 3 khớp mọi gói từ 10.0.5.x tới 10.0.9.20 nên gói bị chặn theo luật 3, chưa tới luật ngầm định.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách router xét ACL: gói phải khớp đủ mọi trường của luật (nguồn, đích, giao thức, cổng), xét từ trên xuống và dừng ở luật khớp đầu tiên.

## Câu 4 (So sánh – COMPARISON)

Một công ty dùng hai ứng dụng: gọi video với khách hàng và tải tệp hợp đồng từ máy chủ. Nhận định nào đúng về giao thức tầng 4 thường dùng cho hai ứng dụng?

- A. Gọi video dùng TCP vì cần gửi lại mọi khung hình; tải tệp dùng UDP vì cần độ trễ thấp
- B. Gọi video thường dùng UDP vì cần độ trễ rất thấp; tải tệp dùng TCP vì cần nhận đủ dữ liệu
- C. Cả hai đều dùng UDP vì UDP có cơ chế xác nhận và gửi lại phần bị mất
- D. Cả hai đều dùng TCP vì UDP không mang được cổng nguồn và cổng đích

**Đáp án: B**

**Giải thích:** UDP không điều khiển nên độ trễ rất thấp, hợp với ứng dụng thời gian thực. TCP có xác nhận, gửi lại phần bị mất nên hợp với tải tệp, nơi thiếu một phần là hỏng tệp.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại so sánh TCP và UDP: TCP tin cậy, độ trễ cao hơn; UDP không điều khiển, độ trễ rất thấp, dùng cho ứng dụng thời gian thực.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Router của một văn phòng đã bật xác thực định tuyến với router láng giềng. Một thiết bị lạ cắm vào mạng gửi tới router thông tin định tuyến giả, không có khóa bí mật. Dự đoán nào đúng?

- A. Router bỏ thông tin đó, vì thiết bị lạ không có khóa bí mật đã cấu hình
- B. Router nhận thông tin đó, vì thiết bị lạ nằm cùng mạng với router
- C. Router nhận thông tin đó, nhưng chỉ dùng khi router láng giềng bị tắt
- D. Router tự chặn mọi gói từ thiết bị lạ, kể cả gói dữ liệu thường

**Đáp án: A**

**Giải thích:** Với xác thực định tuyến, router chỉ nhận thông tin định tuyến từ láng giềng có cùng khóa bí mật. Thông tin từ thiết bị không có khóa bị bỏ, bảng định tuyến không bị giả mạo.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại xác thực định tuyến: nó kiểm tra nguồn của thông tin định tuyến bằng khóa bí mật, không dựa vào việc thiết bị đứng cùng mạng.
