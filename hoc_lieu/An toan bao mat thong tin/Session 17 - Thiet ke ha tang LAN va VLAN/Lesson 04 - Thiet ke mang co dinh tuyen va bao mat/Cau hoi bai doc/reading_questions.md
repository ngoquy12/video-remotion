# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Chính sách VLAN 99 KHACH đặt ở gateway 10.20.2.241 có luật 1 "chặn 10.20.2.240/28 tới 10.20.0.0/22". KHACH-01 (10.20.2.250) gửi gói tới PC-KT-01 (10.20.1.21). Điều gì xảy ra?

- A. Gói được cho qua vì KHACH-01 và PC-KT-01 không cùng VLAN
- B. Gói bị chặn vì 10.20.1.21 thuộc 10.20.0.0/22, khớp luật 1 và R-01 dừng xét
- C. Gói được cho qua theo luật 2 vì luật 2 cho phép mọi đích
- D. Gói không tới R-01 vì SW-01 đã chặn frame từ VLAN 99

**Đáp án: B**

**Giải thích:** R-01 xét luật từ trên xuống và dừng ở luật khớp đầu tiên. Đích 10.20.1.21 nằm trong 10.20.0.0/22 nên khớp luật 1, gói bị chặn.

---

### Câu 2: Giả sử luật 1 chỉ ghi đích là VLAN 20 KE-TOAN 10.20.1.0/25 thay cho 10.20.0.0/22, luật 2 giữ nguyên. KHACH-01 gửi gói tới SRV-01 (10.20.2.200). Kết quả mới là gì?

- A. Gói được cho qua theo luật 2, vì 10.20.2.200 không thuộc 10.20.1.0/25
- B. Gói bị chặn theo luật 1, vì SRV-01 là máy nội bộ
- C. Gói bị chặn theo luật ngầm định cuối bảng
- D. Gói không cần qua R-01 vì SRV-01 cùng VLAN với KHACH-01

**Đáp án: A**

**Giải thích:** 10.20.2.200 nằm ngoài 10.20.1.0/25 nên không khớp luật 1; luật 2 khớp và cho qua. Vì vậy khách lại vào được VLAN 40, trái mục tiêu "chỉ ra Internet".

---

### Câu 3: Khi chấm thiết kế văn phòng Hà Nội (một đường Internet, năm VLAN), Minh ghi "khả năng chịu lỗi: đạt, vì đã chia năm VLAN". Kết luận sai ở đâu?

- A. Sai vì chịu lỗi chỉ được đánh giá khi đã có IPS
- B. Sai vì năm VLAN là quá ít, cần ít nhất mười VLAN
- C. Sai vì chịu lỗi chỉ liên quan tới QoS
- D. Sai vì chịu lỗi cần đường dự phòng; văn phòng chỉ có một đường Internet, đường đó hỏng là ngừng đặt tour

**Đáp án: D**

**Giải thích:** Chia VLAN giúp hiệu năng và bảo mật, không tạo đường dự phòng. Khả năng chịu lỗi đòi hỏi khi một đoạn hỏng, lưu lượng vẫn đi được đường khác, ví dụ đường Internet thứ hai.
