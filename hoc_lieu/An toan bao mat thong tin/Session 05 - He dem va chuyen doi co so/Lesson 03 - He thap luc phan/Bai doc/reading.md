# Hệ thập lục phân

## 1. Bài toán: dãy bit quá dài để đọc

*Hình 1.1: Cùng một giá trị, hệ 2 cần 24 chữ số, hệ 16 chỉ cần 6 chữ số*

Chị Hạnh nhờ Minh đọc qua điện thoại giá trị 24 bit `0010 1100 1101 0010 0111 0101` trong tài liệu cấu hình.

Có hai rủi ro: đọc lệch một bit là chị Hạnh ghi sai mà không ai phát hiện, và hai người mất nhiều phút dò lại từng chữ số.

Cùng giá trị đó viết ở hệ 16 là `2CD275`, chỉ 6 chữ số. Bài này học hệ 16 và cách đổi qua lại với hệ 2, hệ 10.

## 2. Khái niệm và cơ chế

### 2.1. Chữ số của hệ 16

Hệ thập lục phân (hexadecimal, gọi tắt là hệ 16) dùng 16 chữ số: 0 đến 9 rồi A đến F.

| Hệ 10 | Hệ 16 | Hệ 2 |
|---|---|---|
| 0 | 0 | 0000 |
| 1 | 1 | 0001 |
| 2 | 2 | 0010 |
| 3 | 3 | 0011 |
| 4 | 4 | 0100 |
| 5 | 5 | 0101 |
| 6 | 6 | 0110 |
| 7 | 7 | 0111 |
| 8 | 8 | 1000 |
| 9 | 9 | 1001 |
| 10 | A | 1010 |
| 11 | B | 1011 |
| 12 | C | 1100 |
| 13 | D | 1101 |
| 14 | E | 1110 |
| 15 | F | 1111 |

- **Chữ số A đến F** mang giá trị 10 đến 15; F (`1111`) là chữ số lớn nhất.
- **Chỉ số cơ số** viết nhỏ bên phải cho biết hệ: `CAFE₁₆`, `1101₂`.
- **16 = 2⁴**, nên một chữ số hệ 16 ứng với đúng 4 bit.
- **Trong mạng**: địa chỉ MAC của `SRV-01`, `AA:00:00:00:00:10`, viết bằng hệ 16.

### 2.2. Trọng số 8-4-2-1: đổi giữa hệ 2 và hệ 16

Bốn bit trong một nhóm có trọng số 8, 4, 2, 1 (2³ đến 2⁰). Cộng trọng số của các bit bằng 1 được giá trị nhóm.

| Giá trị | 8 | 4 | 2 | 1 | Nhóm 4 bit |
|---|---|---|---|---|---|
| 9 = 8 + 1 | 1 | 0 | 0 | 1 | `1001` |
| 7 = 4 + 2 + 1 | 0 | 1 | 1 | 1 | `0111` |
| 13 = 8 + 4 + 1 | 1 | 1 | 0 | 1 | `1101`, tức D |

- **Hệ 2 sang hệ 16**: nhóm 4 bit từ phải sang; nhóm trái cùng thiếu bit thì thêm 0 bên trái; thay mỗi nhóm bằng một chữ số.
- **Hệ 16 sang hệ 2**: thay mỗi chữ số bằng đúng 4 bit, giữ cả số 0 bên trái.

| Dãy bit | 0010 | 1100 | 1101 | 0010 | 0111 | 0101 |
|---|---|---|---|---|---|---|
| Chữ số hệ 16 | 2 | C | D | 2 | 7 | 5 |

Vậy `0010 1100 1101 0010 0111 0101₂ = 2CD275₁₆`. Ngược lại, C = `1100`, A = `1010`, F = `1111`, E = `1110` nên `CAFE₁₆ = 1100 1010 1111 1110₂`.

Kiểm tra bằng Python: `int(s, 2)` đọc chuỗi `s` như số hệ 2; `int(s, 16)` đọc như số hệ 16; `hex()` viết ra hệ 16 (tiền tố `0x`, chữ thường); `bin()` viết ra hệ 2 (tiền tố `0b`); `print()` in kết quả.

<!-- sandbox -->
```python
print(hex(int('001011001101001001110101', 2)))
print(bin(int('CAFE', 16)))
```

```text
0x2cd275
0b1100101011111110
```

### 2.3. Đổi giữa hệ 16 và hệ 10

Quy tắc lũy thừa theo vị trí vẫn đúng: vị trí đánh số từ 0 bên phải, trọng số 16⁰ = 1, 16¹ = 16, 16² = 256, 16³ = 4096.

| Chữ số của `CAFE₁₆` | C = 12 | A = 10 | F = 15 | E = 14 |
|---|---|---|---|---|
| Trọng số | 4096 | 256 | 16 | 1 |
| Tích | 49152 | 2560 | 240 | 14 |

Cộng lại: `CAFE₁₆ = 51966₁₀`.

- **Hệ 10 sang 16, cách 1: chia 16 lấy dư.** Chia liên tiếp cho 16 tới khi thương bằng 0, đọc số dư từ dưới lên. Nhẩm chia 16 khó hơn chia 2.
- **Cách 2: đi đường vòng.** Đổi sang hệ 2 bằng ướm số (bài trước), rồi nhóm 4 bit.
- **Vì sao đường vòng nhanh**: muốn bay sang Mỹ mà chuyến ở Hà Nội tận 10 giờ đêm mới có; đi taxi xuống Hải Phòng thì xa hơn nhưng 8 giờ đã có chuyến. Đường vòng thêm một bước, nhưng mỗi bước chỉ là phép trừ và tra bảng.

### 2.4. Mô phỏng đổi hệ 2 sang hệ 16

