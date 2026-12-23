# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Ở bước 2, SRV-01 gửi SYN + ACK với SEQ = 300, ACK = 101 cho PC-01 (cổng 51001). Từ lúc này tới khi bước 3 về, SRV-01 phải làm gì và vì sao?

- A. Gửi ngay dữ liệu trang đặt tour với SEQ = 301 để tiết kiệm thời gian
- B. Đóng cổng 443 cho tới khi PC-01 gửi xong toàn bộ dữ liệu
- C. Giữ một mục kết nối dở dang trong hàng chờ để kiểm ACK = 301 khi nó về
- D. Không cần nhớ gì, vì ACK của PC-01 tự mang đủ thông tin kết nối

**Đáp án: C**

**Giải thích:** SRV-01 phải nhớ ai gửi, cổng nào và số 300 đã chọn để kiểm ACK = 301 ở bước 3. Mục này nằm trong hàng chờ có số chỗ giới hạn, đó là điểm yếu bị SYN flooding khai thác.

---

### Câu 2: PC-01 và SRV-01 bắt tay với số khởi đầu 100 và 300. Nếu yêu cầu đầu tiên của PC-01 dài 800 byte thay vì 500 byte, SRV-01 trả ACK bằng bao nhiêu?

- A. 901
- B. 902
- C. 801
- D. 601

**Đáp án: A**

**Giải thích:** Dữ liệu đầu tiên mang SEQ = 101. Với dữ liệu, ACK = SEQ + số byte = 101 + 800 = 901, không cộng thêm 1.

---

### Câu 3: Trong đợt đăng ký tín chỉ, 20.000 sinh viên đăng nhập vào máy chủ chịu 10.000 phiên và 10.000 yêu cầu phải chờ. Minh kết luận "trường đang bị DDoS". Kết luận này sai ở đâu?

- A. DDoS chỉ xảy ra với UDP, còn đăng nhập dùng TCP
- B. Máy chủ chịu 10.000 phiên thì không thể bị từ chối dịch vụ
- C. 20.000 yêu cầu chưa đủ nhiều để gọi là tấn công
- D. Các kết nối hoàn tất đủ ba bước từ sinh viên thật, đây là quá tải hợp pháp

**Đáp án: D**

**Giải thích:** Hậu quả giống DoS nhưng không có kẻ tấn công: sinh viên thật hoàn tất bắt tay, chỉ là số phiên vượt năng lực. Cách xử lý là tăng năng lực hoặc chia đợt, không chặn nguồn như chặn tấn công.
