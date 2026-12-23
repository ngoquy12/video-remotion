# Quiz Lesson 02 – Quy trình ARP Request và Reply

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một máy tính gửi ARP request trong mạng Ethernet. Trường Type của frame mang request này có giá trị nào?

- A. `0x0800`, giá trị dùng cho mọi frame trong LAN
- B. `0x86DD`, vì ARP thuộc nhóm giao thức của IPv6
- C. `0x0806`, cho biết phần dữ liệu là bản tin ARP
- D. `0xFFFF`, vì request được gửi broadcast

**Đáp án: C**

**Giải thích:** Bản tin ARP đi thẳng trong frame Ethernet với Type `0x0806`. Giá trị `0x0800` dành cho packet IPv4, `0x86DD` dành cho IPv6.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại trường Type của Ethernet frame và giá trị ứng với ARP, IPv4, IPv6.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Máy A cần gửi dữ liệu cho máy B cùng LAN, ARP cache của cả hai đều trống. Trình tự nào đúng?

- A. A gửi request broadcast; B ghi mục của A rồi gửi reply unicast; A ghi mục của B rồi gửi frame dữ liệu
- B. A gửi request unicast tới B; B gửi reply broadcast; mọi máy trong LAN ghi mục của B
- C. A gửi frame dữ liệu broadcast; B trả lời kèm MAC; sau đó A mới gửi request
- D. A gửi request broadcast; mọi máy cùng gửi reply; A ghi mục của máy trả lời đầu tiên

**Đáp án: A**

**Giải thích:** Request là broadcast vì A chưa biết MAC của B. Chỉ B trả lời, bằng reply unicast; B ghi mục của A từ request, A ghi mục của B từ reply, rồi A đóng frame dữ liệu.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại thứ tự request và reply, kiểu gửi của từng bản tin và thời điểm mỗi bên ghi ARP cache.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một công cụ bắt gói ghi được hai frame ARP liên tiếp trong một LAN:

```text
Frame  MAC nguồn           MAC đích            Bản tin ARP
1      bb-00-00-00-00-0a   ff-ff-ff-ff-ff-ff   request: ai có 172.16.1.30? bên gửi 172.16.1.10
2      bb-00-00-00-00-1e   bb-00-00-00-00-0a   reply: 172.16.1.30 có MAC bb-00-00-00-00-1e
```

Nhận định nào đúng về frame 2?

- A. Frame 2 là broadcast vì trả lời cho một request broadcast
- B. Frame 2 do máy 172.16.1.10 gửi để xác nhận đã nhận request
- C. Frame 2 cho thấy 172.16.1.10 có MAC bb-00-00-00-00-1e
- D. Frame 2 là reply unicast do máy 172.16.1.30 gửi riêng tới máy đã hỏi

**Đáp án: D**

**Giải thích:** MAC đích của frame 2 là MAC của máy hỏi (bb-00-00-00-00-0a), không phải FF:FF:FF:FF:FF:FF, nên đây là unicast. Bản tin cho biết 172.16.1.30 có MAC bb-00-00-00-00-1e.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đọc MAC đích của frame để phân biệt broadcast với unicast, và ai là bên gửi ARP reply.

## Câu 4 (So sánh – COMPARISON)

So sánh cách gửi ARP request và ARP reply trong cùng một lượt hỏi MAC. Phát biểu nào đúng?

- A. Request là unicast tới máy đích, reply là broadcast để mọi máy cùng biết
- B. Request là broadcast vì chưa biết MAC đích, reply là unicast vì đã biết MAC của máy hỏi
- C. Cả request và reply đều là broadcast để mọi máy cập nhật ARP cache
- D. Cả request và reply đều là unicast, đi qua router để tìm máy đích

**Đáp án: B**

**Giải thích:** Máy hỏi chưa biết MAC đích nên phải gửi broadcast. Máy được hỏi đọc được MAC của máy hỏi trong request nên trả lời riêng bằng unicast.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vì sao request phải là broadcast và vì sao reply có thể gửi unicast.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Laptop ở nhà có địa chỉ `192.168.1.10/24`, default gateway `192.168.1.1` là thiết bị nhà mạng lắp. Laptop mở một website có IP `198.51.100.40`, ARP cache đang trống. Một bạn dự đoán laptop sẽ gửi ARP request hỏi MAC của `198.51.100.40`. Dự đoán này thế nào?

- A. Đúng, vì laptop luôn hỏi MAC của đúng IP đích ghi trong packet
- B. Đúng, vì request broadcast được router chuyển ra Internet tới website
- C. Sai, vì website ở mạng khác nên laptop hỏi MAC của gateway `192.168.1.1`
- D. Sai, vì laptop không cần ARP khi gửi dữ liệu ra Internet

**Đáp án: C**

**Giải thích:** `198.51.100.40` không thuộc mạng `192.168.1.0/24`. Laptop gửi qua default gateway nên hỏi MAC của `192.168.1.1`; broadcast ARP không đi qua router.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách ARP xử lý đích khác mạng: máy hỏi MAC của default gateway, còn IP đích trong packet giữ nguyên.
