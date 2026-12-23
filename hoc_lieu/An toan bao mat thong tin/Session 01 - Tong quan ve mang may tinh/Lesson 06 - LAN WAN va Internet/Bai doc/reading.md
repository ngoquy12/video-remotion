# LAN, WAN và Internet

## 1. Bài toán: chi nhánh mới không mở được trang đặt tour

*Hình 1.1: Hai LAN của Sao Biển, liên kết WAN và đường ra Internet*

Sao Biển mở thêm chi nhánh ở Đà Nẵng. Nhân viên chi nhánh vào được các website bên ngoài, nhưng không mở được trang `tour.saobien.example` trên `SRV-01` ở văn phòng chính.

Minh nghĩ đã có Internet thì máy nào cũng tới được `SRV-01`, nên mất cả buổi sáng kiểm tra `SW-01` dù thiết bị không hỏng. Chi nhánh thì không xem được 8 tour nên không chốt được đơn.

Chị Hạnh bảo: phải biết hai máy nằm trong mạng nào. Có ba phạm vi: LAN, WAN và Internet.

## 2. Khái niệm và cơ chế

### 2.1. LAN: mạng trong phạm vi giới hạn

LAN (Local Area Network, mạng cục bộ) là mạng trong phạm vi giới hạn như phòng học, văn phòng hoặc tòa nhà.

| Câu hỏi | Ở văn phòng chính Sao Biển |
|---|---|
| Phạm vi | Một tầng văn phòng |
| Thiết bị | 12 máy tính, `PRN-01`, `SRV-01` |
| Ai quản lý | Sao Biển |

- **Trang đặt tour** trên `SRV-01` chỉ phục vụ các máy trong LAN này.
- **Chi nhánh Đà Nẵng** có một LAN riêng.

### 2.2. WAN: liên kết các mạng ở xa nhau

WAN (Wide Area Network, mạng diện rộng) liên kết các mạng ở phạm vi địa lý rộng, ví dụ hai LAN của Sao Biển ở hai thành phố.

| Tiêu chí | LAN | WAN |
|---|---|---|
| Phạm vi | Phòng, văn phòng, tòa nhà | Địa lý rộng |
| Đối tượng được nối | Các thiết bị | Các mạng |

- **Router** như `R-01` đứng ở rìa LAN để nối ra liên kết WAN.

### 2.3. Internet: liên mạng toàn cầu

Internet là hệ thống liên mạng toàn cầu sử dụng bộ giao thức TCP/IP, kết nối nhiều mạng tự trị thông qua các nhà cung cấp và điểm trao đổi lưu lượng.

- **Mạng tự trị** là mạng do một tổ chức tự quản lý, ví dụ mạng của một nhà mạng.
- **ISP** (Internet Service Provider, nhà cung cấp dịch vụ Internet) nối LAN của khách hàng vào Internet.
- **Điểm trao đổi lưu lượng** là nơi các mạng nối với nhau để chuyển dữ liệu cho nhau.
- **Internet** không do một nhà cung cấp duy nhất sở hữu.
- **IANA** điều phối các tài nguyên số toàn cầu.

### 2.4. Mô phỏng đường đi của một yêu cầu

Chọn tình huống rồi bấm Tiếp theo để xem yêu cầu từ `PC-01` đi qua những mạng nào.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng ba ý của Mục 2: thiết bị thuộc LAN (2.1), khi nào cần WAN (2.2), ai quản lý từng đoạn trên Internet (2.3).

### 3.1. Thiết bị nào thuộc LAN của văn phòng chính
Tóm tắt: Áp dụng mục 2.1: xếp thiết bị vào LAN theo phạm vi và người quản lý.

Yêu cầu bài toán: Xác định thiết bị nào thuộc LAN văn phòng chính.

| Thiết bị | Thuộc LAN văn phòng chính |
|---|---|
| `PC-01`, `PRN-01`, `SRV-01` | Có: cùng một tầng, do Sao Biển quản lý |
| Máy chủ website công khai `198.51.100.40` | Không: đặt ở nhà cung cấp hosting |

### 3.2. Nối chi nhánh Đà Nẵng với văn phòng chính
Tóm tắt: Áp dụng mục 2.2: hai LAN ở hai thành phố cần một liên kết WAN.

Yêu cầu bài toán: Xác định loại kết nối cho ba nhu cầu.

| Nhu cầu | Loại kết nối |
|---|---|
| `PC-01` in ra `PRN-01` cùng tầng | LAN |
| Máy ở Đà Nẵng mở trang trên `SRV-01` | WAN giữa hai LAN |
| Máy ở Đà Nẵng mở website bên ngoài | Internet, qua ISP |

Chi nhánh có Internet nhưng chưa có liên kết WAN, nên chưa tới được `SRV-01`.

### 3.3. Ai quản lý từng đoạn đường
Tóm tắt: Áp dụng mục 2.3: một yêu cầu ra Internet đi qua mạng của nhiều tổ chức.

Yêu cầu bài toán: Chị Lan mở `www.saobien.example` từ `PC-01`. Chỉ ra ai quản lý từng đoạn.

| Đoạn đường | Ai quản lý |
|---|---|
| `PC-01`, `SW-01`, `R-01` | Sao Biển |
| Từ `R-01` ra Internet | ISP của văn phòng |
| Máy chủ `198.51.100.40` | Nhà cung cấp hosting |

Không tổ chức nào quản lý cả ba đoạn.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: mất Internet thì cho rằng cả mạng hỏng

**Tình huống:** đường nối từ `R-01` tới ISP bị đứt, Minh định tắt `SW-01` để khởi động lại.

**Chạy thử:** chị Hạnh thử ba việc trên `PC-01`.

| Việc thử | Phạm vi | Kết quả |
|---|---|---|
| Mở `tour.saobien.example` | LAN | Đạt: đủ 8 tour |
| In ra `PRN-01` | LAN | Đạt |
| Mở `www.saobien.example` | Internet | Không đạt |

**Vì sao:** theo mục 2.1 và 2.3, LAN vẫn hoạt động; chỉ đoạn qua ISP gặp sự cố.

**Cách sửa:** giữ nguyên `SW-01` và báo cho ISP.

### Bảng quyết định

| Câu hỏi | Cách xác định |
|---|---|
| Hai máy cùng văn phòng? | LAN |
| Hai mạng của công ty ở hai thành phố? | Cần liên kết WAN |
| Trang nội bộ mở được, website ngoài thì không? | Lỗi nằm ngoài LAN |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Đưa 5 tình huống kết nối và hỏi tôi đó là LAN, WAN hay Internet. Không đưa đáp án trước khi tôi trả lời."
- Kiểm chứng: nếu AI nói Internet do một công ty sở hữu, đối chiếu với bảng ở mục 3.3.

**Câu 1.** Máy ở chi nhánh Đà Nẵng mở được website bên ngoài nhưng không mở được trang trên `SRV-01`. Còn thiếu gì?
- A. Một switch thứ hai cạnh `SW-01`
- B. Một liên kết WAN giữa hai LAN
- C. Một access point cho chi nhánh
- D. Một địa chỉ do IANA cấp cho `SRV-01`

**Câu 2.** Đường nối từ `R-01` tới ISP bị đứt. Việc nào trên `PC-01` vẫn làm được?
- A. Mở `www.saobien.example`
- B. Mở website của tổ chức khác
- C. In một trang ra `PRN-01`
- D. Gửi yêu cầu tới `198.51.100.40`

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- IANA: https://www.iana.org/about

Tự học thêm: các công nghệ WAN cụ thể.
