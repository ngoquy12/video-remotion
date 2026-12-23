# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Khi chia 192.168.10.0/23 thành bốn mạng /25, mạng con 192.168.11.0/25 có broadcast là 192.168.11.127. Vì sao broadcast là 192.168.11.127?

- A. Vì broadcast luôn là địa chỉ mạng cộng thêm 128
- B. Vì giữ bit mượn 10 và đặt 7 bit host toàn 1, octet 4 thành 0|1111111 = 127
- C. Vì octet 4 của mọi broadcast trong khối /23 đều bằng 127
- D. Vì broadcast bằng địa chỉ khả dụng đầu tiên của mạng con trừ 1

**Đáp án: B**

**Giải thích:** Broadcast có phần host toàn 1. Với /25 phần host là 7 bit cuối của octet 4, nên octet 4 là 01111111 = 127; nó cũng bằng địa chỉ mạng con kế tiếp 192.168.11.128 trừ 1.

---

### Câu 2: Vẫn khối 192.168.10.0/23, nếu chỉ mượn 1 bit thay vì 2 bit, mạng con thứ hai và broadcast của nó là gì?

- A. 192.168.10.128/24, broadcast 192.168.10.255
- B. 192.168.11.0/25, broadcast 192.168.11.127
- C. 192.168.10.128/25, broadcast 192.168.11.255
- D. 192.168.11.0/24, broadcast 192.168.11.255

**Đáp án: D**

**Giải thích:** Mượn 1 bit thì prefix mới là /24 và có 2 mạng con: bit mượn 0 cho 192.168.10.0/24, bit mượn 1 cho 192.168.11.0/24. Phần host 8 bit toàn 1 cho broadcast 192.168.11.255.

---

### Câu 3: Minh đề xuất cấp /27 cho phòng 50 người dùng vì "/27 thừa ít địa chỉ nhất". Đề xuất này sai ở đâu?

- A. /27 chỉ có 30 host, không đủ cho 50 người; mạng vừa đủ là /26 với 62 host, thừa 12
- B. /27 có nhiều host hơn /26 nên thừa nhiều địa chỉ hơn
- C. /27 có 254 host nên thừa 204 địa chỉ, nhiều nhất trong các lựa chọn
- D. /27 không thể là mạng con của khối 192.168.10.0/23

**Đáp án: A**

**Giải thích:** Mạng vừa đủ là mạng nhỏ nhất vẫn chứa hết người dùng. /27 có 2^5 - 2 = 30 host, ít hơn 50, nên phải chọn /26 với 62 host.
