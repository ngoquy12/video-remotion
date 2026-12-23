# Quiz Lesson 01 – Khái niệm VLSM và CIDR

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một công ty nhận khối `172.16.0.0/23` và chia thành ba mạng con: `172.16.0.0/24`, `172.16.1.0/26`, `172.16.1.64/30`. Đặc điểm nào cho thấy đây là cách chia VLSM?

- A. Cả ba mạng con có chung subnet mask 255.255.255.0
- B. Mỗi mạng con dùng prefix mặc định của lớp địa chỉ
- C. Các mạng con trong cùng khối có prefix khác nhau
- D. Các mạng con lấy thêm địa chỉ nằm ngoài khối /23

**Đáp án: C**

**Giải thích:** VLSM (mặt nạ mạng con có độ dài thay đổi) cho mỗi mạng con trong cùng khối một prefix riêng; ở đây có /24, /26 và /30. Ba mạng con đều nằm trong `172.16.0.0/23`.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại định nghĩa VLSM: các mạng con nằm trong cùng một khối được cấp nhưng có độ dài prefix khác nhau tùy số host.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Kỹ thuật viên cần chọn prefix cho một mạng có h host. Trình tự nào đúng?

- A. Tìm số nhỏ nhất trên dãy 2^k - 2 không nhỏ hơn h, lấy k của số đó, rồi tính prefix 32 - k
- B. Tìm số lớn nhất trên dãy 2^k - 2 không lớn hơn h, lấy k của số đó, rồi tính prefix 32 - k
- C. Tìm số nhỏ nhất trên dãy 2^k không nhỏ hơn h, lấy k của số đó, rồi dùng k làm prefix
- D. Lấy prefix mặc định /24, rồi chia đôi mạng nhiều lần cho tới khi còn đúng h địa chỉ

**Đáp án: A**

**Giải thích:** Mạng có k bit host gán được 2^k - 2 host. Số nhỏ nhất không nhỏ hơn h cho mạng vừa đủ và ít thừa nhất; prefix là số bit còn lại cho phần mạng, 32 - k.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quy tắc chọn kích thước mạng con: dò dãy số host tối đa 2^k - 2, chọn số nhỏ nhất không nhỏ hơn nhu cầu, prefix bằng 32 trừ số bit host.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một bảng chọn kích thước có ba cột như sau:

```text
k   2^k   2^k - 2   Prefix
5   32    30        /27
6   64    62        /26
7   128   126       /25
```

Một mạng cần 100 host. Theo bảng, chọn prefix nào và còn thừa bao nhiêu địa chỉ khả dụng?

- A. /26, thừa 0 địa chỉ vì 64 gần với 100
- B. /27, thừa 2 địa chỉ vì 30 nhỏ nhất trong bảng
- C. /25, thừa 28 địa chỉ vì 128 - 100 = 28
- D. /25, thừa 26 địa chỉ vì 126 - 100 = 26

**Đáp án: D**

**Giải thích:** Trên cột 2^k - 2, 30 và 62 nhỏ hơn 100, 126 là số nhỏ nhất không nhỏ hơn 100, nên chọn /25. Số địa chỉ khả dụng thừa là 126 - 100 = 26; 128 còn gồm địa chỉ mạng và broadcast.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đọc bảng 2^k và 2^k - 2: so nhu cầu với cột số host tối đa, phần thừa tính trên số địa chỉ khả dụng.

## Câu 4 (So sánh – COMPARISON)

Một phòng ban có 25 người dùng. Phương án thứ nhất cấp theo lớp C (/24); phương án thứ hai cấp theo VLSM. Số địa chỉ khả dụng bỏ trống của hai phương án khác nhau thế nào?

- A. Lớp C thừa 231 địa chỉ, VLSM với /28 thừa 0 địa chỉ
- B. Lớp C thừa 229 địa chỉ, VLSM với /27 thừa 5 địa chỉ
- C. Lớp C thừa 254 địa chỉ, VLSM với /27 thừa 7 địa chỉ
- D. Lớp C thừa 229 địa chỉ, VLSM với /26 thừa 37 địa chỉ

**Đáp án: B**

**Giải thích:** /24 có 254 host, thừa 254 - 25 = 229. Với VLSM, 30 là số nhỏ nhất trên dãy 2^k - 2 không nhỏ hơn 25, nên chọn /27, thừa 30 - 25 = 5. /28 chỉ có 14 host, không đủ.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại sự khác nhau giữa classful và VLSM: classful chỉ có cỡ cố định, VLSM chọn cỡ vừa đủ theo dãy 2^k - 2.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một kỹ thuật viên cần mạng cho 32 camera, thấy 2^5 = 32 nên cấp prefix /27. Khi cắm đủ 32 camera, điều gì xảy ra?

- A. Đủ địa chỉ, vì mạng /27 có đúng 32 địa chỉ gán được cho thiết bị
- B. Thừa 2 địa chỉ, vì router tự cấp thêm địa chỉ mạng và broadcast
- C. Thiếu 2 địa chỉ, vì /27 chỉ có 30 địa chỉ khả dụng; cần chọn /26
- D. Thiếu 32 địa chỉ, vì /27 chỉ dành cho mạng nối hai router

**Đáp án: C**

**Giải thích:** /27 có 32 địa chỉ nhưng địa chỉ mạng gốc và broadcast không gán cho thiết bị, còn 30. 30 nhỏ hơn 32 nên phải lấy số tiếp theo là 62, prefix /26.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại công thức số host tối đa 2^k - 2: chọn kích thước trên dãy số host, không chọn trên dãy số địa chỉ 2^k.
