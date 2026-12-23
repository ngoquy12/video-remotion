# Bài tập về nhà – Session 01: Tổng quan về mạng máy tính

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: văn phòng công ty du lịch Sao Biển có 12 máy tính `PC-01` đến `PC-12`, máy in mạng `PRN-01`, máy chủ `SRV-01` chạy Nginx phục vụ trang đặt tour `tour.saobien.example`, switch `SW-01`, router `R-01`, access point `AP-01`. Mạng văn phòng dùng dải `192.168.10.x`; địa chỉ công cộng của văn phòng là `203.0.113.25`. Minh là nhân viên hỗ trợ IT mới, chị Hạnh là quản trị hệ thống.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Kiểm kê mạng văn phòng

Mức AI: AI-0.

Minh đi một vòng văn phòng và ghi lại 8 thứ: `PC-05`, `PRN-01`, `SRV-01`, `SW-01`, `R-01`, `AP-01`, sợi cáp từ `PC-05` tới `SW-01`, quy tắc HTTP giữa trình duyệt và Nginx.

Đầu vào: danh sách 8 thứ trên.
Đầu ra: bảng 8 dòng, mỗi dòng xếp vào đúng một trong bốn thành phần của mạng (thiết bị đầu cuối, thiết bị trung gian, môi trường truyền dẫn, giao thức) kèm một lý do không quá 15 từ.

| Thứ Minh ghi lại | Thành phần | Lý do |
|---|---|---|
| `PC-05` | Thiết bị đầu cuối | Người dùng làm việc trực tiếp trên máy |

### C2. Ai hỏi, ai trả lời

Mức AI: AI-0.

Trong một buổi sáng ở Sao Biển có 5 sự việc: (1) chị Lan mở trang đặt tour trên `PC-01`; (2) chị Hạnh dùng trình duyệt trên `SRV-01` tải bản cập nhật Nginx; (3) Minh cài Apache trên `PC-07` rồi mở trang thử từ `PC-08`; (4) `PC-03` gửi lệnh in tới phần mềm in trên `PRN-01`; (5) một khách hàng mở `www.saobien.example` bằng điện thoại.

Đầu vào: 5 sự việc trên.
Đầu ra: bảng 5 dòng ghi rõ phần mềm giữ vai trò client và phần mềm giữ vai trò server.

| Sự việc | Client | Server |
|---|---|---|
| 1 | Trình duyệt trên `PC-01` | Nginx trên `SRV-01` |

### C3. Gọi đúng tên thiết bị và môi trường

Mức AI: AI-0.

Chị Hạnh đưa Minh 7 mô tả và yêu cầu ghi đúng tên: (a) lặp tín hiệu ra mọi cổng, các cổng chung một collision domain; (b) học địa chỉ MAC và chuyển frame theo bảng MAC; (c) chuyển gói tin giữa các mạng IP theo bảng định tuyến; (d) cung cấp kết nối Wi-Fi vào mạng; (e) truyền tín hiệu điện, chịu ảnh hưởng của khoảng cách và nhiễu điện từ; (f) truyền xung ánh sáng; (g) truyền bằng sóng điện từ.

Đầu vào: 7 mô tả.
Đầu ra: bảng 7 dòng, mỗi dòng một tên trong danh sách: Hub, Switch, Router, Access Point, cáp đồng, cáp quang, vô tuyến.

| Mô tả | Tên |
|---|---|
| (a) | Hub |

### C4. LAN, WAN hay Internet

Mức AI: AI-0.

Sao Biển mở thêm chi nhánh Đà Nẵng. Minh cần phân loại 6 kết nối: (1) `PC-01` tới `PRN-01` trong văn phòng Hà Nội; (2) văn phòng Hà Nội tới chi nhánh Đà Nẵng qua đường truyền thuê của nhà mạng; (3) điện thoại của khách tới `www.saobien.example`; (4) laptop phòng họp tới `AP-01`; (5) `SRV-01` tới `SW-01`; (6) chi nhánh Đà Nẵng tới một website tin tức ở nước ngoài.

