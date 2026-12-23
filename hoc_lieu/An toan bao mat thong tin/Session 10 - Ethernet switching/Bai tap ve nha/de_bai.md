# Bài tập về nhà – Session 10: Ethernet Switching

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: LAN văn phòng Hà Nội của công ty du lịch Sao Biển dùng `SW-01` (Cisco Catalyst 2960, 24 cổng FastEthernet 100 Mbps `Fa0/1` đến `Fa0/24`, 2 cổng uplink `Gi0/1`, `Gi0/2`). Trong session này `SW-02` là switch phòng họp ở văn phòng Hà Nội, nối với `SW-01` bằng một sợi cáp giữa hai cổng uplink. Minh là nhân viên hỗ trợ IT, chị Hạnh là quản trị hệ thống. Bảng thiết bị dùng chung cho mọi bài:

| Thiết bị | Địa chỉ MAC | Nối vào |
|---|---|---|
| `PC-01`, `PC-02`, `PC-03` | `AA:00:00:00:00:01`, `AA:00:00:00:00:02`, `AA:00:00:00:00:03` | `SW-01` `Fa0/1`, `Fa0/2`, `Fa0/3` |
| `PC-05`, `PC-06`, `PC-07`, `PC-08` | `AA:00:00:00:00:05` đến `AA:00:00:00:00:08` | `SW-01` `Fa0/5` đến `Fa0/8` |
| `SRV-01` | `AA:00:00:00:00:10` | `SW-01` `Fa0/10` |
| `PRN-01` | `AA:00:00:00:00:50` | `SW-01` `Fa0/12` |
| `R-01`, cổng phía LAN | `AA:00:00:00:00:F1` | `SW-01` `Fa0/24` |
| `SW-02` | không xét | `SW-02` `Gi0/1` nối `SW-01` `Gi0/1` |
| `PC-09`, `PC-11`, `PC-12` | `AA:00:00:00:00:09`, `AA:00:00:00:00:11`, `AA:00:00:00:00:12` | `SW-02` `Fa0/1`, `Fa0/3`, `Fa0/4` |

Quy ước dùng trong mọi bài, trừ khi đề ghi khác:

- Cổng đang hoạt động của `SW-01` (11 cổng): `Fa0/1`, `Fa0/2`, `Fa0/3`, `Fa0/5`, `Fa0/6`, `Fa0/7`, `Fa0/8`, `Fa0/10`, `Fa0/12`, `Fa0/24`, `Gi0/1`. Của `SW-02` (4 cổng): `Fa0/1`, `Fa0/3`, `Fa0/4`, `Gi0/1`. Các cổng khác không cắm thiết bị; `PC-04`, `PC-10` không dùng trong các bài.
- Gửi tràn (flooding) là gửi ra mọi cổng đang hoạt động trừ cổng vào. Khi ghi cổng ra, được viết "mọi cổng trừ `Fa0/5`" nhưng phải ghi kèm số cổng.
- Thời gian lưu (aging time) là 300 giây trên cả hai switch. Mỗi lần switch nhận frame có MAC nguồn X, dòng của X được làm mới (đếm lại thời gian lưu từ 0); dòng bị xóa khi suốt 300 giây không có frame nào mang MAC nguồn X. Không mốc giờ nào trong bài rơi đúng lúc một dòng hết hạn.
- Trong bảng trả lời, được viết tắt MAC bằng hai chữ số cuối, ví dụ `05` cho `AA:00:00:00:00:05`.
- Kết quả lệnh Cisco IOS trong các bài là kết quả minh họa theo định dạng Cisco IOS, không phải kết quả chạy thật. Cột `Vlan` trong kết quả luôn là 1 và không xét trong session này.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí. Ngân hàng không có bài về VLAN, STP, port security.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. SW-01 đang làm việc gì

Mức AI: AI-0.

