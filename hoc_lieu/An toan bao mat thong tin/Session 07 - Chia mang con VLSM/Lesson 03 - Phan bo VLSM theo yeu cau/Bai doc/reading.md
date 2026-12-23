# Phân bổ VLSM theo yêu cầu

## 1. Bài toán: xếp năm mạng vào một khối

*Hình 1.1: Năm mạng của Sao Biển trong khối được cấp, phần xám là dự phòng*

Sao Biển được cấp khối `10.20.0.0/22`. Minh đã chọn prefix cho năm mạng (HN-NV `/23`, DN-NV `/25`, DN-WIFI `/26`, HN-SRV `/27`, WAN `/30`), giờ cần ghi địa chỉ cụ thể.

Chị Hạnh nhắc hai rủi ro: đặt mạng ở địa chỉ tùy ý thì hai mạng chồng nhau; gõ sai mask trên cổng router thì một phần máy bị router coi là mạng khác.

Minh cần cách chia dần khối và gán địa chỉ cổng router.

## 2. Khái niệm và cơ chế

### 2.1. Cấp mạng lớn trước, chia dần phần còn lại

Bước 2 của VLSM (mặt nạ mạng con có độ dài thay đổi) là phân bổ: chia đôi khối nhiều lần theo danh sách prefix đã sắp từ lớn đến nhỏ.

- **Chia đôi**: mạng `/n` tách thành hai mạng `/(n+1)`; bit vừa mượn bằng 0 cho nửa đầu, bằng 1 cho nửa sau.
- **Cấp nửa đầu** cho mạng lớn nhất còn chờ; nửa sau chia tiếp.
- **Ranh giới khối**: mạng `/n` có 2^(32 - n) địa chỉ, phải bắt đầu ở bội của số đó; cấp lớn trước thì địa chỉ trống kế tiếp luôn đúng ranh giới.

Ví dụ chia khối `192.168.0.0/22` cho L1 đến L5:

| Cấp | Còn trống sau bước |
|---|---|
| L1 `192.168.0.0/23` | `192.168.2.0/23` |
| L2 `192.168.2.0/24` | `192.168.3.0/24` |
| L3 `192.168.3.0/25` | `192.168.3.128/25` |
| L4 `192.168.3.128/27` | `192.168.3.160/27`, `192.168.3.192/26` |
| L5 `192.168.3.160/30` | `192.168.3.164/30`, `192.168.3.168/29`, `192.168.3.176/28`, `192.168.3.192/26` |

Dòng L5 là phần dự phòng; thiếu `/29` và `/28` là quên 24 địa chỉ. Khung dưới cộng và gộp tất cả: tổng 1024, gộp ra đúng khối `/22`, tức không chồng, không thiếu.

<!-- sandbox -->
```python
import ipaddress
cap = ['192.168.0.0/23', '192.168.2.0/24', '192.168.3.0/25', '192.168.3.128/27', '192.168.3.160/30']
du_phong = ['192.168.3.164/30', '192.168.3.168/29', '192.168.3.176/28', '192.168.3.192/26']
mang = [ipaddress.ip_network(m) for m in cap + du_phong]
print(sum(m.num_addresses for m in mang))
print(list(ipaddress.collapse_addresses(mang)))
```

```text
1024
[IPv4Network('192.168.0.0/22')]
```

### 2.2. Mask thập phân và địa chỉ cổng router

Router nhận subnet mask dạng thập phân thay cho `/n`; ví dụ `/23` có octet ba `11111110` = 254.

| Prefix | Mask |
|---|---|
| `/23` | 255.255.254.0 |
| `/24` | 255.255.255.0 |
| `/25` | 255.255.255.128 |
| `/26` | 255.255.255.192 |
| `/27` | 255.255.255.224 |
| `/30` | 255.255.255.252 |

- **Cổng router** thường nhận địa chỉ khả dụng đầu tiên (địa chỉ mạng + 1); đó là default gateway (cổng mặc định) của các máy trong mạng.
- **Máy tính** nhận địa chỉ khả dụng khác, cùng mask. Ví dụ L1: router `192.168.0.1`, một máy `192.168.0.10`.

### 2.3. Lệnh gán địa chỉ cho một cổng router

Các lệnh dưới gõ trong chế độ cấu hình của router Cisco (học ở Session 08), gán địa chỉ cho cổng `g0/1` của `R-01` nối HN-NV `10.20.0.0/23`.

<!-- static title="Gán địa chỉ cổng g0/1 của R-01 cho mạng HN-NV" -->
```text
interface g0/1
no shutdown
ip address 10.20.0.1 255.255.254.0
exit
```

- **`interface g0/1`**: chọn cổng GigabitEthernet 0/1.
- **`no shutdown`**: bật cổng; cổng router Cisco mặc định đang tắt.
- **`ip address`**: gán địa chỉ khả dụng đầu tiên kèm mask của `/23`.
- **`exit`**: thoát phần cấu hình cổng.

### 2.4. Mô phỏng chia dần khối địa chỉ

Chọn tình huống rồi bấm Tiếp theo để xem mạng được cấp và phần còn trống sau từng bước.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ cho Sao Biển áp dụng lần lượt 2.1 (chia khối), 2.2 (mask, cổng router), 2.3 (lệnh).

### 3.1. Phân bổ khối địa chỉ cho Sao Biển
Tóm tắt: Áp dụng mục 2.1: chia đôi dần, cấp lớn trước, ghi đủ dự phòng.

Yêu cầu bài toán: Chia khối `10.20.0.0/22` cho năm mạng; prefix của từng mạng ghi trong cột Cấp.