Đầu vào: 6 kết nối.
Đầu ra: bảng 6 dòng ghi LAN, WAN hoặc Internet kèm lý do không quá 15 từ.

| Kết nối | Loại | Lý do |
|---|---|---|
| 1 | LAN | Hai thiết bị cùng trong một văn phòng |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Yêu cầu dừng ở bước nào

Mức AI: AI-0.

Truy cập `https://tour.saobien.example` gồm năm bước: (1) phân giải DNS; (2) thiết lập kết nối; (3) bắt tay TLS; (4) gửi HTTP request; (5) nhận HTTP response. Minh ghi lại 4 sự cố: (a) tên miền chưa có bản ghi `A`; (b) Nginx trên `SRV-01` đã dừng, cổng 443 không có phần mềm nhận; (c) `SW-01` mất điện sau khi `PC-01` đã có địa chỉ `192.168.10.10` trong bộ nhớ đệm DNS; (d) mọi thứ hoạt động, chị Lan mở lại trang sau 5 phút.

Đầu vào: 4 sự cố.
Đầu ra: bảng 4 dòng ghi bước cuối cùng thực hiện được, bước bị dừng (hoặc "không dừng") và việc cần làm.

| Sự cố | Bước dừng | Việc cần làm |
|---|---|---|
| (a) | Bước 1 | Tạo bản ghi `A` cho tên miền |

### N2. Bảng MAC của SW-01

Mức AI: AI-0.

`SW-01` vừa khởi động lại, bảng MAC trống. `PC-01` (MAC `AA:00:00:00:00:01`) cắm cổng 1, `PC-02` (`AA:00:00:00:00:02`) cổng 2, `PC-03` (`AA:00:00:00:00:03`) cổng 3, `SRV-01` (`AA:00:00:00:00:10`) cổng 10. Switch lần lượt nhận 4 frame: `PC-01` gửi `SRV-01`; `SRV-01` gửi `PC-01`; `PC-03` gửi `PC-02`; `PC-02` gửi `PC-03`.

Đầu vào: thứ tự 4 frame.
Đầu ra: (1) bảng MAC sau mỗi frame; (2) frame thứ năm `PC-01` gửi `PC-02` được chuyển ra cổng nào, vì sao.

| Sau frame | Bảng MAC (địa chỉ – cổng) |
|---|---|
| 1 | `AA:00:00:00:00:01` – cổng 1 |

### N3. Bảng chuyển đổi PAT của R-01

Mức AI: AI-0.

`R-01` dùng PAT với địa chỉ công cộng `203.0.113.25`. Bảng chuyển đổi đang có 3 dòng:

| Địa chỉ và cổng bên trong | Địa chỉ và cổng sau chuyển đổi | Đích |
|---|---|---|
| `192.168.10.21:51000` | `203.0.113.25:50001` | `198.51.100.40:443` |
| `192.168.10.22:51000` | `203.0.113.25:50002` | `198.51.100.40:443` |
| `192.168.10.23:52500` | `203.0.113.25:50003` | `198.51.100.40:443` |

Đầu vào: bảng trên.
Đầu ra: trả lời 3 câu, mỗi câu không quá 2 dòng: (1) máy chủ `198.51.100.40` thấy địa chỉ nguồn nào ở cả ba phiên; (2) phản hồi gửi tới `203.0.113.25:50002` được `R-01` chuyển cho máy nào, cổng nào; (3) vì sao hai dòng đầu phải có cổng sau chuyển đổi khác nhau dù cổng bên trong giống nhau.

### N4. Việc này thuộc hướng nào

Mức AI: AI-0.

Chị Hạnh liệt kê 8 đầu việc của quý tới: (1) cấu hình VLAN trên `SW-01`; (2) cài và cập nhật Nginx trên `SRV-01`; (3) viết ACL chặn truy cập trái phép; (4) cấu hình OSPF giữa hai văn phòng; (5) viết script Python sao lưu cấu hình thiết bị; (6) cấp phát địa chỉ tự động bằng DHCP; (7) rà soát hệ thống theo ISO/IEC 27001; (8) lắp thêm access point.

