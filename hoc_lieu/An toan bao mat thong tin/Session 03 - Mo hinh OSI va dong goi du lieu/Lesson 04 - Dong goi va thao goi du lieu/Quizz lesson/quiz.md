# Quiz Lesson 04 – Đóng gói và tháo gói dữ liệu

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên mô tả cấu tạo một frame Ethernet khi giới thiệu cho thực tập sinh. Mô tả nào đúng?

- A. Header tầng 4, rồi segment, rồi trailer tầng 4 ở cuối
- B. Header tầng 2, rồi packet, rồi trailer tầng 2 ở cuối
- C. Header tầng 3, rồi frame, rồi trailer tầng 3 ở cuối
- D. Header tầng 2, rồi data, không có trailer ở cuối

**Đáp án: B**

**Giải thích:** Tầng 2 thêm header phía trước và trailer phía sau vào packet, tạo thành frame. Trailer chỉ có ở tầng 2.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quá trình đóng gói: tầng 4 tạo segment, tầng 3 tạo packet, tầng 2 thêm header và trailer vào packet để tạo frame.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một máy chủ web nhận tín hiệu từ cáp mạng của một yêu cầu gửi tới nó. Dữ liệu được tháo gói theo trình tự nào?

- A. data, segment, packet, frame, bit
- B. frame, bit, packet, segment, data
- C. bit, packet, frame, segment, data
- D. bit, frame, packet, segment, data

**Đáp án: D**

**Giải thích:** Tháo gói đi từ tầng 1 lên: tín hiệu (bit) thành frame, bỏ phần tầng 2 còn packet, bỏ phần tầng 3 còn segment, bỏ phần tầng 4 còn data cho ứng dụng.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại tháo gói: máy nhận đi từ dưới lên, mỗi tầng bỏ phần đầu của mình theo thứ tự tầng 1, 2, 3, 4.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Máy A ở LAN 1 gửi cho máy B ở LAN 2, đi qua router R1 rồi router R2. Địa chỉ các thiết bị như sau:

```text
Máy A          IP 192.168.0.10    MAC 0A
R1 (phía A)                       MAC 1A
R2 (phía B)                       MAC 1B
Máy B          IP 192.168.20.20   MAC 0B
```

Frame chở bản tin này trên LAN 2, từ R2 tới máy B, mang những địa chỉ nào?

- A. MAC nguồn 1B, MAC đích 0B, IP nguồn 192.168.0.10, IP đích 192.168.20.20
- B. MAC nguồn 0A, MAC đích 0B, IP nguồn 192.168.0.10, IP đích 192.168.20.20
- C. MAC nguồn 1B, MAC đích 0B, IP nguồn 192.168.20.1, IP đích 192.168.20.20
- D. MAC nguồn 0A, MAC đích 1A, IP nguồn 192.168.0.10, IP đích 192.168.20.20

**Đáp án: A**

**Giải thích:** R2 đóng frame mới cho LAN 2 nên MAC nguồn là 1B của R2, MAC đích là 0B của máy B. Packet giữ nguyên nên IP nguồn và IP đích vẫn là của máy A và máy B.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại việc router làm với bản tin: bỏ frame cũ, giữ nguyên packet, đóng frame mới; MAC đổi theo từng đoạn, IP giữ nguyên.

## Câu 4 (So sánh – COMPARISON)

Một máy trong LAN văn phòng gửi hai bản tin: một tới máy in cùng LAN, một tới máy chủ ở chi nhánh khác. Khi frame vừa rời máy gửi, MAC đích của hai bản tin khác nhau thế nào?

- A. Cả hai đều mang MAC của router văn phòng
- B. Cả hai đều mang MAC của chính máy đích
- C. Bản tin tới máy in mang MAC máy in; bản tin tới chi nhánh mang MAC router
- D. Bản tin tới máy in mang MAC router; bản tin tới chi nhánh mang MAC máy chủ

**Đáp án: C**

**Giải thích:** Đích cùng LAN thì MAC đích là của máy đích. Đích ở mạng khác thì MAC đích là của default gateway (router); IP đích vẫn là của máy chủ ở chi nhánh.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại truyền thông trong cùng LAN và giữa hai LAN: MAC đích chỉ thiết bị kế tiếp trong đoạn mạng, IP đích chỉ máy đích cuối cùng.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Do cấu hình sai, một máy đặt MAC đích của frame là MAC của máy đích nằm ở LAN khác, thay vì MAC của router. Dự đoán kết quả nào đúng?

- A. Router đọc IP đích, sửa lại MAC rồi chuyển tiếp như bình thường
- B. Router thấy MAC đích không phải của mình nên bỏ frame, bản tin không tới đích
- C. Switch đọc IP đích và tự chuyển frame thẳng sang LAN kia
- D. Máy đích ở LAN kia vẫn nhận được vì MAC đích đã đúng là của nó

**Đáp án: B**

**Giải thích:** Trong LAN của máy gửi không có thiết bị nào mang MAC đó. Router chỉ nhận frame có MAC đích là của mình, nên frame bị bỏ và packet không được đưa sang mạng kia.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò default gateway: khi đích ở mạng khác, MAC đích phải là của router để router nhận frame và chuyển packet đi tiếp.
