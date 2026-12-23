# Bài tập về nhà – Session 17: Thiết kế hạ tầng LAN và VLAN

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: công ty du lịch Sao Biển phân đoạn LAN văn phòng Hà Nội theo phòng ban bằng VLAN, trong khối `10.20.0.0/22` của tập đoàn. Số thiết bị: kinh doanh 200, kế toán 100, kỹ thuật 100, máy chủ 20, khách tối đa 10. Minh là nhân viên hỗ trợ IT, chị Hạnh là quản trị hệ thống. `R-01` là thiết bị tầng 3 giữ địa chỉ gateway của mọi VLAN và định tuyến giữa các VLAN; `SW-01` (Cisco Catalyst 2960, 24 cổng `Fa0/1` đến `Fa0/24`, 2 cổng uplink `Gi0/1`, `Gi0/2`) và `SW-02` (switch phòng họp) là switch tầng 2. Bảng VLAN Hà Nội:

| VLAN | Tên | Mạng | Mask | Số host | Gateway |
|---|---|---|---|---|---|
| 10 | KINH-DOANH | `10.20.0.0/24` | 255.255.255.0 | 254 | `10.20.0.1` |
| 20 | KE-TOAN | `10.20.1.0/25` | 255.255.255.128 | 126 | `10.20.1.1` |
| 30 | KY-THUAT | `10.20.1.128/25` | 255.255.255.128 | 126 | `10.20.1.129` |
| 40 | MAY-CHU | `10.20.2.192/27` | 255.255.255.224 | 30 | `10.20.2.193` |
| 99 | KHACH | `10.20.2.240/28` | 255.255.255.240 | 14 | `10.20.2.241` |

Bảng thiết bị dùng chung (các bài ghi "theo bảng thiết bị" dùng bảng này):

| Thiết bị | VLAN | Địa chỉ | Nối vào |
|---|---|---|---|
| `PC-01`, `PC-02` | 10 | `10.20.0.21/24`, `10.20.0.22/24` | `SW-01` `Fa0/1`, `Fa0/2` |
| `PRN-01` (máy in) | 10 | `10.20.0.50/24` | `SW-01` `Fa0/3` |
| `PC-KT-01`, `PC-KT-02` | 20 | `10.20.1.21/25`, `10.20.1.23/25` | `SW-01` `Fa0/9`, `Fa0/10` |
| `PC-KT-03` | 20 | `10.20.1.24/25` | `SW-02` `Fa0/3` |
| `PC-IT-01` | 30 | `10.20.1.141/25` | `SW-01` `Fa0/15` |
| `PC-IT-02`, `PC-IT-03` | 30 | `10.20.1.142/25`, `10.20.1.143/25` | `SW-02` `Fa0/1`, `Fa0/2` |
| `SRV-01` (máy chủ) | 40 | `10.20.2.200/27` | `SW-01` `Fa0/21` |
| `AP-02` (Wi-Fi khách) | 99 | `10.20.2.242/28` | `SW-02` `Fa0/4` |
| `KHACH-01` (laptop của khách) | 99 | `10.20.2.250/28` | không dây, qua `AP-02` |
| `R-01` | gateway mọi VLAN | xem bảng VLAN | `SW-01` `Fa0/24`, đường trunk mang lưu lượng mọi VLAN |
| `SW-02` | đường trunk | không xét | `SW-02` `Gi0/1` nối `SW-01` `Gi0/1` |
| `R-01` `g0/0` | WAN | `10.20.2.225/30` | nối `R-02` (Đà Nẵng) `10.20.2.226/30` |

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài. Bài có địa chỉ phải ghi các bước tính và lệnh `python -c` với module `ipaddress` đã dùng để tự kiểm tra, kèm kết quả chép nguyên. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí. Ngân hàng không có bài cấu hình VLAN, trunk, định tuyến giữa VLAN hay firewall bằng lệnh.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Phiếu yêu cầu của văn phòng Hải Phòng

Mức AI: AI-0.

Sao Biển mở văn phòng Hải Phòng. Minh ghi lại buổi trao đổi với trưởng văn phòng: "Phòng kinh doanh hiện có 52 người, mỗi người một máy, thêm 3 máy in; kế toán 25 máy, dữ liệu lương không ai ngoài kế toán được xem; kỹ thuật 13 máy; có 5 máy chủ dùng chung (tệp, in ấn, phần mềm tour); phòng chờ có Wi-Fi cho tối đa 20 khách, khách chỉ cần Internet. Hiện cả văn phòng cắm chung một switch, giờ cao điểm mạng chậm, ai cắm dây cũng vào được máy kế toán, mỗi lần đổi chỗ ngồi lại phải đi dây lại."

