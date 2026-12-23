# Quiz Lesson 02 – Cấu hình địa chỉ trên Router

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên đang ở dấu nhắc `Branch#` của router Cisco và cần đổi cấu hình của cả router. Lệnh nào đưa vào chế độ cấu hình chung?

- A. `enable`
- B. `interface g0/0`
- C. `configure terminal`
- D. `hostname Branch`

**Đáp án: C**

**Giải thích:** `configure terminal` đưa từ chế độ đặc quyền (`Branch#`) vào cấu hình chung, dấu nhắc thành `Branch(config)#`. `enable` dùng ở chế độ người dùng; `interface` và `hostname` chỉ gõ được khi đã ở cấu hình chung.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại thứ tự các chế độ dòng lệnh của Cisco IOS: người dùng, đặc quyền, cấu hình chung, cấu hình cổng, và lệnh chuyển giữa chúng.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Router mới ở dấu nhắc `Router>`. Cần gán `172.16.4.1/24` cho cổng `g0/1` và bật cổng. Trình tự lệnh nào đúng?

- A. `enable`, `configure terminal`, `interface g0/1`, `ip address 172.16.4.1 255.255.255.0`, `no shutdown`
- B. `configure terminal`, `enable`, `interface g0/1`, `ip address 172.16.4.1 255.255.255.0`, `no shutdown`
- C. `enable`, `interface g0/1`, `configure terminal`, `ip address 172.16.4.1 255.255.255.0`, `no shutdown`
- D. `enable`, `configure terminal`, `ip address 172.16.4.1 255.255.255.0`, `interface g0/1`, `no shutdown`

**Đáp án: A**

**Giải thích:** Phải vào chế độ đặc quyền, rồi cấu hình chung, rồi chọn cổng; chỉ khi ở `Router(config-if)#` thì `ip address` và `no shutdown` mới áp dụng cho cổng `g0/1`.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại đường đi qua các dấu nhắc: `enable` trước `configure terminal`, và phải chọn cổng bằng `interface` trước khi gán địa chỉ.

## Câu 3 (Đọc kết quả – CODE_TRACE)

Kết quả minh họa theo định dạng Cisco IOS của một router:

```text
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     172.16.0.1      YES manual up                    up
GigabitEthernet0/1     172.16.4.1      YES manual administratively down down
GigabitEthernet0/2     unassigned      YES unset  administratively down down
```

Cổng nào đã được gán địa chỉ nhưng còn thiếu lệnh bật cổng?

- A. Chỉ `GigabitEthernet0/0`
- B. Chỉ `GigabitEthernet0/2`
- C. Cả `GigabitEthernet0/1` và `GigabitEthernet0/2`
- D. Chỉ `GigabitEthernet0/1`

**Đáp án: D**

**Giải thích:** `GigabitEthernet0/1` có địa chỉ `172.16.4.1`, Method `manual`, nhưng Status là administratively down nên thiếu `no shutdown`. `GigabitEthernet0/2` cũng tắt nhưng còn `unassigned`, tức chưa được gán địa chỉ.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đọc `show ip interface brief`: cột IP-Address cho biết đã gán địa chỉ chưa, cột Status cho biết cổng đã bật chưa.

## Câu 4 (So sánh – COMPARISON)

Trên hai router, cổng `g0/1` của router thứ nhất hiện Status administratively down, cổng `g0/1` của router thứ hai hiện Status down. Hai trạng thái này khác nhau thế nào?

- A. Hai trạng thái như nhau, đều do cổng chưa được gán địa chỉ IP
- B. Administratively down là cổng tắt bằng lệnh; down là cổng đã bật nhưng không có tín hiệu
- C. Administratively down là lỗi cáp; down là cổng đang tắt bằng lệnh shutdown
- D. Down là cổng đã bật và hoạt động; administratively down là cổng sai mask

**Đáp án: B**

**Giải thích:** Administratively down nghĩa là cổng đang tắt bằng cấu hình, sửa bằng `no shutdown`. Down nghĩa là cổng đã bật nhưng không có tín hiệu, cần kiểm tra cáp và thiết bị ở đầu bên kia.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại ý nghĩa cột Status: phân biệt cổng bị tắt bằng lệnh với cổng đã bật nhưng mất tín hiệu.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Ở chế độ cấu hình cổng `g0/2`, một kỹ thuật viên gõ `no shutdown` trước rồi mới gõ `ip address 10.9.0.1 255.255.255.0`. Đồng nghiệp nói địa chỉ sẽ không được áp dụng vì sai thứ tự. Kết quả thực tế là gì?

- A. Đúng như đồng nghiệp nói, cổng bật nhưng vẫn ghi `unassigned`
- B. Router báo lỗi ở dòng `ip address` vì cổng đã bật thì không đổi được
- C. Cả hai lệnh đều có hiệu lực, cổng có địa chỉ `10.9.0.1` và được bật
- D. Router tự tắt cổng lại khi nhận lệnh `ip address` gõ sau `no shutdown`

**Đáp án: C**

**Giải thích:** Trong chế độ cấu hình cổng, `no shutdown` và `ip address` là hai thiết lập độc lập; gõ lệnh nào trước thì cổng vẫn có địa chỉ `10.9.0.1` và ở trạng thái bật.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại vai trò của từng lệnh trong cấu hình cổng: `ip address` gán địa chỉ, `no shutdown` bật cổng, thứ tự giữa hai lệnh không làm thay đổi kết quả.
