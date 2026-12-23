# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong bài chữa khối 192.168.48.0/21, dòng "192.168.53.64/26 chia đôi bốn lần tới /30, L5 nhận 192.168.53.64/30" được cấp theo cơ chế nào?

- A. Sau mỗi lần chia đôi, L5 nhận nửa sau; các nửa đầu để dự phòng
- B. L5 nhận mạng /30 ở cuối khối /21 để tránh chạm các mạng lớn
- C. L5 lấy bốn địa chỉ đầu của L4 vì hai mạng cùng nối vào R2
- D. Sau mỗi lần chia đôi, L5 nhận nửa đầu; các nửa sau thành dự phòng

**Đáp án: D**

**Giải thích:** Phân bổ VLSM chia dần khối và cấp nửa đầu cho mạng đang chờ. Bốn lần chia 192.168.53.64/26 để lại 192.168.53.68/30, .72/29, .80/28, .96/27 làm dự phòng.

---

### Câu 2: Giả sử L3 cần 300 host thay vì 200; L1 192.168.48.0/23 và L2 192.168.50.0/23 giữ nguyên. L3 nhận mạng và mask nào?

- A. 192.168.52.0/23, mask 255.255.254.0
- B. 192.168.52.0/24, mask 255.255.255.0
- C. 192.168.53.0/23, mask 255.255.254.0
- D. 192.168.54.0/24, mask 255.255.255.0

**Đáp án: A**

**Giải thích:** 300 host vượt 254 của /24 nên cần /23 (510 host). Địa chỉ trống kế tiếp sau L2 là 192.168.52.0, đúng ranh giới /23, nên L3 nhận 192.168.52.0/23 với mask 255.255.254.0.

---

### Câu 3: Minh cho rằng cổng g0/0 của R2 nối L5 192.168.53.64/30 phải nhận 192.168.53.67 vì đó là địa chỉ cuối của mạng. Kết luận này sai ở đâu?

- A. Cổng của R2 phải nhận 192.168.53.64 vì R2 đứng sau R1
- B. 192.168.53.67 là broadcast của mạng /30; hai địa chỉ khả dụng là .65 cho R1 và .66 cho R2
- C. Mạng /30 có bốn địa chỉ khả dụng nên R2 nhận địa chỉ nào cũng được
- D. Cổng nối hai router không cần địa chỉ IP, chỉ cổng nối LAN mới cần

**Đáp án: B**

**Giải thích:** Mạng 192.168.53.64/30 có địa chỉ mạng .64, broadcast .67 và chỉ hai địa chỉ khả dụng .65, .66, vừa đủ cho hai đầu đường nối R1 và R2.
