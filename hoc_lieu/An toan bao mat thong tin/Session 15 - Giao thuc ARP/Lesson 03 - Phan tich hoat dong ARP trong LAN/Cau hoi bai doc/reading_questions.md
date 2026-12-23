# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: ARP cache của PC-01 chỉ có dòng "10.20.0.1  aa-00-00-00-00-f1  dynamic". Chị Lan gửi tệp cho PC-DN-01 (10.20.2.21). PC-01 làm gì?

- A. Gửi ARP request broadcast hỏi MAC của 10.20.2.21
- B. Gửi ARP request unicast tới R-01 hỏi MAC của 10.20.2.21
- C. Dùng ngay MAC AA:00:00:00:00:F1 của R-01 làm MAC đích, không gửi ARP request
- D. Đóng frame với MAC đích FF:FF:FF:FF:FF:FF và IP đích 10.20.2.21

**Đáp án: C**

**Giải thích:** 10.20.2.21 thuộc mạng 10.20.2.0, khác mạng 10.20.0.0/23 của PC-01, nên IP cần hỏi MAC là gateway 10.20.0.1. Dòng này đã có trong cache nên PC-01 đóng frame ngay.

---

### Câu 2: Vẫn ARP cache đó, nhưng PC-01 gửi tới 10.20.1.50 (mask của PC-01 là 255.255.254.0). PC-01 làm gì?

- A. Gửi ARP request broadcast hỏi MAC của 10.20.1.50
- B. Dùng MAC của R-01 vì số thứ ba là 1, khác số 0 của PC-01
- C. Gửi ARP request broadcast hỏi MAC của 10.20.0.1
- D. Dùng MAC của R-01 vì mọi đích đều đi qua gateway

**Đáp án: A**

**Giải thích:** 10.20.1.50 AND 255.255.254.0 ra 10.20.0.0, cùng mạng với PC-01, nên IP cần hỏi là chính 10.20.1.50. Cache chưa có dòng này nên PC-01 gửi request broadcast.

---

### Câu 3: Minh giải thích: "PC-01 gửi ARP request hỏi MAC của SRV-01 (10.20.2.200), R-01 chuyển request đó sang mạng HN-SRV để SRV-01 trả lời". Giải thích này sai ở đâu?

- A. Sai vì SRV-01 trả lời bằng broadcast chứ không phải unicast
- B. Sai vì PC-01 hỏi MAC của SRV-01 bằng unicast
- C. Sai vì R-01 chỉ chuyển ARP request khi cache của nó trống
- D. Sai vì broadcast không qua R-01; PC-01 hỏi MAC của gateway 10.20.0.1 chứ không hỏi MAC của SRV-01

**Đáp án: D**

**Giải thích:** ARP request là broadcast nên chỉ đi trong LAN HN-NV. Với đích khác mạng, PC-01 hỏi MAC của R-01; ở mạng HN-SRV, R-01 tự làm ARP để tìm MAC của SRV-01.