Đầu vào: đoạn trao đổi trên.
Đầu ra: (1) bảng 5 nhóm (kinh doanh, kế toán, kỹ thuật, máy chủ, khách) như mẫu; (2) xếp ba phàn nàn cuối đoạn vào lý do phân đoạn: hiệu năng, bảo mật hoặc quản lý.

| Nhóm | Số thiết bị cần địa chỉ | Dịch vụ cần dùng | Ghi chú |
|---|---|---|---|
| Kinh doanh | (?) | (?) | (?) |

### C2. Đếm broadcast domain và collision domain

Mức AI: AI-0.

Phòng đào tạo cũ của Sao Biển chưa dùng VLAN, sơ đồ cho dưới dạng bảng. `HUB-01` là Hub; `SW-A`, `SW-B` là switch tầng 2, mọi cổng thuộc cùng một LAN; `R-01` là router. Khi đếm collision domain, coi mỗi cổng router như một cổng switch; chỉ xét các đoạn cáp trong bảng.

| Thiết bị | Nối vào |
|---|---|
| `PC-T1`, `PC-T2`, `PC-T3` | `HUB-01` |
| `HUB-01` | `SW-A` `Fa0/1` |
| `PC-T4`, `PC-T5` | `SW-A` `Fa0/2`, `Fa0/3` |
| `SW-A` `Gi0/1` | `R-01` `g0/1` |
| `PC-T6`, `PC-T7`, `PRN-T` | `SW-B` `Fa0/1`, `Fa0/2`, `Fa0/3` |
| `SW-B` `Gi0/1` | `R-01` `g0/2` |
| `R-01` `g0/0` | `R-02` `g0/0` |

Đầu vào: bảng kết nối trên.
Đầu ra: (1) số broadcast domain và số collision domain, liệt kê từng miền; (2) `PC-T1` gửi một broadcast: thiết bị đầu cuối nào nhận được, broadcast dừng ở đâu.

| Miền | Loại | Gồm những thiết bị, đoạn cáp nào |
|---|---|---|
| 1 | Collision domain | (?) |

### C3. Đúng hay sai về VLAN

Mức AI: AI-0.

Chị Hạnh đưa Minh 8 phát biểu (dùng bảng VLAN và bảng thiết bị):

1. Mỗi VLAN trên `SW-01` là một broadcast domain riêng.
2. `PC-01` và `PC-KT-01` cùng `SW-01` nên gửi frame trực tiếp cho nhau.
3. ARP request của `PC-KT-01` tới được `PC-IT-01`.
4. Không cấu hình gì đặc biệt thì mọi cổng switch thuộc cùng một LAN.
5. Tách 5 LAN theo cách cũ cần 5 switch; VLAN chia một switch thành 5 LAN ảo.
6. Đã có VLAN thì không cần thiết bị tầng 3.
7. Mỗi VLAN Hà Nội ứng với đúng một mạng con IP.
8. Nhân viên chuyển từ kinh doanh sang kế toán, ngồi chỗ cũ: chỉ cần đổi VLAN của cổng.

Đầu vào: 8 phát biểu.
Đầu ra: bảng 8 dòng ghi Đúng hoặc Sai, lý do không quá 20 từ; phát biểu sai thì viết lại cho đúng.

| Phát biểu | Đúng/Sai | Lý do | Phát biểu đúng (nếu sai) |
|---|---|---|---|
| 1 | (?) | (?) | (?) |

### C4. Chọn lớp bảo mật và tiêu chí mạng đáng tin cậy

Mức AI: AI-0.

Chị Hạnh có 8 nhu cầu: (1) chặn VLAN 99 vào mạng kế toán bằng danh sách luật theo địa chỉ, đặt ngay trên `R-01` hiện có; (2) nhân viên đi công tác vào `SRV-01` qua Internet trong đường hầm mã hóa; (3) một thiết bị ở biên LAN, lọc gói nhiều chức năng hơn ACL, làm được cả định tuyến; (4) phát hiện, ngăn lưu lượng có dấu hiệu xâm nhập; (5) đường Internet chính đứt thì đi đường thứ hai; (6) năm sau thêm phòng 40 máy mà không đổi địa chỉ đang dùng; (7) cuộc gọi IP phone được ưu tiên hơn tải tệp lớn; (8) chỉ người được phép mới xem được dữ liệu lương.

