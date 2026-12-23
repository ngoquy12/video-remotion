# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Ở frame 3 (PC-11 gửi SRV-01), SW-01 học AA:00:00:00:00:11 ở Gi0/1 rồi gửi tràn ra mọi cổng trừ Gi0/1. Vì sao SW-01 gửi tràn?

- A. Vì frame đến từ cổng uplink nên luôn được gửi tràn
- B. Vì SRV-01 chưa gửi frame nào nên bảng của SW-01 chưa có AA:00:00:00:00:10
- C. Vì cổng Gi0/1 đã mang hai MAC nên bảng bị đầy
- D. Vì frame 3 là frame broadcast

**Đáp án: B**

**Giải thích:** Switch chỉ học từ MAC nguồn. Trước frame 4, SRV-01 chưa gửi frame nào nên SW-01 chưa biết nó ở Fa0/10 và phải gửi tràn.

---

### Câu 2: Giả sử trước frame 3, SRV-01 đã từng gửi frame nên SW-01 có AA:00:00:00:00:10 ở Fa0/10. Frame 3 đi vào Gi0/1 của SW-01 sẽ ra đâu?

- A. Mọi cổng trừ Gi0/1
- B. Không cổng nào, vì frame đến từ Gi0/1
- C. Ngược lại ra Gi0/1
- D. Chỉ Fa0/10

**Đáp án: D**

**Giải thích:** MAC đích có trong bảng ở Fa0/10, khác cổng vào Gi0/1, nên SW-01 forwarding ra đúng Fa0/10.

---

### Câu 3: PC-09 vừa chuyển sang Fa0/15 của SW-01. Frame đầu tiên SRV-01 gửi PC-09 không tới nơi, Minh kết luận "SW-02 bị hỏng". Kết luận sai ở đâu?

- A. SW-01 còn dòng cũ AA:00:00:00:00:09 ở Gi0/1 nên gửi frame sang phòng họp; khi PC-09 gửi frame từ Fa0/15, dòng được sửa
- B. SW-02 vẫn còn dòng của PC-09 ở Fa0/1 nên không gửi tiếp
- C. SW-01 đã học PC-09 ở Fa0/15 ngay khi cắm cáp, chỉ có SW-02 sai
- D. Frame đầu tiên luôn bị bỏ sau khi một máy đổi cổng

**Đáp án: A**

**Giải thích:** Bảng MAC chỉ sửa khi máy gửi frame từ cổng mới (hoặc dòng cũ hết hạn sau 300 giây). SW-02 hoạt động đúng: nó đã xóa dòng của PC-09 và gửi tràn trừ Gi0/1.
