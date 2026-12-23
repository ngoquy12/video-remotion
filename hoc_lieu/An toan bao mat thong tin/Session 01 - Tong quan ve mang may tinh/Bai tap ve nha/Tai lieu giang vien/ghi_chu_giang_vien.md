# Ghi chú giảng viên – Bài tập về nhà Session 01

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C1, C2, N1, N2, P1, S2. Phương án thay thế: C3, C4, N3, N4, P3, S1.

## Đáp án mức Cơ bản

### C1 (12,5 điểm mỗi dòng: 8 điểm phân loại, 4,5 điểm lý do)

| Thứ | Thành phần |
|---|---|
| `PC-05`, `PRN-01`, `SRV-01` | Thiết bị đầu cuối |
| `SW-01`, `R-01`, `AP-01` | Thiết bị trung gian |
| Sợi cáp | Môi trường truyền dẫn |
| Quy tắc HTTP | Giao thức |

Lỗi hay gặp: xếp `SRV-01` vào thiết bị trung gian (vì "nằm trong tủ mạng"); xếp `AP-01` vào môi trường truyền dẫn (nhầm thiết bị phát với sóng Wi-Fi).

### C2 (20 điểm mỗi dòng)

| Sự việc | Client | Server |
|---|---|---|
| 1 | Trình duyệt trên `PC-01` | Nginx trên `SRV-01` |
| 2 | Trình duyệt trên `SRV-01` | Phần mềm web của nhà phát triển Nginx |
| 3 | Trình duyệt trên `PC-08` | Apache trên `PC-07` |
| 4 | Phần mềm gửi lệnh in trên `PC-03` | Phần mềm in trên `PRN-01` |
| 5 | Trình duyệt trên điện thoại của khách | Phần mềm web trên máy chủ của `www.saobien.example` |

Lỗi hay gặp: ghi `SRV-01` là server ở sự việc 2; ghi "PC-07 là client vì là máy cá nhân" ở sự việc 3. Chấp nhận câu trả lời ghi tên máy nếu vai trò đúng, nhưng nhắc rằng vai trò thuộc về phần mềm.

### C3 (mỗi dòng 100/7 điểm)

(a) Hub; (b) Switch; (c) Router; (d) Access Point; (e) cáp đồng; (f) cáp quang; (g) vô tuyến.

### C4 (mỗi dòng 100/6 điểm: 2/3 cho loại, 1/3 cho lý do)

| Kết nối | Loại |
|---|---|
| 1, 4, 5 | LAN (cùng một văn phòng; kết nối 4 là LAN dùng môi trường vô tuyến) |
| 2 | WAN (nối hai mạng ở hai thành phố) |
| 3, 6 | Internet (đi qua nhiều mạng của các nhà cung cấp khác nhau) |

Lỗi hay gặp: coi Wi-Fi là WAN hoặc Internet ở kết nối 4.

## Đáp án mức Nâng cao

### N1 (25 điểm mỗi dòng)

| Sự cố | Bước dừng | Việc cần làm |
|---|---|---|
| (a) | Bước 1: DNS không có bản ghi | Tạo bản ghi `A` |
| (b) | Bước 2: kết nối tới cổng 443 bị từ chối (bước 1 vẫn đạt) | Khởi động lại Nginx |
| (c) | Bước 2: yêu cầu kết nối không tới được `SRV-01` (bước 1 lấy từ bộ nhớ đệm) | Cấp điện lại cho `SW-01` |
| (d) | Không dừng; bước 1 có thể dùng bộ nhớ đệm, các bước 2 đến 5 vẫn diễn ra | Không cần |

Phân biệt (b) và (c): cùng dừng ở bước 2 nhưng (b) bị từ chối ngay, (c) chờ rồi hết thời gian. Sinh viên chỉ cần nêu đúng bước và việc cần làm.

### N2 (15 điểm mỗi dòng bảng, 40 điểm câu 2)

| Sau frame | Bảng MAC |
|---|---|
| 1 | `…:01` – cổng 1 |
| 2 | `…:01` – cổng 1; `…:10` – cổng 10 |
| 3 | thêm `…:03` – cổng 3 |
| 4 | thêm `…:02` – cổng 2 |

Frame thứ năm (`PC-01` gửi `PC-02`): chỉ ra cổng 2, vì bảng đã có `AA:00:00:00:00:02` ở cổng 2. Switch học địa chỉ MAC nguồn của frame đi vào, không học địa chỉ đích: sinh viên ghi `…:10` vào bảng ngay sau frame 1 là sai.

### N3 (30 + 30 + 40 điểm)

1. `203.0.113.25` ở cả ba phiên.
2. Chuyển cho `192.168.10.22`, cổng 51000 (`PC-02`).
3. Mọi phiên dùng chung một địa chỉ công cộng, nên `R-01` chỉ còn số cổng để phân biệt phản hồi thuộc phiên nào; nếu trùng cổng sau chuyển đổi tới cùng một đích, router không biết trả về `PC-01` hay `PC-02`.

### N4 (12,5 điểm mỗi dòng)

