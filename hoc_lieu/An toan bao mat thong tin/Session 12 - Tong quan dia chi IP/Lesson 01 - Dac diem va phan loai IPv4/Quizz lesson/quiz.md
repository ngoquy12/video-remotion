# Quiz Lesson 01 – Đặc điểm và phân loại IPv4

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một sinh viên được giao xếp lớp cho địa chỉ IPv4 `150.20.8.9` theo cách phân lớp A đến E. Phần nào của địa chỉ quyết định lớp?

- A. Octet cuối cùng, vì nó cho biết số thứ tự của máy
- B. Tổng giá trị của cả bốn octet cộng lại với nhau
- C. Vài bit đầu tiên của octet đầu tiên trong địa chỉ
- D. Số chữ số thập phân của octet thứ hai trong địa chỉ

**Đáp án: C**

**Giải thích:** Lớp được xác định bằng các bit đầu của octet đầu: 0 là A, 10 là B, 110 là C, 1110 là D, 1111 là E. Với 150 = 10010110, hai bit đầu 10 nên địa chỉ thuộc lớp B.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách phân lớp IPv4: chỉ cần đổi octet đầu sang 8 bit và đọc các bit đầu cố định của từng lớp.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Cần xếp lớp địa chỉ `200.1.2.3`. Trình tự nào đúng?

- A. Đổi 200 thành 11001000; bit 1 là 1, bit 2 là 1, bit 3 là 0; kết luận lớp C
- B. Đổi 3 thành 00000011; bit đầu là 0; kết luận địa chỉ thuộc lớp A
- C. Đổi 200 thành 11001000; bit đầu là 1; kết luận ngay địa chỉ thuộc lớp B
- D. Cộng bốn octet được 206; số này lớn hơn 191; kết luận địa chỉ lớp D

**Đáp án: A**

**Giải thích:** Chỉ xét octet đầu và so lần lượt từng bit: bit đầu 1 nên không phải A, bit hai 1 nên không phải B, bit ba 0 nên ba bit đầu là 110, lớp C. Không dừng ở bit đầu 1, vì nhiều lớp cùng bắt đầu bằng 1.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại thứ tự so bit đầu của octet đầu: dừng ở bit 0 đầu tiên, số bit 1 đứng trước nó cho biết lớp.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một đoạn mã in số mạng và số host mỗi mạng của ba lớp:

```text
A 128 16777214
B 16384 65534
C 2097152 254
```

Theo cách phân lớp, một công ty cần 300 host nhận một mạng của lớp nhỏ nhất đủ chỗ. Công ty nhận lớp nào và bỏ trống bao nhiêu host?

- A. Lớp C, bỏ trống 46 host vì mạng lớp C có 254 host
- B. Lớp A, bỏ trống 16.776.914 host vì lớp B không đủ chỗ
- C. Lớp B, bỏ trống 16.084 host theo số ở cột thứ hai
- D. Lớp B, bỏ trống 65.234 host theo số ở cột thứ ba

**Đáp án: D**

**Giải thích:** Cột thứ ba là số host mỗi mạng. Lớp C chỉ có 254 host, không đủ 300; lớp B có 65.534 host, đủ chỗ, bỏ trống 65.534 - 300 = 65.234. Cột thứ hai là số mạng, không phải số host.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ý nghĩa số mạng và số host mỗi mạng của lớp A, B, C, rồi chọn lớp nhỏ nhất có số host không nhỏ hơn nhu cầu.

## Câu 4 (So sánh – COMPARISON)

So sánh lớp A và lớp C trong cách phân lớp IPv4. Nhận định nào đúng?

- A. Lớp A có nhiều mạng hơn và mỗi mạng cũng nhiều host hơn lớp C
- B. Lớp A có ít mạng (126) nhưng mỗi mạng rất nhiều host; lớp C có rất nhiều mạng, mỗi mạng 254 host
- C. Lớp A và lớp C có cùng số mạng, chỉ khác số host trong mỗi mạng
- D. Lớp A dùng cho multicast còn lớp C dùng để gán cho máy trong mạng nhỏ

**Đáp án: B**

**Giải thích:** Lớp A chỉ có 7 bit mạng tự do (126 mạng dùng được) và 24 bit host (16.777.214 host). Lớp C có 21 bit mạng tự do (2.097.152 mạng) và 8 bit host (254 host). Cả hai đều gán cho máy; multicast là lớp D.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách chia bit mạng và bit host của từng lớp: càng nhiều bit mạng thì càng nhiều mạng nhưng càng ít host mỗi mạng.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một kỹ thuật viên viết trong báo cáo: "IPv4 có 4.294.967.296 địa chỉ, tất cả đều gán được cho máy tính." Nhận định nào đúng về câu này?

- A. Đúng, vì mọi địa chỉ 32 bit đều là địa chỉ của một máy
- B. Đúng, vì chỉ có địa chỉ 0.0.0.0 là không gán được
- C. Chưa đúng, vì riêng lớp D và lớp E (octet đầu 224 đến 255) đã chiếm một phần tám tổng số và không gán cho máy
- D. Chưa đúng, vì chỉ lớp C được gán cho máy, các lớp khác dành riêng

**Đáp án: C**

**Giải thích:** Lớp D (multicast) và lớp E (dự trữ) có 32 giá trị octet đầu trên 256, tức 536.870.912 địa chỉ, một phần tám không gian IPv4, đều không gán cho máy. Ngoài ra còn các dải dành riêng như octet đầu 0 và 127.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại mục đích của năm lớp: chỉ lớp A, B, C gán cho máy, lớp D là multicast, lớp E dự trữ.
