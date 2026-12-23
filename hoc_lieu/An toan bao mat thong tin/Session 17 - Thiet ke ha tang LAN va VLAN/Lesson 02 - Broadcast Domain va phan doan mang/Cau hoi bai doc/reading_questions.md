# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Bảng cổng của R-01 ghi g0/1 nối HN-NV 10.20.0.0/23 và g0/2 nối HN-SRV 10.20.2.192/27 là hai broadcast domain khác nhau. Vì sao?

- A. Vì hai mạng có prefix khác nhau nên switch tự tách broadcast
- B. Vì router mặc định không chuyển tiếp broadcast từ cổng này sang cổng khác
- C. Vì HN-SRV ít máy hơn nên không nhận broadcast
- D. Vì cổng g0/2 tắt chế độ full-duplex

**Đáp án: B**

**Giải thích:** Mỗi cổng router nối một mạng IP là ranh giới của một broadcast domain. Broadcast phát trong HN-NV dừng ở cổng g0/1, không sang g0/2.

---

### Câu 2: Trong ví dụ SW-01 nối 5 máy kinh doanh và một dây sang SW-KT có 5 máy kế toán, nếu SW-01 nối 8 máy thay vì 5 thì kết quả đếm là gì?

- A. 11 collision domain, 2 broadcast domain
- B. 13 collision domain, 1 broadcast domain
- C. 14 collision domain, 2 broadcast domain
- D. 14 collision domain, 1 broadcast domain

**Đáp án: D**

**Giải thích:** Collision domain là 8 + 5 + 1 (dây giữa hai switch) = 14. Không có router nên vẫn chỉ 1 broadcast domain.

---

### Câu 3: Sau khi R-01 chia Kinh doanh và Kế toán thành hai LAN, Minh kết luận: "PC-01 không còn gửi được gói tin nào cho PC-KT-01 vì router chặn broadcast." Kết luận sai ở đâu?

- A. Router chỉ không chuyển tiếp broadcast; gói unicast từ PC-01 gửi tới gateway vẫn được R-01 chuyển sang LAN Kế toán theo bảng định tuyến
- B. Router vẫn chuyển tiếp broadcast nếu hai LAN cùng nằm trong khối 10.20.0.0/22
- C. PC-01 gửi được vì SW-01 vẫn gửi tràn frame sang SW-KT
- D. PC-01 gửi được vì PC-KT-01 nằm cùng broadcast domain với PC-01

**Đáp án: A**

**Giải thích:** Chia broadcast domain không cắt liên lạc. Máy khác mạng gửi gói tin tới gateway, router tra bảng định tuyến và chuyển sang cổng nối LAN đích.
