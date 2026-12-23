# Quiz Lesson 02 – Quy tắc truyền thông và đóng gói

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một giao thức quy định mỗi bản tin phải có phần ghi địa chỉ nguồn và đích đặt trước phần dữ liệu; bản tin thiếu phần này bị hủy. Quy định này thuộc quy tắc truyền thông nào?

- A. Tùy chọn chuyển phát của bản tin
- B. Thời gian phản hồi của bản tin
- C. Định dạng và đóng gói bản tin
- D. Mã hóa bảo mật của bản tin

**Đáp án: C**

**Giải thích:** Định dạng và đóng gói quy định cấu trúc bắt buộc của bản tin: gồm những phần nào, xếp theo thứ tự nào. Bản tin không đúng cấu trúc bị thiết bị nhận hủy (drop).

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quy tắc định dạng và đóng gói: mỗi giao thức có cấu trúc bản tin bắt buộc, sai cấu trúc thì bị hủy.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một máy cần gửi tệp lớn hơn kích thước tối đa mà giao thức cho phép trong một bản tin. Trình tự xử lý đúng là gì?

- A. Chia tệp thành nhiều phần có số thứ tự, gửi từng phần, bên nhận ghép lại theo thứ tự
- B. Gửi nguyên tệp trong một bản tin, bên nhận tự cắt bỏ phần vượt quá giới hạn
- C. Gửi nguyên tệp, thiết bị trung gian tự nới giới hạn kích thước cho bản tin đó
- D. Chia tệp thành nhiều phần không đánh số, bên nhận ghép theo thứ tự nhận được

**Đáp án: A**

**Giải thích:** Bản tin vượt mức tối đa bị hủy, nên dữ liệu lớn phải chia nhỏ. Mỗi phần được đánh số để bên nhận ghép đúng thứ tự, kể cả khi các phần tới không theo thứ tự gửi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quy tắc kích thước bản tin: dữ liệu lớn được chia thành nhiều phần đánh số rồi ghép lại ở bên nhận.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Hai thiết bị thống nhất hello time 3 giây, dead time 12 giây (giá trị giả định). Thiết bị A ghi lại các hello nhận được từ thiết bị B:

```text
Giây 0: nhận hello từ B
Giây 3: nhận hello từ B
Giây 6: nhận hello từ B
Giây 9 trở đi: không nhận thêm hello nào
```

Nếu B không gửi thêm hello, A coi B đã ngừng hoạt động từ giây thứ mấy?

- A. Giây 9
- B. Giây 12
- C. Giây 15
- D. Giây 18

**Đáp án: D**

**Giải thích:** Hello cuối cùng tới ở giây 6. Dead time 12 giây tính từ hello cuối, nên tới giây 6 + 12 = 18 mà không có hello mới thì A mới coi B đã ngừng. Một hello lỡ ở giây 9 chưa đủ để kết luận.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hello time và dead time: dead time là khoảng chờ tối đa tính từ hello nhận được gần nhất.

## Câu 4 (So sánh – COMPARISON)

Một máy chủ trong văn phòng cần gửi thông báo. Điểm khác nhau đúng giữa broadcast và multicast là gì?

- A. Broadcast gửi tới một nhóm đích; multicast gửi tới mọi thiết bị trong cùng mạng LAN
- B. Broadcast gửi tới mọi thiết bị trong cùng mạng LAN; multicast gửi tới một nhóm đích
- C. Broadcast gửi tới một đích cụ thể; multicast gửi tới mọi thiết bị trên Internet
- D. Broadcast gửi tới mọi thiết bị trên Internet; multicast gửi tới một đích cụ thể

**Đáp án: B**

**Giải thích:** Broadcast đi tới mọi thiết bị trong cùng mạng LAN và không được router chuyển sang mạng khác. Multicast đi tới một nhóm đích; thiết bị không thuộc nhóm không xử lý bản tin.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ba tùy chọn chuyển phát: unicast tới một đích, broadcast tới mọi thiết bị trong LAN, multicast tới một nhóm đích.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một nhân viên đổi tệp danh sách khách hàng sang dạng Base64 (một cách mã hóa thông điệp biểu diễn dữ liệu bằng chữ và số) rồi gửi qua mạng, tin rằng người ngoài không đọc được. Nếu tệp bị một máy lạ chép được, kết quả nhiều khả năng là gì?

- A. Máy lạ không đọc được vì Base64 cần khóa bí mật để đổi ngược
- B. Máy lạ chỉ đọc được tên khách, còn số điện thoại vẫn bị che
- C. Máy lạ đổi ngược Base64 theo quy ước công khai và đọc được toàn bộ
- D. Máy lạ không chép được vì bản tin Base64 luôn bị thiết bị mạng hủy

**Đáp án: C**

**Giải thích:** Base64 là encoding: đổi cách biểu diễn theo quy ước công khai, không có khóa. Ai biết quy ước đều đổi ngược được. Muốn giữ bí mật phải dùng mã hóa bảo mật (encryption), ví dụ TLS.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại sự khác nhau giữa mã hóa thông điệp (encoding, không che giấu) và mã hóa bảo mật (encryption, cần khóa).
