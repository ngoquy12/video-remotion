# Quiz Lesson 05 – Thiết lập kết nối và điều khiển truyền tải

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một máy khách mở kết nối TCP tới máy chủ web. Segment thứ hai của bắt tay ba bước, do máy chủ gửi về, bật những cờ nào?

- A. Chỉ cờ SYN, vì máy chủ cũng muốn mở kết nối
- B. Cờ SYN và cờ ACK, vì máy chủ gửi số khởi đầu và xác nhận
- C. Chỉ cờ ACK, vì máy chủ chỉ cần xác nhận đã nhận
- D. Cờ FIN và cờ ACK, vì máy chủ chấp nhận kết nối mới

**Đáp án: B**

**Giải thích:** Ở bước 2, máy chủ vừa gửi số thứ tự khởi đầu của mình (cờ SYN) vừa xác nhận SYN của máy khách (cờ ACK). FIN là cờ dùng khi đóng kết nối.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của từng bước trong bắt tay ba bước và ý nghĩa của hai cờ SYN, ACK.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Máy chủ nhận SYN từ một máy khách. Mục kết nối dở dang của máy khách này nằm trong hàng chờ của máy chủ theo trình tự nào?

- A. Tạo khi máy khách gửi dữ liệu đầu tiên, xóa khi máy chủ trả ACK cho dữ liệu đó
- B. Tạo khi máy khách gửi ACK ở bước 3, xóa khi kết nối đóng lại
- C. Tạo khi máy chủ gửi SYN + ACK, giữ mãi cho tới khi máy khách trả lời
- D. Tạo sau khi nhận SYN và gửi SYN + ACK, trả chỗ khi ACK bước 3 về đúng hoặc hết thời gian chờ

**Đáp án: D**

**Giải thích:** Sau bước 1, máy chủ giữ mục chờ để kiểm ACK ở bước 3. Mục được trả chỗ khi ACK về đúng; nếu ACK không về, mục bị bỏ sau thời gian chờ chứ không giữ mãi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khái niệm kết nối dở dang (half-open connection) và hai trường hợp máy chủ trả chỗ trong hàng chờ.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bảng ghi các segment của một kết nối TCP giữa máy khách K và máy chủ M:

```text
Segment  Bên gửi  Cờ         SEQ    ACK    Byte dữ liệu
1        K        SYN        2000   -      0
2        M        SYN, ACK   8000   2001   0
3        K        ACK        2001   8001   0
4        K        ACK, PSH   2001   8001   300
```

Sau khi nhận segment 4, máy chủ M trả ACK bằng bao nhiêu?

- A. 2301, vì dữ liệu bắt đầu từ 2001 và dài 300 byte
- B. 2302, vì segment ACK ở bước 3 đã chiếm thêm một số
- C. 2300, vì ACK bằng số khởi đầu cộng số byte dữ liệu
- D. 8301, vì máy chủ cộng số byte vào số thứ tự của chính nó

**Đáp án: A**

**Giải thích:** Segment 4 mang SEQ = 2001 và 300 byte, nên byte tiếp theo M chờ là 2001 + 300 = 2301. Segment ACK ở bước 3 không mang dữ liệu nên không chiếm số thứ tự.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách tính số xác nhận: với dữ liệu, ACK = SEQ + số byte; chỉ segment mang SYN hoặc FIN mới cộng thêm 1.

## Câu 4 (So sánh – COMPARISON)

Máy chủ A bị ngập SYN từ một địa chỉ duy nhất; máy chủ B bị ngập SYN từ hàng nghìn địa chỉ phân tán ở nhiều nơi. Hai trường hợp khác nhau thế nào?

- A. A là DDoS, B là DoS; chặn một nguồn đủ cho B nhưng không đủ cho A
- B. A và B đều là quá tải hợp pháp vì máy chủ vẫn nhận được SYN
- C. A là DoS, B là DDoS; chặn một nguồn có thể đủ cho A nhưng không đủ cho B
- D. A và B giống hệt nhau, chỉ cần tăng gấp đôi hàng chờ là xử lý được

**Đáp án: C**

**Giải thích:** DoS là từ chối dịch vụ; khi lưu lượng đến từ rất nhiều máy phân tán thì gọi là DDoS. Với DDoS, chặn từng nguồn không xuể, thường cần thêm dịch vụ lọc của nhà mạng.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khác biệt giữa DoS và DDoS (Distributed DoS) theo số nguồn tấn công.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một kỹ thuật viên đề xuất: "Chỉ cần tăng hàng chờ kết nối dở dang của máy chủ từ 256 lên 512 chỗ là hết lo SYN flooding." Dự đoán nào đúng khi lượng SYN không hoàn tất tiếp tục tăng?

- A. Máy chủ an toàn hẳn, vì 512 chỗ không bao giờ đầy
- B. Hàng chờ vẫn đầy khi SYN đến nhanh hơn tốc độ mục cũ hết hạn, cần thêm giới hạn và SYN cookies
- C. Máy chủ tự từ chối mọi SYN, kể cả của khách thật, ngay khi đổi cấu hình
- D. Kẻ tấn công buộc phải hoàn tất bước 3 vì hàng chờ đã lớn hơn

**Đáp án: B**

**Giải thích:** Hàng chờ lớn hơn chỉ kéo dài thời gian trước khi đầy. Cần thêm giới hạn kết nối dở dang và tốc độ SYN, SYN cookies, và lọc từ nhà mạng khi bị DDoS.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vì sao SYN flooding làm đầy hàng chờ và các biện pháp phòng ngừa như giới hạn, SYN cookies.
