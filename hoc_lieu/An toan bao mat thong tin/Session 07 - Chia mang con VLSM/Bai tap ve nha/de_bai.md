# Bài tập về nhà – Session 07: Chia mạng con VLSM

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: công ty du lịch Sao Biển mở rộng nên quy hoạch lại địa chỉ. Văn phòng Hà Nội có router `R-01`, chi nhánh Đà Nẵng có `R-02`; các văn phòng mới trong bài này dùng router riêng (`R-03` Hải Phòng, `R-04` Vinh, `R-05` Đà Lạt). Mỗi văn phòng mới nhận từ phòng IT tập đoàn một khối địa chỉ riêng và mọi mạng con phải nằm trong khối đó. Minh là nhân viên hỗ trợ IT, chị Hạnh là quản trị hệ thống.

Quy ước dùng trong mọi bài, trừ khi đề ghi khác:

- Số host cần của một mạng đã gồm cổng router của mạng đó.
- Phân bổ theo VLSM: cấp mạng lớn trước, mỗi mạng bắt đầu ở địa chỉ trống kế tiếp; phần còn lại ghi thành các mạng dự phòng.
- Cổng router nhận địa chỉ khả dụng đầu tiên của mạng con. Với đường WAN `/30`, router của văn phòng mới dùng địa chỉ khả dụng thứ hai, đầu bên kia (`R-01`) dùng địa chỉ khả dụng đầu tiên.
- Mask ghi ở dạng thập phân, ví dụ 255.255.255.0.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài, có các bước tính tay. Được dùng thêm module `ipaddress` của Python để tự kiểm tra lại, nhưng phải ghi lệnh đã chạy. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Chọn kích thước mạng con cho tám nhóm thiết bị

Mức AI: AI-0.

Chị Hạnh gửi Minh danh sách tám nhóm thiết bị cần địa chỉ ở các văn phòng: (1) đường WAN giữa hai router: 2 host; (2) phòng kế toán: 9; (3) phòng điều hành tour: 30; (4) phòng kinh doanh: 31; (5) Wi-Fi sảnh khách: 62; (6) camera an ninh: 120; (7) nhân viên một chi nhánh lớn: 255; (8) Wi-Fi hội nghị khách hàng: 700. Mỗi nhóm cần một mạng con riêng, cỡ nhỏ nhất vừa đủ.

Đầu vào: tám số host trên.
Đầu ra: bảng 8 dòng ghi số host tối đa được chọn trên dãy 2^k - 2, số bit host k, prefix và số địa chỉ khả dụng còn trống sau khi đủ nhu cầu. Dưới bảng, viết 2 câu giải thích vì sao nhóm (3) và nhóm (4) chỉ chênh nhau 1 host mà prefix khác nhau.

| Nhóm | Số host cần | Số host tối đa chọn | k | Prefix | Còn trống |
|---|---|---|---|---|---|
| (1) | 2 | 2 | 2 | /30 | 0 |

### C2. Bảng prefix và mask thập phân

Mức AI: AI-0.

Trước khi cấu hình router cho các văn phòng mới, Minh cần một bảng tra để không gõ sai mask. Thiết bị Cisco nhận mask dạng thập phân chứ không nhận ký hiệu `/n`.

Đầu vào: (1) tám prefix `/19`, `/20`, `/21`, `/23`, `/25`, `/26`, `/28`, `/30`; (2) bốn mask đồng nghiệp ghi trong sổ tay: 255.255.192.0, 255.255.255.224, 255.255.255.248, 255.255.253.0.
Đầu ra: (1) bảng 8 dòng ghi mask thập phân, octet chứa ranh giới viết ở hệ 2, tổng số địa chỉ, số host tối đa; (2) bảng 4 dòng ghi prefix tương ứng của từng mask, hoặc ghi "không hợp lệ" kèm lý do không quá 15 từ nếu mask đó không phải dãy 1 liên tục rồi dãy 0 liên tục.

| Prefix | Mask thập phân | Octet ranh giới (hệ 2) | Tổng số địa chỉ | Số host tối đa |
|---|---|---|---|---|
| `/22` | 255.255.252.0 | octet 3: `11111100` | 1024 | 1022 |

| Mask | Prefix hoặc "không hợp lệ" | Lý do (nếu không hợp lệ) |
|---|---|---|
| 255.255.255.0 | `/24` | |

