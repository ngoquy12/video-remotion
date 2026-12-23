# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Khi máy 10.20.0.21 mở website 198.51.100.40, gói rời R-01 ra Internet mang nguồn 203.0.113.25 thay vì 10.20.0.21. Vì sao?

- A. Máy 10.20.0.21 tự đổi địa chỉ của mình trước khi gửi
- B. Website yêu cầu mọi máy dùng địa chỉ 203.0.113.25
- C. R-01 chạy NAT, thay địa chỉ nguồn riêng bằng địa chỉ công cộng của nó
- D. ISP cấp địa chỉ 203.0.113.25 cho riêng máy 10.20.0.21

**Đáp án: C**

**Giải thích:** Địa chỉ 10.20.0.21 thuộc RFC 1918, không được định tuyến trên Internet. R-01 đứng giữa hai miền, chạy NAT để đổi nguồn thành 203.0.113.25 và ghi phiên vào bảng chuyển đổi.

---

### Câu 2: Mạng HN-NV tăng từ 400 lên 900 máy, HN-SRV vẫn 20 máy chủ, tất cả vẫn ra Internet qua NAT trên R-01. Cần bao nhiêu địa chỉ công cộng?

- A. Vẫn 1, là 203.0.113.25
- B. 920, mỗi máy một địa chỉ
- C. 2, một cho HN-NV và một cho HN-SRV
- D. 1.024, bằng số địa chỉ của khối 10.20.0.0/22

**Đáp án: A**

**Giải thích:** Các máy dùng địa chỉ riêng trong khối 10.20.0.0/22, không tốn địa chỉ công cộng. NAT (PAT) cho nhiều máy dùng chung 203.0.113.25 và phân biệt phiên bằng số cổng.

---

### Câu 3: Ở khách sạn, Minh gõ 10.20.0.1 và thấy trang đăng nhập, liền kết luận "đây là R-01 của văn phòng vì đúng địa chỉ". Kết luận sai ở đâu?

- A. 10.20.0.1 là địa chỉ công cộng nên trỏ tới máy chủ trên Internet
- B. Trang đăng nhập chỉ hiện ra khi đã nối VPN về văn phòng
- C. 10.20.0.1 thuộc lớp D nên không gán được cho router
- D. Địa chỉ riêng được dùng lại ở nhiều mạng; ở khách sạn, 10.20.0.1 là router của khách sạn

**Đáp án: D**

**Giải thích:** Dải RFC 1918 mỗi nơi tự dùng, nên trùng địa chỉ giữa các mạng là bình thường. Từ mạng khách sạn, 10.20.0.1 là thiết bị của khách sạn; nhập mật khẩu Sao Biển vào đó là lộ mật khẩu.
