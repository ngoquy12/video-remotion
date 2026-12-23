# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong bốn gói DHCP của PC-05, gói Request có IP nguồn 0.0.0.0 và IP đích 255.255.255.255 dù PC-05 đã nhận Offer từ R-01 (10.20.0.1). Vì sao Request vẫn gửi broadcast?

- A. Vì R-01 chỉ nhận gói có MAC đích FF:FF:FF:FF:FF:FF
- B. Vì PC-05 chưa biết MAC của R-01 sau khi nhận Offer
- C. Vì PC-05 chưa được dùng 10.20.0.105 và cần báo cho mọi máy chủ DHCP biết nó chọn đề nghị của máy chủ nào
- D. Vì Request phải đi qua router sang mạng HN-SRV

**Đáp án: C**

**Giải thích:** Địa chỉ chỉ được dùng sau khi nhận ACK, nên PC-05 vẫn dùng nguồn 0.0.0.0. Gửi broadcast giúp mọi máy chủ DHCP trong LAN biết đề nghị nào được chọn.

---

### Câu 2: PC-05 nhận địa chỉ lúc 8:00 thứ Hai 9/11, thời gian thuê 8 ngày. Nếu R-01 đổi thời gian thuê thành 2 ngày, PC-05 xin gia hạn vào lúc nào?

- A. 8:00 thứ Ba 10/11, sau 1 ngày
- B. 8:00 thứ Tư 11/11, sau 2 ngày
- C. 8:00 thứ Sáu 13/11, sau 4 ngày
- D. Không xin, đợi hết hạn rồi gửi lại Discover

**Đáp án: A**

**Giải thích:** Máy xin gia hạn khi đã dùng một nửa thời gian thuê; một nửa của 2 ngày là 1 ngày. Mốc 13/11 chỉ đúng với thời gian thuê 8 ngày.

---

### Câu 3: Minh kết luận: "PRN-01 đã được giữ chỗ 10.20.0.50 trên R-01 nên máy in không cần gửi gói DHCP nào khi bật lên". Kết luận này sai ở đâu?

- A. Giữ chỗ chỉ áp dụng cho máy chủ, không áp dụng cho máy in
- B. Giữ chỗ gắn địa chỉ với tên máy, không gắn với MAC
- C. Máy in có giữ chỗ phải đặt tay 10.20.0.50 trước khi bật
- D. Máy in vẫn xin qua DORA; giữ chỗ chỉ làm R-01 luôn đề nghị 10.20.0.50 cho MAC AA:00:00:00:00:50

**Đáp án: D**

**Giải thích:** Reservation không thay thế DORA. R-01 tra MAC nguồn trong Discover, thấy AA:00:00:00:00:50 có giữ chỗ nên đề nghị đúng 10.20.0.50.
