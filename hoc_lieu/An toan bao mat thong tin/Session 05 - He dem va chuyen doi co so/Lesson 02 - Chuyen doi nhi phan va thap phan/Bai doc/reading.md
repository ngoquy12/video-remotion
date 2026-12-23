# Chuyển đổi nhị phân và thập phân

## 1. Bài toán: viết số của Sao Biển ở hệ 2

*Hình 1.1: Hai cách đổi số hệ 10 sang hệ 2: chia 2 lấy dư với 105 và ướm số với 10501*

Chị Hạnh giao Minh viết sang hệ 2 các số 168 trong dải `192.168.10.x`, 21 cuối địa chỉ `PC-01` và cổng 443 của `SRV-01`. Lesson 01 mới dạy chiều ngược lại.

Có hai rủi ro. Sai một bit là thành số khác, khi đọc địa chỉ IP ở Lesson 04 sẽ chỉ sang máy khác. Với số lớn như 10501, cách làm dài dễ nhầm giữa chừng.

Minh cần hai cách đổi từ hệ 10 sang hệ 2 và cách kiểm tra lại bằng chiều ngược.

## 2. Khái niệm và cơ chế

### 2.1. Nhị phân sang thập phân: cộng lũy thừa

Nhắc lại Lesson 01: đánh vị trí từ 0 bên phải, cộng 2ⁿ ở các vị trí có bit 1. Phép này cũng dùng để kiểm tra kết quả của chiều ngược.

| Vị trí | 10 | 9 | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Bit | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 1 |
| Giá trị | 1024 | 512 | 0 | 0 | 0 | 32 | 0 | 8 | 0 | 0 | 1 |

110 0010 1001₂ = 1024 + 512 + 32 + 8 + 1 = 1577.

### 2.2. Thập phân sang nhị phân: chia 2 lấy dư

Chia số cho 2, ghi số dư, lấy thương chia tiếp cho tới khi thương bằng 0.

- **Số dư** (remainder) của mỗi phép chia cho 2 chỉ là 0 hoặc 1, đó chính là một bit.
- **Thứ tự bit**: số dư của phép chia đầu tiên là bit ở vị trí 0, nên kết quả đọc các số dư **từ dưới lên**.

| Lần | Phép chia | Thương | Dư |
|---|---|---|---|
| 1 | 105 : 2 | 52 | 1 |
| 2 | 52 : 2 | 26 | 0 |
| 3 | 26 : 2 | 13 | 0 |
| 4 | 13 : 2 | 6 | 1 |
| 5 | 6 : 2 | 3 | 0 |
| 6 | 3 : 2 | 1 | 1 |
| 7 | 1 : 2 | 0 | 1 |

Đọc cột dư từ lần 7 lên lần 1: 105 = 110 1001₂. Cách này dễ làm nhưng dài: số có bao nhiêu bit thì cần bấy nhiêu phép chia.

### 2.3. Thập phân sang nhị phân: ướm số

Cách "ướm số" (tên gọi của tài liệu gốc) dùng dãy lũy thừa của 2 đã thuộc ở Lesson 01, theo ba bước:

- **Bước 1**: chọn lũy thừa của 2 lớn nhất mà không vượt quá số đang xét.
- **Bước 2**: trừ lũy thừa đó, lặp lại với phần còn lại cho tới khi bằng 0. Mỗi lũy thừa dùng tối đa một lần.
- **Bước 3**: ghi bit 1 ở vị trí các lũy thừa đã dùng, bit 0 ở mọi vị trí còn lại.

| Lần | Số đang xét | Lũy thừa chọn | Còn lại |
|---|---|---|---|
| 1 | 10501 | 2¹³ = 8192 | 2309 |
| 2 | 2309 | 2¹¹ = 2048 | 261 |
| 3 | 261 | 2⁸ = 256 | 5 |
| 4 | 5 | 2² = 4 | 1 |
| 5 | 1 | 2⁰ = 1 | 0 |

Bit 1 ở vị trí 13, 11, 8, 2, 0 nên 10501 = 10 1001 0000 0101₂. Ướm số cần 5 phép trừ, bằng số bit 1; chia 2 cần 14 phép chia, bằng số bit của kết quả. Khung dưới kiểm tra: `bin(x)` viết `x` ở hệ 2 có tiền tố `0b`; `format(x, 'b')` viết như vậy nhưng bỏ tiền tố; `int(s, 2)` đổi ngược chuỗi bit sang hệ 10.

<!-- sandbox -->
```python
print(bin(10501))
print(format(10501, 'b'))
print(int('10100100000101', 2))
```
```text
0b10100100000101
10100100000101
10501
```

### 2.4. Mô phỏng ướm số và chia 2

Chọn một số rồi bấm Tiếp theo: mỗi bước là một phép trừ (ướm số) hoặc một phép chia (chia 2); bước cuối ghi dãy bit kết quả.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: cộng lũy thừa (2.1), chia 2 lấy dư (2.2), ướm số và so số bước (2.3).

### 3.1. Đọc số đầu của dải địa chỉ
Tóm tắt: Áp dụng mục 2.1: đổi 1100 0000₂ sang hệ 10 bằng cộng lũy thừa.

