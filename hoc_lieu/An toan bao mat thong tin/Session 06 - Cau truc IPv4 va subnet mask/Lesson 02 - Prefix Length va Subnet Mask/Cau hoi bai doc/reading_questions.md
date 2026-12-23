# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong bảng AND của 192.168.1.13/24, octet 4 là `00001101` AND `00000000` cho kết quả `00000000`. Vì sao?

- A. Vì x AND 0 = 0, nên mọi bit gặp bit 0 của mask đều thành 0
- B. Vì phép AND cộng hai octet rồi bỏ phần nhớ
- C. Vì octet 4 của mọi địa chỉ IPv4 luôn bằng 0
- D. Vì x AND 1 = x, nên octet 4 giữ nguyên giá trị 13

**Đáp án: A**

**Giải thích:** Với /24, mask có octet 4 toàn bit 0. Mỗi bit của địa chỉ AND với 0 đều thành 0, nên phần host bị xóa và mạng gốc là 192.168.1.0.

---

### Câu 2: PC-01 (192.168.10.21/24) và PC-02 (192.168.10.22/24) cùng LAN. Nếu PC-02 được đổi sang 192.168.11.22/24, kết luận nào đúng?

- A. Vẫn cùng LAN vì octet 4 của hai máy chỉ chênh 1
- B. Vẫn cùng LAN vì hai máy dùng cùng mask 255.255.255.0
- C. Không còn cùng LAN vì mạng gốc của PC-02 thành 192.168.11.0, khác 192.168.10.0
- D. Không còn cùng LAN vì mask của PC-02 phải đổi thành 255.255.0.0

**Đáp án: C**

**Giải thích:** 192.168.11.22 AND 255.255.255.0 = 192.168.11.0. Mạng gốc này khác 192.168.10.0 của PC-01, nên gói tin giữa hai máy phải đi qua router.

---

### Câu 3: Minh định gán 192.168.10.0 cho một máy in mới vì cho rằng "mạng gốc chính là địa chỉ khả dụng đầu tiên". Minh sai ở đâu?

- A. 192.168.10.0 là địa chỉ broadcast nên không gán được
- B. Địa chỉ khả dụng đầu tiên là 192.168.10.254
- C. Máy in chỉ được dùng địa chỉ khả dụng cuối cùng
- D. Địa chỉ khả dụng đầu tiên là mạng gốc + 1, tức 192.168.10.1; mạng gốc không gán cho host

**Đáp án: D**

**Giải thích:** Mạng gốc 192.168.10.0 có phần host toàn bit 0, đại diện cho cả mạng. Địa chỉ khả dụng đầu tiên là 192.168.10.1 (đang là R-01), cuối cùng là 192.168.10.254.
