# Quiz Lesson 01 – Chức năng tầng Physical và Data Link

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Tầng Data Link của một máy tính nhận packet từ tầng Network và đóng gói thành frame. Phần nào của frame được gắn phía sau packet?

- A. Header tầng 2, chứa MAC đích và MAC nguồn
- B. Trailer tầng 2, chứa thông tin kiểm tra lỗi
- C. Header tầng 3, chứa IP nguồn và IP đích
- D. Header tầng 4, chứa cổng nguồn và cổng đích

**Đáp án: B**

**Giải thích:** Khi đóng gói, tầng 2 thêm header phía trước packet và trailer phía sau packet. Trailer chứa thông tin để máy nhận phát hiện frame bị lỗi trên đường. Header tầng 3 và tầng 4 đã nằm sẵn bên trong packet.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cấu tạo frame: tầng 2 bọc packet bằng hai phần, header ở phía trước và trailer ở phía sau.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một máy tính gửi dữ liệu qua cáp đồng. Packet vừa được tầng Network tạo xong. Trình tự nào mô tả đúng các bước tiếp theo trên máy gửi?

- A. Tầng 1 biến packet thành tín hiệu, sau đó tầng 2 thêm header và trailer
- B. Tầng 2 thêm header và trailer, sau đó gửi thẳng frame ra cáp
- C. Tầng 1 thêm header và trailer, sau đó tầng 2 biến frame thành tín hiệu
- D. Tầng 2 thêm header và trailer thành frame, sau đó tầng 1 biến từng bit thành tín hiệu điện

**Đáp án: D**

**Giải thích:** Ở máy gửi, dữ liệu đi từ trên xuống: tầng 2 đóng gói packet thành frame, tầng 1 tín hiệu hóa từng bit của frame thành tín hiệu điện trên cáp đồng. Cáp chỉ mang được tín hiệu, không mang trực tiếp frame.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại thứ tự đóng gói ở máy gửi: tầng 2 tạo frame trước, tầng 1 tín hiệu hóa sau.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một kỹ thuật viên ghi lại bốn thành phần của một lần máy tính mở trang web nội bộ:

```text
a) Tín hiệu điện trên cáp xoắn đôi nối máy với switch
b) MAC nguồn ghi trong header của frame
c) IP đích 192.168.10.10 ghi trong packet
d) Cổng TCP 443 của dịch vụ web
```

Những thành phần nào thuộc tầng Network Access của bộ giao thức TCP/IP?

- A. Chỉ a và b
- B. Chỉ a, b và c
- C. Chỉ c và d
- D. Chỉ riêng a

**Đáp án: A**

**Giải thích:** Network Access gộp tầng 1 và tầng 2 OSI: tín hiệu điện (a) thuộc tầng 1, MAC trong header frame (b) thuộc tầng 2. IP đích (c) thuộc tầng Internet, cổng TCP (d) thuộc tầng Transport.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách ghép tầng OSI với tầng TCP/IP: tầng 1 và tầng 2 OSI gộp thành Network Access, tầng 3 OSI ứng với tầng Internet.

## Câu 4 (So sánh – COMPARISON)

Một máy chủ nhận dữ liệu từ cáp mạng. Điểm khác nhau giữa việc tầng Physical và tầng Data Link làm trên máy chủ này là gì?

- A. Tầng Physical bóc header và trailer, tầng Data Link đổi tín hiệu thành bit
- B. Tầng Physical kiểm tra lỗi của frame, tầng Data Link chỉ đọc địa chỉ IP
- C. Tầng Physical đổi tín hiệu thành bit, tầng Data Link ghép frame, kiểm tra rồi bóc header và trailer
- D. Tầng Physical và tầng Data Link cùng đọc địa chỉ MAC, chỉ khác tốc độ xử lý

**Đáp án: C**

**Giải thích:** Tầng Physical chỉ đổi tín hiệu thành bit, không đọc địa chỉ và không kiểm tra lỗi. Tầng Data Link ghép bit thành frame, dùng trailer để kiểm tra, rồi bóc header và trailer để giao packet lên tầng Network.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò hai tầng dưới cùng: tầng 1 tín hiệu hóa, tầng 2 đóng gói và tháo gói frame.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một sinh viên dự đoán: "Khi đóng gói, tầng Data Link của máy gửi sẽ chỉnh lại IP đích trong packet cho khớp với máy nhận trong LAN". Nhận định nào đúng về dự đoán này?

- A. Đúng, vì tầng Data Link là tầng phụ trách mọi loại địa chỉ
- B. Sai, vì tầng Data Link chỉ thêm header và trailer bao quanh, packet bên trong giữ nguyên
- C. Đúng, vì IP đích phải đổi thành MAC đích trước khi ra cáp
- D. Sai, vì IP đích chỉ được chỉnh ở tầng Physical khi tín hiệu hóa

**Đáp án: B**

**Giải thích:** Tầng 2 đóng gói bằng cách bọc packet trong header và trailer của mình; nó không sửa nội dung packet. IP đích do tầng 3 ghi và vẫn nằm nguyên trong packet khi frame đi trên cáp.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khái niệm đóng gói: mỗi tầng chỉ thêm phần của mình bên ngoài dữ liệu nhận từ tầng trên, không sửa phần đó.