Chị Hạnh ghi lại 8 sự việc trong một buổi sáng: (1) frame của `PC-05` vào `Fa0/5`, bảng MAC thêm dòng `05` ở `Fa0/5`; (2) bảng có `SRV-01` ở `Fa0/10`, frame từ `PC-02` tới `SRV-01` chỉ ra `Fa0/10`; (3) frame có MAC đích `FF:FF:FF:FF:FF:FF` vào `Fa0/7` ra 10 cổng còn lại; (4) bảng ghi `PC-09`, `PC-11` cùng ở `Gi0/1`, frame từ `PC-11` gửi `PC-09` vào `Gi0/1` không ra cổng nào; (5) chọn đường tới mạng `192.168.20.0/24` theo bảng định tuyến; (6) bảng chưa có `PRN-01`, frame từ `PC-03` tới `PRN-01` ra mọi cổng trừ `Fa0/3`; (7) `PC-05` chuyển sang phòng họp, cắm vào `Fa0/2` của `SW-02`, dòng `05` trên `SW-02` đổi từ `Gi0/1` sang `Fa0/2` ngay khi `PC-05` gửi frame đầu tiên; (8) đổi IP nguồn riêng thành địa chỉ công cộng khi gói tin ra Internet.

Đầu vào: 8 sự việc trên.
Đầu ra: (1) bảng 8 dòng xếp mỗi sự việc vào đúng một nhóm: Học, Forwarding, Flooding, Filtering, Không phải việc của switch; (2) ghi số cổng FastEthernet, tốc độ của chúng, số cổng uplink của `SW-01` và tên cổng đang nối `SW-02`.

| Sự việc | Nhóm | Căn cứ (MAC nguồn, MAC đích hay cổng vào) |
|---|---|---|
| 1 | (?) | (?) |

### C2. Đọc kết quả show mac address-table

Mức AI: AI-0.

Lúc 10:15 Minh chạy lệnh dưới đây trên `SW-01` (kết quả minh họa theo định dạng Cisco IOS). Cisco IOS viết MAC thành ba nhóm 4 chữ số hệ 16 cách nhau bằng dấu chấm, chữ thường.

```text
SW-01#show mac address-table dynamic
          Mac Address Table
-------------------------------------------

Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
   1    aa00.0000.0001    DYNAMIC     Fa0/1
   1    aa00.0000.0003    DYNAMIC     Fa0/3
   1    aa00.0000.0007    DYNAMIC     Fa0/7
   1    aa00.0000.0009    DYNAMIC     Gi0/1
   1    aa00.0000.0010    DYNAMIC     Fa0/10
   1    aa00.0000.0011    DYNAMIC     Gi0/1
   1    aa00.0000.0050    DYNAMIC     Fa0/12
   1    aa00.0000.00f1    DYNAMIC     Fa0/24
Total Mac Addresses for this criterion: 8
```

Đầu vào: kết quả lệnh trên và bảng thiết bị chung.
Đầu ra: (1) bảng 8 dòng; (2) danh sách thiết bị trong bảng chung chưa có dòng; (3) cổng ra của frame `PC-01` gửi `PC-12` lúc 10:15, vì sao; (4) 2 câu: vì sao thiếu dòng không có nghĩa là máy đang tắt.

| Dòng | MAC viết kiểu `AA:00:...` | Thiết bị | Cắm thẳng vào `SW-01` hay nằm sau `SW-02` |
|---|---|---|---|
| 1 | `AA:00:00:00:00:01` | (?) | (?) |

### C3. Forwarding, flooding hay filtering

Mức AI: AI-0.

Bảng MAC của `SW-01` đang có 7 dòng: `01` ở `Fa0/1`, `02` ở `Fa0/2`, `05` ở `Fa0/5`, `10` ở `Fa0/10`, `F1` ở `Fa0/24`, `09` ở `Gi0/1`, `11` ở `Gi0/1`. Trong vài giây, `SW-01` nhận lần lượt 7 frame (cổng vào; MAC nguồn; MAC đích):

