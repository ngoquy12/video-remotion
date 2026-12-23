# Quiz Lesson 04 – Môi trường truyền dẫn mạng

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên dùng sợi cáp xoắn đôi Ethernet để nối máy tính để bàn với switch của văn phòng. Dữ liệu đi trên sợi cáp này ở dạng tín hiệu nào?

- A. Xung ánh sáng đi trong sợi quang
- B. Tín hiệu điện đi trong dây đồng
- C. Sóng điện từ lan trong không gian
- D. Xung ánh sáng phát ra từ laser

**Đáp án: B**

**Giải thích:** Cáp xoắn đôi Ethernet là một loại cáp đồng, và cáp đồng truyền tín hiệu điện. Xung ánh sáng là tín hiệu của cáp quang, sóng điện từ là tín hiệu của môi trường vô tuyến.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại dạng tín hiệu của ba môi trường truyền dẫn: cáp đồng mang tín hiệu điện, cáp quang mang xung ánh sáng, vô tuyến mang sóng điện từ.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Điện thoại của một khách gửi dữ liệu qua Wi-Fi tới access point. Access point nối với switch bằng cáp xoắn đôi Ethernet, và switch nối sang phòng máy chủ bằng cáp quang. Trên đường đi, dữ liệu lần lượt ở những dạng tín hiệu nào?

- A. Tín hiệu điện, rồi sóng điện từ, rồi xung ánh sáng
- B. Sóng điện từ, rồi xung ánh sáng, rồi tín hiệu điện
- C. Xung ánh sáng, rồi tín hiệu điện, rồi sóng điện từ
- D. Sóng điện từ, rồi tín hiệu điện, rồi xung ánh sáng

**Đáp án: D**

**Giải thích:** Wi-Fi là vô tuyến nên đoạn đầu là sóng điện từ. Cáp xoắn đôi Ethernet là cáp đồng nên đoạn giữa là tín hiệu điện. Cáp quang truyền xung ánh sáng ở đoạn cuối.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách ghép từng môi trường với dạng tín hiệu của nó, rồi xếp theo đúng thứ tự các đoạn mà dữ liệu đi qua.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một kỹ thuật viên ghi lại ba đoạn cáp sau khi khảo sát tòa nhà:

```text
Đoạn 1: cáp xoắn đôi Ethernet, đi sát động cơ thang máy
Đoạn 2: cáp quang, đi sát động cơ thang máy
Đoạn 3: cáp xoắn đôi Ethernet, đi trong phòng làm việc, xa động cơ
```

Xét riêng nhiễu điện từ, đoạn nào cần được xem lại trước tiên?

- A. Đoạn 1, vì tín hiệu điện đi sát nguồn gây nhiễu
- B. Đoạn 2, vì xung ánh sáng đi sát nguồn gây nhiễu
- C. Đoạn 3, vì cáp đồng luôn bị nhiễu ở mọi vị trí
- D. Đoạn 2, vì cáp quang dùng laser làm nguồn sáng

**Đáp án: A**

**Giải thích:** Cáp đồng truyền tín hiệu điện và chịu ảnh hưởng của nhiễu điện từ, mà động cơ là nguồn gây nhiễu ở gần. Đoạn 2 truyền xung ánh sáng chứ không truyền tín hiệu điện; đoạn 3 nằm xa nguồn nhiễu.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai điều ảnh hưởng tới cáp đồng: khoảng cách và nhiễu điện từ từ các thiết bị điện ở gần.

## Câu 4 (So sánh – COMPARISON)

Quản trị viên yêu cầu thay một đoạn cáp xoắn đôi Ethernet bằng cáp quang. Sau khi thay, điểm khác biệt cơ bản về cách truyền dữ liệu trên đoạn này là gì?

- A. Trước truyền sóng điện từ trong không gian, sau truyền tín hiệu điện
- B. Trước truyền xung ánh sáng qua sợi quang, sau truyền tín hiệu điện
- C. Trước truyền tín hiệu điện, sau truyền xung ánh sáng qua sợi quang
- D. Trước truyền tín hiệu điện, sau truyền sóng điện từ trong không gian

**Đáp án: C**

**Giải thích:** Cáp xoắn đôi Ethernet là cáp đồng nên truyền tín hiệu điện. Cáp quang truyền xung ánh sáng qua sợi quang, với nguồn sáng thường là LED hoặc laser.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khác biệt giữa cáp đồng và cáp quang: một bên dùng tín hiệu điện, một bên dùng xung ánh sáng; cả hai đều không phải vô tuyến.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một kỹ thuật viên thử Wi-Fi ngay cạnh access point, thấy tải trang tốt, rồi cam kết rằng phòng họp sau vách kính ở cuối tầng cũng dùng tốt. Nhận định nào đúng về cam kết này?

- A. Chưa đủ căn cứ, vì vật cản và môi trường ở phòng họp đã khác
- B. Đủ căn cứ, vì mỗi access point có một phạm vi phủ sóng cố định
- C. Chắc chắn sai, vì sóng Wi-Fi không thể đi qua vách kính
- D. Đủ căn cứ, vì cùng một băng tần thì mọi vị trí nhận sóng như nhau

**Đáp án: A**

**Giải thích:** Phạm vi Wi-Fi không có một con số cố định mà phụ thuộc chuẩn, công suất, anten, băng tần, vật cản và môi trường triển khai. Kết quả cạnh access point không nói lên kết quả sau vách kính; phải thử tại phòng họp.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại các yếu tố quyết định phạm vi phủ sóng vô tuyến: khi vật cản hoặc môi trường thay đổi, kết quả cũng thay đổi nên cần thử tại vị trí sử dụng.
