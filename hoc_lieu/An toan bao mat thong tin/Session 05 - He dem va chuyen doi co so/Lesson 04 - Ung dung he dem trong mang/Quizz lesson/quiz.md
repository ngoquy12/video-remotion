# Quiz Lesson 04 – Ứng dụng hệ đếm trong mạng

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên giải thích cấu tạo của địa chỉ IPv4 cho người mới. Mô tả nào đúng?

- A. 16 bit, chia thành 2 octet, mỗi octet 8 bit
- B. 48 bit, chia thành 6 nhóm, mỗi nhóm viết bằng hệ 16
- C. 32 bit, chia thành 4 octet, mỗi octet 8 bit
- D. 32 bit, chia thành 8 nhóm, mỗi nhóm 4 bit

**Đáp án: C**

**Giải thích:** Địa chỉ IPv4 là dãy 32 bit chia thành 4 octet (byte); mỗi octet 8 bit, viết ở hệ 10 và cách nhau bằng dấu chấm.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cấu tạo của địa chỉ IPv4: tổng số bit, số octet và số bit của mỗi octet.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Cần kiểm tra địa chỉ `172.25.8.9` có thuộc dải riêng `172.16.0.0/12` hay không. Trình tự nào đúng?

- A. So octet đầu với 172, đổi octet hai sang 8 bit, so 4 bit đầu của nó với `0001`
- B. So octet cuối với 9, rồi đổi octet ba sang hệ 16 để so với dải
- C. Đổi cả bốn octet sang hệ 16, rồi so chữ số đầu tiên với 1
- D. Chỉ cần thấy octet đầu là 172 thì kết luận thuộc dải

**Đáp án: A**

**Giải thích:** Dải /12 cố định 12 bit đầu: 8 bit của octet 172 và 4 bit đầu của octet hai. 25 = `00011001` có 4 bit đầu `0001`, nên địa chỉ thuộc dải.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ý nghĩa ký hiệu /12: số bit đầu cố định, gồm cả một phần của octet thứ hai.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một địa chỉ IPv4 được ghi ở dạng nhị phân như sau:

```text
00001010.00000001.00000010.00000011
```

Địa chỉ này viết ở hệ 10 là gì, và thuộc dải RFC 1918 nào?

- A. `10.1.2.3`, thuộc dải `192.168.0.0/16`
- B. `1010.1.10.11`, không thuộc dải riêng nào
- C. `10.2.4.6`, thuộc dải `172.16.0.0/12`
- D. `10.1.2.3`, thuộc dải `10.0.0.0/8`

**Đáp án: D**

**Giải thích:** Các octet là 8 + 2 = 10, 1, 2, 2 + 1 = 3, nên địa chỉ là `10.1.2.3`. Octet đầu là 10 nên địa chỉ thuộc dải `10.0.0.0/8`.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đổi từng octet 8 bit sang hệ 10 bằng trọng số 128 đến 1, và cách nhận dải theo các bit đầu cố định.

## Câu 4 (So sánh – COMPARISON)

Hai dải địa chỉ riêng `10.0.0.0/8` và `192.168.0.0/16` khác nhau thế nào về phần cố định?

- A. Dải /8 cố định 8 octet đầu, dải /16 cố định 16 octet đầu
- B. Dải /8 cố định 8 bit đầu (octet 10), dải /16 cố định 16 bit đầu (192.168)
- C. Dải /8 cố định 8 bit cuối, dải /16 cố định 16 bit cuối
- D. Hai dải cố định cùng số bit, chỉ khác giá trị octet đầu

**Đáp án: B**

**Giải thích:** Con số sau dấu / là số bit đầu cố định. /8 giữ octet đầu là 10, ba octet sau tùy ý; /16 giữ hai octet đầu 192.168, hai octet sau tùy ý.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ký hiệu /8, /12, /16 trong dải RFC 1918: đó là số bit đầu cố định, tính từ bên trái.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một nhân viên định cấu hình máy tính với địa chỉ `192.168.1.300` vì thấy ba octet đầu giống mạng ở nhà. Dự đoán nào đúng về địa chỉ này?

- A. Hợp lệ, vì octet cuối có thể lớn tùy ý khi ba octet đầu đúng
- B. Hợp lệ, vì máy sẽ tự hiểu 300 là 30
- C. Không hợp lệ, vì 300 cần 9 bit trong khi một octet chỉ có 8 bit, tối đa 255
- D. Không hợp lệ, vì octet cuối của mọi địa chỉ phải nhỏ hơn 100

**Đáp án: C**

**Giải thích:** Mỗi octet có 8 bit nên giá trị từ 0 đến 255. 300 = `100101100` cần 9 bit, không thể đặt vào một octet.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại giới hạn của một octet: 8 bit, từ `00000000` = 0 tới `11111111` = 255.
