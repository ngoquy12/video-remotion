# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Cache của PC-01 đang có dòng "10.20.0.1 - ...:F1". LAPTOP-DT gửi bản tin ARP mang cặp "10.20.0.1 - ...:77" dù PC-01 không hỏi, và dòng 10.20.0.1 đổi thành ...:77. Vì sao?

- A. Vì R-01 đã đổi card mạng nên chuyển MAC sang LAPTOP-DT
- B. Vì ARP không xác thực bên gửi, và IP 10.20.0.1 đã có trong bảng nên MAC cũ bị thay bằng MAC mới
- C. Vì switch ghi đè bảng ARP của PC-01 theo bảng MAC
- D. Vì PC-01 chỉ nhận bản tin ARP từ thiết bị ở phòng họp

**Đáp án: B**

**Giải thích:** ARP không kiểm tra bên gửi có thật là chủ IP. Theo RFC 826, bản tin mang IP đã có trong bảng làm máy cập nhật MAC mới, kể cả khi máy không hỏi.

---

### Câu 2: Giả sử trước đó chị Hạnh đã đặt mục ARP tĩnh "10.20.0.1 - AA:00:00:00:00:F1" trên PC-01. Sau khi nhận bản tin ARP sai từ LAPTOP-DT, dòng 10.20.0.1 của PC-01 là gì?

- A. CC:00:00:00:00:77, vì bản tin mới luôn ghi đè
- B. Dòng bị xóa, PC-01 phải hỏi lại gateway
- C. Vẫn AA:00:00:00:00:F1, vì bản tin ARP không ghi đè được mục tĩnh
- D. Hai dòng cùng tồn tại, PC-01 chọn ngẫu nhiên một dòng

**Đáp án: C**

**Giải thích:** Mục tĩnh không bị bản tin ARP thay đổi, nên frame ra ngoài của PC-01 vẫn tới R-01. Mục tĩnh chỉ bảo vệ chính PC-01.

---

### Câu 3: Bảng ARP của PC-02 có dòng "10.20.0.1  cc-00-00-00-00-00", MAC này không thuộc thiết bị nào. Minh kết luận: "LAPTOP-DT đang nghe lén PC-02". Kết luận này sai ở đâu?

- A. Sai vì MAC không thuộc thiết bị nào nên frame ra ngoài không máy nào nhận; đây là dấu hiệu poisoning gây mất mạng, không phải nghe lén
- B. Sai vì PC-02 không dùng ARP để tìm MAC của gateway
- C. Sai vì LAPTOP-DT có MAC cc-00-00-00-00-00
- D. Sai vì bảng ARP của PC-02 không thể bị ghi sai

**Đáp án: A**

**Giải thích:** Nghe lén cần lưu lượng đi tới máy lạ, tức MAC trong bảng phải là MAC của máy đó. Với MAC không tồn tại, frame ra ngoài không tới được R-01 và PC-02 mất mạng.
