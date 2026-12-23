# Các dải địa chỉ đặc biệt

## 1. Bài toán: hai phiếu báo lỗi lạ

*Hình 1.1: PC-03 tự gán địa chỉ APIPA; gói thử chạy qua lại giữa R-01 và R-02 cho tới khi TTL về 0*

Sáng thứ Hai, Minh nhận hai phiếu báo lỗi. Máy `PC-03` của chị Lan mang địa chỉ `169.254.37.12`, không mở được trang đặt tour. Gói thử từ `PC-01` tới `10.20.2.245` (mạng Wi-Fi khách đang chuẩn bị) không có phản hồi.

Minh định đặt tay địa chỉ cho `PC-03` và khởi động lại hai router. Chị Hạnh ngăn lại: đặt tay chỉ che lỗi cấp địa chỉ; khởi động lại router cắt mạng hai chi nhánh mà tuyến sai vẫn còn.

Minh cần biết các dải địa chỉ đặc biệt và trường TTL trong header IPv4.

## 2. Khái niệm và cơ chế

### 2.1. Bảng các dải địa chỉ đặc biệt

Một số dải IPv4 được dành cho việc riêng, không gán cho máy như địa chỉ thường.

| Dải | Tên gọi | Dùng để làm gì |
|---|---|---|
| `0.0.0.0/8` | Mạng "này" | Không xác định; nguồn của máy chưa có địa chỉ |
| `127.0.0.0/8` | Loopback | Máy gửi cho chính nó |
| `169.254.0.0/16` | APIPA | Máy tự gán khi DHCP thất bại |
| `224.0.0.0/4` | Multicast | Gửi tới một nhóm máy (lớp D) |
| `240.0.0.0/4` | Dự trữ | Thử nghiệm (lớp E), không gán cho máy |
| `255.255.255.255` | Broadcast | Mọi máy trong mạng cục bộ |

- **Loopback** (vòng lặp nội bộ): gói tới `127.x.x.x` không rời khỏi máy. `ping 127.0.0.1` có trả lời nghĩa là chồng giao thức TCP/IP của máy đang chạy.
- **APIPA** (automatic private IP addressing, tự cấp địa chỉ riêng): router không chuyển tiếp dải này nên máy không ra khỏi đường link.
- **Tuyến mặc định** (default route) viết là `0.0.0.0/0`, khớp mọi địa chỉ; khác dải `0.0.0.0/8`.

<!-- static title="Ping loopback chạy thật trên Windows 11 ngày 2026-11-13" -->
```text
> ping -n 2 127.0.0.1
Pinging 127.0.0.1 with 32 bytes of data:
Reply from 127.0.0.1: bytes=32 time<1ms TTL=128
Reply from 127.0.0.1: bytes=32 time<1ms TTL=128
```

<!-- sandbox -->
```python
import ipaddress
for a in ['127.10.20.30', '169.254.37.12', '224.0.0.5']:
    x = ipaddress.ip_address(a)
    print(a, x.is_loopback, x.is_link_local, x.is_multicast)
```

```text
127.10.20.30 True False False
169.254.37.12 False True False
224.0.0.5 False False True
```

### 2.2. Header IPv4 ở mức nhận biết

Mỗi gói IPv4 mở đầu bằng header (phần đầu gói) chứa thông tin điều khiển. Bài này đọc bốn trường.

| Trường | Độ dài | Ý nghĩa |
|---|---|---|
| Version | 4 bit | Phiên bản IP: `0100` = 4 |
| IHL (Internet Header Length) | 4 bit | Độ dài header, đơn vị 4 byte; thường là 5 (20 byte) |
| Total Length | 16 bit | Độ dài cả gói tính bằng byte, tối đa 65.535 |
| TTL (Time to Live) | 8 bit | Số lần gói còn được router chuyển tiếp, tối đa 255 |

- **IHL** lớn nhất là 15, tức header dài nhất 15 × 4 = 60 byte; 20 byte là khi không có phần tùy chọn.
- **Total Length** cho bên nhận biết chuỗi bit của gói dài bao nhiêu.
- **TTL** dài 8 bit nên lớn nhất là 2^8 - 1 = 255, không phải 256.

### 2.3. TTL chống vòng lặp tầng 3

- **Giá trị ban đầu**: máy gửi đặt TTL; Windows dùng 128, như kết quả ping ở mục 2.1.
- **Hop** (bước nhảy): mỗi lần qua một router. Trước khi chuyển tiếp, router giảm TTL đi 1; TTL về 0 thì router hủy gói. Máy đích không chuyển tiếp nên không giảm.
- **Routing loop** (vòng lặp định tuyến): các router chỉ đường cho nhau thành vòng; nhờ TTL, gói chỉ sống hữu hạn.
- **Lớp 2**: frame Ethernet không có TTL nên vòng lặp lớp 2 làm switch treo rất nhanh; switch có quản trị dùng STP (spanning tree protocol) để chống, học sau.

Tên "Time to Live" có từ thời TTL tính bằng giây; nay TTL thực chất là bộ đếm hop.

| Gói từ `PC-01` tới `PC-DN-01` | Rời `PC-01` | Sau `R-01` | Sau `R-02` | `PC-DN-01` nhận |
|---|---|---|---|---|
| TTL | 128 | 127 | 126 | 126 |

### 2.4. Mô phỏng TTL qua chuỗi router

Chọn tình huống rồi bấm Tiếp theo để xem TTL giảm sau mỗi router, khi đường đi đúng và khi tuyến sai làm gói chạy vòng.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt 2.1 (dải đặc biệt), 2.2 (đọc header), 2.3 (TTL trong vòng lặp).