Đầu vào: 8 đầu việc.
Đầu ra: bảng 8 dòng ghi hướng nghề chính (Network, System hoặc Security) và nhóm chủ đề (Nền tảng, Chuyển mạch, Định tuyến, Dịch vụ IP, Bảo mật, Mở rộng). Đánh dấu việc nào không thuộc phạm vi bài thi CCNA hiện hành.

| Việc | Hướng nghề | Nhóm chủ đề | Ngoài phạm vi CCNA? |
|---|---|---|---|
| 1 | Network | Chuyển mạch | Không |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện câu trả lời của AI về HTTPS

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Minh hỏi một trợ lý AI "trình duyệt truy cập website HTTPS thế nào" và nhận câu trả lời sau:

```text
1. Trình duyệt kết nối tới máy chủ web ở cổng TCP/80.
2. Hai bên bắt tay bằng SSL 3.0, phiên bản bảo mật mới và an toàn nhất hiện nay.
3. Trình duyệt hỏi DNS để lấy địa chỉ IP của tên miền.
4. Trình duyệt gửi HTTP request qua kênh đã mã hóa.
5. Máy chủ trả HTTP response và trình duyệt hiển thị trang.
Lưu ý: DNS trả về địa chỉ nghĩa là website chắc chắn đang hoạt động.
```

Đầu vào: câu trả lời trên.
Đầu ra: (1) chỉ ra mọi chỗ sai, mỗi chỗ kèm bằng chứng kiểm chứng (một lệnh `nslookup`, `curl -sI` bạn tự chạy, hoặc dẫn chiếu RFC); (2) bản đã sửa; (3) bảng nhật ký.

| Đoạn | Quyết định (giữ / sửa / loại bỏ) | Lý do | Bằng chứng |
|---|---|---|---|

### P2. Chạy lại hai lệnh và so sánh

Mức AI: AI-1.

Ngày 2026-11-12, lệnh `nslookup example.com 1.1.1.1` trả về hai địa chỉ IPv6 và hai địa chỉ IPv4 (`104.20.23.154`, `172.66.147.243`); lệnh `curl -sI https://example.com` trả về dòng đầu `HTTP/1.1 200 OK`.

Đầu vào: máy tính của bạn có kết nối Internet.
Đầu ra: (1) chép nguyên kết quả hai lệnh khi bạn chạy, ghi ngày giờ; (2) bảng so sánh với kết quả ngày 2026-11-12: số bản ghi `A`, số bản ghi `AAAA`, dòng trạng thái HTTP; (3) nếu địa chỉ khác, giải thích trong 3 câu vì sao điều đó bình thường và vì sao website vẫn mở được.

### P3. Đếm collision domain

Mức AI: AI-0.

Văn phòng có 16 thiết bị cắm dây: 12 máy tính, `SRV-01`, `PRN-01`, `R-01`, `AP-01`. Chị Hạnh đưa hai phương án: (A) cắm tất cả vào Hub; (B) cắm tất cả vào Switch `SW-01`, mỗi thiết bị một cổng, full-duplex.

Đầu vào: hai phương án.
Đầu ra: (1) số collision domain ở mỗi phương án; (2) khi `PC-01` và `PC-02` cùng gửi dữ liệu tới `SRV-01` một lúc, điều gì xảy ra ở từng phương án; (3) kết luận chọn phương án nào, trong 3 câu.

### P4. Máy chủ web nhìn thấy địa chỉ nào

Mức AI: AI-1.

Nhật ký truy cập của máy chủ `198.51.100.40` ghi nhận trong 10 phút có 3 lượt mở trang từ `PC-01`, `PC-02`, `PC-03` của Sao Biển, cả ba đều mang địa chỉ nguồn `203.0.113.25`. Tuần sau, công ty cho mọi truy cập web đi qua một proxy đặt tại `203.0.113.80`.

