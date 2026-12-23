# Bài tập về nhà – Session 13: Địa chỉ IPv6

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: công ty du lịch Sao Biển bắt đầu chạy IPv6 song song với IPv4 (dual stack). Văn phòng Hà Nội có router `R-01`: cổng `g0/1` nối mạng nhân viên HN-NV, đang có `10.20.0.1/23`, đã thêm IPv6 `2001:db8:10::1/64` và link-local `fe80::1`. Chi nhánh Đà Nẵng có router `R-02`: cổng `g0/1` nối DN-NV (`10.20.2.1/25`), cổng `g0/2` nối Wi-Fi khách DN-WIFI (`10.20.2.129/26`), chưa bật IPv6; Đà Nẵng dự kiến dùng `2001:db8:20::/64` cho DN-NV. Minh là nhân viên hỗ trợ IT, chị Hạnh là quản trị hệ thống.

Bảng MAC dùng chung (MAC hư cấu cho tài liệu, không gán cho hãng nào):

| Thiết bị | MAC | Cách viết kiểu Cisco |
|---|---|---|
| `PC-01` đến `PC-08` | `AA:00:00:00:00:01` đến `AA:00:00:00:00:08` | `aa00.0000.0001` đến `aa00.0000.0008` |
| `R-01` cổng `g0/1` | `AA:00:00:00:00:F1` | `aa00.0000.00f1` |
| `R-02` cổng `g0/1` | `BB:00:00:00:00:F2` | `bb00.0000.00f2` |

Quy ước dùng trong mọi bài, trừ khi đề ghi khác:

- Prefix `2001:db8::/32` là dải dành cho tài liệu; trong ngân hàng này nó đóng vai GUA (địa chỉ unicast toàn cầu) mà nhà mạng cấp cho Sao Biển.
- Cách viết chuẩn (RFC 5952): chữ số hệ 16 viết thường; bỏ số 0 đầu mỗi nhóm; `::` thay dãy nhóm 0 liên tiếp dài nhất (từ 2 nhóm trở lên; hai dãy dài bằng nhau thì rút dãy đứng trước); một nhóm 0 đứng riêng giữ `0`.
- MAC viết được hai kiểu, ví dụ `AA:00:00:00:00:01` hay `aa00.0000.0001` (kiểu Cisco); "bit thứ 7" đếm từ trái sang trong byte đầu tiên của MAC.
- Lệnh Cisco IOS và kết quả lệnh `show` trong đề là minh họa.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài, có các bước làm tay. Được dùng module `ipaddress` của Python để tự kiểm tra lại, nhưng phải ghi lệnh đã chạy. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Rút gọn sáu địa chỉ trong tài liệu cấu hình

Mức AI: AI-0.

Chị Hạnh gửi Minh sáu địa chỉ viết đầy đủ 8 nhóm và yêu cầu chép vào tài liệu cấu hình ở cách viết chuẩn rút gọn: (1) `2001:0db8:0010:0001:0000:0000:0000:00a0`; (2) `2001:0db8:0000:0000:00ff:0000:0000:0000`; (3) `2001:0db8:0020:0000:0000:0abc:0000:0000`; (4) `fe80:0000:0000:0000:0a10:00ff:fe00:0b01`; (5) `ff02:0000:0000:0000:0000:0000:0000:0002`; (6) `2001:0db8:0010:0000:1000:0000:0000:0001`.

Đầu vào: sáu địa chỉ trên.
Đầu ra: bảng 6 dòng ghi kết quả sau quy tắc 1 (bỏ số 0 đầu nhóm), các dãy nhóm 0 tìm được (nhóm số mấy đến số mấy), dãy được thay bằng `::` và cách viết chuẩn. Dưới bảng, viết 1 câu giải thích vì sao ở địa chỉ (6) không được viết nhóm `1000` thành `1`.

