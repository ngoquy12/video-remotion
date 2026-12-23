# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Bảng kích thước mạng con ghi LAN Kinh doanh cần 201 địa chỉ và chọn prefix /24 (254 host). Vì sao không chọn /25?

- A. Vì /25 chỉ dùng được cho nhóm máy chủ
- B. Vì /24 là prefix bắt buộc cho mọi phòng ban
- C. Vì /25 có nhiều host hơn /24 nên lãng phí
- D. Vì /25 chỉ có 126 host, không đủ cho 201 địa chỉ

**Đáp án: D**

**Giải thích:** 200 máy cộng một địa chỉ gateway là 201. Mạng /25 chỉ có 126 host nên không đủ; /24 với 254 host là mạng nhỏ nhất đủ chỗ.

---

### Câu 2: Nếu số thiết bị của khách tăng từ 10 lên 20, LAN Khách cần prefix nhỏ nhất đủ chỗ là bao nhiêu?

- A. /27, có 30 host
- B. /28, có 14 host
- C. /29, có 6 host
- D. /26, có 62 host

**Đáp án: A**

**Giải thích:** 20 thiết bị cộng gateway là 21 địa chỉ, vượt 14 host của /28. Mạng nhỏ nhất đủ chỗ là /27 với 30 host; /26 cũng đủ nhưng thừa nhiều hơn.

---

### Câu 3: Minh lập luận: "LAN Kinh doanh 10.20.0.0/24 còn dư 54 địa chỉ, đủ cho 10 thiết bị khách, nên gộp khách vào là hợp lý." Lập luận sai ở đâu?

- A. Sai vì 10.20.0.0/24 chỉ còn dư 4 địa chỉ
- B. Sai vì khách không được dùng địa chỉ trong khối 10.20.0.0/22
- C. Sai vì tách LAN không phụ thuộc số địa chỉ còn dư; gộp vào thì laptop khách liên lạc thẳng với máy kinh doanh qua switch
- D. Sai vì broadcast của khách sẽ đi qua router sang mọi LAN khác

**Đáp án: C**

**Giải thích:** Đủ địa chỉ không phải lý do để gộp. Khách cùng LAN với máy kinh doanh thì nhận broadcast của phòng và kết nối thẳng qua switch, không qua router nên không có điểm chặn.