- F1: `Fa0/1`; `PC-01`; `SRV-01`.
- F2: `Fa0/6`; `PC-06`; `FF:FF:FF:FF:FF:FF`.
- F3: `Fa0/2`; `PC-02`; `PRN-01`.
- F4: `Gi0/1`; `PC-12`; `PC-09`.
- F5: `Fa0/10`; `SRV-01`; `01:00:5E:00:00:FB` (multicast).
- F6: `Fa0/24`; `R-01`; `PC-11`.
- F7: `Fa0/7`; `PC-07`; `PC-06`.

Đầu vào: bảng MAC và 7 frame trên.
Đầu ra: (1) bảng 7 dòng; (2) số dòng của bảng MAC sau F7 và các dòng mới.

| Frame | Học (thêm / làm mới, dòng nào) | Hành vi | Cổng ra (số cổng) |
|---|---|---|---|
| F1 | (?) | (?) | (?) |

### C4. Dòng nào còn trong bảng

Mức AI: AI-0.

Minh trích nhật ký frame của `SW-01` (dữ liệu minh họa) để kiểm tra thời gian lưu 300 giây. Bảng dưới ghi 6 dòng MAC, lần gần nhất mỗi địa chỉ xuất hiện làm MAC nguồn và lần gần nhất nó xuất hiện làm MAC đích.

| MAC | Cổng | Lần gần nhất làm MAC nguồn | Lần gần nhất làm MAC đích |
|---|---|---|---|
| `01` | `Fa0/1` | 09:00:10 | 09:04:50 |
| `05` | `Fa0/5` | 08:57:40 | 09:03:30 |
| `07` | `Fa0/7` | 09:01:55 | không có |
| `10` | `Fa0/10` | 09:04:30 | 09:04:55 |
| `50` | `Fa0/12` | 08:59:05 | 09:04:40 |
| `F1` | `Fa0/24` | 09:03:00 | 09:04:00 |

Đầu vào: bảng trên, không có frame nào khác trước 09:05:00.
Đầu ra: (1) bảng 6 dòng ghi giờ hết hạn và dòng đó còn hay đã bị xóa lúc 09:05:00; (2) lúc 09:05:00 `PC-03` gửi frame tới `PRN-01`: hành vi và dòng mới; (3) lúc 09:06:00 `PC-05` gửi frame tới `SRV-01`: hành vi, dòng thay đổi và giờ hết hạn mới; (4) bảng MAC lúc 09:07:00 nếu không có frame nào khác.

| MAC | Giờ hết hạn | Lúc 09:05:00 (còn / đã xóa) |
|---|---|---|
| `01` | (?) | (?) |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Chín frame trên SW-01 có mốc thời gian

Mức AI: AI-0.

`SW-01` khởi động xong lúc 08:00:00, bảng MAC trống. Trong 7 phút đầu, switch nhận 9 frame, không có frame nào khác:

| Frame | Giờ | Nguồn (cổng vào) | Đích |
|---|---|---|---|
| 1 | 08:00:05 | `PC-05` (`Fa0/5`) | `SRV-01` |
| 2 | 08:00:06 | `SRV-01` (`Fa0/10`) | `PC-05` |
| 3 | 08:00:20 | `PC-07` (`Fa0/7`) | `FF:FF:FF:FF:FF:FF` |
| 4 | 08:01:00 | `PC-05` (`Fa0/5`) | `SRV-01` |
| 5 | 08:03:30 | `PC-08` (`Fa0/8`) | `PC-07` |
| 6 | 08:05:30 | `PC-01` (`Fa0/1`) | `PC-05` |
| 7 | 08:06:10 | `PC-08` (`Fa0/8`) | `PC-07` |
| 8 | 08:06:12 | `PC-07` (`Fa0/7`) | `PC-08` |
| 9 | 08:07:00 | `PC-05` (`Fa0/5`) | `SRV-01` |

Đầu vào: 9 frame trên.
Đầu ra: (1) bảng 9 dòng; trước khi xử lý mỗi frame, xóa các dòng đã hết hạn; (2) bảng MAC lúc 08:10:40; (3) 2 câu giải thích vì sao frame 9 giống frame 4 mà hành vi khác.

