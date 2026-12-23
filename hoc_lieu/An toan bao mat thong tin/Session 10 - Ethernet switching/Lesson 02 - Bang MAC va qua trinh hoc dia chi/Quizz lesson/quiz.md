# Quiz Lesson 02 – Bảng MAC và quá trình học địa chỉ

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Kết quả lệnh `show mac address-table` trên một switch Cisco có dòng `1    aa00.0000.0021    DYNAMIC     Fa0/4`. Giá trị `DYNAMIC` cho biết điều gì về dòng này?

- A. Dòng do quản trị viên gõ tay và không bao giờ hết hạn
- B. Cổng `Fa0/4` đang chạy ở tốc độ thay đổi theo tải
- C. Dòng do switch tự học từ frame đi vào cổng `Fa0/4`
- D. Địa chỉ MAC này thay đổi mỗi lần máy khởi động lại

**Đáp án: C**

**Giải thích:** `DYNAMIC` là loại dòng switch tự học từ MAC nguồn của frame đi vào. Dòng loại này có thời gian lưu và bị xóa khi hết hạn.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại các cột của bảng MAC trên switch Cisco: Vlan, Mac Address, Type và Ports, và ý nghĩa của loại `DYNAMIC`.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Bảng MAC của một switch ghi máy K ở cổng `Fa0/3`. Máy K được cắm sang cổng `Fa0/9` rồi gửi một frame. Switch xử lý MAC nguồn của frame này thế nào?

- A. Thấy MAC đã có nhưng khác cổng vào, sửa dòng thành `Fa0/9`
- B. Giữ dòng ở `Fa0/3` và thêm một dòng thứ hai ở `Fa0/9`
- C. Bỏ qua frame, chờ dòng ở `Fa0/3` hết hạn rồi mới học
- D. Xóa dòng ở `Fa0/3` và không ghi gì cho tới frame tiếp theo

**Đáp án: A**

**Giải thích:** Một MAC chỉ nằm ở một cổng. Khi MAC nguồn đã có trong bảng nhưng frame đi vào cổng khác, switch cập nhật cổng của dòng đó thành cổng vào mới.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ba trường hợp khi học MAC nguồn: chưa có thì thêm, có cùng cổng thì đếm lại thời gian, có khác cổng thì cập nhật cổng.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một switch Cisco dùng aging time mặc định 300 giây. Bảng ghi giờ nhận frame cuối của từng MAC; sau đó không có frame mới nào:

```text
Địa chỉ MAC       Cổng     Frame cuối lúc
aa00.0000.0031    Fa0/2    14:00:00
aa00.0000.0032    Fa0/3    14:02:30
aa00.0000.0033    Fa0/4    14:04:10
```

Lúc 14:06:00, bảng còn những dòng nào?

- A. Cả ba dòng, vì chưa dòng nào quá 10 phút
- B. Chỉ dòng `aa00.0000.0031`, vì nó được học sớm nhất
- C. Không còn dòng nào, vì đã qua 300 giây từ 14:00:00
- D. Dòng `aa00.0000.0032` và `aa00.0000.0033`

**Đáp án: D**

**Giải thích:** Dòng `...0031` hết hạn lúc 14:05:00 nên đã bị xóa. Dòng `...0032` hết hạn lúc 14:07:30 và dòng `...0033` lúc 14:09:10, nên lúc 14:06:00 cả hai vẫn còn.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại aging time: mỗi dòng có đồng hồ riêng, tính từ frame cuối mang MAC nguồn đó, và bị xóa khi đủ 300 giây.

## Câu 4 (So sánh – COMPARISON)

Một frame đi vào cổng `Fa0/6` của switch. Trong quá trình học địa chỉ, MAC nguồn và MAC đích của frame được dùng khác nhau thế nào?

- A. MAC đích được ghi vào bảng cùng `Fa0/6`; MAC nguồn chỉ dùng để tra cứu
- B. MAC nguồn được ghi vào bảng cùng `Fa0/6`; MAC đích không được ghi vào bảng
- C. Cả hai MAC đều được ghi vào bảng, cùng ứng với cổng `Fa0/6`
- D. Không MAC nào được ghi, switch chỉ ghi lại số cổng `Fa0/6`

**Đáp án: B**

**Giải thích:** Frame chỉ cho switch biết người gửi đang ở cổng nào, nên switch ghi MAC nguồn cùng cổng vào. MAC đích không cho biết máy đích ở cổng nào nên không được học.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại nguyên tắc học địa chỉ: switch học từ MAC nguồn và cổng vào, không học từ MAC đích.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Bảng MAC của một switch đang có 9 dòng do tự học. Kỹ thuật viên khởi động lại switch và dự đoán ngay sau khi khởi động, `show mac address-table` vẫn hiện đủ 9 dòng đó. Dự đoán nào đúng?

- A. Đúng, vì bảng MAC được ghi vào bộ nhớ lâu dài sau mỗi frame
- B. Đúng, vì các dòng chỉ bị xóa khi đủ 300 giây không có frame
- C. Sai, vì bảng trống sau khi khởi động lại và switch phải học lại
- D. Sai, vì switch chỉ giữ lại dòng của các cổng uplink

**Đáp án: C**

**Giải thích:** Các dòng tự học không được giữ khi switch khởi động lại. Bảng bắt đầu trống và được xây lại từ MAC nguồn của các frame mới.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại đặc điểm của bảng MAC: các dòng tự học chỉ tồn tại khi switch đang chạy, khởi động lại thì phải học lại từ đầu.
