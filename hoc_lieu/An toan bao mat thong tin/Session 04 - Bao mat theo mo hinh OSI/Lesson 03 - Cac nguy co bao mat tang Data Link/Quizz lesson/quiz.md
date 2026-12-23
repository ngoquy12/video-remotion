# Quiz Lesson 03 – Các nguy cơ bảo mật tầng Data Link

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một nhân viên IT mở bảng ARP trên máy tính của kế toán để kiểm tra kết nối. Mỗi dòng của bảng ARP ghi cặp thông tin nào?

- A. Tên miền của website và địa chỉ IP tương ứng
- B. Địa chỉ IP và địa chỉ MAC tương ứng trong LAN
- C. Địa chỉ MAC và số cổng switch tương ứng
- D. Số cổng dịch vụ và ứng dụng đang dùng cổng đó

**Đáp án: B**

**Giải thích:** Bảng ARP lưu cặp IP và MAC mà máy đã hỏi được trong LAN. Cặp MAC và cổng thuộc bảng MAC của switch; cặp tên miền và IP là việc của DNS.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của ARP: máy biết IP của thiết bị nhận, dùng ARP để tìm MAC và ghi cặp IP, MAC vào bảng ARP.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một máy trong LAN cần gửi bản tin ra Internet qua default gateway, nhưng bảng ARP chưa có dòng nào cho IP của gateway. Máy làm theo trình tự nào?

- A. Gửi frame tới MAC của máy chủ DNS, rồi chờ máy chủ DNS chuyển giúp
- B. Gửi frame không có MAC đích, để switch tự tìm cổng của gateway
- C. Hỏi router ở Internet MAC của gateway, rồi ghi câu trả lời vào bảng MAC
- D. Hỏi cả LAN MAC của IP gateway, ghi câu trả lời vào bảng ARP, rồi gửi frame

**Đáp án: D**

**Giải thích:** Máy gửi câu hỏi ARP tới cả LAN, tin câu trả lời nhận được, ghi vào bảng ARP, rồi đóng frame với MAC đích vừa biết.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách ARP hoạt động: máy hỏi cả LAN "IP này có MAC gì", ghi câu trả lời rồi mới đóng frame.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một văn phòng có router `10.20.0.1`, router này cũng là máy chủ DHCP. Một máy vừa khởi động nhận cấu hình sau:

```text
Địa chỉ IP:        10.20.0.35
Default gateway:   10.20.0.77
Máy chủ DNS:       10.20.0.1
```

Danh sách thiết bị của văn phòng không có máy nào dùng `10.20.0.77`. Đọc cấu hình này, kết luận nào đúng?

- A. Gateway sai, bản tin ra Internet sẽ tới máy `10.20.0.77` thay vì router
- B. DNS sai, máy sẽ không tìm được địa chỉ của các máy trong LAN
- C. IP sai, máy không thể gửi frame tới bất kỳ máy nào trong LAN
- D. Cấu hình đúng, vì cả ba địa chỉ đều nằm trong dải `10.20.0.x`

**Đáp án: A**

**Giải thích:** Default gateway phải là router `10.20.0.1`. Gateway `10.20.0.77` không có trong danh sách thiết bị nên đây là dấu hiệu một máy chủ DHCP lạ đã cấp cấu hình; bản tin ra ngoài sẽ đi tới máy đó.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại DHCP giả mạo: kiểm tra default gateway nhận được có đúng là router của văn phòng không.

## Câu 4 (So sánh – COMPARISON)

Một kỹ thuật viên phải giải thích cho quản lý điểm khác nhau giữa ARP giả mạo và DHCP giả mạo. Cách giải thích nào đúng?

- A. ARP giả mạo đổi bảng MAC của switch; DHCP giả mạo đổi bảng định tuyến
- B. ARP giả mạo chỉ xảy ra trên Wi-Fi; DHCP giả mạo chỉ xảy ra trên cáp mạng
- C. ARP giả mạo làm sai cặp IP và MAC; DHCP giả mạo cấp sai cấu hình như gateway
- D. ARP giả mạo đến từ Internet; DHCP giả mạo đến từ máy trong cùng LAN

**Đáp án: C**

**Giải thích:** ARP giả mạo trả lời sai câu hỏi "IP này có MAC gì" nên bảng ARP của nạn nhân ghi sai. DHCP giả mạo trả lời yêu cầu xin cấu hình bằng thông tin sai, ví dụ default gateway là máy kẻ xấu. Cả hai đều cần thiết bị ở trong LAN.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai nguy cơ tầng 2: ARP giả mạo nhắm vào bảng ARP, DHCP giả mạo nhắm vào cấu hình mạng máy nhận được.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một công ty đặt bộ lọc trên router ở biên, chặn mọi kết nối từ Internet tới máy chủ nội bộ. Trưởng nhóm kết luận máy chủ không thể bị tấn công qua mạng. Nhận định nào đúng?

- A. Chưa đúng, vì máy trong LAN tới máy chủ qua switch mà không đi qua router
- B. Đúng, vì mọi lưu lượng tới máy chủ đều phải qua router ở biên
- C. Đúng, vì switch tự chặn mọi kết nối không đi qua router trước
- D. Chưa đúng, vì bộ lọc trên router chỉ có tác dụng với Wi-Fi

**Đáp án: A**

**Giải thích:** Lưu lượng giữa các máy trong cùng LAN chỉ đi qua switch, nên bộ lọc ở router không thấy. Một thiết bị lạ hoặc máy nhiễm mã độc trong LAN vẫn kết nối được tới máy chủ.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vì sao tấn công từ bên trong LAN nguy hiểm: lưu lượng nội bộ không đi qua router ở biên.