| Frame | Dòng bị xóa trước frame | Học (thêm / làm mới) | Hành vi | Cổng ra | Bảng MAC sau frame (MAC – cổng – hết hạn) |
|---|---|---|---|---|---|
| 1 | (?) | (?) | (?) | (?) | (?) |

### N2. Frame đi qua hai switch nối uplink

Mức AI: AI-0.

`SW-01` và `SW-02` vừa khởi động, cả hai bảng MAC trống. Mọi frame dưới đây diễn ra trong 2 phút, không dòng nào hết hạn. Lần lượt: (1) `PC-01` gửi `PC-11`; (2) `PC-11` gửi `PC-01`; (3) `PC-09` gửi `PC-11`; (4) `PC-12` gửi broadcast; (5) `SRV-01` gửi `PC-09`. Sau đó `SW-01` mất điện vài giây và khởi động lại; `SW-02` không bị ảnh hưởng. Tiếp theo: (6) `PC-05` gửi `PC-01`; (7) `PC-11` gửi `SRV-01`.

Đầu vào: 7 frame và sự kiện khởi động lại.
Đầu ra: (1) bảng 7 dòng, ô của switch không nhận được frame ghi "không nhận"; (2) bảng MAC cuối cùng của mỗi switch; (3) số MAC đang nằm ở cổng `Gi0/1` của `SW-02` lúc cuối và vì sao một cổng chứa được nhiều MAC; (4) frame 6 có tới `PC-09`, `PC-11`, `PC-12` không, vì sao.

| Frame | `SW-01`: học, hành vi, cổng ra | `SW-02`: học, hành vi, cổng ra |
|---|---|---|
| 1 | (?) | (?) |

### N3. PC-05 chuyển vào phòng họp

Mức AI: AI-0.

Lúc 10:00:00, chị Hạnh chuyển `PC-05` vào phòng họp: rút cáp ở `SW-01` `Fa0/5`, cắm vào `SW-02` `Fa0/2` lúc 10:00:30. Từ đây `Fa0/5` của `SW-01` không còn hoạt động, `Fa0/2` của `SW-02` là cổng đang hoạt động. Khi `Fa0/5` mất kết nối, `SW-01` tự xóa dòng của `PC-05`. Bảng MAC của `SW-02` lúc 10:00:00 (MAC; cổng; lần gần nhất làm MAC nguồn): `05`; `Gi0/1`; 09:58:20 – `11`; `Fa0/3`; 09:59:50 – `10`; `Gi0/1`; 09:56:50 – `09`; `Fa0/1`; 09:59:00.

Năm frame: F1 10:01:00 `PC-11` gửi `PC-05`; F2 10:01:30 `PC-05` gửi `PC-11`; F3 10:01:31 `PC-11` gửi `PC-05`; F4 10:02:00 `PC-12` gửi `SRV-01`; F5 10:04:30 `PC-11` gửi `PC-09`.

Đầu vào: bảng MAC và 5 frame trên.
Đầu ra: (1) bảng 5 dòng cho `SW-02`; (2) F1 có tới `PC-05` không, `SW-01` làm gì với F1; (3) nếu `PC-05` không gửi frame nào (không có F2), từ lúc nào frame `PC-11` gửi `PC-05` mới tới được nó, vì sao.

| Frame | Dòng bị xóa trước frame | Học (thêm / làm mới / cập nhật cổng) | Hành vi | Cổng ra | Bảng MAC sau frame |
|---|---|---|---|---|---|
| F1 | (?) | (?) | (?) | (?) | (?) |

### N4. Card mạng nào nhận bản sao

Mức AI: AI-0.