| Việc | Hướng nghề | Nhóm chủ đề | Ngoài phạm vi CCNA |
|---|---|---|---|
| 1 VLAN | Network | Chuyển mạch | Không |
| 2 Nginx | System | Không thuộc sáu nhóm (dịch vụ máy chủ); chấp nhận "Dịch vụ IP" nếu giải thích | Có |
| 3 ACL | Security (chấp nhận Network) | Bảo mật | Không |
| 4 OSPF | Network | Định tuyến | Không |
| 5 Script Python | Hỗ trợ cả ba hướng (chấp nhận Network) | Mở rộng (tự động hóa) | Không |
| 6 DHCP | Network (chấp nhận System) | Dịch vụ IP | Không |
| 7 ISO/IEC 27001 | Security | Bảo mật | Có (nội dung dạy mở rộng) |
| 8 Access point | Network | Mở rộng (Wireless) | Không |

Các hướng nghề giao thoa nhau; chấm theo lý do, không trừ điểm ở các ô đã ghi "chấp nhận".

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Câu trả lời "do AI sinh" được cài 4 lỗi có chủ đích:

| Lỗi | Vị trí | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| Sai cổng | Dòng 1 | HTTPS thường dùng TCP/443 | `curl -sv https://example.com` cho thấy kết nối tới cổng 443 |
| SSL 3.0 "mới nhất" | Dòng 2 | TLS 1.2 hoặc 1.3; SSL không còn được khuyến nghị | RFC 8446; kết nối tới `example.com` đo ngày 2026-11-12 dùng `TLSv1.3` |
| Sai thứ tự DNS | Dòng 3 | DNS là bước 1, trước khi kết nối | Không có địa chỉ IP thì không kết nối được; `nslookup` trước `curl` |
| DNS trả lời nghĩa là web chạy | Dòng "Lưu ý" | DNS chỉ cho địa chỉ | Tình huống Nginx dừng: DNS vẫn trả `192.168.10.10` |

Dòng 4 và 5 đúng, quyết định đúng là "giữ". Chấm: mỗi lỗi tìm đúng 15 điểm (60), bản sửa đúng thứ tự năm bước 15, nhật ký đủ bốn cột và có bằng chứng thật 25. Sinh viên chỉ tìm được 2 lỗi về cổng và SSL thường là tra AI khác mà không đối chiếu thứ tự bước.

### P2

Kết quả tham chiếu ngày 2026-11-12 (Windows 11, curl 8.17.0): 2 bản ghi `AAAA` (`2606:4700:10::ac42:93f3`, `2606:4700:10::6814:179a`), 2 bản ghi `A` (`104.20.23.154`, `172.66.147.243`), `HTTP/1.1 200 OK`. Địa chỉ của sinh viên có thể khác: một tên miền có nhiều địa chỉ và nhà cung cấp có thể đổi theo thời điểm, nơi truy vấn. Chấm: kết quả chép nguyên văn có ngày giờ 40; bảng so sánh 30; giải thích 30. Kết quả giống hệt từng ký tự của giảng viên kể cả ngày giờ: nghi sao chép.

### P3

(A) Hub: 1 collision domain cho cả 16 thiết bị. (B) Switch: mỗi cổng một collision domain, 16 cổng đang dùng là 16 collision domain; với full-duplex không phát sinh va chạm. Khi `PC-01` và `PC-02` cùng gửi: ở (A) hai tín hiệu va chạm trên môi trường dùng chung, phải gửi lại; ở (B) switch nhận hai frame trên hai cổng riêng, dùng bộ đệm để lần lượt chuyển ra cổng 10. Chấm: 30 + 40 + 30.

### P4

1. `R-01` thực hiện NAT/PAT: địa chỉ nguồn riêng `192.168.10.x` được đổi thành `203.0.113.25` trước khi ra Internet.
2. `203.0.113.80` (địa chỉ của proxy), vì proxy là bên mở kết nối tới máy chủ web.
3. Ví dụ: NAT đổi địa chỉ trong gói tin và chuyển tiếp, không tạo yêu cầu mới; Proxy nhận yêu cầu rồi tự gửi yêu cầu khác thay cho client theo chính sách (cho phép, chặn, ghi nhật ký).
4. Tùy cấu hình, proxy có thể gửi kèm thông tin về client gốc trong yêu cầu; không được mặc định proxy luôn che hoàn toàn IP nguồn.

Chấm: 25 điểm mỗi ý. Trừ điểm nếu viết "Proxy chính là NAT".

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: sơ đồ tối thiểu có 6 máy tính, máy in, 1 switch, 1 access point, 1 router nối nhà mạng. Trừ điểm nếu dùng VLAN, subnet, VPN (chưa học) làm lý do chính.
- S2: thứ tự mong đợi: đèn cổng và dây cáp, máy khác có mở được không, `nslookup`, kết nối và `curl -sI`, trạng thái Nginx. Phải có 2 lần thử phiếu.
- S3: không yêu cầu số liệu lương hay thị trường; trừ điểm nếu chép nguyên văn từ AI mà sản phẩm hằng tuần không kiểm chứng được.
- S4: bắt buộc có bước xin phép và phạm vi quét. Bài nào đề xuất quét mạng ngoài văn phòng: 0 điểm tiêu chí phạm vi và nhắc về quy định.

## Mức AI

C1-C4, N1-N4, P3: AI-0. P2, P4, S1-S4: AI-1 (chỉ nhờ giải thích khái niệm). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ.
