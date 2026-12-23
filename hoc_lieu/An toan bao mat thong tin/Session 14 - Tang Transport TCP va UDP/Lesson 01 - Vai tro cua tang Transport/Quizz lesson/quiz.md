# Quiz Lesson 01 – Vai trò của tầng Transport

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Ở máy gửi, tầng Transport nhận data của ứng dụng và tạo ra segment. Segment gồm những phần nào?

- A. Header IP đặt trước data và trailer đặt sau data
- B. Header tầng 4 đặt trước data của ứng dụng
- C. Header tầng 2, header IP và data của ứng dụng
- D. Data của ứng dụng cùng trailer tầng 4 đặt phía sau

**Đáp án: B**

**Giải thích:** Tầng 4 chỉ thêm header của mình vào trước data; kết quả là segment. Header IP do tầng 3 thêm sau đó, còn trailer chỉ có ở tầng 2.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại đóng gói ở tầng 4: mỗi tầng chỉ thêm phần của mình, tầng 4 thêm header tầng 4 vào data để thành segment.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một máy chủ web nhận frame chứa yêu cầu từ trình duyệt. Trình tự nào mô tả đúng quá trình tháo gói cho tới khi phần mềm web nhận dữ liệu?

- A. Tầng 4 bỏ header, rồi tầng 3 bỏ header IP, rồi tầng 2 bỏ header và trailer
- B. Tầng 3 bỏ header IP trước, rồi tầng 2 kiểm tra MAC, rồi tầng 4 chọn ứng dụng
- C. Tầng 2 giao frame thẳng cho phần mềm web, phần mềm tự bỏ mọi header
- D. Tầng 2 bỏ header và trailer, tầng 3 bỏ header IP, tầng 4 đọc header chọn ứng dụng rồi bỏ header

**Đáp án: D**

**Giải thích:** Tháo gói đi từ dưới lên: tầng 2 giao packet, tầng 3 giao segment, tầng 4 đọc header để biết ứng dụng nhận rồi giao data.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại thứ tự tháo gói: dữ liệu đi từ tầng thấp lên tầng cao, tầng 4 là tầng cuối cùng trước khi data tới ứng dụng.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một công cụ bắt gói hiển thị các phần của một bản tin như sau:

```text
Ethernet II   MAC nguồn 00:1B:2C:00:00:30, MAC đích 00:1B:2C:00:00:80
IPv4          IP nguồn 192.0.2.30, IP đích 192.0.2.80
TCP           cổng nguồn 50214, cổng đích 443
Dữ liệu       yêu cầu HTTPS
```

Dòng nào cho máy 192.0.2.80 biết phải giao dữ liệu cho chương trình nào?

- A. Dòng TCP, vì header tầng 4 ghi cổng của chương trình nhận
- B. Dòng IPv4, vì IP đích chỉ ra chương trình nhận
- C. Dòng Ethernet II, vì MAC đích chỉ ra chương trình nhận
- D. Dòng Dữ liệu, vì máy nhận đọc nội dung để đoán chương trình

**Đáp án: A**

**Giải thích:** MAC đích và IP đích đưa bản tin tới đúng máy. Dòng TCP là header tầng 4; cổng đích 443 cho máy nhận biết giao data cho dịch vụ HTTPS.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của từng header: tầng 2 tới đúng card mạng, tầng 3 tới đúng máy, tầng 4 tới đúng ứng dụng.

## Câu 4 (So sánh – COMPARISON)

Một máy tính có một địa chỉ IP nhưng cùng lúc chạy trình duyệt, phần mềm email và ứng dụng họp trực tuyến. Vai trò của địa chỉ IP và header tầng 4 khác nhau thế nào?

- A. IP chọn ứng dụng nhận, header tầng 4 chọn đường đi giữa các mạng
- B. IP và header tầng 4 cùng chọn ứng dụng, chỉ khác nhau về độ dài
- C. IP đưa bản tin tới đúng máy, header tầng 4 đưa data tới đúng ứng dụng
- D. IP chỉ dùng trong LAN, header tầng 4 chỉ dùng khi ra Internet

**Đáp án: C**

**Giải thích:** Một IP dùng chung cho mọi ứng dụng trên máy nên không phân biệt được ứng dụng. Header tầng 4 mang số hiệu ứng dụng để máy nhận phân kênh.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ghép kênh và phân kênh: nhiều ứng dụng dùng chung một IP, tầng 4 là nơi tách luồng của từng ứng dụng.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một bản tin TCP đi qua một router nội bộ chỉ định tuyến, không bật NAT hay lọc theo cổng. Một kỹ thuật viên dự đoán: vì MAC đổi khi qua router nên header tầng 4 cũng được router viết lại. Kết quả thực tế là gì?

- A. Router viết lại cả header tầng 4 và header IP cho đoạn mạng mới
- B. Router đóng frame mới, header tầng 4 đi qua nguyên vẹn
- C. Router bỏ header tầng 4 vì đó là thông tin chỉ cần trong LAN
- D. Router đổi cổng đích trong header tầng 4 theo bảng định tuyến

**Đáp án: B**

**Giải thích:** Router chỉ thay frame tầng 2 và đọc IP đích để chọn đường. Header tầng 4 nằm trong segment, do hai máy đầu cuối viết và đọc, nên không bị đổi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại tính đầu cuối tới đầu cuối của tầng 4: thiết bị trung gian chỉ định tuyến không sửa header tầng 4.
