# Quiz Lesson 02 – Xác định kích thước mạng con

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Khi xác định kích thước mạng con theo VLSM, một yêu cầu được đổi thành k bit host. Đại lượng 2^k của yêu cầu đó cho biết điều gì?

- A. Số host tối đa gán được cho máy tính trong mạng con
- B. Số địa chỉ mạng con chiếm trong khối, gồm cả địa chỉ mạng và broadcast
- C. Số mạng con có thể tạo ra từ khối được cấp ban đầu
- D. Số bit thuộc phần mạng trong địa chỉ của mạng con đó

**Đáp án: B**

**Giải thích:** Mạng con có k bit host chiếm 2^k địa chỉ trong khối; trong đó 2^k - 2 địa chỉ gán được cho thiết bị. Số bit phần mạng là 32 - k.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai đại lượng của một mạng con: số địa chỉ 2^k (dùng để kiểm tra khối) và số host tối đa 2^k - 2 (dùng để chọn cỡ).

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một kỹ thuật viên nhận khối /22 và danh sách năm yêu cầu số host. Trình tự đúng của bước 1 trong VLSM là gì?

- A. Cấp địa chỉ cho mạng đầu danh sách, rồi đổi các yêu cầu còn lại ra prefix
- B. Cộng số host của năm yêu cầu, rồi chia đều khối thành năm mạng con
- C. Sắp xếp theo số host, cấp địa chỉ, rồi mới tính prefix cho từng mạng
- D. Đổi từng yêu cầu ra prefix, xếp từ lớn đến nhỏ, rồi cộng số địa chỉ so với khối

**Đáp án: D**

**Giải thích:** Bước 1 gồm ba việc theo thứ tự: tìm prefix cho từng yêu cầu, sắp xếp từ lớn đến nhỏ, kiểm tra tổng số địa chỉ có vừa khối. Cấp địa chỉ cụ thể là bước 2.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại bước 1 của VLSM: xác định kích thước và kiểm tra tổng trước, chưa cấp địa chỉ nào.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bảng kích thước của bốn mạng con trong khối `10.0.0.0/23` (512 địa chỉ):

```text
Yêu cầu   Host cần   Prefix   Số địa chỉ
M1        200        /24      256
M2        100        /25      128
M3        50         /26      64
M4        10         /28      16
```

Kết luận nào đúng?

- A. Tổng 464 địa chỉ, vừa khối, dư 48
- B. Tổng 360 địa chỉ, vừa khối, dư 152
- C. Tổng 464 địa chỉ, vượt khối 48
- D. Tổng 512 địa chỉ, vừa đúng khối, dư 0

**Đáp án: A**

**Giải thích:** Cộng cột số địa chỉ: 256 + 128 + 64 + 16 = 464, không vượt 512, dư 48. 360 là tổng số host cần, không dùng để kiểm tra khối.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách kiểm tra tổng: cộng số địa chỉ 2^k của các mạng con rồi so với số địa chỉ của khối.

## Câu 4 (So sánh – COMPARISON)

Phòng X cần 126 host, phòng Y cần 127 host. Kích thước mạng con của hai phòng khác nhau thế nào?

- A. Cả hai dùng /25, mỗi mạng chiếm 128 địa chỉ
- B. Cả hai dùng /24, mỗi mạng chiếm 256 địa chỉ
- C. Phòng X dùng /25 (128 địa chỉ), phòng Y dùng /24 (256 địa chỉ)
- D. Phòng X dùng /24 (256 địa chỉ), phòng Y dùng /25 (128 địa chỉ)

**Đáp án: C**

**Giải thích:** 126 không nhỏ hơn 126 nên phòng X dùng /25. Phòng Y cần 127, lớn hơn 126, nên phải lấy 254, tức /24; chỉ thêm một host mà số địa chỉ chiếm gấp đôi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quy tắc chọn số nhỏ nhất không nhỏ hơn số host cần trên dãy 2^k - 2, đặc biệt ở các giá trị sát ngưỡng.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một khối /24 phải chứa ba mạng 120, 120 và 2 host. Kỹ thuật viên cộng 120 + 120 + 2 = 242, thấy nhỏ hơn 254 nên báo là vừa. Kết quả kiểm tra đúng là gì?

- A. Vừa, vì 242 host nhỏ hơn 254 host của khối /24
- B. Không vừa, vì cần 128 + 128 + 4 = 260 địa chỉ, vượt 256
- C. Vừa, vì 128 + 128 + 4 = 260 nhỏ hơn 2^9 = 512
- D. Không vừa, vì khối /24 không chia được thành mạng /30

**Đáp án: B**

**Giải thích:** 120 host cần /25 (128 địa chỉ), 2 host cần /30 (4 địa chỉ). Tổng 260 vượt 256 địa chỉ của khối /24, nên khối không đủ dù tổng số host chỉ là 242.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách kiểm tra khối: cộng số địa chỉ 2^k mà mỗi mạng con chiếm, không cộng số host cần, rồi so với 2^(32 - n) của khối.
