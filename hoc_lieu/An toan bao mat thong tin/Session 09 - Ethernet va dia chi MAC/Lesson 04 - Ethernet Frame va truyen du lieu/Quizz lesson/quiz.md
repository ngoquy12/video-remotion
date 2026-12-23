# Quiz Lesson 04 – Ethernet Frame và truyền dữ liệu

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên vẽ lại Ethernet frame để giải thích cho nhóm hỗ trợ. Thứ tự các trường từ đầu tới cuối frame (không tính preamble và SFD) là gì?

- A. MAC nguồn, MAC đích, Type, Data, FCS
- B. MAC đích, MAC nguồn, FCS, Data, Type
- C. MAC đích, MAC nguồn, Type, Data, FCS
- D. Type, MAC đích, MAC nguồn, FCS, Data

**Đáp án: C**

**Giải thích:** Frame mở đầu bằng MAC đích (6 byte), MAC nguồn (6 byte), Type (2 byte), rồi Data (46-1500 byte) và kết thúc bằng FCS (4 byte) để bên nhận kiểm tra lỗi sau khi nhận hết frame.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cấu trúc Ethernet frame: header gồm MAC đích, MAC nguồn, Type; trailer là FCS nằm cuối cùng.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một switch nhận đủ một frame từ máy tính. Nó dùng trường FCS theo trình tự nào?

- A. Tính lại giá trị kiểm tra từ frame nhận được, so với FCS; khác nhau thì hủy frame
- B. Đọc FCS để biết cổng ra, rồi chuyển frame ra cổng đó
- C. Sửa các bit sai theo FCS, rồi chuyển frame đã sửa ra cổng đích
- D. Gửi FCS về máy nguồn, chờ máy nguồn xác nhận rồi mới chuyển frame

**Đáp án: A**

**Giải thích:** Máy gửi ghi vào FCS giá trị tính từ nội dung frame. Bên nhận tính lại và so sánh; không khớp nghĩa là frame đã sai trên đường truyền và bị hủy. Ethernet không sửa lỗi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của FCS: chỉ để phát hiện lỗi bằng cách tính lại và so sánh, không chứa cổng ra và không dùng để sửa bit.

## Câu 3 (Đọc kết quả – CODE_TRACE)

14 byte đầu của một frame bắt được, viết ở hệ 16:

```text
FF FF FF FF FF FF 3C 52 82 1A 7F 09 08 06
```

Frame này được gửi tới đâu và phần Data thuộc giao thức nào?

- A. Tới máy có MAC `3C:52:82:1A:7F:09`, Data là IPv4
- B. Tới một nhóm multicast, Data là IPv6
- C. Tới máy có MAC `3C:52:82:1A:7F:09`, Data là ARP
- D. Tới mọi máy trong LAN, Data là ARP

**Đáp án: D**

**Giải thích:** 6 byte đầu là MAC đích `FF:FF:FF:FF:FF:FF`, tức broadcast. 6 byte tiếp là MAC nguồn `3C:52:82:1A:7F:09`. 2 byte cuối là Type `0x0806`, tức ARP.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vị trí các trường: 6 byte MAC đích, 6 byte MAC nguồn, 2 byte Type; nhớ các giá trị Type `0x0800` IPv4, `0x0806` ARP, `0x86DD` IPv6.

## Câu 4 (So sánh – COMPARISON)

Hai frame trong cùng một LAN có MAC đích lần lượt là `01:00:5E:01:01:0A` và `FF:FF:FF:FF:FF:FF`. Phạm vi máy nhận của hai frame khác nhau thế nào?

- A. Frame đầu tới mọi máy, frame sau chỉ tới các máy trong một nhóm
- B. Frame đầu tới các máy trong một nhóm, frame sau tới mọi máy
- C. Cả hai frame đều chỉ tới đúng một card mạng
- D. Cả hai frame đều tới mọi máy vì đều là địa chỉ đặc biệt

**Đáp án: B**

**Giải thích:** MAC bắt đầu bằng `01:00:5E` là multicast của IPv4, chỉ các card tham gia nhóm nhận. `FF:FF:FF:FF:FF:FF` (48 bit toàn 1) là broadcast, mọi máy trong LAN đều nhận.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ba loại MAC đích: unicast tới một card, multicast tới một nhóm, broadcast tới mọi máy trong LAN.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một frame có Data dài 1500 byte. Kỹ thuật viên cộng 8 byte preamble và SFD vào kích thước, được 1526 byte, rồi dự đoán switch sẽ hủy frame vì vượt 1518 byte. Điều gì thực sự xảy ra?

- A. Frame bị hủy, vì mọi byte truyền trên cáp đều tính vào kích thước frame
- B. Frame bị hủy, vì Data lớn nhất của Ethernet chỉ là 1492 byte
- C. Frame hợp lệ, vì preamble và SFD không tính vào frame, frame dài 1518 byte
- D. Frame hợp lệ, vì switch không kiểm tra kích thước frame

**Đáp án: C**

**Giải thích:** Kích thước frame tính từ MAC đích tới hết FCS: 6 + 6 + 2 + 1500 + 4 = 1518 byte, đúng giới hạn trên. Preamble và SFD chỉ là chuỗi bit báo hiệu, không thuộc frame.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách tính kích thước Ethernet frame: chỉ gồm MAC đích, MAC nguồn, Type, Data và FCS, hợp lệ trong khoảng 64 đến 1518 byte.
