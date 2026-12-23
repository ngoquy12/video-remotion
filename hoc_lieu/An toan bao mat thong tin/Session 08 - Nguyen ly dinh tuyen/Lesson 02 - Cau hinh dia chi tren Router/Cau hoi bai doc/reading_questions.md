# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: R-01 đã cấu hình xong, R-02 chưa gõ lệnh nào. Dòng "GigabitEthernet0/0 10.20.2.225 YES manual down down" của R-01 cho biết điều gì?

- A. Cổng g0/0 của R-01 chưa được gõ no shutdown nên đang tắt
- B. Địa chỉ 10.20.2.225 sai mask nên router không nhận cổng này
- C. Cổng g0/0 đã có địa chỉ và đã bật, nhưng không có tín hiệu vì cổng g0/0 của R-02 còn tắt
- D. Cổng g0/0 chưa có địa chỉ nên Status và Protocol đều là down

**Đáp án: C**

**Giải thích:** Status down (không phải administratively down) nghĩa là cổng đã bật nhưng không có tín hiệu. Đầu bên kia là R-02 chưa cấu hình nên cổng của nó vẫn tắt; cấu hình R-02 xong thì dòng này thành up / up.

---

### Câu 2: Trong khối lệnh cấu hình R-01, giả sử Minh bỏ dòng no shutdown dưới interface g0/2 (HN-SRV). Lệnh show ip interface brief cho dòng GigabitEthernet0/2 nào?

- A. 10.20.2.193, YES manual, administratively down, down
- B. unassigned, YES unset, administratively down, down
- C. 10.20.2.193, YES manual, up, up
- D. 10.20.2.193, YES manual, down, down

**Đáp án: A**

**Giải thích:** Lệnh ip address vẫn gán 10.20.2.193 nên cột IP-Address có địa chỉ, Method là manual. Thiếu no shutdown nên cổng giữ trạng thái tắt mặc định: administratively down / down.

---

### Câu 3: Router vừa khởi động, ở dấu nhắc Router> Minh gõ configure terminal và nhận "% Invalid input detected at '^' marker.". Minh kết luận hệ điều hành router bị lỗi. Kết luận này sai ở đâu?

- A. Lệnh đúng phải là configure router, không phải configure terminal
- B. Phải gõ hostname R-01 trước thì router mới nhận lệnh cấu hình
- C. Router chỉ nhận lệnh viết tắt conf t, không nhận lệnh viết đủ
- D. Router không lỗi: configure terminal chỉ có ở chế độ đặc quyền, phải gõ enable trước

**Đáp án: D**

**Giải thích:** Dấu nhắc kết thúc bằng > là chế độ người dùng. Gõ enable để sang Router#, rồi configure terminal sẽ được nhận và dấu nhắc thành Router(config)#.