| Địa chỉ | Sau quy tắc 1 | Các dãy nhóm 0 | Dãy thay bằng `::` | Cách viết chuẩn |
|---|---|---|---|---|
| (1) | `2001:db8:10:1:0:0:0:a0` | nhóm 5-7 | nhóm 5-7 | `2001:db8:10:1::a0` |

### C2. Khôi phục đầy đủ sáu địa chỉ rút gọn

Mức AI: AI-0.

Phần mềm quản lý thiết bị của Sao Biển chỉ nhận địa chỉ IPv6 viết đầy đủ 8 nhóm, mỗi nhóm 4 chữ số. Minh có sáu địa chỉ đang viết rút gọn: (1) `2001:db8:a::1`; (2) `2001:db8:10:ab::`; (3) `::1:2:3`; (4) `fe80::c0a8:1`; (5) `2001:db8:0:5:1::f`; (6) `ff02::1`.

Đầu vào: sáu địa chỉ trên.
Đầu ra: bảng 6 dòng ghi số nhóm đứng bên trái `::`, số nhóm bên phải, số nhóm 0 mà `::` thay thế (8 trừ hai số trên) và địa chỉ đầy đủ. Dưới bảng, viết 1 câu nêu điểm chung của địa chỉ (2) và (3) khi đếm nhóm.

| Địa chỉ | Nhóm bên trái | Nhóm bên phải | `::` thay | Địa chỉ đầy đủ |
|---|---|---|---|---|
| `2001:db8:10::1` | 3 | 1 | 4 | `2001:0db8:0010:0000:0000:0000:0000:0001` |

### C3. Phân loại tám địa chỉ trên sổ tay của Minh

Mức AI: AI-0.

Khi xem cấu hình `R-01` và các máy trong HN-NV, Minh ghi lại tám mục: (1) `2001:db8:10::1`; (2) `fe80::1`; (3) `ff02::1`; (4) `ff02::2`; (5) `2001:db8:20::25`; (6) `fe80::2e0:4cff:fe68:1a2b`; (7) `::/0`; (8) `2001:db8:10:0:a800:ff:fe00:1`.

Đầu vào: tám mục trên.
Đầu ra: bảng 8 dòng ghi loại (GUA; link-local; multicast mọi nút; multicast mọi router; toàn bộ không gian IPv6), dấu hiệu nhận biết (prefix hay giá trị cụ thể) và phạm vi có nghĩa (toàn cầu, đi qua được router; chỉ trên một link; nhóm máy nào nhận). Dưới bảng, trả lời trong 2 câu: IPv6 có địa chỉ broadcast không, mục nào đóng vai trò tương tự broadcast của IPv4.

| Mục | Loại | Dấu hiệu nhận biết | Phạm vi có nghĩa |
|---|---|---|---|
| (1) | GUA | Thuộc prefix `2001:db8:10::/64` của nhà mạng cấp | Toàn cầu, đi qua được router |

### C4. Tính interface ID theo EUI-64

Mức AI: AI-0.

Chị Hạnh muốn Minh tự tính được phần interface ID (64 bit sau) mà một máy tạo ra theo EUI-64, để đối chiếu với địa chỉ thấy trên thiết bị. Bốn MAC cần tính: (1) `0000.0c12.3456` (card mạng có OUI của Cisco); (2) `0213.c4a1.7b20`; (3) `5c26.0a3f.91e4`; (4) `aa00.0000.00f1` (cổng `g0/1` của `R-01`).

Đầu vào: bốn MAC trên.
Đầu ra: bảng 4 dòng ghi MAC sau khi chèn `fffe` vào giữa, byte đầu ở hệ 2 trước và sau khi đảo bit thứ 7, interface ID đầy đủ 4 nhóm và interface ID rút gọn. Dưới bảng, ghi địa chỉ link-local mà cổng `g0/1` của `R-01` tự sinh theo EUI-64 trước khi chị Hạnh đặt `fe80::1`.

| MAC | Sau khi chèn `fffe` | Byte đầu trước | Byte đầu sau | Interface ID đầy đủ | Rút gọn |
|---|---|---|---|---|---|
| `1234.abcd.5678` | `1234.abff.fecd.5678` | `00010010` | `00010000` | `1034:abff:fecd:5678` | `1034:abff:fecd:5678` |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Soát tám cách viết trong bản nháp

