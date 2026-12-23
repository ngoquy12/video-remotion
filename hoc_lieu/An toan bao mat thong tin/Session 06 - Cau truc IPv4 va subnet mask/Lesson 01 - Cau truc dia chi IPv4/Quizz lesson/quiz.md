# Quiz Lesson 01 – Cấu trúc địa chỉ IPv4

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một tài liệu thiết kế mạng ghi dải của phòng kế toán là `172.16.0.0/16`. Thành phần `/16` trong ký hiệu này cho biết điều gì?

- A. Dải này gồm đúng 16 máy tính đang hoạt động
- B. 16 bit đầu của địa chỉ là phần mạng của dải
- C. Octet cuối của mọi địa chỉ trong dải bằng 16
- D. 16 bit cuối của địa chỉ là phần mạng của dải

**Đáp án: B**

**Giải thích:** Số sau dấu `/` là prefix length: 16 bit đầu dành cho phần mạng, 32 - 16 = 16 bit còn lại là phần host.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khái niệm prefix length: số sau dấu `/` là số bit đầu của địa chỉ dành cho phần mạng, không phải số máy hay giá trị của một octet.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Cần tính số host tối đa của một dải có prefix `/26`. Trình tự tính nào đúng?

- A. Lấy 2^26, rồi trừ 2, được số host tối đa
- B. Lấy 32 - 26 = 6, rồi lấy 2^6 = 64 làm số host tối đa
- C. Lấy 26 - 2 = 24, rồi lấy 2^24 làm số host tối đa
- D. Lấy 32 - 26 = 6 bit host, tính 2^6 = 64, rồi trừ 2 được 62

**Đáp án: D**

**Giải thích:** Số bit host là h = 32 - n = 6. Phần host tạo 2^6 = 64 tổ hợp; bỏ địa chỉ mạng (host toàn 0) và broadcast (host toàn 1) còn 62.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại công thức số host tối đa 2^(32 - n) - 2: số mũ là số bit host, và luôn trừ 2 địa chỉ không gán cho host.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một đoạn Python đọc một dải mạng rồi in số địa chỉ của dải và số địa chỉ gán được cho host. Kết quả in ra là:

```text
64 62
```

Dải đó có prefix length bằng bao nhiêu?

- A. `/26`
- B. `/24`
- C. `/6`
- D. `/30`

**Đáp án: A**

**Giải thích:** Dải có 64 = 2^6 địa chỉ nên phần host có 6 bit, prefix là 32 - 6 = 26. Trừ địa chỉ mạng và broadcast còn 62 host.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quan hệ giữa số bit host và số địa chỉ: dải có 2^h địa chỉ thì phần host có h bit và prefix bằng 32 - h.

## Câu 4 (So sánh – COMPARISON)

Một công ty cân nhắc hai dải cho tầng văn phòng: một dải `/20` và một dải `/21`. So sánh số host tối đa của hai dải.

- A. Dải /21 chứa nhiều host hơn vì 21 lớn hơn 20
- B. Hai dải chứa cùng số host vì chỉ chênh nhau 1 bit
- C. Dải /20 chứa 4094 host, gần gấp đôi dải /21 với 2046 host
- D. Dải /20 chứa 4096 host, dải /21 chứa 2048 host

**Đáp án: C**

**Giải thích:** /20 có 12 bit host: 2^12 - 2 = 4094. /21 có 11 bit host: 2^11 - 2 = 2046. Thêm 1 bit vào phần mạng làm phần host mất 1 bit, số tổ hợp giảm một nửa.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quan hệ giữa prefix length và số bit host: prefix càng lớn thì phần host càng ít bit, và nhớ trừ 2 khi tính số host.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một kỹ thuật viên ghi trong biên bản rằng một dải `/30` cấp được địa chỉ cho 4 thiết bị, vì phần host có 2 bit và 2^2 = 4. Nhận định nào đúng về con số này?

- A. Đúng, vì mọi tổ hợp của phần host đều gán được cho thiết bị
- B. Chưa đúng, chỉ 2 thiết bị vì host toàn 0 và toàn 1 không gán được
- C. Chưa đúng, dải /30 có 30 bit host nên cấp được rất nhiều thiết bị
- D. Chưa đúng, chỉ 3 thiết bị vì chỉ cần bỏ địa chỉ broadcast

**Đáp án: B**

**Giải thích:** 2 bit host có 4 tổ hợp 00, 01, 10, 11. Tổ hợp 00 là địa chỉ mạng, 11 là địa chỉ broadcast, chỉ 01 và 10 gán cho thiết bị: 2^2 - 2 = 2.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vì sao số host tối đa phải trừ 2: phần host toàn bit 0 là địa chỉ mạng, toàn bit 1 là địa chỉ broadcast.