Chọn tình huống rồi bấm Tiếp theo để xem từng nhóm 4 bit thành một chữ số hệ 16, và kết quả sai khi nhóm từ trái sang.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: nhận ra số hệ 16 (2.1), đổi hệ 2 sang 16 khi phải thêm 0 (2.2), đổi hệ 10 sang 16 bằng hai cách (2.3).

### 3.1. Chuỗi nào là số hệ 16
Tóm tắt: Áp dụng mục 2.1: kiểm tra chữ số hợp lệ và tính số bit, mỗi chữ số 4 bit.

Yêu cầu bài toán: Chuỗi nào trong `CAFE`, `2CD275`, `AA` (đầu địa chỉ MAC `AA:00:00:00:00:10` của `SRV-01`), `1G` là số hệ 16 hợp lệ, dài bao nhiêu bit?

| Chuỗi | Hợp lệ? | Số bit |
|---|---|---|
| `CAFE` | Có | 4 · 4 = 16 |
| `2CD275` | Có | 6 · 4 = 24 |
| `AA` | Có | 2 · 4 = 8 |
| `1G` | Không, không có chữ số G | - |

### 3.2. Đổi 11 0001 1001₂ sang hệ 16
Tóm tắt: Áp dụng mục 2.2: nhóm 4 bit từ phải sang, nhóm trái thiếu bit thì thêm 0.

Yêu cầu bài toán: Đổi `11 0001 1001₂` (793₁₀, 10 bit) sang hệ 16.

| Bước | Nhóm 3 | Nhóm 2 | Nhóm 1 |
|---|---|---|---|
| Nhóm từ phải sang | 11 | 0001 | 1001 |
| Thêm 0 bên trái nhóm thiếu | 0011 | 0001 | 1001 |
| Trọng số 8-4-2-1 | 2 + 1 = 3 | 1 | 8 + 1 = 9 |

Kết quả: `11 0001 1001₂ = 319₁₆`. Kiểm tra: 3·256 + 1·16 + 9 = 768 + 16 + 9 = 793.

### 3.3. Đổi 10501 sang hệ 16 bằng hai cách
Tóm tắt: Áp dụng mục 2.3: chia 16 lấy dư và đường vòng qua hệ 2 cho cùng kết quả 2905₁₆.

Yêu cầu bài toán: Đổi 10501₁₀ sang hệ 16 theo cả hai cách.

Cách 1, chia 16 lấy dư:

| Phép chia | Thương | Số dư |
|---|---|---|
| 10501 : 16 | 656 | 5 |
| 656 : 16 | 41 | 0 |
| 41 : 16 | 2 | 9 |
| 2 : 16 | 0 | 2 |

Đọc số dư từ dưới lên: `2905₁₆`.

Cách 2, đường vòng: 10501 = 8192 + 2048 + 256 + 4 + 1 = `10 1001 0000 0101₂`; nhóm lại `0010 1001 0000 0101` cũng ra `2905₁₆`.

Kiểm tra ngược: 2·4096 + 9·256 + 5 = 10501. Trong khung dưới, `format(x, 'X')` viết `x` ra hệ 16 bằng chữ in, không tiền tố.

<!-- sandbox -->
```python
print(int('CAFE', 16))
print(format(10501, 'X'))
print(bin(10501))
```

```text
51966
2905
0b10100100000101
```

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: nhóm 4 bit từ trái sang

**Tình huống:** Minh viết liền `1100011001` (793) rồi cắt nhóm 4 bit từ bên trái.

**Chạy thử:** đọc từng nhóm cắt từ trái.

| Nhóm (từ trái) | Bit | Chữ số hệ 16 |
|---|---|---|
| 1 | `1100` | C |
| 2 | `0110` | 6 |
| 3 | `01` | 1 |
| Kết quả | | `C61₁₆` = 3169₁₀, khác 793 |

**Vì sao:** theo mục 2.2, trọng số tính từ bit bên phải. Cắt từ trái làm mọi bit lệch vị trí.

**Cách sửa:** nhóm từ phải, thêm 0 bên trái nhóm thiếu: `0011 0001 1001` = `319₁₆`; đổi ngược 3·256 + 16 + 9 = 793.

### Bảng quyết định

| Cần đổi | Cách làm |
|---|---|
| Hệ 2 sang hệ 16 | Nhóm 4 bit từ phải, thêm 0 bên trái, tra bảng 8-4-2-1 |
| Hệ 16 sang hệ 2 | Thay mỗi chữ số bằng đúng 4 bit |
| Hệ 16 sang hệ 10 | Nhân mỗi chữ số với 16 mũ vị trí rồi cộng |
| Hệ 10 sang hệ 16 | Chia 16 lấy dư, hoặc đi đường vòng qua hệ 2 |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 5 số hệ 2 dài 8 đến 12 bit để tự đổi sang hệ 16. Chỉ chấm sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói `11 0001 1001₂` bằng `C61₁₆`, đối chiếu với ví dụ 3.2: đúng là `319₁₆`, vì 3·256 + 16 + 9 = 793.

**Câu 1.** Dãy bit `1101 0111₂` viết ở hệ 16 là gì?
- A. `7D₁₆`
- B. `D7₁₆`
- C. `137₁₆`
- D. `E7₁₆`

**Câu 2.** Số `B5₁₆` bằng bao nhiêu ở hệ 10?
- A. 16
- B. 115
- C. 181
- D. 1105

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- Python, hàm có sẵn int, hex, bin, format: https://docs.python.org/3/library/functions.html

Tự học thêm: chạy `ipconfig /all` trong cmd, tìm dòng Physical Address (địa chỉ MAC) và nhận ra các chữ số hệ 16 trong đó.
