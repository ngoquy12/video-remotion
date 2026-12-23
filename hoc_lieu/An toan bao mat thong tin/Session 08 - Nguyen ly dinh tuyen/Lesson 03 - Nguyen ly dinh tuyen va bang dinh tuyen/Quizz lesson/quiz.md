# Quiz Lesson 03 – Nguyên lý định tuyến và bảng định tuyến

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một router Cisco in bảng định tuyến bằng `show ip route` và có dòng `C 172.16.5.0/24 is directly connected, GigabitEthernet0/1`. Ký hiệu C ở đầu dòng cho biết điều gì?

- A. Tuyến do quản trị viên gõ tay để tới một mạng ở xa
- B. Chính địa chỉ của cổng GigabitEthernet0/1, ghi dạng /32
- C. Mạng gắn với một cổng đang bật của chính router đó
- D. Tuyến dự phòng chỉ dùng khi cổng GigabitEthernet0/1 hỏng

**Đáp án: C**

**Giải thích:** C (connected) là mạng nối thẳng vào một cổng đang bật của router. Địa chỉ của chính cổng là dòng L với /32, còn tuyến gõ tay là dòng S.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ý nghĩa các ký hiệu trong `show ip route`: C là mạng kết nối với cổng đang bật, L là địa chỉ của cổng.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một router nhận được một gói tin ở cổng g0/1. Trình tự nào mô tả đúng hành vi đọc bảng định tuyến của router?

- A. Đọc IP đích, so với dải của từng tuyến, có tuyến khớp thì chuyển ra cổng của tuyến, không có thì hủy
- B. Đọc IP nguồn, tìm cổng đã nhận gói, rồi gửi gói ngược lại đúng cổng đó cho chắc chắn
- C. Gửi gói ra mọi cổng còn lại, chờ cổng nào nhận được trả lời thì ghi tuyến đó vào bảng
- D. Đọc IP đích, nếu không có tuyến khớp thì giữ gói trong bộ nhớ cho tới khi có tuyến

**Đáp án: A**

**Giải thích:** Router chuyển gói dựa trên IP đích: so IP đích với các tuyến trong bảng định tuyến. Có tuyến khớp thì chuyển tiếp (forwarding) ra cổng ghi trong tuyến, không có thì hủy (drop).

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hành vi đọc của router: tra bảng theo IP đích, chỉ có hai kết quả là chuyển tiếp hoặc hủy.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bảng định tuyến của một router có ba dòng C (kết quả minh họa theo định dạng Cisco IOS):

```text
C        192.168.4.0/22 is directly connected, GigabitEthernet0/1
C        192.168.8.0/25 is directly connected, GigabitEthernet0/2
C        192.168.8.128/30 is directly connected, GigabitEthernet0/0
```

Router nhận một gói có IP đích `192.168.7.20`. Gói được xử lý thế nào?

- A. Bị hủy, vì không có dòng nào bắt đầu bằng `192.168.7`
- B. Ra cổng GigabitEthernet0/2, vì tuyến `/25` có nhiều host nhất
- C. Ra cổng GigabitEthernet0/0, vì đó là cổng WAN đi ra ngoài
- D. Ra cổng GigabitEthernet0/1, vì `192.168.4.0/22` có dải tới `192.168.7.255`

**Đáp án: D**

**Giải thích:** Mạng `192.168.4.0/22` gồm các địa chỉ từ `192.168.4.0` đến `192.168.7.255`, chứa `192.168.7.20`. Router chuyển gói ra cổng ghi trên dòng đó.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách so khớp: tính dải địa chỉ của mạng theo prefix rồi xem IP đích có nằm trong dải đó không.

## Câu 4 (So sánh – COMPARISON)

Một router đã được lưu cấu hình đầy đủ. Phòng máy mất điện rồi có điện lại. Bảng định tuyến và cấu hình đã lưu khác nhau thế nào qua lần mất điện này?

- A. Cả hai đều còn nguyên, router chạy tiếp như chưa có gì xảy ra
- B. Bảng định tuyến bị xóa vì nằm trên RAM; cấu hình đã lưu còn và được dùng để xây lại bảng
- C. Cấu hình đã lưu bị xóa vì nằm trên RAM; bảng định tuyến còn và được dùng để dựng lại cấu hình
- D. Cả hai đều bị xóa, quản trị viên phải gõ lại toàn bộ từ đầu

**Đáp án: B**

**Giải thích:** Bảng định tuyến nằm trên RAM nên mất điện thì mất. Cấu hình đã lưu không mất; khi khởi động lại, router đọc cấu hình và các cổng đang hoạt động để viết lại bảng.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hành vi viết của router: bảng định tuyến nằm trên RAM và được xây lại sau mỗi lần khởi động.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Bảng định tuyến của một router có tuyến `10.1.1.64/26` ra cổng g0/2 và không có tuyến nào khác chứa địa chỉ `10.1.1.x`. Một kỹ thuật viên dự đoán gói tới `10.1.1.20` sẽ ra g0/2 vì "cùng ba octet đầu". Kết quả thật là gì?

- A. Gói bị hủy, vì dải của `10.1.1.64/26` chỉ từ `10.1.1.64` đến `10.1.1.127`
- B. Gói ra g0/2, vì router chỉ so ba octet đầu của địa chỉ
- C. Gói ra mọi cổng còn lại, vì router chưa biết đích nằm ở đâu
- D. Gói được giữ trong bộ đệm cho tới khi có tuyến khớp

**Đáp án: A**

**Giải thích:** Mạng `10.1.1.64/26` có dải `10.1.1.64` đến `10.1.1.127`, không chứa `10.1.1.20`. Không còn tuyến nào khớp nên router hủy gói.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách router so khớp: so IP đích với cả dải của mạng do prefix xác định, không so vài octet đầu.