### C3. Bước 1 cho văn phòng Cần Thơ

Mức AI: AI-0.

Sao Biển mở văn phòng Cần Thơ. Phòng IT tập đoàn cấp khối `172.16.64.0/23`. Văn phòng cần sáu mạng: CT-NV (nhân viên) 220 host, CT-WIFI (Wi-Fi khách) 100, CT-KHO (thiết bị kho) 50, CT-CAM (camera) 25, CT-SRV (máy chủ) 10, WAN nối `R-01` 2. Bài này chỉ làm bước 1 của VLSM, chưa ghi địa chỉ cụ thể.

Đầu vào: khối và sáu nhu cầu trên.
Đầu ra: (1) bảng sáu mạng đã sắp từ lớn đến nhỏ, ghi prefix, số địa chỉ của mạng con và tổng cộng dồn; (2) kết luận khối có đủ chỗ không và còn dư bao nhiêu địa chỉ; (3) nếu CT-WIFI tăng lên 130 host thì khối còn đủ không, ghi phép tính.

| Thứ tự | Mạng | Số host cần | Prefix | Số địa chỉ | Cộng dồn |
|---|---|---|---|---|---|
| 1 | CT-NV | 220 | /24 | 256 | 256 |

### C4. Cấp theo lớp hay cấp theo VLSM

Mức AI: AI-0.

Một đồng nghiệp đề xuất cấp cho văn phòng đại diện Quy Nhơn theo cách cũ: mỗi mạng một lớp C (`/24`). Bốn mạng cần địa chỉ: phòng kế toán 12 host, phòng kinh doanh 45, Wi-Fi khách 100, đường WAN 2. Chị Hạnh yêu cầu Minh so sánh mức lãng phí giữa cách classful và cách VLSM.

Đầu vào: bốn nhu cầu trên.
Đầu ra: (1) bảng 4 dòng ghi số địa chỉ khả dụng bị bỏ trống khi dùng `/24`, prefix chọn theo VLSM và số địa chỉ khả dụng bỏ trống theo VLSM; (2) tổng số địa chỉ (kể cả địa chỉ mạng và broadcast) cần cho cả bốn mạng theo mỗi cách; (3) một câu cho biết cách nào là classless và vì sao.

| Mạng | Số host cần | Bỏ trống với /24 | Prefix VLSM | Bỏ trống với VLSM |
|---|---|---|---|---|
| Kế toán | 12 | 242 | | |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Bảng VLSM đầy đủ cho chi nhánh Hải Phòng

Mức AI: AI-0.

Chi nhánh Hải Phòng được cấp khối `172.16.40.0/22`. Router của chi nhánh là `R-03`. Năm mạng cần địa chỉ: HP-NV (nhân viên) 300 host, HP-WIFI (Wi-Fi khách) 100, HP-CAM (camera) 40, HP-SRV (máy chủ) 12, WAN nối `R-03` với `R-01` 2. Chị Hạnh cần bảng hoàn chỉnh để chuẩn bị cấu hình.

Đầu vào: khối và năm nhu cầu trên.
Đầu ra: (1) các bước chia dần khối, mỗi bước ghi khối đang chia, mạng được cấp và phần để lại; (2) bảng 5 dòng như mẫu, theo thứ tự cấp; (3) danh sách đầy đủ các mạng dự phòng và tổng số địa chỉ dự phòng; (4) với đường WAN, ghi địa chỉ của `R-01` và `R-03`.

| Mạng | Host cần | Mạng con | Mask | Host tối đa | Cổng router | Khả dụng đầu – cuối | Broadcast |
|---|---|---|---|---|---|---|---|
| HP-NV | 300 | | | | | | |

### N2. Quy hoạch trụ sở TP. Hồ Chí Minh

Mức AI: AI-0.

Sao Biển mở trụ sở phía Nam tại TP. Hồ Chí Minh, nhận khối `10.50.16.0/21`. Bảy mạng cần địa chỉ: CSKH (tổng đài chăm sóc khách hàng) 900 host, NV (nhân viên văn phòng) 400, WIFI (Wi-Fi khách) 230, CAM (camera) 60, SRV (máy chủ) 28, WAN1 nối `R-01` 2, WAN2 nối `R-02` 2. Hai đường WAN cùng cỡ thì cấp WAN1 trước.

