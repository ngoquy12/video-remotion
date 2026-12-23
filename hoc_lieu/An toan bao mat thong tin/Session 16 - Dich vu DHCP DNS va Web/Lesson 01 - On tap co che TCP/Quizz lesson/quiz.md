# Quiz Lesson 01 – Ôn tập cơ chế TCP

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một frame Ethernet chở segment TCP đầy có độ dài 1518 byte, chia thành bốn phần 18, 20, 20 và 1460 byte. Phần dài 18 byte là phần nào?

- A. Header IPv4 cộng header TCP, không có phần tùy chọn
- B. Header và trailer Ethernet, gồm MAC đích, MAC nguồn, Type và trường kiểm lỗi
- C. Phần dữ liệu ứng dụng còn lại sau khi trừ các header
- D. Header TCP, gồm port nguồn, port đích và các cờ

**Đáp án: B**

**Giải thích:** 1518 = 18 (header và trailer Ethernet) + 20 (header IPv4) + 20 (header TCP) + 1460 (dữ liệu, MSS). Header Ethernet 14 byte gồm MAC đích, MAC nguồn, Type; trailer 4 byte dùng kiểm lỗi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cấu trúc một frame Ethernet tối đa 1518 byte và kích thước header của từng tầng.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một máy khách tải tệp từ máy chủ bằng TCP, một segment giữa chừng bị mất. Trình tự nào đúng với cách TCP xử lý?

- A. Gửi dữ liệu ngay không cần kết nối, mất segment thì bỏ qua và gửi phần tiếp theo
- B. Bắt tay ba bước, gửi dữ liệu, máy khách tự tạo lại phần mất từ các segment khác
- C. Gửi dữ liệu trước, bắt tay ba bước sau, rồi máy khách yêu cầu gửi lại toàn bộ tệp
- D. Bắt tay ba bước, gửi dữ liệu và chờ ACK, hết thời gian chờ thì gửi lại segment chưa được xác nhận

**Đáp án: D**

**Giải thích:** TCP thiết lập kết nối bằng bắt tay ba bước trước khi gửi dữ liệu. Segment nào không được xác nhận sau thời gian chờ thì bên gửi gửi lại đúng segment đó.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai tính năng thiết lập kết nối và truyền tin cậy của TCP: bắt tay trước, xác nhận và gửi lại phần mất.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Ba ACK liên tiếp từ máy nhận trong một lần tải tệp qua Ethernet (mỗi segment đầy mang 1460 byte):

```text
ACK  Window
1    11680
2    2920
3    0
```

Ngay sau ACK 1, bên gửi được gửi tối đa bao nhiêu segment đầy chưa được xác nhận?

- A. 8 segment
- B. 2 segment
- C. 11 segment
- D. 0 segment

**Đáp án: A**

**Giải thích:** Window 11680 là số byte bên gửi được gửi mà chưa cần chờ xác nhận. 11680 / 1460 = 8 segment đầy.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại điều khiển luồng theo window size: lấy window chia cho phần dữ liệu một segment đầy để ra số segment được gửi.

## Câu 4 (So sánh – COMPARISON)

Hai con số 1500 byte và 1460 byte thường gặp khi nói về TCP trên Ethernet. Cách so sánh nào đúng?

- A. 1500 là phần dữ liệu tối đa của segment TCP, 1460 là MTU của Ethernet
- B. 1500 là độ dài cả frame, 1460 là độ dài header của ba tầng cộng lại
- C. 1500 là MTU, đã gồm header IPv4 và TCP; 1460 là MSS, chỉ phần dữ liệu TCP
- D. Hai số bằng nhau về ý nghĩa, chỉ khác do mỗi hãng thiết bị đo một kiểu

**Đáp án: C**

**Giải thích:** MTU Ethernet 1500 byte là gói IPv4 lớn nhất một frame chở được. Trừ 20 byte header IPv4 và 20 byte header TCP còn MSS 1460 byte dữ liệu.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khác biệt giữa MTU và MSS, và phép trừ 1500 - 20 - 20 = 1460.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một bạn sinh viên khẳng định: khi đường mạng giữa hai máy đứt hẳn, TCP sẽ gửi lại segment mãi mãi cho tới khi mạng có lại, nên ứng dụng không bao giờ báo lỗi. Nhận định nào đúng?

- A. Đúng, vì truyền tin cậy nghĩa là TCP không bao giờ bỏ cuộc
- B. Sai, vì số lần gửi lại có giới hạn; quá giới hạn thì TCP dừng và báo lỗi cho ứng dụng
- C. Sai, vì TCP không gửi lại segment mà để ứng dụng tự gửi lại cả tệp
- D. Đúng, vì window bằng 0 giữ kết nối mở cho tới khi mạng có lại

**Đáp án: B**

**Giải thích:** TCP gửi lại phần mất nhưng chỉ trong số lần có giới hạn. Mạng đứt hẳn thì TCP dừng gửi và báo lỗi để ứng dụng không treo mãi.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cơ chế gửi lại (retransmission) của TCP: gửi lại khi hết thời gian chờ, số lần có giới hạn.
