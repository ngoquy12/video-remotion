# Quiz Lesson 06 – LAN, WAN và Internet

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một văn phòng du lịch có 12 máy tính, một máy in mạng và một máy chủ nội bộ, tất cả đặt trên cùng một tầng và nối với nhau qua một switch. Mạng này thuộc loại nào?

- A. LAN, mạng trong phạm vi một văn phòng
- B. WAN, mạng nối các thành phố với nhau
- C. Internet, liên mạng ở phạm vi toàn cầu
- D. ISP, mạng của nhà cung cấp dịch vụ

**Đáp án: A**

**Giải thích:** LAN là mạng trong phạm vi giới hạn như phòng học, văn phòng hoặc tòa nhà. Các thiết bị cùng một tầng, do chính văn phòng quản lý, tạo thành một LAN.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khái niệm LAN: mạng trong phạm vi giới hạn như phòng, văn phòng hoặc tòa nhà.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Nhân viên dùng máy `PC-01` trong văn phòng mở một website công khai đặt tại nhà cung cấp hosting. Yêu cầu đi qua các mạng theo thứ tự nào?

- A. Mạng của ISP, LAN văn phòng, mạng của nhà cung cấp hosting
- B. LAN văn phòng, mạng của nhà cung cấp hosting, mạng của ISP
- C. LAN văn phòng, mạng của ISP, mạng của nhà cung cấp hosting
- D. Mạng của nhà cung cấp hosting, mạng của ISP, LAN văn phòng

**Đáp án: C**

**Giải thích:** Yêu cầu xuất phát trong LAN, qua router ở rìa LAN sang mạng của ISP, rồi được chuyển giữa các mạng trên Internet tới mạng của nhà cung cấp hosting.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại đường đi của một yêu cầu ra Internet: bắt đầu trong LAN, qua ISP, rồi tới mạng chứa máy đích.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Kỹ thuật viên thử ba việc trên cùng một máy tính trong văn phòng và ghi lại:

```text
Mở trang nội bộ trên máy chủ 192.168.10.10 : đạt
In ra máy in mạng 192.168.10.50            : đạt
Mở website công khai 198.51.100.40         : không đạt
```

Kết luận nào phù hợp với bảng ghi này?

- A. Switch của văn phòng đã hỏng nên các máy không gửi được dữ liệu
- B. LAN vẫn hoạt động, sự cố nằm ở đoạn từ router ra Internet
- C. Máy chủ nội bộ đã dừng nên website công khai không trả lời
- D. Máy tính đang thử đã hỏng card mạng nên không gửi được gì

**Đáp án: B**

**Giải thích:** Hai việc có máy đích trong dải `192.168.10.x` đều đạt, nên máy tính, switch và LAN vẫn hoạt động. Chỉ việc có máy đích ngoài LAN không đạt, nên sự cố nằm ở phần ra Internet.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách tách phạm vi LAN và Internet: việc nào chỉ dùng LAN thì không phụ thuộc đường nối tới ISP.

## Câu 4 (So sánh – COMPARISON)

Một công ty có văn phòng chính và một chi nhánh ở thành phố khác. Mỗi nơi có một LAN. Công ty muốn máy ở chi nhánh dùng được máy chủ nội bộ đặt tại văn phòng chính. Điểm khác nhau nào giữa LAN và WAN đúng với tình huống này?

- A. LAN dùng cáp đồng, còn WAN chỉ dùng sóng vô tuyến để truyền dữ liệu
- B. LAN cần router để hoạt động, còn WAN chỉ cần switch nối các máy
- C. LAN do IANA quản lý, còn WAN do chính công ty lắp đặt và quản lý
- D. LAN nối thiết bị trong một nơi, còn WAN liên kết các mạng ở xa nhau

**Đáp án: D**

**Giải thích:** LAN là mạng trong phạm vi giới hạn; WAN liên kết các mạng ở phạm vi địa lý rộng. Hai LAN ở hai thành phố cần một liên kết WAN, thường thuê của nhà cung cấp dịch vụ.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại tiêu chí phân biệt LAN và WAN: phạm vi địa lý và đối tượng được nối.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một nhân viên cho rằng Internet là mạng của nhà mạng mà văn phòng đang thuê, nên khi website đặt ở nước ngoài mở chậm, anh yêu cầu nhà mạng này "sửa máy chủ website". Điều gì đúng trong tình huống này?

- A. Nhà mạng chỉ quản lý mạng của mình; máy chủ thuộc mạng của tổ chức khác
- B. Nhà mạng sở hữu toàn bộ Internet nên sửa được mọi máy chủ website
- C. IANA vận hành mọi máy chủ website nên yêu cầu phải gửi cho IANA
- D. Văn phòng quản lý mọi đoạn đường nên tự sửa được máy chủ website

**Đáp án: A**

**Giải thích:** Internet là liên mạng của nhiều mạng tự trị, không do một nhà cung cấp duy nhất sở hữu. Mỗi tổ chức chỉ quản lý mạng của mình; IANA chỉ điều phối tài nguyên số toàn cầu, không vận hành máy chủ website.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại bản chất của Internet: nhiều mạng tự trị nối với nhau, không có một chủ sở hữu duy nhất.
