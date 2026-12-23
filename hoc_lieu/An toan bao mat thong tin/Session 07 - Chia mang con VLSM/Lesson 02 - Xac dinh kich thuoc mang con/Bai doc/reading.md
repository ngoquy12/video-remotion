# Xác định kích thước mạng con

## 1. Bài toán: danh sách năm mạng của Sao Biển

*Hình 1.1: Năm nhu cầu của Sao Biển đổi thành prefix, xếp từ lớn đến nhỏ, tổng 740 địa chỉ trong khối 1024 địa chỉ*

Chị Hạnh giao cho Minh danh sách nhu cầu để quy hoạch khối `10.20.0.0/22`: đường nối WAN giữa `R-01` và `R-02` cần 2 địa chỉ, máy chủ Hà Nội HN-SRV 20, Wi-Fi khách Đà Nẵng DN-WIFI 60, nhân viên Hà Nội HN-NV 400, nhân viên Đà Nẵng DN-NV 120.

Minh muốn cấu hình router ngay theo thứ tự danh sách. Hai rủi ro: chọn cỡ quá nhỏ thì máy vượt số host tối đa không có địa chỉ; cấp dần mà chưa cộng tổng thì tới mạng cuối mới thấy khối hết chỗ, phải làm lại cấu hình trên cả hai router.

VLSM làm việc này trong bước 1, trước khi cấp địa chỉ: xác định prefix từng mạng, sắp xếp, kiểm tra tổng.

## 2. Khái niệm và cơ chế

### 2.1. Đổi số host cần thành prefix

VLSM có hai bước: bước 1 xác định kích thước (bài này), bước 2 cấp địa chỉ cụ thể (Lesson 03). Với mỗi yêu cầu h host:

- **Tìm k**: số bit host k nhỏ nhất sao cho 2^k - 2 không nhỏ hơn h.
- **Prefix** là 32 - k; mạng con chiếm 2^k địa chỉ trong khối.

Ví dụ của tài liệu gốc trong khối `192.168.0.0/22`: L1 cần 500 host; 2^8 - 2 = 254 chưa đủ, 2^9 - 2 = 510 đủ, nên k = 9 và prefix 32 - 9 = /23.

| Yêu cầu | Số host cần | k | Prefix | Số địa chỉ 2^k |
|---|---|---|---|---|
| L1 | 500 | 9 | /23 | 512 |
| L2 | 200 | 8 | /24 | 256 |
| L3 | 100 | 7 | /25 | 128 |
| L4 | 15 | 5 | /27 | 32 |
| L5 | 2 | 2 | /30 | 4 |

Khung dưới làm lại bảng: vòng `while` tăng k tới khi 2^k - 2 đủ, `.num_addresses - 2` là số host tối đa của mạng tìm được.

<!-- sandbox -->
```python
import ipaddress
yeu_cau = {'L1': 500, 'L2': 200, 'L3': 100, 'L4': 15, 'L5': 2}
for ten, h in yeu_cau.items():
    k = 2
    while 2**k - 2 < h:
        k += 1
    net = ipaddress.ip_network(f'192.168.0.0/{32 - k}')
    print(ten, h, f'/{net.prefixlen}', net.num_addresses - 2)
```
```text
L1 500 /23 510
L2 200 /24 254
L3 100 /25 126
L4 15 /27 30
L5 2 /30 2
```

### 2.2. Sắp xếp từ lớn đến nhỏ

- **Thứ tự**: xếp các yêu cầu theo số địa chỉ giảm dần, tức prefix tăng dần (/23 đứng trước /30). Bước 2 cấp đúng theo thứ tự này.
- **Lý do**: mỗi mạng con phải bắt đầu ở địa chỉ là bội số của kích thước nó, như bốn mạng /25 của `192.168.10.0/23` ở Session 06 bắt đầu ở .10.0, .10.128, .11.0, .11.128. Cấp mạng lớn trước thì mạng sau luôn bắt đầu đúng ranh giới, không để lại khoảng trống lẻ.

- **Cùng prefix**: hai yêu cầu cùng cỡ thì thứ tự giữa chúng không ảnh hưởng. Danh sách L1 đến L5 của tài liệu gốc đã đúng thứ tự.

### 2.3. Kiểm tra tổng có vừa khối

- **Cộng số địa chỉ 2^k** của mọi mạng con (gồm cả địa chỉ mạng gốc và broadcast), không cộng số host cần.
- **So với khối**: khối /n có 2^(32 - n) địa chỉ. Tổng không vượt khối thì vừa, phần dư để dự phòng; tổng vượt khối thì phải giảm nhu cầu hoặc xin khối lớn hơn.
- **Khi đã vừa**: các cỡ đều là lũy thừa của 2 và cấp mạng lớn trước, nên tổng vừa khối thì bước 2 cấp được hết.

| Khối `192.168.0.0/22` | Số địa chỉ |
|---|---|
| L1 đến L5: 512 + 256 + 128 + 32 + 4 | 932 |
| Khối /22 | 1024 |
| Dư | 92 |

### 2.4. Mô phỏng bước 1 của VLSM

Chọn một danh sách yêu cầu rồi bấm Tiếp theo để xem lần lượt: đổi số host ra k, ra prefix, sắp xếp, cộng số địa chỉ, so với khối; ô đỏ báo tổng không vừa.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt trên danh sách của Sao Biển: đổi số host ra prefix (2.1), sắp xếp (2.2), kiểm tra tổng (2.3).

