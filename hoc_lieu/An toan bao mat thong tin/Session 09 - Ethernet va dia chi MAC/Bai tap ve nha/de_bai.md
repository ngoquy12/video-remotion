# Bài tập về nhà – Session 09: Ethernet và địa chỉ MAC

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: công ty du lịch Sao Biển có văn phòng Hà Nội (dải `192.168.10.x`, switch `SW-01` là Cisco Catalyst 2960 với 24 cổng FastEthernet 100 Mbps và 2 cổng uplink, router `R-01`, access point `AP-01`) và chi nhánh Đà Nẵng (dải `192.168.20.x`, switch `SW-02`, router `R-02`). Minh là nhân viên hỗ trợ IT mới, chị Hạnh là quản trị hệ thống, chị Lan là nhân viên kinh doanh. Địa chỉ dùng trong các bài:

| Thiết bị | Địa chỉ IP | Địa chỉ MAC | Cổng của `SW-01` |
|---|---|---|---|
| `PC-01` | `192.168.10.21` | `AA:00:00:00:00:01` | 1 |
| `PC-02` | `192.168.10.22` | `AA:00:00:00:00:02` | 2 |
| `PC-03` | `192.168.10.23` | `AA:00:00:00:00:03` | 3 |
| `SRV-01` (Nginx, trang `tour.saobien.example`) | `192.168.10.10` | `AA:00:00:00:00:10` | 10 |
| `R-01`, cổng phía LAN Hà Nội | `192.168.10.1` | `AA:00:00:00:00:F1` | 24 |
| `R-01`, cổng phía liên kết WAN | không dùng trong bài | `AA:00:00:00:00:E1` | không nối `SW-01` |
| `R-02`, cổng phía LAN Đà Nẵng | `192.168.20.1` | `BB:00:00:00:00:F2` | không nối `SW-01` |
| `PC-DN-01` | `192.168.20.21` | `BB:00:00:00:00:21` | không nối `SW-01` |

Các MAC dạng `AA:00:...` và `BB:00:...` là MAC hư cấu dùng cho tài liệu, không thuộc hãng nào. Ví dụ OUI thật duy nhất dùng trong ngân hàng bài là `00:00:0C` (OUI của Cisco). MAC `00:00:0C:7A:3B:C5` trong các bài là MAC minh họa có OUI của Cisco; phần do hãng gán là số tự đặt. Kết quả lệnh, số đo, chi phí trong các bài là số liệu minh họa.

Quy ước: 1 byte = 8 bit; một MAC 48 bit viết 12 chữ số hệ 16, chia 6 cặp. Mọi phép đổi hệ, đếm bit, tính kích thước làm bằng tay, ghi đủ các bước; được dùng `int()`, `bin()`, `format()` của Python để tự kiểm tra sau khi đã làm xong, không thay cho các bước.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Đọc MAC sang nhị phân và tách OUI

Mức AI: AI-0.

Chị Hạnh đang làm sổ kiểm kê card mạng cho văn phòng Hà Nội. Minh nhận bốn địa chỉ MAC: của `PC-01`, `SRV-01`, `R-01` (cổng phía LAN) trong bảng địa chỉ chung, và `00:00:0C:7A:3B:C5` ghi trên nhãn một card mạng Cisco trong kho. Với mỗi MAC, Minh phải viết đủ 48 bit, tách phần OUI (24 bit đầu, mã tổ chức của hãng sản xuất NIC) và phần do hãng gán (24 bit sau), rồi cho biết hãng sản xuất nếu xác định được từ OUI.

Đầu vào: bốn MAC `AA:00:00:00:00:01`, `AA:00:00:00:00:10`, `AA:00:00:00:00:F1`, `00:00:0C:7A:3B:C5`.
Đầu ra: (1) bảng 4 dòng; (2) đếm số bit của một MAC, giải thích bằng số chữ số hệ 16 (không quá 2 câu).

| MAC | 48 bit (nhóm 8 bit) | OUI (hệ 16) | Phần hãng gán (hệ 16) | Hãng |
|---|---|---|---|---|
| `AA:00:00:00:00:01` | 10101010 00000000 ... | ... | ... | ... |

### C2. Việc nào thuộc tầng 1, việc nào thuộc tầng 2

