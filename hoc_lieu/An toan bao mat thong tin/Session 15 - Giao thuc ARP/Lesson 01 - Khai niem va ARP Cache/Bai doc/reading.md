# Khái niệm và ARP Cache

## 1. Bài toán: danh sách IP và MAC chép tay

*Hình 1.1: PC-01 biết IP của PC-02 nhưng cần MAC để đóng frame; ARP cache giữ cặp IP và MAC đã tìm được*

Phòng HN-NV có hàng chục máy. Minh định lập danh sách IP và MAC của mọi máy rồi nhập tay vào từng máy.

Chị Hạnh ngăn lại vì hai rủi ro. Mỗi lần thêm máy hay thay card mạng, Minh phải sửa trên mọi máy, mất cả buổi. Gõ sai một dòng là máy đó gửi frame nhầm card, mất kết nối mà khó dò ra.

Minh cần hiểu cách máy tự tìm MAC từ IP và nơi máy lưu kết quả.

## 2. Khái niệm và cơ chế

### 2.1. ARP: tìm MAC từ IPv4

`PC-01` (`10.20.0.21`) gửi dữ liệu cho `PC-02` (`10.20.0.22`): packet có IP đích, nhưng frame Ethernet bọc packet cần MAC đích.

| Thông tin | `PC-01` đã có? | Nguồn |
|---|---|---|
| IP đích `10.20.0.22` | Có | Người dùng gõ hoặc ứng dụng cung cấp |
| MAC nguồn `AA:00:00:00:00:01` | Có | Card mạng của chính nó |
| MAC đích của `PC-02` | Chưa | Phải hỏi bằng ARP |

- **ARP** (Address Resolution Protocol, giao thức phân giải địa chỉ) tìm MAC ứng với một địa chỉ IPv4 trong cùng LAN. ARP nối tầng 3 (địa chỉ IP) với tầng 2 (địa chỉ MAC).
- **Bản tin ARP** đi thẳng trong frame Ethernet Type `0x0806`, không nằm trong packet IPv4.
- **Hai việc của ARP**: tìm MAC của một IP và duy trì bảng các cặp đã tìm được.
- **IPv6 không dùng ARP**. IPv6 có cơ chế tương tự tên là **NDP** (Neighbor Discovery Protocol, giao thức tìm láng giềng). Nói "IPv6 có ARP" là sai.

### 2.2. ARP cache: bảng IP và MAC trên RAM

**ARP cache** (bộ nhớ đệm ARP, còn gọi là bảng ARP) là bảng ánh xạ IP sang MAC mỗi máy tự giữ. Máy tra bảng trước; có sẵn thì dùng ngay, khỏi hỏi lại cho mỗi frame.

| Cột | Ý nghĩa | Ví dụ trên `PC-01` |
|---|---|---|
| IP | Địa chỉ IPv4 của máy trong LAN | `10.20.0.22` |
| MAC | MAC tìm được cho IP đó | `AA:00:00:00:00:02` |
| Kiểu | Cách mục được tạo | dynamic |

- **Nằm trên RAM**: ARP cache không ghi xuống ổ đĩa. Khởi động lại máy thì bảng trống, máy phải hỏi lại từ đầu.
- **Mục dynamic** (động) do ARP tự học, có **thời gian sống** (timeout): lâu không dùng thì bị xóa, lần sau máy hỏi lại, nên bảng tự cập nhật khi một máy thay card mạng. Thời gian này tùy thiết bị; router Cisco mặc định 4 giờ, máy tính thường ngắn hơn nhiều.
- **Mục static** (tĩnh) do người quản trị nhập tay hoặc hệ điều hành tự tạo, không hết hạn.

### 2.3. Đọc ARP cache bằng arp -a

Trên Windows, `arp -a` in ARP cache theo từng card mạng, MAC viết bằng dấu gạch ngang, chữ thường.

<!-- static title="arp -a trên PC-01 (kết quả minh họa)" -->
```text
Interface: 10.20.0.21 --- 0x7
  Internet Address      Physical Address      Type
  10.20.0.1             aa-00-00-00-00-f1     dynamic
  10.20.0.22            aa-00-00-00-00-02     dynamic
  10.20.1.255           ff-ff-ff-ff-ff-ff     static
  224.0.0.22            01-00-5e-00-00-16     static
```

- **Interface**: IP của card mạng sở hữu bảng này, ở đây là `PC-01`.
- **Internet Address** và **Physical Address**: cặp IP và MAC; `10.20.0.1` là cổng LAN của `R-01`.
- **Type**: hai dòng dynamic do ARP học; hai dòng static do Windows tự thêm cho địa chỉ broadcast của HN-NV `10.20.0.0/23` và một địa chỉ multicast.
- **Bảng chỉ có máy đã liên lạc gần đây**, không phải danh sách mọi máy đang bật.

### 2.4. Mô phỏng ARP cache của PC-01 thay đổi theo thời gian

Chọn tình huống rồi bấm Tiếp theo để xem ARP cache của `PC-01` khi học mục dynamic, khi một mục hết thời gian sống và khi máy khởi động lại.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: chọn ARP hay NDP (2.1), lần theo ARP cache qua các sự kiện (2.2), đọc kết quả `arp -a` (2.3).

