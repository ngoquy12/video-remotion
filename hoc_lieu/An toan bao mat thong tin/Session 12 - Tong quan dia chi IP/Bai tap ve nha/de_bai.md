# Bài tập về nhà – Session 12: Tổng quan địa chỉ IP

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: công ty du lịch Sao Biển dùng khối địa chỉ riêng `10.20.0.0/22` cho mạng nội bộ và ra Internet qua `R-01` bằng NAT với địa chỉ công cộng `203.0.113.25`. Minh là nhân viên hỗ trợ IT, chị Hạnh là quản trị hệ thống. Địa chỉ dùng trong các bài:

| Thiết bị hoặc mạng | Địa chỉ |
|---|---|
| HN-NV (nhân viên Hà Nội), gateway là `g0/1` của `R-01` | `10.20.0.0/23`, gateway `10.20.0.1` |
| `PC-01`, `PRN-01` | trong HN-NV; `PC-01` là `10.20.0.21` |
| HN-SRV (máy chủ Hà Nội), gateway là `g0/2` của `R-01` | `10.20.2.192/27`, gateway `10.20.2.193` |
| `SRV-01` (Nginx, trang `tour.saobien.example`) | `10.20.2.200` |
| DN-NV (nhân viên Đà Nẵng), gateway là `g0/1` của `R-02` | `10.20.2.0/25`, gateway `10.20.2.1` |
| `PC-DN-01` | `10.20.2.21` |
| WAN `R-01` – `R-02` | `10.20.2.224/30` (`R-01` là `.225`, `R-02` là `.226`) |
| Website công khai của Sao Biển (nhà cung cấp hosting) | `198.51.100.40` |

Quy ước dùng trong mọi bài, trừ khi đề ghi khác:

- Các dải `198.51.100.x` và `203.0.113.x` thực tế dành cho tài liệu; trong ngân hàng này chúng đóng vai địa chỉ công cộng.
- Lớp A, B, C, D, E xếp theo octet đầu như bảng của Lesson 01; octet đầu 0 và 127 không xếp vào lớp nào dùng để gán cho máy.
- Dải đặc biệt theo bảng của Lesson 03: `0.0.0.0/8`, `127.0.0.0/8`, `169.254.0.0/16`, `224.0.0.0/4`, `240.0.0.0/4`, `255.255.255.255`. Nếu một địa chỉ nằm trong hai dải, ghi dải hẹp hơn.
- Kiểm tra địa chỉ riêng RFC 1918 bằng phép `in ipaddress.ip_network(...)` với từng dải `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`; không dùng thuộc tính `is_private`.
- Mỗi router giảm TTL đi 1 trước khi chuyển tiếp; TTL về 0 thì router hủy gói. Máy đích không giảm TTL. Đường đi và kết quả lệnh trong các bài là minh họa.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài. Bài có phép tính phải ghi các bước; được dùng `python -c` với module `ipaddress` để tự kiểm tra lại, nhưng phải ghi lệnh đã chạy và kết quả. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Xếp lớp mười địa chỉ trong sổ thiết bị

Mức AI: AI-0.

Chị Hạnh giao Minh rà sổ thiết bị cũ, trong đó có 10 địa chỉ IPv4 ghi lẫn lộn của máy nội bộ, máy ngoài Internet và vài địa chỉ chép nhầm: `10.20.2.200`, `126.10.20.30`, `127.0.0.1`, `128.0.5.9`, `172.24.10.5`, `191.200.3.4`, `198.51.100.40`, `223.1.2.3`, `239.255.255.250`, `240.1.1.1`. Trước khi xóa các dòng sai, Minh cần biết mỗi địa chỉ thuộc lớp nào và có gán được cho một máy hay không. Lớp đọc từ các bit đầu của octet đầu, nên phải viết octet đầu ở hệ 2 đủ 8 bit.

Đầu vào: 10 địa chỉ trên.
Đầu ra: bảng 10 dòng; với địa chỉ không thuộc lớp A đến E dùng được, ghi lý do vào cột "Lớp".

