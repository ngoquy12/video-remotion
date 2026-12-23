# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong bảng bit của 192.168.15.123/22, octet 3 của mạng gốc là 00001100 = 12, trong khi octet 3 của địa chỉ là 15. Vì sao octet 3 thay đổi?

- A. Vì mạng gốc luôn lấy octet 3 trừ đi 3
- B. Vì octet 4 bằng 123 lớn hơn 12 nên octet 3 phải giảm
- C. Vì đường kẻ sau bit 22 nằm giữa octet 3, phép AND với 11111100 đưa 2 bit host cuối của octet 3 về 0
- D. Vì mask /22 có octet 3 bằng 255 nên octet 3 được làm tròn xuống

**Đáp án: C**

**Giải thích:** /22 = 8 + 8 + 6, nên octet 3 có 6 bit mạng và 2 bit host. 00001111 AND 11111100 = 00001100 = 12.

---

### Câu 2: Giữ nguyên địa chỉ 192.168.15.123 nhưng đổi prefix từ /22 thành /23. Mạng gốc và số host tối đa mới là gì?

- A. 192.168.14.0/23, 510 host
- B. 192.168.12.0/23, 1022 host
- C. 192.168.15.0/23, 254 host
- D. 192.168.14.0/23, 1022 host

**Đáp án: A**

**Giải thích:** Với /23, octet 3 có 7 bit mạng: 00001111 AND 11111110 = 00001110 = 14. Phần host còn 9 bit nên số host tối đa là 2^9 - 2 = 510.

---

### Câu 3: Minh kết luận: "Chia 192.168.10.0/24 thành 192.168.10.0/25 và 192.168.10.128/25 thì tổng số host vẫn là 254". Kết luận này sai ở đâu?

- A. Hai mạng /25 chồng lên nhau nên tổng số host chỉ còn 126
- B. Mạng /25 lớn hơn mạng /24 nên tổng số host phải tăng lên 508
- C. Bit 25 chỉ nhận giá trị 0 nên chỉ có một mạng con dùng được
- D. Mỗi mạng con có riêng địa chỉ mạng gốc và broadcast, nên tổng chỉ còn 2 x 126 = 252 host

**Đáp án: D**

**Giải thích:** Mỗi /25 có 2^7 - 2 = 126 host. Hai mạng con mất thêm 2 địa chỉ (192.168.10.127 và 192.168.10.128) so với một mạng /24.