Mức AI: AI-0.

Đồng nghiệp gửi Minh bản nháp có tám địa chỉ IPv6: (a) `2001:db8:5::a::1`; (b) `2001:db8:10:1a2b3::1`; (c) `2001:0db8:0000:0000:0000:0000:0000:00c1`; (d) `2001:db8:10:0:0:0:0:0:1`; (e) `fe80::a800:ff:fe00:h2`; (f) `2001:DB8:10:0:0:1:0:0`; (g) `2001:db8:20::1:0:0:0`; (h) `2001:db8:10:1:2:3:4`. Thiết bị sẽ từ chối mọi địa chỉ viết sai quy tắc.

Đầu vào: tám địa chỉ trên.
Đầu ra: (1) bảng 8 dòng ghi hợp lệ hay không; nếu không hợp lệ thì nêu đúng một lỗi; nếu hợp lệ thì ghi cách viết chuẩn và nói địa chỉ gốc đã chuẩn chưa; (2) với địa chỉ (a), liệt kê mọi địa chỉ đầy đủ 8 nhóm mà chuỗi đó có thể mang nghĩa.

| Địa chỉ | Hợp lệ? | Lỗi (nếu sai) | Cách viết chuẩn (nếu hợp lệ) | Địa chỉ gốc đã chuẩn? |
|---|---|---|---|---|
| (a) | Không | ... | | |

### N2. Chọn cách lấy địa chỉ và sắp thứ tự RS, RA

Mức AI: AI-0.

Ba cách máy lấy GUA: SLAAC; SLAAC + DHCPv6 không trạng thái; DHCPv6 có trạng thái. Bốn nhu cầu: (1) phòng họp chỉ cần máy tự có IPv6, DNS tự nhập tay; (2) HN-NV muốn máy tự tạo địa chỉ và tự nhận thêm DNS nội bộ; (3) phòng kế toán cần máy chủ cấp và ghi lại máy nào giữ địa chỉ nào, trong bao lâu; (4) Wi-Fi khách cần đơn giản nhất, không có máy chủ quản lý địa chỉ.

Đầu vào: bốn nhu cầu; năm sự việc xáo trộn khi `PC-02` mới bật: (A) `R-01` trả RA; (B) `PC-02` có GUA và dùng được; (C) `PC-02` bật lên, chưa có GUA; (D) `PC-02` ghép prefix với interface ID tự tạo; (E) `PC-02` gửi RS.
Đầu ra: (1) bảng 4 dòng ghi cách chọn và lý do không quá 15 từ; (2) thứ tự đúng năm sự việc; (3) hai thông tin RA mang cho PC.

| Nhu cầu | Cách lấy địa chỉ | Lý do |
|---|---|---|
| (1) | ... | ... |

### N3. Địa chỉ của ba máy trong HN-NV

Mức AI: AI-0.

Ba máy `PC-02`, `PC-03`, `PC-05` trong HN-NV để chế độ tự động (SLAAC), tạo interface ID theo EUI-64. RA của `R-01` mang prefix `2001:db8:10::/64`, gửi từ link-local `fe80::1`. MAC lấy từ bảng MAC dùng chung.

Đầu vào: ba máy, prefix và link-local trên.
Đầu ra: (1) bảng 3 dòng ghi interface ID, GUA (cách viết chuẩn, kèm `/64`), link-local và default gateway của từng máy; (2) `PC-03` chuyển sang dùng card mạng USB có MAC `aa00.0000.0033`: GUA mới là gì; (3) nhà mạng đổi prefix của HN-NV thành `2001:db8:11::/64`: GUA của `PC-02` thành gì, gateway có đổi không, vì sao (không quá 2 câu).

| Máy | MAC | Interface ID | GUA | Link-local | Gateway |
|---|---|---|---|---|---|
| `PC-02` | `aa00.0000.0002` | ... | ... | ... | ... |