### 3.1. Lúc nào cần ARP
Tóm tắt: Áp dụng mục 2.1: ARP chỉ tìm MAC cho địa chỉ IPv4; IPv6 dùng NDP.

Yêu cầu bài toán: `PC-01` cần gửi ba lần dưới đây. Lần nào dùng ARP?

| Lần gửi | Đã biết | Cần tìm | Cơ chế |
|---|---|---|---|
| Tới `PC-02` qua IPv4 | IP `10.20.0.22` | MAC của `PC-02` | ARP |
| Tới cổng LAN của `R-01` | IP `10.20.0.1` | MAC của `R-01` | ARP |
| Tới `PC-02` qua IPv6 | Địa chỉ IPv6 của `PC-02` | MAC của `PC-02` | NDP, không phải ARP |

### 3.2. ARP cache qua một ngày làm việc
Tóm tắt: Áp dụng mục 2.2: cache trên RAM, mục dynamic tự thêm và tự hết hạn.

Yêu cầu bài toán: Lần theo dòng của `PC-02` trong ARP cache của `PC-01` qua bốn sự kiện.

| Sự kiện | Dòng của `10.20.0.22` | Lý do |
|---|---|---|
| 1. Chị Lan bật `PC-01` | Không có | Cache trên RAM, vừa khởi động thì trống |
| 2. `PC-01` gửi tệp cho `PC-02` | `AA:00:00:00:00:02`, dynamic | ARP hỏi và ghi kết quả |
| 3. Lâu không gửi cho `PC-02` | Bị xóa | Mục dynamic hết thời gian sống |
| 4. Gửi lại cho `PC-02` | `AA:00:00:00:00:02`, dynamic | Hỏi lại và ghi lại |

### 3.3. Đọc arp -a của PC-01
Tóm tắt: Áp dụng mục 2.3: đọc từng dòng, phân biệt dynamic và static.

Yêu cầu bài toán: `arp -a` trên `PC-01` in ra như dưới (minh họa). Dòng nào có thể tự biến mất khi lâu không dùng?

<!-- static title="arp -a trên PC-01 lúc 10 giờ (kết quả minh họa)" -->
```text
Interface: 10.20.0.21 --- 0x7
  Internet Address      Physical Address      Type
  10.20.0.1             aa-00-00-00-00-f1     dynamic
  10.20.1.255           ff-ff-ff-ff-ff-ff     static
```

| Dòng | Kiểu | Tự hết hạn? |
|---|---|---|
| `10.20.0.1` (`R-01`) | dynamic | Có, lâu không dùng thì bị xóa |
| `10.20.1.255` (broadcast HN-NV) | static | Không |

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: không thấy máy trong arp -a thì kết luận máy đó mất mạng

**Tình huống:** Minh chạy `arp -a` trên `PC-01` vừa khởi động, không thấy `10.20.0.22`, liền báo "`PC-02` mất mạng".

**Chạy thử:** kiểm tra lại theo ba bước.

| Bước | Việc làm | Dòng của `10.20.0.22` |
|---|---|---|
| 1. | `arp -a` trên `PC-01` | Không có |
| 2. | `ping 10.20.0.22` | Ping trả lời bình thường |
| 3. | `arp -a` lần nữa | `aa-00-00-00-00-02`, dynamic |

**Vì sao:** theo mục 2.2, ARP cache nằm trên RAM, vừa khởi động thì trống và chỉ ghi máy đã liên lạc gần đây.

**Cách sửa:** kiểm tra kết nối bằng `ping` trước, rồi mới đọc ARP cache.

### Bảng quyết định

| Câu hỏi | Trả lời |
|---|---|
| Có IPv4 đích, cần MAC trong LAN? | ARP |
| Có IPv6 đích, cần MAC? | NDP |
| Mục tự học, có thời gian sống? | dynamic |
| Mục nhập tay hoặc hệ điều hành tạo, không hết hạn? | static |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi 5 câu về ARP cache: cột, kiểu dynamic và static, khi nào bảng trống. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói ARP cache còn nguyên sau khởi động lại, đối chiếu sự kiện 1 ở ví dụ 3.2.

**Câu 1.** ARP cache của `PC-01` có dòng `10.20.0.22 aa-00-00-00-00-02 dynamic`. Dòng này được tạo thế nào?
- A. Chị Hạnh nhập tay khi cài máy
- B. ARP tự học khi `PC-01` gửi cho `PC-02`
- C. `R-01` gửi sẵn cho mọi máy trong LAN
- D. Windows tạo sẵn cho mọi máy trong mạng HN-NV

**Câu 2.** `PC-01` vừa khởi động lại. ARP cache có những mục dynamic nào?
- A. Các mục của ngày hôm trước
- B. Chỉ mục của `R-01`
- C. Không có mục dynamic nào
- D. Mục của mọi máy đang bật trong LAN

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- RFC 826, giao thức ARP: https://www.rfc-editor.org/rfc/rfc826
- RFC 4861, Neighbor Discovery cho IPv6: https://www.rfc-editor.org/rfc/rfc4861

Tự học thêm: chạy `arp -a` trên máy mình, đếm dòng dynamic và static, vài phút sau chạy lại để so.
