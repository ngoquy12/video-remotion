# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Laptop của chị Lan có mật khẩu Windows, chưa bật BitLocker. Ở bước "Tháo ổ đĩa, gắn sang máy khác", vì sao mật khẩu người dùng không có tác dụng?

- A. Vì mật khẩu người dùng chỉ lưu trên SRV-01, không lưu trong laptop
- B. Vì mật khẩu người dùng chỉ chặn việc đăng nhập; dữ liệu trên ổ đĩa vẫn ở dạng đọc được
- C. Vì mật khẩu UEFI đã tự xóa mật khẩu người dùng khi tháo ổ đĩa
- D. Vì TLS 1.3 chưa được bật cho laptop của chị Lan

**Đáp án: B**

**Giải thích:** Mật khẩu người dùng chỉ có tác dụng khi máy khởi động từ chính ổ đĩa đó. Ổ đĩa gắn sang máy khác thì dữ liệu chưa mã hóa vẫn đọc được; muốn chặn phải bật BitLocker.

---

### Câu 2: Trong bảng xếp điểm yếu, thay dòng "SRV-01 vẫn chấp nhận SSL cũ" bằng "SRV-01 gửi trang đặt tour không mã hóa". Điểm yếu mới thuộc tầng nào và dùng biện pháp gì?

- A. Tầng 6, dùng TLS 1.2 hoặc TLS 1.3
- B. Tầng 1, khóa tủ rack chứa SRV-01
- C. Tầng 7, phân quyền tối thiểu cho nhân viên
- D. Tầng 3, xác thực định tuyến trên R-01

**Đáp án: A**

**Giải thích:** Dữ liệu không mã hóa vẫn là điểm yếu ở tầng 6, nơi TLS thường được xếp. Biện pháp vẫn là dùng TLS 1.2 hoặc TLS 1.3.

---

### Câu 3: Minh kết luận: "Bật TLS 1.3 cho SRV-01 là đủ, kể cả khi tủ rack chứa SW-01, R-01, SRV-01 không khóa". Kết luận này sai ở đâu?

- A. TLS 1.3 đã cũ, phải quay về dùng SSL mới an toàn
- B. TLS chỉ dùng được cho laptop, không dùng được cho máy chủ
- C. Tủ rack không khóa là điểm yếu tầng 6 nên TLS làm nó nặng thêm
- D. TLS bảo vệ nội dung trên đường truyền; ai đó rút cáp SRV-01 là điểm yếu tầng 1, cần khóa tủ rack

**Đáp án: D**

**Giải thích:** Mỗi tầng có điểm yếu riêng. TLS ở tầng 6 không ngăn được việc rút cáp ở tầng vật lý; cần bảo vệ nhiều lớp, gồm khóa tủ rack và phòng có khóa.