### N4. Dual stack, tunnel hay NAT64

Mức AI: AI-0.

Sáu nhu cầu khi đưa IPv6 vào Sao Biển: (1) `PC-01` vừa mở trang đối tác chỉ có IPv4, vừa dùng dịch vụ mới chỉ có IPv6; (2) LAN Hà Nội và LAN Đà Nẵng chạy IPv6, đường WAN thuê giữa `R-01` và `R-02` chỉ hỗ trợ IPv4; (3) Wi-Fi khách chỉ cấp IPv6, khách cần mở hệ thống đặt vé của đối tác ở `192.0.2.80`; (4) `SRV-01` phục vụ khách truy cập bằng cả IPv4 và IPv6; (5) văn phòng Hải Phòng chạy IPv6, nối về Hà Nội qua mạng nhà cung cấp chỉ có IPv4; (6) nhóm máy mới chỉ có IPv6 cần in ra `PRN-01` đời cũ chỉ hiểu IPv4.

Đầu vào: sáu nhu cầu trên.
Đầu ra: bảng 6 dòng ghi phiên bản IP ở hai đầu, đoạn giữa, cơ chế chọn và lý do không quá 15 từ.

| Nhu cầu | Hai đầu | Đoạn giữa | Cơ chế | Lý do |
|---|---|---|---|---|
| (1) | ... | ... | ... | ... |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện câu trả lời của AI về IPv6

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Minh nhờ một trợ lý AI tóm tắt kiến thức IPv6 để làm tài liệu cho nhân viên mới và nhận câu trả lời sau:

```text
1. IPv6 dài 128 bit, viết thành 8 nhóm, mỗi nhóm 4 chữ số hệ 16.
2. Dấu :: dùng được nhiều lần để địa chỉ ngắn nhất, ví dụ
   2001:0db8:0000:0000:00a0:0000:0000:0001 viết thành 2001:db8::a0::1.
3. Giống IPv4, IPv6 có địa chỉ broadcast là ff02::1; gửi tới đó thì mọi máy trong LAN nhận.
4. PC mới bật gửi RS, router trả RA kèm prefix /64 và cho biết PC lấy địa chỉ theo cách nào.
5. Với EUI-64, PC chèn FFFE vào giữa MAC rồi đảo bit thứ 8 của byte đầu.
   Ví dụ MAC 0050.56c0.0008 cho interface ID 150:56ff:fec0:8.
6. Link-local fe80::/10 được router chuyển ra Internet, nên có thể đặt trang
   tour.saobien.example ở địa chỉ fe80::10 cho khách bên ngoài truy cập.
```

Đầu vào: câu trả lời trên.
Đầu ra: (1) chỉ ra mọi chỗ sai, mỗi chỗ kèm bằng chứng (lệnh `python -c` dùng `ipaddress` bạn tự chạy và kết quả, phép tính hệ 2 làm tay, hoặc dẫn chiếu RFC 4291); (2) bản đã sửa của 6 dòng; (3) bảng nhật ký.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lý do | Bằng chứng |
|---|---|---|---|

### P2. So sánh địa chỉ IPv4 và IPv6

Mức AI: AI-1.

Chị Hạnh chuẩn bị buổi hướng dẫn nội bộ "IPv4 và IPv6 khác nhau ở đâu". Minh cần một bảng so sánh và nhận xét về câu nhiều người hay nói: "Chuyển sang IPv6 là mạng tự động an toàn hơn".

Đầu vào: kiến thức Session 12 (địa chỉ riêng RFC 1918, các dải đặc biệt) và Session 13.
Đầu ra: (1) bảng so sánh 6 tiêu chí: độ dài và số địa chỉ, cách viết, địa chỉ định tuyến được trên Internet, địa chỉ chỉ có nghĩa trong phạm vi hẹp, cách gửi tới mọi máy trong LAN, máy tự lấy địa chỉ khi không có cấu hình tay; (2) chỉ ra 1 cặp hay bị coi là tương đương nhưng thực ra khác nhau, giải thích trong 3 câu; (3) nhận xét câu nói trên trong 3-4 câu.

