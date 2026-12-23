# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: R-01 có luật 1 cho phép TCP 443 từ 192.168.20.x tới SRV-01, luật 2 chặn mọi gói khác trên cùng hướng. Gói TCP cổng đích 22 từ PC-DN-01 tới SRV-01 bị chặn theo cơ chế nào?

- A. Bị chặn ngay ở luật 1, vì luật 1 chặn mọi cổng khác 443
- B. Bị chặn bởi luật ngầm định, vì không khớp luật nào
- C. Không khớp cổng ở luật 1 nên router xét tiếp; luật 2 khớp nên chặn
- D. Bị chặn ở SW-01, vì switch đọc cổng đích của gói

**Đáp án: C**

**Giải thích:** Router xét từ trên xuống. Luật 1 chỉ khớp cổng 443 nên gói cổng 22 đi tiếp xuống luật 2; luật 2 khớp mọi gói từ 192.168.20.x tới SRV-01 nên gói bị chặn.

---

### Câu 2: Giữ nguyên luật 2, nhưng luật 1 bị ghi nhầm thành "cho phép TCP 22 từ 192.168.20.x tới SRV-01". PC-DN-01 mở trang đặt tour bằng TCP cổng 443. Kết quả mới là gì?

- A. Bị chặn theo luật 2, vì gói không còn khớp luật 1
- B. Cho qua theo luật 1, vì giao thức vẫn là TCP
- C. Cho qua theo luật 2, vì luật 2 khớp cổng 443
- D. Cho qua, vì luật ngầm định cho phép gói còn lại

**Đáp án: A**

**Giải thích:** Luật 1 giờ chỉ khớp cổng 22, gói cổng 443 không khớp và đi xuống luật 2. Luật 2 chặn mọi gói từ 192.168.20.x tới SRV-01, nên trang đặt tour bị chặn với chi nhánh.

---

### Câu 3: Minh kết luận: "Thêm trên R-01 một luật chặn PC-02 (192.168.10.22) tới SRV-01 thì PC-02 sẽ không mở được trang đặt tour". Kết luận này sai ở đâu?

- A. Luật chặn trên R-01 chỉ có tác dụng sau khi khởi động lại SRV-01
- B. ACL chỉ lọc theo cổng, không lọc được theo địa chỉ IP nguồn
- C. PC-02 dùng UDP nên ACL trên R-01 bỏ qua gói của PC-02
- D. PC-02 và SRV-01 cùng LAN 192.168.10.x, gói đi qua SW-01 không qua R-01 nên luật không được xét

**Đáp án: D**

**Giải thích:** ACL trên router chỉ xét gói đi qua router. Gói giữa hai máy cùng LAN được SW-01 chuyển thẳng, R-01 không nhận được gói nên luật không có tác dụng.
