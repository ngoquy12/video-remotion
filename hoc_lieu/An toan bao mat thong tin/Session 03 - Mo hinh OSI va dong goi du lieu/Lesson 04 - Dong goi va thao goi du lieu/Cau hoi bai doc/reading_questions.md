# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Minh ghi được phần đầu một frame đi qua SW-01: MAC đích AA:00:00:00:00:10, MAC nguồn AA:00:00:00:00:01, IP nguồn 192.168.10.21, IP đích 192.168.10.10. SW-01 dựa vào trường nào để chuyển frame?

- A. IP đích 192.168.10.10, rồi tìm đường qua R-01
- B. IP nguồn 192.168.10.21, rồi gửi ngược về cổng 1
- C. MAC đích AA:00:00:00:00:10, rồi chuyển frame ra cổng 10
- D. MAC nguồn AA:00:00:00:00:01, rồi chuyển frame ra mọi cổng

**Đáp án: C**

**Giải thích:** Switch chuyển frame trong LAN bằng cách đọc MAC đích, không đọc IP. MAC AA:00:00:00:00:10 là của SRV-01, nằm ở cổng 10.

---

### Câu 2: Vẫn frame rời PC-01 như trên nhưng IP đích đổi thành 192.168.20.21 của PC-DN-01 ở Đà Nẵng. MAC đích của frame khi vừa rời PC-01 là gì?

- A. AA:00:00:00:00:F1 của R-01
- B. BB:00:00:00:00:21 của PC-DN-01
- C. AA:00:00:00:00:10 của SRV-01
- D. BB:00:00:00:00:F2 của R-02

**Đáp án: A**

**Giải thích:** IP đích thuộc dải 192.168.20.x, khác mạng Hà Nội, nên PC-01 gửi tới default gateway R-01: MAC đích là của R-01, còn IP đích vẫn là 192.168.20.21.

---

### Câu 3: Minh cho rằng "trong LAN, SW-01 chỉ đọc MAC nên bản tin từ PC-01 tới SRV-01 bỏ phần IP cũng được". Nhận định này sai ở đâu?

- A. SW-01 thực ra đọc IP đích chứ không đọc MAC đích
- B. Bản tin trong LAN phải qua R-01 nên cần IP để tìm đường
- C. Phần IP nằm ở trailer tầng 2 nên không bỏ riêng được
- D. Thiếu IP thì tầng 3 không đóng gói xong, và SRV-01 kiểm tra IP đích khi tháo gói

**Đáp án: D**

**Giải thích:** Switch không đọc IP, nhưng bản tin vẫn cần IP: tầng 3 phải thêm header IP để hoàn thành đóng gói, và máy nhận kiểm tra IP đích khi tháo gói.