| Tiêu chí | IPv4 | IPv6 | Giống hay khác |
|---|---|---|---|
| Độ dài | 32 bit | 128 bit | Khác |

### P3. Rà soát khối lệnh bật IPv6 trên R-02

Mức AI: AI-0.

Minh soạn khối lệnh bật IPv6 cho cổng `g0/1` của `R-02` (DN-NV) với prefix `2001:db8:20::/64` và gửi chị Hạnh duyệt. `R-02` chưa từng được cấu hình IPv6. Kèm theo khối lệnh, Minh ghi chú: "`PC-DN-01` sẽ lấy `2001:db8:20::1` làm default gateway vì đó là địa chỉ IPv6 duy nhất của cổng."

```text
enable
configure terminal
interface g0/1
no ip address
ipv6 address 2001:db8:20::1 ffff:ffff:ffff:ffff::
exit
```

Đầu vào: khối lệnh và ghi chú trên; yêu cầu cổng chạy dual stack.
Đầu ra: (1) bảng các lỗi tìm được: dòng lệnh hay ghi chú, lỗi, hậu quả cho DN-NV; (2) khối lệnh đã sửa; (3) default gateway thật mà `PC-DN-01` nhận nếu cổng giữ link-local tự sinh theo EUI-64, kèm bước tính.

| Vị trí | Lỗi | Hậu quả cho DN-NV |
|---|---|---|

### P4. Nhật ký truy cập để lộ thông tin gì

Mức AI: AI-1.

Nhật ký của trang `tour.saobien.example` ghi bốn địa chỉ nguồn trong một tuần: (1) `2001:db8:10:0:a800:ff:fe00:7`; (2) `2001:db8:77:0:a800:ff:fe00:7`; (3) `2001:db8:10:0:3c4d:9e21:7a0b:5f16`; (4) `2001:db8:10:0:21e:c9ff:fe5a:1b2c`. Prefix `2001:db8:77::/64` thuộc mạng Wi-Fi của một quán cà phê. Chị Hạnh muốn đánh giá rủi ro riêng tư của cách tạo interface ID trong công ty.

Đầu vào: bốn địa chỉ trên.
Đầu ra: (1) bảng 4 dòng ghi địa chỉ nào có dấu hiệu tạo theo EUI-64, dấu hiệu đó, MAC suy ngược (nếu có) và máy nào của Sao Biển (nếu khớp bảng MAC); (2) hai dòng nào nhiều khả năng là cùng một máy, vì sao; (3) trong 3-4 câu, nêu rủi ro riêng tư của EUI-64 và đề xuất cách tạo interface ID cho máy nhân viên.

| Địa chỉ | Dấu hiệu EUI-64? | MAC suy ngược | Máy của Sao Biển |
|---|---|---|---|

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Kế hoạch IPv6 và khối lệnh dual stack cho R-02

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; kế hoạch và khối lệnh tự làm).

Tập đoàn cấp cho chi nhánh Đà Nẵng khối `2001:db8:20::/48`. DN-NV phải dùng `2001:db8:20::/64`; DN-WIFI cần một prefix `/64` khác trong khối. Cả hai cổng của `R-02` phải giữ địa chỉ IPv4 hiện có.

Đầu vào: khối `2001:db8:20::/48`, hai cổng `g0/1`, `g0/2` của `R-02` và địa chỉ IPv4 trong bối cảnh chung.
Đầu ra: (1) bảng kế hoạch: mạng, cổng, IPv4, prefix IPv6, địa chỉ IPv6 của cổng, cách máy lấy địa chỉ (một trong ba cách đã học) kèm lý do; (2) khối lệnh Cisco IOS bật IPv6 cho cả hai cổng; (3) lệnh `python -c` dùng `ipaddress` chứng minh hai prefix nằm trong khối và không chồng lấn, kèm kết quả.

