# Quiz Lesson 04 – Kiểm tra kết nối và xử lý sự cố

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Quản trị viên gõ lệnh `ip route 172.16.8.0 255.255.252.0 172.16.0.2` trên một router Cisco. Phần `172.16.0.2` trong lệnh này là gì?

- A. Địa chỉ mạng đích mà router muốn gửi gói tới
- B. Next hop, địa chỉ của router kế tiếp trên đường tới mạng đích
- C. Subnet mask của mạng đích viết dưới dạng thập phân
- D. Địa chỉ của interface loopback dùng để thử kết nối

**Đáp án: B**

**Giải thích:** Cú pháp là `ip route <mạng đích> <mask> <next-hop>`. Mạng đích là `172.16.8.0`, mask là `255.255.252.0`, còn `172.16.0.2` là next hop.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ba phần của lệnh định tuyến tĩnh: mạng đích, mask và next hop.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Ping giữa hai mạng LAN nối qua hai router không thành công. Thứ tự kiểm tra nào hợp lý nhất?

- A. Khởi động lại cả hai router, rồi xóa hết tuyến tĩnh và gõ lại từ đầu
- B. Kiểm tra tuyến về trên router bên kia trước, rồi mới xem các cổng có bật không
- C. Thêm tuyến tĩnh tới mọi mạng có thể có, rồi ping lại xem có thông không
- D. Xem các dòng C (cổng bật, đúng địa chỉ và mask), rồi dòng S tuyến đi, rồi tuyến về ở router bên kia

**Đáp án: D**

**Giải thích:** Kiểm tra từ gần đến xa: cổng phải bật và đúng địa chỉ thì mới có dòng C; sau đó mới đến tuyến đi trên router gửi và tuyến về trên router bên kia.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quy trình tìm lỗi kết nối: kiểm tra cổng và địa chỉ, rồi tuyến đi, rồi tuyến về, dùng `show ip route` trên từng router.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Quản trị viên đã gán địa chỉ `192.168.10.1/24` cho cổng g0/1 của một router. Bảng định tuyến in ra như sau (kết quả minh họa theo định dạng Cisco IOS):

```text
C        192.168.1.0/24 is directly connected, GigabitEthernet0/0
L        192.168.1.1/32 is directly connected, GigabitEthernet0/0
S        192.168.20.0/24 [1/0] via 192.168.1.2
```

Nguyên nhân hợp lý nhất khiến bảng không có dòng nào cho `192.168.10.0/24` là gì?

- A. Cổng g0/1 chưa được bật bằng `no shutdown` hoặc chưa cắm cáp
- B. Router thiếu tuyến tĩnh tới mạng `192.168.10.0/24`
- C. Mạng `192.168.10.0/24` là mạng từ xa nên không hiện trong bảng
- D. Router bên kia chưa có tuyến về mạng `192.168.1.0/24`

**Đáp án: A**

**Giải thích:** Mạng gắn với một cổng chỉ hiện thành dòng C khi cổng đó đang hoạt động. Cổng g0/1 có địa chỉ nhưng không có dòng C, nên cần kiểm tra lệnh `no shutdown` và cáp.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại mạng kết nối trực tiếp: router tự biết mạng của cổng đang hoạt động, không cần tuyến tĩnh.

## Câu 4 (So sánh – COMPARISON)

Một công ty đang cân nhắc giữa định tuyến tĩnh và định tuyến động cho mạng của mình. Khác biệt chính giữa hai cách là gì?

- A. Định tuyến tĩnh chỉ dùng cho mạng kết nối trực tiếp, định tuyến động dùng cho mạng từ xa
- B. Định tuyến tĩnh tự cập nhật khi mạng đổi, định tuyến động phải sửa tay từng tuyến
- C. Định tuyến tĩnh do quản trị viên gõ từng tuyến, định tuyến động để router tự trao đổi tuyến qua giao thức như OSPF
- D. Định tuyến tĩnh cần interface loopback, định tuyến động thì không cần

**Đáp án: C**

**Giải thích:** Tuyến tĩnh do quản trị viên cấu hình và phải sửa tay khi mạng thay đổi. Định tuyến động dùng giao thức như RIP, OSPF, EIGRP để các router tự trao đổi tuyến với nhau.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai cách router học đường tới mạng từ xa: quản trị viên gõ tuyến tĩnh, hoặc router dùng giao thức định tuyến động.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Router RA nối router RB qua một đường WAN. Kỹ thuật viên chỉ thêm trên RA một tuyến tĩnh tới LAN của RB, không cấu hình gì trên RB, rồi ping địa chỉ cổng LAN của RB từ RA với nguồn là cổng LAN của RA. Kết quả dự đoán là gì?

- A. `!!!!!`, vì RA đã có tuyến tới LAN của RB
- B. `.....`, vì RB không có tuyến về LAN của RA nên hủy gói trả lời
- C. `.....`, vì RA hủy gói thử ngay khi gửi đi
- D. `!!!!!`, vì RB tự học tuyến về khi nhận được gói thử

**Đáp án: B**

**Giải thích:** Gói thử tới được RB nhờ tuyến trên RA. Gói trả lời gửi về địa chỉ nguồn thuộc LAN của RA, đây là mạng từ xa với RB và chưa được cấu hình, nên RB hủy gói trả lời.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khái niệm tuyến đi và tuyến về: ping chỉ thành công khi cả hai router đều có tuyến tới mạng của nhau.
