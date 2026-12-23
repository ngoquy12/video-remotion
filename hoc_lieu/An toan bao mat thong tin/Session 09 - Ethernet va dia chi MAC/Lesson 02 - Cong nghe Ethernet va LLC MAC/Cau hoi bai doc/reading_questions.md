# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong bảng phân việc khi PC-03 gửi packet IPv4 tới SRV-01, việc "Ở SRV-01: giao packet cho phần xử lý IPv4" được xếp vào LLC. Vì sao?

- A. Vì LLC ghi MAC đích vào header để SRV-01 nhận frame
- B. Vì LLC là tầng con trên, giáp tầng 3, biết frame chở giao thức tầng 3 nào
- C. Vì LLC là phần của tầng 1, đổi tín hiệu thành packet
- D. Vì LLC quyết định khi nào SRV-01 được đưa frame ra cáp

**Đáp án: B**

**Giải thích:** LLC nằm phía trên, giao tiếp với tầng 3 và ghi giao thức tầng 3 mà frame chở, nhờ đó máy nhận giao packet cho đúng phần xử lý IPv4. Ghi địa chỉ MAC và truy cập môi trường là việc của tầng con MAC.

---

### Câu 2: PC-03 đang dùng USB Wi-Fi (MAC `AA:00:00:00:00:33`) nối AP-01. Chị Lan chuyển máy về chỗ cũ, tháo USB Wi-Fi và cắm lại cáp vào cổng 3 của SW-01. Frame PC-03 gửi đi bây giờ có MAC nguồn và dạng tín hiệu nào?

- A. MAC nguồn `AA:00:00:00:00:33`, tín hiệu điện
- B. MAC nguồn `AA:00:00:00:00:33`, sóng điện từ
- C. MAC nguồn `AA:00:00:00:00:03`, tín hiệu điện
- D. MAC nguồn `AA:00:00:00:00:03`, sóng điện từ

**Đáp án: C**

**Giải thích:** Frame đi qua NIC nào mang MAC của NIC đó: card Ethernet có MAC `AA:00:00:00:00:03`. Tầng 1 của card Ethernet phát tín hiệu điện trên cáp đồng.

---

### Câu 3: Minh giải thích: "SW-01 phải mở packet đọc IP đích 192.168.10.10 thì mới biết chuyển frame của PC-01 ra cổng 10". Câu giải thích này sai ở đâu?

- A. SW-01 không chuyển frame mà chỉ lặp tín hiệu ra mọi cổng
- B. SW-01 đọc trailer để biết cổng ra, không đọc header
- C. SW-01 đọc IP nguồn chứ không đọc IP đích
- D. SW-01 là thiết bị tầng 2, chỉ cần đọc MAC đích trong header frame, không cần mở packet

**Đáp án: D**

**Giải thích:** Switch là thiết bị đại diện của tầng 2: nó đọc MAC đích của SRV-01 trong header frame rồi chuyển ra cổng 10. IP nằm trong packet, switch không cần mở ra.
