# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Bảng ướm số với 10501 có dòng đầu "10501 - 8192 = 2309". Vì sao lần đầu chọn 8192 mà không chọn 16384?

- A. Vì 8192 là lũy thừa của 2 nhỏ nhất có năm chữ số
- B. Vì cách ướm số luôn bắt đầu từ 2¹³ với mọi số cần đổi
- C. Vì 8192 là lũy thừa của 2 lớn nhất không vượt quá 10501, còn 16384 vượt quá
- D. Vì 16384 đã được dùng ở một lần khác nên không được dùng lại

**Đáp án: C**

**Giải thích:** Bước 1 của ướm số chọn lũy thừa của 2 lớn nhất không vượt quá số đang xét. 2¹⁴ = 16384 lớn hơn 10501 nên chọn 2¹³ = 8192.

---

### Câu 2: Vẫn với cách ướm số đó, nếu số cần đổi là 10505 thay vì 10501 thì kết quả ở hệ 2 là gì?

- A. 10 1001 0000 1001₂
- B. 10 1001 0000 0101₂
- C. 10 1001 0000 1101₂
- D. 10 1001 0001 0001₂

**Đáp án: A**

**Giải thích:** 10505 = 8192 + 2048 + 256 + 9, và 9 = 8 + 1. Bit 1 ở vị trí 13, 11, 8, 3, 0 nên kết quả là 10 1001 0000 1001₂.

---

### Câu 3: Minh thấy 2056 = 1000 0000 1000₂ chỉ có hai bit 1, nên kết luận đổi 2056 bằng chia 2 cũng chỉ cần 2 phép chia. Kết luận sai ở đâu?

- A. Chia 2 với 2056 cần 3 phép chia, vì phải chia thêm một lần để thương bằng 0
- B. Chia 2 không đổi được 2056, vì 2056 lớn hơn 2048
- C. Số phép chia bằng số bit 0, nên cần 10 phép chia
- D. Số phép chia bằng số bit của kết quả, nên cần 12 phép chia; chỉ ướm số mới cần 2 phép trừ

**Đáp án: D**

**Giải thích:** Mỗi phép chia cho 2 sinh ra một bit, kể cả bit 0, nên dãy 12 bit cần 12 phép chia. Ướm số chỉ làm một phép trừ cho mỗi bit 1.
