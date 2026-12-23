# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Ở bước 1, PC-05 nhận qua DHCP: IP 10.20.0.105, gateway 10.20.0.1, máy chủ DNS 10.20.2.200. Vì sao PC-05 phải có các thông tin này trước khi dùng DNS?

- A. Vì DNS chạy trên TCP nên cần bắt tay ba bước với R-01 trước
- B. Vì DNS chỉ trả lời các máy có địa chỉ IP bắt đầu bằng 10.20.2
- C. Vì muốn hỏi tên miền, PC-05 phải có IP của mình và biết máy chủ DNS ở đâu
- D. Vì DHCP và DNS là cùng một dịch vụ chạy trên R-01

**Đáp án: C**

**Giải thích:** Máy mới chưa có IP và chưa biết máy chủ DNS. DHCP cấp cả hai, nên DNS luôn chạy sau DHCP.

---

### Câu 2: Mạng nhân viên được cho phép UDP 53, TCP 443 và TCP 445 tới SRV-01 (10.20.2.200). Nếu trang đặt tour chuyển sang chạy HTTP thường thay cho HTTPS, luật cho trang đặt tour phải đổi thành gì?

- A. TCP, port đích 80
- B. UDP, port đích 80
- C. TCP, port đích 53
- D. Giữ nguyên TCP, port đích 443

**Đáp án: A**

**Giải thích:** HTTP chạy trên TCP port 80, HTTPS trên TCP port 443. Luật phải đúng cả giao thức tầng 4 lẫn port của dịch vụ đang chạy.

---

### Câu 3: Sau khi Minh mở luật "cho phép TCP 53 tới 10.20.2.200", trình duyệt trên PC-05 vẫn không hiện trang đặt tour. Một bạn kết luận Nginx trên SRV-01 đã hỏng. Kết luận này sai ở đâu?

- A. Nginx không liên quan vì trang đặt tour chạy bằng SMB
- B. PC-05 chưa có IP nên lỗi nằm ở DHCP trên R-01
- C. Luật TCP 53 đã đúng, lỗi là do thiếu luật TCP 445
- D. Câu hỏi DNS đi bằng UDP 53 nên bị chặn; bước 2 hỏng thì bước 3 chưa chạy, Nginx chưa nhận yêu cầu nào

**Đáp án: D**

**Giải thích:** DNS dùng chủ yếu UDP 53, không khớp luật TCP 53. Chưa đổi được tên miền ra IP thì PC-05 không bắt tay tới port 443, nên không thể kết luận Nginx hỏng.
