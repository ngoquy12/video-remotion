# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong lần chị Lan mở trang danh sách tour, dòng "TCP: từ cổng 51001 trên PC-01 tới cổng 443 trên SRV-01" cho biết TCP lo việc gì?

- A. Ghi địa chỉ 192.168.10.21 và 192.168.10.10 để dữ liệu tới đúng máy
- B. Ghi rõ trình duyệt cần trang danh sách tour
- C. Truyền tín hiệu qua cáp từ PC-01 tới SW-01
- D. Đưa dữ liệu tới đúng chương trình Nginx, đúng thứ tự, gửi lại phần bị mất

**Đáp án: D**

**Giải thích:** TCP chuyển dữ liệu giữa hai chương trình qua số cổng, ở đây là cổng 443 của Nginx. Ghi địa chỉ máy là việc của IP, nội dung trang là việc của HTTP, truyền qua cáp là việc của Ethernet.

---

### Câu 2: Bảng việc của lần mở trang có dòng "IP: ghi địa chỉ nguồn 192.168.10.21, đích 192.168.10.10". Nếu chị Lan mở trang từ PC-02 (192.168.10.22) thay cho PC-01, dòng này đổi thành gì?

- A. Nguồn 192.168.10.21, đích 192.168.10.22
- B. Nguồn 192.168.10.10, đích 192.168.10.22
- C. Nguồn 192.168.10.22, đích 192.168.10.10
- D. Không đổi, vì IP chỉ ghi địa chỉ của máy chủ

**Đáp án: C**

**Giải thích:** IP ghi địa chỉ của máy gửi làm nguồn và của máy nhận làm đích. Máy gửi đổi thành PC-02 nên nguồn là 192.168.10.22; đích vẫn là SRV-01, 192.168.10.10.

---

### Câu 3: PC-01 không mở được trang, nhưng PC-02 vẫn hiện 8 tour và Nginx trên SRV-01 đang chạy. Minh kết luận "lỗi do trình duyệt của PC-01". Kết luận này sai ở đâu?

- A. PC-02 mở được trang chứng tỏ SRV-01 đã ngừng chạy
- B. Minh chưa kiểm tra các giao thức trên chính PC-01; đèn cổng mạng tắt cho thấy Ethernet của PC-01 hỏng vì cáp lỏng
- C. Nginx đang chạy nghĩa là HTTP phía server đã hỏng
- D. Trình duyệt luôn đúng nên lỗi chắc chắn nằm ở SRV-01

**Đáp án: B**

**Giải thích:** Một lần mở trang cần đủ bốn giao thức trên chính máy gửi. Cáp của PC-01 lỏng nên Ethernet không đưa được dữ liệu ra ngoài; cắm lại cáp thì PC-01 hiện đủ 8 tour.
