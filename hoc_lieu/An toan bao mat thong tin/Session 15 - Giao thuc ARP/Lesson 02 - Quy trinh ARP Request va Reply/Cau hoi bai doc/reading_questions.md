# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Khi PC-01 hỏi MAC của 10.20.0.22, ARP cache của PC-02 có dòng "10.20.0.21 – AA:00:00:00:00:01" ngay sau request, trước khi gửi reply. PC-02 lấy thông tin này từ đâu?

- A. Từ bảng MAC của SW-01, vì switch gửi kèm MAC của PC-01
- B. Từ trường IP và MAC bên gửi trong ARP request của PC-01
- C. Từ reply của PC-01 gửi sau request
- D. Từ R-01, vì gateway cấp MAC cho mọi máy trong HN-NV

**Đáp án: B**

**Giải thích:** ARP request mang IP và MAC của bên gửi. PC-02 là máy được hỏi nên ghi cặp này ngay, vì nó sắp phải gửi reply unicast tới MAC của PC-01.

---

### Câu 2: PC-01 (mạng 10.20.0.0/23, gateway 10.20.0.1) gửi tới PC-DN-01 ở Đà Nẵng có địa chỉ 10.20.2.21, ARP cache đang trống. Request đầu tiên hỏi MAC của IP nào?

- A. 10.20.0.1, vì 10.20.2.21 nằm ngoài dải 10.20.0.0 đến 10.20.1.255
- B. 10.20.2.21, vì cùng nằm trong kế hoạch 10.20.0.0/22 với PC-01
- C. 10.20.2.21, vì PC-01 hỏi thẳng MAC của máy đích ở mọi trường hợp
- D. 10.20.2.200, vì mọi gói tin ra ngoài HN-NV đi qua SRV-01

**Đáp án: A**

**Giải thích:** Mạng /23 của PC-01 chỉ gồm 10.20.0.0 đến 10.20.1.255, nên 10.20.2.21 là đích khác mạng. PC-01 hỏi MAC của default gateway 10.20.0.1, giống trường hợp SRV-01.

---

### Câu 3: Sau lượt PC-01 hỏi MAC của 10.20.0.22, Minh kết luận "request tới mọi máy nên ARP cache của PC-03 cũng có MAC của PC-02". Kết luận sai ở đâu?

- A. Request chỉ tới PC-02, PC-03 không nhận được frame nào
- B. PC-03 có nhận reply nhưng ARP cache chỉ ghi mục static
- C. PC-03 đã ghi MAC của PC-02, nhưng mục này hết hạn ngay lập tức
- D. PC-03 nhận request nhưng IP được hỏi không phải của nó, còn reply là unicast chỉ tới PC-01, nên PC-03 không ghi gì

**Đáp án: D**

**Giải thích:** Request broadcast tới mọi máy, nhưng chỉ PC-02 xử lý. Reply gửi riêng tới MAC của PC-01, nên ARP cache của PC-03 không thay đổi.
