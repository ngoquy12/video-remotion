# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Minh ghi được dòng "Tầng 3: IP nguồn 192.168.10.21, IP đích 192.168.10.10" của bản tin PC-01 gửi trang đặt tour. Tầng 3 dùng thông tin này để làm gì?

- A. Xác định máy đích SRV-01 bằng địa chỉ logic và xét có cần tìm đường sang mạng khác không
- B. Cho SRV-01 biết dữ liệu dành cho trang đặt tour chạy ở cổng 443
- C. Chọn cổng của SW-01 theo địa chỉ ghi trên card mạng của SRV-01
- D. Mã hóa nội dung trang danh sách tour trước khi gửi đi

**Đáp án: A**

**Giải thích:** Tầng 3 định danh máy bằng địa chỉ IP (địa chỉ logic) và tìm đường giữa các mạng. Hai địa chỉ cùng dải 192.168.10.x nên không cần tìm đường sang mạng khác.

---

### Câu 2: Vẫn bản tin đó nhưng IP đích đổi thành 192.168.20.21 (PC-DN-01 ở chi nhánh Đà Nẵng). Điều gì thay đổi ở tầng 3?

- A. Không có gì thay đổi, vì cổng đích vẫn là 443
- B. SW-01 tự chuyển bản tin sang Đà Nẵng dựa vào địa chỉ MAC
- C. Tầng 2 phải đổi định dạng .docx sang dạng khác
- D. IP đích thuộc dải 192.168.20.x nên bản tin phải qua router để tìm đường sang mạng Đà Nẵng

**Đáp án: D**

**Giải thích:** Địa chỉ 192.168.20.21 không cùng dải 192.168.10.x của văn phòng Hà Nội. Tìm đường (routing) sang mạng khác là việc của tầng 3, do router đảm nhiệm.

---

### Câu 3: PC-01 không mở được trang đặt tour; đèn cổng 1 trên SW-01 đang tắt. Minh kết luận "trình duyệt báo lỗi nên lỗi ở tầng 7" và cài lại trình duyệt. Kết luận sai ở đâu?

- A. Lỗi nằm ở tầng 6 vì TLS chưa mã hóa được nội dung trang
- B. Lỗi nằm ở tầng 4 vì cổng 51001 đã bị đóng
- C. Lỗi hiện ra ở trình duyệt nhưng nguyên nhân ở tầng 1: cáp lỏng nên không có tín hiệu
- D. Lỗi nằm ở tầng 2 vì card mạng của PC-01 đã đổi địa chỉ MAC

**Đáp án: C**

**Giải thích:** Đèn cổng tắt cho thấy không có tín hiệu ở tầng 1. Khi đó các tầng trên không gửi được gì; cắm chặt lại cáp thì trang hiện đủ 8 tour.
