# Quiz Lesson 03 – Dual Stack, Tunnel và NAT64

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên đã gán `ipv6 address 2001:db8:ab::1/64` cho cổng g0/0 của router Cisco nhưng router chưa chuyển tiếp gói IPv6 và chưa gửi RA. Lệnh nào ở chế độ cấu hình chung bật tính năng này?

- A. `ipv6 enable routing-all`
- B. `ipv6 unicast-routing`
- C. `ip routing ipv6 unicast`
- D. `ipv6 address autoconfig`

**Đáp án: B**

**Giải thích:** `ipv6 unicast-routing` gõ ở cấu hình chung, cho router chuyển tiếp gói IPv6 và gửi RA để máy trong LAN tự lấy địa chỉ. Tính năng này mặc định tắt.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại các lệnh cấu hình IPv6 trên router Cisco: lệnh bật chuyển tiếp IPv6 cho cả router khác với lệnh gán địa chỉ cho từng cổng.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Hai chi nhánh dùng IPv6 nối nhau qua một đường WAN chỉ hỗ trợ IPv4, có tunnel giữa router A và router B. Một gói IPv6 đi từ chi nhánh A sang chi nhánh B theo trình tự nào?

- A. Router A dịch header IPv6 thành IPv4; WAN chuyển gói; router B dịch lại header IPv4 thành IPv6
- B. Router A gửi thẳng gói IPv6; WAN đọc header IPv6; router B chuyển tiếp gói như cũ
- C. Router A bỏ header IPv6; WAN đọc header IPv4; router B tạo lại header IPv6 mới
- D. Router A bọc gói IPv6 trong header IPv4; WAN đọc header IPv4; router B bóc lớp IPv4 ra

**Đáp án: D**

**Giải thích:** Tunnel thêm header IPv4 bên ngoài nguyên gói IPv6. Các thiết bị trên WAN chỉ đọc header IPv4; router đầu ra bóc lớp này, gói IPv6 gốc đi tiếp nguyên vẹn.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cơ chế tunnel: gói IPv6 được bọc rồi bóc, không bị dịch hay tạo lại; dịch header là việc của NAT64.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một router in kết quả sau (minh họa theo định dạng Cisco IOS):

```text
Router#show ipv6 interface g0/1
GigabitEthernet0/1 is up, line protocol is up
  IPv6 is enabled, link-local address is FE80::1
  Global unicast address(es):
    2001:DB8:AB::1, subnet is 2001:DB8:AB::/64
```

Một PC trong LAN này để chế độ tự động, interface ID là `201:64ff:fe72:936e`. PC có GUA và default gateway nào?

- A. GUA `2001:db8:ab:0:201:64ff:fe72:936e`, gateway `fe80::1`
- B. GUA `2001:db8:ab:0:201:64ff:fe72:936e`, gateway `2001:db8:ab::`
- C. GUA `fe80::201:64ff:fe72:936e`, gateway `2001:db8:ab::1`
- D. GUA `2001:db8:ab::1:201:64ff:fe72`, gateway `fe80::1`

**Đáp án: A**

**Giải thích:** PC ghép prefix `2001:db8:ab::/64` với interface ID để có GUA, và lấy link-local `fe80::1` của router (địa chỉ gửi RA) làm gateway.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách PC tự lấy địa chỉ từ RA: 64 bit đầu là prefix của router, 64 bit sau là interface ID, gateway là link-local của router.

## Câu 4 (So sánh – COMPARISON)

Công ty X cho mọi máy chạy dual stack; công ty Y cho máy chỉ có IPv6 và đặt một thiết bị NAT64 để truy cập các máy chủ chỉ có IPv4. Điểm khác nhau chính giữa hai cách là gì?

- A. Dual stack bọc gói IPv6 trong IPv4, còn NAT64 gửi song song cả hai phiên bản
- B. Dual stack cần máy đích có IPv6, còn NAT64 cần máy gửi có cả IPv4 và IPv6
- C. Dual stack giữ nguyên phiên bản của gói, còn NAT64 thay header từ phiên bản này sang phiên bản kia
- D. Dual stack chỉ dùng trên router, còn NAT64 chỉ dùng trên máy tính người dùng

**Đáp án: C**

**Giải thích:** Với dual stack, máy có cả hai địa chỉ và gửi bằng đúng phiên bản của đích, gói không bị đổi. NAT64 nhận gói IPv6, thay bằng header IPv4 và ghi nhớ ánh xạ để dịch ngược.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ba cách IPv4 và IPv6 cùng tồn tại: chạy song song (dual stack), bọc gói (tunnel), dịch header (NAT64).

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một quản trị viên bật dual stack cho mạng văn phòng, chỉ viết luật chặn truy cập từ Internet cho IPv4 vì cho rằng IPv6 có IPsec nên đã an toàn hơn. Nhận định nào đúng?

- A. Đúng, vì mọi gói IPv6 đều được IPsec mã hóa sẵn
- B. Chưa đúng, vì hỗ trợ IPsec không có nghĩa đã bật; luồng IPv6 vẫn đi qua khi không có luật lọc riêng
- C. Đúng, vì luật lọc IPv4 tự áp dụng cho cả gói IPv6
- D. Chưa đúng, vì IPv6 không hỗ trợ IPsec nên kém an toàn hơn IPv4

**Đáp án: B**

**Giải thích:** IPv6 được thiết kế có hỗ trợ IPsec, nhưng mức an toàn phụ thuộc cấu hình và vận hành. Dual stack là hai luồng song song, luật cho IPv4 không áp lên IPv6.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại dual stack và bảo mật IPv6: mỗi phiên bản cần luật lọc riêng, và IPsec chỉ bảo vệ khi được cấu hình.