Yêu cầu bài toán: Số đầu của dải `192.168.10.x` được ghi là 1100 0000₂. Đổi sang hệ 10 để kiểm tra có đúng 192 không.

| Vị trí | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|---|---|---|
| Bit | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Giá trị | 128 | 64 | 0 | 0 | 0 | 0 | 0 | 0 |

128 + 64 = 192, đúng.

### 3.2. Đổi cổng 443 bằng chia 2
Tóm tắt: Áp dụng mục 2.2: chia 443 cho 2 liên tiếp, đọc số dư từ dưới lên.

Yêu cầu bài toán: Viết cổng 443 của trang đặt tour trên `SRV-01` sang hệ 2 bằng cách chia 2 lấy dư.

| Lần | Phép chia | Thương | Dư |
|---|---|---|---|
| 1 | 443 : 2 | 221 | 1 |
| 2 | 221 : 2 | 110 | 1 |
| 3 | 110 : 2 | 55 | 0 |
| 4 | 55 : 2 | 27 | 1 |
| 5 | 27 : 2 | 13 | 1 |
| 6 | 13 : 2 | 6 | 1 |
| 7 | 6 : 2 | 3 | 0 |
| 8 | 3 : 2 | 1 | 1 |
| 9 | 1 : 2 | 0 | 1 |

Đọc cột dư từ lần 9 lên: 443 = 1 1011 1011₂, sau 9 phép chia.

### 3.3. Đổi số đơn cả năm bằng ướm số
Tóm tắt: Áp dụng mục 2.3: ướm 2056 bằng hai phép trừ, so với 12 phép chia.

Yêu cầu bài toán: Cả năm trang đặt tour ghi nhận 2056 đơn. Đổi 2056 sang hệ 2 bằng ướm số và cho biết cách chia 2 cần bao nhiêu phép chia.

| Lần | Số đang xét | Lũy thừa chọn | Còn lại |
|---|---|---|---|
| 1 | 2056 | 2¹¹ = 2048 | 8 |
| 2 | 8 | 2³ = 8 | 0 |

Bit 1 ở vị trí 11 và 3: 2056 = 1000 0000 1000₂. Kết quả có 12 bit nên chia 2 cần 12 phép chia, ướm số chỉ cần 2 phép trừ.

<!-- sandbox -->
```python
print(format(2056, 'b'))
print(int('100000001000', 2))
```
```text
100000001000
2056
```

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: đọc số dư từ trên xuống

**Tình huống:** Minh đổi 22, số cuối địa chỉ `192.168.10.22` của `PC-02`, bằng chia 2 và ghi các số dư theo thứ tự chia được 01101₂.

**Chạy thử:** ghi từng phép chia rồi kiểm tra ngược.

| Lần | Phép chia | Thương | Dư |
|---|---|---|---|
| 1 | 22 : 2 | 11 | 0 |
| 2 | 11 : 2 | 5 | 1 |
| 3 | 5 : 2 | 2 | 1 |
| 4 | 2 : 2 | 1 | 0 |
| 5 | 1 : 2 | 0 | 1 |

Kiểm tra ngược dãy của Minh: 01101₂ = 8 + 4 + 1 = 13, không phải 22.

**Vì sao:** theo mục 2.2, số dư đầu tiên là bit ở vị trí 0, tức bit bên phải. Ghi theo thứ tự chia đã đảo ngược dãy bit.

**Cách sửa:** đọc cột dư từ lần 5 lên lần 1: 22 = 1 0110₂. Kiểm tra lại: 16 + 4 + 2 = 22, hoặc chạy `format(22, 'b')`.

### Bảng quyết định

| Câu hỏi | Cách làm |
|---|---|
| Số nhỏ, hoặc chưa thuộc dãy lũy thừa của 2? | Chia 2 lấy dư, đọc số dư từ dưới lên |
| Số lớn, đã thuộc dãy lũy thừa? | Ướm số, mỗi lũy thừa dùng tối đa một lần |
| Đã có kết quả hệ 2? | Cộng lũy thừa để đổi ngược, so với số ban đầu |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 4 số hệ 10 từ 50 đến 5000 để tự đổi sang hệ 2 bằng ướm số. Chỉ chấm sau khi tôi gửi từng phép trừ, không đưa đáp án trước."
- Kiểm chứng: nếu AI đưa kết quả khác 10 1001 0000 0101₂ cho 10501, đối chiếu bảng ướm số ở mục 2.3 và chạy `bin(10501)`.

**Câu 1.** Đổi 37 sang hệ 2 bằng ướm số, kết quả là gì?
- A. 10 0101₂
- B. 10 0011₂
- C. 1 0101₂
- D. 10 1001₂

**Câu 2.** Chia 13 cho 2 liên tiếp được các số dư theo thứ tự chia là 1, 0, 1, 1. Kết quả ở hệ 2 là gì?
- A. 1011₂
- B. 1101₂
- C. 0111₂
- D. 1110₂

Tài liệu tham khảo
- Python Documentation, Built-in Functions, bin: https://docs.python.org/3/library/functions.html#bin
- Python Documentation, Built-in Functions, format: https://docs.python.org/3/library/functions.html#format

Tự học thêm: đổi bốn số 192, 168, 10, 21 sang hệ 2 bằng cả hai cách và đếm số bước.