Mức AI: AI-0.

Chị Hạnh đưa Minh 8 việc xảy ra khi chị Lan mở trang đặt tour, yêu cầu xếp mỗi việc vào tầng OSI và tầng TCP/IP 4 tầng (Application, Transport, Internet, Network Access): (1) NIC của `PC-01` biến các bit thành tín hiệu điện trên cáp tới cổng 1 của `SW-01`; (2) `AP-01` đưa bit ra không khí bằng sóng điện từ tới laptop của chị Lan; (3) NIC của `PC-01` nhận packet từ tầng trên, thêm header và trailer; (4) NIC của `SRV-01` bóc header và trailer, giao packet lên tầng trên; (5) một đường cáp quang mang xung ánh sáng; (6) `R-01` tra IP đích để chọn đường đi; (7) frame ghi MAC nguồn `AA:00:00:00:00:01`; (8) Nginx trả trang danh sách tour.

Đầu vào: 8 việc trên.
Đầu ra: (1) bảng 8 dòng; (2) trả lời ngắn: tên hai tầng con của tầng 2 và tầng con nào nằm trên; thiết bị đại diện của tầng 2; tầng 1 và tầng 2 nằm trên phần cứng nào của máy tính.

| Việc | Tầng OSI (số, tên) | Tầng TCP/IP | Đơn vị dữ liệu |
|---|---|---|---|
| (1) | ... | ... | ... |

### C3. Phân loại MAC đích unicast, multicast, broadcast

Mức AI: AI-0.

Minh ghi lại MAC đích của 8 frame đi trong LAN Hà Nội (minh họa): (1) `FF:FF:FF:FF:FF:FF`; (2) `AA:00:00:00:00:10`; (3) `01:00:5E:00:00:01`; (4) `BB:00:00:00:00:21`; (5) `AA:00:00:00:00:F1`; (6) `01:00:5E:00:00:FB`; (7) `00:00:0C:7A:3B:C5`; (8) `ff-ff-ff-ff-ff-ff` (chép từ một công cụ viết chữ thường và dùng dấu gạch ngang). Quy tắc của bài: broadcast là 48 bit toàn 1; MAC multicast của IPv4 bắt đầu bằng `01:00:5E`; các địa chỉ còn lại trong danh sách là unicast, chỉ định một NIC cụ thể.

Đầu vào: 8 MAC đích trên và bảng địa chỉ chung.
Đầu ra: bảng 8 dòng: byte đầu viết 8 bit, loại địa chỉ, địa chỉ chỉ định ai (một NIC nào; một nhóm thiết bị; mọi thiết bị trong LAN). Thêm 1 câu: MAC (4) có thuộc LAN Hà Nội không, dựa vào bảng địa chỉ.

| Frame | MAC đích | Byte đầu (8 bit) | Loại | Chỉ định ai |
|---|---|---|---|---|
| (1) | `FF:FF:FF:FF:FF:FF` | 11111111 | ... | ... |

### C4. Tính kích thước frame và kiểm tra hợp lệ

Mức AI: AI-0.

`SRV-01` nhận 5 frame (minh họa), số byte phần Data thực có trong frame (đã gồm byte đệm nếu bên gửi có đệm): (1) 46; (2) 1500; (3) 28; (4) 1000; (5) 1600. Frame Ethernet gồm MAC đích 6 byte, MAC nguồn 6 byte, Type 2 byte, Data, FCS 4 byte; Preamble và SFD không tính vào frame. Frame hợp lệ dài 64-1518 byte (Data 46-1500 byte); frame ngoài khoảng này bị hủy. Thêm hai số đo: một máy đo ghi được hai lần truyền dài 72 byte và 1526 byte, cả hai đã gồm Preamble và SFD (tổng 8 byte).

Đầu vào: 5 giá trị Data và 2 số đo trên.
Đầu ra: (1) bảng 5 dòng; (2) với mỗi số đo: kích thước frame thật và frame có hợp lệ không, ghi phép trừ.

| Frame | Data (byte) | Phép cộng | Kích thước frame (byte) | Hợp lệ? Vì sao |
|---|---|---|---|---|
| (1) | 46 | 6 + 6 + 2 + 46 + 4 | ... | ... |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Từ dãy 48 bit về MAC và so sánh OUI

