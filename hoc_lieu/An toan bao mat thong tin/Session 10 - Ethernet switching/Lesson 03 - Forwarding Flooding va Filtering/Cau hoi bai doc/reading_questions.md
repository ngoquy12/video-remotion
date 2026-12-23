# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Frame từ PC-09 gửi PC-11 đi vào Gi0/1 của SW-01, bảng của SW-01 ghi AA:00:00:00:00:11 ở Gi0/1. Vì sao SW-01 không gửi frame ra cổng nào?

- A. Vì MAC đích chưa có trong bảng nên switch hủy frame
- B. Vì frame đến từ một switch khác nên luôn bị bỏ
- C. Vì MAC đích nằm ở chính cổng vào Gi0/1, PC-11 đã nhận frame từ phía SW-02
- D. Vì cổng uplink Gi0/1 chỉ được ghi một địa chỉ MAC

**Đáp án: C**

**Giải thích:** Đây là filtering: MAC đích có trong bảng và trùng cổng vào. Máy đích ở phía cổng vào đã nhận frame nên SW-01 bỏ frame.

---

### Câu 2: Vẫn frame từ PC-09 gửi PC-11 đi vào Gi0/1, nhưng lúc này bảng của SW-01 không còn dòng AA:00:00:00:00:11. SW-01 làm gì?

- A. Gửi tràn ra mọi cổng đang hoạt động, trừ Gi0/1
- B. Vẫn bỏ frame vì frame đến từ Gi0/1
- C. Gửi frame ngược lại ra Gi0/1
- D. Chỉ gửi ra Fa0/12 của PRN-01

**Đáp án: A**

**Giải thích:** MAC đích unicast không có trong bảng thì switch gửi tràn ra mọi cổng đang hoạt động, trừ cổng vào Gi0/1.

---

### Câu 3: PC-08 đang tắt, PC-06 gửi PC-08 hai lần và cả hai lần frame bị gửi tràn. Minh kết luận "sau lần gửi thứ nhất SW-01 đã ghi PC-08 ở Fa0/8". Kết luận sai ở đâu?

- A. Switch ghi MAC đích ngay khi gửi tràn nên lần thứ hai phải là forwarding
- B. Switch chỉ học khi frame là broadcast
- C. Switch học MAC đích nhưng chỉ sau 300 giây
- D. Switch chỉ học từ MAC nguồn; dòng của PC-08 chỉ có khi PC-08 tự gửi frame vào Fa0/8

**Đáp án: D**

**Giải thích:** Gửi tràn không cho switch biết máy đích ở đâu. Bảng có dòng AA:00:00:00:00:08 ở Fa0/8 chỉ từ khi PC-08 trả lời (frame 3).
