# Quiz Lesson 04 – Phân tích tình huống Switching

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Hai switch SW-A và SW-B nối nhau qua cổng uplink Gi0/1. Bảng MAC của SW-A có dòng `CC:00:00:00:00:31` ở Gi0/1. Dòng này cho biết điều gì?

- A. Máy có MAC đó cắm trực tiếp vào cổng Gi0/1 của SW-A
- B. Máy có MAC đó cắm vào cổng Gi0/1 của SW-B
- C. Máy có MAC đó nằm ở phía SW-B, đi qua cổng uplink Gi0/1 của SW-A
- D. Máy có MAC đó vừa bị SW-A chặn trên cổng uplink

**Đáp án: C**

**Giải thích:** Dòng trên cổng uplink chỉ cho biết hướng: máy nằm phía switch bên kia. Muốn biết cổng cắm máy phải tra tiếp bảng của SW-B.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ý nghĩa dòng MAC học trên cổng uplink: nó chỉ hướng, không chỉ cổng cắm máy.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Bảng MAC của SW-A và SW-B đều trống. Máy H1 ở Fa0/2 của SW-A gửi frame cho máy H5 ở Fa0/6 của SW-B (hai switch nối uplink Gi0/1). Trình tự nào đúng?

- A. SW-A học H1 ở Fa0/2, gửi tràn (có Gi0/1); SW-B học H1 ở Gi0/1, gửi tràn trừ Gi0/1
- B. SW-A học H5 ở Gi0/1, chỉ gửi ra Gi0/1; SW-B học H5 ở Fa0/6
- C. SW-A gửi tràn mà không học; SW-B học H1 ở Fa0/2 rồi gửi ra Fa0/6
- D. SW-A bỏ frame vì bảng trống; H1 phải gửi lại sau 300 giây

**Đáp án: A**

**Giải thích:** Mỗi switch học MAC nguồn ở cổng vào của chính nó: SW-A ghi H1 ở Fa0/2, SW-B ghi H1 ở Gi0/1. Cả hai chưa biết H5 nên đều gửi tràn trừ cổng vào.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách lần theo một frame qua hai switch: lặp bốn bước cổng vào, học nguồn, tra đích, quyết định trên từng switch.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Hai switch nối uplink Gi0/1 có bảng MAC như sau:

```text
SW-A                       SW-B
CC:00:00:00:00:31  Fa0/2   CC:00:00:00:00:31  Gi0/1
CC:00:00:00:00:35  Gi0/1   CC:00:00:00:00:35  Fa0/6
CC:00:00:00:00:36  Gi0/1   CC:00:00:00:00:36  Fa0/7
```

Frame từ `...:36` gửi `...:35` đi vào SW-B. Frame được xử lý thế nào?

- A. SW-B gửi ra Gi0/1, SW-A gửi ra Fa0/2
- B. SW-B gửi tràn ra mọi cổng trừ Fa0/7
- C. SW-B gửi ra Gi0/1, SW-A lọc frame
- D. SW-B chỉ gửi ra Fa0/6; SW-A không nhận frame

**Đáp án: D**

**Giải thích:** SW-B biết `...:35` ở Fa0/6, khác cổng vào Fa0/7, nên forwarding ra Fa0/6. Frame không đi qua Gi0/1 nên SW-A không thấy.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại trường hợp hai máy cùng nằm sau một switch: frame giữa chúng không đi qua cổng uplink.

## Câu 4 (So sánh – COMPARISON)

Kỹ thuật viên thấy hai trường hợp: (1) cổng uplink Gi0/1 mang 6 MAC; (2) cổng Fa0/9, nơi chỉ cắm một máy bàn, mang 6 MAC. Nhận định nào đúng?

- A. Cả hai đều bất thường vì một cổng chỉ được mang một MAC
- B. Trường hợp 1 bình thường; trường hợp 2 cần kiểm tra vì có thể có switch nhỏ cắm thêm hoặc thiết bị lạ
- C. Trường hợp 1 cần kiểm tra; trường hợp 2 bình thường vì máy bàn có nhiều MAC
- D. Cả hai đều bình thường vì switch học mọi MAC nó thấy

**Đáp án: B**

**Giải thích:** Cổng uplink mang MAC của mọi máy phía switch bên kia nên nhiều MAC là bình thường. Cổng nối một máy mà có nhiều MAC là dấu hiệu cần kiểm tra.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khi nào một cổng mang nhiều MAC là bình thường và khi nào cần kiểm tra.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Laptop L được chuyển từ cổng Fa0/4 của SW-B sang cổng Fa0/15 của SW-A. Trước đó SW-A ghi L ở Gi0/1. Ngay sau khi cắm, khi L chưa gửi frame nào, một máy ở SW-A gửi frame cho L. Dự đoán nào đúng?

- A. SW-A gửi ngay ra Fa0/15 vì đã thấy cáp mới cắm
- B. SW-A gửi tràn ra mọi cổng vì L vừa đổi chỗ
- C. SW-A vẫn gửi ra Gi0/1 theo dòng cũ; dòng chỉ được sửa khi L gửi frame từ Fa0/15 hoặc hết thời gian lưu
- D. SW-A bỏ frame cho tới khi quản trị viên xóa bảng MAC

**Đáp án: C**

**Giải thích:** Switch chỉ học từ MAC nguồn của frame đi vào. Khi L chưa gửi gì từ Fa0/15, SW-A vẫn giữ dòng cũ ở Gi0/1 vì cổng uplink không mất kết nối.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách bảng MAC cập nhật khi máy đổi cổng: cần một frame từ cổng mới, hoặc dòng cũ hết hạn.
