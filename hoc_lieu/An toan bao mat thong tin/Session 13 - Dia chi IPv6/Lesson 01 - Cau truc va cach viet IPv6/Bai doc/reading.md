# Cấu trúc và cách viết IPv6

## 1. Bài toán: địa chỉ dài 39 ký tự

*Hình 1.1: Cùng một địa chỉ IPv6, viết đầy đủ 32 chữ số hệ 16, rút gọn theo hai quy tắc chỉ còn 14 ký tự*

Nhà mạng cấp cho Sao Biển dải IPv6 `2001:db8:10::/64`. Chị Hạnh nhờ Minh chép các địa chỉ vào tài liệu cấu hình.

Có hai rủi ro: viết đầy đủ thì mỗi địa chỉ dài 39 ký tự, chép sót một chữ số là sai địa chỉ; rút gọn sai quy tắc thì thiết bị từ chối hoặc hiểu thành địa chỉ khác.

Minh cần nắm cấu trúc 128 bit của IPv6 và hai quy tắc rút gọn chuẩn.

## 2. Khái niệm và cơ chế

### 2.1. Vì sao có IPv6 và cấu trúc 128 bit

IPv4 chỉ có 2^32 = 4.294.967.296 địa chỉ, không đủ khi mỗi người dùng nhiều thiết bị. Địa chỉ riêng, NAT, chia mạng con chỉ giúp tiết kiệm; IPv6 (Internet Protocol version 6) ra đời để mở rộng không gian địa chỉ.

| Đặc điểm | IPv4 | IPv6 |
|---|---|---|
| Độ dài | 32 bit | 128 bit |
| Số địa chỉ | 2^32, khoảng 4,3 tỉ | 2^128, khoảng 3,4 × 10^38 |
| Cách viết | 4 octet hệ 10, dấu chấm | 8 nhóm hệ 16, dấu hai chấm |

- **Nhóm** (còn gọi là hextet): 128 / 8 = 16 bit, viết bằng 4 chữ số hệ 16 vì mỗi chữ số ứng với 4 bit. Tám nhóm là 32 chữ số.
- **Prefix** (tiền tố): viết sau dấu `/`, cho biết bao nhiêu bit đầu là phần mạng; một mạng LAN IPv6 thường dùng `/64`.
- **Về bảo mật**: IPv6 được thiết kế có hỗ trợ IPsec, nhưng mức an toàn vẫn phụ thuộc cấu hình và vận hành, không tự động an toàn hơn IPv4.

| Ví dụ luyện cách viết (bài giảng, không phải dải tài liệu) |
|---|
| `2001:ABCD:0001:0000:0010:0000:0000:0001/64` |

### 2.2. Quy tắc 1: bỏ số 0 ở đầu mỗi nhóm

Trong từng nhóm, các số 0 đứng đầu (bên trái) có thể bỏ, giống như viết `007` thành `7`.

| Nhóm đầy đủ | `0001` | `0010` | `0abc` | `0000` |
|---|---|---|---|---|
| Sau quy tắc 1 | `1` | `10` | `abc` | `0` |

- **Chỉ bỏ số 0 bên trái**: số 0 ở bên phải mang giá trị (`0010` là 16, `0001` là 1). Nhóm toàn 0 còn một chữ số `0`.

| Ví dụ bài giảng | Địa chỉ |
|---|---|
| Đầy đủ | `2001:ABCD:0001:0000:0010:0000:0000:0001` |
| Sau quy tắc 1 | `2001:ABCD:1:0:10:0:0:1` |

### 2.3. Quy tắc 2: thay một dãy nhóm 0 bằng `::`

Một dãy nhóm toàn 0 liên tiếp có thể thay bằng hai dấu hai chấm `::`. Khi đọc lại, `::` được bù đủ số nhóm 0 sao cho tổng là 8 nhóm.

- **Chỉ dùng `::` một lần** trong một địa chỉ; dùng hai lần thì không biết mỗi chỗ thay mấy nhóm.
- **Cách viết chuẩn** (RFC 5952): rút gọn dãy 0 dài nhất; hai dãy dài bằng nhau thì rút dãy đứng trước; một nhóm 0 đứng riêng thì giữ `0`; chữ số hệ 16 viết thường.

| Cách viết `2001:ABCD:1:0:10:0:0:1` | Hợp lệ? | Chuẩn? |
|---|---|---|
| `2001:abcd:1::10:0:0:1` | Có, `::` thay 1 nhóm | Không, dãy dài hơn ở sau |
| `2001:abcd:1:0:10::1` | Có, `::` thay 2 nhóm | Có |

Kiểm tra bằng Python: `IPv6Address(...)` đọc một địa chỉ IPv6; `.compressed` cho cách viết chuẩn rút gọn; `.exploded` cho cách viết đầy đủ 8 nhóm.

<!-- sandbox -->
```python
from ipaddress import IPv6Address
addr = IPv6Address('2001:ABCD:0001:0000:0010:0000:0000:0001')
print(addr.compressed)
print(addr.exploded)
```

```text
2001:abcd:1:0:10::1
2001:abcd:0001:0000:0010:0000:0000:0001
```

### 2.4. Mô phỏng rút gọn từng bước một địa chỉ

Chọn tình huống, bấm Tiếp theo để xem địa chỉ qua quy tắc 1, tìm dãy nhóm 0, qua quy tắc 2, và vì sao không được dùng `::` hai lần.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: kiểm tra cấu trúc 8 nhóm (2.1), bỏ số 0 đầu nhóm (2.2), rút gọn bằng `::` và khôi phục lại (2.3).

