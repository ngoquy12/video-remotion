# Giao thức mạng và bộ giao thức

## 1. Bài toán: trang đặt tour vẫn chạy nhưng PC-01 không mở được

*Hình 1.1: Một lần mở trang đặt tour dùng bốn giao thức xếp chồng trên PC-01 và SRV-01*

Chị Lan báo `PC-01` không mở được trang `tour.saobien.example`. Minh thấy `PC-02` vẫn mở được trang 8 tour, Nginx trên `SRV-01` vẫn chạy, nên cài lại trình duyệt cho chị Lan.

Trang vẫn không mở được. Phòng kinh doanh mất một buổi sáng không chốt đơn, chị Lan mất hết thiết lập trình duyệt quen dùng.

Chị Hạnh giải thích: một lần mở trang cần nhiều giao thức phối hợp, một giao thức hỏng là cả lần truyền thông thất bại.

## 2. Khái niệm và cơ chế

### 2.1. Giao thức là gì

Mọi cuộc truyền thông đều có nguồn (bên gửi), đích (bên nhận) và kênh truyền. Hai bên chỉ hiểu nhau khi cùng theo một bộ quy ước.

| Thành phần | Chị Lan gọi điện cho chị Hạnh | `PC-01` mở trang đặt tour |
|---|---|---|
| Nguồn | Chị Lan | Trình duyệt trên `PC-01` |
| Đích | Chị Hạnh | Nginx trên `SRV-01` |
| Kênh | Đường điện thoại | Cáp mạng và `SW-01` |
| Quy ước | Tiếng Việt, mỗi người nói một lượt | Các giao thức mạng |

- **Giao thức** (protocol) là tập hợp các quy định, tiêu chuẩn, quy ước giúp một quá trình truyền thông thành công.
- **Một bên không theo** quy ước chung thì bên kia không hiểu dữ liệu, dù kênh vẫn tốt.

### 2.2. Một lần truyền thông cần nhiều giao thức

Mở một trang web gồm nhiều việc, mỗi giao thức lo một việc.

| Giao thức | Việc phụ trách | Trong lần mở trang của chị Lan |
|---|---|---|
| HTTP | Nội dung yêu cầu và trả lời trang web | "Cho tôi trang danh sách tour" |
| TCP | Chuyển dữ liệu giữa hai chương trình, đúng thứ tự, gửi lại phần bị mất | Cổng `51001` trên `PC-01` tới cổng `443` trên `SRV-01` |
| IP | Ghi địa chỉ nguồn và đích để dữ liệu tới đúng máy | Từ `192.168.10.21` tới `192.168.10.10` |
| Ethernet | Đưa dữ liệu qua cáp tới thiết bị kế tiếp trong mạng LAN | Từ `PC-01` qua `SW-01` tới `SRV-01` |

- **TLS**: trang đặt tour dùng HTTPS nên giữa HTTP và TCP còn TLS mã hóa dữ liệu; bảng tạm bỏ TLS để giữ bốn giao thức chính.

### 2.3. Bộ giao thức xếp chồng

Bốn giao thức xếp thành các tầng; tầng trên giao dữ liệu cho tầng dưới xử lý tiếp.

| Tầng (theo Hình 1.1) | Giao thức | Câu hỏi tầng này trả lời |
|---|---|---|
| Ứng dụng (Application) | HTTP | Gửi nội dung gì? |
| Vận chuyển (Transport) | TCP | Giao cho chương trình nào, có đủ không? |
| Liên mạng (Internet) | IP | Tới máy nào? |
| Truy cập mạng (Network Access) | Ethernet | Đi qua đường truyền nào? |

- **Bộ giao thức** (protocol suite) là nhóm giao thức làm việc cùng nhau.
- **Protocol stack** (bộ xếp chồng giao thức) là cách sắp chúng thành tầng. Bên gửi xử lý từ trên xuống, bên nhận từ dưới lên (học chi tiết ở Lesson 04).
- **Thay một tầng** không bắt các tầng khác đổi theo: dùng Wi-Fi thay Ethernet thì HTTP, TCP, IP giữ nguyên.

### 2.4. Mô phỏng một lần mở trang qua bốn giao thức

Chọn tình huống rồi bấm Tiếp theo để xem yêu cầu của chị Lan qua từng giao thức, dừng ở đâu khi cáp lỏng, tầng nào đổi khi dùng Wi-Fi.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: nguồn, đích, kênh, quy ước (2.1); việc của từng giao thức (2.2); so sánh hai protocol stack (2.3).

### 3.1. Nguồn, đích, kênh và quy ước
Tóm tắt: Áp dụng mục 2.1: tách bốn thành phần của một lần truyền thông ở chi nhánh Đà Nẵng.

