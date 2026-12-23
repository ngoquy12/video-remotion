# Quiz Lesson 04 – Phân tích địa chỉ mạng và broadcast

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Phòng thí nghiệm của một trường đại học dùng mạng con `172.16.5.64/26`. Địa chỉ `172.16.5.64` đóng vai trò gì trong mạng con này?

- A. Địa chỉ host đầu tiên, thường gán cho router của phòng
- B. Địa chỉ broadcast, gửi gói tin tới mọi máy trong phòng
- C. Địa chỉ mạng, vì 6 bit host của nó đều bằng 0
- D. Địa chỉ host bình thường, vì octet cuối khác 0

**Đáp án: C**

**Giải thích:** Với /26, phần host là 6 bit cuối của octet 4. 64 = 01|000000, phần host toàn 0 nên đây là địa chỉ mạng. Broadcast của mạng con này là `172.16.5.127`.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách phân loại địa chỉ: phần host toàn 0 là địa chỉ mạng, toàn 1 là broadcast, còn lại là host.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Kỹ thuật viên cần chia mạng `172.16.0.0/22` thành bốn mạng con bằng nhau và lập bảng địa chỉ mạng, broadcast. Trình tự nào đúng?

- A. Tính số bit mượn k = 2, rồi prefix mới /24, rồi liệt kê tổ hợp 00, 01, 10, 11, cuối cùng đặt phần host toàn 0 và toàn 1 cho từng mạng con
- B. Chia octet cuối cho 4 để có bước nhảy 64, rồi giữ prefix /22 cho cả bốn mạng con
- C. Liệt kê địa chỉ broadcast trước, rồi suy ra số bit mượn, cuối cùng mới tính prefix mới
- D. Tính prefix mới bằng 22 - 2 = /20, rồi liệt kê bốn mạng con từ `172.16.0.0`

**Đáp án: A**

**Giải thích:** Bốn mạng con cần 2^k = 4 nên k = 2 và prefix mới là /24. Mỗi tổ hợp bit mượn cho một mạng con: `172.16.0.0/24`, `172.16.1.0/24`, `172.16.2.0/24`, `172.16.3.0/24`, rồi đặt phần host toàn 0 và toàn 1.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại các bước mượn bit: tìm k từ số mạng con, cộng k vào prefix, liệt kê tổ hợp bit mượn rồi mới tính địa chỉ mạng và broadcast.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bảng chia mạng `10.8.0.0/24` thành bốn mạng con /26 còn thiếu một ô:

```text
Mạng con        Địa chỉ mạng   Broadcast
10.8.0.0/26     10.8.0.0       10.8.0.63
10.8.0.64/26    10.8.0.64      10.8.0.127
10.8.0.128/26   10.8.0.128     ?
10.8.0.192/26   10.8.0.192     10.8.0.255
```

Ô còn thiếu là địa chỉ nào?

- A. `10.8.0.255`
- B. `10.8.0.129`
- C. `10.8.0.190`
- D. `10.8.0.191`

**Đáp án: D**

**Giải thích:** Mạng con `10.8.0.128/26` có 6 bit host; đặt toàn 1 được octet 4 là 10|111111 = 191. Đó cũng là địa chỉ mạng con kế tiếp `10.8.0.192` trừ 1.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại địa chỉ broadcast của một mạng con: giữ bit mạng và bit mượn, đặt phần host toàn 1, hoặc lấy địa chỉ mạng con kế tiếp trừ 1.

## Câu 4 (So sánh – COMPARISON)

Một nhóm dự án có 30 người dùng. Quản trị viên so sánh hai phương án cấp mạng /25 và /26. Nhận định nào đúng?

- A. /25 thừa 32 địa chỉ, /26 thừa 96 địa chỉ, nên /25 tiết kiệm hơn
- B. /25 thừa 96 địa chỉ, /26 thừa 32 địa chỉ, nên /26 tiết kiệm hơn mà vẫn đủ
- C. Hai phương án thừa bằng nhau vì đều chứa được 30 người dùng
- D. /26 không đủ cho 30 người nên bắt buộc phải cấp /25

**Đáp án: B**

**Giải thích:** /25 có 126 host, thừa 126 - 30 = 96. /26 có 62 host, thừa 62 - 30 = 32. Cả hai đều đủ nhưng /26 để lại nhiều địa chỉ hơn cho mạng khác.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách tính địa chỉ thừa: số host tối đa 2^(32 - n) - 2 trừ số người dùng, rồi chọn mạng nhỏ nhất vẫn đủ.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Trong mạng `172.16.8.0/21`, một học viên loại địa chỉ `172.16.10.0` khỏi danh sách cấp cho máy vì "octet cuối bằng 0 nên là địa chỉ mạng". Nhận định nào đúng?

- A. Đúng, vì mọi địa chỉ có octet cuối bằng 0 đều là địa chỉ mạng
- B. Đúng, vì `172.16.10.0` là broadcast của mạng `172.16.8.0/21`
- C. Sai, vì `172.16.10.0` nằm ngoài mạng `172.16.8.0/21`
- D. Sai, vì phần host 11 bit của `172.16.10.0` là `010 00000000`, không toàn 0, nên đây là địa chỉ host hợp lệ

**Đáp án: D**

**Giải thích:** Với /21, phần host gồm 3 bit cuối của octet 3 và cả octet 4. Octet 3 là 10 = 00001|010, phần host không toàn 0 nên đây là host. Địa chỉ mạng là `172.16.8.0`, broadcast là `172.16.15.255`.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách phân loại địa chỉ theo phần host: đặt đường kẻ theo prefix, xét toàn bộ phần host chứ không chỉ octet cuối.
