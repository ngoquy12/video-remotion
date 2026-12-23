# Quiz Lesson 07 – IP, NAT, Proxy và công cụ mạng

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Router `R-01` của một văn phòng nối vào hai mạng: phía LAN dùng `192.168.10.1`, phía ISP dùng `203.0.113.25`. Vì sao một thiết bị lại có hai địa chỉ IP?

- A. Vì router luôn giữ một địa chỉ dự phòng khi địa chỉ chính hỏng
- B. Vì một địa chỉ dành cho HTTP và một địa chỉ dành cho HTTPS
- C. Vì mỗi máy tính trong LAN cần một địa chỉ riêng trên router
- D. Vì địa chỉ IP xác định từng giao diện mạng của thiết bị

**Đáp án: D**

**Giải thích:** Địa chỉ IP xác định giao diện mạng, không xác định cả thiết bị. Router nối vào hai mạng nên có hai giao diện, mỗi giao diện mang một địa chỉ thuộc mạng mà nó nối vào.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quan hệ giữa địa chỉ IP và giao diện mạng: mỗi giao diện một địa chỉ.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Máy `PC-01` (`192.168.10.21`) gửi gói tin tới website `198.51.100.40:443` qua router đang chạy PAT với địa chỉ công cộng `203.0.113.25`. Khi gói tin đi ra, router làm các việc theo thứ tự nào?

- A. Chuyển gói ra ISP, đổi địa chỉ đích, rồi xóa bảng chuyển đổi
- B. Đổi địa chỉ nguồn và cổng nguồn, ghi bảng chuyển đổi, chuyển gói ra ISP
- C. Đổi địa chỉ đích thành `203.0.113.25`, ghi bảng, gửi gói lại cho `PC-01`
- D. Hỏi website địa chỉ của `PC-01`, ghi bảng chuyển đổi, chuyển gói ra ISP

**Đáp án: B**

**Giải thích:** Ở chiều đi, PAT thay địa chỉ nguồn riêng bằng địa chỉ công cộng kèm một cổng nguồn, ghi cặp tương ứng vào bảng chuyển đổi để dùng cho chiều về, rồi chuyển gói ra ngoài. Địa chỉ đích không đổi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại việc PAT làm ở chiều đi: đổi nguồn, ghi bảng, chuyển tiếp.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bảng chuyển đổi PAT trên router của một văn phòng đang có ba dòng:

```text
Nguồn trong LAN        Nguồn sau khi chuyển đổi   Đích
192.168.10.21:51001    203.0.113.25:61001         198.51.100.40:443
192.168.10.22:51002    203.0.113.25:61002         198.51.100.40:443
192.168.10.23:51003    203.0.113.25:61005         198.51.100.40:443
```

Router nhận một gói trả lời từ `198.51.100.40:443` gửi tới `203.0.113.25:61005`. Router chuyển gói này cho đâu?

- A. `192.168.10.23`, cổng `51003`
- B. `192.168.10.22`, cổng `51002`
- C. `192.168.10.21`, cổng `61005`
- D. `192.168.10.23`, cổng `61005`

**Đáp án: A**

**Giải thích:** Router tra cổng đích `61005` ở cột nguồn sau khi chuyển đổi, khớp dòng thứ ba, nên đổi đích về `192.168.10.23:51003`. Cả địa chỉ và cổng đều được trả về giá trị ban đầu của máy gửi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách PAT xử lý chiều về: dùng cổng để tra bảng và khôi phục cả địa chỉ lẫn cổng trong LAN.

## Câu 4 (So sánh – COMPARISON)

Một văn phòng vừa có router chạy NAT vừa có một Proxy cho trình duyệt của nhân viên. Phát biểu nào nêu đúng điểm khác nhau giữa hai thành phần này?

- A. NAT xét chính sách truy cập, còn Proxy chỉ đổi địa chỉ trên gói tin
- B. NAT và Proxy là hai tên gọi khác nhau của cùng một cơ chế
- C. NAT đổi địa chỉ trên gói tin, còn Proxy nhận và chuyển tiếp yêu cầu theo chính sách
- D. NAT chỉ dùng cho HTTPS, còn Proxy chỉ dùng cho các yêu cầu DNS

**Đáp án: C**

**Giải thích:** NAT chuyển đổi địa chỉ IP giữa các miền địa chỉ dựa trên bảng chuyển đổi. Proxy là thành phần trung gian nhận yêu cầu, đối chiếu chính sách rồi chuyển tiếp. Hai cơ chế khác nhau và có thể cùng có mặt trên một đường đi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò riêng của NAT và của Proxy: một bên chuyển đổi địa chỉ, một bên trung gian chuyển tiếp theo chính sách.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một nhân viên tin rằng "đã đi qua Proxy của công ty thì không ai biết yêu cầu xuất phát từ máy mình". Anh dùng máy `192.168.10.23` gửi yêu cầu qua Proxy. Điều gì thực sự xảy ra?

- A. Proxy xóa địa chỉ nguồn nên chính nó cũng không biết máy nào gửi
- B. Website luôn nhận được địa chỉ `192.168.10.23` vì Proxy không đổi gì
- C. Proxy chặn mọi yêu cầu vì địa chỉ riêng không được phép đi qua
- D. Proxy vẫn thấy địa chỉ máy gửi và có thể kèm thông tin đó khi chuyển tiếp

**Đáp án: D**

**Giải thích:** Proxy nhận yêu cầu trực tiếp từ máy gửi nên biết địa chỉ của máy đó. Tùy loại và cấu hình, Proxy có thể gửi kèm thông tin về client, nên không được mặc định rằng Proxy che hoàn toàn địa chỉ nguồn.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại giới hạn của Proxy: là trung gian chuyển tiếp theo chính sách, không mặc định che hoàn toàn địa chỉ nguồn.