| Cấp | Nửa sau để lại |
|---|---|
| HN-NV `10.20.0.0/23` | `10.20.2.0/23`, chia tiếp và giữ `10.20.3.0/24` |
| DN-NV `10.20.2.0/25` | `10.20.2.128/25` |
| DN-WIFI `10.20.2.128/26` | `10.20.2.192/26` |
| HN-SRV `10.20.2.192/27` | `10.20.2.224/27` |
| WAN `10.20.2.224/30` | `10.20.2.228/30`, `10.20.2.232/29`, `10.20.2.240/28` |

Dự phòng: ba mạng ở dòng cuối và `10.20.3.0/24`, tổng 284 địa chỉ.

### 3.2. Mask và cổng router của Sao Biển
Tóm tắt: Áp dụng mục 2.2: đổi prefix sang mask, lấy địa chỉ đầu tiên cho cổng router.

Yêu cầu bài toán: Ghi mask và cổng router cho năm mạng; khung dưới in mạng, mask, địa chỉ mạng + 1, broadcast.

<!-- sandbox -->
```python
import ipaddress
for m in ['10.20.0.0/23', '10.20.2.0/25', '10.20.2.128/26', '10.20.2.192/27', '10.20.2.224/30']:
    n = ipaddress.ip_network(m)
    print(n, n.netmask, n.network_address + 1, n.broadcast_address)
```

```text
10.20.0.0/23 255.255.254.0 10.20.0.1 10.20.1.255
10.20.2.0/25 255.255.255.128 10.20.2.1 10.20.2.127
10.20.2.128/26 255.255.255.192 10.20.2.129 10.20.2.191
10.20.2.192/27 255.255.255.224 10.20.2.193 10.20.2.223
10.20.2.224/30 255.255.255.252 10.20.2.225 10.20.2.227
```

Mạng WAN có hai đầu: `R-01` nhận `10.20.2.225`, `R-02` nhận `10.20.2.226`.

### 3.3. Lệnh cho hai cổng còn lại của R-01
Tóm tắt: Áp dụng mục 2.3: mỗi cổng một dòng ip address đúng địa chỉ và mask.

Yêu cầu bài toán: Viết dòng `ip address` cho cổng `g0/0` (WAN `10.20.2.224/30`) và `g0/2` (HN-SRV `10.20.2.192/27`) của `R-01`.

| Cổng | Dòng ip address |
|---|---|
| `g0/0` | `ip address 10.20.2.225 255.255.255.252` |
| `g0/2` | `ip address 10.20.2.193 255.255.255.224` |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp 1: cấp mạng nhỏ trước làm vỡ khối

**Tình huống:** Minh cấp nhỏ trước, đặt mỗi mạng ngay ở địa chỉ trống kế tiếp.

**Chạy thử:**

| Minh ghi | Mạng thật | Kết quả |
|---|---|---|
| WAN `10.20.0.0/30` | `.0` đến `.3` | Đúng |
| HN-SRV `10.20.0.4/27` | `10.20.0.0/27`, `.0` đến `.31` | Chồng lên WAN |

**Vì sao:** theo mục 2.1, `/27` (32 địa chỉ) phải bắt đầu ở bội của 32. Nhảy tới `10.20.0.32/27` thì hết chồng nhưng để lỗ trống `.4` đến `.31`.

**Cách sửa:** sắp lại từ lớn đến nhỏ và cấp như bảng mục 3.1.

### Lỗi thường gặp 2: dùng mask /24 cho mạng /23

**Tình huống:** Minh gõ mask 255.255.255.0 cho cổng `g0/1` nối HN-NV `10.20.0.0/23`.

**Chạy thử:** ba máy HN-NV dùng mask đúng.

| Máy | Router coi là cùng mạng? |
|---|---|
| `10.20.0.10` | Có |
| `10.20.0.255` | Không, với `/24` đây là broadcast |
| `10.20.1.50` | Không, ngoài `10.20.0.0/24` |

**Vì sao:** theo mục 2.2, `/23` dùng 255.255.254.0; mask của `/24` khiến router chỉ nhận nửa đầu, 256 địa chỉ `10.20.1.x` bị coi là mạng khác.

**Cách sửa:** gõ lại mask 255.255.254.0, đối chiếu mục 3.2.

### Bảng quyết định

| Câu hỏi | Cách làm |
|---|---|
| Cấp mạng nào trước? | Mạng nhiều host nhất |
| Mạng `/n` bắt đầu ở đâu? | Bội của 2^(32 - n) |
| Cổng router lấy địa chỉ nào? | Địa chỉ khả dụng đầu tiên |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi một khối /22 và bốn yêu cầu host để tự phân bổ VLSM; chỉ chấm sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI bỏ sót `/29` hoặc `/28` trong dự phòng ở Mục 2, chạy lại khung đầu: tổng phải là 1024.

**Câu 1.** HN-NV đã nhận `10.20.0.0/23`. Mạng `/25` kế tiếp cho DN-NV bắt đầu ở đâu?
- A. `10.20.1.0/25`
- B. `10.20.2.0/25`
- C. `10.20.0.128/25`
- D. `10.20.3.0/25`

**Câu 2.** Cổng `g0/2` của `R-02` nối DN-WIFI `10.20.2.128/26`. Cổng nhận địa chỉ và mask nào?
- A. `10.20.2.1` và 255.255.255.192
- B. `10.20.2.128` và 255.255.255.192
- C. `10.20.2.129` và 255.255.255.192
- D. `10.20.2.129` và 255.255.255.128

Tài liệu tham khảo
- RFC 4632, Classless Inter-domain Routing (CIDR): https://www.rfc-editor.org/rfc/rfc4632
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics

Tự học thêm: cách để `R-01` tới các mạng của `R-02` học ở Session 08.
