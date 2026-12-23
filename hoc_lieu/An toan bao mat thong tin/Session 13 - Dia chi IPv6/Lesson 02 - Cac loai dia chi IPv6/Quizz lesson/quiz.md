# Quiz Lesson 02 – Các loại địa chỉ IPv6

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên xem danh sách địa chỉ IPv6 trên một máy chủ. Địa chỉ nào là địa chỉ unicast link-local?

- A. `ff02::1`
- B. `fe80::5`
- C. `2001:db8:20::5`
- D. `ff02::2`

**Đáp án: B**

**Giải thích:** Link-local thuộc dải `fe80::/10`. `ff02::1` và `ff02::2` là multicast, còn `2001:db8:20::5` là địa chỉ unicast toàn cầu (dải dành cho tài liệu).

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách nhận loại địa chỉ IPv6: `fe80::/10` là link-local, `ff` ở đầu là multicast, GUA dùng để định tuyến ra ngoài.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một laptop dùng SLAAC với EUI-64 vừa nối vào mạng. Trình tự nào đúng để laptop có địa chỉ GUA?

- A. Gửi RA tới router, nhận RS chứa prefix, ghép prefix với địa chỉ MAC 48 bit
- B. Xin máy chủ DHCPv6 cấp địa chỉ, rồi gửi RS để báo router địa chỉ vừa nhận
- C. Gửi RS tới `ff02::1`, nhận địa chỉ GUA đầy đủ do router chọn sẵn
- D. Tạo link-local, gửi RS, nhận RA có prefix, tạo interface ID từ MAC rồi ghép

**Đáp án: D**

**Giải thích:** Máy tự tạo link-local để nói chuyện trên link, gửi RS tìm router, nhận RA có prefix /64, tạo 64 bit sau theo EUI-64 rồi ghép thành GUA. RS do máy gửi, RA do router gửi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quá trình SLAAC: RS từ máy, RA từ router mang prefix, máy tự tạo interface ID.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một card mạng có MAC `02:11:22:33:44:55`. Interface ID tạo theo EUI-64 (viết rút gọn) là gì?

- A. `11:22ff:fe33:4455`
- B. `211:22ff:fe33:4455`
- C. `11:2233:fffe:4455`
- D. `611:22ff:fe33:4455`

**Đáp án: A**

**Giải thích:** Chèn `ff:fe` vào giữa được `02:11:22:ff:fe:33:44:55`. Byte đầu `02` = `0000 0010`, đảo bit thứ 7 từ trái thành `0000 0000` = `00`, nên được `0011:22ff:fe33:4455`, rút gọn `11:22ff:fe33:4455`.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại EUI-64: chèn `ff:fe` đúng giữa hai nửa 24 bit của MAC và đảo bit thứ 7 tính từ trái của byte đầu.

## Câu 4 (So sánh – COMPARISON)

Một công ty cân nhắc giữa SLAAC + DHCPv6 không trạng thái và DHCPv6 có trạng thái. Khác biệt chính giữa hai cách là gì?

- A. Cách không trạng thái cấp DNS, cách có trạng thái không cấp DNS cho máy
- B. Cách không trạng thái cần máy chủ DHCPv6 cấp địa chỉ, cách có trạng thái thì không
- C. Cách không trạng thái để máy tự tạo địa chỉ, cách có trạng thái do máy chủ cấp và ghi nhận
- D. Cách không trạng thái chỉ tạo link-local, cách có trạng thái mới tạo được GUA

**Đáp án: C**

**Giải thích:** Cả hai đều cho máy thông tin DNS từ DHCPv6. Khác ở địa chỉ: không trạng thái thì máy tự tạo, không ai ghi nhận; có trạng thái thì máy chủ cấp, cho thuê có thời hạn và biết máy nào giữ địa chỉ nào.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ba cách lấy GUA: ai tạo địa chỉ, DNS lấy từ đâu, có máy chủ theo dõi địa chỉ hay không.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Quản trị viên gửi cho chi nhánh ở thành phố khác địa chỉ `fe80::10` của máy chủ để họ truy cập qua mạng diện rộng của công ty. Điều gì sẽ xảy ra?

- A. Truy cập được, vì mọi địa chỉ unicast đều định tuyến được qua router
- B. Không truy cập được, vì router không chuyển gói có địa chỉ link-local ra khỏi link
- C. Truy cập được, vì `fe80::10` là địa chỉ multicast gửi tới mọi máy chủ
- D. Không truy cập được, vì `fe80::10` thiếu nhóm nên không phải địa chỉ hợp lệ

**Đáp án: B**

**Giải thích:** Địa chỉ `fe80::/10` chỉ có nghĩa trên một link, router không chuyển ra ngoài. Muốn truy cập từ mạng khác phải dùng GUA của máy chủ.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại phạm vi của địa chỉ link-local so với GUA: link-local chỉ dùng trên link nối trực tiếp.