Mức AI: AI-0.

Một bản ghi chép cũ của chị Hạnh chỉ còn ba MAC ở dạng nhị phân:
(a) `10111011 00000000 00000000 00000000 00000000 00100001`;
(b) `10101010 00000000 00000000 00000000 00000000 11100001`;
(c) `10111011 00000000 00000000 00000000 00000000 11110010`.
Minh cần đổi về dạng hệ 16 để đối chiếu với bảng địa chỉ chung, so sánh OUI, và ước lượng một OUI cho hãng gán được bao nhiêu MAC.

Đầu vào: ba dãy bit trên và bảng địa chỉ chung.
Đầu ra: (1) bảng 3 dòng; (2) cặp nào trong (a), (b), (c) có cùng OUI; (3) so sánh (b) với MAC cổng LAN của `R-01` (`AA:00:00:00:00:F1`): khác nhau bao nhiêu bit, ở byte nào; (4) tổng số MAC viết được bằng 48 bit và số MAC một hãng gán được dưới một OUI, viết dạng lũy thừa của 2 và số thập phân.

| Dãy | MAC hệ 16 | Thiết bị | OUI | Số bit 1 |
|---|---|---|---|---|
| (a) | ... | ... | ... | ... |

### N2. Kiểm tra lỗi bằng bit chẵn lẻ (minh họa)

Mức AI: AI-0.

Để hiểu ý phát hiện lỗi của FCS, chị Hạnh dùng một ví dụ đơn giản: bên gửi tính bit X cho mỗi byte, tổng số bit 1 chẵn thì X = 0, lẻ thì X = 1, rồi gửi X kèm byte. Bên nhận tính lại X từ byte nhận được; khác X gửi kèm thì báo lỗi. Đây chỉ là minh họa: FCS thật dài 4 byte và dùng CRC, mạnh hơn nhiều. Giả sử bit X luôn truyền đúng. Sáu byte `PC-01` gửi và `SRV-01` nhận:
(1) gửi 10110010, nhận 10110010; (2) gửi 01101100, nhận 01101000; (3) gửi 11100011, nhận 11010011; (4) gửi 00010000, nhận 00011101; (5) gửi 10101100, nhận 10101000; (6) gửi 10101100, nhận 10100000.

Đầu vào: 6 cặp byte trên.
Đầu ra: (1) bảng 6 dòng; (2) quy luật trong 2 câu: bit chẵn lẻ phát hiện được số bit sai nào, bỏ sót số bit sai nào.

| Cặp | Số bit 1 khi gửi, X gửi | Số bit 1 khi nhận, X tính lại | Số bit sai thật | Bên nhận kết luận | Đúng thực tế? |
|---|---|---|---|---|---|
| (1) | 4, X = 0 | ... | ... | ... | ... |

### N3. Đọc trường của 5 frame

Mức AI: AI-0.

Minh nhận 5 frame (minh họa) ghi theo thứ tự MAC đích | MAC nguồn | Type (hệ 16) | độ dài Data | FCS 4 byte:
(1) `FF:FF:FF:FF:FF:FF` | `AA:00:00:00:00:01` | `0806` | 46 byte;
(2) `AA:00:00:00:00:10` | `AA:00:00:00:00:01` | `0800` | 1500 byte;
(3) `AA:00:00:00:00:F1` | `AA:00:00:00:00:01` | `0800` | 1200 byte;
(4) `01:00:5E:00:00:FB` | `AA:00:00:00:00:10` | `0800` | 52 byte;
(5) `AA:00:00:00:00:F1` | `AA:00:00:00:00:02` | `0800` | 1600 byte.
Giá trị Type: `0800` là IPv4, `0806` là ARP, `86DD` là IPv6.

Đầu vào: 5 frame trên và bảng địa chỉ chung.
Đầu ra: (1) bảng 5 dòng; (2) frame (3) chở một packet mà `PC-01` không gửi cho chính `R-01`: IP đích của packet đó nằm trong hay ngoài dải `192.168.10.x`, giải thích bằng thiết bị nhận frame (2 câu, dựa vào Session 03).

