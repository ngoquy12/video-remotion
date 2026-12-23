# Quiz Lesson 03 – Khái niệm và lợi ích của VLAN

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một switch đã chia cổng vào nhiều VLAN. Một frame broadcast đi vào switch. Yếu tố nào quyết định switch gửi frame này ra những cổng nào?

- A. Địa chỉ IP nguồn mà máy gửi đang đặt trên card mạng
- B. VLAN được gán cho cổng mà frame broadcast vừa đi vào
- C. Địa chỉ gateway mặc định đang cấu hình trên máy gửi
- D. Số thứ tự của cổng, cổng số nhỏ được gửi trước tiên

**Đáp án: B**

**Giải thích:** Mỗi VLAN là một broadcast domain. Switch chỉ gửi frame broadcast ra các cổng cùng VLAN với cổng vào; địa chỉ IP hay gateway trên máy không làm thay đổi điều đó.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khái niệm VLAN và broadcast domain: mỗi cổng được gán vào một VLAN, và broadcast chỉ lan trong các cổng cùng VLAN.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Máy A ở VLAN 10 và máy B ở VLAN 20 cùng cắm vào một switch. A gửi dữ liệu cho B. Trình tự nào đúng?

- A. Switch thấy hai máy cùng switch nên chuyển frame thẳng từ cổng của A sang cổng của B
- B. A gửi broadcast ra mọi cổng của switch, B nhận được rồi trả lời trực tiếp cho A
- C. Switch tự đổi frame từ VLAN 10 sang VLAN 20 rồi gửi ra cổng của B
- D. A gửi gói cho gateway VLAN 10, thiết bị tầng 3 định tuyến sang VLAN 20, switch chuyển ra cổng của B

**Đáp án: D**

**Giải thích:** Máy khác VLAN không gửi frame trực tiếp cho nhau. A gửi cho gateway của mình, thiết bị tầng 3 đọc IP đích và chuyển gói sang VLAN 20, rồi switch đưa frame tới cổng của B.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách hai máy khác VLAN liên lạc: switch chỉ chuyển frame trong một VLAN, việc chuyển sang VLAN khác cần định tuyến ở thiết bị tầng 3.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bảng gán cổng vào VLAN của một switch:

```text
Cổng     VLAN
Fa0/1    10
Fa0/2    20
Fa0/3    10
Fa0/4    30
Fa0/5    10
```

Máy ở cổng `Fa0/3` gửi một frame broadcast. Frame được gửi ra những cổng nào?

- A. Fa0/1 và Fa0/5
- B. Fa0/1, Fa0/2, Fa0/4, Fa0/5
- C. Chỉ Fa0/2 và Fa0/4
- D. Không cổng nào

**Đáp án: A**

**Giải thích:** Fa0/3 thuộc VLAN 10. Các cổng VLAN 10 còn lại là Fa0/1 và Fa0/5, nên broadcast chỉ ra hai cổng này; Fa0/2 và Fa0/4 thuộc VLAN khác.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đọc bảng gán cổng: tìm VLAN của cổng vào, rồi chọn các cổng còn lại có cùng VLAN đó.

## Câu 4 (So sánh – COMPARISON)

Một công ty có bốn phòng ban, mỗi phòng cần một LAN riêng. Phương án thứ nhất dùng mỗi phòng một switch; phương án thứ hai dùng một switch đủ cổng, chia bốn VLAN. Hai phương án khác nhau thế nào?

- A. Phương án một có bốn broadcast domain, phương án hai chỉ có một
- B. Phương án hai có bốn broadcast domain, phương án một chỉ có một
- C. Cả hai có bốn broadcast domain, phương án hai cần ít switch hơn
- D. Cả hai có một broadcast domain, phương án một cần ít switch hơn

**Đáp án: C**

**Giải thích:** Mỗi switch riêng là một broadcast domain, và mỗi VLAN cũng là một broadcast domain, nên cả hai đều có bốn. Phương án VLAN dùng một switch, tiết kiệm thiết bị và dây.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại lợi ích của VLAN: tách broadcast domain như dùng switch riêng nhưng trên cùng một thiết bị, nên tiết kiệm chi phí.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Sau khi chia VLAN cho các phòng ban, một kỹ thuật viên ghi vào báo cáo: "Máy ở hai VLAN khác nhau sẽ không bao giờ liên lạc được với nhau". Nhận định nào đúng về câu này?

- A. Đúng, vì VLAN chặn mọi gói tin giữa các phòng ban ở mọi tầng
- B. Chưa đúng, vì máy khác VLAN vẫn liên lạc được khi đi qua thiết bị tầng 3 định tuyến
- C. Đúng, vì mỗi VLAN dùng một mạng IP riêng nên không thể có đường đi
- D. Chưa đúng, vì switch tự chuyển frame giữa các VLAN khi bảng MAC đã đủ

**Đáp án: B**

**Giải thích:** VLAN tách các máy ở tầng 2: không có frame trực tiếp giữa hai VLAN. Khi có thiết bị tầng 3 giữ gateway của các VLAN, gói được định tuyến từ VLAN này sang VLAN kia.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quan hệ giữa VLAN và định tuyến: VLAN tách broadcast domain, còn liên lạc giữa các VLAN do thiết bị tầng 3 đảm nhận.
