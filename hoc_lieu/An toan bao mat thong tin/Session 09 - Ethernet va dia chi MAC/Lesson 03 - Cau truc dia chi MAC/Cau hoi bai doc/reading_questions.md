# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Card Cisco có địa chỉ `00:00:0C:12:34:56`. Ba byte đầu `00:00:0C` cho biết điều gì?

- A. Số thứ tự Cisco tự gán cho riêng card này
- B. Cổng của `SW-01` mà card đang cắm vào
- C. OUI, mã IEEE cấp cho hãng sản xuất, ở đây là Cisco
- D. Phần mạng của địa chỉ IP gán cho card

**Đáp án: C**

**Giải thích:** 24 bit đầu (6 chữ số hệ 16 đầu) của địa chỉ MAC là OUI, mã định danh tổ chức do IEEE cấp cho hãng; `00:00:0C` là một OUI của Cisco. Phần `12:34:56` mới do hãng tự gán.

---

### Câu 2: Một card Cisco thứ hai có địa chỉ `00:00:0C:12:34:57`. So với card `00:00:0C:12:34:56`, kết luận nào đúng?

- A. Cùng hãng Cisco, khác phần hãng gán, nên là hai địa chỉ khác nhau
- B. Trùng địa chỉ MAC vì chung OUI `00:00:0C`
- C. Khác hãng sản xuất vì byte cuối khác nhau
- D. Không hợp lệ vì hai card cùng hãng không được chung OUI

**Đáp án: A**

**Giải thích:** Hai card chung OUI nên cùng hãng; byte 6 là `56` và `57` nên phần hãng gán khác nhau. Tính duy nhất xét trên cả 48 bit, nên đây là hai địa chỉ khác nhau.

---

### Câu 3: Minh kết luận: "Nối Hà Nội, Đà Nẵng, Hải Phòng, Cần Thơ kiểu hub and spoke (trung tâm Hà Nội) chỉ cần 3 đường thay vì 6, nên vừa rẻ vừa sẵn sàng cao hơn full mesh." Kết luận này sai ở đâu?

- A. Hub and spoke cần 6 đường, nhiều hơn full mesh
- B. Full mesh bốn văn phòng chỉ cần 4 đường
- C. Hub and spoke không dùng được cho WAN, chỉ dùng trong LAN
- D. Hà Nội gặp sự cố thì ba chi nhánh mất liên lạc với nhau, nên kém sẵn sàng hơn full mesh

**Đáp án: D**

**Giải thích:** Hub and spoke rẻ hơn (3 đường so với 4 · 3 / 2 = 6), nhưng mọi liên lạc giữa chi nhánh đi qua trung tâm. Full mesh vẫn còn đường trực tiếp khi Hà Nội gặp sự cố.
