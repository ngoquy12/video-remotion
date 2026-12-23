# Quiz Lesson 01 – Ôn tập VLSM và địa chỉ IP

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên ghi bảng phân bổ cho chi nhánh, mạng con là `172.16.6.0/23`. Cột mask thập phân của dòng này phải ghi giá trị nào?

- A. 255.255.255.0
- B. 255.255.254.0
- C. 255.255.252.0
- D. 255.255.255.254

**Đáp án: B**

**Giải thích:** Prefix `/23` gồm 23 bit 1: hai octet đầu 255, octet ba `11111110` = 254, octet bốn 0. Mask 255.255.255.0 là của `/24`, 255.255.252.0 là của `/22`.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đổi prefix sang mask thập phân: đếm số bit 1, octet nào có 7 bit 1 thì bằng 254.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một kỹ thuật viên nhận khối `10.1.0.0/22` cho ba mạng theo thứ tự danh sách: kho 30 host, văn phòng 300 host, đường nối hai router 2 host. Trình tự phân bổ VLSM nào đúng?

- A. Cấp kho trước vì đứng đầu danh sách, sau đó văn phòng, cuối cùng là đường nối
- B. Cấp đường nối trước vì nhỏ nhất, sau đó là kho, cuối cùng là mạng văn phòng
- C. Chia khối thành bốn mạng `/24` bằng nhau rồi gán lần lượt theo thứ tự danh sách
- D. Đổi số host ra prefix, sắp văn phòng, kho, đường nối rồi chia dần, cấp nửa đầu

**Đáp án: D**

**Giải thích:** VLSM bắt đầu bằng việc đổi số host ra prefix (`/23`, `/27`, `/30`), sắp từ lớn đến nhỏ, rồi chia dần khối và cấp nửa đầu cho mạng lớn nhất còn chờ. Chia đều thành `/24` không chứa nổi 300 host.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai bước của VLSM: xác định kích thước rồi sắp từ lớn đến nhỏ, sau đó mới chia khối theo thứ tự đã sắp.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Khối `172.20.8.0/23` đã được cấp như sau:

```text
Mạng   Mạng con          Mask
P1     172.20.8.0/24     255.255.255.0
P2     172.20.9.0/26     255.255.255.192
P3     172.20.9.64/30    255.255.255.252
```

Danh sách nào là phần dự phòng đầy đủ của khối?

- A. `172.20.9.68/30`, `172.20.9.72/29`, `172.20.9.80/28`, `172.20.9.96/27`, `172.20.9.128/25`
- B. `172.20.9.128/26`, `172.20.9.192/26`
- C. `172.20.9.68/30`, `172.20.9.128/25`
- D. `172.20.9.64/26`, `172.20.9.128/25`

**Đáp án: A**

**Giải thích:** Chia `172.20.9.64/26` tới `/30` để lại bốn nửa sau `/30`, `/29`, `/28`, `/27` (60 địa chỉ), cộng `172.20.9.128/25` (128 địa chỉ). Đã cấp 324 cộng dự phòng 188 bằng 512, đúng khối `/23`. Phương án D tính cả P3 vào dự phòng.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách ghi phần dự phòng: liệt kê mọi nửa sau chưa cấp và kiểm tra tổng đã cấp cộng dự phòng bằng số địa chỉ của khối.

## Câu 4 (So sánh – COMPARISON)

Khối `10.4.0.0/22` cần cho bốn mạng: 500, 100, 50 và 2 host. Phương án thứ nhất chia đều thành bốn mạng `/24`; phương án thứ hai dùng VLSM. Điểm khác nhau chính là gì?

- A. Chia đều tiết kiệm hơn vì mọi mạng cùng mask, VLSM để thừa nhiều địa chỉ hơn
- B. Hai phương án như nhau vì cùng dùng hết 1024 địa chỉ của khối `/22`
- C. Chia đều không chứa nổi 500 host; VLSM cấp `/23`, `/25`, `/26`, `/30` và còn dự phòng
- D. VLSM chỉ dùng được khi mọi mạng có số host bằng nhau, chia đều thì không cần

**Đáp án: C**

**Giải thích:** Mỗi mạng `/24` có tối đa 254 host nên mạng 500 host không vừa. VLSM cấp đúng cỡ từng mạng: 512 + 128 + 64 + 4 = 708 địa chỉ, còn 316 địa chỉ dự phòng.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ý nghĩa của VLSM: mỗi mạng con có prefix riêng theo số host cần, nên vừa đủ cho mạng lớn vừa không phí địa chỉ cho mạng nhỏ.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một kỹ thuật viên ghi mạng 50 host là `192.168.7.32/26`, trong khi `192.168.7.0/27` đã cấp cho mạng khác. Dòng ghi này dẫn tới điều gì?

- A. Không sao, mạng `/26` này gồm các địa chỉ từ .32 tới .95 và không chạm `/27` kia
- B. Sai ranh giới: với `/26`, địa chỉ .32 thuộc mạng `192.168.7.0/26`, chồng lên `/27` kia
- C. Không sao, router tự dời mạng sang `192.168.7.64/26` để tránh chồng địa chỉ
- D. Sai mask: mạng 50 host phải dùng `/27` vì `/27` có đủ 62 địa chỉ khả dụng

**Đáp án: B**

**Giải thích:** Mạng `/26` có 64 địa chỉ nên phải bắt đầu ở bội của 64 trong octet bốn (0, 64, 128, 192). Địa chỉ .32 với prefix `/26` thuộc mạng `192.168.7.0/26` (.0 tới .63), chồng lên `192.168.7.0/27`. Mạng `/27` chỉ có 30 host khả dụng.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ranh giới khối: mạng `/n` có 2^(32 - n) địa chỉ và phải bắt đầu ở bội của số đó; cấp mạng lớn trước để tránh lỗi này.
