# Quiz Lesson 01 – Yêu cầu thiết kế mạng LAN doanh nghiệp

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một công ty cho máy của phòng Nhân sự, phòng Kho và Wi-Fi khách cùng nối vào các switch nối tiếp nhau, không cấu hình gì thêm, nên mọi máy chung một LAN. Kiểu thiết kế này được gọi là gì?

- A. Mạng phân đoạn theo phòng ban, mỗi nhóm một dải địa chỉ
- B. Mạng có định tuyến, mọi gói tin đều đi qua router
- C. Mạng phẳng, mọi thiết bị nằm chung một LAN duy nhất
- D. Mạng WAN, nối nhiều chi nhánh ở xa với nhau

**Đáp án: C**

**Giải thích:** Mạng phẳng (flat network) là thiết kế mọi máy chung một LAN. Nối thêm switch không cấu hình gì đặc biệt chỉ làm LAN rộng ra, không tách thành nhiều LAN.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khái niệm mạng phẳng: mọi cổng switch không cấu hình đặc biệt thuộc cùng một LAN, dù nối thêm bao nhiêu switch.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một kỹ sư được giao thiết kế lại LAN cho văn phòng có bốn phòng ban. Trình tự làm việc nào hợp lý nhất?

- A. Hỏi số phòng ban, số máy, dịch vụ dùng chung, khách; rồi mới chọn kích thước mạng con
- B. Chọn sẵn mạng /24 cho mỗi phòng, rồi hỏi số máy để kiểm tra lại sau
- C. Mua switch cho từng phòng trước, rồi mới hỏi phòng nào có khách vào mạng
- D. Đặt mọi máy chung một LAN trước, rồi tách dần khi người dùng phàn nàn

**Đáp án: A**

**Giải thích:** Thu thập yêu cầu đi trước: số phòng ban quyết định số LAN, số máy quyết định prefix, dịch vụ dùng chung và khách quyết định LAN máy chủ và LAN khách.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại bốn nhóm thông tin cần thu thập trước khi thiết kế LAN và mỗi nhóm quyết định điều gì.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bảng yêu cầu thu thập được ở một công ty:

```text
Nhóm            Số máy
Nhân sự         12
Kinh doanh      50
Kho             3
Máy chủ         5
Khách           có, tối đa 8 thiết bị
```

Theo nguyên tắc mỗi phòng ban ít nhất một LAN, máy chủ và khách cũng tách riêng, công ty cần tối thiểu bao nhiêu LAN?

- A. 2 LAN, một cho nhân viên và một cho khách
- B. 3 LAN, vì phòng Kho quá ít máy nên gộp vào Nhân sự
- C. 4 LAN, vì máy chủ dùng chung LAN với Kinh doanh
- D. 5 LAN, gồm ba phòng ban, máy chủ và khách

**Đáp án: D**

**Giải thích:** Ba phòng ban (Nhân sự, Kinh doanh, Kho) mỗi phòng một LAN dù ít máy, cộng LAN máy chủ và LAN khách là 5.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại nguyên tắc tối thiểu: số máy không quyết định có tách LAN hay không; máy chủ và khách cũng có LAN riêng.

## Câu 4 (So sánh – COMPARISON)

Một máy khách muốn kết nối tới máy của phòng Kế toán. So sánh mạng phẳng với thiết kế mỗi nhóm một LAN, khác biệt về bảo mật là gì?

- A. Mạng phẳng buộc kết nối qua router, thiết kế tách LAN cho đi thẳng qua switch
- B. Mạng phẳng cho đi thẳng qua switch, thiết kế tách LAN buộc kết nối đi qua router
- C. Cả hai thiết kế đều buộc kết nối đi qua router nên mức bảo mật như nhau
- D. Cả hai thiết kế đều cho đi thẳng qua switch nên tách LAN không thay đổi gì

**Đáp án: B**

**Giải thích:** Cùng LAN thì hai máy liên lạc trực tiếp qua switch. Khác LAN thì kết nối phải đi qua router, nơi có thể đặt chính sách cho phép hay chặn.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại lý do bảo mật của việc tách LAN: router là điểm nối các LAN và là nơi đặt kiểm soát.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Phòng Kỹ thuật có 120 máy tính, 4 máy in và 2 điện thoại IP. Kỹ sư chỉ đếm máy tính, cộng gateway được 121 nên chọn prefix /25 (126 host). Điều gì xảy ra khi lắp đủ thiết bị?

- A. Đủ chỗ, vì máy in và điện thoại IP không cần địa chỉ IP
- B. Đủ chỗ, vì /25 có 128 host dùng được cho thiết bị
- C. Thiếu chỗ, vì cần 127 địa chỉ mà /25 chỉ có 126 host
- D. Thiếu chỗ, vì gateway phải dùng địa chỉ mạng của /25

**Đáp án: C**

**Giải thích:** 120 máy tính, 4 máy in, 2 điện thoại IP và gateway cần 127 địa chỉ, vượt 126 host của /25. Phải đếm đủ thiết bị rồi chọn /24.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đếm số máy khi thu thập yêu cầu: tính cả máy in, camera, điện thoại IP và một địa chỉ cho gateway.
