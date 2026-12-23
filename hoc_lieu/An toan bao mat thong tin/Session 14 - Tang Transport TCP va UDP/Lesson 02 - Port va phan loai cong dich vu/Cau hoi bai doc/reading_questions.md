# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Khi PC-01 mở trang đặt tour, segment gửi tới Nginx có port nguồn 51001 và port đích 443. Vì sao port nguồn là 51001?

- A. PC-01 tự chọn ngẫu nhiên một port trong dải dynamic cho kết nối này
- B. IANA cấp cố định port 51001 cho trình duyệt trên PC-01
- C. Nginx yêu cầu mọi máy khách dùng port 51001
- D. 51001 là port well-known của dịch vụ HTTPS

**Đáp án: A**

**Giải thích:** Port nguồn là port tạm thời do máy khách chọn cho mỗi kết nối mới, thường trong dải 49152-65535. Port đích 443 mới là port cố định của HTTPS.

---

### Câu 2: Trong bảng xếp port, 49151 thuộc dải registered. Nếu thay bằng port 49152 thì port mới thuộc dải nào?

- A. Well-known, vì là port của dịch vụ phổ biến
- B. Registered, vì chỉ lớn hơn 49151 một đơn vị
- C. Dynamic/private, vì dải này bắt đầu từ 49152
- D. Không thuộc dải nào, vì vượt giới hạn của port

**Đáp án: C**

**Giải thích:** Dải registered kết thúc ở 49151; dải dynamic/private gồm 49152-65535. Port 49152 là số đầu tiên của dải dynamic.

---

### Câu 3: Minh thấy dòng 192.168.10.21:51001 nối tới 192.168.10.10:443 (ESTABLISHED) trên PC-01 và định chặn port 51001 vì nghĩ có phần mềm lạ. Nhận định này sai ở đâu?

- A. Port 51001 thuộc dải well-known nên không thể chặn
- B. 51001 là port nguồn tạm thời của kết nối tới Nginx, lần sau PC-01 sẽ dùng số khác
- C. Port 51001 là port của DNS nội bộ trên SRV-01
- D. Chỉ máy chủ mới có port, máy khách không có port

**Đáp án: B**

**Giải thích:** Kết nối có phía bên kia là port 443 (HTTPS) nên 51001 là port nguồn tạm thời. Chặn theo port nguồn vừa chặn nhầm kết nối hợp lệ vừa không có tác dụng với kết nối sau.