| Địa chỉ | Octet đầu ở hệ 2 | Lớp | Prefix mặc định | Gán cho máy? |
|---|---|---|---|---|
| `10.20.2.200` | `00001010` | A | /8 | Có |

### C2. Đếm địa chỉ của từng lớp

Mức AI: AI-0.

Minh soạn một trang giới thiệu cho thực tập sinh về lý do IPv4 cạn địa chỉ. Chị Hạnh yêu cầu mọi con số phải tính được từ số bit, không chép từ bảng có sẵn. Với lớp A, B, C, tổng số địa chỉ của lớp tính bằng số mạng dùng được nhân 2 mũ số bit host (kể cả địa chỉ mạng và broadcast). Với lớp D, E, tổng số địa chỉ tính bằng số giá trị octet đầu nhân 2^24.

Đầu vào: bảng lớp A đến E của Lesson 01.
Đầu ra: (1) bảng 5 dòng như mẫu, ghi phép tính lũy thừa của 2; (2) cộng tổng số địa chỉ của 5 lớp với hai nhóm octet đầu 0 và 127, so sánh với 2^32; (3) mỗi lớp chiếm bao nhiêu phần trăm không gian IPv4, làm tròn 2 chữ số thập phân.

| Lớp | Số mạng dùng được | Số host mỗi mạng | Tổng số địa chỉ của lớp |
|---|---|---|---|
| A | 2^7 - 2 = 126 | 2^24 - 2 = ... | 126 × 2^24 = ... |

### C3. Riêng, công cộng hay đặc biệt

Mức AI: AI-0.

Minh xem bảng kết nối của `R-01` và chép ra 10 địa chỉ: `10.20.2.200`, `172.20.14.3`, `172.40.1.1`, `192.168.1.1`, `11.20.0.21`, `169.254.33.7`, `127.0.0.1`, `225.1.2.3`, `255.255.255.255`, `203.0.113.25`. Chị Hạnh cần biết địa chỉ nào là địa chỉ riêng theo RFC 1918 (không được định tuyến trên Internet), địa chỉ nào là công cộng, địa chỉ nào thuộc dải đặc biệt. Mỗi kết luận phải có bằng chứng là kết quả lệnh Python dùng phép `in ipaddress.ip_network(...)`.

Đầu vào: 10 địa chỉ, ba dải RFC 1918, bảng dải đặc biệt.
Đầu ra: (1) bảng 10 dòng như mẫu; (2) lệnh `python -c` bạn đã chạy để kiểm tra cả 10 địa chỉ và kết quả chép nguyên.

| Địa chỉ | Loại (riêng / công cộng / đặc biệt) | Dải chứa địa chỉ | Kết quả kiểm tra |
|---|---|---|---|
| `10.20.2.200` | Riêng | `10.0.0.0/8` | `True` với `10.0.0.0/8` |

### C4. Sáu phiếu ghi chép có địa chỉ lạ

Mức AI: AI-0.

Trong một tuần, Minh nhận 6 phiếu: (a) laptop phòng họp nối `AP-01` hiện địa chỉ `169.254.71.12`, không mở được trang đặt tour; (b) trên `PC-07`, `ping 127.0.0.1` có trả lời nhưng `ping 10.20.0.1` không có trả lời; (c) cấu hình `R-01` có tuyến `0.0.0.0/0` trỏ về nhà mạng, đồng nghiệp hỏi đây có phải dải `0.0.0.0/8` không; (d) lúc khởi động, `PC-05` gửi một bản tin có địa chỉ nguồn `0.0.0.0`, địa chỉ đích `255.255.255.255`; (e) phần mềm camera gửi luồng hình tới `239.1.1.10`; (f) một đồng nghiệp đặt địa chỉ `245.10.0.1` cho máy in mới.

Đầu vào: 6 phiếu trên và bảng dải đặc biệt.
Đầu ra: bảng 6 dòng; phiếu (d) ghi cả hai địa chỉ.

| Phiếu | Dải hoặc cách viết | Ý nghĩa | Kết luận hoặc việc tiếp theo |
|---|---|---|---|
| (a) | `169.254.0.0/16` | ... | ... |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Lần theo TTL qua từng router