| Frame | Gửi từ | Gửi tới (loại MAC đích) | Giao thức tầng 3 | Kích thước frame | Hợp lệ? |
|---|---|---|---|---|---|
| (1) | `PC-01` | ... | ... | ... | ... |

### N4. Chọn topology WAN cho các văn phòng

Mức AI: AI-0.

Sao Biển dự kiến mở thêm văn phòng ở Hải Phòng, Nha Trang, Cần Thơ, thành 5 văn phòng cùng Hà Nội và Đà Nẵng. Giá thuê minh họa: 3 triệu đồng mỗi liên kết WAN mỗi tháng. Ba yêu cầu: (a) giai đoạn 1 chỉ nối Hà Nội với Đà Nẵng; (b) 5 văn phòng, chi nhánh chủ yếu dùng `SRV-01` ở Hà Nội, ít trao đổi với nhau, ngân sách thấp; (c) 4 văn phòng Hà Nội, Đà Nẵng, Hải Phòng, Nha Trang, mọi cặp có đường nối trực tiếp, hỏng một liên kết vẫn liên lạc được.

Đầu vào: số văn phòng n từ 2 tới 6; ba yêu cầu trên.
Đầu ra: (1) bảng số liên kết với n = 2 tới 6; (2) mỗi yêu cầu: topology (point-to-point, hub and spoke, full mesh), số liên kết, chi phí tháng, lý do 1 câu; (3) với (b): văn phòng nào mất liên lạc khi hỏng liên kết Hà Nội – Đà Nẵng, khi hỏng `R-01`; (4) full mesh từ 5 lên 6 văn phòng thêm bao nhiêu liên kết.

| n | Hub and spoke: n - 1 | Full mesh: n(n - 1)/2 |
|---|---|---|
| 2 | ... | ... |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện câu trả lời về frame và MAC do AI sinh

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Minh nhờ một trợ lý AI tóm tắt bài Ethernet để đưa vào tài liệu bàn giao và nhận được:

```text
(a) Địa chỉ MAC dài 32 bit, viết bằng 8 chữ số hệ 16, ví dụ AA:00:00:00:00:01 của PC-01.
(b) 24 bit đầu của MAC là OUI, mã của hãng sản xuất card mạng; ví dụ 00:00:0C là OUI của Cisco.
(c) Frame Ethernet hợp lệ dài từ 64 đến 1518 byte; Preamble và SFD không tính vào frame.
(d) Trường Type cho biết giao thức của dữ liệu bên trong; khi ping SRV-01, Type ghi giá trị ICMP.
(e) FCS là một bit chẵn lẻ ở cuối frame: tổng số bit 1 chẵn thì FCS = 0, lẻ thì FCS = 1.
(f) Địa chỉ broadcast là 00:00:00:00:00:00, frame gửi tới mọi thiết bị trong LAN.
(g) MAC đích 01:00:5E:00:00:FB là một địa chỉ multicast của IPv4.
(h) Các thông tin trên đều đúng theo chuẩn Ethernet, có thể đưa thẳng vào tài liệu.
```

Đầu vào: câu trả lời trên, bài đọc Session 09.
Đầu ra: (1) với mỗi dòng: giữ, sửa hoặc loại bỏ, kèm bằng chứng (trích bài đọc, phép đếm bit hoặc lệnh Python bạn tự chạy); (2) bản tóm tắt đã sửa; (3) bảng nhật ký.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lỗi và lý do | Bằng chứng |
|---|---|---|---|

### P2. Đọc kết quả ipconfig /all của một máy có USB Wi-Fi

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; phân tích tự làm).

`PC-03` là máy bàn, không có Wi-Fi sẵn; Minh vừa cắm một USB Wi-Fi để máy dùng Wi-Fi của `AP-01` khi dời bàn. Kết quả `ipconfig /all` (minh họa, rút gọn):

```text
Ethernet adapter Ethernet:
   Physical Address. . . . . . . . . : AA-00-00-00-00-03
   IPv4 Address. . . . . . . . . . . : 192.168.10.23(Preferred)
Wireless LAN adapter Wi-Fi:
   Description . . . . . . . . . . . : USB Wi-Fi Adapter
   Physical Address. . . . . . . . . : AA-00-00-00-00-33
   Media State . . . . . . . . . . . : Media disconnected
```

