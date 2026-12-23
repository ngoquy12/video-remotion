# Quiz Lesson 03 – Giao thức UDP

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên mở một datagram UDP trong công cụ bắt gói để đọc header. Header UDP gồm đúng những trường nào?

- A. Source Port, Destination Port, Sequence Number, Checksum
- B. Source Port, Destination Port, Length, Checksum
- C. Source Port, Destination Port, Window, Length
- D. Source Port, Destination Port, Acknowledgment Number, Length

**Đáp án: B**

**Giải thích:** Header UDP chỉ có 4 trường 16 bit, tổng 8 byte: Source Port, Destination Port, Length, Checksum. Sequence Number, Acknowledgment Number và Window là các trường của TCP.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại header UDP: 4 trường, 8 byte, không có trường số thứ tự, số xác nhận hay cửa sổ.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Ứng dụng gọi thoại trên máy A cần gửi một đoạn tiếng nói tới máy B bằng UDP, hai máy chưa trao đổi gì trước đó. Tầng Transport của máy A xử lý theo trình tự nào?

- A. Gửi bản tin xin kết nối, chờ B đồng ý, rồi gắn header UDP và gửi dữ liệu
- B. Gắn header UDP, gửi đi, rồi chờ B xác nhận mới gửi đoạn tiếp theo
- C. Gửi thử một datagram rỗng, chờ B trả lời, rồi mới gửi dữ liệu thật
- D. Gắn header UDP vào dữ liệu rồi đưa xuống tầng 3 gửi đi ngay, không chờ B

**Đáp án: D**

**Giải thích:** UDP không thiết lập kết nối và không chờ xác nhận: dữ liệu được gắn header UDP rồi đưa xuống tầng 3 gửi ngay, nên độ trễ rất thấp.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại đặc điểm connectionless của UDP: không thiết lập kết nối, không xác nhận, không gửi lại.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một datagram UDP bắt được có header như sau:

```text
Source Port      : 50320
Destination Port : 53
Length           : 64
```

Cách đọc nào đúng?

- A. Gửi tới dịch vụ DNS, phần dữ liệu dài 56 byte
- B. Gửi tới dịch vụ DNS, phần dữ liệu dài 64 byte
- C. Gửi từ dịch vụ DNS, phần dữ liệu dài 56 byte
- D. Gửi từ dịch vụ DNS, phần dữ liệu dài 72 byte

**Đáp án: A**

**Giải thích:** Destination Port 53 là dịch vụ DNS ở bên nhận. Length tính cả 8 byte header, nên dữ liệu dài 64 - 8 = 56 byte.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ý nghĩa trường Destination Port và trường Length của UDP: Length gồm cả 8 byte header.

## Câu 4 (So sánh – COMPARISON)

Một công ty dùng hai dịch vụ: họp video giữa hai chi nhánh và đồng bộ tệp hợp đồng lên máy chủ. Dịch vụ nào hợp với UDP hơn và vì sao?

- A. Đồng bộ hợp đồng, vì tệp lớn nên cần giao thức không có header dài
- B. Đồng bộ hợp đồng, vì UDP gửi lại phần mất nhanh hơn TCP
- C. Họp video, vì khung hình tới muộn là vô ích, chấp nhận thiếu để giữ độ trễ thấp
- D. Họp video, vì UDP bảo đảm mọi khung hình tới đủ và đúng thứ tự

**Đáp án: C**

**Giải thích:** Họp video là dịch vụ thời gian thực, dữ liệu chỉ có giá trị đúng lúc nên hợp UDP. Tệp hợp đồng phải đủ từng byte nên cần TCP; UDP không gửi lại phần mất.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khi nào chọn UDP: dịch vụ thời gian thực chấp nhận mất một phần dữ liệu để có độ trễ thấp.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một datagram UDP bị nhiễu làm hỏng vài bit trên đường. Bạn cùng nhóm dự đoán: "Checksum sẽ phát hiện lỗi và bên gửi sẽ gửi lại datagram đó". Điều gì thực sự xảy ra?

- A. Bên nhận dùng Checksum sửa lại các bit hỏng rồi dùng tiếp datagram
- B. Bên nhận thấy Checksum sai thì bỏ datagram, bên gửi không gửi lại
- C. Bên nhận báo lỗi về bên gửi, bên gửi gửi lại datagram sau vài giây
- D. Bên gửi tự phát hiện lỗi nhờ Checksum và gửi lại ngay lập tức

**Đáp án: B**

**Giải thích:** Checksum chỉ giúp bên nhận phát hiện datagram hỏng để bỏ đi; UDP không có xác nhận nên bên gửi không biết và không gửi lại.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò trường Checksum của UDP: chỉ phát hiện lỗi, không sửa lỗi và không kích hoạt gửi lại.