### 3.1. Địa chỉ 169.254.37.12 của PC-03
Tóm tắt: Áp dụng mục 2.1: địa chỉ 169.254.x.x cho biết máy xin địa chỉ qua DHCP thất bại.

Yêu cầu bài toán: `PC-03` mang địa chỉ `169.254.37.12`; mạng HN-NV `10.20.0.0/23` do `R-01` cấp địa chỉ qua DHCP. Địa chỉ này thuộc dải nào?

<!-- sandbox -->
```python
import ipaddress
pc03 = ipaddress.ip_address('169.254.37.12')
print(pc03 in ipaddress.ip_network('169.254.0.0/16'))
print(pc03 in ipaddress.ip_network('10.20.0.0/23'))
```

```text
True
False
```

Địa chỉ thuộc APIPA: DHCP thất bại. Minh kiểm tra cáp tới `SW-01` và dịch vụ DHCP, không đặt tay.

### 3.2. Đọc header gói ping của PC-01
Tóm tắt: Áp dụng mục 2.2: tách byte đầu thành Version và IHL, đọc Total Length và TTL.

Yêu cầu bài toán: Gói ping vừa rời `PC-01` có các byte sau (minh họa, hệ 16). Đọc bốn trường.

<!-- static title="Một số byte trong header gói ping của PC-01 (minh họa)" -->
```text
Byte 1     : 45
Byte 3 - 4 : 00 3C
Byte 9     : 80
```

| Trường | Byte | Giá trị | Ý nghĩa |
|---|---|---|---|
| Version | 4 bit đầu `45` | `0100` = 4 | IPv4 |
| IHL | 4 bit sau `45` | `0101` = 5 | Header 20 byte |
| Total Length | `00 3C` | 60 | Sau header còn 40 byte |
| TTL | `80` | 128 | Chưa qua router nào |

### 3.3. Tuyến sai làm gói chạy vòng
Tóm tắt: Áp dụng mục 2.3: lần theo TTL để biết router nào hủy gói.

Yêu cầu bài toán: Mạng Wi-Fi khách `10.20.2.240/28` chưa nối vào router nào, Minh lại gõ nhầm hai tuyến dưới đây. Lần theo gói từ `PC-01` tới `10.20.2.245`, TTL 128.

<!-- static title="Hai tuyến trỏ vào nhau" -->
```text
R-01: ip route 10.20.2.240 255.255.255.240 10.20.2.226
R-02: ip route 10.20.2.240 255.255.255.240 10.20.2.225
```

| Lần qua router | Router | TTL sau khi giảm | Việc làm |
|---|---|---|---|
| 1 | `R-01` | 127 | Gửi sang `R-02` |
| 2 | `R-02` | 126 | Gửi về `R-01` |
| 127 | `R-01` | 1 | Gửi sang `R-02` |
| 128 | `R-02` | 0 | Hủy gói |

Mỗi gói thử qua đường WAN 127 lần. Cách sửa: xóa tuyến sai trên `R-01`, router này sẽ hủy gói ngay vì không có tuyến khớp.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: ping 127.0.0.1 được nên kết luận cáp mạng tốt

**Tình huống:** `PC-01` mất mạng; Minh chạy `ping 127.0.0.1`, thấy có trả lời, liền ghi "cáp tốt".

**Chạy thử:** rút cáp của `PC-01` rồi thử lại (kết quả minh họa).

| Lệnh trên `PC-01` | Cáp | Kết quả |
|---|---|---|
| `ping 127.0.0.1` | Đang cắm | Có trả lời |
| `ping 127.0.0.1` | Đã rút | Vẫn có trả lời |
| `ping 10.20.0.1` (gateway) | Đã rút | Không có trả lời |

**Vì sao:** theo mục 2.1, gói loopback không rời khỏi máy nên không kiểm tra cáp hay card mạng.

**Cách sửa:** sau loopback, ping tiếp gateway `10.20.0.1` để kiểm tra đường từ card mạng ra ngoài.

### Bảng quyết định

| Dấu hiệu | Nguyên nhân | Việc làm |
|---|---|---|
| Máy mang địa chỉ `169.254.x.x` | DHCP thất bại | Kiểm tra cáp, máy chủ DHCP |
| Ping loopback được, gateway không được | Lỗi từ card mạng ra ngoài | Kiểm tra cáp, cổng switch |
| Gói bị hủy vì TTL về 0 | Vòng lặp tuyến | So tuyến trên từng router |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 5 địa chỉ IPv4 để tôi tự xếp vào dải đặc biệt; chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói TTL lớn nhất là 256, đối chiếu mục 2.2: TTL có 8 bit, 2^8 - 1 = 255.

**Câu 1.** Máy `PC-07` của Sao Biển mang địa chỉ `169.254.80.9`. Kết luận nào đúng?
- A. Máy đang dùng địa chỉ loopback
- B. Máy xin địa chỉ qua DHCP thất bại
- C. Máy đang ở một nhóm multicast
- D. Máy được `R-01` cấp địa chỉ

**Câu 2.** Gói rời `PC-01` với TTL 128, qua 3 router tới máy đích. Máy đích nhận TTL bằng bao nhiêu?
- A. 128
- B. 131
- C. 125
- D. 0

Tài liệu tham khảo
- RFC 791, Internet Protocol: https://www.rfc-editor.org/rfc/rfc791
- RFC 6890, Special-Purpose IP Address Registries: https://www.rfc-editor.org/rfc/rfc6890

Tự học thêm: chạy `ping 127.0.0.1` trên máy mình và đọc giá trị TTL.
