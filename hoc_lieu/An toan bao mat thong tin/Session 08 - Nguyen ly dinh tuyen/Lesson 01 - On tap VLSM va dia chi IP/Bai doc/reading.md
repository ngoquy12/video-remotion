# Ôn tập VLSM và địa chỉ IP

## 1. Bài toán: bài VLSM Minh nộp còn hai lỗi

*Hình 1.1: Khối 192.168.48.0/21 sau khi chia cho năm mạng L1 đến L5, phần xám là dự phòng*

Trước khi cấu hình router, chị Hạnh giao Minh bài ôn: chia khối `192.168.48.0/21` cho L1 500 host, L2 500, L3 200, L4 50 và L5 2 (đường nối hai router R1, R2).

Bài Minh nộp có hai lỗi. Minh cấp L5 trước rồi ghi L4 là `192.168.53.4/26`, khiến L4 chồng lên bốn địa chỉ của L5. Phần dự phòng Minh chỉ ghi hai mạng `/26`, bỏ quên 572 địa chỉ; lần cấp sau dễ cấp trùng hoặc để phí.

Bài này chữa lại từng bước: kích thước, phân bổ, mask, cổng router và phần dự phòng.

## 2. Khái niệm và cơ chế

### 2.1. Bước 1: kích thước và thứ tự cấp

Mỗi yêu cầu chọn số nhỏ nhất trong dãy 2^k - 2 không nhỏ hơn số host cần; k là số bit host, prefix là 32 - k.

<!-- static title="Kích thước năm mạng của bài ôn" -->
```text
Mạng  Host cần  Host tối đa  Bit host  Prefix  Số địa chỉ
L1    500       510          9         /23     512
L2    500       510          9         /23     512
L3    200       254          8         /24     256
L4    50        62           6         /26     64
L5    2         2            2         /30     4
```

- **Sắp từ lớn đến nhỏ**: danh sách trên đã đúng thứ tự; L1 và L2 cùng cỡ thì giữ thứ tự đề.
- **Kiểm tra tổng**: 512 + 512 + 256 + 64 + 4 = 1348 địa chỉ, không vượt 2048 địa chỉ của khối `/21`.
- **Vì sao cấp lớn trước**: mạng `/n` có 2^(32 - n) địa chỉ, phải bắt đầu ở bội của số đó. Cấp lớn trước thì địa chỉ trống kế tiếp luôn là bội của cỡ nhỏ hơn; cấp nhỏ trước thì mạng lớn đến sau phải nhảy qua lỗ trống hoặc chồng lên mạng đã cấp.

### 2.2. Bước 2: chia dần khối, cấp nửa đầu

Khối `/21` cố định 5 bit đầu của octet ba (48 = `00110000`); mượn thêm 2 bit được bốn mạng `/23`.

<!-- static title="Octet ba khi chia 192.168.48.0/21 thành bốn mạng /23" -->
```text
Octet 3   5 bit khối   2 bit mượn   Bit còn lại   Mạng con
48        00110        00           0             192.168.48.0/23  cấp L1
50        00110        01           0             192.168.50.0/23  cấp L2
52        00110        10           0             192.168.52.0/23  chia tiếp
54        00110        11           0             192.168.54.0/23  dự phòng
```

<!-- static title="Chia dần khối 192.168.48.0/21, cấp nửa đầu" -->
```text
Bước  Chia                              Cấp                    Còn trống sau bước
1     /21 thành bốn /23                 L1 192.168.48.0/23     192.168.52.0/23
                                        L2 192.168.50.0/23     192.168.54.0/23
2     192.168.52.0/23 thành hai /24     L3 192.168.52.0/24     192.168.53.0/24, 192.168.54.0/23
3     192.168.53.0/24 thành bốn /26     L4 192.168.53.0/26     192.168.53.64/26, .128/26, .192/26
                                                               192.168.54.0/23
4     192.168.53.64/26 chia đôi         L5 192.168.53.64/30    phần dự phòng, xem mục 2.3
      bốn lần tới /30
```

- **Cấp nửa đầu**: sau mỗi lần chia, mạng đang chờ nhận nửa đầu; nửa sau chia tiếp hoặc để dự phòng.

### 2.3. Mask, cổng router và phần dự phòng

<!-- static title="Bảng mạng con của bài 192.168.48.0/21" -->
```text
Mạng  Mạng con           Mask              Khả dụng đầu – cuối   Broadcast  Cổng router
L1    192.168.48.0/23    255.255.254.0     .48.1 – .49.254       .49.255    R1 g0/1 .48.1
L2    192.168.50.0/23    255.255.254.0     .50.1 – .51.254       .51.255    R1 g0/2 .50.1
L3    192.168.52.0/24    255.255.255.0     .52.1 – .52.254       .52.255    R2 g0/1 .52.1
L4    192.168.53.0/26    255.255.255.192   .53.1 – .53.62        .53.63     R2 g0/2 .53.1
L5    192.168.53.64/30   255.255.255.252   .53.65 – .53.66       .53.67     R1 g0/0 .53.65
                                                                            R2 g0/0 .53.66
```

