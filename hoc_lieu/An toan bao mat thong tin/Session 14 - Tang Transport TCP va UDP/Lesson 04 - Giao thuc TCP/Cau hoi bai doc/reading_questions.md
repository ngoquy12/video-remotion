# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong tệp báo giá 4.000 byte, segment 2 có SEQ = 1660, mang 1460 byte (byte 1660 đến 3119), và PC-DN-01 trả ACK = 3120. Vì sao ACK là 3120?

- A. Vì 3120 là số thứ tự của byte tiếp theo PC-DN-01 đang chờ
- B. Vì 3120 là số thứ tự của byte cuối cùng PC-DN-01 vừa nhận
- C. Vì ACK luôn bằng SEQ của segment cộng MSS cộng thêm 1
- D. Vì 3120 là số byte PC-DN-01 còn nhận được lúc này

**Đáp án: A**

**Giải thích:** ACK = SEQ + số byte = 1660 + 1460 = 3120: đã nhận đủ tới byte 3119, đang chờ byte 3120.

---

### Câu 2: Vẫn SEQ khởi đầu 200 và MSS 1460 byte, nhưng tệp báo giá chỉ dài 3.500 byte. Segment 3 có SEQ bao nhiêu và PC-DN-01 trả ACK bao nhiêu sau segment 3?

- A. SEQ = 3120, ACK = 4580
- B. SEQ = 2920, ACK = 3500
- C. SEQ = 3120, ACK = 3700
- D. SEQ = 3121, ACK = 3701

**Đáp án: C**

**Giải thích:** Hai segment đầu mang 1460 + 1460 = 2920 byte nên segment 3 có SEQ = 200 + 2920 = 3120 và mang 3500 - 2920 = 580 byte; ACK = 3120 + 580 = 3700.

---

### Câu 3: Segment 2 (SEQ = 1660) mất, segment 3 (SEQ = 3120) tới PC-DN-01. Minh kết luận "PC-DN-01 sẽ trả ACK = 4200 vì segment cuối đã tới". Kết luận sai ở đâu?

- A. ACK phải là 3121 vì segment 3 bắt đầu ở byte 3120
- B. PC-DN-01 không trả ACK nào vì TCP chỉ xác nhận khi đủ tệp
- C. ACK phải là 4201 vì segment cuối được cộng thêm 1
- D. Byte 1660 chưa tới nên ACK vẫn là 1660, byte tiếp theo đang chờ

**Đáp án: D**

**Giải thích:** ACK chỉ byte tiếp theo bên nhận đang chờ; còn thiếu byte 1660 đến 3119 nên ACK vẫn là 1660 cho tới khi segment 2 được gửi lại.
