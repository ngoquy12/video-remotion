# Quiz Lesson 02 – Công nghệ Ethernet và LLC/MAC

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Trong tầng Data Link của một laptop, tầng con nào nằm sát tầng Physical và chịu trách nhiệm ghi địa chỉ nguồn, đích vào frame?

- A. LLC, tầng con giáp tầng Network
- B. Network Access, tầng dưới cùng của TCP/IP
- C. MAC, tầng con điều khiển truy cập môi trường
- D. Transport, tầng phân biệt ứng dụng bằng cổng

**Đáp án: C**

**Giải thích:** Tầng con MAC (Media Access Control) nằm phía dưới, giáp tầng 1: nó đóng frame, ghi MAC nguồn và MAC đích, và quyết định khi nào đưa frame ra môi trường. LLC nằm phía trên, giáp tầng 3.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai tầng con của tầng Data Link: LLC ở trên giao tiếp với tầng 3, MAC ở dưới lo đánh địa chỉ và truy cập môi trường.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một máy tính gửi packet IPv4 qua card Ethernet. Trình tự nào mô tả đúng đường đi của dữ liệu trên máy gửi?

- A. Tầng Network, LLC, MAC, tầng Physical, rồi ra cáp
- B. Tầng Network, MAC, LLC, tầng Physical, rồi ra cáp
- C. LLC, tầng Network, MAC, tầng Physical, rồi ra cáp
- D. Tầng Network, tầng Physical, LLC, MAC, rồi ra cáp

**Đáp án: A**

**Giải thích:** Packet đi từ tầng 3 xuống LLC (tầng con trên), rồi xuống MAC (tầng con dưới) để đóng frame, sau đó tầng Physical biến bit thành tín hiệu điện trên cáp.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vị trí hai tầng con: LLC giáp tầng 3 nên nhận packet trước, MAC giáp tầng 1 nên giao frame xuống sau cùng.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Kỹ thuật viên liệt kê các card mạng của một máy trạm trong phòng kế toán:

```text
Card mạng                 Công nghệ   Địa chỉ MAC
Ethernet trên bo mạch     Ethernet    AA:00:00:00:00:41
Wi-Fi gắn sẵn             Wi-Fi       AA:00:00:00:00:42
USB Wi-Fi mới cắm         Wi-Fi       AA:00:00:00:00:43
```

Máy trạm này có bao nhiêu NIC và bao nhiêu địa chỉ MAC?

- A. 1 NIC và 3 địa chỉ MAC
- B. 2 NIC và 2 địa chỉ MAC
- C. 3 NIC và 1 địa chỉ MAC
- D. 3 NIC và 3 địa chỉ MAC

**Đáp án: D**

**Giải thích:** Mỗi dòng là một card mạng, tức một NIC, và mỗi NIC có địa chỉ MAC riêng. USB Wi-Fi cũng là một NIC dù cùng công nghệ Wi-Fi với card gắn sẵn, nên máy có 3 NIC và 3 địa chỉ MAC.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quan hệ giữa NIC và địa chỉ MAC: mỗi card mạng, kể cả USB Wi-Fi, là một NIC mang một địa chỉ MAC riêng.

## Câu 4 (So sánh – COMPARISON)

Cùng một máy gửi dữ liệu, lần đầu qua card Ethernet, lần sau qua card Wi-Fi. So sánh hai tầng con của tầng Data Link trong hai lần gửi, nhận định nào đúng?

- A. LLC đổi theo công nghệ, còn tầng con MAC giữ nguyên cho cả hai
- B. LLC giữ nguyên cho cả hai, còn tầng con MAC đổi theo công nghệ
- C. Cả LLC và tầng con MAC đều giữ nguyên, chỉ tầng Network đổi
- D. Cả LLC và tầng con MAC đều đổi, kéo theo đổi giao thức tầng 3

**Đáp án: B**

**Giải thích:** LLC là phần chung cho mọi công nghệ, giao tiếp với tầng 3. Tầng con MAC và tầng 1 thuộc từng công nghệ, nên đổi từ Ethernet sang Wi-Fi thì phần MAC đổi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của LLC và MAC: LLC dùng chung phía trên, MAC riêng cho từng môi trường phía dưới.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một văn phòng thay cáp mạng bằng Wi-Fi cho máy in. Một nhân viên dự đoán: "Đổi sang Wi-Fi thì máy in phải bỏ IPv4, dùng một giao thức tầng 3 khác dành cho mạng không dây". Nhận định nào đúng?

- A. Dự đoán sai: chỉ tầng con MAC và tầng 1 đổi, giao thức tầng 3 vẫn là IPv4
- B. Dự đoán đúng: mạng không dây cần giao thức tầng 3 riêng
- C. Dự đoán sai: đổi sang Wi-Fi thì chỉ LLC đổi, tầng con MAC giữ nguyên
- D. Dự đoán đúng: LLC chỉ làm việc được với mạng có dây

**Đáp án: A**

**Giải thích:** Tầng 3 không cần biết bên dưới là cáp hay sóng. Đổi công nghệ chỉ thay tầng con MAC và tầng 1 trên NIC; LLC vẫn giao tiếp với IPv4 như cũ.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách tầng Data Link tách hai tầng con: LLC che phần khác nhau của môi trường để tầng 3 không phải đổi.