Mức AI: AI-0.

Đường đi (minh họa): `PC-01` tới `SRV-01` qua `R-01`; giữa HN-NV hoặc HN-SRV và DN-NV qua `R-01`, `R-02`; `PC-01` tới website `198.51.100.40` qua `R-01` rồi 7 router nhà mạng `ISP-1` đến `ISP-7`. Minh ghi 6 gói: (1) `SRV-01` gửi `PC-DN-01`, TTL ban đầu 64; (2) `PC-01` gửi website, TTL 128; (3) công cụ chẩn đoán trên `PC-01` gửi website với TTL 3; (4) `PC-01` gửi `PRN-01`, TTL 1; (5) `PC-01` gửi `SRV-01`, TTL 1; (6) `PC-DN-01` gửi `SRV-01`, TTL 2.

Đầu vào: đường đi và 6 gói trên.
Đầu ra: (1) bảng 6 dòng như mẫu; (2) website trả lời `PC-01` với TTL=56, máy chủ DNS nhà mạng `203.0.113.53` trả lời với TTL=61, cả hai đặt TTL ban đầu 64: mỗi trả lời đã qua bao nhiêu router, ghi phép tính.

| Gói | TTL ban đầu | Các router trên đường | Tới đích với TTL bao nhiêu, hoặc router nào hủy |
|---|---|---|---|
| (1) | 64 | `R-01`, `R-02` | ... |

### N2. Đọc bốn trường trong header IPv4

Mức AI: AI-0.

Minh bắt được 4 gói đi qua `R-01` và chép lại vài byte trong header, viết ở hệ 16 (minh họa). Byte 1 gồm Version (4 bit đầu) và IHL (4 bit sau, đơn vị 4 byte); byte 3-4 là Total Length; byte 9 là TTL.

```text
G1: Byte 1 = 45   Byte 3 - 4 = 00 54   Byte 9 = 7E
G2: Byte 1 = 45   Byte 3 - 4 = 05 DC   Byte 9 = 3F
G3: Byte 1 = 46   Byte 3 - 4 = 00 30   Byte 9 = 01
G4: Byte 1 = 60   (Minh không chép tiếp)
```

Đầu vào: 4 dòng trên.
Đầu ra: (1) bảng 4 dòng như mẫu, ghi byte 1 ở dạng 8 bit; (2) G1 rời máy gửi với TTL 128, G2 với TTL 64: mỗi gói đã qua bao nhiêu router; (3) G3 cần được `R-01` chuyển sang mạng khác, `R-01` xử lý thế nào; (4) vì sao không đọc G4 theo bảng IPv4.

| Gói | Byte 1 (8 bit) | Version | Header (byte) | Total Length (byte) | Dữ liệu sau header (byte) | TTL |
|---|---|---|---|---|---|---|
| G1 | `0100 0101` | 4 | 5 × 4 = 20 | ... | ... | ... |

### N3. Ai nhìn thấy địa chỉ nào

Mức AI: AI-0.

Chị Hạnh muốn Minh hiểu chỗ nào địa chỉ riêng `10.20.x.x` được giữ nguyên, chỗ nào bị đổi. Quy ước: lưu lượng giữa Hà Nội và Đà Nẵng đi qua đường WAN nội bộ, giữ nguyên địa chỉ; chỉ lưu lượng ra Internet mới được `R-01` NAT sang `203.0.113.25`. Sáu tình huống: (1) `PC-01` mở trang đặt tour trên `SRV-01`; (2) `PC-DN-01` mở trang đặt tour trên `SRV-01`; (3) `PC-01` mở website `198.51.100.40`; (4) website trả lời cho tình huống (3); (5) một khách hàng ở nhà gõ `10.20.2.200` để mở trang đặt tour; (6) một công ty khác cũng dùng địa chỉ riêng `10.20.0.21` cho một máy, máy đó và `PC-01` cùng mở website `198.51.100.40`.

Đầu vào: 6 tình huống trên.
Đầu ra: bảng 6 dòng như mẫu; tình huống (4) ghi địa chỉ đích thay cho địa chỉ nguồn.

