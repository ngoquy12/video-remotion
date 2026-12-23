# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Nhật ký Nginx trên SRV-01 có dòng: 10.20.0.48 "GET /tours/9 HTTP/1.1" 404. Dòng này cho biết điều gì?

- A. Server vẫn chạy nhưng không có đường dẫn /tours/9, vì công ty chỉ có 8 tour
- B. Ứng dụng đặt tour phía sau Nginx gặp lỗi khi xử lý
- C. DNS không phân giải được tên tour.saobien.example
- D. Request đến bằng HTTP và được chuyển sang HTTPS

**Đáp án: A**

**Giải thích:** 404 thuộc nhóm 4xx, lỗi phía yêu cầu: server trả lời bình thường nhưng đường dẫn được hỏi không tồn tại.

---

### Câu 2: Chị Lan mở https://tour.saobien.example, nhưng giả sử chứng chỉ trên SRV-01 được cấp cho www.saobien.example (vẫn còn hạn, CA tin cậy ký). Trình duyệt phản ứng thế nào?

- A. Không cảnh báo, vì cả hai tên cùng thuộc saobien.example
- B. Không cảnh báo, vì chứng chỉ còn hạn và do CA tin cậy ký
- C. Cảnh báo tên không khớp, vì tên trên chứng chỉ khác tên đang mở
- D. Trả mã 404, vì không tìm thấy chứng chỉ đúng tên

**Đáp án: C**

**Giải thích:** Trình duyệt kiểm tra cả ba điều: tên khớp, còn hạn, CA tin cậy. Tên trên chứng chỉ là www.saobien.example, khác tour.saobien.example, nên một điều sai và trình duyệt cảnh báo.

---

### Câu 3: Thấy dòng "GET /tours HTTP/1.1" 500 trong nhật ký, Minh kết luận "DNS nội bộ bị hỏng". Kết luận này sai ở đâu?

- A. Mã 500 nghĩa là trang đã chuyển hẳn sang địa chỉ khác
- B. Mã 500 nghĩa là người dùng gõ sai đường dẫn
- C. Mã 500 chỉ xuất hiện khi dùng HTTP, không xuất hiện với HTTPS
- D. Có mã HTTP nghĩa là DNS và kết nối TCP đã thành công; 500 là lỗi phía server

**Đáp án: D**

**Giải thích:** Request đã tới được Nginx nên DNS và kết nối không có vấn đề. 500 thuộc nhóm 5xx: ứng dụng phía sau Nginx gặp lỗi, cần kiểm tra trên SRV-01.
