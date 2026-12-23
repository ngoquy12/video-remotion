# Quiz Lesson 03 – Dịch vụ DHCP

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một laptop nhận cấu hình mạng từ máy chủ DHCP của văn phòng. Thông tin nào trong cấu hình được cấp cho biết laptop được dùng địa chỉ IP trong bao lâu?

- A. Default gateway, địa chỉ cổng ra khỏi mạng
- B. Lease time, thời gian thuê địa chỉ
- C. Subnet mask, độ dài phần mạng của địa chỉ
- D. DNS server, địa chỉ máy phân giải tên miền

**Đáp án: B**

**Giải thích:** Lease time là thời gian thuê: địa chỉ chỉ cho mượn có hạn, hết hạn mà không gia hạn thì máy chủ thu hồi. Gateway, mask và DNS server là các thông tin cấu hình khác đi kèm.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại năm thông tin máy chủ DHCP cấp: địa chỉ IP, subnet mask, default gateway, máy chủ DNS và thời gian thuê.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một máy tính vừa cắm vào mạng, chưa có địa chỉ IP và chưa biết máy chủ DHCP nào. Bốn bản tin DHCP diễn ra theo thứ tự nào?

- A. Request, Offer, Discover, Acknowledge
- B. Discover, Request, Offer, Acknowledge
- C. Offer, Discover, Acknowledge, Request
- D. Discover, Offer, Request, Acknowledge

**Đáp án: D**

**Giải thích:** Máy khách tìm máy chủ (Discover), máy chủ đề nghị địa chỉ (Offer), máy khách xin dùng địa chỉ đó (Request), máy chủ xác nhận (Acknowledge). Viết tắt là DORA.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại bốn bước DORA: máy khách phải tìm thấy máy chủ trước, nhận đề nghị rồi mới xin dùng và được xác nhận.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một máy khách có MAC `AA:00:00:00:00:21` xin địa chỉ trong mạng `192.168.50.0/24`. Bốn gói bắt được theo thứ tự thời gian:

```text
Gói  IP nguồn       IP đích            MAC đích
1    0.0.0.0        255.255.255.255    FF:FF:FF:FF:FF:FF
2    192.168.50.1   192.168.50.37      AA:00:00:00:00:21
3    0.0.0.0        255.255.255.255    FF:FF:FF:FF:FF:FF
4    192.168.50.1   192.168.50.37      AA:00:00:00:00:21
```

Gói số 3 là bản tin nào và vì sao nó vẫn dùng IP nguồn `0.0.0.0`?

- A. Discover gửi lại, vì máy khách chưa nhận được Offer nào
- B. Acknowledge, vì máy chủ chưa có địa chỉ riêng
- C. Request, vì máy khách chưa được dùng `192.168.50.37` cho tới khi nhận xác nhận
- D. Offer, vì máy chủ đề nghị địa chỉ bằng broadcast

**Đáp án: C**

**Giải thích:** Gói 3 đứng sau Offer (gói 2) và trước xác nhận (gói 4) nên là Request. Máy khách chỉ dùng địa chỉ được đề nghị sau khi nhận Acknowledge, nên Request vẫn có nguồn `0.0.0.0` và gửi broadcast.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại địa chỉ nguồn, đích của từng bước DORA: Discover và Request đi từ `0.0.0.0` tới broadcast, Offer và Acknowledge đi từ máy chủ tới máy khách.

## Câu 4 (So sánh – COMPARISON)

Hai sự cố xảy ra ở hai văn phòng. Văn phòng X: kho địa chỉ của máy chủ DHCP bị một máy lạ thuê hết bằng hàng trăm MAC giả. Văn phòng Y: một máy lạ tự trả lời Offer, cấp gateway trỏ về chính nó. Hai sự cố khác nhau thế nào?

- A. X là DHCP starvation làm máy mới không có địa chỉ; Y là máy chủ DHCP giả làm máy mới nhận gateway sai
- B. X là máy chủ DHCP giả làm máy mới nhận gateway sai; Y là DHCP starvation làm máy mới không có địa chỉ
- C. X và Y đều là DHCP starvation, chỉ khác số lượng MAC giả được dùng
- D. X và Y đều là máy chủ DHCP giả, chỉ khác thông tin gateway được cấp

**Đáp án: A**

**Giải thích:** DHCP starvation làm cạn kho địa chỉ, máy thật bật lên không được cấp và tự gán `169.254.x.x`. Máy chủ DHCP giả gửi Offer với gateway hay DNS sai để lưu lượng đi qua nó; hai kiểu thường đi cùng nhau.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai kiểu lợi dụng DHCP: làm cạn kho địa chỉ phá điều kiện máy chủ còn địa chỉ, còn máy chủ DHCP giả cấp cấu hình sai.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Kho của máy chủ DHCP là `192.168.50.11` đến `192.168.50.250`. Kỹ thuật viên đặt tay máy in địa chỉ `192.168.50.40` và không tạo giữ chỗ trên máy chủ. Cuối tuần máy in tắt, nhiều máy mới vào mạng. Dự đoán điều gì có thể xảy ra?

- A. Máy chủ tự ghi nhớ `192.168.50.40` của máy in và không bao giờ cấp lại
- B. Máy chủ coi `192.168.50.40` là còn trống, cấp cho máy khác; khi máy in bật lại thì trùng địa chỉ
- C. Máy in tự đổi sang địa chỉ `169.254.x.x` để nhường chỗ cho máy mới
- D. Các máy mới không nhận được địa chỉ nào vì kho đã bị khóa

**Đáp án: B**

**Giải thích:** Máy chủ DHCP chỉ biết các địa chỉ nó đã cho thuê hoặc đã giữ chỗ. Địa chỉ đặt tay nằm trong kho bị coi là trống nên có thể bị cấp cho máy khác. Cách đúng là giữ chỗ theo MAC hoặc đặt tay bằng địa chỉ ngoài kho.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại giữ chỗ theo MAC (reservation): thiết bị cần địa chỉ cố định phải được giữ chỗ trên máy chủ, không đặt tay một địa chỉ nằm trong kho.