| Tình huống | Địa chỉ khi gói rời máy gửi | Địa chỉ bên nhận thấy | `R-01` có đổi địa chỉ không | Lý do (không quá 20 từ) |
|---|---|---|---|---|
| (1) | `10.20.0.21` | ... | ... | ... |

### N4. Bao nhiêu địa chỉ không dùng làm địa chỉ công cộng

Mức AI: AI-0.

Một đồng nghiệp nói "IPv4 có 4,29 tỷ địa chỉ công cộng". Chị Hạnh yêu cầu Minh đếm lại theo các bảng đã học: ba dải RFC 1918 và sáu dòng của bảng dải đặc biệt không dùng làm địa chỉ công cộng thông thường. Số địa chỉ của một dải `/n` là 2^(32 - n). Khi cộng, không được đếm trùng địa chỉ nằm trong hai dải.

Đầu vào: ba dải RFC 1918, bảng dải đặc biệt, 2^32 = 4.294.967.296.
Đầu ra: (1) bảng 9 dòng như mẫu; (2) tổng ba dải RFC 1918, tổng các dải đặc biệt sau khi bỏ phần trùng, tổng chung và phần trăm không gian IPv4 (làm tròn 4 chữ số thập phân); (3) số địa chỉ còn lại; (4) dải `10.0.0.0/8` chứa được bao nhiêu khối cỡ `10.20.0.0/22` của Sao Biển.

| Dải | Số địa chỉ | Tương đương (mạng lớp A, B hoặc C) | Ghi chú trùng |
|---|---|---|---|
| `10.0.0.0/8` | 2^24 = 16.777.216 | 1 mạng lớp A | Không |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện câu trả lời của AI về địa chỉ IPv4

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Minh hỏi một trợ lý AI "tóm tắt những điều cần biết về địa chỉ IPv4" và nhận câu trả lời sau:

```text
1. IPv4 dùng địa chỉ 32 bit, tổng cộng 2^32 = 4.294.967.296 địa chỉ.
2. Lớp A có octet đầu từ 0 đến 127, gồm 128 mạng dùng được, mỗi mạng 16.777.214 host.
3. Ba dải riêng RFC 1918 là 10.0.0.0/8, 172.16.0.0/12 (từ 172.16.0.0 đến 172.31.255.255) và 192.168.0.0/16.
4. Máy mang địa chỉ 169.254.x.x đã nhận địa chỉ riêng RFC 1918 từ máy chủ DHCP, dùng bình thường như 10.x.x.x.
5. Lệnh ping 127.0.0.1 có trả lời chứng tỏ card mạng và đường ra Internet đều tốt.
6. Trường IHL thường bằng 5, nghĩa là header dài 5 × 4 = 20 byte.
7. TTL dài 8 bit nên giá trị tối đa là 256; mỗi router giảm TTL đi 1, về 0 thì gói bị hủy.
8. Dải 224.0.0.0/4 dành cho multicast.
Các thông tin trên đã được kiểm chứng đầy đủ.
```

Đầu vào: câu trả lời trên.
Đầu ra: (1) chỉ ra mọi chỗ sai, mỗi chỗ kèm bằng chứng (lệnh `python -c` bạn tự chạy và kết quả, hoặc dẫn chiếu bài đọc của Session 12); (2) bản đã sửa; (3) bảng nhật ký cho đủ 9 dòng.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lý do | Bằng chứng |
|---|---|---|---|

### P2. Lệnh kiểm tra địa chỉ riêng của đồng nghiệp

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; lệnh và kết quả tự chạy).

Để lọc nhật ký của `R-01`, một đồng nghiệp viết lệnh dưới đây và kết luận: "Địa chỉ nào in `True` là địa chỉ riêng RFC 1918 trong mạng nội bộ, không cần xem xét."

```text
python -c "import ipaddress as I;[print(a, I.ip_address(a).is_private) for a in ['10.20.0.21','203.0.113.25','169.254.33.7','127.0.0.1','172.40.1.1','198.51.100.40']]"
```

