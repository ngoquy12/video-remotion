# Quiz Lesson 04 – Thiết kế mạng có định tuyến và bảo mật

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một công ty đã chia mạng thành VLAN Bán hàng và VLAN Nhân sự trên cùng một switch tầng 2. Nhân viên Bán hàng cần mở phần mềm chấm công đặt ở VLAN Nhân sự. Thành phần nào phải có để gói đi được giữa hai VLAN?

- A. Thêm một switch tầng 2 nối song song với switch hiện tại
- B. Đặt cùng một địa chỉ gateway cho mọi máy của hai VLAN
- C. Một thiết bị tầng 3 như router, switch tầng 3 hoặc firewall thế hệ mới
- D. Một Access Point phát Wi-Fi chung cho cả hai phòng ban

**Đáp án: C**

**Giải thích:** Switch tầng 2 chỉ chuyển frame trong một VLAN. Muốn sang VLAN khác, gói phải được định tuyến bởi thiết bị tầng 3 giữ gateway của các VLAN.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại định tuyến giữa các VLAN: việc chuyển gói sang VLAN khác là việc của thiết bị tầng 3, không phải switch tầng 2.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Gateway của VLAN khách `192.168.99.0/24` có hai luật xét từ trên xuống: luật 1 chặn tới mạng nội bộ `10.0.0.0/8`, luật 2 cho phép mọi đích khác. Một máy khách gửi gói tới `10.1.2.3`. Trình tự xử lý nào đúng?

- A. Máy gửi gói cho gateway; thiết bị tầng 3 so luật 1, thấy khớp nên chặn và dừng xét
- B. Máy gửi gói cho gateway; thiết bị tầng 3 so cả hai luật rồi chọn luật cho phép
- C. Switch thấy đích nội bộ nên chặn frame trước khi gói tới gateway
- D. Máy gửi frame thẳng tới `10.1.2.3` vì đích là mạng nội bộ của công ty

**Đáp án: A**

**Giải thích:** Đích nằm ngoài mạng khách nên máy gửi cho gateway. Thiết bị tầng 3 xét từ trên xuống, `10.1.2.3` thuộc `10.0.0.0/8` nên khớp luật 1, gói bị chặn và luật 2 không được xét.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách áp chính sách ở gateway: gói khác mạng đi qua thiết bị tầng 3, luật được xét từ trên xuống và dừng ở luật khớp đầu tiên.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Chính sách cho VLAN khách viết bằng chữ:

```text
Luật  Hành động  Nguồn              Đích
1     Chặn       192.168.99.0/24    10.0.0.0/8
2     Cho phép   192.168.99.0/24    mọi đích khác
```

Máy khách `192.168.99.15` gửi ba gói tới `10.0.5.20`, `10.200.1.1` và `203.0.113.80`. Gói nào được cho qua?

- A. Cả ba gói, vì luật 2 cho phép mọi đích
- B. Gói tới `10.0.5.20` và `203.0.113.80`
- C. Chỉ gói tới `10.200.1.1`
- D. Chỉ gói tới `203.0.113.80`

**Đáp án: D**

**Giải thích:** `10.0.5.20` và `10.200.1.1` đều nằm trong `10.0.0.0/8` nên khớp luật 1 và bị chặn. `203.0.113.80` không khớp luật 1, khớp luật 2 nên được cho qua.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đọc bảng luật: kiểm tra đích có nằm trong mạng của luật 1 không trước, chỉ khi không khớp mới xét luật 2.

## Câu 4 (So sánh – COMPARISON)

Công ty cân nhắc lắp IDS hoặc IPS để theo dõi lưu lượng vào máy chủ. Điểm khác nhau chính giữa hai hệ thống là gì?

- A. IDS mã hóa lưu lượng, còn IPS tạo kênh riêng qua Internet
- B. IDS phát hiện và cảnh báo, còn IPS phát hiện và chặn luôn luồng nghi ngờ
- C. IDS chặn luồng nghi ngờ, còn IPS chỉ ghi nhật ký để xem lại
- D. IDS chạy trên switch tầng 2, còn IPS chạy trên máy tính của nhân viên

**Đáp án: B**

**Giải thích:** IDS (Intrusion Detection System) phát hiện dấu hiệu xâm nhập và cảnh báo. IPS (Intrusion Prevention System) vừa phát hiện vừa chặn luồng đó.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của IDS và IPS: cả hai cùng phát hiện xâm nhập, khác nhau ở chỗ có chặn hay chỉ cảnh báo.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Cuộc gọi video với khách hàng hay bị giật khi nhân viên tải tệp lớn. Một kỹ thuật viên đề xuất: "Chỉ cần mua switch mới nhanh hơn là đã có QoS". Nhận định nào đúng?

- A. Đúng, vì QoS là tên gọi khác của băng thông lớn
- B. Đúng, vì QoS chỉ có trên các switch đời mới nhất
- C. Chưa đúng, vì QoS chủ yếu là thiết kế chính sách ưu tiên và cấu hình, ví dụ ưu tiên cuộc gọi hơn tải tệp
- D. Chưa đúng, vì QoS là một lớp bảo mật giống firewall

**Đáp án: C**

**Giải thích:** QoS (Quality of Service) ưu tiên lưu lượng quan trọng khi đường truyền đông. Việc này chủ yếu do thiết kế chính sách và cấu hình trên thiết bị, không tự có khi thay phần cứng.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại tiêu chí QoS của mạng đáng tin cậy: QoS là ưu tiên lưu lượng quan trọng, đạt được chủ yếu bằng chính sách và cấu hình.
