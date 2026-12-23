# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Lúc 8:00 bộ đệm của SRV-01 trống, PC-01 hỏi www.saobien.example và SRV-01 gửi 3 câu hỏi ra ngoài. Vì sao câu hỏi đầu tiên gửi tới máy chủ gốc?

- A. Vì máy chủ gốc giữ bản ghi A của mọi website trên Internet
- B. Vì SRV-01 chưa biết gì về tên này, mà máy chủ gốc biết máy chủ của mọi TLD
- C. Vì PC-01 yêu cầu SRV-01 luôn hỏi máy chủ gốc trước
- D. Vì máy chủ gốc là máy chủ có thẩm quyền của saobien.example

**Đáp án: B**

**Giải thích:** Bộ đệm trống nên SRV-01 bắt đầu từ cấp cao nhất. Máy chủ gốc chỉ trả lời "hỏi tiếp máy chủ TLD example", không giữ bản ghi A của website.

---

### Câu 2: Trong ví dụ bản ghi www.saobien.example đổi từ .40 sang .41 lúc 9:00, giả sử TTL của bản ghi cũ là 300 giây thay vì 3600 giây. PC-02 hỏi lúc 8:50. Lúc 9:10, PC-01 nhận địa chỉ nào?

- A. .40, vì SRV-01 giữ kết quả tới 9:50
- B. .40, vì PC-01 đã có bản ghi cũ trong bộ đệm từ 8:50
- C. Không nhận được gì, vì bản ghi đang được sửa
- D. .41, vì kết quả trong bộ đệm SRV-01 hết hạn lúc 8:55 nên SRV-01 hỏi lại

**Đáp án: D**

**Giải thích:** Lưu lúc 8:50 với TTL 300 giây thì hết hạn lúc 8:55. Lúc 9:10 SRV-01 phải hỏi lại máy chủ có thẩm quyền và nhận bản ghi mới .41.

---

### Câu 3: Lúc 9:10, PC-01 vẫn nhận .40. Minh kết luận: "Chạy ipconfig /flushdns trên PC-01 là PC-01 nhận ngay .41". Kết luận này sai ở đâu?

- A. Lệnh đó xóa cả bộ đệm của SRV-01 nên PC-01 không phân giải được tên nào
- B. Lệnh đó chỉ chạy trên máy chủ, không chạy được trên PC-01
- C. Lệnh chỉ xóa bộ đệm của PC-01; SRV-01 vẫn giữ .40 tới 9:50 và trả lại .40
- D. Lệnh đó đổi TTL của bản ghi trên máy chủ có thẩm quyền về 0

**Đáp án: C**

**Giải thích:** ipconfig /flushdns chỉ xóa bộ đệm của máy Windows chạy lệnh. PC-01 hỏi lại SRV-01, nhưng kết quả .40 trong bộ đệm SRV-01 còn hạn tới 9:50.
