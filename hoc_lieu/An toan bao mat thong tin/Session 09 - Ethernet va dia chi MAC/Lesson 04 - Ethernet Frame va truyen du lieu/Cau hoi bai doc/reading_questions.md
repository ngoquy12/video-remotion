# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Frame `PC-01` gửi `SRV-01` có Type `0x0800`. `SRV-01` dùng giá trị này để làm gì?

- A. Tra bảng MAC để chọn cổng ra cho frame
- B. Biết phần Data là packet IPv4 và giao nó cho IPv4 xử lý
- C. Tính lại FCS để phát hiện bit bị sai
- D. Biết frame được gửi broadcast tới mọi máy

**Đáp án: B**

**Giải thích:** Trường Type cho biết giao thức tầng 3 của phần Data; `0x0800` là IPv4. Máy nhận đọc Type để giao Data cho đúng giao thức.

---

### Câu 2: Nếu frame `PC-01` gửi đi có MAC đích `FF:FF:FF:FF:FF:FF` và Type `0x0806` thay vì `0x0800`, phần Data là gì?

- A. Một packet IPv6
- B. Một packet IPv4 chứa bản tin ICMP
- C. Một bản tin ARP, giao thức tìm MAC ứng với một địa chỉ IP
- D. Byte đệm cho đủ 46 byte

**Đáp án: C**

**Giải thích:** `0x0806` là giá trị Type của ARP (`0x86DD` mới là IPv6). Bản tin ARP hỏi MAC nên được gửi broadcast tới mọi máy trong LAN.

---

### Câu 3: Thấy dãy `10101000` (gửi đi là `10101100`, X = 0) bị phát hiện lỗi, Minh kết luận: "bit chẵn lẻ phát hiện được mọi lỗi". Kết luận này sai ở đâu?

- A. Dãy `10100000` sai 2 bit vẫn có số bit 1 chẵn nên X = 0, lỗi bị bỏ sót
- B. Dãy `10101000` thực ra không có bit nào sai
- C. Bit chẵn lẻ không phát hiện được lỗi nào khi chỉ sai 1 bit
- D. FCS thật của Ethernet chính là một bit chẵn lẻ nên luôn phát hiện đủ

**Đáp án: A**

**Giải thích:** Bit chẵn lẻ chỉ phát hiện số bit lỗi lẻ; hai bit cùng sai làm số bit 1 vẫn chẵn. FCS thật dùng CRC 32 bit, phát hiện lỗi mạnh hơn nhiều.
