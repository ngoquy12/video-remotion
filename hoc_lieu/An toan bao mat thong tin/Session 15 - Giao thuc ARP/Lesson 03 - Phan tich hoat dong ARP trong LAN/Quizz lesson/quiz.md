# Quiz Lesson 03 – Phân tích hoạt động ARP trong LAN

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Máy A gửi một gói tin tới máy chủ ở mạng khác, qua default gateway của mạng A. Trong frame rời máy A, trường nào mang địa chỉ của default gateway?

- A. IP đích, vì gói tin phải đi tới gateway trước
- B. MAC đích, vì frame chỉ đi một chặng tới gateway
- C. IP nguồn, vì gateway thay mặt máy A gửi gói tin
- D. MAC nguồn, vì gateway là thiết bị chuyển frame đi

**Đáp án: B**

**Giải thích:** Khi đích ở mạng khác, máy A đóng frame với MAC đích là MAC của gateway; IP đích vẫn là IP của máy chủ ở đích cuối cùng.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đóng gói frame khi gửi khác mạng: IP đích giữ nguyên tới máy cuối, còn MAC đích chỉ dùng cho chặng trong LAN.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Người dùng gõ tên miền của một trang nội bộ trên máy tính có ARP cache đang trống. Trình tự nào đúng trước khi frame đầu tiên tới trang đó rời máy?

- A. Gửi ARP request, nhận IP từ DNS, xét cùng hay khác mạng, đóng frame
- B. Xét cùng hay khác mạng, gửi ARP request, nhận IP từ DNS, đóng frame
- C. Tra ARP cache theo tên miền, gửi ARP request, nhận IP từ DNS, đóng frame
- D. Nhận IP từ DNS, xét cùng hay khác mạng, gửi ARP request, nhận reply, đóng frame

**Đáp án: D**

**Giải thích:** Máy phải có IP đích trước (từ DNS), rồi mới xét cùng hay khác mạng để chọn IP cần hỏi MAC, tra cache, gửi request khi chưa có, nhận reply và hoàn tất đóng gói.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại trình tự ARP khi gửi dữ liệu: ARP cần IP đích làm đầu vào, nên bước có IP đích luôn đứng trước bước hỏi MAC.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Máy B có IP `192.168.5.10/24`, gateway `192.168.5.1`. ARP cache của máy B như sau:

```text
Internet Address      Physical Address      Type
192.168.5.1           aa-00-00-00-00-01     dynamic
192.168.5.30          aa-00-00-00-00-30     dynamic
```

Máy B lần lượt gửi tới `192.168.5.30`, `192.168.5.40` và `198.51.100.40`. Lần gửi nào làm máy B phát ARP request?

- A. Chỉ lần gửi tới 192.168.5.40
- B. Lần gửi tới 192.168.5.40 và 198.51.100.40
- C. Chỉ lần gửi tới 198.51.100.40
- D. Cả ba lần gửi đều phát ARP request

**Đáp án: A**

**Giải thích:** 192.168.5.30 cùng mạng và đã có trong cache; 198.51.100.40 khác mạng nên máy B cần MAC của gateway 192.168.5.1, đã có. Chỉ 192.168.5.40 cùng mạng mà chưa có trong cache.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách chọn IP cần hỏi MAC: đích khác mạng thì tra MAC của gateway, chỉ gửi request khi IP cần hỏi chưa có trong cache.

## Câu 4 (So sánh – COMPARISON)

So sánh cách gửi của ARP request và ARP reply trong cùng một lần hỏi MAC. Nhận định nào đúng?

- A. Cả hai đều broadcast, vì mọi máy trong LAN cần cập nhật cache
- B. Request unicast tới gateway, reply broadcast để mọi máy cùng biết
- C. Request broadcast vì chưa biết MAC đích, reply unicast vì đã biết MAC bên hỏi
- D. Cả hai đều unicast, vì switch đã học đủ MAC của hai bên

**Đáp án: C**

**Giải thích:** Bên hỏi chưa biết MAC của máy cần hỏi nên phải gửi tới mọi máy trong LAN. Bên trả lời đọc được MAC của bên hỏi trong request nên trả lời thẳng bằng unicast.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vì sao ARP request không thể là unicast: gửi unicast cần MAC đích, mà MAC đó chính là thứ đang đi hỏi.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Máy C có IP `172.16.4.10`, mask `255.255.252.0` (/22), gateway `172.16.4.1`. Một bạn dự đoán: "Gửi tới `172.16.6.20` thì máy C hỏi MAC của gateway, vì số thứ ba khác nhau". Kết quả thực tế là gì?

- A. Đúng dự đoán: máy C gửi ARP request hỏi MAC của 172.16.4.1
- B. Máy C hỏi MAC của chính 172.16.6.20, vì địa chỉ này cùng mạng 172.16.4.0/22
- C. Máy C không gửi gì, vì 172.16.6.20 không thuộc mạng nào của nó
- D. Máy C gửi ARP request tới gateway để gateway hỏi hộ 172.16.6.20

**Đáp án: B**

**Giải thích:** 172.16.6.20 AND 255.255.252.0 ra 172.16.4.0, trùng mạng của máy C. Mạng /22 gồm 172.16.4.x đến 172.16.7.x, nên máy C hỏi MAC của chính 172.16.6.20.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách xét cùng hay khác mạng: AND IP đích với mask rồi so phần mạng, không chỉ nhìn một số trong địa chỉ.
