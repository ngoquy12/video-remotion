# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Bảng chuyển đổi của R-01 có dòng "192.168.10.21:51001 thành 203.0.113.25:61001". Dòng này cho biết R-01 đã làm gì với gói tin của PC-01?

- A. Đổi địa chỉ đích của gói tin thành địa chỉ của website
- B. Thay địa chỉ nguồn riêng bằng địa chỉ công cộng và dùng cổng 61001 để phân biệt phiên
- C. Chuyển gói tin cho Proxy trên SRV-01 xử lý
- D. Chặn gói tin vì cổng 51001 không được phép

**Đáp án: B**

**Giải thích:** Đây là PAT: địa chỉ nguồn 192.168.10.21 được đổi thành 203.0.113.25, số cổng nguồn dùng để phân biệt các phiên. Website chỉ thấy 203.0.113.25.

---

### Câu 2: Vẫn với bảng đó (dòng thứ hai: 192.168.10.22:51002 thành 203.0.113.25:61002), gói trả lời của website gửi tới 203.0.113.25:61002 được R-01 chuyển cho máy nào?

- A. PC-01, địa chỉ 192.168.10.21
- B. SRV-01, địa chỉ 192.168.10.10
- C. PC-02, địa chỉ 192.168.10.22
- D. Mọi máy trong LAN

**Đáp án: C**

**Giải thích:** Cổng 61002 khớp dòng thứ hai của bảng, nên R-01 đổi đích thành 192.168.10.22:51002 và chuyển cho PC-02.

---

### Câu 3: Minh nói: "Đã qua Proxy trên SRV-01 thì không ai biết yêu cầu xuất phát từ PC-01". Câu này sai ở đâu?

- A. Proxy vẫn thấy 192.168.10.21 và ghi nhật ký; địa chỉ 203.0.113.25 mà website thấy là do NAT trên R-01
- B. Proxy và NAT là một cơ chế nên website thấy 192.168.10.21
- C. Proxy đổi địa chỉ nguồn thành 203.0.113.25 thay cho R-01
- D. Website luôn thấy địa chỉ 192.168.10.10 của Proxy

**Đáp án: A**

**Giải thích:** Proxy không mặc định che hoàn toàn địa chỉ nguồn. Proxy và NAT là hai cơ chế khác nhau, có thể cùng có mặt trên một đường đi.
