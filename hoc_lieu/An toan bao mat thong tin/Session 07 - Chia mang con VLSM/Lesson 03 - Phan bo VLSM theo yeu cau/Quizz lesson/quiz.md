# Quiz Lesson 03 – Phân bổ VLSM theo yêu cầu

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Kỹ thuật viên cần gán địa chỉ 172.16.4.1 cho một cổng router nối mạng 172.16.4.0/23. Dòng lệnh Cisco IOS nào viết đúng cú pháp và đúng mask?

- A. `ip address 172.16.4.1/23` gõ ngay sau dòng chọn cổng
- B. `ip address 172.16.4.1 255.255.254.0` gõ sau dòng chọn cổng
- C. `ip address 172.16.4.1 255.255.255.0` gõ sau dòng chọn cổng
- D. `interface 172.16.4.1 255.255.254.0` gõ thay cho dòng chọn cổng

**Đáp án: B**

**Giải thích:** Lệnh `ip address` nhận địa chỉ rồi mask dạng thập phân, không nhận ký hiệu `/n`. Prefix /23 có 23 bit 1, octet ba là 11111110 = 254, nên mask là 255.255.254.0.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cú pháp lệnh `ip address <địa chỉ> <mask>` và cách đổi prefix sang mask thập phân.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một công ty nhận khối 172.16.0.0/24 cho ba mạng: A cần /25, B cần /26, C cần /27. Phân bổ theo cách cấp lớn trước, chia dần phần còn lại thì thứ tự đúng là gì?

- A. Cấp C 172.16.0.0/27, rồi B 172.16.0.32/26, rồi A 172.16.0.96/25
- B. Cấp A 172.16.0.128/25, rồi B 172.16.0.0/26, rồi C 172.16.0.64/27
- C. Cấp B 172.16.0.0/26, rồi A 172.16.0.64/25, rồi C 172.16.0.192/27
- D. Cấp A 172.16.0.0/25, rồi B 172.16.0.128/26, rồi C 172.16.0.192/27

**Đáp án: D**

**Giải thích:** Chia /24 thành hai /25, nửa đầu cho A; chia nửa sau 172.16.0.128/25 thành hai /26, nửa đầu cho B; chia 172.16.0.192/26 thành hai /27, nửa đầu cho C. Phần dự phòng là 172.16.0.224/27.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại bước phân bổ VLSM: sắp từ lớn đến nhỏ, mỗi lần chia đôi rồi cấp nửa đầu cho mạng lớn nhất còn chờ.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một kỹ thuật viên kiểm tra bảng phân bổ trong khối 10.5.0.0/24 bằng Python và nhận kết quả:

```text
10.5.0.0/25 255.255.255.128 10.5.0.1 10.5.0.127
10.5.0.128/26 255.255.255.192 10.5.0.129 10.5.0.191
10.5.0.192/27 255.255.255.224 10.5.0.193 10.5.0.223
```

Mỗi dòng gồm mạng, mask, địa chỉ mạng + 1 và broadcast. Cổng router của mạng thứ hai nên nhận địa chỉ nào?

- A. 10.5.0.129, với mask 255.255.255.192
- B. 10.5.0.128, với mask 255.255.255.192
- C. 10.5.0.1, với mask 255.255.255.128
- D. 10.5.0.191, với mask 255.255.255.224

**Đáp án: A**

**Giải thích:** Cổng router thường nhận địa chỉ khả dụng đầu tiên, tức địa chỉ mạng + 1 ở cột ba: 10.5.0.129. Mask đi kèm là 255.255.255.192 của /26; 10.5.0.128 là địa chỉ mạng, 10.5.0.191 là broadcast.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách chọn địa chỉ cổng router: lấy địa chỉ khả dụng đầu tiên của đúng mạng đó, dùng mask của chính prefix đó.

## Câu 4 (So sánh – COMPARISON)

Trong khối 10.9.0.0/24, cần cấp một mạng /30 và một mạng /26. Phương án P cấp /26 trước rồi /30; phương án Q cấp /30 trước rồi /26, mỗi mạng đều bắt đầu đúng ranh giới khối. Hai phương án khác nhau thế nào?

- A. P và Q cho cùng hai mạng 10.9.0.0/26 và 10.9.0.64/30
- B. P để lại lỗ trống giữa hai mạng, Q thì hai mạng nằm liền nhau
- C. P cho hai mạng liền nhau 10.9.0.0/26, 10.9.0.64/30; Q cho 10.9.0.0/30, 10.9.0.64/26, để lỗ trống .4 – .63
- D. Q không cấp được mạng /26 nào vì khối /24 đã vỡ hoàn toàn

**Đáp án: C**

**Giải thích:** Cấp lớn trước thì /30 bắt đầu ngay ở địa chỉ trống kế tiếp 10.9.0.64. Cấp nhỏ trước thì /26 phải bắt đầu ở bội của 64, nên nhảy tới 10.9.0.64 và để lại 60 địa chỉ .4 đến .63 xen giữa.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ranh giới khối: mạng /n phải bắt đầu ở bội của 2^(32 - n), và vì sao cấp mạng lớn trước giữ các mạng liền nhau.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Cổng router nối mạng 10.30.0.0/23 bị gõ `ip address 10.30.0.1 255.255.255.0`. Máy 10.30.1.20 trong mạng đó dùng đúng mask 255.255.254.0. Điều gì xảy ra với máy này?

- A. Không ảnh hưởng, vì router tự sửa mask theo máy tính
- B. Router coi 10.30.1.20 là địa chỉ broadcast của cổng đó
- C. Router coi 10.30.1.20 không thuộc mạng của cổng đó, máy này mất kết nối qua router
- D. Máy đổi sang dùng 10.30.0.20 để khớp với mask của router

**Đáp án: C**

**Giải thích:** Với mask 255.255.255.0, router chỉ coi 10.30.0.0 – 10.30.0.255 là mạng của cổng. Địa chỉ 10.30.1.20 nằm ngoài dải này nên router không coi là cùng mạng, dù máy thuộc đúng mạng /23.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quan hệ prefix và mask: /23 dùng 255.255.254.0; gõ mask của /24 làm router chỉ nhận nửa đầu của mạng.