Đầu vào: 8 nhu cầu.
Đầu ra: nhu cầu 1-4 chọn một trong ACL, VPN (IPsec), Firewall, IPS/IDS; nhu cầu 5-8 chọn một trong khả năng chịu lỗi, khả năng mở rộng, QoS, bảo mật; lý do không quá 15 từ.

| Nhu cầu | Lựa chọn | Lý do |
|---|---|---|
| 1 | (?) | (?) |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Thiết kế VLAN và mạng con cho văn phòng Hải Phòng

Mức AI: AI-0.

Phòng IT tập đoàn cấp cho văn phòng Hải Phòng khối `10.20.4.0/24`. Chị Hạnh chốt 5 VLAN; số trong bảng là số thiết bị cần địa chỉ, chưa tính gateway. Quy ước: gateway là địa chỉ khả dụng đầu tiên; chia VLSM, cấp mạng lớn trước, hai mạng cùng kích thước thì cấp cho số VLAN nhỏ hơn trước; mỗi mạng chọn prefix lớn nhất còn đủ chỗ.

| VLAN | Tên | Số thiết bị |
|---|---|---|
| 10 | KINH-DOANH | 55 |
| 20 | KE-TOAN | 25 |
| 30 | KY-THUAT | 13 |
| 40 | MAY-CHU | 5 |
| 99 | KHACH | 20 |

Đầu vào: khối `10.20.4.0/24` và bảng nhu cầu.
Đầu ra: (1) bảng 5 dòng như mẫu; (2) các khối còn trống để dự phòng; (3) lệnh `python -c` dùng `ipaddress` kiểm tra mỗi mạng nằm trong khối, 5 mạng không chồng lấn nhau và không chồng lấn `10.20.0.0/22`, kèm kết quả chép nguyên.

| VLAN | Mạng | Mask | Số host tối đa | Gateway | Khả dụng cho máy | Broadcast |
|---|---|---|---|---|---|---|
| 10 | (?) | (?) | (?) | (?) | (?) | (?) |

### N2. Máy nào tới được máy nào

Mức AI: AI-0.

Dùng bảng VLAN và bảng thiết bị. `R-01` có một ACL cho gói đi vào từ VLAN 99: luật 1 chặn gói có nguồn thuộc `10.20.2.240/28` và đích thuộc `10.20.0.0/22`; luật 2 cho phép mọi gói khác. ACL xét từng gói riêng lẻ. Các VLAN khác không có ACL. Xét 8 luồng: (1) `PC-KT-01` tới `PC-KT-02`; (2) `PC-01` tới `SRV-01`; (3) `PC-IT-02` tới `PC-KT-02`; (4) `KHACH-01` tới `PRN-01`; (5) `KHACH-01` tới máy chủ web `198.51.100.40` trên Internet; (6) `PC-KT-03` tới `PC-KT-01`; (7) `PC-KT-02` gửi yêu cầu tới `KHACH-01` và chờ phản hồi; (8) `PC-02` in tài liệu ra `PRN-01`.

Đầu vào: 8 luồng.
Đầu ra: bảng 8 dòng: cùng VLAN hay không, có phải qua tầng 3 (`R-01`) không, kết quả cuối cùng (tới được, bị chặn, hay chỉ đi được một chiều) và lý do không quá 20 từ.

| Luồng | Cùng VLAN? | Qua `R-01`? | Kết quả | Lý do |
|---|---|---|---|---|
| 1 | (?) | (?) | (?) | (?) |

### N3. Địa chỉ này thuộc VLAN nào

Mức AI: AI-0.

Minh nhận 10 địa chỉ do các phòng tự đặt cho thiết bị mới ở Hà Nội và phải kiểm tra trước khi cắm máy: `10.20.0.150`, `10.20.1.127`, `10.20.1.128`, `10.20.1.200`, `10.20.2.210`, `10.20.2.225`, `10.20.2.241`, `10.20.2.252`, `10.20.1.5`, `10.20.2.100`.

