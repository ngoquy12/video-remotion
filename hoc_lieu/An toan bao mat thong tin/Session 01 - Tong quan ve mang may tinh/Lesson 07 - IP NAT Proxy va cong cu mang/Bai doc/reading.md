# IP, NAT, Proxy và công cụ mạng

## 1. Bài toán: mười hai máy, một địa chỉ

*Hình 1.1: R-01 đổi địa chỉ nguồn của PC-01 và PC-02 thành địa chỉ công cộng của văn phòng*

Minh xem nhật ký truy cập của website `www.saobien.example` và thấy rất nhiều lượt cùng đến từ địa chỉ `203.0.113.25`. Không dòng nào ghi `192.168.10.21` của `PC-01`.

Minh nghĩ có máy lạ đang dò website và định chặn địa chỉ này. Nếu chặn, cả 12 máy của văn phòng không vào được website công ty. Minh cũng đã mất một buổi sáng tìm máy lạ không tồn tại.

Chị Hạnh giải thích: đó là địa chỉ của chính văn phòng khi nhìn từ Internet. Để hiểu cần ba khái niệm: địa chỉ IP, NAT và Proxy.

## 2. Khái niệm và cơ chế

### 2.1. Địa chỉ IP và giao diện mạng

Địa chỉ IP xác định một giao diện mạng (interface): điểm mà thiết bị nối vào một mạng, ví dụ card mạng. Thiết bị nối vào hai mạng có hai giao diện và hai địa chỉ.

| Thiết bị | Giao diện | Địa chỉ IP | Miền địa chỉ |
|---|---|---|---|
| `PC-01` | Card mạng | `192.168.10.21` | Nội bộ |
| `R-01` | Phía LAN | `192.168.10.1` | Nội bộ |
| `R-01` | Phía ISP | `203.0.113.25` | Công cộng |

- **Địa chỉ riêng** như dải `192.168.10.x` chỉ dùng trong LAN.
- **Địa chỉ công cộng** dùng được trên Internet.
- **Miền địa chỉ** là vùng mà một loại địa chỉ có giá trị. `R-01` đứng giữa hai miền.

### 2.2. NAT và PAT

NAT (Network Address Translation, chuyển đổi địa chỉ mạng) chuyển đổi địa chỉ IP giữa các miền địa chỉ. Khi gói tin từ LAN đi ra, `R-01` thay địa chỉ nguồn riêng bằng địa chỉ công cộng.

Văn phòng có 12 máy nhưng chỉ một địa chỉ công cộng. PAT (Port Address Translation, chuyển đổi địa chỉ theo cổng) phân biệt các phiên bằng số cổng nguồn, ghi trong bảng chuyển đổi của `R-01`. Hai phiên dưới đây cùng tới `198.51.100.40:443`; số cổng là số minh họa.

| Máy | Nguồn trong LAN | Nguồn sau khi chuyển đổi |
|---|---|---|
| `PC-01` | `192.168.10.21:51001` | `203.0.113.25:61001` |
| `PC-02` | `192.168.10.22:51002` | `203.0.113.25:61002` |

- **Chiều về:** website trả lời tới cổng `61001`. `R-01` tra bảng, đổi đích rồi chuyển cho `PC-01`.
- **Website** chỉ thấy một địa chỉ nguồn, nên nhật ký của Minh chỉ có `203.0.113.25`.

### 2.3. Proxy và ba công cụ mạng

Proxy là thành phần trung gian nhận và chuyển tiếp yêu cầu theo một chính sách nhất định. Chị Hạnh cài thử phần mềm Proxy trên `SRV-01`: trình duyệt gửi yêu cầu cho Proxy, Proxy đối chiếu chính sách rồi tự gửi yêu cầu tới website.

| Tiêu chí | NAT trên `R-01` | Proxy trên `SRV-01` |
|---|---|---|
| Việc làm | Đổi địa chỉ trên gói tin đi qua | Nhận yêu cầu, tự gửi yêu cầu mới |
| Căn cứ | Bảng chuyển đổi | Chính sách cho phép hoặc từ chối |

- **Không đồng nhất** Proxy với NAT: hai cơ chế khác nhau, có thể cùng có mặt trên một đường đi.
- **Proxy** không mặc định che hoàn toàn địa chỉ nguồn: tùy cấu hình, nó có thể gửi kèm thông tin về client.

Ba công cụ giúp quan sát mạng:

- **Cisco Packet Tracer** mô phỏng topology (sơ đồ kết nối các thiết bị).
- **Wireshark** phân tích gói tin: xem địa chỉ và cổng của từng gói.
- **Angry IP Scanner** khảo sát địa chỉ, chỉ dùng trong phạm vi được phép.

### 2.4. Mô phỏng PAT và Proxy

