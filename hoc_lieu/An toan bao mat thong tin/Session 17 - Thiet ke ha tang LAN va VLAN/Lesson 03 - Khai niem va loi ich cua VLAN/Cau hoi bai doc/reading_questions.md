# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Bảng VLAN của Sao Biển ghi VLAN 30 KY-THUAT là 10.20.1.128/25, gateway 10.20.1.129. PC-IT-01 (10.20.1.141) gửi dữ liệu cho PC-KT-01 (10.20.1.21). PC-IT-01 gửi gói cho ai trước?

- A. Cho gateway 10.20.1.129, vì 10.20.1.21 nằm ngoài mạng 10.20.1.128/25
- B. Thẳng cho PC-KT-01, vì hai địa chỉ cùng dạng 10.20.1.x
- C. Cho gateway 10.20.1.1 của VLAN 20, vì đích thuộc VLAN 20
- D. Gửi broadcast ra mọi cổng của SW-01 để tìm PC-KT-01

**Đáp án: A**

**Giải thích:** Với mask /25, VLAN 30 chỉ gồm 10.20.1.128 đến 10.20.1.255 nên 10.20.1.21 thuộc VLAN 20. Máy khác VLAN không gửi frame trực tiếp, PC-IT-01 gửi cho gateway của chính VLAN mình là 10.20.1.129.

---

### Câu 2: Trên SW-01, Fa0/1 đến Fa0/8 thuộc VLAN 10, Fa0/9 đến Fa0/14 thuộc VLAN 20, Fa0/15 đến Fa0/20 thuộc VLAN 30. Nếu PC-IT-01 chuyển từ Fa0/15 sang cắm Fa0/10 rồi gửi broadcast, broadcast ra những cổng nào?

- A. Fa0/16 đến Fa0/20, như khi còn ở Fa0/15
- B. Mọi cổng còn lại của SW-01
- C. Fa0/1 đến Fa0/8
- D. Fa0/9 và Fa0/11 đến Fa0/14

**Đáp án: D**

**Giải thích:** VLAN của cổng quyết định broadcast domain. Fa0/10 thuộc VLAN 20 nên broadcast chỉ ra các cổng VLAN 20 còn lại: Fa0/9 và Fa0/11 đến Fa0/14.

---

### Câu 3: Laptop kế toán đặt 10.20.1.22/25 nhưng cắm vào Fa0/4 (VLAN 10). Minh kết luận: "Laptop cùng mạng 10.20.1.0/25 với PC-KT-01 nên chắc chắn mở được thư mục chung". Kết luận sai ở đâu?

- A. Sai vì laptop phải đặt mask /24 mới vào được VLAN 20
- B. Sai vì PC-KT-01 không trả lời broadcast ARP từ máy lạ
- C. Sai vì VLAN của cổng quyết định frame tới đâu: broadcast ARP chỉ ra cổng VLAN 10, PC-KT-01 ở VLAN 20 không nhận
- D. Sai vì laptop phải gửi qua gateway 10.20.0.1 của VLAN 10

**Đáp án: C**

**Giải thích:** Địa chỉ IP đặt trên máy không quyết định VLAN. Fa0/4 thuộc VLAN 10 nên broadcast ARP của laptop không tới Fa0/9 của PC-KT-01; cắm sang cổng VLAN 20 thì mới có trả lời.
