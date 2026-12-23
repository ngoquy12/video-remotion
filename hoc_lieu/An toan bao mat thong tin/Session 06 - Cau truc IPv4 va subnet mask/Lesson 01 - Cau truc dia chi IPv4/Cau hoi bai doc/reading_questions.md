# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong dải 192.168.10.0/24, phần host `11111111` cho địa chỉ 192.168.10.255 và địa chỉ này không gán cho máy in mới được. Vì sao?

- A. Vì octet 255 vượt quá giá trị tối đa của một octet
- B. Vì 192.168.10.255 đã được gán cho router R-01
- C. Vì phần host toàn bit 1 là địa chỉ broadcast của dải
- D. Vì phần host toàn bit 1 là địa chỉ mạng đại diện cho dải

**Đáp án: C**

**Giải thích:** Với /24, phần host là 8 bit cuối. Phần host toàn bit 1 là địa chỉ broadcast, toàn bit 0 (192.168.10.0) là địa chỉ mạng; cả hai không gán cho host.

---

### Câu 2: Ví dụ tính số host cho dải /22 ra 1022 host. Nếu đổi prefix thành /23, số host tối đa là bao nhiêu?

- A. 510
- B. 1022
- C. 512
- D. 2046

**Đáp án: A**

**Giải thích:** /23 có h = 32 - 23 = 9 bit host, 2^9 = 512 tổ hợp, trừ địa chỉ mạng và broadcast còn 510.

---

### Câu 3: Minh kết luận PC-01 (192.168.10.21) và PC-DN-01 (192.168.20.21) thuộc cùng một dải /24 vì cả hai có phần host là 21. Kết luận sai ở đâu?

- A. Với /24 phần host là 24 bit đầu nên phải so octet 1
- B. Hai máy có phần host khác nhau nên chắc chắn khác dải
- C. Hai địa chỉ không hợp lệ vì octet 3 khác nhau
- D. Cùng dải nghĩa là cùng phần mạng (24 bit đầu); 192.168.10 khác 192.168.20

**Đáp án: D**

**Giải thích:** Phần host được phép trùng giữa hai dải khác nhau. Muốn biết hai máy có cùng dải /24 hay không phải so 24 bit đầu: octet 3 là 10 và 20 nên hai máy ở hai dải khác nhau.