Đầu vào: lệnh trên; máy tính có Python 3.
Đầu ra: (1) chép nguyên kết quả khi bạn chạy lệnh, ghi phiên bản Python; (2) bảng 6 dòng như mẫu; (3) lệnh `python -c` đã sửa, dùng phép `in ipaddress.ip_network(...)`, kèm kết quả; (4) 3-4 câu giải thích vì sao kết luận của đồng nghiệp sai và hậu quả nếu dùng lệnh cũ để lọc nhật ký.

| Địa chỉ | `is_private` | Thuộc RFC 1918? | Thực chất là gì |
|---|---|---|---|
| `10.20.0.21` | ... | ... | ... |

### P3. Vòng lặp ở tầng 3 và vòng lặp ở tầng 2

Mức AI: AI-0.

Sau khi chị Hạnh xóa interface loopback 1 trên `R-01`, mạng `10.20.3.0/24` không còn nối vào router nào. Một đồng nghiệp lại gõ thêm hai tuyến (minh họa): trên `R-02` là `ip route 10.20.3.0 255.255.255.0 10.20.2.225`, trên `R-01` là `ip route 10.20.3.0 255.255.255.0 10.20.2.226`. Cùng tuần đó, ở một văn phòng khác, hai switch không có STP được nối với nhau bằng hai sợi cáp, và một máy gửi một frame broadcast.

Đầu vào: hai tình huống trên.
Đầu ra: (1) `PC-DN-01` gửi một gói tới `10.20.3.50` với TTL ban đầu 64, rồi một gói với TTL 255: với mỗi gói, `R-02` và `R-01` mỗi router xử lý gói mấy lần, router nào hủy gói, gói đi qua đường WAN mấy lần; (2) bảng so sánh như mẫu; (3) 3 câu kết luận vì sao vòng lặp tầng 2 nguy hiểm hơn và cách sửa vòng lặp tầng 3 ở đây.

| Tiêu chí | Vòng lặp tầng 3 (`R-01`, `R-02`) | Vòng lặp tầng 2 (hai switch) |
|---|---|---|
| Đơn vị dữ liệu chạy vòng | ... | ... |

### P4. Vì sao IPv4 cần địa chỉ riêng và NAT

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; số liệu và lập luận tự làm).

Một thực tập sinh hỏi: "Sao Sao Biển không xin mỗi máy một địa chỉ công cộng cho đơn giản?" Theo kế hoạch địa chỉ, công ty có các nhu cầu HN-NV 400 host, DN-NV 120, Wi-Fi khách Đà Nẵng 60, HN-SRV 20 và đường WAN 2; giả sử mọi lưu lượng ra Internet đi qua `R-01` với một địa chỉ công cộng `203.0.113.25`.

Đầu vào: số liệu trên; bài đọc Lesson 01 và 02.
Đầu ra: (1) tổng số địa chỉ Sao Biển cần và số địa chỉ công cộng cần ở hai phương án: mỗi máy một địa chỉ công cộng, hoặc địa chỉ riêng cộng NAT; (2) bảng so sánh ba kỹ thuật tiết kiệm (địa chỉ riêng, NAT, chia mạng con); (3) 4-5 câu trả lời thực tập sinh, nêu cả một hạn chế của địa chỉ riêng.

| Kỹ thuật | Tiết kiệm bằng cách nào | Ví dụ ở Sao Biển |
|---|---|---|
| Địa chỉ riêng RFC 1918 | ... | ... |

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Phiếu chẩn đoán "máy có địa chỉ lạ"

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; phiếu và ví dụ tự làm).

Bộ phận hỗ trợ của Sao Biển hay nhận câu hỏi "máy tôi hiện địa chỉ lạ, có sao không". Chị Hạnh giao Minh soạn một phiếu một trang: người dùng chạy `ipconfig`, đọc địa chỉ IPv4 của máy rồi dò theo phiếu để biết tình trạng và việc cần làm.