Chọn tình huống rồi bấm Tiếp theo để xem `R-01` ghi bảng chuyển đổi và Proxy xử lý yêu cầu theo chính sách.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng ba ý của Mục 2: địa chỉ và giao diện (2.1), bảng chuyển đổi PAT (2.2), chọn công cụ (2.3).

### 3.1. Một router, hai địa chỉ
Tóm tắt: Áp dụng mục 2.1: mỗi địa chỉ thuộc một giao diện và một miền địa chỉ.

Yêu cầu bài toán: Xác định mỗi địa chỉ thuộc giao diện nào và dùng được ở đâu.

| Địa chỉ | Giao diện | Dùng được ở |
|---|---|---|
| `192.168.10.1` | `R-01`, phía LAN | Trong LAN |
| `203.0.113.25` | `R-01`, phía ISP | Trên Internet |

`R-01` có hai giao diện nên có hai địa chỉ. Muốn nói địa chỉ của `R-01` phải nói rõ phía nào.

### 3.2. Gói trả lời về máy nào
Tóm tắt: Áp dụng mục 2.2: dùng cổng trong bảng chuyển đổi để tìm máy nhận.

Yêu cầu bài toán: `R-01` nhận gói trả lời của website gửi tới `203.0.113.25:61002`. Xác định máy nhận.

| Nguồn trong LAN | Nguồn sau khi chuyển đổi |
|---|---|
| `192.168.10.21:51001` | `203.0.113.25:61001` |
| `192.168.10.22:51002` | `203.0.113.25:61002` |

Cổng `61002` khớp dòng thứ hai, nên `R-01` đổi đích thành `192.168.10.22:51002` và chuyển cho `PC-02`.

### 3.3. Chọn công cụ cho từng việc
Tóm tắt: Áp dụng mục 2.3: mỗi công cụ trả lời một loại câu hỏi khác nhau.

Yêu cầu bài toán: Chọn công cụ cho ba việc chị Hạnh giao.

| Việc | Công cụ |
|---|---|
| Dựng thử sơ đồ có `PC-01`, `SW-01`, `R-01` trước khi lắp thật | Cisco Packet Tracer |
| Xem gói tin từ `PC-01` mang địa chỉ nguồn và cổng nào | Wireshark |
| Kiểm tra địa chỉ nào trong dải `192.168.10.x` đang hoạt động | Angry IP Scanner |

Việc thứ ba chỉ làm trên mạng văn phòng, khi chị Hạnh cho phép.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: coi Proxy là NAT và tin rằng Proxy che hết địa chỉ nguồn

**Tình huống:** Minh nói với chị Lan: "Đã qua Proxy trên `SRV-01` thì không ai biết yêu cầu xuất phát từ `PC-01`".

**Chạy thử:** chị Hạnh lần theo một yêu cầu từ `PC-01` qua Proxy tới website, ghi địa chỉ nguồn ở từng điểm.

| Điểm quan sát | Địa chỉ nguồn nhìn thấy |
|---|---|
| Proxy trên `SRV-01` | `192.168.10.21`, có ghi vào nhật ký |
| `R-01`, trước khi chuyển đổi | `192.168.10.10` của Proxy |
| Website | `203.0.113.25`, do NAT đổi |

**Vì sao:** theo mục 2.3, Proxy tự gửi yêu cầu mới nên nguồn là địa chỉ của Proxy; địa chỉ công cộng là do NAT ở mục 2.2. Proxy vẫn biết `PC-01`.

**Cách sửa:** lập bảng từng điểm quan sát như trên, rồi kiểm chứng bằng Wireshark trên máy mình quản lý.

### Bảng quyết định

| Câu hỏi | Cách xác định |
|---|---|
| Nhiều máy dùng chung một địa chỉ công cộng? | PAT: phân biệt phiên bằng cổng |
| Cho phép hoặc từ chối yêu cầu theo chính sách? | Proxy |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi 5 câu về khác biệt giữa NAT, PAT và Proxy. Không đưa đáp án trước khi tôi trả lời."
- Kiểm chứng: nếu AI nói website thấy địa chỉ riêng của `PC-01`, đối chiếu với bảng chuyển đổi ở mục 2.2.

**Câu 1.** `PC-01` mở website công khai qua `R-01` đang chạy PAT. Website thấy địa chỉ nguồn nào?
- A. `192.168.10.21`
- B. `192.168.10.1`
- C. `203.0.113.25`
- D. `192.168.10.10`

**Câu 2.** Minh muốn biết địa chỉ nào trong mạng văn phòng đang hoạt động. Cách làm nào phù hợp?
- A. Quét mạng văn phòng bằng Angry IP Scanner khi được phép
- B. Quét cả mạng của nhà cung cấp hosting bằng Angry IP Scanner
- C. Mở Cisco Packet Tracer để đọc mạng thật
- D. Xem bảng chuyển đổi của `R-01`

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- IANA: https://www.iana.org/about

Tự học thêm: chia mạng con, IPv6 và cấu hình NAT trên router.