Đầu vào: 10 địa chỉ và bảng VLAN Hà Nội.
Đầu ra: (1) bảng 10 dòng như mẫu; với địa chỉ không dùng được cho máy, ghi rõ vì sao (địa chỉ mạng, broadcast, trùng gateway, hoặc không thuộc VLAN nào của LAN Hà Nội và thuộc mạng nào trong kế hoạch `10.20.0.0/22`); (2) lệnh `python -c` dùng phép `in ipaddress.ip_network(...)` kiểm tra cả 10 địa chỉ, kèm kết quả chép nguyên.

| Địa chỉ | VLAN | Loại địa chỉ | Dùng cho máy được không | Gateway cần đặt |
|---|---|---|---|---|
| `10.20.0.150` | (?) | (?) | (?) | (?) |

### N4. Broadcast đi tới đâu khi có VLAN

Mức AI: AI-0.

Dùng bảng thiết bị. Cổng hoạt động của `SW-01`: `Fa0/1`, `Fa0/2`, `Fa0/3`, `Fa0/9`, `Fa0/10`, `Fa0/15`, `Fa0/21`, `Fa0/24`, `Gi0/1`; của `SW-02`: `Fa0/1` đến `Fa0/4`, `Gi0/1`. Đường trunk (`Gi0/1` – `Gi0/1` và `Fa0/24` – `R-01`) mang lưu lượng mọi VLAN. Chỉ xét đoạn cáp, bỏ qua phần không dây sau `AP-02`; coi cổng router như cổng switch khi đếm collision domain.

Đầu vào: bảng thiết bị và danh sách cổng trên.
Đầu ra: (1) số broadcast domain và số collision domain của toàn sơ đồ (gồm đường WAN `R-01` – `R-02`); (2) `PC-KT-03` gửi ARP request: frame ra những cổng nào trên `SW-02`, trên `SW-01`, thiết bị nào nhận được; (3) làm lại câu (1) và (2) khi mọi cổng cùng thuộc một VLAN.

| Trường hợp | Số broadcast domain | Số collision domain | Cổng ra trên `SW-02` | Cổng ra trên `SW-01` | Thiết bị nhận |
|---|---|---|---|---|---|
| Có 5 VLAN | (?) | (?) | (?) | (?) | (?) |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện thiết kế VLAN do AI sinh cho Đà Nẵng

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Văn phòng Đà Nẵng có khối DN-NV `10.20.2.0/25` và DN-WIFI `10.20.2.128/26`, gateway là `R-02`. Nhu cầu (chưa tính gateway): kinh doanh 40 máy, kế toán 20, kỹ thuật 25, khách Wi-Fi 50. Minh nhờ trợ lý AI thiết kế và nhận:

```text
1. Dùng switch SW-DN-01 24 cổng. Switch chia mỗi cổng thành một broadcast domain riêng, nên VLAN chỉ cần để bảo mật.
2. VLAN 10 KINH-DOANH: 10.20.2.0/26, gateway 10.20.2.1.
3. VLAN 20 KE-TOAN: 10.20.2.64/27, gateway 10.20.2.65.
4. VLAN 30 KY-THUAT: 10.20.2.32/27, gateway 10.20.2.33.
5. VLAN 99 KHACH: dùng chung mạng 10.20.2.64/27 và gateway 10.20.2.65 với kế toán để tiết kiệm địa chỉ; số VLAN khác nhau là đủ tách.
6. Máy VLAN 10 và VLAN 20 cắm cùng SW-DN-01 nên gửi frame trực tiếp cho nhau, không cần R-02 định tuyến.
7. R-02 làm gateway cho các VLAN và đặt ACL chặn VLAN 99 vào các mạng nội bộ.
8. Mỗi VLAN là một broadcast domain; ARP request của VLAN 20 không tới VLAN 10.
```

Đầu vào: nhu cầu và câu trả lời trên.
Đầu ra: (1) chỉ ra mọi chỗ sai, mỗi chỗ kèm bằng chứng (lệnh `python -c` với `ipaddress` bạn tự chạy và kết quả, hoặc lập luận từ khái niệm broadcast domain, VLAN); (2) bảng VLAN đã sửa; (3) bảng nhật ký đủ 8 dòng.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lý do | Bằng chứng |
|---|---|---|---|

### P2. Một switch mỗi phòng hay VLAN

Mức AI: AI-1.