Đầu vào: khối và bảy nhu cầu trên.
Đầu ra: (1) bảng bước 1: prefix từng mạng, tổng số địa chỉ, kết luận khối có đủ không; (2) bảng phân bổ 7 dòng như mẫu; (3) danh sách mạng dự phòng; (4) kiểm tra: tổng địa chỉ đã cấp cộng dự phòng bằng bao nhiêu và so với khối.

| Mạng | Host cần | Mạng con | Mask | Cổng router | Khả dụng cuối | Broadcast |
|---|---|---|---|---|---|---|
| CSKH | 900 | | | | | |

### N3. Lệnh gán địa chỉ cho ba cổng của R-04

Mức AI: AI-0.

Văn phòng Vinh đã có bảng phân bổ trong khối `10.70.0.0/22`. Router `R-04` có ba cổng: `g0/0` nối WAN `10.70.3.0/30` (đầu bên kia là `R-01`), `g0/1` nối VINH-NV `10.70.0.0/23`, `g0/2` nối VINH-WIFI `10.70.2.0/24`. Minh đã ở chế độ cấu hình của `R-04`. Một đồng nghiệp gửi trước khối lệnh cho `g0/1`:

```text
interface g0/1
no shutdown
ip address 10.70.0.1 255.255.255.0
exit
```

Đầu vào: ba cổng và khối lệnh trên.
Đầu ra: (1) bảng 3 dòng ghi địa chỉ cổng và mask; (2) khối lệnh đầy đủ cho ba cổng, mỗi lệnh một dòng, theo thứ tự `interface`, `no shutdown`, `ip address`, `exit`; (3) chỉ ra lỗi trong khối lệnh của đồng nghiệp và cho biết máy `10.70.1.50` (mask 255.255.254.0) có được router coi là cùng mạng với `g0/1` không.

| Cổng | Mạng | Địa chỉ cổng | Mask |
|---|---|---|---|
| `g0/0` | `10.70.3.0/30` | | |

### N4. Cấp thêm mạng từ phần dự phòng ở kho Bình Dương

Mức AI: AI-0.

Kho vận Bình Dương dùng khối `172.20.8.0/23`. Đã cấp: KHO-NV `172.20.8.0/24`, KHO-SCAN (máy quét mã vạch) `172.20.9.0/26`, WAN `172.20.9.64/30`. Phần dự phòng: `172.20.9.68/30`, `172.20.9.72/29`, `172.20.9.80/28`, `172.20.9.96/27`, `172.20.9.128/25`. Kho cần thêm ba mạng: KHO-CAM 50 host, KHO-WIFI 20, WAN dự phòng 2. Quy tắc: xét mạng lớn trước; lấy mạng dự phòng nhỏ nhất đủ chứa; nếu phải chia thì cấp nửa đầu.

Đầu vào: bảng đã cấp, danh sách dự phòng, ba nhu cầu mới.
Đầu ra: (1) bảng 3 dòng như mẫu; (2) danh sách dự phòng còn lại và tổng số địa chỉ; (3) một yêu cầu thứ tư 70 host có cấp được không, giải thích.

| Mạng mới | Host cần | Prefix | Lấy từ dự phòng | Mạng con cấp | Cổng router | Broadcast |
|---|---|---|---|---|---|---|
| KHO-CAM | 50 | | | | | |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện bảng VLSM do AI sinh

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Văn phòng Quảng Ninh nhận khối `10.80.4.0/22`, nhu cầu: NV 250 host, WIFI 120, CAM 50, SRV 6, WAN 2. Minh nhờ một trợ lý AI lập bảng và nhận được:

```text
Thứ tự cấp: WAN, SRV, NV, WIFI, CAM
WAN   2    10.80.4.0/30     255.255.255.252   2 host
SRV   6    10.80.4.8/29     255.255.255.248   6 host
NV    250  10.80.4.0/24     255.255.255.0     254 host
WIFI  120  10.80.5.0/25     255.255.255.192   126 host
CAM   50   10.80.5.128/27   255.255.255.224   30 host
Dự phòng: 10.80.6.0/23
Bảng đã kiểm tra: không chồng lấn, mọi mạng nằm trong khối.
```

