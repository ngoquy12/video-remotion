# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: PC-01 nhận ba bản tin cùng MAC đích AA:00:00:00:00:01 và cùng IP đích 192.168.10.21; bản tin 1 từ SRV-01 phải tới trình duyệt. PC-01 dựa vào đâu để giao đúng?

- A. MAC đích, vì card mạng biết bản tin thuộc trình duyệt
- B. IP đích, vì mỗi chương trình trên PC-01 có một IP riêng
- C. Thứ tự bản tin tới, bản tin đầu tiên luôn cho trình duyệt
- D. Header tầng 4, nơi ghi số hiệu chương trình nhận

**Đáp án: D**

**Giải thích:** MAC và IP giống nhau ở cả ba bản tin nên chỉ đưa dữ liệu tới đúng PC-01. Tầng 4 đọc header của mình để phân kênh, giao data cho trình duyệt.

---

### Câu 2: Cuộc gọi video từ PC-01 tới PC-DN-01 đi qua R-01. Nếu R-01 được cấu hình ACL lọc theo cổng, R-01 cần đọc tới header nào để quyết định cho qua hay chặn?

- A. Chỉ header tầng 2, vì router chuyển frame theo MAC
- B. Header tầng 4, ngoài header IP
- C. Chỉ header IP, giống như khi không có ACL
- D. Không header nào, vì ACL chỉ xét tên ứng dụng

**Đáp án: B**

**Giải thích:** Khi chỉ định tuyến, router đọc tới IP đích. Lọc theo cổng là ngoại lệ: router đọc thêm header tầng 4 để so cổng với luật.

---

### Câu 3: Minh ping 192.168.10.10 thấy SRV-01 trả lời đều, liền kết luận trang đặt tour đang chạy. Kết luận này sai ở đâu?

- A. Ping chỉ kiểm được MAC, chưa kiểm được IP của SRV-01
- B. Ping chạy trên UDP nên không kiểm được dịch vụ dùng TCP
- C. Ping dùng ICMP, không qua tầng 4; nó chỉ chứng minh tới được máy, còn Nginx có thể đang dừng
- D. Ping thành công nghĩa là Nginx chạy, lỗi nằm ở trình duyệt

**Đáp án: C**

**Giải thích:** ICMP đi thẳng trong gói IP, không có header TCP hay UDP. Bản tin tới đúng máy chưa có nghĩa ứng dụng đích đang chạy để tầng 4 giao data.
