# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Gói ping vừa rời PC-01 có byte đầu header là 45 (hệ 16). Byte này cho biết gì?

- A. Gói còn được 45 router chuyển tiếp
- B. Cả gói dài 45 byte, gồm header và dữ liệu
- C. Version là 4 (IPv4) và IHL là 5, tức header dài 20 byte
- D. Version là 5 và header dài 4 byte

**Đáp án: C**

**Giải thích:** Bốn bit đầu 0100 là Version = 4; bốn bit sau 0101 là IHL = 5, nhân với đơn vị 4 byte được header 20 byte.

---

### Câu 2: Nếu byte đầu header của gói đó là 46 thay vì 45, header dài bao nhiêu byte?

- A. 24 byte
- B. 20 byte
- C. 46 byte
- D. 6 byte

**Đáp án: A**

**Giải thích:** Bốn bit sau 0110 cho IHL = 6; độ dài header là 6 × 4 = 24 byte, dài hơn 20 byte vì có phần tùy chọn.

---

### Câu 3: Với hai tuyến trỏ vào nhau trên R-01 và R-02, một bạn nói gói từ PC-01 tới 10.20.2.245 sẽ chạy vòng mãi cho tới khi khởi động lại router. Nhận định này sai ở đâu?

- A. Gói không chạy vòng vì R-01 hủy gói ngay ở lần đầu
- B. Gói dừng lại sau 255 lần qua router vì TTL tối đa là 255
- C. Gói tới được 10.20.2.245 sau khi chạy vòng vài lần
- D. Mỗi router giảm TTL đi 1; TTL 128 về 0 ở lần qua router thứ 128 và R-02 hủy gói

**Đáp án: D**

**Giải thích:** TTL ban đầu 128 giảm 1 sau mỗi router; ở lần thứ 128, R-02 giảm TTL về 0 và hủy gói, sau khi gói đã qua đường WAN 127 lần.