- **Cổng router** nhận địa chỉ khả dụng đầu tiên, là default gateway (cổng mặc định) của máy trong mạng; ví dụ máy L1 `192.168.48.10`, mask 255.255.254.0, gateway `192.168.48.1`.
- **Mạng nối hai router** `/30` chỉ có hai địa chỉ khả dụng: R1 nhận .65, R2 nhận .66; .67 là broadcast.
- **Phần dự phòng** gồm mọi nửa sau chưa cấp: 1348 + 700 = 2048, đúng khối `/21`. Hai mạng `/26` cuối gộp được thành một `/25`.

<!-- static title="Phần dự phòng của khối 192.168.48.0/21" -->
```text
Mạng                 Số địa chỉ
192.168.53.68/30     4
192.168.53.72/29     8
192.168.53.80/28     16
192.168.53.96/27     32
192.168.53.128/26    64
192.168.53.192/26    64
192.168.54.0/23      512
Tổng                 700
```

### 2.4. Mô phỏng chia khối 192.168.48.0/21

Chọn tình huống rồi bấm Tiếp theo để xem mạng vừa cấp và phần còn trống sau từng bước, lỗi L4 chồng lên L5, và cách cộng đủ phần dự phòng.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ trên khối của Sao Biển, giả sử Wi-Fi khách Đà Nẵng (DN-WIFI) cần 100 host thay vì 60: 3.1 áp dụng mục 2.1 (kích thước), 3.2 áp dụng mục 2.2 (chia khối), 3.3 áp dụng mục 2.3 (cổng router, dự phòng).

### 3.1. Kích thước khi DN-WIFI cần 100 host
Tóm tắt: Áp dụng mục 2.1: 100 host cần /25, danh sách sắp lại và vẫn vừa khối /22.

Yêu cầu bài toán: Khối `10.20.0.0/22` (1024 địa chỉ) cho HN-NV 400 host, DN-NV 120, DN-WIFI 100 (giả sử), HN-SRV 20, WAN 2. Tìm prefix, thứ tự cấp và kiểm tra tổng.

<!-- static title="Kích thước và thứ tự cấp khi DN-WIFI cần 100 host" -->
```text
Thứ tự  Mạng     Host cần  Host tối đa  Prefix  Số địa chỉ
1       HN-NV    400       510          /23     512
2       DN-NV    120       126          /25     128
3       DN-WIFI  100       126          /25     128
4       HN-SRV   20        30           /27     32
5       WAN      2         2            /30     4
```

Tổng 804 địa chỉ, không vượt 1024 nên vừa khối.

### 3.2. Phân bổ lại khối 10.20.0.0/22
Tóm tắt: Áp dụng mục 2.2: chia đôi dần, DN-WIFI nhận trọn nửa sau của 10.20.2.0/24.

Yêu cầu bài toán: Chia khối `10.20.0.0/22` cho năm prefix vừa sắp (`/23`, `/25`, `/25`, `/27`, `/30`), ghi phần còn trống sau mỗi lần cấp.

<!-- static title="Phân bổ khối 10.20.0.0/22 khi DN-WIFI cần 100 host" -->
```text
Cấp                       Còn trống sau khi cấp
HN-NV   10.20.0.0/23      10.20.2.0/23
DN-NV   10.20.2.0/25      10.20.2.128/25, 10.20.3.0/24
DN-WIFI 10.20.2.128/25    10.20.3.0/24
HN-SRV  10.20.3.0/27      10.20.3.32/27, 10.20.3.64/26, 10.20.3.128/25
WAN     10.20.3.32/30     10.20.3.36/30, 10.20.3.40/29, 10.20.3.48/28,
                          10.20.3.64/26, 10.20.3.128/25
```

### 3.3. Cổng router và dự phòng sau khi đổi
Tóm tắt: Áp dụng mục 2.3: đổi một yêu cầu thì cổng router của HN-SRV và WAN cũng đổi.

Yêu cầu bài toán: So cổng router và dự phòng giữa kế hoạch thật (DN-WIFI 60 host) và bản giả sử 100 host.

