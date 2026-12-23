# Quiz Lesson 02 – Chuyển đổi nhị phân và thập phân

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên đổi số 105 sang hệ 2 bằng cách chia 2 lấy dư. Số dư của phép chia đầu tiên (105 : 2 = 52 dư 1) ứng với thành phần nào của kết quả?

- A. Bit ở vị trí cao nhất, tức bit đầu tiên bên trái
- B. Bit ở vị trí 0, tức bit đầu tiên bên phải
- C. Số lượng bit 1 có trong toàn bộ kết quả
- D. Số phép chia còn lại cần làm cho tới khi xong

**Đáp án: B**

**Giải thích:** Số dư của phép chia đầu tiên cho biết số chẵn hay lẻ, chính là bit ở vị trí 0. Vì vậy các số dư phải đọc từ dưới lên.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách chia 2 lấy dư: mỗi số dư là một bit, số dư đầu tiên là bit bên phải nhất của kết quả.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một bạn đổi 50 sang hệ 2 bằng cách ướm số. Trình tự các phép trừ nào đúng?

- A. 50 - 64, rồi cộng lại 14, rồi 14 - 8, rồi 6 - 4, rồi 2 - 2
- B. 50 - 16, rồi 34 - 16, rồi 18 - 16, rồi 2 - 2
- C. 50 - 32, rồi 18 - 8, rồi 10 - 8, rồi 2 - 2, dùng 8 hai lần
- D. 50 - 32, rồi 18 - 16, rồi 2 - 2, cho kết quả 110010₂

**Đáp án: D**

**Giải thích:** Mỗi lần chọn lũy thừa lớn nhất không vượt quá số đang xét: 32, rồi 16, rồi 2. Bit 1 ở vị trí 5, 4, 1 nên 50 = 11 0010₂.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ba bước ướm số: chọn lũy thừa lớn nhất không vượt quá, trừ đi, mỗi lũy thừa dùng tối đa một lần.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bảng chia 2 lấy dư với số 26:

```text
Lần  Phép chia  Thương  Dư
1    26 : 2     13      0
2    13 : 2     6       1
3    6 : 2      3       0
4    3 : 2      1       1
5    1 : 2      0       1
```

Kết quả của 26 ở hệ 2 là gì?

- A. 01011₂
- B. 10110₂
- C. 11010₂
- D. 11001₂

**Đáp án: C**

**Giải thích:** Đọc cột dư từ lần 5 lên lần 1: 1, 1, 0, 1, 0, được 11010₂. Kiểm tra ngược: 16 + 8 + 2 = 26.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đọc kết quả chia 2: đọc số dư từ phép chia cuối cùng ngược lên phép chia đầu tiên.

## Câu 4 (So sánh – COMPARISON)

Cần đổi 4100 sang hệ 2, biết 4100 = 4096 + 4. So sánh số bước của hai cách: chia 2 lấy dư và ướm số.

- A. Chia 2 cần 13 phép chia, ướm số chỉ cần 2 phép trừ
- B. Chia 2 cần 2 phép chia, ướm số cần 13 phép trừ
- C. Cả hai cách đều cần đúng 13 bước tính
- D. Cả hai cách đều cần đúng 2 bước tính

**Đáp án: A**

**Giải thích:** 4100 = 1 0000 0000 0100₂ có 13 bit nên chia 2 cần 13 phép chia. Ướm số làm một phép trừ cho mỗi bit 1, ở đây là 4096 và 4.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại số bước của từng cách: chia 2 cần số phép chia bằng số bit, ướm số cần số phép trừ bằng số bit 1.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một bạn ướm số 100 được 100 = 64 + 32 + 4, rồi viết kết quả là `111₂` vì đã dùng ba lũy thừa. Kết quả đúng là gì?

- A. `111₂`, vì mỗi lũy thừa đã dùng ứng với một bit 1
- B. `110 0100₂`, vì các vị trí 6, 5, 2 là bit 1, còn lại bit 0
- C. `100 0110₂`, vì bit 1 ghi từ trái sang theo thứ tự lũy thừa
- D. `1100₂`, vì chỉ cần ghi tới lũy thừa nhỏ nhất đã dùng

**Đáp án: B**

**Giải thích:** 64 = 2⁶, 32 = 2⁵, 4 = 2². Bước ghi kết quả đặt bit 1 ở vị trí 6, 5, 2 và bit 0 ở các vị trí 4, 3, 1, 0, được 110 0100₂. Còn `111₂` chỉ bằng 7.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại bước ghi kết quả của ướm số: phải ghi cả bit 0 ở những vị trí không dùng lũy thừa, nếu không giá trị sẽ khác.
