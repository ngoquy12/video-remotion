# Quiz Lesson 01 – Cấu trúc và cách viết IPv6

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên nhập bốn địa chỉ IPv6 vào tài liệu cấu hình. Địa chỉ nào được viết đúng cú pháp?

- A. `2001:db8::a::5`, có hai chỗ rút gọn nhóm 0
- B. `2001:db8:a:0:0:0:0:0:5`, có chín nhóm số
- C. `2001:db8:a::5`, có một chỗ rút gọn nhóm 0
- D. `2001:db8:g::5`, có nhóm chứa chữ cái g

**Đáp án: C**

**Giải thích:** `2001:db8:a::5` dùng `::` một lần, khôi phục được đúng 8 nhóm. Hai chỗ `::` không xác định được số nhóm, chín nhóm vượt 128 bit, còn `g` không phải chữ số hệ 16.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cấu trúc IPv6: đúng 8 nhóm 16 bit, chữ số hệ 16 từ 0 đến f, dấu `::` chỉ được dùng một lần.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Cần viết dạng chuẩn rút gọn cho một địa chỉ IPv6 đầy đủ có hai dãy nhóm 0 dài khác nhau. Trình tự nào đúng?

- A. Bỏ số 0 đầu mỗi nhóm, tìm các dãy nhóm 0, thay dãy dài nhất bằng `::`
- B. Thay mọi dãy nhóm 0 bằng `::`, rồi mới bỏ số 0 đầu mỗi nhóm còn lại
- C. Bỏ mọi số 0 trong từng nhóm, rồi thay dãy ngắn nhất bằng `::`
- D. Thay dãy nhóm 0 đứng trước bằng `::`, rồi bỏ số 0 cuối mỗi nhóm

**Đáp án: A**

**Giải thích:** Quy tắc 1 bỏ số 0 bên trái từng nhóm; sau đó tìm các dãy nhóm 0 và chỉ thay dãy dài nhất bằng `::` (bằng nhau thì dãy trước).

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai quy tắc rút gọn IPv6: chỉ bỏ số 0 bên trái, và `::` dùng đúng một lần cho dãy nhóm 0 dài nhất.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Đoạn mã Python sau in ra gì?

```python
from ipaddress import IPv6Address
print(IPv6Address('2001:0db8:0000:0000:0000:00a0:0000:0001').compressed)
```

- A. `2001:db8::a:0:1`
- B. `2001:db8:0:0:0:a0::1`
- C. `2001:db8::a0::1`
- D. `2001:db8::a0:0:1`

**Đáp án: D**

**Giải thích:** Sau quy tắc 1 được `2001:db8:0:0:0:a0:0:1`. Dãy nhóm 3 đến 5 dài nhất nên thành `::`; nhóm 0 đứng riêng giữ `0`; `00a0` thành `a0`, không thành `a`.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách viết chuẩn: bỏ số 0 bên trái, rút gọn dãy nhóm 0 dài nhất, nhóm 0 đứng riêng giữ nguyên.

## Câu 4 (So sánh – COMPARISON)

Địa chỉ `2001:db8:0:0:1:0:0:0` có hai cách rút gọn hợp lệ: `2001:db8::1:0:0:0` và `2001:db8:0:0:1::`. So sánh hai cách này, nhận định nào đúng?

- A. Cách thứ nhất là chuẩn vì dãy nhóm 0 đứng trước luôn được ưu tiên
- B. Cách thứ hai là chuẩn vì nó rút gọn dãy nhóm 0 dài hơn (3 nhóm so với 2)
- C. Hai cách đều chuẩn vì cùng khôi phục ra một địa chỉ
- D. Cách thứ hai sai vì `::` không được đặt ở cuối địa chỉ

**Đáp án: B**

**Giải thích:** Cả hai đều hợp lệ, nhưng cách viết chuẩn rút gọn dãy dài nhất: nhóm 6 đến 8 (3 nhóm) dài hơn nhóm 3 đến 4 (2 nhóm). Dãy trước chỉ được chọn khi hai dãy dài bằng nhau.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quy định cách viết chuẩn IPv6: ưu tiên dãy nhóm 0 dài nhất, chỉ khi bằng nhau mới chọn dãy đứng trước.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một nhân viên rút gọn nhóm `0a00` trong địa chỉ IPv6 thành `a` để địa chỉ ngắn hơn. Hậu quả của cách viết này là gì?

- A. Không sao, vì `a` và `0a00` có cùng giá trị
- B. Thiết bị tự thêm lại số 0 vào cuối nhóm nên vẫn đúng
- C. Địa chỉ đổi thành địa chỉ khác, vì nhóm `a` được hiểu là `000a`
- D. Địa chỉ bị từ chối vì một nhóm chỉ còn một chữ số

**Đáp án: C**

**Giải thích:** Chỉ được bỏ số 0 bên trái nên `0a00` viết gọn là `a00`. Khi đọc, `a` được bù số 0 bên trái thành `000a`, khác `0a00`, nên trỏ tới địa chỉ khác.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quy tắc bỏ số 0 trong nhóm IPv6: chỉ bỏ số 0 bên trái; số 0 bên phải mang giá trị.
