# Quiz Lesson 03 – Cấu trúc địa chỉ MAC

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Kỹ thuật viên chép địa chỉ MAC của bốn card mạng vào sổ thiết bị. Chuỗi nào là một địa chỉ MAC viết đúng?

- A. `3C-52-82-1A-7F`
- B. `3C:52:82:1A:7G:09`
- C. `3C.52.82.1A.7F.09.11`
- D. `3C-52-82-1A-7F-09`

**Đáp án: D**

**Giải thích:** Địa chỉ MAC dài 48 bit, viết thành 12 chữ số hệ 16 chia 6 cặp. `3C-52-82-1A-7F-09` đủ 12 chữ số hợp lệ; các chuỗi kia thiếu cặp, thừa cặp hoặc chứa chữ G không thuộc hệ 16.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cấu trúc địa chỉ MAC: đúng 48 bit, tức 12 chữ số hệ 16 (0-9, A-F), thường viết thành 6 cặp ngăn bằng dấu hai chấm hoặc gạch ngang.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Cần biết card mạng của một máy Windows do hãng nào sản xuất. Trình tự nào đúng?

- A. Chạy `ipconfig /all`, đọc Physical Address, lấy 6 chữ số đầu, tra danh sách OUI
- B. Chạy `ipconfig /all`, đọc IPv4 Address, lấy octet đầu, tra danh sách OUI
- C. Chạy `ipconfig /all`, đọc Physical Address, lấy 6 chữ số cuối, tra danh sách OUI
- D. Chạy `ipconfig`, đọc Default Gateway, lấy địa chỉ router, tra danh sách OUI

**Đáp án: A**

**Giải thích:** Địa chỉ MAC nằm ở dòng Physical Address của `ipconfig /all`. OUI là 24 bit đầu, tức 6 chữ số hệ 16 đầu, cho biết hãng sản xuất card.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai nửa của địa chỉ MAC: nửa đầu là OUI định danh hãng, nửa sau do hãng gán; OUI không liên quan đến địa chỉ IP.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Kết quả rút gọn của `ipconfig /all` trên một máy:

```text
Ethernet adapter Ethernet:
   Physical Address. . . . . . . . . : 00-00-0C-9A-BC-DE
   IPv4 Address. . . . . . . . . . . : 192.168.30.15(Preferred)
```

Phần do hãng sản xuất tự gán cho riêng card này là gì?

- A. `00-00-0C`
- B. `0C-9A-BC`
- C. `9A-BC-DE`
- D. `192.168.30.15`

**Đáp án: C**

**Giải thích:** 24 bit sau của địa chỉ MAC, tức 6 chữ số cuối `9A-BC-DE`, là phần hãng gán. `00-00-0C` là OUI (một OUI của Cisco); `192.168.30.15` là địa chỉ IPv4, không thuộc địa chỉ MAC.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách tách địa chỉ MAC: 3 byte đầu là OUI, 3 byte sau là phần hãng gán.

## Câu 4 (So sánh – COMPARISON)

Một công ty đang nối trụ sở với một chi nhánh bằng một đường point-to-point, nay muốn nối thêm ba chi nhánh nữa về trụ sở. Điểm khác nhau chính giữa giữ point-to-point và chuyển sang hub and spoke là gì?

- A. Point-to-point nối được nhiều điểm hơn, hub and spoke chỉ nối hai điểm
- B. Point-to-point chỉ nối hai điểm, hub and spoke mở rộng được nhưng phụ thuộc trung tâm
- C. Point-to-point cần nhiều đường nhất, hub and spoke cần đường giữa mọi cặp điểm
- D. Point-to-point phụ thuộc trung tâm, hub and spoke không có điểm yếu nào

**Đáp án: B**

**Giải thích:** Point-to-point là một đường riêng giữa hai điểm, không mở rộng được. Hub and spoke nối trung tâm tới từng chi nhánh: thêm chi nhánh chỉ cần thêm một đường, nhưng trung tâm hỏng thì các chi nhánh mất liên lạc với nhau.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại các topology WAN: point-to-point nối hai điểm, hub and spoke nối các chi nhánh qua trung tâm, full mesh nối mọi cặp điểm.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một laptop nối Wi-Fi ở hai văn phòng khác nhau, mỗi nơi ghi nhận một địa chỉ MAC khác nhau cho cùng card Wi-Fi. Kỹ thuật viên kết luận card đã hỏng. Nhận định nào đúng?

- A. Đúng, vì địa chỉ MAC luôn cố định và không phần mềm nào thay được
- B. Đúng, vì mỗi lần đổi mạng hãng sản xuất phải gán lại OUI mới
- C. Chưa đúng, vì địa chỉ MAC thay đổi theo địa chỉ IP được cấp ở mỗi mạng
- D. Chưa đúng, vì hệ điều hành có thể dùng địa chỉ MAC ngẫu nhiên khi vào Wi-Fi

**Đáp án: D**

**Giải thích:** Địa chỉ MAC chỉ duy nhất về lý thuyết: hệ điều hành có thể dùng địa chỉ khác địa chỉ ghi trên card, ví dụ địa chỉ ngẫu nhiên cho từng mạng Wi-Fi. Địa chỉ MAC không phụ thuộc địa chỉ IP.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại tính duy nhất của địa chỉ MAC: nó gắn với card khi sản xuất, nhưng hệ điều hành có thể dùng một địa chỉ khác, nên MAC thấy trên mạng không phải bằng chứng tuyệt đối.
