# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Bảng ARP của PC-01 có dòng "192.168.10.1 - CC:00:00:00:00:99". Dòng này xuất hiện bằng cách nào?

- A. PC-01 hỏi MAC của 192.168.10.1, LAPTOP-LA trả lời giả và PC-01 tin, ghi vào bảng
- B. SW-01 học MAC CC:00:00:00:00:99 ở cổng 15 rồi gửi bảng MAC cho PC-01
- C. R-01 đổi MAC của mình thành CC:00:00:00:00:99 khi cấp cấu hình DHCP
- D. PC-01 tự tạo dòng này khi khởi động, dựa trên danh sách thiết bị của văn phòng

**Đáp án: A**

**Giải thích:** ARP để máy hỏi "IP này có MAC gì" và tin câu trả lời. LAPTOP-LA tự nhận có MAC của IP 192.168.10.1 nên PC-01 ghi dòng sai này.

---

### Câu 2: Giả sử dòng sai trong bảng ARP của PC-01 là "192.168.10.10 - CC:00:00:00:00:99" còn dòng của 192.168.10.1 vẫn đúng AA:00:00:00:00:F1. Bản tin nào của PC-01 bị gửi nhầm tới LAPTOP-LA?

- A. Bản tin ra Internet, vì mọi bản tin ra ngoài đều đi qua cổng 15
- B. Không bản tin nào, vì SW-01 sẽ chuyển frame tới đúng cổng 10
- C. Cả bản tin ra Internet lẫn bản tin tới SRV-01
- D. Bản tin tới SRV-01 (trang đặt tour); bản tin ra Internet vẫn tới R-01

**Đáp án: D**

**Giải thích:** IP 192.168.10.10 là của SRV-01, nên frame tới SRV-01 mang MAC đích của LAPTOP-LA và SW-01 chuyển ra cổng 15. Dòng của R-01 vẫn đúng nên bản tin ra Internet không bị ảnh hưởng.

---

### Câu 3: PC-03 nhận được IP 192.168.10.150 và default gateway 192.168.10.99. Chị Lan kết luận "PC-03 đã có địa chỉ nên mạng bình thường". Kết luận sai ở đâu?

- A. IP 192.168.10.150 nằm ngoài dải 192.168.10.x nên PC-03 không vào được LAN
- B. Default gateway 192.168.10.99 không phải R-01 (192.168.10.1), dấu hiệu DHCP giả mạo
- C. PC-03 phải dùng địa chỉ MAC thay cho địa chỉ IP khi gửi ra Internet
- D. Máy có default gateway thì không bao giờ bị ảnh hưởng bởi máy lạ trong LAN

**Đáp án: B**

**Giải thích:** Có địa chỉ IP chưa đủ để kết luận an toàn. Default gateway trỏ tới 192.168.10.99 (LAPTOP-LA) nên bản tin ra ngoài của PC-03 đi tới máy lạ; cần báo IT.
