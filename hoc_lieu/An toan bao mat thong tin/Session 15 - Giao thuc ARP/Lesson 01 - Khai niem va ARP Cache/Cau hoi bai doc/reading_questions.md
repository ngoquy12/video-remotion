# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Kết quả arp -a trên PC-01 có dòng "10.20.1.255 ff-ff-ff-ff-ff-ff static". Vì sao dòng này không tự biến mất khi lâu không dùng?

- A. Vì đây là mục static do Windows tự thêm cho địa chỉ broadcast của HN-NV, mục static không có thời gian sống
- B. Vì đây là mục dynamic mà PC-01 dùng liên tục nên luôn được làm mới
- C. Vì R-01 gửi lại dòng này cho PC-01 sau mỗi lần mục hết hạn
- D. Vì ARP cache ghi dòng này xuống ổ đĩa của PC-01

**Đáp án: A**

**Giải thích:** Cột Type ghi static: mục do hệ điều hành tạo hoặc người quản trị nhập tay, không hết hạn. Chỉ mục dynamic do ARP tự học mới có thời gian sống.

---

### Câu 2: Trong chuỗi sự kiện của PC-01, giả sử trước sự kiện 4 PC-02 được thay card mạng mới có MAC AA:00:00:00:00:12. Sau khi chị Lan gửi lại cho PC-02, ARP cache của PC-01 có dòng nào cho 10.20.0.22?

- A. 10.20.0.22 với AA:00:00:00:00:02, dynamic, vì mục cũ vẫn được giữ
- B. Không có dòng nào, vì card mới chưa được nhập tay vào PC-01
- C. 10.20.0.22 với AA:00:00:00:00:12, dynamic
- D. 10.20.0.22 với AA:00:00:00:00:12, static

**Đáp án: C**

**Giải thích:** Mục cũ đã hết thời gian sống và bị xóa ở sự kiện 3, nên PC-01 hỏi lại bằng ARP và nhận MAC mới của card mới. Mục do ARP học có kiểu dynamic.

---

### Câu 3: PC-01 và PC-02 vừa trao đổi dữ liệu qua IPv6. Minh chạy arp -a trên PC-01, không thấy dòng nào cho PC-02 và kết luận "ARP trên PC-01 bị lỗi". Kết luận sai ở đâu?

- A. ARP cache chỉ ghi các máy ở khác mạng, PC-02 cùng mạng nên không có dòng
- B. arp -a chỉ hiện mục static, mục của PC-02 là dynamic nên bị ẩn
- C. PC-02 đã khởi động lại nên ARP cache của PC-01 bị xóa theo
- D. IPv6 không dùng ARP mà dùng NDP, nên trao đổi qua IPv6 không tạo dòng trong ARP cache

**Đáp án: D**

**Giải thích:** ARP chỉ tìm MAC cho địa chỉ IPv4. Với IPv6, máy dùng cơ chế tương tự là NDP, nên không có dòng mới trong kết quả arp -a.