Tiêu chí: kế hoạch đúng khối và không chồng lấn; khối lệnh đủ và đúng cú pháp, giữ dual stack; lý do chọn cách lấy địa chỉ hợp với từng mạng; có kiểm chứng chạy thật.

### S2. Phiếu xử lý sự cố "máy không có IPv6"

Mức AI: AI-1.

Nhân viên thỉnh thoảng báo "máy chỉ có địa chỉ `fe80::...`, không có địa chỉ `2001:db8:...`". Chị Hạnh muốn Minh soạn một phiếu một trang để nhân viên hỗ trợ kiểm tra theo thứ tự.

Đầu vào: quá trình RS, RA, SLAAC; lệnh cấu hình IPv6 trên router; các loại địa chỉ IPv6.
Đầu ra: phiếu dạng bảng, mỗi dòng gồm bước kiểm tra, cách kiểm tra (quan sát, `ipconfig` trên PC, `show ipv6 interface brief` trên router), dấu hiệu đạt, việc làm khi không đạt. Tối thiểu 5 dòng, đi từ PC tới router. Thử phiếu với 2 sự cố tự đặt, ghi kết quả.

Tiêu chí: thứ tự hợp lý từ PC tới router; mỗi dòng kiểm tra đúng một thứ; dấu hiệu đạt dựa đúng vào loại địa chỉ (link-local, GUA, gateway); có 2 lần thử phiếu.

### S3. Lộ trình đưa IPv6 vào Sao Biển

Mức AI: AI-1.

Ban giám đốc muốn Sao Biển chạy IPv6 trong một năm mà không gián đoạn việc bán tour. Hiện trạng: `PRN-01` đời cũ chỉ hiểu IPv4; đường WAN thuê giữa Hà Nội và Đà Nẵng chỉ hỗ trợ IPv4; hệ thống đặt vé của một đối tác chỉ có IPv4; Wi-Fi khách dự kiến chỉ cấp IPv6.

Đầu vào: hiện trạng trên và ba cơ chế dual stack, tunnel, NAT64.
Đầu ra: (1) lộ trình 3 giai đoạn dạng bảng: giai đoạn, phạm vi (mạng, thiết bị), cơ chế dùng, cách kiểm tra đạt; (2) danh sách thiết bị phải giữ IPv4 và lý do; (3) 3 rủi ro bảo mật khi bật IPv6 và cách phòng ngừa ở mức chính sách, mỗi rủi ro không quá 2 câu.

Tiêu chí: mỗi nhu cầu có cơ chế phù hợp; thứ tự giai đoạn hợp lý, không cắt IPv4 của thiết bị còn cần; rủi ro bảo mật cụ thể, không coi IPv6 là tự động an toàn hơn; cách kiểm tra đạt đo được.

### S4. Bộ đề luyện viết địa chỉ IPv6 cho đồng nghiệp

Mức AI: AI-1.

Chị Hạnh nhờ Minh soạn một bộ đề ngắn để nhân viên hỗ trợ mới tự luyện trước khi được cấu hình thiết bị thật.

Đầu vào: hai quy tắc rút gọn, quy tắc khôi phục, các lỗi viết sai và cách tính EUI-64.
Đầu ra: (1) bộ 8 câu tự soạn: 2 câu rút gọn (ít nhất một câu có hai dãy nhóm 0), 2 câu khôi phục, 2 câu chọn cách viết hợp lệ (mỗi câu có phương án sai quy tắc), 2 câu tính EUI-64 (ít nhất một MAC có bit thứ 7 bằng 1); mọi địa chỉ dùng `2001:db8::/32` hoặc `fe80::/10`; (2) đáp án kèm lệnh `python -c` dùng `ipaddress` và kết quả chạy thật cho từng câu.

Tiêu chí: đủ 8 câu đúng dạng; đáp án đúng, có kiểm chứng chạy thật; phương án sai phản ánh lỗi hay gặp; không trùng ví dụ trong bài học và ngân hàng này.
