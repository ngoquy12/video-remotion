# Quiz Lesson 02 – Prefix Length và Subnet Mask

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên nhận bốn giá trị ghi trong ô Subnet mask của bốn máy. Giá trị nào là subnet mask hợp lệ?

- A. `255.0.255.0`, vì có đủ 4 octet
- B. `255.255.0.255`, vì có ba octet bằng 255
- C. `255.255.240.0`, vì là dãy bit 1 liên tục rồi dãy bit 0 liên tục
- D. `0.0.255.255`, vì có 16 bit 1 như prefix /16

**Đáp án: C**

**Giải thích:** 255.255.240.0 = `11111111.11111111.11110000.00000000`: 20 bit 1 liên tục rồi 12 bit 0, ứng với /20. Các giá trị còn lại có bit 1 xuất hiện sau bit 0.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cấu trúc của subnet mask: dãy bit 1 liên tục ở đầu, sau đó toàn bit 0, không được xen kẽ.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Một máy chủ có địa chỉ `10.1.2.3/8`. Trình tự nào đúng để tìm mạng gốc của máy chủ này?

- A. Đổi /8 thành mask 255.0.0.0, AND từng octet của địa chỉ với mask, được 10.0.0.0
- B. AND địa chỉ với chính nó, rồi lấy 8 bit cuối, được 0.0.0.3
- C. Đổi /8 thành mask 0.0.0.255, AND từng octet, được 0.0.0.3
- D. Lấy octet đầu cộng 8, được mạng gốc 18.0.0.0

**Đáp án: A**

**Giải thích:** Prefix /8 cho mask 255.0.0.0. Octet 1 AND 255 giữ nguyên 10; ba octet còn lại AND 0 thành 0. Mạng gốc là 10.0.0.0.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại hai bước tìm mạng gốc: đổi prefix length thành subnet mask, rồi AND địa chỉ với mask từng octet.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Một học viên ghi phép AND của một địa chỉ với mask như sau:

```text
Địa chỉ  10101100.00010100.00000101.00001010
Mask     11111111.11111111.00000000.00000000
AND      ????????.????????.????????.????????
```

Mạng gốc ở hệ 10 là gì?

- A. `172.20.5.0`
- B. `255.255.0.0`
- C. `172.20.5.10`
- D. `172.20.0.0`

**Đáp án: D**

**Giải thích:** Hai octet đầu gặp bit 1 nên giữ nguyên: `10101100` = 172, `00010100` = 20. Hai octet sau gặp bit 0 nên thành 0. Mạng gốc là 172.20.0.0.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại quy tắc của phép AND: x AND 1 = x, x AND 0 = 0, áp dụng cho từng bit rồi đổi kết quả sang hệ 10.

## Câu 4 (So sánh – COMPARISON)

Có hai cặp máy, mọi máy dùng mask `255.255.255.0`. Cặp thứ nhất: `192.168.5.10` và `192.168.5.200`. Cặp thứ hai: `192.168.5.10` và `192.168.6.10`. So sánh hai cặp.

- A. Cả hai cặp đều cùng LAN vì có chung hai octet đầu 192.168
- B. Cặp thứ nhất cùng LAN, cặp thứ hai khác LAN vì mạng gốc 192.168.5.0 và 192.168.6.0
- C. Cặp thứ hai cùng LAN vì octet cuối giống nhau, cặp thứ nhất khác LAN
- D. Cả hai cặp đều khác LAN vì không máy nào trùng địa chỉ với máy kia

**Đáp án: B**

**Giải thích:** Với mask 255.255.255.0, mạng gốc là ba octet đầu. Cặp thứ nhất đều ra 192.168.5.0 nên cùng LAN; cặp thứ hai ra 192.168.5.0 và 192.168.6.0 nên khác LAN.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách xác định hai máy cùng LAN: AND địa chỉ mỗi máy với mask rồi so hai mạng gốc, không so octet cuối.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Một kỹ thuật viên cấu hình mạng `172.20.0.0/16` và ghi rằng địa chỉ khả dụng cuối cùng là `172.20.0.254`, vì "địa chỉ cuối luôn kết thúc bằng .254". Dự đoán nào đúng?

- A. Sai, địa chỉ khả dụng cuối cùng là 172.20.255.254, vì phần host gồm 16 bit
- B. Đúng, vì mọi mạng đều có địa chỉ khả dụng cuối cùng là .254
- C. Sai, địa chỉ khả dụng cuối cùng là 172.20.255.255
- D. Sai, địa chỉ khả dụng cuối cùng là 172.20.0.255

**Đáp án: A**

**Giải thích:** Với /16, phần host là octet 3 và 4. Broadcast là phần host toàn bit 1: 172.20.255.255. Địa chỉ khả dụng cuối cùng là broadcast - 1 = 172.20.255.254.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách tìm địa chỉ khả dụng cuối cùng: lấy broadcast (phần host toàn bit 1) trừ 1, phần host có thể dài hơn một octet.