Đầu vào: bảng trên.
Đầu ra: (1) chỉ ra mọi chỗ sai, mỗi chỗ kèm bằng chứng (phép tính tay hoặc lệnh `python -c` với module `ipaddress` và kết quả bạn tự chạy); (2) bảng VLSM đã sửa kèm dự phòng đầy đủ; (3) bảng nhật ký.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lý do | Bằng chứng |
|---|---|---|---|

### P2. Chia đều hay VLSM cho khối 192.168.40.0/24

Mức AI: AI-0.

Kho Đà Nẵng mới nhận khối `192.168.40.0/24` cho bốn mạng: thiết bị kho 100 host, nhân viên 50, camera 20, WAN 2. Minh định chia đều như cách đã học ở Session 06, chị Hạnh đề nghị so sánh với VLSM trước khi chọn.

Đầu vào: khối và bốn nhu cầu trên.
Đầu ra: (1) với chia đều, prefix nhỏ nhất cho ra ít nhất 4 mạng con, số host mỗi mạng con và nhu cầu nào không đáp ứng được; nếu chia thành 2 mạng con thì vướng gì; (2) bảng VLSM 4 dòng (mạng con, mask, cổng router, broadcast) và danh sách dự phòng; (3) kết luận 3 câu: chọn cách nào, vì sao, cái giá của cách còn lại.

| Cách chia | Prefix | Số mạng con | Host mỗi mạng | Nhu cầu không đáp ứng |
|---|---|---|---|---|
| Chia đều | | | | |

### P3. Năm phiếu báo lỗi ở văn phòng Đà Lạt

Mức AI: AI-0.

Văn phòng Đà Lạt dùng khối `10.90.0.0/23`, router `R-05`. Bảng đã cấp: NV `10.90.0.0/24`, WIFI `10.90.1.0/26`, SRV `10.90.1.64/28`, WAN `10.90.1.80/30` (`R-05` dùng `10.90.1.81`). Minh nhận năm phiếu: (a) laptop Wi-Fi đặt `10.90.1.70`, mask 255.255.255.192, gateway `10.90.1.1`, không ra được mạng; (b) một máy NV đặt `10.90.0.255/24`; (c) cổng `g0/2` của `R-05` nối SRV được gõ `ip address 10.90.1.65 255.255.255.0`; (d) camera Wi-Fi đặt `10.90.1.20`, mask 255.255.255.192, gateway `10.90.1.1`; (e) đầu `R-01` của đường WAN được đặt `10.90.1.84/30`.

Đầu vào: bảng đã cấp và năm phiếu.
Đầu ra: bảng 5 dòng; phiếu nào không có lỗi ghi "không lỗi".

| Phiếu | Địa chỉ thuộc mạng con nào | Lỗi | Cách sửa |
|---|---|---|---|
| (a) | | | |

### P4. Xin cấp khối cỡ nào

Mức AI: AI-0.

Sao Biển chuẩn bị mở văn phòng Nha Trang và phải gửi phòng IT tập đoàn cỡ khối cần xin. Nhu cầu hiện tại: nhân viên 140 host, Wi-Fi khách 60, máy chủ 25, hai đường WAN mỗi đường 2. Chị Hạnh dặn: dự kiến nhân viên, Wi-Fi và máy chủ đều tăng 30% trong hai năm (làm tròn lên), WAN giữ nguyên; xin khối nhỏ nhất đủ cho cả nhu cầu sau hai năm.

Đầu vào: nhu cầu và mức tăng trên; ba phương án khối `/24`, `/23`, `/22`.
Đầu ra: (1) bảng prefix của từng mạng ở hiện tại và sau hai năm, kèm tổng số địa chỉ mỗi cột; (2) đánh giá từng phương án khối đủ hay không đủ ở hai thời điểm; (3) đề xuất một phương án, 3 câu lý do, nêu cả lý do không chọn khối lớn hơn.

| Mạng | Hiện tại | Prefix hiện tại | Sau hai năm | Prefix sau hai năm |
|---|---|---|---|---|
| Nhân viên | 140 | | | |

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Thiết kế quy hoạch địa chỉ cho văn phòng Huế

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; bảng và lý do tự làm).

