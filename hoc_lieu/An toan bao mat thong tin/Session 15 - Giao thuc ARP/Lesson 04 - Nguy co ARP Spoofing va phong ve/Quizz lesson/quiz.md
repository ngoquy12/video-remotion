# Quiz Lesson 04 – Nguy cơ ARP Spoofing và phòng vệ

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một công ty dùng switch có quản trị và muốn switch tự kiểm tra bản tin ARP, loại bản tin có cặp IP – MAC không hợp lệ. Tính năng nào đúng với công dụng này?

- A. Port security, giới hạn số MAC được phép trên mỗi cổng
- B. STP, chống vòng lặp giữa các switch nối với nhau
- C. Dynamic ARP Inspection, đối chiếu bản tin ARP với cặp hợp lệ
- D. Thời gian lưu bảng MAC, xóa dòng không dùng tới

**Đáp án: C**

**Giải thích:** Dynamic ARP Inspection (DAI) kiểm tra bản tin ARP đi qua switch và loại bản tin có cặp IP – MAC không khớp danh sách hợp lệ. Port security giới hạn MAC trên cổng, không kiểm tra nội dung ARP.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại công dụng của các tính năng bảo mật trên switch có quản trị: tính năng nào xét nội dung bản tin ARP, tính năng nào xét MAC trên cổng.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Trong một LAN, máy lạ nhận là chủ IP của gateway. Ở mức khái niệm, các hệ quả diễn ra theo trình tự nào?

- A. Máy nạn nhân ghi đè dòng gateway, frame ra ngoài mang MAC đích của máy lạ, switch chuyển frame tới cổng của máy lạ
- B. Switch đổi bảng MAC trước, rồi máy nạn nhân ghi đè dòng gateway, rồi router chuyển frame tới máy lạ
- C. Router đổi MAC của mình thành MAC máy lạ, rồi máy nạn nhân hỏi lại, rồi switch chuyển frame tới máy lạ
- D. Frame ra ngoài mang MAC đích của máy lạ, rồi máy nạn nhân mới ghi đè dòng gateway trong bảng ARP

**Đáp án: A**

**Giải thích:** Chỗ bị ghi sai là bảng ARP của máy nạn nhân. Từ đó frame ra ngoài mang MAC đích của máy lạ, và switch vẫn làm đúng việc của nó: chuyển frame theo MAC đích.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cơ chế ARP spoofing: bảng ARP của máy nạn nhân bị ghi sai trước, switch và router không bị thay đổi.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Máy X ở mạng `192.168.20.0/24`, gateway `192.168.20.1`. Danh sách thiết bị ghi gateway có MAC `aa-00-00-00-00-01`. Bảng ARP của máy X:

```text
Internet Address      Physical Address      Type
192.168.20.1          bb-00-00-00-00-09     dynamic
192.168.20.9          bb-00-00-00-00-09     dynamic
192.168.20.15         bb-00-00-00-00-09     dynamic
192.168.20.30         aa-00-00-00-00-30     dynamic
```

Kết luận nào đúng nhất?

- A. Bảng bình thường, vì mọi dòng đều có kiểu dynamic
- B. Gateway vừa thay card mạng mới, nên MAC đổi sang bb-00-00-00-00-09
- C. Máy 192.168.20.30 là nguồn gây sự cố, vì MAC khác các dòng còn lại
- D. Máy có MAC bb-00-00-00-00-09 nhận là chủ của gateway và 192.168.20.15, nghi ARP spoofing

**Đáp án: D**

**Giải thích:** Một MAC ứng với ba IP, trong đó có IP gateway, và MAC gateway khác danh sách thiết bị. Đó là hai dấu hiệu của một máy đang nhận là chủ IP của máy khác.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại các dấu hiệu trên bảng ARP: một MAC ứng với nhiều IP, MAC gateway khác danh sách thiết bị.

## Câu 4 (So sánh – COMPARISON)

So sánh mục ARP tĩnh cho gateway trên một máy với Dynamic ARP Inspection bật trên switch. Nhận định nào đúng?

- A. Cả hai đều mã hóa lưu lượng nên kẻ xấu không đọc được nội dung
- B. Mục tĩnh chỉ bảo vệ máy được cài; DAI loại bản tin ARP sai ngay trên switch cho các cổng nó kiểm tra
- C. Mục tĩnh bảo vệ mọi máy trong LAN; DAI chỉ bảo vệ riêng máy quản trị
- D. Cả hai đều tự cập nhật khi gateway đổi card mạng, không cần sửa tay

**Đáp án: B**

**Giải thích:** Mục tĩnh nằm trong bảng ARP của một máy nên chỉ máy đó không bị ghi đè, và phải sửa tay khi gateway đổi card. DAI chạy trên switch nên chặn bản tin sai trước khi tới các máy.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại phòng vệ nhiều lớp: mỗi biện pháp bảo vệ ở một chỗ khác nhau và có giới hạn riêng.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Bảng ARP của một máy nhân viên ghi sai MAC gateway. Kỹ thuật viên khởi động lại máy đó nhưng không tìm thiết bị lạ, thiết bị này vẫn cắm trong LAN. Điều gì nhiều khả năng xảy ra?

- A. Sự cố hết hẳn, vì khởi động lại ghi mục tĩnh cho gateway
- B. Máy không vào mạng được nữa, vì bảng ARP trống không bao giờ được ghi lại
- C. Sau khởi động, máy hỏi lại và có MAC đúng, nhưng dòng gateway có thể bị ghi đè lại khi thiết bị lạ tiếp tục gửi bản tin sai
- D. Sự cố chuyển sang switch, vì switch ghi nhận bảng ARP mới của máy

**Đáp án: C**

**Giải thích:** ARP cache nằm trên RAM nên khởi động lại thì trống và máy học lại MAC đúng. Nhưng ARP không xác thực, nên khi nguồn gửi bản tin sai vẫn ở trong LAN, dòng gateway lại bị ghi sai.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại điểm yếu của ARP: máy ghi đè theo mọi bản tin nhận được, nên phải loại bỏ nguồn gửi bản tin sai chứ không chỉ làm trống bảng.