Minh muốn biết frame của một máy có thể tới tay những máy nào. Bảng MAC hiện tại: `SW-01` có `01` ở `Fa0/1`, `02` ở `Fa0/2`, `05` ở `Fa0/5`, `10` ở `Fa0/10`, `F1` ở `Fa0/24`, `09` ở `Gi0/1`; `SW-02` có `09` ở `Fa0/1`, `11` ở `Fa0/3`, `01` ở `Gi0/1`, `10` ở `Gi0/1`. Lần lượt có 5 frame: A `PC-01` gửi `SRV-01`; B `PC-02` gửi `PRN-01`; C `PC-09` gửi `PC-01`; D `SRV-01` gửi broadcast; E `PC-11` gửi `PC-12`. Card mạng nhận frame sẽ so MAC đích với MAC của mình: khớp hoặc là broadcast thì xử lý, không khớp thì bỏ.

Đầu vào: hai bảng MAC và 5 frame.
Đầu ra: (1) bảng 5 dòng; (2) tổng số lần một thiết bị nhận frame không dành cho mình; (3) 2 câu: vì sao dữ liệu nhạy cảm trong LAN vẫn cần mã hóa dù switch không phải Hub.

| Frame | Cổng ra trên `SW-01` | Cổng ra trên `SW-02` | Thiết bị nhận bản sao | Thiết bị xử lý |
|---|---|---|---|---|
| A | (?) | (?) | (?) | (?) |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện giải thích của AI về switch

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Minh hỏi một trợ lý AI "switch xử lý frame thế nào" và nhận câu trả lời sau:

```text
1. Khi nhận một frame, switch ghi địa chỉ MAC đích cùng cổng vào vào bảng MAC.
2. Trên switch Cisco, bảng MAC còn gọi là bảng CAM.
3. Nếu MAC đích có trong bảng và ở cổng khác cổng vào, switch chỉ gửi frame ra cổng đó.
4. Frame broadcast FF:FF:FF:FF:FF:FF chỉ được gửi ra một cổng, cổng nối router, để router xử lý.
5. Khi chưa biết MAC đích, switch gửi tràn frame ra tất cả các cổng, kể cả cổng frame vừa đi vào, để không sót máy nào.
6. Nếu MAC đích nằm ở chính cổng frame đi vào, switch không gửi frame ra cổng nào.
7. Hết thời gian lưu mặc định 300 giây, switch chuyển dòng MAC sang cổng mới mà máy đang dùng.
8. Bảng MAC nằm trên RAM nên khi switch khởi động lại, bảng trống và switch phải học lại.
```

Đầu vào: câu trả lời trên và bảng thiết bị chung.
Đầu ra: (1) chỉ ra mọi dòng sai, mỗi dòng kèm bằng chứng: một chuỗi frame trên `SW-01` lần theo bằng bảng, hoặc ảnh chụp Cisco Packet Tracer ở chế độ Simulation kèm `show mac address-table` sau từng bước; (2) bản đã sửa 8 dòng; (3) bảng nhật ký.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lý do | Bằng chứng |
|---|---|---|---|

### P2. Vì sao lệnh in hay bị gửi tràn

Mức AI: AI-0.

Chị Hạnh thấy frame gửi `PRN-01` thường xuất hiện ở mọi cổng. Nhật ký (minh họa) một buổi sáng: `PC-06` gửi 5 lệnh in tới `PRN-01` lúc 09:00:00, 09:03:00, 09:12:00, 09:20:00, 09:24:00; mỗi lần `PRN-01` trả lời `PC-06` sau 1 giây. `PRN-01` không gửi frame nào khác. Lúc 08:59:00 bảng chưa có dòng của `PRN-01`.

Đầu vào: nhật ký trên.
Đầu ra: (1) bảng 5 dòng ghi lần in, dòng `50` còn hay không khi frame đầu của lần in tới `SW-01`, hành vi; (2) làm lại bảng với thời gian lưu 900 giây; (3) so sánh hai mức 300 và 900 giây: một lợi ích và một bất lợi của mức 900, bất lợi phải dẫn bằng một tình huống máy đổi cổng; (4) 2 câu: frame gửi tràn của lệnh in có nguy cơ gì về bảo mật.

