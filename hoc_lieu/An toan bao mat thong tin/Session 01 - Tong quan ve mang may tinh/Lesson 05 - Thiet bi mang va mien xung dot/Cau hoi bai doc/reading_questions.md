# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Bảng MAC của SW-01 đang có dòng "AA:00:00:00:00:10 - cổng 10". Khi PC-01 gửi frame cho SRV-01, switch làm gì?

- A. Gửi frame ra mọi cổng đang có thiết bị
- B. Gửi frame ra cổng 1 vì đó là cổng của PC-01
- C. Giữ frame trong bộ đệm cho tới khi SRV-01 hỏi
- D. Chỉ gửi frame ra cổng 10

**Đáp án: D**

**Giải thích:** Switch tra địa chỉ MAC đích trong bảng MAC và chỉ gửi frame ra cổng tương ứng.

---

### Câu 2: Vẫn với bảng MAC đó (AA:00:00:00:00:01 cổng 1, AA:00:00:00:00:02 cổng 2, AA:00:00:00:00:10 cổng 10), PC-01 gửi frame cho PC-03 có MAC AA:00:00:00:00:03. Frame đi ra cổng nào?

- A. Chỉ cổng 3
- B. Các cổng còn lại, trừ cổng 1
- C. Chỉ cổng 10
- D. Không cổng nào, frame bị hủy

**Đáp án: B**

**Giải thích:** MAC đích chưa có trong bảng nên switch gửi ra các cổng còn lại. Khi PC-03 trả lời, switch học thêm AA:00:00:00:00:03 ở cổng 3.

---

### Câu 3: SW-01 vừa bật nguồn, Minh thấy frame đầu tiên của PC-01 gửi SRV-01 xuất hiện ở cả cổng 2, 3 và 24 nên báo "switch hỏng". Vì sao kết luận này sai?

- A. Vì mỗi cổng switch chung một collision domain với các cổng khác
- B. Vì switch luôn gửi mọi frame ra mọi cổng như Hub
- C. Vì bảng MAC còn trống, switch chưa biết SRV-01 ở cổng nào; tới frame 3 dữ liệu chỉ ra cổng 10
- D. Vì cổng 24 là cổng của SRV-01 nên frame phải ra cổng 24

**Đáp án: C**

**Giải thích:** Switch học từ địa chỉ MAC nguồn. Sau khi SRV-01 trả lời, bảng có dòng của SRV-01 và frame chỉ ra cổng 10.
