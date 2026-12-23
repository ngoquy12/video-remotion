# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Bảng năm bước truy cập https://tour.saobien.example có dòng "Bước 1: phân giải tên miền qua DNS, nhận địa chỉ 192.168.10.10". Khi nào bước này được bỏ qua?

- A. Khi trang dùng HTTPS thay cho HTTP
- B. Khi bộ nhớ đệm còn giữ kết quả phân giải gần đây
- C. Khi Nginx trên SRV-01 đang chạy
- D. Khi PC-01 và SRV-01 cùng nối vào SW-01

**Đáp án: B**

**Giải thích:** Client chỉ hỏi DNS khi bộ nhớ đệm chưa có kết quả phù hợp; lần mở sau có thể dùng lại kết quả đã lưu.

---

### Câu 2: Vẫn với năm bước đó, nếu chị Lan gõ địa chỉ bắt đầu bằng HTTP thay cho HTTPS thì điều gì thay đổi?

- A. Không phân giải DNS; kết nối thường tới cổng TCP/443
- B. Không gửi HTTP request; kết nối thường tới cổng TCP/80
- C. Không bắt tay TLS; kết nối thường tới cổng TCP/443
- D. Không bắt tay TLS; kết nối thường tới cổng TCP/80

**Đáp án: D**

**Giải thích:** Chỉ HTTPS mới có bước bắt tay TLS. HTTP thường dùng cổng TCP/80, HTTPS thường dùng cổng TCP/443.

---

### Câu 3: Minh chạy nslookup tour.saobien.example, thấy 192.168.10.10 và báo "web bình thường", trong khi kết nối tới cổng 443 bị từ chối. Kết luận của Minh sai ở đâu?

- A. DNS chỉ là bước 1; yêu cầu dừng ở bước 2, cần kiểm tra tiếp bằng curl -sI
- B. DNS trả sai địa chỉ; cần tạo lại bản ghi A cho tên miền
- C. Bước bắt tay TLS thất bại; cần chuyển trang về HTTP
- D. Trình duyệt của chị Lan hỏng; cần cài lại trình duyệt

**Đáp án: A**

**Giải thích:** DNS cho biết địa chỉ, không cho biết phần mềm server có đang chạy. Ở đây Nginx đã dừng; khởi động lại thì trang hiện đủ 8 tour.
