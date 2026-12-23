# Quiz Lesson 01 – Hệ đếm thập phân và nhị phân

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Trong sổ ghi chép của kỹ thuật viên có số `1011₂`. Chỉ số `₂` viết nhỏ phía sau dãy chữ số cho biết điều gì?

- A. Dãy có 2 nhóm 4 bit cần tách ra khi đọc
- B. Giá trị của dãy phải nhân thêm với 2
- C. Số được viết trong hệ đếm có cơ số 2
- D. Chữ số thứ 2 tính từ phải là bit quan trọng nhất

**Đáp án: C**

**Giải thích:** Chỉ số viết nhỏ phía sau là cơ số của hệ đếm. `1011₂` là số nhị phân, bằng 8 + 2 + 1 = 11 ở hệ 10.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách ghi chỉ số cơ số: chỉ số cho biết số thuộc hệ đếm nào, không phải phép tính hay vị trí của bit.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một bạn cần đổi dãy bit `10 0110₂` sang hệ 10 bằng cách cộng lũy thừa. Trình tự nào đúng?

- A. Đánh vị trí từ 0 ở bên phải, ghi 2ⁿ của các vị trí có bit 1, rồi cộng các trọng số đó
- B. Đánh vị trí từ 0 ở bên trái, ghi 2ⁿ của các vị trí có bit 1, rồi cộng các trọng số đó
- C. Đếm số bit 1 trong dãy, rồi nhân số đó với 2 lũy thừa độ dài của dãy bit
- D. Đọc dãy như số hệ 10 là 100110, rồi chia số đó cho 2 đến khi còn số nhỏ

**Đáp án: A**

**Giải thích:** Vị trí đánh số từ 0 ở bên phải. Các bit 1 nằm ở vị trí 5, 2, 1 nên giá trị là 32 + 4 + 2 = 38.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quy tắc giá trị theo vị trí: vị trí bắt đầu từ 0 ở bên phải, mỗi bit 1 đóng góp 2ⁿ của vị trí nó đứng.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bảng dưới ghi một dãy 8 bit cùng vị trí của từng bit:

```text
Vị trí : 7 6 5 4 3 2 1 0
Bit    : 1 0 1 0 0 1 1 0
```

Dãy bit này có giá trị bao nhiêu ở hệ 10?

- A. 101
- B. 164
- C. 83
- D. 166

**Đáp án: D**

**Giải thích:** Bit 1 nằm ở vị trí 7, 5, 2, 1: 128 + 32 + 4 + 2 = 166. Kết quả 101 là do đánh vị trí từ bên trái.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách cộng trọng số: chỉ cộng 2ⁿ ở những vị trí có bit 1, với n là số vị trí ghi phía trên bit đó.

## Câu 4 (So sánh – COMPARISON)

Một bảng thống kê ghi hai số: `100₂` và `100` (không ghi chỉ số). Giá trị của hai số này ở hệ 10 khác nhau thế nào?

- A. Cả hai đều bằng 100 vì cùng viết bằng ba chữ số 1, 0, 0
- B. `100₂` bằng 4, còn `100` không ghi chỉ số bằng một trăm
- C. `100₂` bằng 8, còn `100` không ghi chỉ số bằng một trăm
- D. Cả hai đều bằng 4 vì chỉ có chữ số 0 và 1 trong cả hai số

**Đáp án: B**

**Giải thích:** `100₂` có bit 1 ở vị trí 2 nên bằng 2² = 4. Số không ghi chỉ số được hiểu là hệ 10, nên `100` là một trăm.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của cơ số: cùng dãy chữ số nhưng cơ số khác thì trọng số mỗi vị trí khác, nên giá trị khác.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một bạn thấy dãy `1 0000₂` có 5 chữ số nên kết luận giá trị của nó là 2⁵ = 32. Giá trị đúng là bao nhiêu và chỗ sai ở đâu?

- A. Là 16, vì bit 1 đứng ở vị trí 4 do vị trí đánh số bắt đầu từ 0
- B. Là 32, vì dãy có 5 chữ số nên bit đầu có trọng số 2⁵
- C. Là 5, vì giá trị của dãy bằng số chữ số có trong dãy
- D. Là 10000, vì dãy chỉ có một bit 1 nên đọc như hệ 10

**Đáp án: A**

**Giải thích:** Dãy 5 bit có các vị trí 4, 3, 2, 1, 0. Bit 1 đứng ở vị trí 4 nên giá trị là 2⁴ = 16, không phải 2⁵.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đánh số vị trí: vị trí bắt đầu từ 0, nên bit trái nhất của dãy n bit nằm ở vị trí n - 1.