### 3.1. Kiểm tra ba địa chỉ trong bản nháp
Tóm tắt: Áp dụng mục 2.1: địa chỉ đầy đủ có đúng 8 nhóm, mỗi nhóm 4 chữ số hệ 16.

Yêu cầu bài toán: Bản nháp của Minh có ba dòng viết đầy đủ. Dòng nào đúng cấu trúc IPv6?

| Dòng chép | Số nhóm | Hợp lệ? |
|---|---|---|
| `2001:0db8:0010:0000:0000:0000:0000:0001` | 8 | Có, đủ 128 bit |
| `2001:0db8:0010:0000:0000:0000:0001` | 7 | Không, thiếu 16 bit |
| `2001:0db8:0010:0000:0000:0000:0000:000g` | 8 | Không, `g` không phải chữ số hệ 16 |

### 3.2. Bỏ số 0 đầu nhóm cho địa chỉ của Sao Biển
Tóm tắt: Áp dụng mục 2.2: xét từng nhóm, chỉ bỏ số 0 bên trái.

Yêu cầu bài toán: Áp quy tắc 1 cho `2001:0db8:0010:0000:0000:0000:0000:0001`, địa chỉ đầu tiên của dải `2001:db8:10::/64`.

| Nhóm | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Đầy đủ | `2001` | `0db8` | `0010` | `0000` | `0000` | `0000` | `0000` | `0001` |
| Quy tắc 1 | `2001` | `db8` | `10` | `0` | `0` | `0` | `0` | `1` |

Kết quả: `2001:db8:10:0:0:0:0:1`. Nhóm 3 là `10`, không phải `1`.

### 3.3. Rút gọn bằng `::` rồi khôi phục
Tóm tắt: Áp dụng mục 2.3: thay dãy 0 dài nhất bằng `::`, khi khôi phục bù đủ 8 nhóm.

Yêu cầu bài toán: Viết dạng chuẩn rút gọn của `2001:db8:10:0:0:0:0:1` (đã qua quy tắc 1), rồi khôi phục ngược để kiểm tra.

| Bước | Kết quả |
|---|---|
| Dãy nhóm 0 | Nhóm 4 đến 7, chỉ một dãy |
| Quy tắc 2 | `2001:db8:10::1` |
| Khôi phục | Trái `::` 3 nhóm, phải 1 nhóm: `::` là 8 - 3 - 1 = 4 nhóm `0000` |

<!-- sandbox -->
```python
from ipaddress import IPv6Address
print(IPv6Address('2001:0db8:0010:0000:0000:0000:0000:0001').compressed)
print(IPv6Address('2001:db8:10::1').exploded)
```

```text
2001:db8:10::1
2001:0db8:0010:0000:0000:0000:0000:0001
```

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: dùng `::` hai lần

**Tình huống:** Minh muốn ngắn hơn nữa nên viết `2001:ABCD::10::1`.

**Chạy thử:** bù nhóm 0 để đủ 8 nhóm. Ngoài `::` có 4 nhóm, hai chỗ `::` phải chia nhau 4 nhóm 0.

| Cách chia | Địa chỉ đầy đủ |
|---|---|
| Chỗ đầu 2 nhóm, chỗ sau 2 nhóm | `2001:ABCD:0:0:10:0:0:1` |
| Chỗ đầu 1 nhóm, chỗ sau 3 nhóm | `2001:ABCD:0:10:0:0:0:1` |
| Chỗ đầu 3 nhóm, chỗ sau 1 nhóm | `2001:ABCD:0:0:0:10:0:1` |

**Vì sao:** theo mục 2.3, `::` chỉ được dùng một lần để việc bù nhóm có đúng một cách. Một chuỗi ứng với nhiều địa chỉ nên thiết bị và Python đều từ chối (`IPv6Address` báo lỗi `At most one '::' permitted`).

**Cách sửa:** giữ `::` cho dãy dài nhất (bằng nhau thì dãy trước): `2001:abcd::10:0:0:1` và `2001:abcd:0:10::1`.

### Bảng quyết định

| Câu hỏi | Cách làm |
|---|---|
| Có nhiều dãy nhóm 0? | `::` cho dãy dài nhất, bằng nhau thì dãy trước |
| Chỉ một nhóm 0 đứng riêng? | Giữ `0` |
| Cần khôi phục địa chỉ? | `::` bằng 8 trừ số nhóm còn lại |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 4 địa chỉ IPv6 đầy đủ để tôi tự rút gọn theo hai quy tắc. Chỉ chấm sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI rút gọn ví dụ bài giảng ra kết quả khác `2001:abcd:1:0:10::1`, chạy lại khung Python ở mục 2.3.

**Câu 1.** Địa chỉ IPv6 dài bao nhiêu bit và mỗi nhóm có bao nhiêu chữ số hệ 16?
- A. 64 bit, mỗi nhóm 4 chữ số
- B. 128 bit, mỗi nhóm 4 chữ số
- C. 128 bit, mỗi nhóm 8 chữ số
- D. 32 bit, mỗi nhóm 2 chữ số

**Câu 2.** Sau quy tắc 1, một địa chỉ là `2001:db8:0:0:1:0:0:1`. Cách viết chuẩn rút gọn là gì?
- A. `2001:db8::1::1`
- B. `2001:db8:0:0:1::1`
- C. `2001:db8::1:0:0:1`
- D. `2001:db8::1:1`

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- RFC 4291, IPv6 Addressing Architecture: https://www.rfc-editor.org/rfc/rfc4291
- RFC 5952, A Recommendation for IPv6 Address Text Representation: https://www.rfc-editor.org/rfc/rfc5952

Tự học thêm: các loại địa chỉ IPv6 và cách một máy tự tạo địa chỉ (Lesson 02).
