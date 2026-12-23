# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Khi áp quy tắc 1 cho 2001:0db8:0010:0000:0000:0000:0000:0001, nhóm 3 là 0010 được viết thành 10. Vì sao không viết thành 1?

- A. Vì quy tắc 1 chỉ bỏ một số 0 trong mỗi nhóm
- B. Vì nhóm thứ 3 của dải 2001:db8:10::/64 không được rút gọn
- C. Vì chữ số hệ 16 phải viết thường trước khi bỏ số 0
- D. Vì chỉ bỏ được số 0 bên trái; số 0 bên phải mang giá trị, 0010 là 16 còn 0001 là 1

**Đáp án: D**

**Giải thích:** Quy tắc 1 chỉ bỏ các số 0 đứng đầu nhóm. Bỏ số 0 cuối sẽ đổi nhóm 0010 (16) thành 0001 (1), tức là một địa chỉ khác.

---

### Câu 2: Nếu nhóm 7 của địa chỉ 2001:0db8:0010:0000:0000:0000:0000:0001 đổi từ 0000 thành 0001, cách viết chuẩn rút gọn mới là gì?

- A. 2001:db8:10::1
- B. 2001:db8:10::1:1
- C. 2001:db8:10:0:0:0::1:1
- D. 2001:db8:1::1:1

**Đáp án: B**

**Giải thích:** Sau quy tắc 1 được 2001:db8:10:0:0:0:1:1, dãy nhóm 0 còn là nhóm 4 đến 6 (3 nhóm), thay bằng :: được 2001:db8:10::1:1 (kiểm bằng .compressed).

---

### Câu 3: Minh khôi phục 2001:db8:10::1 và kết luận "dấu :: thay cho 5 nhóm 0". Kết luận sai ở đâu?

- A. Bên trái :: có 3 nhóm, bên phải 1 nhóm, nên :: chỉ thay 8 - 3 - 1 = 4 nhóm 0
- B. Dấu :: luôn thay đúng 2 nhóm 0 trong mọi địa chỉ
- C. Địa chỉ có :: không khôi phục được về dạng đầy đủ
- D. Phải đếm cả nhóm 0db8 là nhóm 0 nên :: thay 6 nhóm

**Đáp án: A**

**Giải thích:** Khi khôi phục, :: bù đủ số nhóm 0 để tổng là 8 nhóm. Với 4 nhóm đã viết, :: là 4 nhóm 0000, ra 2001:0db8:0010:0000:0000:0000:0000:0001.
