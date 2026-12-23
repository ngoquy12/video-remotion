# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Ở bước 4 của bảng Chạy thử, tầng 2 của SRV-01 kiểm tra frame bằng trailer và thấy lỗi. Packet `192.168.10.21` tới `192.168.10.10` nằm trong frame đó ra sao?

- A. Bị hủy cùng frame, tầng 3 của SRV-01 không nhận được
- B. Được tầng 2 sửa lại bit sai rồi giao lên tầng 3
- C. Được giao lên tầng 3 kèm cảnh báo frame có lỗi
- D. Được tầng 1 của SRV-01 gửi trả lại cho PC-01

**Đáp án: A**

**Giải thích:** Tầng 2 phát hiện frame lỗi thì hủy cả frame, nên packet bên trong không lên tới tầng 3; đó là lý do trang đặt tour không mở.

---

### Câu 2: Minh đi lại sợi cáp cổng 10 tránh xa động cơ máy lạnh. Frame `PC-01` gửi `SRV-01` tới nơi, trailer không báo lỗi. Tầng 3 của SRV-01 nhận được gì?

- A. Cả frame, còn nguyên header và trailer tầng 2
- B. Chỉ header tầng 2 với MAC đích `AA:00:00:00:00:10`
- C. Dãy bit vừa đổi từ tín hiệu điện, chưa ghép thành frame
- D. Packet có IP nguồn `192.168.10.21`, IP đích `192.168.10.10`, đã bỏ header và trailer

**Đáp án: D**

**Giải thích:** Khi trailer không báo lỗi, tầng 2 tháo gói: bóc header và trailer rồi giao packet lên tầng 3. Packet giữ nguyên như lúc PC-01 gửi.

---

### Câu 3: Minh thay card mạng mới cho PC-01 và kết luận: "Card mạng chỉ lo tín hiệu điện, nên chỉ tầng 1 của PC-01 thay đổi, phần tầng 2 vẫn như cũ". Kết luận này sai ở đâu?

- A. Card mạng không liên quan tới tầng nào, mọi tầng do hệ điều hành xử lý
- B. Card mạng chỉ làm việc ở tầng 3, thay card thì phải đổi địa chỉ IP
- C. Cả tầng 1 và tầng 2 đều nằm trên NIC, nên thay card là thay cả hai tầng
- D. Card mạng chỉ lo tầng 2, tín hiệu điện do sợi cáp tự tạo ra

**Đáp án: C**

**Giải thích:** Tầng 1 tín hiệu hóa và tầng 2 đóng gói, tháo gói frame đều nằm trên NIC. Thay card mạng là thay phần cứng làm việc của cả hai tầng; từ tầng 3 trở lên mới do hệ điều hành và ứng dụng đảm nhận.
