# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong bảng việc của Minh ở tuần đầu có dòng "Cập nhật Nginx trên SRV-01". Việc này thuộc hướng nào?

- A. Network, vì SRV-01 nối vào SW-01
- B. Security, vì cập nhật là để bảo vệ hệ thống
- C. System, vì đây là việc về máy chủ và dịch vụ
- D. Lập trình, vì Nginx là một phần mềm

**Đáp án: C**

**Giải thích:** Hướng System lo máy chủ và dịch vụ. Network lo kết nối, chuyển mạch, định tuyến; Security lo kiểm soát và bảo vệ hệ thống.

---

### Câu 2: Nếu đổi việc đó thành "Viết chương trình tự sao lưu danh sách 8 tour mỗi tối" thì việc mới được xếp vào đâu?

- A. Lập trình, hướng thứ tư của mảng hạ tầng
- B. System, có lập trình hỗ trợ
- C. Network, vì dữ liệu đi qua mạng
- D. Security, vì sao lưu là kiểm soát truy cập

**Đáp án: B**

**Giải thích:** Lập trình và tự động hóa hỗ trợ cả ba hướng, không phải hướng thứ tư. Sao lưu dữ liệu trên máy chủ là việc của hướng System.

---

### Câu 3: Trang đặt tour không mở được. Minh chỉ kiểm tra dòng Network (cáp nối PC-01, SW-01, SRV-01), thấy bình thường và báo "không có lỗi". Minh sai ở đâu?

- A. Dừng ở dòng Network, trong khi lỗi nằm ở dòng System: Nginx trên SRV-01 đã dừng
- B. Lẽ ra phải kiểm tra dòng Security trước dòng Network
- C. Kiểm tra cáp chưa kỹ nên bỏ sót một sợi cáp hỏng
- D. Lẽ ra phải thay SW-01 trước khi kiểm tra các dòng khác

**Đáp án: A**

**Giải thích:** Ba hướng có quan hệ chặt chẽ nên phải đi hết ba dòng của bảng. Chị Hạnh khởi động lại Nginx, trang hiện đủ 8 tour.
