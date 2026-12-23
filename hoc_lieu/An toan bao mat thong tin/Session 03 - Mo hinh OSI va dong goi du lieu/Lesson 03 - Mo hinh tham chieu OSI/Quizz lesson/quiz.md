# Quiz Lesson 03 – Mô hình tham chiếu OSI

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên vẽ sơ đồ bảy tầng OSI cho buổi đào tạo nhân viên mới, tầng 7 ở trên cùng. Thứ tự nào đúng từ tầng 7 xuống tầng 1?

- A. Application, Presentation, Session, Transport, Network, Data Link, Physical
- B. Application, Session, Presentation, Network, Transport, Data Link, Physical
- C. Application, Presentation, Session, Network, Transport, Physical, Data Link
- D. Presentation, Application, Session, Transport, Data Link, Network, Physical

**Đáp án: A**

**Giải thích:** Từ trên xuống: 7 Application, 6 Presentation, 5 Session, 4 Transport, 3 Network, 2 Data Link, 1 Physical.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại thứ tự bảy tầng OSI: ba tầng trên là ứng dụng, trình bày, phiên; tiếp theo là Transport, Network; dưới cùng là Data Link và Physical.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một máy ở mạng `192.168.10.x` gửi dữ liệu tới một máy ở mạng `192.168.20.x` của chi nhánh khác. Ở tầng Network, việc xử lý diễn ra thế nào?

- A. Switch tầng 2 đọc địa chỉ MAC đích rồi tự tìm đường sang mạng kia
- B. Tầng Transport chọn cổng đích rồi chuyển dữ liệu thẳng sang mạng kia
- C. Tầng Physical đổi tín hiệu điện sang ánh sáng để vượt qua mạng kia
- D. Dựa vào địa chỉ IP đích, dữ liệu được đưa tới router để tìm đường sang mạng kia

**Đáp án: D**

**Giải thích:** Tầng 3 định danh máy bằng địa chỉ IP và tìm đường (routing) giữa các mạng. Thiết bị làm việc này là router hoặc switch tầng 3.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò tầng Network: địa chỉ IP và định tuyến giữa các mạng là việc của tầng 3, không phải của tầng 2, tầng 4 hay tầng 1.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một kỹ thuật viên ghi lại thông tin từng tầng của một bản tin như sau:

```text
Tầng 7: HTTP, yêu cầu trang /tours
Tầng 4: TCP, cổng nguồn 51320, cổng đích 443
Tầng 3: IP nguồn 192.168.1.15, IP đích 192.168.1.80
Tầng 2: MAC nguồn 02:00:00:00:00:15, MAC đích 02:00:00:00:00:80
```

Thông tin nào cho máy đích biết dữ liệu dành cho dịch vụ nào trên máy đó?

- A. IP đích 192.168.1.80 ở tầng 3
- B. MAC đích 02:00:00:00:00:80 ở tầng 2
- C. Cổng đích 443 ở tầng 4
- D. Đường dẫn /tours ở tầng 7

**Đáp án: C**

**Giải thích:** Tầng 4 phân biệt ứng dụng bằng cổng; cổng đích 443 chỉ ra dịch vụ nhận dữ liệu. IP đích và MAC đích chỉ ra máy nhận, không chỉ ra dịch vụ.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của cổng ở tầng Transport: địa chỉ IP và MAC chỉ ra máy, còn cổng chỉ ra ứng dụng trên máy.

## Câu 4 (So sánh – COMPARISON)

Một nhân viên được chuyển từ văn phòng này sang văn phòng khác của công ty và mang theo máy tính của mình. Địa chỉ IP và địa chỉ MAC của máy khác nhau thế nào trong trường hợp này?

- A. IP là địa chỉ vật lý trên card mạng nên giữ nguyên; MAC đổi theo mạng mới
- B. IP là địa chỉ logic ở tầng 3 nên đổi theo mạng mới; MAC ở tầng 2 trên card mạng nên giữ nguyên
- C. Cả hai đều là địa chỉ logic ở tầng 3 nên cùng đổi theo mạng mới
- D. Cả hai đều nằm trên card mạng ở tầng 2 nên cùng giữ nguyên

**Đáp án: B**

**Giải thích:** Địa chỉ IP là địa chỉ logic, gán theo mạng mà máy đang đứng. Địa chỉ MAC là địa chỉ vật lý nằm trên card mạng, máy mang card theo nên MAC không đổi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai loại địa chỉ: IP là địa chỉ logic ở tầng Network, MAC là địa chỉ vật lý ở tầng Data Link.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một kỹ thuật viên nối mạng `192.168.10.x` và mạng `192.168.20.x` vào cùng một switch tầng 2 và chờ switch chuyển dữ liệu giữa hai mạng như một router. Dự đoán nào đúng?

- A. Thành công, vì switch tầng 2 đọc địa chỉ IP đích để tìm đường
- B. Thành công, vì mọi thiết bị có nhiều cổng đều định tuyến được
- C. Không như mong đợi, vì switch tầng 2 chỉ dùng địa chỉ MAC, không định tuyến
- D. Không như mong đợi, vì switch tầng 2 chỉ lặp tín hiệu như Hub

**Đáp án: C**

**Giải thích:** Switch tầng 2 chuyển dữ liệu trong cùng LAN theo địa chỉ MAC. Tìm đường giữa các mạng IP là việc của tầng 3, cần router hoặc switch tầng 3.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại thiết bị tiêu biểu của từng tầng: switch tầng 2 làm việc với MAC, router và switch tầng 3 làm việc với IP và định tuyến.
