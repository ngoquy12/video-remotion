# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Khi tải tệp báo giá, PC-01 nhận segment SEQ = 8001 mang 1460 byte và trả ACK = 9461. Con số 9461 cho biết điều gì?

- A. PC-01 đã nhận đủ tới byte 9460 và đang chờ byte 9461
- B. PC-01 đã nhận tổng cộng 9461 byte kể từ đầu tệp
- C. SRV-01 phải gửi lại segment SEQ = 8001
- D. Bộ đệm của PC-01 còn trống 9461 byte

**Đáp án: A**

**Giải thích:** ACK là số thứ tự byte tiếp theo bên nhận đang chờ: 8001 + 1460 = 9461. Còn chỗ trống trong bộ đệm được báo bằng trường window, không phải ACK.

---

### Câu 2: Bốn ACK của PC-01 mang window 5840, 2920, 0, 4380. Nếu ACK thứ tư mang window 7300 thay cho 4380, SRV-01 được gửi tiếp tối đa bao nhiêu segment đầy trước khi chờ ACK?

- A. 4 segment
- B. 7 segment
- C. 6 segment
- D. 5 segment

**Đáp án: D**

**Giải thích:** Mỗi segment đầy mang 1460 byte (MSS). 7300 / 1460 = 5, nên SRV-01 được gửi tối đa 5 segment đầy chưa được xác nhận.

---

### Câu 3: Thấy ACK thứ ba của PC-01 mang window 0, Minh kết luận kết nối TCP với SRV-01 đã đứt và định khởi động lại SRV-01. Kết luận này sai ở đâu?

- A. Window 0 nghĩa là SRV-01 được gửi không giới hạn, kết nối đang chạy nhanh nhất
- B. Window 0 chỉ nghĩa là bộ đệm của PC-01 đang đầy; SRV-01 dừng gửi và chờ window mới, kết nối vẫn còn
- C. Window 0 nghĩa là một segment đã mất, SRV-01 chỉ cần gửi lại ngay segment đó
- D. Window 0 chỉ xuất hiện trong bắt tay ba bước nên không liên quan tới việc tải tệp

**Đáp án: B**

**Giải thích:** Đây là điều khiển luồng: ứng dụng trên PC-01 đọc chậm nên bộ đệm đầy. Khi ứng dụng đọc tiếp, PC-01 báo window mới (4380) và SRV-01 gửi tiếp 3 segment.