Sao Biển mở văn phòng Huế với router `R-06`. Bạn đóng vai Minh: tự xác định nhu cầu gồm ít nhất năm mạng (có ít nhất một mạng nhân viên, một mạng Wi-Fi khách, một mạng máy chủ, một đường WAN nối `R-01`), mỗi nhu cầu có lý do ngắn. Sau đó chọn một khối xin cấp trong dải `10.0.0.0/8`, không trùng khối nào đã dùng trong bài tập này.

Đầu vào: yêu cầu trên.
Đầu ra: (1) bảng nhu cầu và lý do; (2) bảng VLSM đầy đủ (mạng con, mask, cổng router, khả dụng đầu – cuối, broadcast); (3) danh sách dự phòng, chiếm ít nhất 25% khối; (4) lệnh `python -c` với module `ipaddress` bạn đã chạy để kiểm tra không chồng lấn, nằm trong khối, đủ số host, kèm kết quả.

Tiêu chí: nhu cầu hợp lý và có lý do; bảng VLSM đúng thứ tự và đúng số; dự phòng đầy đủ, đạt tỉ lệ; bằng chứng kiểm tra chạy lại được.

### S2. Thẻ tra cứu VLSM một trang cho nhân viên mới

Mức AI: AI-1.

Phòng IT sắp nhận hai thực tập sinh. Chị Hạnh muốn Minh soạn một thẻ tra cứu in trên một trang A4 để họ tự làm bài toán VLSM mà không cần hỏi.

Đầu vào: các khái niệm classful, classless, CIDR, VLSM; dãy 2^k - 2; mask thập phân.
Đầu ra: thẻ một trang gồm: (1) hai câu phân biệt classful và classless; (2) bảng k, 2^k, 2^k - 2, prefix, mask cho k từ 2 tới 11; (3) quy trình hai bước của VLSM, mỗi bước không quá 3 dòng; (4) một ví dụ tự đặt có khối và ít nhất bốn nhu cầu, giải đến bảng cuối, không dùng khối của bài tập này.

Tiêu chí: khái niệm đúng và gọn; bảng tra đúng mọi ô; quy trình làm theo được; ví dụ đúng và đã kiểm bằng `ipaddress`.

### S3. Quy ước gán địa chỉ trong mạng con và khối lệnh triển khai

Mức AI: AI-1.

Sau khi có bảng VLSM, các văn phòng hay gán địa chỉ tùy ý, khó tra khi có sự cố. Chị Hạnh muốn một quy ước chung: trong mỗi mạng con, địa chỉ nào cho cổng router, máy chủ, máy in, camera, máy nhân viên.

Đầu vào: bảng VLSM của N1 hoặc của S1 do bạn làm.
Đầu ra: (1) quy ước dạng bảng: loại thiết bị, vị trí địa chỉ trong mạng con (ví dụ "khả dụng đầu tiên"), lý do; (2) áp quy ước vào hai mạng con cụ thể, ghi địa chỉ thật của từng loại thiết bị; (3) khối lệnh gán địa chỉ cho mọi cổng của router, mỗi lệnh một dòng; (4) danh sách 4 điểm kiểm tra trước khi gõ lệnh.

Tiêu chí: quy ước nhất quán và không dùng địa chỉ mạng hay broadcast; áp dụng đúng số; khối lệnh đúng mask; điểm kiểm tra cụ thể, kiểm được.

### S4. Ra đề VLSM cho bạn cùng lớp

Mức AI: AI-1.

Nhóm học tập muốn luyện thêm. Mỗi bạn ra một đề VLSM cho bạn khác giải, kèm đáp án đã kiểm.

Đầu vào: kiến thức Lesson 01-03 của Session 07.
Đầu ra: (1) đề theo bối cảnh Sao Biển có khối, ít nhất năm nhu cầu và một chi tiết dễ sai có chủ đích (ví dụ một nhu cầu đúng bằng 2^k - 1, hay hai mạng cùng cỡ); (2) đáp án đầy đủ: prefix, bảng phân bổ, mask, cổng router, broadcast, dự phòng; (3) lệnh `python -c` kiểm tra đáp án và kết quả; (4) bài giải của một bạn khác và nhận xét của bạn về bài giải đó.

Tiêu chí: đề rõ, đủ dữ kiện, khối vừa nhưng không quá dư; chi tiết dễ sai có chủ đích và được giải thích; đáp án đúng và kiểm chứng chạy lại được; nhận xét bài giải cụ thể.
