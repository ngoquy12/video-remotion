# Hệ đếm thập phân và nhị phân

## 1. Bài toán: dãy đèn trên SW-01

*Hình 1.1: Số 6789 ở hệ 10 và dãy đèn của SW-01 ở hệ 2 đọc theo cùng một quy tắc vị trí*

Chị Hạnh nhờ Minh ghi lại 8 đèn trạng thái ở cổng 1 đến 8 của `SW-01`: đèn sáng ghi 1, đèn tối ghi 0. Trong thiết bị, mọi con số của Sao Biển, từ số tour, cổng 443 của `SRV-01` tới số 21 cuối địa chỉ của `PC-01`, đều là dãy 0 và 1.

Đọc dãy bit theo cảm tính có hai rủi ro. Nhầm vị trí thì sai hẳn giá trị: 11000₂ là 24, không phải 3. Khi đọc địa chỉ IP ở Lesson 04, 10100₂ là 20 còn 10101₂ là 21: sai một bit cuối là đã chỉ sang máy khác.

Minh cần nắm quy tắc giá trị theo vị trí của hệ thập phân và hệ nhị phân.

## 2. Khái niệm và cơ chế

### 2.1. Hệ thập phân và giá trị theo vị trí

Hệ thập phân (decimal, hệ 10) dùng mười chữ số từ 0 đến 9.

- **Cơ số** (base) là số chữ số mà hệ đếm dùng; hệ thập phân có cơ số 10.
- **Vị trí** được đánh số từ 0 ở chữ số bên phải, tăng dần sang trái.
- **Giá trị theo vị trí** của một chữ số bằng chữ số đó nhân với cơ số lũy thừa vị trí.

| Vị trí | 3 | 2 | 1 | 0 |
|---|---|---|---|---|
| Lũy thừa | 10³ = 1000 | 10² = 100 | 10¹ = 10 | 10⁰ = 1 |
| Chữ số | 6 | 7 | 8 | 9 |
| Giá trị | 6000 | 700 | 80 | 9 |

Vậy 6789 = 6·10³ + 7·10² + 8·10¹ + 9·10⁰. Quy tắc này đúng cho mọi hệ đếm, chỉ cần thay 10 bằng cơ số của hệ đó.

### 2.2. Hệ nhị phân, bit và dãy lũy thừa của 2

Hệ nhị phân (binary, hệ 2) chỉ dùng hai chữ số 0 và 1; mỗi chữ số gọi là một bit (binary digit). Thứ gì có hai trạng thái phân biệt được đều biểu diễn được một bit.

| Ví dụ | Bit 1 | Bit 0 |
|---|---|---|
| Mệnh đề logic (Boolean) | đúng | sai |
| Đèn trạng thái trên `SW-01` | sáng | tối |

- **Ổ cứng HDD** lưu dữ liệu bằng cách từ hóa những vùng rất nhỏ trên mặt đĩa theo hai hướng khác nhau.
- **Chỉ số cơ số**: 1000₂ là số nhị phân, khác số một nghìn. Số không ghi chỉ số được hiểu là hệ 10.
- **Trọng số** (weight) của vị trí n trong hệ 2 là 2ⁿ, mỗi trọng số gấp đôi trọng số bên phải nó. Cần thuộc dãy dưới đây.

<!-- static title="Dãy lũy thừa của 2, từ 2 mũ 0 tới 2 mũ 16" -->
```text
n  :  0  1  2  3   4   5   6    7    8    9    10    11    12
2ⁿ :  1  2  4  8  16  32  64  128  256  512  1024  2048  4096
n  :  13     14     15     16
2ⁿ :  8192   16384  32768  65536
```

### 2.3. Đổi nhị phân sang thập phân bằng cộng lũy thừa

Đánh số vị trí từ 0 bên phải, rồi cộng trọng số 2ⁿ ở các vị trí có bit 1; bit 0 đóng góp 0. Dãy dài thường được tách thành **nhóm 4 bit** tính từ phải, ví dụ 11 0001 1001₂; khoảng trắng chỉ giúp đọc.

| Vị trí | 9 | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|---|---|---|---|---|
| Bit | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 1 |
| Lũy thừa | 512 | 256 | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| Giá trị | 512 | 256 | 0 | 0 | 0 | 16 | 8 | 0 | 0 | 1 |

Cộng hàng giá trị: 11 0001 1001₂ = 512 + 256 + 16 + 8 + 1 = 793. Khung dưới kiểm tra lại: `int(s, 2)` đọc chuỗi `s` như số hệ 2 và trả về giá trị hệ 10; `print()` in kết quả.

<!-- sandbox -->
```python
print(int('1100011001', 2))
print(512 + 256 + 16 + 8 + 1)
```
```text
793
793
```

### 2.4. Mô phỏng đổi dãy bit sang thập phân

Chọn một dãy 5 bit rồi bấm Tiếp theo: mỗi bước xét một vị trí từ phải sang trái, ô xanh là bit 1 được cộng trọng số, bảng ghi tổng đang cộng.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: giá trị theo vị trí ở hệ 10 (2.1), ghi trạng thái thành bit và trọng số (2.2), đổi dãy bit sang hệ 10 (2.3).