<!-- static title="Cổng router và dự phòng: kế hoạch thật và bản giả sử" -->
```text
Mục                        Kế hoạch thật                Giả sử DN-WIFI 100 host
DN-WIFI, R-02 g0/2         10.20.2.129 255.255.255.192  10.20.2.129 255.255.255.128
HN-SRV,  R-01 g0/2         10.20.2.193 255.255.255.224  10.20.3.1   255.255.255.224
WAN, R-01 g0/0 và R-02 g0/0 10.20.2.225 và 10.20.2.226   10.20.3.33 và 10.20.3.34
Dự phòng                   1024 - 740 = 284 địa chỉ     1024 - 804 = 220 địa chỉ
```

Lesson 02 cấu hình theo kế hoạch thật. Chốt bảng phân bổ trước khi gõ lệnh, vì đổi một yêu cầu kéo theo đổi địa chỉ cổng router.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp 1: cấp L5 trước L4

**Tình huống:** Minh thấy L5 chỉ cần 4 địa chỉ nên cấp L5 `192.168.53.0/30` trước, rồi ghi L4 là `192.168.53.4/26`.

**Chạy thử:** xét dải địa chỉ thật của từng dòng.

| Minh ghi | Dải địa chỉ thật | Kết quả |
|---|---|---|
| L5 .53.0/30 | .53.0 – .53.3 | Đúng |
| L4 .53.4/26 | .53.0 – .53.63 (mạng .53.0/26) | Chồng L5 |
| L4 dời tới .53.64/26 | .53.64 – .53.127 | Hết chồng, bỏ phí .53.4 – .53.63 |

**Vì sao:** theo mục 2.1, mạng `/26` có 64 địa chỉ nên phải bắt đầu ở bội của 64 (octet bốn là 0, 64, 128 hoặc 192); .4 không phải bội của 64.

**Cách sửa:** cấp L4 trước tại `192.168.53.0/26`, rồi L5 tại `192.168.53.64/30` như bảng mục 2.2.

### Lỗi thường gặp 2: phần dự phòng chỉ ghi hai mạng /26

**Tình huống:** Minh ghi phần dự phòng là `192.168.53.128/26` và `192.168.53.192/26`.

**Chạy thử:** cộng dồn số địa chỉ, khối `/21` phải đủ 2048.

| Phần | Số địa chỉ | Cộng dồn |
|---|---|---|
| Năm mạng đã cấp | 1348 | 1348 |
| Hai mạng `/26` Minh ghi | 128 | 1476 |
| Bỏ sót `/30`, `/29`, `/28`, `/27` | 60 | 1536 |
| Bỏ sót `/23` cuối | 512 | 2048 |

**Vì sao:** theo mục 2.2, mỗi lần chia để lại một nửa sau; bước 1 để lại `192.168.54.0/23`, bước 4 để lại bốn mạng nhỏ.

**Cách sửa:** ghi đủ bảy mạng như mục 2.3; mỗi khi xong một bài phân bổ, cộng đã cấp với dự phòng để thấy ngay chỗ thiếu.

### Bảng quyết định

| Câu hỏi | Cách làm |
|---|---|
| Mạng cần h host dùng prefix nào? | Số nhỏ nhất của dãy 2^k - 2 không nhỏ hơn h, prefix 32 - k |
| Cấp mạng nào trước? | Mạng nhiều host nhất |
| Mạng `/n` bắt đầu ở đâu? | Bội của 2^(32 - n) |
| Cổng router lấy địa chỉ nào? | Địa chỉ khả dụng đầu tiên |
| Dự phòng đã đủ chưa? | Đã cấp cộng dự phòng bằng số địa chỉ của khối |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi một khối /21 và năm yêu cầu host để tôi tự phân bổ VLSM; chỉ chấm sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI chấm phần dự phòng của bài `/21` mà thiếu `192.168.54.0/23`, cộng lại như bảng Lỗi 2 ở Mục 4: tổng phải là 2048.

**Câu 1.** L3 nhận `192.168.52.0/24`. Cổng `g0/1` của R2 nối L3 nhận địa chỉ và mask nào?
- A. `192.168.52.0` và 255.255.255.0
- B. `192.168.52.1` và 255.255.254.0
- C. `192.168.52.1` và 255.255.255.0
- D. `192.168.52.254` và 255.255.255.192

**Câu 2.** Giả sử L4 cần 70 host thay vì 50; L1, L2, L3 giữ nguyên. L4 dùng prefix nào và bắt đầu ở đâu?
- A. `/26`, tại `192.168.53.0`
- B. `/25`, tại `192.168.53.0`
- C. `/25`, tại `192.168.53.64`
- D. `/24`, tại `192.168.54.0`

Tài liệu tham khảo
- RFC 4632, Classless Inter-domain Routing (CIDR): https://www.rfc-editor.org/rfc/rfc4632
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics

Tự học thêm: Lesson 02 dùng bảng mục 2.3 để gán địa chỉ cho cổng R1, R2.
