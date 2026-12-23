# HTTP và HTTPS

## 1. Bài toán: trang đăng nhập quản trị tour

*Hình 1.1: Qua HTTP mật khẩu đọc được trên đường truyền; qua HTTPS nội dung được mã hóa và server có chứng chỉ*

Minh làm thêm trang `/admin` trên `tour.saobien.example` để nhân viên đăng nhập sửa giá tour. Cho nhanh, Minh chỉ bật HTTP port 80 vì "trang chỉ dùng nội bộ".

Chị Hạnh chỉ ra hai rủi ro. Mật khẩu đi trên đường truyền ở dạng đọc được; một máy bị chiếm trong mạng (ví dụ qua ARP spoofing, Session 15) có thể đọc rồi sửa giá tour. Trình duyệt cũng không biết máy đang trả lời có đúng là `SRV-01` hay không.

Minh cần hiểu HTTP, HTTPS và chứng chỉ số.

## 2. Khái niệm và cơ chế

### 2.1. HTTP: yêu cầu và phản hồi

Sau khi DNS trả địa chỉ IP (Lesson 04), trình duyệt mở kết nối TCP tới port 80, gửi request (yêu cầu) và nhận response (phản hồi). HTTP (HyperText Transfer Protocol) quy định hai bản tin này.

| Phần | Request | Response |
|---|---|---|
| Dòng đầu | Phương thức, đường dẫn, phiên bản: `GET /tours HTTP/1.1` | Phiên bản, mã trạng thái: `HTTP/1.1 200 OK` |
| Header | `Host: tour.saobien.example` | `Content-Type: text/html` |
| Thân (body) | Trống với GET; dữ liệu biểu mẫu với POST | Nội dung trang |

- **GET** xin một tài nguyên; **POST** gửi dữ liệu lên server, ví dụ biểu mẫu đăng nhập.
- **Header** (phần đầu) là các dòng `tên: giá trị` mô tả bản tin; `Host` cho biết tên miền được hỏi.
- **Dạng rõ** (plaintext): HTTP không mã hóa, máy nào bắt được gói tin trên đường đi cũng đọc được.

### 2.2. Mã trạng thái

| Mã | Tên | Ý nghĩa | Nhóm |
|---|---|---|---|
| 200 | OK | Thành công, có nội dung | 2xx: thành công |
| 301 | Moved Permanently | Đã chuyển hẳn sang địa chỉ trong header `Location` | 3xx: chuyển hướng |
| 404 | Not Found | Server chạy nhưng không có đường dẫn được hỏi | 4xx: lỗi phía yêu cầu |
| 500 | Internal Server Error | Server gặp lỗi khi xử lý | 5xx: lỗi phía server |

- **Gặp 301**, trình duyệt tự gửi request mới tới địa chỉ trong `Location`.
- **Có mã trạng thái** nghĩa là DNS và kết nối TCP đã thành công; lỗi DNS hay kết nối bị từ chối không có mã HTTP nào.

### 2.3. HTTPS và chứng chỉ số

HTTPS là HTTP chạy bên trong TLS (Transport Layer Security), mặc định TCP port 443. Request và response vẫn như mục 2.1 nhưng được mã hóa trên đường truyền.

| Tiêu chí | HTTP | HTTPS |
|---|---|---|
| Port mặc định | TCP 80 | TCP 443 |
| Máy trên đường truyền đọc được nội dung | Có | Không |
| Trình duyệt xác thực server | Không | Có, qua chứng chỉ số |

- **Chứng chỉ số** (digital certificate): giấy tờ điện tử của server, ghi tên miền được cấp, thời hạn, khóa công khai và chữ ký của bên cấp.
- **CA** (certificate authority, tổ chức cấp chứng chỉ): xác minh quyền dùng tên miền rồi ký chứng chỉ. Trình duyệt có sẵn danh sách CA tin cậy.
- **Trình duyệt kiểm tra** ba điều: tên trên chứng chỉ khớp tên đang mở, còn hạn, do CA tin cậy ký. Sai một điều thì hiện cảnh báo.
- **Trang đăng nhập phải dùng HTTPS**: mật khẩu nằm trong thân request POST; qua HTTP ai bắt được gói tin cũng đọc được, và người dùng không chắc mình gửi cho đúng server.

### 2.4. Mô phỏng trình duyệt mở trang đặt tour

Chọn tình huống rồi bấm Tiếp theo để xem trình duyệt trên `PC-01` đi qua từng bước và nhận mã trạng thái nào.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt ba ý của Mục 2: đọc request và response (2.1), đọc mã trạng thái trong nhật ký (2.2), kiểm tra chứng chỉ (2.3).

### 3.1. Đọc request và response
Tóm tắt: Áp dụng mục 2.1: tách phương thức, đường dẫn, tên miền và kết quả của một lần xem danh sách tour.

Yêu cầu bài toán: Chị Lan mở danh sách 8 tour. Chỉ ra phương thức, đường dẫn, tên miền được hỏi và kết quả.

<!-- static title="Một cặp request và response (minh họa)" -->
```text
GET /tours HTTP/1.1
Host: tour.saobien.example

HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Server: nginx
```

| Thành phần | Giá trị | Nằm ở |
|---|---|---|
| Phương thức, đường dẫn | `GET`, `/tours` | Dòng đầu request |
| Tên miền | `tour.saobien.example` | Header `Host` |
| Kết quả | `200 OK`, trang HTML | Dòng đầu response |

