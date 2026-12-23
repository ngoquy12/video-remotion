# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong kế hoạch của Sao Biển, mạng HN-NV 400 máy nhận prefix /23. Vì sao không dùng /24?

- A. Vì /24 là prefix của lớp C, không được dùng trong khối 10.20.0.0/22
- B. Vì /24 chỉ có 254 host, nhỏ hơn 400; /23 có 510 host là số nhỏ nhất đủ cho 400
- C. Vì HN-NV đứng đầu danh sách sau khi sắp xếp nên luôn nhận prefix nhỏ nhất
- D. Vì /23 có 400 địa chỉ, đúng bằng số máy của HN-NV

**Đáp án: B**

**Giải thích:** Trên dãy 2^k - 2, 254 nhỏ hơn 400 còn 510 là số nhỏ nhất không nhỏ hơn 400, ứng với k = 9 và prefix 32 - 9 = /23.

---

### Câu 2: Nếu DN-NV tăng từ 120 lên 130 máy, các mạng khác giữ nguyên, prefix của DN-NV và tổng số địa chỉ của năm mạng thành bao nhiêu?

- A. Vẫn /25, tổng vẫn 740
- B. /24, tổng 1024, vừa đúng khối
- C. /24, tổng 868, vẫn vừa khối /22 và dư 156
- D. /23, tổng 1124, vượt khối /22

**Đáp án: C**

**Giải thích:** 126 nhỏ hơn 130 nên DN-NV cần 254 (k = 8, /24, 256 địa chỉ). Tổng 512 + 256 + 64 + 32 + 4 = 868, không vượt 1024, dư 156.

---

### Câu 3: Minh chia mạng 192.168.20.0/24 cho ba nhóm 100, 65 và 20 máy, cộng 100 + 65 + 20 = 185 nhỏ hơn 254 nên kết luận vừa. Kết luận này sai ở đâu?

- A. Phải so 185 với 256 chứ không phải 254, và 185 vẫn vừa
- B. Phải cộng thêm 2 cho mỗi nhóm, được 191, nên không vừa
- C. Nhóm 65 máy chỉ cần /26, nên tổng thực ra là 224
- D. Phải cộng số địa chỉ của các mạng con: 128 + 128 + 32 = 288, vượt 256

**Đáp án: D**

**Giải thích:** Mỗi mạng con chiếm trọn 2^k địa chỉ: 100 và 65 máy đều cần /25 (128), 20 máy cần /27 (32). Tổng 288 vượt 256 địa chỉ của khối /24.
