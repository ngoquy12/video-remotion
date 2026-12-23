# Quiz Lesson 04 – Giao thức TCP

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Máy chủ đang nhận một tệp lớn qua TCP thì bộ đệm nhận gần đầy, nó cần báo cho máy gửi giảm lượng dữ liệu gửi chưa chờ xác nhận. Máy chủ dùng trường nào trong header TCP?

- A. Sequence Number
- B. Acknowledgment Number
- C. Window
- D. Checksum

**Đáp án: C**

**Giải thích:** Trường Window (16 bit) báo số byte bên kia được gửi mà chưa cần chờ xác nhận; đây là công cụ điều khiển luồng của TCP.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò trường Window trong điều khiển luồng: bên nhận báo số byte mình còn nhận được.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Máy A đang gửi tệp qua TCP thì cáp mạng phía máy B bị rút hẳn, không cắm lại. TCP trên máy A xử lý thế nào?

- A. Gửi lại phần chưa được xác nhận một số lần có giới hạn, rồi dừng và báo lỗi cho ứng dụng
- B. Gửi lại phần chưa được xác nhận liên tục mãi cho tới khi máy B nhận được
- C. Bỏ qua phần chưa được xác nhận và gửi tiếp phần còn lại của tệp
- D. Chuyển sang gửi bằng UDP để không phải chờ máy B xác nhận nữa

**Đáp án: A**

**Giải thích:** TCP gửi lại khi mất, nhưng số lần gửi lại có giới hạn; khi vẫn không có xác nhận, kết nối bị dừng và ứng dụng nhận báo lỗi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cơ chế gửi lại của TCP: gửi lại hữu hạn lần, không gửi mãi và không bỏ qua dữ liệu mất.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Máy A gửi ba segment dữ liệu liên tiếp qua TCP, máy B nhận đủ cả ba:

```text
Segment  SEQ    Số byte dữ liệu
1        7000   1460
2        8460   1460
3        9920   500
```

Sau segment 3, máy B trả ACK bằng bao nhiêu?

- A. 9920
- B. 10421
- C. 10419
- D. 10420

**Đáp án: D**

**Giải thích:** Với segment dữ liệu, ACK = SEQ + số byte = 9920 + 500 = 10420, là byte tiếp theo B đang chờ.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách tính acknowledgment number: ACK = SEQ + số byte dữ liệu, không cộng thêm 1.

## Câu 4 (So sánh – COMPARISON)

Trong một segment TCP, cả Sequence Number và Acknowledgment Number đều là số thứ tự byte. Hai trường này khác nhau thế nào?

- A. Sequence Number là số byte trong segment; Acknowledgment Number là tổng số byte đã gửi
- B. Sequence Number đánh số byte đầu tiên của segment; Acknowledgment Number là byte tiếp theo bên nhận đang chờ
- C. Sequence Number do bên nhận đặt; Acknowledgment Number do bên gửi đặt cho từng segment
- D. Sequence Number luôn bắt đầu từ 1; Acknowledgment Number bắt đầu từ một số ngẫu nhiên

**Đáp án: B**

**Giải thích:** SEQ là số thứ tự byte đầu tiên trong segment do bên gửi đặt; ACK là số thứ tự byte tiếp theo mà bên nhận đang chờ. Số khởi đầu của SEQ là số ngẫu nhiên, không phải 1.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ý nghĩa sequence number và acknowledgment number: một trường đánh dấu dữ liệu đang gửi, một trường báo byte đang chờ.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một bạn đọc thấy trường Window của TCP dài 16 bit và kết luận: "mỗi kết nối TCP chỉ truyền được tổng cộng tối đa khoảng 64 KB dữ liệu". Nhận định nào đúng?

- A. Sai: Window giới hạn số byte gửi chưa được xác nhận tại một thời điểm, tối đa 65.535 byte khi không mở rộng
- B. Sai: Window 16 bit cho phép mỗi kết nối truyền tối đa 65.535 segment chứ không phải byte
- C. Đúng: sau 65.535 byte, kết nối phải đóng và mở lại để truyền tiếp phần còn lại
- D. Đúng: Window là tổng dung lượng tệp mà bên nhận đồng ý nhận trong cả kết nối

**Đáp án: A**

**Giải thích:** Window là số byte được gửi mà chưa cần chờ xác nhận; khi nhận ACK, bên gửi được gửi tiếp. Một kết nối truyền được nhiều hơn 65.535 byte rất nhiều.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ý nghĩa window size: giới hạn lượng dữ liệu chưa được xác nhận tại một lúc, không phải tổng dữ liệu của kết nối.
