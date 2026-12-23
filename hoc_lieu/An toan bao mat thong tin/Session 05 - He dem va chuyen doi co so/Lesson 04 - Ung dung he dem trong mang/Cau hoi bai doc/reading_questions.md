# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Khi đổi địa chỉ 192.168.10.21 của PC-01, octet cuối 21 được viết thành `00010101`. Vì sao?

- A. Vì 21 = 16 + 4 + 1, nên bit có trọng số 16, 4 và 1 bằng 1, rồi viết đủ 8 bit
- B. Vì 21 = 2 + 1, nên ghép chữ số 2 và 1 thành `10` và `1`
- C. Vì 21 chia 2 được 10, nên lấy `1010` rồi thêm `0101` vào sau
- D. Vì 21 là octet cuối nên luôn bắt đầu bằng ba số 0

**Đáp án: A**

**Giải thích:** Ướm số: 21 = 16 + 4 + 1. Trong 8 trọng số 128, 64, 32, 16, 8, 4, 2, 1, các bit 16, 4, 1 bằng 1, được `00010101`.

---

### Câu 2: Giả sử PC-01 được đổi sang địa chỉ 192.168.10.37. Octet cuối viết ở hệ 2 đủ 8 bit là gì?

- A. `00010101`
- B. `00110111`
- C. `100101`
- D. `00100101`

**Đáp án: D**

**Giải thích:** 37 = 32 + 4 + 1, nên bit 32, 4, 1 bằng 1: `00100101`. Phương án `100101` đúng giá trị nhưng chưa đủ 8 bit của một octet.

---

### Câu 3: Một bạn ghi địa chỉ `192.168.10.256` vào danh sách và cho rằng nó hợp lệ vì ba octet đầu giống địa chỉ của PC-01. Kết luận này sai ở đâu?

- A. Sai vì địa chỉ IPv4 chỉ có 3 octet
- B. Sai vì octet cuối 256 cần 9 bit (`100000000`), vượt giá trị lớn nhất 255 của một octet 8 bit
- C. Sai vì octet thứ ba phải lớn hơn octet thứ tư
- D. Sai vì mọi địa chỉ bắt đầu bằng 192.168 đều không hợp lệ

**Đáp án: B**

**Giải thích:** Mỗi octet có 8 bit, giá trị từ `00000000` = 0 tới `11111111` = 255. Số 256 cần 9 bit nên không thể là một octet.