| Lần in | Giờ | Dòng `50` (còn / không) | Hành vi |
|---|---|---|---|
| 1 | 09:00:00 | (?) | (?) |

### P3. MAC của PC-03 xuất hiện ở cổng lạ

Mức AI: AI-1.

Hai kết quả `show mac address-table dynamic` trên `SW-01` (minh họa) cách nhau 5 phút. Lúc 10:15 có dòng `aa00.0000.0003` ở `Fa0/3`. Lúc 10:20 dòng này nằm ở `Fa0/22`, không còn dòng nào ở `Fa0/3`; `Fa0/22` nối ổ mạng trên tường phòng khách chờ, bình thường không ai dùng. Cổng `Gi0/1` lúc 10:20 có 3 MAC `09`, `11`, `12`. Nhân viên dùng `PC-03` báo không mở được trang đặt tour trên `SRV-01` từ 10:18.

Đầu vào: hai kết quả trên.
Đầu ra: (1) giải thích cơ chế làm dòng `03` đổi cổng; (2) bảng ít nhất 2 giả thuyết, mỗi giả thuyết có dấu hiệu ủng hộ và cách kiểm chứng không cần cấu hình thêm trên switch; (3) giải thích vì sao `PC-03` mất kết nối tới `SRV-01`; (4) 3 việc Minh nên làm theo thứ tự, gồm báo cáo cho ai; (5) nhận xét 3 MAC ở `Gi0/1` là bình thường hay bất thường.

| Giả thuyết | Dấu hiệu ủng hộ | Cách kiểm chứng | Kết quả mong đợi nếu đúng |
|---|---|---|---|

### P4. Suy ra sơ đồ từ hai bảng MAC

Mức AI: AI-1.

Phòng họp vừa có thêm khách mời cắm máy. Minh chưa có sơ đồ mới, chỉ có hai bảng MAC (minh họa) lấy cùng lúc. `SW-01`: `01` `Fa0/1`; `10` `Fa0/10`; `F1` `Fa0/24`; `09`, `11`, `12`, `AA:00:00:00:00:41`, `AA:00:00:00:00:42` đều ở `Gi0/1`; `AA:00:00:00:00:61`, `AA:00:00:00:00:62` đều ở `Fa0/20`. `SW-02`: `09` `Fa0/1`; `11` `Fa0/3`; `12` `Fa0/4`; `41` `Fa0/5`; `42` `Fa0/6`; `01`, `10`, `F1`, `61`, `62` đều ở `Gi0/1`.

Đầu vào: hai bảng trên.
Đầu ra: (1) bảng ghi mỗi MAC cắm trực tiếp vào switch nào, cổng nào; (2) sơ đồ vẽ tay hai switch và các thiết bị; (3) vì sao `Gi0/1` có nhiều MAC là bình thường, còn `Fa0/20` có 2 MAC cho thấy điều gì; (4) vì sao một máy có mặt trong bảng của cả hai switch; (5) vì sao không thể dựa vào hai bảng này để liệt kê đủ mọi máy đang cắm.

| MAC | Cắm trực tiếp vào | Cổng | Căn cứ |
|---|---|---|---|

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Thiết kế kịch bản kiểm tra cho lớp

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; kịch bản và đáp án tự làm).

Chị Hạnh cần một kịch bản ngắn để hướng dẫn nhân viên IT mới hiểu switch, dùng đúng `SW-01`, `SW-02` và thiết bị trong bảng chung.

Đầu vào: bảng thiết bị chung, thời gian lưu 300 giây.
Đầu ra: (1) chuỗi 8 đến 10 frame có mốc giờ, bắt đầu từ hai bảng MAC trống; (2) bảng đáp án ghi bảng MAC của cả hai switch sau mỗi frame và cổng ra; (3) bảng đối chiếu cho thấy mỗi sự kiện sau xảy ra ít nhất một lần, ở frame nào: thêm dòng, làm mới, xóa do hết thời gian lưu, cập nhật cổng khi máy đổi cổng, forwarding, flooding do MAC đích chưa biết, flooding do broadcast, filtering; (4) nếu có Cisco Packet Tracer, chụp `show mac address-table` ở 2 bước để đối chiếu.

