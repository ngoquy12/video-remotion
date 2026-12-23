# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Khi tính EUI-64 cho PC-01 (MAC AA:00:00:00:00:01), byte đầu AA = 1010 1010 trở thành A8 = 1010 1000. Bước này làm gì?

- A. Chèn ff:fe vào giữa byte đầu để đủ 64 bit
- B. Bỏ số 0 ở đầu byte theo quy tắc rút gọn
- C. Đảo bit thứ 7 tính từ trái của byte đầu, từ 1 thành 0
- D. Đảo mọi bit của byte đầu, 1 thành 0 và 0 thành 1

**Đáp án: C**

**Giải thích:** EUI-64 chỉ đảo một bit: bit thứ 7 tính từ trái của byte đầu (trọng số 2). Bit này đang là 1 nên thành 0, AA thành A8.

---

### Câu 2: Vẫn prefix 2001:db8:10::/64 và cách SLAAC với EUI-64, nếu MAC đổi từ AA:00:00:00:00:01 thành AA:00:00:00:00:02 thì GUA là gì?

- A. 2001:db8:10:0:a800:ff:fe00:2
- B. 2001:db8:10:0:aa00:ff:fe00:2
- C. 2001:db8:10:0:a800:ff:fe00:1
- D. 2001:db8:10:0:ea00:ff:fe00:2

**Đáp án: A**

**Giải thích:** Byte đầu vẫn là AA nên vẫn đảo thành A8; chỉ byte cuối đổi từ 01 thành 02, nên interface ID là a800:00ff:fe00:0002.

---

### Câu 3: Minh kết luận: "IPv6 không có broadcast nên không có cách nào gửi một gói tới mọi thiết bị trên link văn phòng". Kết luận sai ở đâu?

- A. IPv6 vẫn có broadcast, viết là ff:ff:ff:ff:ff:ff
- B. Gửi tới fe80::1 thì mọi thiết bị trên link đều nhận
- C. Gửi tới ff02::2 thì mọi máy tính trên link đều nhận
- D. Nhóm multicast ff02::1 gồm mọi thiết bị IPv6 trên link, có tác dụng tương tự broadcast

**Đáp án: D**

**Giải thích:** IPv6 bỏ broadcast nhưng dùng multicast. ff02::1 là nhóm mọi nút; ff02::2 chỉ gồm các router, còn fe80::1 là một địa chỉ unicast link-local.
