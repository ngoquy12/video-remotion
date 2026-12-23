# Quiz Lesson 03 – Tính toán số host và subnet

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một máy chủ trong mạng nội bộ của trường học được cấu hình địa chỉ `172.16.100.50/21`. Con số 21 sau dấu `/` cho biết điều gì?

- A. Máy chủ này là máy thứ 21 trong mạng nội bộ của trường
- B. 21 bit đầu của địa chỉ là phần mạng, 11 bit còn lại là phần host
- C. Mạng nội bộ này có tối đa 21 địa chỉ gán được cho máy
- D. 21 bit cuối của địa chỉ là phần mạng, 11 bit đầu là phần host

**Đáp án: B**

**Giải thích:** Số sau dấu `/` là prefix length: số bit đầu thuộc phần mạng. Với /21, 21 bit đầu là phần mạng và 32 - 21 = 11 bit sau là phần host.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khái niệm prefix length: nó đếm số bit đầu thuộc phần mạng, không phải số thứ tự máy hay số host.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Kỹ thuật viên cần phân tích địa chỉ `10.1.37.9/20` để biết mạng gốc, số host tối đa và dải địa chỉ dùng được. Thứ tự tính nào đúng?

- A. Tính số host tối đa, rồi AND để tìm mạng gốc, rồi đọc prefix length, cuối cùng tìm địa chỉ khả dụng
- B. Tìm địa chỉ khả dụng đầu và cuối, rồi suy ra mạng gốc, rồi đếm số host, cuối cùng đọc prefix
- C. Đặt octet cuối bằng 0 để ra mạng gốc, rồi đọc prefix length, rồi tính số host và địa chỉ khả dụng
- D. Đọc prefix length, rồi AND với subnet mask ra mạng gốc, rồi tính số host, cuối cùng tìm địa chỉ khả dụng đầu và cuối

**Đáp án: D**

**Giải thích:** Prefix length cho vị trí đường kẻ giữa phần mạng và phần host. Có đường kẻ mới AND ra mạng gốc, đếm bit host để tính số host, rồi lấy mạng gốc + 1 và broadcast - 1.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quy trình 4 bước: prefix length, mạng gốc, số host tối đa, địa chỉ khả dụng đầu và cuối; bước sau dùng kết quả của bước trước.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bảng bit dưới đây phân tích địa chỉ `10.1.37.9/20`, dấu `|` là đường kẻ sau bit 20:

```text
Địa chỉ      00001010.00000001.0010|0101.00001001
Mask /20     11111111.11111111.1111|0000.00000000
```

Mạng gốc của địa chỉ này là gì?

- A. `10.1.32.0/20`
- B. `10.1.37.0/20`
- C. `10.1.36.0/20`
- D. `10.1.0.0/20`

**Đáp án: A**

**Giải thích:** Octet 3 là 00100101; AND với 11110000 được 00100000 = 32. Octet 4 thuộc phần host nên thành 0, mạng gốc là `10.1.32.0/20`.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại phép AND với subnet mask: bit mạng giữ nguyên, bit host thành 0, kể cả các bit host nằm trong octet bị đường kẻ cắt qua.

## Câu 4 (So sánh – COMPARISON)

Một công ty phân vân giữa hai mạng `10.1.32.0/20` và `10.1.32.0/21`. Nhận định nào đúng khi so sánh kích thước hai mạng?

- A. Mạng /21 lớn hơn vì prefix lớn hơn, có 4094 host so với 2046 host của /20
- B. Hai mạng bằng nhau vì cùng bắt đầu từ địa chỉ `10.1.32.0`
- C. Mạng /20 lớn hơn vì có nhiều hơn 1 bit host, 4094 host so với 2046 host của /21
- D. Mạng /20 lớn hơn mạng /21 khoảng 1 host vì chỉ khác nhau 1 bit

**Đáp án: C**

**Giải thích:** /20 có 12 bit host: 2^12 - 2 = 4094. /21 có 11 bit host: 2^11 - 2 = 2046. Thêm 1 bit host thì tổng số địa chỉ gấp đôi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quan hệ giữa prefix và kích thước mạng: prefix càng nhỏ thì phần host càng nhiều bit và mạng càng lớn.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một học viên cần chia mạng `172.16.0.0/16` thành hai mạng con bằng nhau và ghi kết quả là hai mạng `/15`. Kết luận nào đúng?

- A. Sai, vì mạng con phải có prefix lớn hơn; kết quả đúng là `172.16.0.0/17` và `172.16.128.0/17`
- B. Đúng, vì chia đôi một mạng thì prefix giảm đi 1
- C. Sai, kết quả đúng là `172.16.0.0/32` và `172.16.128.0/32`
- D. Đúng, vì mạng /15 có ít host hơn mạng /16 nên nằm vừa bên trong

**Đáp án: A**

**Giải thích:** Mạng con nằm trọn trong mạng được chia nên phải có prefix lớn hơn. Chuyển bit 17 sang phần mạng: bit 17 bằng 0 cho `172.16.0.0/17`, bằng 1 cho `172.16.128.0/17`.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách chia đôi một mạng: chuyển 1 bit host sang phần mạng nên prefix tăng 1, và prefix nhỏ hơn nghĩa là mạng lớn hơn.
