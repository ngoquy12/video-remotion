# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: PC-01 gửi 5 datagram hình ảnh tới PC-DN-01 qua UDP, datagram 3 mất trên đường và PC-01 không gửi lại. Vì sao PC-01 không gửi lại?

- A. Vì Checksum của datagram 3 báo sai nên PC-01 tự bỏ qua
- B. Vì PC-DN-01 không gửi xác nhận nên PC-01 không biết datagram 3 đã mất
- C. Vì PC-01 chỉ gửi lại khi cả 5 datagram cùng mất
- D. Vì PC-DN-01 đã báo mất nhưng UDP cấm gửi lại

**Đáp án: B**

**Giải thích:** UDP không có xác nhận nên bên gửi không biết datagram nào mất, và UDP cũng không tự gửi lại.

---

### Câu 2: Datagram hỏi DNS của PC-01 có Source Port 51515, Destination Port 53, Length 40. Nếu Length đổi thành 56 thì phần dữ liệu dài bao nhiêu byte?

- A. 56 byte
- B. 40 byte
- C. 64 byte
- D. 48 byte

**Đáp án: D**

**Giải thích:** Length tính cả 8 byte header UDP, nên dữ liệu dài 56 - 8 = 48 byte.

---

### Câu 3: Trong cuộc họp lúc mưa bão, khung 2 và khung 3 vỡ ô, khung 4 rõ trở lại. Minh kết luận "ứng dụng họp hỏng, cần cài lại". Kết luận này sai ở đâu?

- A. Khung 4 rõ trở lại vì UDP đã gửi lại khung 2 và khung 3
- B. Vỡ ô là do Checksum sửa sai dữ liệu của khung 2 và khung 3
- C. Vỡ ô là do datagram mất mà UDP không gửi lại; dịch vụ vẫn chạy nên ứng dụng không hỏng
- D. Vỡ ô chỉ xảy ra khi ứng dụng dùng TCP thay cho UDP

**Đáp án: C**

**Giải thích:** Mạng mất gói, UDP không gửi lại nên khung thiếu dữ liệu hiện vỡ ô; khung 4 rõ trở lại chứng tỏ ứng dụng vẫn bình thường.