Minh ghi chú: "MAC là địa chỉ của máy tính, nên PC-03 có một MAC; USB Wi-Fi chỉ là phụ kiện."

Đầu vào: kết quả trên; máy tính của bạn.
Đầu ra: (1) số NIC, MAC từng NIC viết dạng dấu hai chấm, OUI từng MAC; (2) phản biện ghi chú của Minh trong 3-4 câu (MAC gắn với cái gì; USB Wi-Fi thêm gì ở tầng 1, 2); (3) chạy `ipconfig /all` trên máy bạn, ghi ngày giờ, số adapter, MAC mỗi adapter nhưng che 6 chữ số cuối (ví dụ `00:00:0C:xx:xx:xx`), tra OUI trên danh sách đăng ký OUI công khai của IEEE và ghi kết quả.

### P3. Bit chẵn lẻ phát hiện được bao nhiêu phần lỗi

Mức AI: AI-0 (câu 1-2), AI-1 (câu 3).

Ghi chép bài giảng gốc viết: dùng 1 bit chẵn lẻ "phát hiện ra 1/2 số lỗi". Chị Hạnh muốn Minh kiểm tra câu này với byte 10101100. Một kiểu lỗi là một tập các vị trí bit bị đổi (1 tới 8 vị trí trong 8 bit); giả sử mọi kiểu lỗi có khả năng xảy ra như nhau. Trên cáp đồng chạy gần nguồn nhiễu, nhiễu hay làm hỏng nhiều bit liền nhau.

Đầu vào: byte 10101100; số tổ hợp C(8, k).
Đầu ra: (1) bảng số kiểu lỗi theo số bit sai k = 1 tới 8, cột phát hiện được hay không; (2) tổng kiểu lỗi phát hiện được, bỏ sót, tỉ lệ phần trăm phát hiện; câu "1/2 số lỗi" đúng tới đâu, giả định nào làm nó kém sát thực tế (3 câu); (3) giải thích trong 3-4 câu vì sao Ethernet không dùng bit chẵn lẻ mà dùng FCS 4 byte tính bằng CRC (không cần trình bày thuật toán CRC).

| Số bit sai k | Số kiểu lỗi C(8, k) | Bit chẵn lẻ phát hiện? |
|---|---|---|
| 1 | 8 | ... |

### P4. Đối chiếu sổ kiểm kê MAC

Mức AI: AI-1.

Sổ kiểm kê của chị Hạnh ghi MAC của `PC-01`, `PC-02`, `PC-03`, `SRV-01`, `R-01` đúng như bảng địa chỉ chung. Đợt kiểm tra tuần này (minh họa) thấy: `PC-01` đèn cổng tắt, không vào mạng; `PC-02` báo MAC `AA:00:00:00:00:2A` sau khi tuần trước được thay card mạng; `PC-03` có thêm MAC `AA:00:00:00:00:33` của USB Wi-Fi; `SRV-01` khớp sổ; ổ mạng phòng họp có một thiết bị lạ dán nhãn MAC `00:00:0C:7A:3B:C5` không ai khai báo.

Đầu vào: sổ kiểm kê và kết quả kiểm tra trên.
Đầu ra: (1) bảng 5 dòng; (2) trả lời trong 3 câu: "về lý thuyết MAC là duy nhất" thì sổ kiểm kê MAC có đủ để khẳng định một thiết bị là hợp lệ không (liên hệ Session 04); (3) hai quy định ngắn cho văn phòng để sổ kiểm kê luôn đúng.

| Thiết bị | Khác biệt với sổ | Nguyên nhân có thể | Tầng liên quan | Việc cần làm |
|---|---|---|---|---|
| `PC-01` | ... | ... | ... | ... |

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Sơ đồ LAN cho văn phòng Hà Nội hai lầu

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; thiết kế và lý do tự làm).

Văn phòng Hà Nội thuê thêm lầu 2 của tòa nhà cho 10 nhân viên mới, có 1 máy in và cần Wi-Fi cho khách. `SW-01` hiện còn ít cổng trống. Chị Hạnh giao Minh vẽ sơ đồ LAN mới theo mô hình star hoặc extended star (không dùng bus, ring), đặt tên thiết bị theo quy ước Sao Biển.

