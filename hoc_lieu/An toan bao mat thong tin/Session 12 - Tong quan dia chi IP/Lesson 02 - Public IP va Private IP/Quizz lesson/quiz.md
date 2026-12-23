# Quiz Lesson 02 – Public IP và Private IP

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một quản trị viên cần chọn một địa chỉ thuộc dải riêng theo RFC 1918 cho máy trong mạng nội bộ. Địa chỉ nào phù hợp?

- A. `172.32.1.1`, vì mọi địa chỉ bắt đầu bằng 172 đều riêng
- B. `10.255.0.1`, vì nằm trong dải `10.0.0.0/8`
- C. `192.169.1.1`, vì gần với dải `192.168.0.0/16`
- D. `11.0.0.1`, vì octet đầu chỉ hơn dải 10 một đơn vị

**Đáp án: B**

**Giải thích:** Ba dải RFC 1918 là `10.0.0.0/8`, `172.16.0.0/12` (172.16 tới 172.31) và `192.168.0.0/16`. `10.255.0.1` có octet đầu 10 nên thuộc dải `/8`; các địa chỉ còn lại đều nằm ngoài ba dải.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ranh giới chính xác của ba dải địa chỉ riêng RFC 1918, đặc biệt dải 172.16 tới 172.31.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Laptop `192.168.5.20` trong một công ty mở website `198.51.100.7`. Router của công ty chạy NAT, địa chỉ công cộng `203.0.113.9`. Trình tự nào đúng?

- A. Laptop gửi thẳng ra Internet với nguồn `192.168.5.20`; website trả lời về `192.168.5.20`
- B. Router đổi đích `198.51.100.7` thành `203.0.113.9`; website trả lời về laptop
- C. Laptop tự đổi nguồn thành `203.0.113.9`; router chuyển gói ra Internet nguyên vẹn
- D. Router đổi nguồn thành `203.0.113.9`; website trả lời `203.0.113.9`; router đổi đích về `192.168.5.20`

**Đáp án: D**

**Giải thích:** Địa chỉ riêng không đi trên Internet nên router thay nguồn bằng địa chỉ công cộng và ghi phiên. Trả lời tới địa chỉ công cộng, router tra bảng chuyển đổi rồi đổi đích về máy bên trong.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của NAT giữa miền địa chỉ riêng và miền địa chỉ công cộng, theo cả chiều đi và chiều về.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một đoạn mã kiểm từng địa chỉ có thuộc ba dải RFC 1918 hay không (bằng phép `in`) và in:

```text
172.31.255.255 True
172.32.0.1 False
192.168.0.1 True
100.64.0.1 False
```

Theo kết quả này, những địa chỉ nào là private IP theo RFC 1918?

- A. `172.31.255.255` và `192.168.0.1`
- B. `172.31.255.255` và `172.32.0.1`
- C. `172.32.0.1` và `100.64.0.1`
- D. Cả bốn địa chỉ đều là private IP

**Đáp án: A**

**Giải thích:** Dòng có `True` là địa chỉ nằm trong một trong ba dải. `172.31.255.255` là địa chỉ cuối của `172.16.0.0/12`; `172.32.0.1` đã ra ngoài dải đó; `100.64.0.1` không thuộc dải RFC 1918 nào.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đọc kết quả kiểm dải RFC 1918: `True` nghĩa là địa chỉ nằm trong ít nhất một dải riêng.

## Câu 4 (So sánh – COMPARISON)

So sánh private IP và public IP. Nhận định nào đúng?

- A. Private IP do ISP cấp và duy nhất toàn cầu; public IP mỗi nơi tự đặt
- B. Cả hai đều được định tuyến trên Internet, chỉ khác tốc độ truyền
- C. Private IP mỗi nơi tự dùng, trùng được giữa các mạng; public IP được định tuyến trên Internet và mỗi địa chỉ chỉ một nơi dùng
- D. Public IP chỉ dùng trong mạng nội bộ; private IP dùng để truy cập Internet

**Đáp án: C**

**Giải thích:** Địa chỉ RFC 1918 không được định tuyến trên Internet nên mọi tổ chức dùng lại được. Địa chỉ công cộng do ISP cấp, đi trên Internet nên không được trùng.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khác biệt giữa địa chỉ riêng và địa chỉ công cộng: phạm vi sử dụng, khả năng trùng lặp và cách có địa chỉ.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một kỹ thuật viên ghi trong báo cáo: "Router đã chạy NAT nên mạng nội bộ không cần tường lửa." Nhận định nào đúng?

- A. Đúng, vì NAT chặn mọi gói từ Internet trong mọi cấu hình
- B. Chưa đúng, vì NAT chỉ đổi địa chỉ; lọc lưu lượng là việc của tường lửa
- C. Đúng, vì địa chỉ riêng không bao giờ nhận được gói nào từ Internet
- D. Chưa đúng, vì NAT làm lộ địa chỉ riêng của mọi máy ra Internet

**Đáp án: B**

**Giải thích:** Gói lạ từ Internet thường không có dòng chuyển đổi nên không vào được LAN, nhưng đó là hệ quả phụ, không phải chính sách lọc. Máy bên trong vẫn nhận được trả lời của các phiên tự mở, và NAT có thể được cấu hình để chuyển gói vào trong.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của NAT: NAT chuyển đổi địa chỉ giữa hai miền, không thay thế tường lửa trong việc lọc lưu lượng.
