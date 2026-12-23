# Quiz Lesson 05 – Thiết bị mạng và miền xung đột

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một frame Ethernet từ máy tính của nhân viên đi vào switch của văn phòng. Switch dựa vào thông tin nào để quyết định gửi frame ra cổng nào?

- A. Địa chỉ IP đích, tra trong bảng định tuyến
- B. Tên miền của máy đích, tra qua DNS
- C. Địa chỉ MAC đích, tra trong bảng MAC
- D. Số cổng TCP của dịch vụ, tra trong bộ đệm

**Đáp án: C**

**Giải thích:** Switch Ethernet chuyển tiếp frame theo bảng MAC: nó tra địa chỉ MAC đích của frame để tìm cổng tương ứng. Bảng định tuyến và địa chỉ IP là việc của router.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách switch chuyển tiếp frame: switch làm việc với địa chỉ MAC và bảng MAC, không dùng địa chỉ IP hay tên miền.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một switch vừa bật nguồn nên bảng MAC còn trống. Máy A ở cổng 1 gửi frame cho máy B ở cổng 10. Switch xử lý frame này theo trình tự nào?

- A. Ghi MAC của A với cổng 1, rồi gửi frame ra các cổng còn lại
- B. Ghi MAC của B với cổng 10, rồi gửi frame ra đúng cổng 10
- C. Gửi frame ra mọi cổng kể cả cổng 1, rồi ghi MAC của B
- D. Giữ frame trong bộ đệm, chờ tới khi B tự gửi frame đầu tiên

**Đáp án: A**

**Giải thích:** Switch học từ địa chỉ MAC nguồn nên ghi MAC của A cùng cổng 1. Địa chỉ MAC đích của B chưa có trong bảng, switch chưa biết B ở cổng nào nên gửi frame ra các cổng còn lại.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai việc switch làm với mỗi frame: học địa chỉ MAC nguồn ở cổng frame đi vào, rồi mới tra địa chỉ MAC đích để chuyển tiếp.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bảng MAC của một switch đang có ba dòng:

```text
Địa chỉ MAC          Cổng
AA:00:00:00:00:01    1
AA:00:00:00:00:02    2
AA:00:00:00:00:10    10
```

Một frame đi vào cổng 2, có MAC nguồn `AA:00:00:00:00:02` và MAC đích `AA:00:00:00:00:10`. Switch gửi frame này ra những cổng nào?

- A. Cổng 1 và cổng 10
- B. Mọi cổng, trừ cổng 2
- C. Chỉ riêng cổng 2
- D. Chỉ riêng cổng 10

**Đáp án: D**

**Giải thích:** Địa chỉ MAC đích `AA:00:00:00:00:10` đã có trong bảng và ứng với cổng 10, nên switch chỉ gửi frame ra cổng 10. Switch chỉ gửi ra các cổng còn lại khi MAC đích chưa có trong bảng.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách tra bảng MAC: tìm dòng có địa chỉ MAC đích của frame, cổng ghi trên dòng đó là cổng ra.

## Câu 4 (So sánh – COMPARISON)

Một phòng làm việc có bốn máy tính. Phương án thứ nhất nối cả bốn máy vào một Hub; phương án thứ hai nối bốn máy vào bốn cổng của một switch. Số collision domain của hai phương án khác nhau thế nào?

- A. Hub tạo 4 collision domain, switch tạo 1 collision domain
- B. Hub tạo 1 collision domain, switch tạo 4 collision domain
- C. Hub và switch đều tạo 1 collision domain chung
- D. Hub và switch đều tạo 4 collision domain riêng

**Đáp án: B**

**Giải thích:** Các cổng của Hub chia sẻ cùng một collision domain nên bốn máy nằm chung một miền. Mỗi cổng switch là một collision domain riêng nên bốn cổng cho bốn miền.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khái niệm collision domain: Hub lặp tín hiệu nên mọi cổng chung một miền, còn switch tách mỗi cổng thành một miền riêng.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một kỹ thuật viên đọc thấy switch của văn phòng có bộ đệm, liền ghi vào báo cáo rằng mọi cổng của switch này đều đang bật flow control. Nhận định nào đúng về kết luận đó?

- A. Đúng, vì bộ đệm và flow control là hai tên gọi của một cơ chế
- B. Đúng, vì switch chỉ dùng được bộ đệm khi flow control đã bật
- C. Chưa đúng, vì có bộ đệm không có nghĩa mọi cổng đều bật flow control
- D. Chưa đúng, vì switch có bộ đệm thì không bao giờ có flow control

**Đáp án: C**

**Giải thích:** Bộ đệm của switch giữ tạm frame khi có chênh lệch tốc độ hoặc nghẽn cổng. Điều đó không đồng nghĩa mọi cổng luôn có cơ chế flow control được bật; muốn biết phải kiểm tra từng cổng.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò bộ đệm của switch: bộ đệm xử lý lưu lượng khi nghẽn hoặc chênh tốc độ, còn flow control là cơ chế riêng, có thể bật hoặc không.
