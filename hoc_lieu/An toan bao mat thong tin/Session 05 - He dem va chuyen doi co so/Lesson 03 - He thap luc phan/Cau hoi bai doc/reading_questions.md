# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong bảng trọng số 8-4-2-1, nhóm 4 bit `1101` được viết thành chữ số D của hệ 16. Vì sao?

- A. Vì 1101 có ba bit bằng 1, và D là chữ cái thứ ba sau A
- B. Vì 8 + 4 + 0 + 1 = 13, và chữ số D của hệ 16 mang giá trị 13
- C. Vì 1 + 1 + 0 + 1 = 3, và D mang giá trị 3 trong hệ 16
- D. Vì 1101 đọc như số hệ 10 là một nghìn một trăm lẻ một

**Đáp án: B**

**Giải thích:** Bốn bit có trọng số 8, 4, 2, 1; các bit bằng 1 ở vị trí 8, 4 và 1 nên nhóm có giá trị 13. Các chữ số A đến F mang giá trị 10 đến 15, nên 13 là D.

---

### Câu 2: Dãy `0010 1100 1101 0010 0111 0101₂` bằng `2CD275₁₆`. Nếu chỉ đổi nhóm 4 bit ngoài cùng bên phải từ `0101` thành `1001`, kết quả hệ 16 mới là gì?

- A. `9CD275₁₆`
- B. `2CD215₁₆`
- C. `2CD279₁₆`
- D. `2CD2795₁₆`

**Đáp án: C**

**Giải thích:** Mỗi nhóm 4 bit ứng với đúng một chữ số hệ 16, nên chỉ chữ số cuối thay đổi: `1001` = 8 + 1 = 9. Năm chữ số còn lại giữ nguyên, được `2CD279₁₆`.

---

### Câu 3: Một bạn tính `CAFE₁₆ = 12 + 10 + 15 + 14 = 51`. Kết luận này sai ở đâu?

- A. Sai vì C, A, F, E không phải chữ số hợp lệ của hệ 16
- B. Sai vì phải đổi CAFE sang hệ 2 trước, không đổi thẳng sang hệ 10 được
- C. Sai vì C mang giá trị 13 chứ không phải 12
- D. Sai vì quên nhân mỗi chữ số với trọng số 16 mũ vị trí; đúng là 12·4096 + 10·256 + 15·16 + 14 = 51966

**Đáp án: D**

**Giải thích:** Quy tắc lũy thừa theo vị trí vẫn đúng ở hệ 16: các trọng số từ phải sang là 1, 16, 256, 4096. Cộng các tích được `CAFE₁₆ = 51966₁₀`.