### 3.1. Prefix cho năm mạng của Sao Biển
Tóm tắt: Áp dụng mục 2.1: dò dãy 2^k - 2 cho 2, 20, 60, 400 và 120 host.

Yêu cầu bài toán: Danh sách Minh nhận: WAN 2, HN-SRV 20, DN-WIFI 60, HN-NV 400, DN-NV 120. Tìm prefix từng mạng.

| Mạng | Host cần | Số dò được | Prefix |
|---|---|---|---|
| WAN | 2 | 2 | /30 |
| HN-SRV | 20 | 30 | /27 |
| DN-WIFI | 60 | 62 | /26 |
| HN-NV | 400 | 510 | /23 |
| DN-NV | 120 | 126 | /25 |

### 3.2. Sắp xếp danh sách của Sao Biển
Tóm tắt: Áp dụng mục 2.2: xếp năm mạng theo prefix tăng dần, HN-NV đứng đầu.

Yêu cầu bài toán: Xếp lại năm mạng WAN /30, HN-SRV /27, DN-WIFI /26, HN-NV /23, DN-NV /25 cho bước 2.

| Thứ tự | Mạng | Prefix | Số địa chỉ |
|---|---|---|---|
| 1 | HN-NV | /23 | 512 |
| 2 | DN-NV | /25 | 128 |
| 3 | DN-WIFI | /26 | 64 |
| 4 | HN-SRV | /27 | 32 |
| 5 | WAN | /30 | 4 |

### 3.3. Kiểm tra khối 10.20.0.0/22
Tóm tắt: Áp dụng mục 2.3: tổng 740 địa chỉ, khối có 1024, dư 284.

Yêu cầu bài toán: Năm mạng có prefix /23, /25, /26, /27, /30 nằm trong khối `10.20.0.0/22`. Kiểm tra tổng có vừa không.

512 + 128 + 64 + 32 + 4 = 740, không vượt 1024, dư 284 địa chỉ để dự phòng. Khung dưới cộng lại bằng `.num_addresses`.

<!-- sandbox -->
```python
import ipaddress
prefix = [23, 25, 26, 27, 30]
tong = sum(ipaddress.ip_network(f'10.20.0.0/{p}').num_addresses for p in prefix)
khoi = ipaddress.ip_network('10.20.0.0/22').num_addresses
print(tong, khoi, khoi - tong)
```
```text
740 1024 284
```

Khối vừa; việc cấp địa chỉ cụ thể cho từng mạng theo thứ tự ở 3.2 là bước 2, học ở Lesson 03.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: cộng số host cần thay vì số địa chỉ

**Tình huống:** Minh thử chia mạng cũ `192.168.20.0/24` của Đà Nẵng cho ba nhóm 100, 65 và 20 máy; cộng 100 + 65 + 20 = 185, nhỏ hơn 254, nên kết luận vừa.

**Chạy thử:** cộng theo số địa chỉ của từng mạng con.

| Nhóm | Host cần | Prefix | Số địa chỉ |
|---|---|---|---|
| 1 | 100 | /25 | 128 |
| 2 | 65 | /25 | 128 |
| 3 | 20 | /27 | 32 |
| Tổng | 185 | | 288, vượt 256 của khối /24 |

**Vì sao:** theo mục 2.3, mỗi mạng con chiếm trọn 2^k địa chỉ, gồm cả phần thừa, địa chỉ mạng gốc và broadcast. Nhóm 65 máy hơn 62 nên chiếm cả một /25.

**Cách sửa:** luôn cộng cột số địa chỉ. Nếu nhóm 2 giảm còn 62 máy thì dùng /26: 128 + 64 + 32 = 224, vừa khối; nếu không giảm được thì xin khối lớn hơn.

### Bảng quyết định

| Kết quả kiểm tra | Việc làm tiếp |
|---|---|
| Tổng số địa chỉ không vượt khối | Sang bước 2, cấp theo thứ tự đã sắp |
| Tổng vượt khối, một nhóm chỉ vừa quá ngưỡng 2^k - 2 | Xem lại nhu cầu nhóm đó |
| Tổng vượt khối nhiều | Xin khối có prefix ngắn hơn |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi một khối và 4 yêu cầu số host, hỏi tôi prefix, thứ tự và tổng số địa chỉ. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI cộng số host để kiểm tra khối, đối chiếu bảng ở Mục 4: 185 host nhưng 288 địa chỉ.

**Câu 1.** Khối `172.16.5.0/24` cần ba mạng 50, 50 và 20 host. Tổng số địa chỉ các mạng con chiếm là bao nhiêu?
- A. 120, cộng số host
- B. 124, mỗi mạng thêm 2 địa chỉ
- C. 192, ba mạng /26
- D. 160, hai mạng /26 và một /27

**Câu 2.** Ba yêu cầu 2, 300 và 40 host. Thứ tự cấp đúng ở bước 2 là gì?
- A. 300 (/23), 40 (/26), 2 (/30)
- B. 2 (/30), 40 (/26), 300 (/23)
- C. 40 (/26), 300 (/23), 2 (/30)
- D. Theo thứ tự yêu cầu được gửi tới

Tài liệu tham khảo
- RFC 4632, Classless Inter-domain Routing (CIDR): https://www.rfc-editor.org/rfc/rfc4632
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics

Tự học thêm: lập danh sách nhu cầu địa chỉ cho trường của mình rồi làm bước 1 trong một khối /22.