### 3.1. Phân tích số đơn đặt tour
Tóm tắt: Áp dụng mục 2.1: tách 3057 thành tổng chữ số nhân lũy thừa của 10.

Yêu cầu bài toán: Trang đặt tour ghi nhận 3057 đơn trong tháng. Viết 3057 thành tổng theo vị trí và cho biết chữ số 0 đóng góp bao nhiêu.

| Vị trí | 3 | 2 | 1 | 0 |
|---|---|---|---|---|
| Chữ số | 3 | 0 | 5 | 7 |
| Giá trị | 3000 | 0 | 50 | 7 |

Chữ số 0 đóng góp 0 nhưng giữ chỗ; bỏ nó đi thì thành 357.

### 3.2. Ghi đèn cổng của SW-01 thành bit
Tóm tắt: Áp dụng mục 2.2: mỗi đèn là một bit, mỗi vị trí có trọng số 2ⁿ.

Yêu cầu bài toán: `PC-01`, `PC-02`, `PC-03` ở cổng 1, 2, 3 của `SW-01` đang bật, cổng 4 đến 8 không có máy. Viết 8 đèn thành dãy bit, cổng 8 bên trái, và ghi trọng số mỗi vị trí.

| Cổng | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| Bit | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| Trọng số | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |

Dãy ghi được là 0000 0111₂; ba bit 1 có trọng số 4, 2 và 1.

### 3.3. Đổi số cổng 443 từ nhị phân
Tóm tắt: Áp dụng mục 2.3: cộng trọng số ở các vị trí có bit 1 của 1 1011 1011₂.

Yêu cầu bài toán: Minh nhận số cổng của trang đặt tour trên `SRV-01` ở dạng 1 1011 1011₂. Đổi sang hệ 10 và kiểm tra có đúng 443 không.

| Vị trí | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|---|---|---|---|
| Bit | 1 | 1 | 0 | 1 | 1 | 1 | 0 | 1 | 1 |
| Giá trị | 256 | 128 | 0 | 32 | 16 | 8 | 0 | 2 | 1 |

256 + 128 + 32 + 16 + 8 + 2 + 1 = 443. Khung dưới kiểm tra hai chiều: `int(s, 2)` đổi chuỗi bit sang hệ 10; `bin(x)` viết số `x` ở hệ 2, có tiền tố `0b` đứng trước.

<!-- sandbox -->
```python
print(int('110111011', 2))
print(bin(443))
```
```text
443
0b110111011
```

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: đánh số vị trí từ bên trái

**Tình huống:** Minh đổi 11000₂, số cổng của `SW-01` nối với `R-01`, và ghi kết quả là 3.

**Chạy thử:** so cách đánh số của Minh với cách đúng.

| Bit (từ trái) | Vị trí Minh đánh | Minh cộng | Vị trí đúng | Cộng đúng |
|---|---|---|---|---|
| 1 | 0 | 1 | 4 | 16 |
| 1 | 1 | 2 | 3 | 8 |
| 0 | 2 | 0 | 2 | 0 |
| 0 | 3 | 0 | 1 | 0 |
| 0 | 4 | 0 | 0 | 0 |
| Tổng | | 3 | | 24 |

**Vì sao:** theo mục 2.1, vị trí đánh số từ 0 ở chữ số bên phải. Minh đánh từ bên trái nên hai bit 1 nhận trọng số nhỏ nhất thay vì lớn nhất.

**Cách sửa:** viết số vị trí dưới dãy bit, bắt đầu từ 0 bên phải, rồi mới cộng. Chạy `int('11000', 2)` được 24, đúng cổng nối với `R-01`.

### Bảng quyết định

| Câu hỏi | Cách làm |
|---|---|
| Số có chỉ số ₂? | Có là hệ 2; không ghi chỉ số là hệ 10 |
| Cần giá trị một dãy bit? | Đánh vị trí từ 0 bên phải, cộng 2ⁿ ở các bit 1 |
| Kiểm tra phép tính tay? | Chạy `int(s, 2)` |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 5 dãy bit dài 6 đến 10 bit để tự đổi sang hệ 10. Chỉ chấm sau khi tôi gửi phép tính, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói 11 0001 1001₂ khác 793, cộng lại bảng ở mục 2.3 và chạy `int('1100011001', 2)`.

**Câu 1.** Dãy bit 1 0010₂ có giá trị bao nhiêu ở hệ 10?
- A. 9
- B. 10010
- C. 18
- D. 36

**Câu 2.** Trong hệ 2, bit ở vị trí 5 (đánh số từ 0 bên phải) có trọng số bao nhiêu?
- A. 10
- B. 16
- C. 25
- D. 32

Tài liệu tham khảo
- Python Documentation, Built-in Functions, int: https://docs.python.org/3/library/functions.html#int
- Python Documentation, Built-in Functions, bin: https://docs.python.org/3/library/functions.html#bin

Tự học thêm: ghi trạng thái đèn của switch hoặc router ở nhà thành dãy bit rồi đổi sang hệ 10.