Văn phòng đại diện Huế (mới mở) có 4 nhóm cần tách: kinh doanh 8 máy, kế toán 6 máy, kỹ thuật 5 máy, Wi-Fi khách 1 access point. Phương án A (cách cũ): mỗi nhóm một switch 8 cổng, mỗi switch nối một cổng riêng của một router có 4 cổng LAN. Phương án B: một switch 24 cổng chia 4 VLAN, nối router bằng một đường trunk; router định tuyến giữa các VLAN.

Đầu vào: hai phương án.
Đầu ra: (1) bảng so sánh 6 tiêu chí: số switch, số cổng LAN trên router, số broadcast domain, việc làm khi một kế toán chuyển sang kinh doanh, ảnh hưởng khi một switch hỏng, việc làm khi thêm nhóm thứ năm; (2) gói từ kế toán sang kinh doanh có qua tầng 3 không, ở mỗi phương án; (3) kết luận 3-4 câu, nêu cả điểm yếu của phương án chọn.

### P3. Mạng Hà Nội đã đáng tin cậy chưa

Mức AI: AI-1.

Hiện trạng Hà Nội: một `R-01` nối một đường Internet; `SW-01` nối `SW-02` bằng một sợi cáp; `R-01` là gateway mọi VLAN và có ACL chặn VLAN 99; khối `10.20.0.0/22` chỉ còn trống `10.20.2.228/30`, `10.20.2.232/29`, `10.20.3.0/24`; họp video bị giật khi phòng kỹ thuật tải bản cài đặt lớn; chưa có thiết bị phát hiện xâm nhập. Mô hình tham khảo: hai switch lõi, mỗi switch phân phối nối lên cả hai, hai nhà mạng.

Đầu vào: hiện trạng và mô hình tham khảo.
Đầu ra: (1) bảng bốn tiêu chí mạng đáng tin cậy (chịu lỗi, mở rộng, QoS, bảo mật): hiện trạng, đạt hay chưa, bằng chứng; (2) mỗi tiêu chí chưa đạt: một đề xuất mức khái niệm và cái giá phải trả; (3) thứ tự ưu tiên ba đề xuất cho văn phòng 400 người, giải thích 3 câu.

### P4. Vì sao mạng Hà Nội chậm trước khi có VLAN

Mức AI: AI-1.

Trước khi chia VLAN, cả văn phòng Hà Nội là một LAN `10.20.0.0/23`. Minh bắt gói 60 giây trên `PC-05` (kinh doanh), đếm frame broadcast theo phòng gửi (số liệu giả định): kinh doanh 1.600, kế toán 800, kỹ thuật 800, máy chủ 200, khách 100. Hai phàn nàn cùng tuần: khách cắm laptop ở phòng họp mở được thư mục chia sẻ của kế toán; đổi chỗ ngồi giữa hai phòng phải đi dây lại.

Đầu vào: số liệu và hai phàn nàn.
Đầu ra: (1) tổng số broadcast, tỉ lệ từng phòng, số broadcast trung bình mỗi giây; (2) sau khi chia VLAN, nếu mỗi phòng vẫn gửi chừng ấy broadcast, `PC-05` còn nhận bao nhiêu, giảm bao nhiêu phần trăm; (3) mỗi phàn nàn gắn với lý do phân đoạn nào, VLAN giải quyết đến đâu; (4) hai vấn đề VLAN không tự giải quyết, kèm biện pháp.

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Phiếu khảo sát trước khi thiết kế LAN

Mức AI: AI-1 (được nhờ AI gợi ý câu hỏi; phiếu và lý do tự làm).

Sao Biển sẽ còn mở thêm văn phòng. Chị Hạnh muốn một phiếu khảo sát dùng chung để trưởng văn phòng tự điền trước khi phòng IT thiết kế.

Đầu vào: bốn nhóm thông tin cần thu thập (phòng ban, số máy, dịch vụ dùng chung, nhu cầu khách) và ba lý do phân đoạn (hiệu năng, bảo mật, quản lý).
Đầu ra: (1) phiếu dạng bảng 10-15 câu hỏi, mỗi câu ghi mục đích và dùng cho quyết định thiết kế nào (số VLAN, kích thước mạng con, chính sách luồng, dự phòng); (2) điền thử phiếu bằng dữ liệu văn phòng Hải Phòng ở bài C1; (3) từ phiếu đã điền, nêu 3 quyết định thiết kế rút ra.