Yêu cầu bài toán: Máy `PC-DN-01` (`192.168.20.21`) ở chi nhánh Đà Nẵng mở trang đặt tour trên `SRV-01` (`192.168.10.10`) ở Hà Nội. Xác định nguồn, đích, kênh và quy ước.

| Thành phần | Trong lần truy cập này |
|---|---|
| Nguồn | Trình duyệt trên `PC-DN-01` |
| Đích | Nginx trên `SRV-01` |
| Kênh | `SW-02`, `R-02`, đường WAN, `R-01`, `SW-01` |
| Quy ước | HTTP, TCP, IP, Ethernet |

### 3.2. Việc nào thuộc giao thức nào
Tóm tắt: Áp dụng mục 2.2: gắn bốn việc trong một lần mở trang với giao thức phụ trách.

Yêu cầu bài toán: Chị Lan mở trang danh sách tour trên `PC-01`. Ghép bốn việc dưới đây với giao thức phụ trách.

| Việc | Giao thức |
|---|---|
| Ghi rõ cần trang danh sách tour | HTTP |
| Đưa dữ liệu tới đúng Nginx ở cổng `443`, gửi lại phần bị mất | TCP |
| Ghi địa chỉ nguồn `192.168.10.21`, đích `192.168.10.10` | IP |
| Truyền tín hiệu qua cáp từ `PC-01` tới `SW-01` | Ethernet |

### 3.3. Hai máy, hai bộ xếp chồng
Tóm tắt: Áp dụng mục 2.3: PC-01 dùng cáp, laptop dùng Wi-Fi, chỉ tầng dưới cùng khác nhau.

Yêu cầu bài toán: `PC-01` cắm cáp vào `SW-01`; laptop của chị Lan dùng Wi-Fi qua `AP-01`. So sánh protocol stack của hai máy khi mở trang đặt tour.

| Tầng | `PC-01` | Laptop |
|---|---|---|
| Ứng dụng | HTTP | HTTP |
| Vận chuyển | TCP | TCP |
| Liên mạng | IP | IP |
| Truy cập mạng | Ethernet qua cáp | Wi-Fi qua `AP-01` |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: chỉ kiểm tra HTTP rồi kết luận mạng không lỗi

**Tình huống:** `PC-01` không mở được trang; thấy `PC-02` mở được, Minh cài lại trình duyệt trên `PC-01`.

**Chạy thử:** chị Hạnh ghi lại các bước kiểm tra.

| Bước kiểm tra | Giao thức liên quan | Kết quả |
|---|---|---|
| Mở trang trên `PC-02` | Cả bốn giao thức của `PC-02` | Hiện 8 tour |
| Xem Nginx trên `SRV-01` | HTTP phía server | Đang chạy |
| Mở trang trên `PC-01` | HTTP phía `PC-01` | Báo không kết nối được |
| Xem đèn cổng mạng của `PC-01` | Ethernet phía `PC-01` | Đèn tắt, đầu cáp lỏng |

**Vì sao:** theo mục 2.2, lần mở trang cần đủ bốn giao thức. Ethernet ở `PC-01` không đưa được dữ liệu ra cáp nên yêu cầu HTTP không đi được, dù trình duyệt và Nginx không lỗi.

**Cách sửa:** kiểm tra từng giao thức trên chính máy lỗi, từ tầng dưới cùng; cắm lại cáp, `PC-01` hiện đủ 8 tour.

### Bảng quyết định

| Hiện tượng | Giao thức nên xem trước |
|---|---|
| Đèn cổng mạng tắt hoặc cáp lỏng | Ethernet |
| Dữ liệu không tới được máy đích | IP |
| Không kết nối được tới cổng `443` của server | TCP |
| Server trả lời nhưng báo không có trang | HTTP |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi 4 câu về việc của HTTP, TCP, IP, Ethernet khi mở trang web. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói IP chọn cổng của chương trình nhận, đối chiếu bảng ở mục 3.2: cổng `443` thuộc việc của TCP.

**Câu 1.** `PC-03` kết nối được tới `SRV-01`, Nginx trả lời nhưng báo không có trang được yêu cầu. Nên xem giao thức nào trước?
- A. IP
- B. Ethernet
- C. HTTP
- D. TCP

**Câu 2.** Đường từ `PC-DN-01` tới `SRV-01` qua hai router và đường WAN, trang vẫn hiện đúng. Điều gì giúp hai máy hiểu nhau?
- A. Hai máy cùng mạng LAN nên không cần quy ước
- B. Hai máy cùng theo một bộ giao thức
- C. `R-02` tự dịch trang web cho `PC-DN-01`
- D. Kênh càng dài thì dữ liệu càng ít sai

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- RFC 1122, Requirements for Internet Hosts, Communication Layers: https://www.rfc-editor.org/rfc/rfc1122

Tự học thêm: liệt kê bốn tầng giao thức khi điện thoại của bạn mở một trang web qua Wi-Fi.
