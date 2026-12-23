# Quiz Lesson 01 – Giao thức mạng và bộ giao thức

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ sư vẽ sơ đồ truy cập web: HTTP ở trên cùng, rồi TCP, rồi IP, dưới cùng là Ethernet, mỗi giao thức một tầng. Thuật ngữ nào gọi đúng cách sắp xếp này?

- A. Bảng định tuyến (routing table) của router
- B. Bộ xếp chồng giao thức (protocol stack)
- C. Môi trường truyền dẫn (media) của mạng
- D. Miền xung đột (collision domain) của switch

**Đáp án: B**

**Giải thích:** Protocol stack là cách sắp các giao thức của một bộ giao thức thành tầng, tầng trên giao dữ liệu cho tầng dưới xử lý tiếp. Bảng định tuyến, môi trường truyền dẫn và collision domain là những khái niệm khác.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khái niệm bộ giao thức (protocol suite) và protocol stack: nhiều giao thức phối hợp, xếp thành các tầng.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Trình duyệt trên một máy tính gửi yêu cầu mở trang web tới máy chủ qua cáp mạng. Trên máy gửi, dữ liệu lần lượt được các giao thức xử lý theo thứ tự nào?

- A. Ethernet, IP, TCP, rồi tới HTTP
- B. IP, HTTP, Ethernet, rồi tới TCP
- C. TCP, HTTP, IP, rồi tới Ethernet
- D. HTTP, TCP, IP, rồi tới Ethernet

**Đáp án: D**

**Giải thích:** Bên gửi xử lý từ tầng trên xuống: HTTP tạo yêu cầu, TCP lo giao tới đúng chương trình, IP ghi địa chỉ máy, Ethernet đưa dữ liệu ra cáp. Bên nhận đi theo chiều ngược lại, từ dưới lên.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại chiều xử lý trong protocol stack: máy gửi đi từ tầng ứng dụng xuống tầng truy cập mạng.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một máy tính gửi yêu cầu web. Kỹ thuật viên ghi lại bốn thông tin được thêm vào trong quá trình gửi:

```text
Dòng 1: yêu cầu trang danh sách sản phẩm
Dòng 2: cổng nguồn 50500, cổng đích 443
Dòng 3: địa chỉ nguồn 10.0.0.5, địa chỉ đích 10.0.0.9
Dòng 4: truyền tín hiệu qua cáp tới switch
```

Dòng nào thuộc phần việc của giao thức IP?

- A. Dòng 1
- B. Dòng 2
- C. Dòng 3
- D. Dòng 4

**Đáp án: C**

**Giải thích:** IP ghi địa chỉ nguồn và đích để dữ liệu tới đúng máy. Dòng 1 là việc của HTTP, dòng 2 (số cổng) là việc của TCP, dòng 4 là việc của Ethernet.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại việc của từng giao thức: HTTP lo nội dung, TCP lo cổng của chương trình, IP lo địa chỉ máy, Ethernet lo đường truyền.

## Câu 4 (So sánh – COMPARISON)

Khi một nhân viên mở trang web nội bộ, cả HTTP và TCP cùng tham gia. Điểm khác nhau đúng giữa việc của hai giao thức này là gì?

- A. HTTP quy định nội dung yêu cầu và trả lời trang web; TCP chuyển dữ liệu giữa hai chương trình và gửi lại phần bị mất
- B. HTTP chuyển dữ liệu giữa hai chương trình qua số cổng; TCP quy định nội dung yêu cầu và trả lời trang web
- C. HTTP ghi địa chỉ nguồn và đích của hai máy; TCP đưa tín hiệu qua cáp tới thiết bị kế tiếp trong mạng
- D. HTTP đưa tín hiệu qua cáp tới thiết bị kế tiếp; TCP ghi địa chỉ nguồn và đích để dữ liệu tới đúng máy

**Đáp án: A**

**Giải thích:** HTTP là giao thức ứng dụng, lo việc hỏi và trả trang web. TCP ở tầng vận chuyển, lo giao dữ liệu tới đúng chương trình qua số cổng, đúng thứ tự và gửi lại phần bị mất.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của HTTP (nội dung trang web) và TCP (chuyển dữ liệu giữa hai chương trình) trong một lần truy cập web.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Cáp, switch và địa chỉ IP giữa hai máy đều tốt. Một chương trình tự viết gửi dữ liệu tới cổng 80 của web server (cổng HTTP) nhưng không theo quy định của HTTP. Kết quả nhiều khả năng là gì?

- A. Server vẫn trả trang web vì kênh truyền giữa hai máy đang tốt
- B. Server không hiểu yêu cầu nên không trả được trang web như mong muốn
- C. Switch tự chuyển dữ liệu sang đúng dạng HTTP trước khi tới server
- D. Router đổi số cổng 80 thành cổng khác để server đọc được dữ liệu

**Đáp án: B**

**Giải thích:** Giao thức là bộ quy ước chung; một bên không theo quy ước thì bên kia không hiểu dữ liệu nhận về, dù kênh truyền vẫn tốt. Switch và router không sửa nội dung để hợp với HTTP.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khái niệm giao thức: truyền thông chỉ thành công khi hai bên cùng tuân theo một quy ước, kênh tốt là chưa đủ.