Đầu vào: thiết bị hiện có; kiến thức tầng 1, tầng 2, topology LAN của Session 09.
Đầu ra: (1) sơ đồ (vẽ tay hoặc công cụ bất kỳ) có tên thiết bị; (2) bảng đường nối: hai đầu, môi trường truyền dẫn, dạng tín hiệu ở tầng 1; (3) chỉ ra switch nào là trung tâm của mỗi "ngôi sao", thiết bị nào hoạt động ở tầng 2; (4) 3 câu: điểm hỏng nào làm cả lầu 2 mất mạng, cách giảm ảnh hưởng.

Tiêu chí: đúng mô hình star hoặc extended star; môi trường và tín hiệu ghi đúng; nhận diện đúng thiết bị tầng 2 và điểm hỏng chung; đặt tên nhất quán, người không chuyên đọc được.

### S2. Đề xuất WAN cho mạng lưới văn phòng của riêng bạn

Mức AI: AI-1.

Ban giám đốc Sao Biển muốn so sánh hơn một phương án trước khi thuê đường truyền. Bạn tự đặt số văn phòng (4 tới 7), vai trò từng văn phòng, mức trao đổi giữa các văn phòng, ngân sách tháng và giá một liên kết (ghi là số giả định).

Đầu vào: kiến thức point-to-point, hub and spoke, full mesh của Session 09.
Đầu ra: (1) bảng giả định; (2) ít nhất 2 phương án, mỗi phương án có sơ đồ, số liên kết (tính bằng công thức, ghi phép tính), số cổng WAN cần ở router trung tâm, chi phí tháng; (3) bảng so sánh theo chi phí, khả năng mở rộng, khả năng chịu hỏng một liên kết; (4) phương án chọn và 3 câu lý do.

Tiêu chí: giả định hợp lý, sát bối cảnh; số liên kết và chi phí tính đúng; so sánh đúng đặc điểm từng topology; lựa chọn có lý do, nhất quán với giả định.

### S3. Phiếu hướng dẫn đọc frame Ethernet

Mức AI: AI-1.

Bộ phận hỗ trợ sắp nhận hai nhân viên mới. Chị Hạnh giao Minh soạn một phiếu một trang để họ đọc được frame Ethernet khi xem nhật ký mạng.

Đầu vào: kiến thức Lesson 03 và 04 của Session 09.
Đầu ra: (1) bảng các trường của frame theo thứ tự: tên trường, số byte, nội dung, câu hỏi trường đó trả lời; ghi rõ Preamble và SFD không tính vào frame; (2) ba frame ví dụ do bạn tự đặt dùng thiết bị Sao Biển, một unicast, một multicast, một broadcast, mỗi frame có kích thước tính bằng phép cộng và kết luận hợp lệ, có ít nhất một frame không hợp lệ; (3) phần "lỗi hay gặp" tối thiểu 3 dòng.

Tiêu chí: đủ trường, đúng thứ tự và số byte; ví dụ đúng loại MAC và kích thước; lỗi hay gặp sát thực tế; người mới làm theo được.

### S4. Bộ thẻ luyện tập Session 09

Mức AI: AI-1.

Chị Hạnh muốn mỗi sáng thứ hai nhân viên hỗ trợ làm nhanh vài thẻ luyện tập, mỗi thẻ một câu hỏi ngắn trong bối cảnh Sao Biển, mặt sau là đáp án.

Đầu vào: nội dung bốn lesson của Session 09.
Đầu ra: bộ 8 thẻ, 2 thẻ cho mỗi lesson (tầng 1 và tầng 2; LLC, MAC và NIC; cấu trúc MAC và topology; frame và loại MAC). Mỗi thẻ gồm: câu hỏi dùng số liệu Sao Biển do bạn tự đặt (MAC hư cấu dạng `AA:00:...`, OUI thật chỉ dùng `00:00:0C`), đáp án có các bước; thẻ có phép tính ghi thêm lệnh `python -c` bạn đã chạy kèm kết quả.

Tiêu chí: phủ đủ bốn lesson; số liệu mới, sát bối cảnh; đáp án đúng, phép tính có lệnh kiểm tra thật; câu hỏi rõ, làm trong 2-3 phút.
