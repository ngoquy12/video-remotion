# Quiz Lesson 01 – Tổng quan bảo mật theo từng tầng OSI

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một ứng dụng web nội bộ do lập trình viên của công ty viết có lỗi trong mã nguồn, khiến người dùng nhập dữ liệu sai vẫn được chấp nhận. Điểm yếu này thuộc tầng OSI nào?

- A. Tầng 1, Physical
- B. Tầng 3, Network
- C. Tầng 7, Application
- D. Tầng 2, Data Link

**Đáp án: C**

**Giải thích:** Ứng dụng do lập trình viên viết nằm ở tầng 7. Lỗi trong mã nguồn là điểm yếu của tầng ứng dụng, biện pháp là kiểm thử và vá lỗi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách xếp điểm yếu theo tầng OSI: lỗi của phần mềm ứng dụng thuộc tầng Application.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Máy chủ của một công ty đặt trong tủ rack khóa, tủ nằm trong phòng máy chủ có cửa khóa và camera. Một người lạ muốn chạm tới máy chủ sẽ gặp các lớp bảo vệ theo trình tự nào?

- A. Cửa phòng khóa có camera ghi hình, rồi tủ rack khóa, rồi mới tới máy chủ
- B. Tủ rack khóa trước, rồi cửa phòng khóa, vì tủ là lớp ngoài cùng
- C. Máy chủ trước, rồi tủ rack, vì máy chủ tự khóa khi có người lạ
- D. Chỉ một lớp là cửa phòng, vì tủ rack không được tính là lớp bảo vệ

**Đáp án: A**

**Giải thích:** Cửa phòng là lớp ngoài, tủ rack là lớp trong. Mỗi lớp khóa bắt người lạ tốn thêm thời gian, camera tăng khả năng bị phát hiện.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại bảo mật vật lý nhiều lớp: phòng máy chủ có khóa bọc ngoài, tủ rack khóa bên trong, mỗi lớp làm chậm kẻ xấu.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Kết quả rà soát phòng máy chủ của một văn phòng:

```text
Hạng mục                  Hiện trạng
Cửa phòng máy chủ         có khóa
Tủ rack                   không khóa
Camera                    có
Người giữ chìa khóa       quản trị hệ thống
```

Theo khuyến nghị về số lớp cửa, kết luận nào đúng?

- A. Hai lớp, đạt khuyến nghị vì camera được tính là một lớp cửa
- B. Không lớp nào, chưa đạt cả mức tối thiểu
- C. Hai lớp, đạt khuyến nghị vì có người giữ chìa khóa riêng
- D. Một lớp, đạt mức tối thiểu nhưng chưa đạt khuyến nghị hai lớp

**Đáp án: D**

**Giải thích:** Chỉ cửa phòng có khóa nên có một lớp cửa, đạt mức tối thiểu. Khuyến nghị là hai lớp trở lên; khóa thêm tủ rack sẽ đạt.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại yêu cầu về lớp cửa cho phòng máy chủ: ít nhất một lớp, khuyến nghị hai lớp; camera và người giữ chìa khóa là biện pháp khác, không phải lớp cửa.

## Câu 4 (So sánh – COMPARISON)

Kỹ thuật viên đang đặt mật khẩu cho phần mềm khởi động trên bo mạch chủ của máy tính văn phòng. Nhận định nào đúng về BIOS và UEFI?

- A. UEFI là tính năng mã hóa ổ đĩa, BIOS là mật khẩu đăng nhập hệ điều hành
- B. UEFI là bản kế nhiệm, nâng cao hơn BIOS; cả hai là phần mềm khởi động trên bo mạch chủ
- C. BIOS ra đời sau và nâng cao hơn UEFI; cả hai nằm trong hệ điều hành Windows
- D. UEFI chỉ có trên máy chủ, còn BIOS chỉ có trên laptop và máy để bàn

**Đáp án: B**

**Giải thích:** BIOS và UEFI đều là phần mềm khởi động trên bo mạch chủ; UEFI là bản kế nhiệm, nâng cao hơn BIOS. Mật khẩu BIOS/UEFI chặn người lạ đổi thiết lập khởi động.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của BIOS và UEFI: phần mềm khởi động trên bo mạch chủ, khác với mật khẩu hệ điều hành và mã hóa ổ đĩa.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Giám đốc một công ty cho rằng đã bật TLS 1.3 cho mọi trang web nội bộ nên không cần quy định về cài phần mềm, và mọi nhân viên đều có quyền quản trị máy. Một nhân viên tự tải phần mềm lạ về cài. Dự đoán nào đúng?

- A. Phần mềm không cài được, vì TLS 1.3 chặn mọi phần mềm chưa được ký
- B. Phần mềm cài được nhưng không chạy, vì TLS 1.3 mã hóa ổ đĩa của máy
- C. Phần mềm cài được và chạy với quyền quản trị; TLS không chặn được rủi ro này
- D. Phần mềm tự bị gỡ, vì TLS 1.3 kiểm tra mọi tệp tải từ trang web nội bộ

**Đáp án: C**

**Giải thích:** TLS mã hóa dữ liệu trên đường truyền, không kiểm soát việc cài phần mềm. Cần chính sách cấm tự cài phần mềm khi chưa qua IT và phân quyền tối thiểu.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại chính sách người dùng: cấm tự cài phần mềm, phân quyền tối thiểu, và nhận thức của lãnh đạo về rủi ro ngoài phạm vi của TLS.