Đầu vào: hai tình huống trên.
Đầu ra: (1) giải thích vì sao ba máy khác nhau lại hiện cùng một địa chỉ; (2) sau khi có proxy, máy chủ thấy địa chỉ nguồn nào; (3) nêu 2 điểm khác nhau giữa NAT và Proxy; (4) vì sao không thể khẳng định proxy luôn che hoàn toàn địa chỉ của máy nhân viên.

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Sơ đồ mạng cho chi nhánh Đà Nẵng

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; sơ đồ và lý do tự làm).

Chi nhánh Đà Nẵng có 6 nhân viên, 1 máy in mạng, 1 phòng họp cần Wi-Fi, một đường Internet của nhà mạng.

Đầu vào: mô tả trên.
Đầu ra: (1) sơ đồ mạng (vẽ tay chụp ảnh, hoặc vẽ bằng Cisco Packet Tracer) có đủ thiết bị đầu cuối, thiết bị trung gian, môi trường truyền dẫn; (2) bảng thiết bị: tên, loại, vai trò; (3) 3 câu giải thích vì sao chọn Switch thay vì Hub và vì sao cần Router.

Tiêu chí: đủ bốn thành phần của mạng; đặt tên thiết bị nhất quán; lý do dùng đúng khái niệm đã học; không dùng kỹ thuật chưa học.

### S2. Phiếu xử lý sự cố "không mở được website"

Mức AI: AI-1.

Phòng kinh doanh thường báo "trang đặt tour không mở được". Chị Hạnh muốn Minh soạn một phiếu một trang để ai cũng kiểm tra được theo thứ tự.

Đầu vào: năm bước truy cập website và các thành phần của mạng văn phòng.
Đầu ra: phiếu dạng bảng, mỗi dòng gồm bước kiểm tra, cách kiểm tra (quan sát hoặc lệnh `nslookup`, `curl -sI`), dấu hiệu đạt, việc làm khi không đạt. Tối thiểu 5 dòng, đi từ đường truyền tới phần mềm server.

Tiêu chí: thứ tự hợp lý; mỗi dòng kiểm tra đúng một thứ; người không chuyên làm theo được; thử phiếu với 2 sự cố tự đặt và ghi kết quả.

### S3. Kế hoạch học 12 tuần theo hướng nghề

Mức AI: AI-1.

Minh phải chọn một trong ba hướng Network, System, Security và trình bày với chị Hạnh.

Đầu vào: ba hướng nghề, lộ trình chứng chỉ tham khảo, sáu nhóm chủ đề CCNA.
Đầu ra: (1) hướng bạn chọn và 3 lý do; (2) kế hoạch 12 tuần dạng bảng: tuần, chủ đề, sản phẩm tự kiểm chứng được; (3) đoạn giới thiệu 5 câu để trả lời phỏng vấn, nêu dự án, thiết bị, giao thức và một sự cố đã xử lý (được dùng tình huống của Sao Biển).

Tiêu chí: chủ đề thuộc đúng nhóm; sản phẩm mỗi tuần cụ thể; đoạn giới thiệu có đủ bốn ý nhà tuyển dụng hỏi.

### S4. Kế hoạch khảo sát mạng bằng công cụ

Mức AI: AI-1.

Chị Hạnh muốn có bức tranh hiện trạng mạng văn phòng nhưng yêu cầu chỉ khảo sát trong phạm vi được phép.

Đầu vào: ba công cụ Cisco Packet Tracer, Wireshark, Angry IP Scanner.
Đầu ra: kế hoạch một trang gồm: (1) mỗi công cụ dùng cho việc gì ở Sao Biển; (2) phạm vi được khảo sát (dải địa chỉ, thời gian) và người phê duyệt; (3) 3 việc không được làm (ví dụ quét mạng của đơn vị khác); (4) mẫu bảng ghi kết quả.

Tiêu chí: dùng đúng mục đích từng công cụ; có bước xin phép trước khi quét; phạm vi rõ ràng; bảng kết quả dùng được ngay.
