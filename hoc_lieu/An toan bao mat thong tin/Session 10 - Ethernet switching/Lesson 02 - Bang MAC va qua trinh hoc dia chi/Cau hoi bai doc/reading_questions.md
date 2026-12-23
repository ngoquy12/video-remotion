# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Với aging time 300 giây, dòng của PC-06 (frame cuối lúc 08:55:50) đã bị xóa khi xét lúc 09:01:00. Vì sao?

- A. Vì PC-06 đã đổi sang cổng khác nên dòng cũ bị thay
- B. Vì switch xóa mọi dòng sau mỗi 5 phút, bất kể có frame hay không
- C. Vì đến 09:00:50 dòng đã đủ 300 giây không có frame mới mang MAC nguồn của PC-06
- D. Vì PRN-01 không gửi frame nào cho PC-06 trong 300 giây

**Đáp án: C**

**Giải thích:** Đồng hồ của dòng tính từ frame cuối mang MAC nguồn đó: 08:55:50 cộng 300 giây là 09:00:50, trước 09:01:00 nên dòng đã bị xóa.

---

### Câu 2: Giữ nguyên dữ liệu đó, nhưng PC-06 gửi thêm một frame lúc 08:58:00. Lúc 09:01:00 dòng của PC-06 thế nào?

- A. Vẫn còn, và sẽ bị xóa lúc 09:03:00 nếu không có frame mới
- B. Đã bị xóa lúc 09:00:50 như cũ
- C. Vẫn còn, và không bao giờ bị xóa nữa
- D. Đã bị xóa lúc 09:00:00

**Đáp án: A**

**Giải thích:** Frame lúc 08:58:00 đếm lại đồng hồ từ 0, nên dòng bị xóa lúc 08:58:00 cộng 300 giây là 09:03:00.

---

### Câu 3: PRN-01 đang tắt, PC-05 gửi ba lệnh in tới PRN-01 và bảng không có dòng aa00.0000.0050. Minh kết luận "switch không học". Kết luận này sai ở đâu?

- A. Switch đã học PRN-01 nhưng ẩn dòng đó cho tới khi PRN-01 bật
- B. Switch chỉ học MAC nguồn; PRN-01 chưa gửi frame nào nên chưa có gì để học
- C. Switch chỉ học sau khi đủ 300 giây kể từ frame đầu tiên
- D. Switch chỉ học MAC của máy tính, không học MAC của máy in

**Đáp án: B**

**Giải thích:** Bảng chỉ thêm dòng từ MAC nguồn của frame đi vào. Khi PRN-01 bật và gửi frame, bảng thêm aa00.0000.0050 ở Fa0/12.
