# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong bảng chọn kích thước, cột k = 4 có 2^k = 16 và 2^k - 2 = 14. Vì sao mạng 10 người dùng được chọn /28?

- A. Vì 14 là số nhỏ nhất trên dòng 2^k - 2 không nhỏ hơn 10, ứng với k = 4 và prefix 32 - 4 = 28
- B. Vì 16 là lũy thừa của 2 gần với 10 nhất, nên lấy prefix bằng 16 cộng 12
- C. Vì mạng lớp C /24 có 254 host, chia cho 10 người dùng được khoảng 28
- D. Vì 6 trên dòng 2^k - 2 nhỏ hơn 10, nên lấy prefix của ô 6 rồi trừ đi 1

**Đáp án: A**

**Giải thích:** Quy tắc là dò dòng 2^k - 2 và lấy số nhỏ nhất không nhỏ hơn số host cần: 6 nhỏ hơn 10, 14 đạt nên k = 4, prefix là 32 - 4 = /28.

---

### Câu 2: Nếu mạng trong ví dụ có 15 người dùng thay vì 10, prefix và số địa chỉ thừa là bao nhiêu?

- A. Vẫn /28, thừa 1 địa chỉ vì 2^4 = 16 không nhỏ hơn 15
- B. /29, thừa 0 địa chỉ vì mạng nhỏ hơn thì tiết kiệm hơn
- C. /26, thừa 47 địa chỉ để có chỗ mở rộng
- D. /27, thừa 15 địa chỉ vì 14 nhỏ hơn 15 nên phải lấy 30

**Đáp án: D**

**Giải thích:** Trên dòng 2^k - 2, 14 nhỏ hơn 15 nên ô 14 không đạt; ô tiếp theo là 30 (k = 5), prefix /27, thừa 30 - 15 = 15.

---

### Câu 3: Minh kết luận: "Chia đều 10.20.0.0/22 thành tám mạng /25 là đủ, vì 8 mạng con nhiều hơn 5 mạng cần dùng". Kết luận này sai ở đâu?

- A. Khối /22 chỉ chia được bốn mạng /25, không phải tám
- B. Mạng /25 có 254 host, quá lớn cho đường nối hai router
- C. Mỗi mạng /25 chỉ có 126 host, không chứa được 400 nhân viên Hà Nội
- D. Mạng /25 nằm ngoài khối 10.20.0.0/22 nên không được dùng

**Đáp án: C**

**Giải thích:** Đủ số mạng con chưa đủ: mạng lớn nhất cần 400 host mà /25 chỉ có 126. Không prefix chung nào đáp ứng cả hai điều kiện, nên phải dùng VLSM.
