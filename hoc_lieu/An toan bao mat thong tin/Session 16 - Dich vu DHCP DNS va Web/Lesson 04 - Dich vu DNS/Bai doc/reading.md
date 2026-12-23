# Dịch vụ DNS

## 1. Bài toán: ghi tay địa chỉ vào từng máy

*Hình 1.1: SRV-01 tự trả lời tên nội bộ; tên bên ngoài được hỏi lần lượt từ máy chủ gốc*

Mạng nhân viên Hà Nội của Sao Biển có chỗ cho 400 máy. Minh đề xuất ghi tay tên trang đặt tour kèm địa chỉ `SRV-01` vào từng máy.

Chị Hạnh chỉ ra hai rủi ro. Trang chuyển máy chủ thì phải sửa cả 400 máy; sót máy nào, máy đó không chốt được đơn. Máy chủ DNS của nhà mạng không biết tên nội bộ nên không trả lời thay được.

Vì vậy chị Hạnh chạy DNS nội bộ trên `SRV-01`. Minh cần hiểu cách DNS tổ chức tên miền và đường đi của một câu hỏi.

## 2. Khái niệm và cơ chế

### 2.1. DNS là danh bạ của mạng

DNS (Domain Name System, hệ thống tên miền) giống danh bạ: con người nhớ tên, máy cần địa chỉ IP. Máy khách hỏi máy chủ DNS được cấp qua DHCP (ở Sao Biển là `SRV-01`), thường bằng UDP port 53.

| Bản ghi | Trả về | Ví dụ trên `SRV-01` |
|---|---|---|
| `A` | Địa chỉ IPv4 | `tour.saobien.example.` là `10.20.2.200` |
| `AAAA` | Địa chỉ IPv6 (Session 13) | Thêm khi máy chủ có IPv6 |

- **Bản ghi** (resource record): một dòng dữ liệu gồm tên, loại, giá trị và TTL.
- **TTL** (time to live, thời gian sống): số giây kết quả được nằm trong bộ nhớ đệm trước khi phải hỏi lại.
- **Phân giải** (resolve): đổi tên miền thành địa chỉ IP.

### 2.2. Tên miền phân cấp và FQDN

DNS phân cấp hình cây. Tên miền đọc từ phải sang trái, các cấp cách nhau bằng dấu chấm.

| Cấp | Ví dụ | Máy chủ của cấp này biết |
|---|---|---|
| Gốc (root) | Dấu `.` cuối tên | Máy chủ của mọi TLD |
| TLD (top-level domain, tên miền cấp cao) | `com`, `vn`, `org` | Máy chủ của từng tên miền bên dưới |
| Tên miền | `dantri.com` | Bản ghi của mọi tên con |
| Tên con | `email.dantri.com.` | Chủ tên miền tự đặt |

- **Máy chủ có thẩm quyền** (authoritative name server): giữ bản ghi chính thức của một tên miền.
- **FQDN** (fully qualified domain name, tên miền đầy đủ): ghi đủ các cấp tới gốc nên kết thúc bằng dấu chấm; trình duyệt cho phép bỏ dấu chấm này.

### 2.3. Quá trình phân giải và bộ nhớ đệm

Resolver (máy chủ phân giải) là máy chủ DNS nhận việc từ máy khách rồi tự hỏi từng cấp.

| Bước | Ai hỏi ai | Câu trả lời |
|---|---|---|
| 1 | Máy khách hỏi resolver được cấp | Chờ kết quả cuối |
| 2 | Resolver hỏi máy chủ gốc | "Hỏi tiếp máy chủ TLD" |
| 3 | Resolver hỏi máy chủ TLD | "Hỏi tiếp máy chủ có thẩm quyền" |
| 4 | Resolver hỏi máy chủ có thẩm quyền | Bản ghi `A` hoặc `AAAA` |
| 5 | Resolver trả cho máy khách | Cả hai lưu vào bộ nhớ đệm |

- **Bộ nhớ đệm** (cache): máy khách và resolver đều xem trước; kết quả còn trong TTL thì trả ngay, bỏ qua bước 2 đến 4.
- **`Non-authoritative answer`**: `nslookup` in dòng này khi kết quả do resolver chuyển lại thay vì đến thẳng từ máy chủ có thẩm quyền. Kết quả vẫn đúng.

### 2.4. Mô phỏng phân giải tên miền qua SRV-01

Chọn tình huống rồi bấm Tiếp theo để xem câu hỏi đi qua những máy chủ nào khi bộ đệm của `SRV-01` trống, đã có kết quả, hoặc hỏi tên nội bộ.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt ba ý của Mục 2: đọc bản ghi trên DNS nội bộ (2.1), tách cấp tên miền (2.2), đếm câu hỏi khi phân giải (2.3).

### 3.1. Đọc kết quả tra tên nội bộ
Tóm tắt: Áp dụng mục 2.1: bản ghi A trên SRV-01 trả địa chỉ của trang đặt tour.

Yêu cầu bài toán: `PC-01` được cấp máy chủ DNS `SRV-01`. Chỉ ra dòng nào là máy chủ trả lời, dòng nào là bản ghi `A`.

<!-- static title="Tra tên nội bộ từ PC-01 (kết quả minh họa)" -->
```text
> nslookup tour.saobien.example
Server:  UnKnown
Address:  10.20.2.200

Name:    tour.saobien.example
Address:  10.20.2.200
```