Khi đăng nhập, dòng đầu là `POST /admin/login HTTP/1.1` và thân request chứa mật khẩu.

### 3.2. Đọc mã trạng thái trong nhật ký Nginx
Tóm tắt: Áp dụng mục 2.2: chữ số đầu của mã cho biết lỗi ở phía yêu cầu hay phía server.

Yêu cầu bài toán: Nhật ký truy cập của Nginx trên `SRV-01` có bốn dòng. Xác định ý nghĩa từng mã.

<!-- static title="Nhật ký truy cập, đã rút gọn (minh họa)" -->
```text
10.20.0.35  "GET / HTTP/1.1"        301
10.20.0.35  "GET /tours HTTP/1.1"   200
10.20.0.48  "GET /tours/9 HTTP/1.1" 404
10.20.0.52  "GET /tours HTTP/1.1"   500
```

| Mã | Chuyện gì xảy ra | Ai xử lý |
|---|---|---|
| 301 | Request HTTP được chuyển sang HTTPS | Không cần |
| 200 | Trả danh sách tour | Không cần |
| 404 | Chỉ có 8 tour, không có tour số 9 | Người gửi liên kết sai |
| 500 | Ứng dụng phía sau Nginx gặp lỗi | Chị Hạnh, trên `SRV-01` |

### 3.3. Kiểm tra chứng chỉ trong ba lần mở
Tóm tắt: Áp dụng mục 2.3: cùng một chứng chỉ, trình duyệt cảnh báo khi tên không khớp hoặc hết hạn.

Yêu cầu bài toán: Chứng chỉ trên `SRV-01` cấp cho `tour.saobien.example`, do CA nội bộ đã cài vào máy nhân viên ký (giả định). Dự đoán kết quả ba lần mở.

| Địa chỉ gõ | Tên khớp | Còn hạn | Kết quả |
|---|---|---|---|
| `https://tour.saobien.example` | Có | Có | Không cảnh báo |
| `https://10.20.2.200` | Không: chứng chỉ ghi tên miền | Có | Cảnh báo tên không khớp |
| Đúng tên, sau ngày hết hạn | Có | Không | Cảnh báo hết hạn |

Gặp cảnh báo thì báo chị Hạnh, không bấm bỏ qua.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: thấy HTTPS thì tin là trang của công ty

**Tình huống:** Chị Lan nhận email có đường dẫn `https://tour-saobien.example/admin`. Trình duyệt không cảnh báo gì, chị định đăng nhập vì "có HTTPS là an toàn".

**Chạy thử:** lần lượt từng điều cần kiểm tra.

| Kiểm tra | Kết quả |
|---|---|
| Kết nối HTTPS, port 443 | Đạt |
| Tên trên chứng chỉ khớp tên đang mở | Đạt |
| Chứng chỉ còn hạn, CA tin cậy ký | Đạt |
| Tên đang mở là `tour.saobien.example` của công ty | Không đạt: gạch ngang thay dấu chấm |

**Vì sao:** theo mục 2.3, chứng chỉ chỉ chứng minh server được dùng tên miền đang mở, không chứng minh tên đó thuộc Sao Biển. Đọc từ phải sang trái như Lesson 04, tên miền ở đây là `tour-saobien.example`, khác `saobien.example`.

**Cách sửa:** tự gõ tên miền hoặc dùng dấu trang thay vì bấm đường dẫn trong email; đọc tên miền trước khi nhập mật khẩu.

### Bảng quyết định

| Câu hỏi | Cách xác định |
|---|---|
| Trang nhận mật khẩu? | Bắt buộc HTTPS; HTTP chuyển hướng 301 sang HTTPS |
| Nhận mã 4xx hay 5xx? | 4xx: xem yêu cầu gửi lên; 5xx: xem server |
| Trình duyệt cảnh báo chứng chỉ? | Không bỏ qua; xem tên, hạn, bên cấp |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Hỏi tôi 5 câu về mã trạng thái HTTP và chứng chỉ HTTPS. Chỉ nhận xét sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói 404 là lỗi phía server, đối chiếu bảng ở mục 2.2 và dòng `/tours/9` ở mục 3.2.

**Câu 1.** Trình duyệt mở `http://tour.saobien.example`, nhận mã 301 với `Location` là địa chỉ HTTPS. Trình duyệt làm gì tiếp?
- A. Hiện trang báo không tìm thấy
- B. Gửi request mới tới địa chỉ trong `Location`
- C. Gửi lại request cũ qua port 80
- D. Dừng vì server gặp lỗi

**Câu 2.** Vì sao trang đăng nhập `/admin` phải dùng HTTPS dù chỉ dùng nội bộ?
- A. HTTPS làm trang tải nhanh hơn
- B. HTTP không gửi được POST
- C. Qua HTTP mật khẩu ở dạng rõ và server không được xác thực
- D. Mạng nội bộ chặn port 80

Tài liệu tham khảo
- IETF RFC 9110, HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110
- IETF RFC 2818, HTTP Over TLS: https://www.rfc-editor.org/rfc/rfc2818

Tự học thêm: mở chi tiết chứng chỉ của một trang HTTPS, xem tên được cấp, bên cấp, ngày hết hạn.