Tiêu chí: đủ 8 sự kiện; đáp án đúng từng frame; mốc giờ hợp lý, không rơi đúng lúc hết hạn; người khác làm theo được mà không cần hỏi lại.

### S2. Phiếu xử lý sự cố "đổi chỗ xong mất mạng"

Mức AI: AI-1.

Nhân viên Sao Biển hay đổi chỗ ngồi giữa phòng họp và khu làm việc rồi báo "mất mạng vài phút". Chị Hạnh muốn Minh soạn một phiếu một trang để kiểm tra theo thứ tự.

Đầu vào: kiến thức về bảng MAC, thời gian lưu, cách đọc `show mac address-table` và `show mac address-table aging-time` (kết quả minh họa).
Đầu ra: phiếu dạng bảng, mỗi dòng gồm bước kiểm tra, cách kiểm tra (quan sát, hỏi người dùng hoặc lệnh), dấu hiệu bình thường, việc làm khi bất thường. Tối thiểu 6 dòng, đi từ dây cáp, đèn cổng tới bảng MAC của cả hai switch. Kèm 2 lần thử phiếu với 2 tình huống tự đặt, ghi kết quả từng bước.

Tiêu chí: thứ tự hợp lý; mỗi dòng kiểm tra đúng một thứ; dùng đúng cơ chế học MAC nguồn và thời gian lưu; người không chuyên làm theo được.

### S3. Kế hoạch cổng khi mở rộng phòng họp

Mức AI: AI-1.

Sao Biển biến phòng họp thành khu làm việc thứ hai: `SW-02` sẽ có 8 máy tính, 1 máy in và tối đa 4 laptop khách. `SW-02` cũng là Catalyst 2960. Giữa `SW-01` và `SW-02` chỉ dùng một sợi cáp.

Đầu vào: mô tả trên và bảng thiết bị chung.
Đầu ra: (1) bảng kế hoạch cổng của `SW-02` (cổng, thiết bị, ghi chú) và các cổng thay đổi trên `SW-01`; (2) lý do chọn cổng nối hai switch, có so sánh tốc độ; (3) dự đoán số MAC ở cổng nối trên mỗi switch khi mọi thiết bị đã gửi frame trong 5 phút gần nhất, có giải thích; (4) 3 câu: frame giữa hai máy cùng ở `SW-02` có đi qua `SW-01` không và trường hợp nào có.

Tiêu chí: dùng đúng loại cổng của Catalyst 2960; số MAC dự đoán khớp với kế hoạch cổng; giải thích dùng đúng học, forwarding, flooding, filtering; không dùng VLAN, STP làm lý do.

### S4. Quy trình theo dõi bảng MAC hằng tuần

Mức AI: AI-1.

Sau sự cố ở bài P3, chị Hạnh muốn mỗi thứ Hai Minh xem bảng MAC của hai switch và ghi sổ, chỉ dùng lệnh xem, không cấu hình thêm tính năng nào.

Đầu vào: bảng thiết bị chung và lệnh `show mac address-table dynamic`.
Đầu ra: quy trình một trang gồm: (1) bảng MAC chuẩn (MAC, thiết bị, switch, cổng được phép); (2) mẫu sổ ghi mỗi tuần; (3) ít nhất 4 dấu hiệu bất thường cần báo, mỗi dấu hiệu kèm lý do theo cơ chế học MAC; (4) người nhận báo cáo và việc không được tự làm khi chưa có phê duyệt; (5) 2 câu giải thích vì sao một máy không có trong bảng chưa chắc là đã bị rút.

Tiêu chí: bảng chuẩn khớp sơ đồ cổng; dấu hiệu bất thường đúng cơ chế (MAC lạ, MAC đổi cổng, nhiều MAC trên cổng của máy đơn); có bước báo cáo và phê duyệt; sổ ghi dùng được ngay.
