# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Bảng loại kết nối có dòng "Máy ở Đà Nẵng mở trang trên SRV-01: WAN giữa hai LAN". Vì sao nhu cầu này cần WAN?

- A. Vì chi nhánh và văn phòng chính là hai LAN riêng ở hai thành phố
- B. Vì SRV-01 chỉ nhận kết nối bằng Wi-Fi
- C. Vì chi nhánh Đà Nẵng chưa có đường Internet
- D. Vì IANA chưa cấp địa chỉ cho chi nhánh

**Đáp án: A**

**Giải thích:** WAN liên kết các mạng ở phạm vi địa lý rộng. Chi nhánh có Internet nhưng chưa có liên kết WAN nên chưa tới được SRV-01.

---

### Câu 2: Vẫn với bảng đó, nếu đổi nhu cầu thành "PC-01 in ra PRN-01 cùng tầng" thì loại kết nối là gì?

- A. WAN
- B. Internet
- C. LAN
- D. Liên kết qua ISP

**Đáp án: C**

**Giải thích:** Hai thiết bị cùng một tầng văn phòng do Sao Biển quản lý nên thuộc cùng một LAN.

---

### Câu 3: Đường nối từ R-01 tới ISP bị đứt, Minh định tắt SW-01 để khởi động lại. Vì sao việc này không cần thiết?

- A. Vì SW-01 không cần điện để hoạt động
- B. Vì R-01 sẽ tự nối lại sau khi SW-01 tắt
- C. Vì trang đặt tour nằm ở nhà cung cấp hosting
- D. Vì LAN vẫn hoạt động: PC-01 vẫn mở được trang đặt tour và in ra PRN-01; chỉ cần báo ISP

**Đáp án: D**

**Giải thích:** Chỉ đoạn qua ISP gặp sự cố. Trang nội bộ vẫn hiện đủ 8 tour, nên giữ nguyên SW-01 và báo cho ISP.