| Dòng | Ý nghĩa |
|---|---|
| `Server`, `Address` đầu | Máy chủ DNS trả lời; chưa đặt tên nên hiện `UnKnown` |
| `Name`, `Address` sau | Bản ghi `A` của tên được hỏi |
| Không có `Non-authoritative answer` | `SRV-01` giữ chính bản ghi này |

Hai địa chỉ trùng vì Nginx và DNS cùng chạy trên `SRV-01`.

### 3.2. Tách cấp của tên miền
Tóm tắt: Áp dụng mục 2.2: đọc FQDN từ phải sang trái để biết từng phần thuộc cấp nào.

Yêu cầu bài toán: Tách cấp của ba FQDN trong bảng; cả ba đều kết thúc ở gốc.

| FQDN | TLD | Tên miền | Tên con |
|---|---|---|---|
| `email.dantri.com.` | `com` | `dantri.com` | `email` |
| `ftp.dantri.com.` | `com` | `dantri.com` | `ftp` |
| `www.saobien.example.` | `example` | `saobien.example` | `www` |

Hai tên đầu có bản ghi trên cùng máy chủ có thẩm quyền của `dantri.com`. Chủ tên miền tự thêm `dhcp.dantri.com.` mà không cần xin máy chủ `com`.

### 3.3. Đếm câu hỏi khi phân giải www.saobien.example
Tóm tắt: Áp dụng mục 2.3: bộ đệm trống cần ba câu hỏi ra ngoài, bộ đệm còn hạn thì không cần.

Yêu cầu bài toán: Bộ đệm mọi máy đều trống. 8:00 `PC-01` mở `www.saobien.example`, 8:05 `PC-02` mở cùng tên; TTL 3600 giây. Đếm câu hỏi `SRV-01` gửi ra ngoài.

| Lần | Bộ đệm `SRV-01` | `SRV-01` hỏi | Số câu |
|---|---|---|---|
| 8:00, `PC-01` | Trống | Gốc, TLD `example`, máy chủ có thẩm quyền | 3 |
| 8:05, `PC-02` | Còn 3300 giây | Không hỏi ai | 0 |

Đây là minh họa: `.example` là tên dành cho tài liệu, máy chủ gốc thật không có TLD này.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: đã sửa bản ghi mà máy vẫn vào địa chỉ cũ

**Tình huống:** 9:00 website công khai chuyển máy chủ, chị Hạnh sửa bản ghi `A` của `www.saobien.example` từ `198.51.100.40` thành `.41`. 9:10 `PC-01` vẫn mở trang cũ; Minh báo "sửa DNS không có tác dụng".

**Chạy thử:** TTL của bản ghi cũ là 3600 giây.

| Thời điểm | Sự việc | Bộ đệm `SRV-01` | Máy hỏi nhận |
|---|---|---|---|
| 8:50 | `PC-02` mở trang | Lưu `.40`, hết hạn 9:50 | `.40` |
| 9:10 | `PC-01` mở trang | Vẫn `.40`, còn 2400 giây | `.40`, trang cũ |
| 9:51 | `PC-01` mở lại | Hết hạn, hỏi lại từ gốc, lưu `.41` | `.41`, trang mới |

**Vì sao:** theo mục 2.3, kết quả trong bộ đệm được dùng tới hết TTL, không hỏi lại máy chủ có thẩm quyền.

**Cách sửa:** hạ TTL trước ngày chuyển ít nhất một TTL cũ. Lệnh `ipconfig /flushdns` chỉ xóa bộ đệm của máy Windows chạy lệnh, không xóa bộ đệm của `SRV-01`.

### Bảng quyết định

| Câu hỏi | Cách xác định |
|---|---|
| Tên nội bộ không phân giải được? | Máy có được cấp DNS `SRV-01`; `SRV-01` có bản ghi `A` |
| Sửa bản ghi rồi mà máy vẫn nhận địa chỉ cũ? | Bộ đệm còn trong TTL |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi 5 câu về phân cấp DNS và quá trình phân giải. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói máy chủ gốc trả thẳng địa chỉ IP của website, đối chiếu bảng năm bước ở mục 2.3.

**Câu 1.** Máy chủ nào giữ bản ghi `A` của `ftp.dantri.com.`?
- A. Máy chủ gốc
- B. Máy chủ TLD `com`
- C. Máy chủ có thẩm quyền của `dantri.com`
- D. Máy chủ DNS được cấp qua DHCP

**Câu 2.** Bộ đệm của `SRV-01` có bản ghi `www.saobien.example`, còn 1200 giây. `PC-03` hỏi tên này. `SRV-01` gửi mấy câu hỏi ra ngoài?
- A. 3 câu
- B. 1 câu
- C. 2 câu
- D. 0 câu

Tài liệu tham khảo
- IETF RFC 1034, Domain Names, Concepts and Facilities: https://www.rfc-editor.org/rfc/rfc1034
- IETF RFC 2606, Reserved Top Level DNS Names: https://www.rfc-editor.org/rfc/rfc2606

Tự học thêm: chạy `ipconfig /displaydns` trên Windows để xem bộ nhớ đệm DNS và TTL còn lại.
