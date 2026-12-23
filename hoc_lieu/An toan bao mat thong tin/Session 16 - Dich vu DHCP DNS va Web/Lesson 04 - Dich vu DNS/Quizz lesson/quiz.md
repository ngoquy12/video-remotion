# Quiz Lesson 04 – Dịch vụ DNS

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một công ty dùng FQDN `mail.congty.vn.` cho máy chủ thư. Trong tên này, phần nào là tên miền cấp cao (TLD)?

- A. Nhãn `mail`, vì đứng đầu tiên trong tên
- B. Nhãn `vn`, vì đứng ngay bên trái dấu chấm cuối
- C. Phần `congty.vn`, vì là tên miền công ty đăng ký
- D. Dấu chấm cuối, vì là cấp cao nhất của cây

**Đáp án: B**

**Giải thích:** Tên miền đọc từ phải sang trái: dấu chấm cuối là gốc, nhãn ngay bên trái gốc là TLD (`vn`), tiếp theo là tên miền `congty.vn`, rồi tên con `mail`.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại các cấp của tên miền: gốc, TLD, tên miền, tên con, đọc theo chiều từ phải sang trái.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Bộ nhớ đệm của resolver đang trống. Một máy khách hỏi địa chỉ của `shop.congty.example`. Resolver lần lượt hỏi những máy chủ nào?

- A. Máy chủ có thẩm quyền, rồi máy chủ TLD, rồi máy chủ gốc
- B. Máy chủ TLD, rồi máy chủ gốc, rồi máy chủ có thẩm quyền
- C. Chỉ máy chủ gốc, vì máy chủ gốc trả thẳng địa chỉ IP
- D. Máy chủ gốc, rồi máy chủ TLD, rồi máy chủ có thẩm quyền

**Đáp án: D**

**Giải thích:** Máy chủ gốc chỉ cho biết máy chủ TLD, máy chủ TLD chỉ cho biết máy chủ có thẩm quyền của tên miền, và chỉ máy chủ có thẩm quyền trả bản ghi cần tìm.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quá trình phân giải khi bộ nhớ đệm trống: resolver hỏi từ cấp cao xuống cấp thấp, mỗi cấp chỉ đường cho cấp tiếp theo.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một nhân viên tra tên và nhận kết quả sau (minh họa):

```text
> nslookup shop.congty.example
Server:  dns.congty.example
Address:  192.0.2.53

Non-authoritative answer:
Name:    shop.congty.example
Address:  198.51.100.7
```

Nhận định nào đúng về kết quả này?

- A. `198.51.100.7` là bản ghi A của tên được hỏi, do resolver `192.0.2.53` chuyển lại
- B. `192.0.2.53` là địa chỉ của `shop.congty.example`, còn dòng sau là địa chỉ dự phòng
- C. Kết quả sai, vì dòng `Non-authoritative answer` báo tra tên thất bại
- D. `198.51.100.7` là bản ghi AAAA, vì nằm sau dòng `Name`

**Đáp án: A**

**Giải thích:** Hai dòng đầu là máy chủ DNS đã trả lời. `Name` và `Address` phía sau là kết quả: một địa chỉ IPv4, tức bản ghi A. `Non-authoritative answer` chỉ cho biết kết quả do resolver chuyển lại, không phải lỗi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đọc kết quả `nslookup`: phần đầu là máy chủ DNS trả lời, phần sau là bản ghi của tên được hỏi.

## Câu 4 (So sánh – COMPARISON)

Máy chủ web của một công ty có cả địa chỉ IPv4 và IPv6. Hai bản ghi A và AAAA của tên miền này khác nhau thế nào?

- A. Bản ghi A dùng cho mạng nội bộ, bản ghi AAAA dùng cho Internet
- B. Bản ghi A trả tên miền, bản ghi AAAA trả địa chỉ IP
- C. Bản ghi A trả địa chỉ IPv4, bản ghi AAAA trả địa chỉ IPv6
- D. Bản ghi A do máy chủ gốc giữ, bản ghi AAAA do máy chủ TLD giữ

**Đáp án: C**

**Giải thích:** Cả hai đều ánh xạ tên miền sang địa chỉ IP và cùng nằm trên máy chủ có thẩm quyền; A cho địa chỉ IPv4 32 bit, AAAA cho địa chỉ IPv6 128 bit.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai loại bản ghi địa chỉ: A ứng với IPv4, AAAA ứng với IPv6, đều do máy chủ có thẩm quyền của tên miền giữ.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Quản trị viên đổi bản ghi A của trang công ty sang máy chủ mới. TTL của bản ghi cũ là 7200 giây. Ba mươi phút sau, nhiều máy vẫn vào máy chủ cũ, một đồng nghiệp kết luận máy chủ có thẩm quyền chưa lưu bản ghi mới. Nhận định nào đúng?

- A. Đúng, vì máy chủ có thẩm quyền cần đúng 7200 giây để lưu bản ghi mới
- B. Chưa đúng, vì resolver và máy khách còn giữ bản ghi cũ trong bộ nhớ đệm tới hai giờ
- C. Đúng, vì bản ghi mới phải được máy chủ gốc duyệt trước khi có hiệu lực
- D. Chưa đúng, vì các máy đó đang hỏi thẳng máy chủ TLD thay vì resolver

**Đáp án: B**

**Giải thích:** Kết quả cũ được phép nằm trong bộ nhớ đệm tới hết TTL (7200 giây là hai giờ). Sau 30 phút, resolver vẫn trả bản ghi cũ dù máy chủ có thẩm quyền đã có bản ghi mới.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của TTL và bộ nhớ đệm DNS: kết quả cũ được dùng tới hết TTL mà không hỏi lại máy chủ có thẩm quyền.