Tiêu chí: đủ bốn nhóm thông tin; câu hỏi người không chuyên trả lời được (hỏi số người, thiết bị, ai được xem gì, không hỏi thuật ngữ); mỗi câu gắn với một quyết định thiết kế; phần điền thử và 3 quyết định nhất quán với dữ liệu.

### S2. Hồ sơ thiết kế LAN cho văn phòng Cần Thơ

Mức AI: AI-1.

Văn phòng Cần Thơ được cấp khối `10.20.5.0/24`. Nhu cầu: 30 nhân viên kinh doanh, 8 kế toán, 6 kỹ thuật, 2 máy chủ, 2 máy in, 6 camera IP, 10 IP phone, Wi-Fi cho tối đa 25 khách. Camera và máy chủ đặt địa chỉ tĩnh; khách chỉ được ra Internet.

Đầu vào: nhu cầu trên.
Đầu ra: (1) bảng VLAN tự chọn cách nhóm thiết bị: số VLAN, tên, mạng con VLSM, gateway, lý do nhóm; (2) lệnh `python -c` dùng `ipaddress` kiểm tra không chồng lấn và nằm trong khối, kèm kết quả; (3) ma trận luồng giữa các VLAN (cho phép hay chặn) và lớp bảo mật đặt ở đâu; (4) đánh giá thiết kế theo bốn tiêu chí mạng đáng tin cậy, mỗi tiêu chí 1-2 câu.

Tiêu chí: địa chỉ đúng và đã kiểm chứng; cách nhóm VLAN có lý do (bảo mật, hiệu năng, quản lý); ma trận luồng nhất quán với nguyên tắc khác VLAN phải qua tầng 3; đánh giá bốn tiêu chí trung thực, có điểm chưa đạt và hướng xử lý.

### S3. Ma trận luồng giữa các VLAN Hà Nội

Mức AI: AI-1.

Chị Hạnh cần một chính sách luồng giữa 5 VLAN Hà Nội để sau này viết luật ACL hoặc cấu hình firewall. Yêu cầu nghiệp vụ: mọi phòng dùng được phần mềm tour trên `SRV-01`; dữ liệu lương chỉ kế toán xem; kỹ thuật cần quản trị mọi thiết bị; khách chỉ ra Internet.

Đầu vào: bảng VLAN Hà Nội và yêu cầu nghiệp vụ.
Đầu ra: (1) ma trận 5 × 5 (nguồn – đích) ghi cho phép, chặn hoặc cho phép có điều kiện, bằng lời, không viết lệnh; (2) vị trí đặt kiểm soát (ACL trên `R-01` hay firewall) và lý do; (3) kế hoạch kiểm thử 6 luồng, mỗi luồng ghi máy nguồn, máy đích lấy từ bảng thiết bị, kết quả mong đợi.

Tiêu chí: ma trận đáp ứng đủ bốn yêu cầu nghiệp vụ; nguyên tắc chỉ mở cái cần thiết; vị trí kiểm soát hợp lý với nguyên tắc luồng khác VLAN phải đi qua tầng 3; kế hoạch kiểm thử có cả luồng phải bị chặn.

### S4. Đề xuất một trang trình ban giám đốc

Mức AI: AI-1.

Ban giám đốc Sao Biển hỏi vì sao phải chi tiền và thời gian chia lại mạng Hà Nội thành 5 VLAN khi mạng "vẫn chạy".

Đầu vào: số liệu bài P4 (hoặc số liệu tự giả định, ghi rõ là giả định), bảng VLAN Hà Nội, cách cũ "mỗi LAN một switch".
Đầu ra: đề xuất một trang gồm: (1) vấn đề hiện tại theo ba nhóm hiệu năng, bảo mật, quản lý, mỗi nhóm một ví dụ ở Sao Biển; (2) so sánh VLAN với cách mỗi LAN một switch về chi phí thiết bị; (3) lợi ích và giới hạn của VLAN (cần thiết bị tầng 3, không thay được firewall); (4) ba bước triển khai và rủi ro mỗi bước, không viết lệnh.

Tiêu chí: người không chuyên đọc hiểu được; số liệu có nguồn hoặc ghi giả định; nêu cả giới hạn của VLAN; các bước triển khai khả thi, có phương án quay lại khi gặp sự cố.
