# Quiz Lesson 03 – Forwarding, Flooding và Filtering

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một switch Ethernet đã học xong địa chỉ nguồn của frame vừa nhận. Để chọn giữa forwarding, flooding và filtering, switch dựa vào cặp thông tin nào?

- A. Địa chỉ MAC nguồn của frame và thời gian lưu của dòng
- B. Địa chỉ MAC đích của frame và cổng mà frame đi vào
- C. Địa chỉ IP đích của gói tin và bảng định tuyến
- D. Trường Type của frame và độ dài phần Data

**Đáp án: B**

**Giải thích:** Switch tra MAC đích trong bảng MAC rồi so cổng tìm được với cổng vào: khác cổng thì forwarding, trùng cổng thì filtering, không có hoặc là broadcast thì flooding.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách switch quyết định gửi frame: MAC nguồn chỉ dùng để học, quyết định dựa trên MAC đích và cổng vào.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một frame unicast đi vào cổng Fa0/4 của switch. Trình tự xử lý nào đúng?

- A. Tra MAC đích, gửi frame đi, rồi mới so MAC nguồn với cổng vào
- B. Gửi tràn frame trước, sau đó học cả MAC nguồn và MAC đích
- C. Tra MAC nguồn để chọn cổng ra, rồi ghi MAC đích vào bảng
- D. Học MAC nguồn ở Fa0/4, tra MAC đích, so cổng tìm được với Fa0/4, rồi quyết định

**Đáp án: D**

**Giải thích:** Switch học MAC nguồn cùng cổng vào trước, sau đó tra MAC đích; kết quả tra so với cổng vào cho biết forwarding, filtering hay flooding.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại thứ tự hai việc của switch với mỗi frame: học từ MAC nguồn, rồi quyết định theo MAC đích.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Bảng MAC của một switch đang có:

```text
Địa chỉ MAC          Cổng
CC:00:00:00:00:21    Fa0/3
CC:00:00:00:00:22    Fa0/3
CC:00:00:00:00:30    Fa0/9
```

Frame đi vào Fa0/3 có MAC nguồn `CC:00:00:00:00:21`, MAC đích `CC:00:00:00:00:22`. Switch gửi frame ra đâu?

- A. Không gửi ra cổng nào
- B. Chỉ gửi ra Fa0/9
- C. Gửi tràn ra mọi cổng trừ Fa0/3
- D. Gửi ngược lại ra Fa0/3

**Đáp án: A**

**Giải thích:** MAC đích ở Fa0/3, trùng cổng vào, nên switch filtering: máy đích nằm phía Fa0/3 và đã nhận frame từ phía đó.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại filtering: khi cổng của MAC đích trùng cổng vào, switch không gửi frame ra đâu cả.

## Câu 4 (So sánh – COMPARISON)

Frame thứ nhất có MAC đích unicast chưa có trong bảng, frame thứ hai có MAC đích `FF:FF:FF:FF:FF:FF`. Hai frame khác nhau thế nào về cách switch xử lý về sau?

- A. Frame thứ nhất bị bỏ, frame thứ hai được gửi tràn
- B. Cả hai luôn được gửi tràn, kể cả sau khi máy đích trả lời
- C. Cả hai được gửi tràn; frame unicast sẽ thành forwarding khi máy đích gửi frame, frame broadcast luôn gửi tràn
- D. Frame thứ nhất được forwarding ngay, frame thứ hai chỉ ra cổng router

**Đáp án: C**

**Giải thích:** Unicast chưa biết được gửi tràn chỉ đến khi switch học được máy đích từ MAC nguồn của nó. Broadcast gửi cho mọi máy nên switch không tra bảng và luôn gửi tràn trừ cổng vào.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ba trường hợp gửi tràn và trường hợp nào có thể chuyển thành forwarding.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một kỹ thuật viên dự đoán: "Sau nhiều frame broadcast, switch sẽ học được `FF:FF:FF:FF:FF:FF` và từ đó chỉ gửi broadcast ra một cổng." Nhận định nào đúng?

- A. Đúng, vì switch học mọi địa chỉ xuất hiện trong frame
- B. Sai, vì switch chỉ học MAC nguồn và broadcast không bao giờ là MAC nguồn; broadcast luôn được gửi tràn
- C. Đúng, nhưng chỉ sau thời gian lưu 300 giây
- D. Sai, vì switch bỏ mọi frame broadcast để tránh nghẽn

**Đáp án: B**

**Giải thích:** Địa chỉ broadcast chỉ dùng làm MAC đích. Switch học từ MAC nguồn nên không có dòng nào cho `FF:FF:FF:FF:FF:FF`; frame broadcast được gửi tràn ra mọi cổng trừ cổng vào.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách switch học địa chỉ (chỉ từ MAC nguồn) và cách xử lý frame broadcast.