Đầu vào: bảng dải đặc biệt, ba dải RFC 1918, kế hoạch địa chỉ `10.20.0.0/22` của Sao Biển.
Đầu ra: (1) phiếu dạng bảng, mỗi dòng gồm: dấu hiệu địa chỉ, ý nghĩa, lệnh kiểm tra tiếp (`ping 127.0.0.1`, `ping` gateway...), việc cần làm; tối thiểu 6 dòng, có dòng "địa chỉ bình thường"; (2) thử phiếu với 3 địa chỉ tự đặt, ghi kết quả dò.

Tiêu chí: đủ các trường hợp và không sai dải; thứ tự kiểm tra hợp lý, đi từ máy ra mạng; người không chuyên làm theo được; 3 lần thử có kết quả rõ ràng.

### S2. Thẻ tra cứu địa chỉ IPv4 một trang

Mức AI: AI-1.

Phòng IT sắp nhận hai thực tập sinh. Chị Hạnh muốn một thẻ tra cứu in trên một trang A4 để họ tự xếp loại một địa chỉ IPv4 và đọc được vài trường của header.

Đầu vào: nội dung ba lesson của Session 12.
Đầu ra: thẻ một trang gồm: (1) bảng lớp A đến E có octet đầu, bit đầu, prefix mặc định; (2) ba dải RFC 1918 và bảng dải đặc biệt; (3) thứ tự xếp loại một địa chỉ (dải đặc biệt, riêng, công cộng) và lệnh `python -c` mẫu dùng phép `in`; (4) bốn trường Version, IHL, Total Length, TTL với cách đọc; (5) mục "lỗi hay gặp" tối thiểu 4 dòng, mỗi dòng có cách tự kiểm tra.

Tiêu chí: số liệu đúng mọi ô; thứ tự xếp loại dùng được với mọi địa chỉ; lệnh mẫu chạy được và có kết quả kèm theo; lỗi hay gặp sát thực tế.

### S3. Quy trình duyệt địa chỉ trước khi gán

Mức AI: AI-1.

Các văn phòng của Sao Biển thỉnh thoảng tự đặt địa chỉ cho thiết bị mới, có lần đặt trúng dải đặc biệt hoặc trùng mạng đang dùng. Chị Hạnh muốn mọi địa chỉ đề xuất phải qua một quy trình duyệt ngắn trước khi gán.

Đầu vào: kế hoạch `10.20.0.0/22`, ba dải RFC 1918, bảng dải đặc biệt.
Đầu ra: (1) quy trình 4-6 bước, mỗi bước một câu hỏi có hoặc không và việc làm khi không đạt; (2) với mỗi bước, lệnh `python -c` kiểm tra tương ứng; (3) tự đặt 6 đề xuất địa chỉ cho thiết bị Sao Biển (ít nhất 2 đề xuất bị loại ở hai bước khác nhau), chạy quy trình và ghi kết quả từng bước.

Tiêu chí: các bước đúng thứ tự và không bỏ sót dải; lệnh dùng phép `in`, không dùng `is_private`; 6 đề xuất đa dạng, kết quả chạy thật; quy trình người mới làm theo được.

### S4. Sơ đồ đường đi của một gói tin ra Internet

Mức AI: AI-1.

Chị Hạnh muốn một sơ đồ treo ở phòng IT, cho thấy một gói tin từ máy nhân viên ra Internet thay đổi những gì trên đường đi, để giải thích cho người mới.

Đầu vào: một máy trong HN-NV, `R-01`, ít nhất 3 router nhà mạng do bạn đặt tên, một máy chủ trên Internet do bạn chọn trong dải `198.51.100.x`.
Đầu ra: (1) sơ đồ (vẽ tay chụp ảnh hoặc vẽ bằng công cụ) đánh dấu đoạn dùng địa chỉ riêng, đoạn dùng địa chỉ công cộng, chỗ NAT; (2) bảng mỗi chặng: địa chỉ nguồn, địa chỉ đích, TTL sau chặng; (3) hai tình huống lỗi tự đặt: một gói có TTL quá nhỏ, một vòng lặp tuyến, mỗi tình huống chỉ rõ router hủy gói.

Tiêu chí: địa chỉ riêng và công cộng đúng từng đoạn; TTL tính đúng từng chặng; hai tình huống lỗi hợp lý và tính đúng; sơ đồ người mới đọc được.
