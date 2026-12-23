# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: SRV-01 gửi "Tour mới" theo UTF-8, chữ "ớ" thành 3 byte E1 BB 9B. PC-01 đọc 10 byte đó theo Windows-1252 và hiện "Tour má»›i". Vì sao?

- A. Vì UTF-8 đã mã hóa bảo mật nên PC-01 không có khóa để đọc
- B. Vì Windows-1252 đọc mỗi byte thành một ký tự, nên 3 byte của "ớ" thành ba ký tự "á»›"
- C. Vì một phần bản tin bị mất trên đường truyền giữa SRV-01 và PC-01
- D. Vì bản tin sai cấu trúc nên PC-01 hủy mất chữ "ớ"

**Đáp án: B**

**Giải thích:** Hai bên dùng hai quy ước mã hóa thông điệp khác nhau cho cùng một dãy byte. Khi cả hai thống nhất UTF-8, PC-01 hiện đúng "Tour mới".

---

### Câu 2: Tệp lịch trình tour 3.500 byte được chia thành 4 phần, mỗi bản tin mang tối đa 1.000 byte. Nếu tệp dài 4.200 byte thì chia thế nào?

- A. 4 phần, mỗi phần 1.050 byte
- B. 4 phần, phần cuối 1.200 byte
- C. 42 phần, mỗi phần 100 byte
- D. 5 phần, phần cuối 200 byte

**Đáp án: D**

**Giải thích:** Bốn phần đầu mỗi phần 1.000 byte, còn lại 200 byte thành phần 5. Phần nào vượt 1.000 byte sẽ ra ngoài giới hạn kích thước và bị hủy.

---

### Câu 3: SRV-01 gửi broadcast thông báo bảo trì trang đặt tour lúc 18 giờ. Minh kết luận "PC-DN-01 ở Đà Nẵng cũng sẽ nhận được". Kết luận này sai ở đâu?

- A. Broadcast chỉ đi trong một mạng LAN; R-01 không chuyển ra mạng 192.168.20.x nên PC-DN-01 không nhận
- B. Broadcast chỉ tới một máy cụ thể, ở đây là PC-01
- C. PC-DN-01 không thuộc nhóm kinh doanh nên luôn hủy mọi bản tin
- D. Broadcast chỉ tới bốn máy PC-01 đến PC-04 của nhóm kinh doanh

**Đáp án: A**

**Giải thích:** Broadcast tới mọi thiết bị trong cùng mạng LAN 192.168.10.x, tức PC-01 đến PC-12. Router không chuyển broadcast sang mạng khác nên máy ở chi nhánh Đà Nẵng không nhận.
