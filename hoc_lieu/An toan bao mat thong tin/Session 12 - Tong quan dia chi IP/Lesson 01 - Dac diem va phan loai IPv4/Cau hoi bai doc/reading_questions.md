# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong nhật ký của R-01, địa chỉ 203.0.113.25 có octet đầu ở hệ 2 là 11001011 và được xếp vào lớp C. Căn cứ nào quyết định lớp này?

- A. Octet cuối 25 nhỏ hơn 254 nên địa chỉ thuộc mạng nhỏ
- B. Ba bit đầu của octet đầu là 110
- C. Địa chỉ có bốn octet, mỗi octet 8 bit
- D. Bit cuối của octet đầu là 1

**Đáp án: B**

**Giải thích:** Lớp được đọc từ các bit đầu của octet đầu: bit đầu 0 là lớp A, 10 là lớp B, 110 là lớp C. 203 = 11001011 có ba bit đầu 110 nên thuộc lớp C.

---

### Câu 2: Minh định gán 224.1.1.50 cho máy in. Nếu Minh đổi sang 240.1.1.50 (octet đầu 240 = 11110000) thì kết quả xếp lớp thế nào?

- A. Lớp C, gán được cho máy in
- B. Lớp D, vẫn là địa chỉ multicast
- C. Lớp B, vì bit thứ hai là 1
- D. Lớp E, dự trữ, vẫn không gán được cho máy in

**Đáp án: D**

**Giải thích:** Bốn bit đầu là 1111 nên địa chỉ thuộc lớp E (octet đầu 240 đến 255), dành cho thử nghiệm. Giống lớp D, lớp E không gán cho một máy.

---

### Câu 3: Một tổ chức cần 65.535 host. Theo cách phân lớp, Minh chọn một mạng lớp B vì "lớp B có khoảng 65 nghìn host". Kết luận này sai ở đâu?

- A. Mạng lớp B chỉ có 65.534 host, thiếu 1 nên phải nhận mạng lớp A
- B. Mạng lớp B có 16.384 host, quá ít cho 65.535 host
- C. Lớp B không gán cho máy nên không chọn được
- D. Nên chọn lớp C vì lớp C có nhiều mạng nhất

**Đáp án: A**

**Giải thích:** Lớp B có 16 bit host, 2^16 - 2 = 65.534 host mỗi mạng, ít hơn 65.535. Lớp nhỏ nhất đủ chỗ là lớp A với 16.777.214 host; 16.384 là số mạng lớp B, không phải số host.
