# Quiz Lesson 03 – Hệ thập lục phân

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên ghi lại bốn chuỗi ký tự trong sổ tay và muốn biết chuỗi nào là một số hệ 16 hợp lệ. Chuỗi nào dưới đây hợp lệ?

- A. `7G2`, vì G đứng ngay sau F
- B. `BEEF`, vì mọi ký tự đều nằm trong 0-9, A-F
- C. `12H`, vì H là chữ cái thứ mười sáu
- D. `F10Z`, vì Z mang giá trị lớn nhất

**Đáp án: B**

**Giải thích:** Hệ 16 chỉ có 16 chữ số: 0 đến 9 và A đến F. B, E, E, F đều thuộc tập này; G, H, Z thì không.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại tập chữ số của hệ 16: 0-9 và A-F, trong đó A đến F mang giá trị 10 đến 15.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Cần đổi dãy 10 bit `1011100110₂` sang hệ 16. Trình tự nào đúng?

- A. Cắt nhóm 4 bit từ bên trái, thêm 0 vào bên phải nhóm cuối, rồi đổi từng nhóm
- B. Đổi cả dãy sang hệ 10, rồi đọc từng chữ số hệ 10 như một chữ số hệ 16
- C. Cắt nhóm 4 bit từ bên phải, thêm 0 vào bên trái nhóm thiếu, rồi đổi từng nhóm
- D. Cắt nhóm 3 bit từ bên phải, rồi đổi mỗi nhóm thành một chữ số hệ 16

**Đáp án: C**

**Giải thích:** Trọng số tính từ bit bên phải nên nhóm từ phải: `10 1110 0110` thành `0010 1110 0110`, tức `2E6₁₆`. Thêm 0 bên trái không làm đổi giá trị.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đổi hệ 2 sang hệ 16: một chữ số hệ 16 ứng với 4 bit, nhóm từ phải sang và chỉ thêm 0 bên trái.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một sinh viên đổi số 500 sang hệ 16 bằng cách chia 16 lấy dư và ghi lại bảng sau:

```text
Phép chia   Thương   Số dư
500 : 16    31       4
31 : 16     1        15
1 : 16      0        1
```

Kết quả đúng của 500 ở hệ 16 là gì?

- A. `1F4₁₆`
- B. `4F1₁₆`
- C. `1154₁₆`
- D. `4151₁₆`

**Đáp án: A**

**Giải thích:** Đọc số dư từ dưới lên: 1, 15, 4. Số dư 15 viết bằng một chữ số F, nên kết quả là `1F4₁₆`. Kiểm tra: 1·256 + 15·16 + 4 = 500.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại phương pháp chia 16 lấy dư: đọc số dư từ dưới lên, và số dư từ 10 đến 15 phải viết bằng một chữ số A đến F.

## Câu 4 (So sánh – COMPARISON)

Để đổi một số hệ 10 lớn sang hệ 16, có thể chia 16 lấy dư hoặc đi đường vòng qua hệ 2. Nhận định nào đúng về hai cách này?

- A. Chỉ chia 16 lấy dư cho kết quả đúng, đường vòng chỉ cho kết quả gần đúng
- B. Đường vòng luôn ít bước hơn và không phải làm phép tính nào
- C. Hai cách cho kết quả khác nhau, phải chọn kết quả của cách chia 16
- D. Hai cách cùng kết quả; đường vòng thêm một bước nhưng chỉ dùng phép trừ và tra bảng

**Đáp án: D**

**Giải thích:** Cả hai cách đều chính xác và cho cùng một số hệ 16. Đường vòng gồm ướm số sang hệ 2 rồi nhóm 4 bit, tránh phải nhẩm chia cho 16.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai cách đổi hệ 10 sang hệ 16 và vì sao đường vòng qua hệ 2 dài hơn nhưng dễ nhẩm hơn.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một bạn đổi `3A₁₆` sang hệ 2 bằng cách thay mỗi chữ số bằng giá trị nhị phân ngắn nhất và viết được `111010₂`. Dự đoán điều gì xảy ra khi đổi tiếp `30A₁₆` theo đúng cách đó?

- A. Được `1100001010₂`, đúng vì bỏ số 0 bên trái không đổi giá trị
- B. Được `111010₂`, đúng vì chữ số 0 ở giữa không mang giá trị
- C. Được `110 1010₂`, sai vì chữ số 0 ở giữa phải viết đủ `0000`; đúng là `0011 0000 1010₂`
- D. Được `0011 1010₂`, đúng vì 30A và 3A có cùng giá trị

**Đáp án: C**

**Giải thích:** Mỗi chữ số hệ 16 phải thành đúng 4 bit. Với 3A, bỏ 0 ở nhóm đầu không sao, nhưng với 30A, chữ số 0 ở giữa viết ngắn sẽ làm mất 4 bit và đổi giá trị.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đổi hệ 16 sang hệ 2: thay mỗi chữ số bằng đúng 4 bit, giữ các số 0 của nhóm.
