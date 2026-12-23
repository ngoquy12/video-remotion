# Quiz Lesson 01 – Tổng quan Ethernet Switch

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một switch Cisco Catalyst 2960 có 24 cổng FastEthernet và 2 cổng uplink. Tên cổng `Gi0/2` trên switch này chỉ cổng nào?

- A. Cổng FastEthernet số 2, tốc độ 100 Mbps, ở khối cổng 0
- B. Cổng uplink Gigabit Ethernet số 2, tốc độ 1000 Mbps
- C. Cổng FastEthernet số 0, tốc độ 100 Mbps, ở khối cổng 2
- D. Cổng uplink Gigabit Ethernet số 0, nằm ở khối cổng 2

**Đáp án: B**

**Giải thích:** Gi là viết tắt của Gigabit Ethernet (1000 Mbps). Trong `Gi0/2`, số 0 là khối cổng và số 2 là số thứ tự cổng; trên Catalyst 2960 đây là cổng uplink thứ hai.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đọc tên cổng Cisco IOS: chữ viết tắt cho biết loại cổng và tốc độ, số trước dấu gạch chéo là khối cổng, số sau là số thứ tự cổng.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Bảng MAC của một switch đã ghi MAC của máy X ở cổng `Fa0/9`. Máy Y ở cổng `Fa0/3` gửi frame cho máy X; MAC của Y chưa có trong bảng. Switch xử lý frame này theo trình tự nào?

- A. Ghi MAC của X ở cổng `Fa0/3`, rồi gửi frame ra mọi cổng trừ `Fa0/3`
- B. Gửi frame ra cổng `Fa0/9`, rồi chờ X trả lời mới ghi MAC của Y
- C. Gửi frame ra mọi cổng trừ `Fa0/3`, rồi ghi MAC của X ở cổng `Fa0/9`
- D. Ghi MAC của Y ở cổng `Fa0/3`, rồi gửi frame chỉ ra cổng `Fa0/9`

**Đáp án: D**

**Giải thích:** Switch học MAC nguồn trước: ghi MAC của Y cùng cổng vào `Fa0/3`. Sau đó tra MAC đích của X, thấy ở `Fa0/9` nên chỉ gửi frame ra cổng đó.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai việc học và chuyển: học dùng MAC nguồn và cổng vào, chuyển dùng MAC đích tra trong bảng MAC.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một switch có bảng MAC như sau:

```text
Địa chỉ MAC          Cổng
AA:00:00:00:00:31    Gi0/1
AA:00:00:00:00:32    Gi0/1
AA:00:00:00:00:09    Fa0/9
```

Một frame đi vào cổng `Gi0/1`, có MAC nguồn `AA:00:00:00:00:31` và MAC đích `AA:00:00:00:00:32`. Switch gửi frame này ra đâu?

- A. Không gửi ra cổng nào, vì MAC đích nằm ở chính cổng vào
- B. Gửi ngược ra cổng `Gi0/1`, vì MAC đích nằm ở cổng đó
- C. Gửi ra cổng `Fa0/9`, vì đó là cổng duy nhất khác `Gi0/1`
- D. Gửi ra mọi cổng trừ `Gi0/1`, vì có hai MAC cùng một cổng

**Đáp án: A**

**Giải thích:** MAC đích `AA:00:00:00:00:32` ghi ở `Gi0/1`, trùng cổng frame vừa đi vào. Switch lọc frame: không gửi ra cổng nào.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại việc lọc (filtering): khi MAC đích nằm ở chính cổng frame vừa đi vào, switch không gửi frame đi.

## Câu 4 (So sánh – COMPARISON)

Trên switch Catalyst 2960, cổng FastEthernet và cổng uplink khác nhau thế nào về tốc độ và cách dùng?

- A. FastEthernet 1000 Mbps cho switch khác; uplink 100 Mbps cho máy tính
- B. Cả hai đều 100 Mbps; uplink chỉ khác ở chỗ đặt gần router
- C. FastEthernet 100 Mbps cho thiết bị đầu cuối; uplink 1000 Mbps cho đường gom
- D. Cả hai đều 1000 Mbps; uplink chỉ khác ở chỗ có tên bắt đầu bằng Gi

**Đáp án: C**

**Giải thích:** Cổng FastEthernet chạy 100 Mbps, đủ cho một máy tính hay máy in. Cổng uplink Gigabit Ethernet chạy 1000 Mbps, dùng cho đường nối gom lưu lượng nhiều máy như nối sang switch khác.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai loại cổng của Catalyst 2960: tốc độ của từng loại và loại thiết bị nên cắm vào mỗi loại.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Kỹ thuật viên vừa cắm một máy in mới vào cổng `Fa0/15` của switch. Máy in đã bật nhưng chưa gửi frame nào. Anh ta nói bảng MAC chắc chắn đã có MAC của máy in ở `Fa0/15`. Dự đoán nào đúng?

- A. Đúng, vì switch đọc MAC của máy in ngay khi cáp được cắm vào
- B. Sai, vì bảng chưa có dòng của máy in cho tới khi máy in gửi frame đầu tiên
- C. Đúng, vì máy in là thiết bị đầu cuối nên được ghi vào bảng trước
- D. Sai, vì switch không bao giờ ghi MAC của máy in vào bảng MAC

**Đáp án: B**

**Giải thích:** Switch học từ MAC nguồn của frame đi vào. Máy in chưa gửi frame nào thì switch chưa có gì để học, nên bảng chưa có dòng của máy in.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại việc học của switch: bảng MAC chỉ có thêm dòng khi một frame mang MAC nguồn đó đi vào switch.
