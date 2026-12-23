# Quiz Lesson 03 – Các dải địa chỉ đặc biệt

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên đọc header IPv4 của gói bắt được và cần tìm trường dài 8 bit, bị giảm đi 1 mỗi khi gói qua một router. Đó là trường nào?

- A. IHL, độ dài header tính theo đơn vị 4 byte
- B. TTL, số lần gói còn được router chuyển tiếp
- C. Total Length, độ dài cả gói tính bằng byte
- D. Version, phiên bản của giao thức IP

**Đáp án: B**

**Giải thích:** TTL (Time to Live) dài 8 bit; mỗi router giảm TTL đi 1 trước khi chuyển tiếp. IHL và Version dài 4 bit, Total Length dài 16 bit và không đổi khi qua router.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại các trường của header IPv4: trường dùng làm bộ đếm hop là TTL, dài 8 bit.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một router nhận gói có TTL bằng 1. Địa chỉ đích của gói nằm ở mạng khác, router có tuyến khớp và cần chuyển tiếp gói đi tiếp. Router xử lý gói này thế nào?

- A. Chuyển tiếp gói với TTL giữ nguyên bằng 1
- B. Đặt lại TTL thành 255 rồi chuyển tiếp gói
- C. Chuyển tiếp gói với TTL bằng 0 cho router kế tiếp
- D. Giảm TTL về 0, hủy gói và không chuyển tiếp

**Đáp án: D**

**Giải thích:** Trước khi chuyển tiếp, router giảm TTL đi 1. TTL về 0 nên router hủy gói; nhờ vậy gói không thể đi vòng mãi trong mạng.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách router xử lý TTL: giảm 1 trước khi chuyển tiếp, về 0 thì hủy gói.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bốn byte đầu của một header IPv4, viết ở hệ 16:

```text
45 00 05 DC
```

Byte 1 chứa Version và IHL, byte 3-4 là Total Length. Header và phần dữ liệu sau header dài bao nhiêu byte?

- A. Header 20 byte, phần sau header 1480 byte
- B. Header 45 byte, phần sau header 1455 byte
- C. Header 5 byte, phần sau header 1495 byte
- D. Header 20 byte, phần sau header 1500 byte

**Đáp án: A**

**Giải thích:** Byte 45 cho IHL = 5, tức header 5 × 4 = 20 byte. Total Length 0x05DC = 1500 byte là độ dài cả gói, nên phần sau header là 1500 - 20 = 1480 byte.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đọc IHL (nhân 4 để ra byte) và Total Length (độ dài cả gói, đã gồm header).

## Câu 4 (So sánh – COMPARISON)

Trong tài liệu mạng của một công ty có hai cách viết `0.0.0.0/8` và `0.0.0.0/0`. Hai cách viết này khác nhau thế nào?

- A. Cả hai đều chỉ tuyến mặc định, chỉ khác cách ghi prefix
- B. `0.0.0.0/8` là tuyến mặc định, `0.0.0.0/0` là dải loopback
- C. `0.0.0.0/8` là dải "mạng này", `0.0.0.0/0` khớp mọi địa chỉ IPv4
- D. `0.0.0.0/0` là dải dự trữ, `0.0.0.0/8` khớp mọi địa chỉ IPv4

**Đáp án: C**

**Giải thích:** `0.0.0.0/8` là dải đặc biệt mang nghĩa "mạng này", không xác định. Prefix 0 không cố định bit nào nên `0.0.0.0/0` khớp toàn bộ 2^32 địa chỉ, dùng để viết tuyến mặc định.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ý nghĩa của prefix length: /8 cố định 8 bit đầu, /0 không cố định bit nào nên khớp mọi địa chỉ.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một máy tính mất kết nối mạng. Kỹ thuật viên rút cáp mạng ra, chạy `ping 127.0.0.1` và thấy có trả lời. Kết luận nào đúng?

- A. Cáp mạng tốt, vì gói ping đã đi qua cáp và quay về
- B. Chồng giao thức TCP/IP trên máy đang chạy, chưa biết gì về cáp
- C. Card mạng tốt, vì loopback đi qua card mạng rồi quay về
- D. Gateway đang hoạt động, vì 127.0.0.1 là địa chỉ của router

**Đáp án: B**

**Giải thích:** Gói tới địa chỉ loopback không rời khỏi máy, nên vẫn có trả lời khi đã rút cáp. Kết quả chỉ cho biết chồng TCP/IP của máy chạy; muốn kiểm tra đường ra ngoài phải ping gateway.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại địa chỉ loopback 127.0.0.0/8: gói không đi qua card mạng hay cáp.
