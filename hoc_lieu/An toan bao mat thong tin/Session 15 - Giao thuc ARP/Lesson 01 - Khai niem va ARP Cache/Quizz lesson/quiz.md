# Quiz Lesson 01 – Khái niệm và ARP Cache

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Kết quả lệnh `arp -a` trên Windows có ba cột Internet Address, Physical Address và Type. Cột nào cho biết một mục do ARP tự học hay được tạo cố định?

- A. Cột Internet Address, vì địa chỉ IP cho biết cách tạo mục
- B. Cột Type, với giá trị dynamic hoặc static
- C. Cột Physical Address, vì MAC tự học viết bằng chữ thường
- D. Dòng Interface, vì nó ghi số hiệu của từng mục

**Đáp án: B**

**Giải thích:** Cột Type ghi dynamic cho mục do ARP tự học và static cho mục nhập tay hoặc do hệ điều hành tạo. Hai cột còn lại là cặp IP và MAC.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại các cột của ARP cache: cặp IP và MAC, cùng cột kiểu mục dynamic hoặc static.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một máy tính cần gửi frame tới một máy khác trong cùng LAN và mới chỉ biết địa chỉ IPv4 của máy đó. Máy tính xử lý theo trình tự nào?

- A. Hỏi bằng ARP cho mỗi frame, không dùng bảng nào để lưu kết quả
- B. Đóng frame với MAC đích trống, để switch tự điền MAC đích
- C. Gửi frame tới router để router tra MAC giúp, rồi mới tra ARP cache
- D. Tra ARP cache; nếu chưa có thì hỏi bằng ARP, ghi kết quả vào cache rồi đóng frame

**Đáp án: D**

**Giải thích:** Máy tra ARP cache trước. Có sẵn thì dùng ngay; chưa có thì dùng ARP tìm MAC, ghi vào cache để các frame sau dùng lại, rồi đóng frame với MAC đích tìm được.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai việc của ARP: tìm MAC từ IPv4 và duy trì ARP cache để không phải hỏi lại cho mỗi frame.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một máy có địa chỉ `172.16.1.10` chạy `arp -a` và nhận được (kết quả minh họa):

```text
Interface: 172.16.1.10 --- 0x5
  Internet Address      Physical Address      Type
  172.16.1.1            bb-00-00-00-00-01     dynamic
  172.16.1.30           bb-00-00-00-00-30     dynamic
  172.16.1.255          ff-ff-ff-ff-ff-ff     static
```

Ngay sau đó máy này cần gửi frame tới `172.16.1.20` trong cùng LAN. Điều gì xảy ra?

- A. Không có dòng cho `172.16.1.20`, máy phải hỏi bằng ARP trước khi đóng frame
- B. Máy dùng MAC `bb-00-00-00-00-30` vì đó là dòng gần với `172.16.1.20` nhất
- C. Máy dùng MAC `ff-ff-ff-ff-ff-ff` vì đó là mục static của bảng
- D. Máy dùng MAC `bb-00-00-00-00-01` của dòng đầu tiên trong bảng

**Đáp án: A**

**Giải thích:** ARP cache chỉ dùng được khi có đúng dòng của IP cần gửi. Bảng không có `172.16.1.20` nên máy phải hỏi bằng ARP rồi ghi kết quả vào cache.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách tra ARP cache: tìm đúng dòng có IP đích, không có thì phải hỏi bằng ARP.

## Câu 4 (So sánh – COMPARISON)

Trong ARP cache của một máy tính có một mục dynamic và một mục static. Hai loại mục khác nhau thế nào?

- A. Mục dynamic do người quản trị nhập tay, mục static do ARP tự học
- B. Mục dynamic lưu trên ổ đĩa, mục static chỉ lưu trên RAM
- C. Mục dynamic do ARP tự học và có thời gian sống, mục static được tạo cố định và không hết hạn
- D. Mục dynamic dành cho IPv6, mục static dành cho IPv4

**Đáp án: C**

**Giải thích:** Mục dynamic được ARP ghi khi hỏi được MAC và bị xóa khi lâu không dùng. Mục static do người quản trị nhập hoặc hệ điều hành tạo, không tự hết hạn.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai kiểu mục trong ARP cache: ai tạo ra mục và mục có thời gian sống hay không.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một kỹ thuật viên thấy mục dynamic của máy in biến mất khỏi ARP cache của một máy tính sau một thời gian dài máy tính không in gì. Anh kết luận máy in đã bị tháo khỏi mạng. Nhận định nào đúng?

- A. Đúng, vì mục ARP chỉ bị xóa khi máy kia rời khỏi mạng
- B. Chưa đúng, vì mục dynamic hết thời gian sống thì bị xóa dù máy in vẫn hoạt động
- C. Đúng, vì máy in gửi bản tin yêu cầu xóa mục trước khi tắt
- D. Chưa đúng, vì mục ARP chỉ bị xóa khi máy tính khởi động lại

**Đáp án: B**

**Giải thích:** Mục dynamic có thời gian sống: lâu không dùng thì bị xóa để bảng luôn mới. Lần in sau, máy tính hỏi lại bằng ARP và ghi lại mục.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại thời gian sống của mục dynamic trong ARP cache và lý do mục bị xóa.
