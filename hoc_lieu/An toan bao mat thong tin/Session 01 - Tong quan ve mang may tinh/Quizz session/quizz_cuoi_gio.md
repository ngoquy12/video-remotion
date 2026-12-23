# Quiz cuối giờ – Session 01: Tổng quan về mạng máy tính

Ngân hàng 45 câu, mức AI-0. Đề phát cho sinh viên gồm 15 câu: 6 câu Vận dụng (câu 1-18), 5 câu Phân tích sự cố (câu 19-33), 4 câu Thiết kế và tối ưu (câu 34-45).

## Câu 1 (Lesson 01 – Vận dụng – độ khó 6)

Một ngân hàng đăng tuyển người rà soát quyền truy cập, giám sát và ngăn chặn truy cập trái phép vào các hệ thống nội bộ. Vị trí này thuộc hướng nghề nào trong mảng hạ tầng CNTT?

- A. Hướng Network, phụ trách kết nối và định tuyến
- B. Hướng Security, phụ trách kiểm soát và bảo vệ
- C. Hướng System, phụ trách máy chủ và dịch vụ
- D. Hướng lập trình, phụ trách viết ứng dụng web

**Đáp án: B**

**Giải thích:** Hướng Security tập trung vào kiểm soát và bảo vệ hệ thống; Network lo kết nối, chuyển mạch, định tuyến; System lo máy chủ và dịch vụ.

## Câu 2 (Lesson 01 – Vận dụng – độ khó 6)

Một sinh viên đã có nền tảng CCNA và muốn đi theo hướng Security/Pentest. Tổ hợp kiến thức nào là lộ trình tham khảo phù hợp để bổ sung tiếp?

- A. CCNP kết hợp thiết kế kiến trúc mạng doanh nghiệp
- B. Quản trị cơ sở dữ liệu kết hợp thiết kế giao diện web
- C. Linux, Python kết hợp kiến thức an ninh mạng
- D. Lập trình di động kết hợp kiểm thử phần mềm

**Đáp án: C**

**Giải thích:** Với hướng Security/Pentest, lộ trình tham khảo là CCNA kết hợp Linux, Python và kiến thức an ninh mạng; CCNA rồi CCNP phù hợp hướng quản trị và thiết kế mạng.

## Câu 3 (Lesson 02 – Vận dụng – độ khó 6)

Một kỹ sư được giao ôn lại các chủ đề VLAN, trunk, EtherChannel và STP trước khi nhận dự án mới. Các chủ đề này thuộc nhóm kiến thức nào?

- A. Nhóm Chuyển mạch
- B. Nhóm Định tuyến
- C. Nhóm Dịch vụ IP
- D. Nhóm Bảo mật

**Đáp án: A**

**Giải thích:** VLAN, trunk, inter-VLAN routing, EtherChannel và STP thuộc nhóm Chuyển mạch. Định tuyến gồm static routing, OSPF; Dịch vụ IP gồm DHCP, DNS, NAT/PAT, NTP.

## Câu 4 (Lesson 02 – Vận dụng – độ khó 6)

Một trung tâm đào tạo soạn đề cương bám theo bài thi CCNA 200-301 và muốn đánh dấu riêng các nội dung chỉ dạy mở rộng. Chủ đề nào dưới đây cần được đánh dấu là nội dung mở rộng?

- A. Định tuyến động bằng OSPF
- B. Chuyển đổi địa chỉ bằng NAT/PAT
- C. Lọc lưu lượng bằng ACL
- D. Tiêu chuẩn ISO/IEC 27001

**Đáp án: D**

**Giải thích:** ISO/IEC 27001, cùng với RIPv2, VTP và bảo đảm an toàn hệ thống theo cấp độ, là nội dung có thể dạy mở rộng, không đồng nhất với phạm vi bài thi CCNA hiện hành.

## Câu 5 (Lesson 03 – Vận dụng – độ khó 6)

Ứng dụng ngân hàng trên điện thoại gửi yêu cầu xem số dư tới hệ thống của ngân hàng và nhận lại con số để hiển thị. Trong lần trao đổi này, ứng dụng trên điện thoại giữ vai trò gì?

- A. Server, vì nó hiển thị kết quả cho người dùng
- B. Thiết bị trung gian, vì nó chuyển tiếp số dư
- C. Client, vì nó gửi yêu cầu sử dụng dịch vụ
- D. Giao thức, vì nó quy định cách trao đổi

**Đáp án: C**

**Giải thích:** Client là thiết bị hoặc phần mềm gửi yêu cầu sử dụng dịch vụ. Hệ thống của ngân hàng tiếp nhận yêu cầu và trả kết quả nên giữ vai trò server.

## Câu 6 (Lesson 03 – Vận dụng – độ khó 6)

Một lập trình viên cài Nginx trên laptop cá nhân, đưa trang thử nghiệm lên và để đồng nghiệp cùng phòng mở bằng trình duyệt. Khi đồng nghiệp mở trang, laptop này giữ vai trò gì?

- A. Server, vì phần mềm trên máy tiếp nhận yêu cầu
- B. Client, vì đây là máy tính cá nhân
- C. Client, vì máy không có cấu hình máy chủ
- D. Thiết bị trung gian, vì máy nằm giữa hai người

**Đáp án: A**

**Giải thích:** Vai trò server do phần mềm tiếp nhận yêu cầu và cung cấp dịch vụ quyết định. Máy tính cá nhân chạy phần mềm server vẫn là server trong lần trao đổi đó.

## Câu 7 (Lesson 03 – Vận dụng – độ khó 6)

Khách hàng gõ tên miền của một cửa hàng trực tuyến vào trình duyệt lần đầu tiên. Trước khi kết nối được tới máy chủ, trình duyệt cần dịch vụ nào để biết địa chỉ IP của tên miền?

- A. Dịch vụ HTTP
- B. Dịch vụ DNS
- C. Dịch vụ TLS
- D. Dịch vụ NAT

**Đáp án: B**

**Giải thích:** DNS ánh xạ tên miền sang địa chỉ IP qua các bản ghi như `A` và `AAAA`. HTTP dùng để hỏi và trả trang web, TLS bảo vệ kết nối.

## Câu 8 (Lesson 03 – Vận dụng – độ khó 6)

Trang đăng nhập của một diễn đàn đang chạy bằng HTTP. Quản trị viên muốn dữ liệu trao đổi giữa trình duyệt và máy chủ được bảo vệ trên đường truyền. Lựa chọn nào phù hợp?

- A. Chuyển sang HTTPS, tức HTTP được bảo vệ bằng TLS
- B. Chuyển sang HTTPS, tức HTTP được bảo vệ bằng DNS
- C. Giữ HTTP nhưng đổi sang dùng cổng TCP/443
- D. Giữ HTTP nhưng thêm bản ghi `AAAA` cho tên miền

**Đáp án: A**

**Giải thích:** HTTPS là HTTP được bảo vệ bằng TLS. Chỉ đổi số cổng hoặc thêm bản ghi DNS không tạo ra lớp bảo vệ cho nội dung trao đổi.

## Câu 9 (Lesson 03 – Vận dụng – độ khó 6)

Một nhân viên mở lại trang quản lý kho sau vài phút. Kỹ thuật viên theo dõi thấy lần này máy không gửi truy vấn DNS nào nhưng trang vẫn mở bình thường. Lý do hợp lý nhất là gì?

- A. Trình duyệt bỏ qua bước kết nối tới máy chủ
- B. Máy chủ web tự gửi trang mà không cần yêu cầu
- C. Trang web đã chuyển từ HTTPS về HTTP
- D. Kết quả phân giải còn trong bộ nhớ đệm

**Đáp án: D**

**Giải thích:** Client chỉ phân giải tên miền qua DNS khi bộ nhớ đệm chưa có kết quả phù hợp. Các bước kết nối, bắt tay TLS, gửi request và nhận response vẫn diễn ra.

## Câu 10 (Lesson 04 – Vận dụng – độ khó 6)

Một nhà máy cần nối hai khu nhà bằng đường truyền đi sát dãy máy phát điện công suất lớn, nơi có nhiễu điện từ mạnh. Môi trường truyền dẫn nào ít chịu ảnh hưởng của loại nhiễu này nhất?

- A. Cáp đồng xoắn đôi
- B. Cáp quang
- C. Sóng Wi-Fi
- D. Sóng Bluetooth

**Đáp án: B**

**Giải thích:** Cáp quang truyền xung ánh sáng qua sợi quang nên không mang tín hiệu điện như cáp đồng; cáp đồng chịu ảnh hưởng của khoảng cách và nhiễu điện từ.

## Câu 11 (Lesson 04 – Vận dụng – độ khó 6)

Nhân viên kho cầm máy quét mã vạch đi dọc các kệ hàng và cần gửi dữ liệu về hệ thống ngay khi quét. Nhóm môi trường truyền dẫn nào phù hợp với thiết bị di chuyển liên tục như vậy?

- A. Cáp đồng, truyền tín hiệu điện
- B. Cáp quang, truyền xung ánh sáng
- C. Vô tuyến, truyền bằng sóng điện từ
- D. Cáp đồng kết hợp cáp quang

**Đáp án: C**

**Giải thích:** Môi trường vô tuyến truyền tín hiệu bằng sóng điện từ, ví dụ Wi-Fi, nên không cần dây nối tới thiết bị di chuyển.

## Câu 12 (Lesson 05 – Vận dụng – độ khó 6)

Phòng máy có 20 máy tính thường xuyên gửi dữ liệu cùng lúc. Người phụ trách muốn mỗi máy có đường truyền riêng tới thiết bị trung tâm để tránh va chạm tín hiệu. Thiết bị nào đáp ứng yêu cầu này?

- A. Hub, vì lặp tín hiệu ra mọi cổng
- B. Access Point, vì phát sóng cho mọi máy
- C. Router, vì nối các mạng IP khác nhau
- D. Switch, vì mỗi cổng là một collision domain

**Đáp án: D**

**Giải thích:** Trong mạng Ethernet chuyển mạch, mỗi cổng switch là một collision domain riêng. Hub cho mọi cổng chia sẻ chung một collision domain.

## Câu 13 (Lesson 05 – Vận dụng – độ khó 6)

Văn phòng đã có mạng nội bộ hoạt động tốt và vừa ký hợp đồng Internet với nhà mạng. Thiết bị nào đảm nhận việc chuyển tiếp gói tin giữa mạng văn phòng và mạng của nhà mạng?

- A. Router
- B. Switch
- C. Hub
- D. Access Point

**Đáp án: A**

**Giải thích:** Router chuyển tiếp gói tin giữa các mạng IP theo bảng định tuyến. Switch và Hub kết nối các thiết bị trong cùng một mạng nội bộ.

## Câu 14 (Lesson 05 – Vận dụng – độ khó 6)

Phòng họp của một công ty chỉ có ổ mạng dây, trong khi khách đến họp dùng máy tính bảng không có cổng mạng. Cần bổ sung thiết bị nào để các máy này vào được mạng công ty?

- A. Thêm một Hub
- B. Thêm một Access Point
- C. Thêm một Switch
- D. Thêm một Router

**Đáp án: B**

**Giải thích:** Access Point cung cấp kết nối Wi-Fi vào mạng. Hub và Switch chỉ thêm cổng cắm dây; Router nối các mạng IP với nhau.

## Câu 15 (Lesson 06 – Vận dụng – độ khó 6)

Một trường học kết nối các máy tính ở ba phòng thực hành trong cùng một tòa nhà để dùng chung máy in và kho bài tập. Mạng này được xếp vào loại nào?

- A. WAN
- B. Internet
- C. LAN
- D. Mạng của nhà cung cấp dịch vụ

**Đáp án: C**

**Giải thích:** LAN là mạng trong phạm vi giới hạn như phòng học, văn phòng hoặc tòa nhà. WAN liên kết các mạng ở phạm vi địa lý rộng.

## Câu 16 (Lesson 06 – Vận dụng – độ khó 6)

Một ngân hàng cần liên kết mạng của trụ sở Hà Nội với mạng của chi nhánh TP. Hồ Chí Minh. Kết nối giữa hai mạng ở hai thành phố này thuộc loại nào?

- A. LAN
- B. Collision domain
- C. Proxy
- D. WAN

**Đáp án: D**

**Giải thích:** WAN liên kết các mạng ở phạm vi địa lý rộng, ví dụ giữa hai thành phố. Mỗi địa điểm vẫn có LAN riêng của mình.

## Câu 17 (Lesson 07 – Vận dụng – độ khó 6)

Mười máy tính trong văn phòng dùng địa chỉ nội bộ nhưng nhà mạng chỉ cấp một địa chỉ công cộng. Kỹ thuật nào trên router cho phép cả mười máy cùng truy cập Internet và vẫn phân biệt được từng phiên?

- A. PAT, phân biệt các phiên bằng số cổng
- B. DNS, phân biệt các phiên bằng tên miền
- C. TLS, phân biệt các phiên bằng mã hóa
- D. Bảng MAC, phân biệt các phiên bằng cổng switch

**Đáp án: A**

**Giải thích:** NAT chuyển đổi địa chỉ IP giữa các miền địa chỉ; PAT phân biệt các phiên bằng cổng nên nhiều máy dùng chung được một địa chỉ công cộng.

## Câu 18 (Lesson 07 – Vận dụng – độ khó 6)

Kỹ thuật viên muốn xem nội dung từng gói tin DNS và HTTP đi qua card mạng của máy mình để hiểu trình tự trao đổi. Công cụ nào phù hợp?

- A. Cisco Packet Tracer
- B. Angry IP Scanner
- C. Wireshark
- D. Nginx

**Đáp án: C**

**Giải thích:** Wireshark dùng để phân tích gói tin. Cisco Packet Tracer mô phỏng topology; Angry IP Scanner khảo sát địa chỉ trong phạm vi được phép.

## Câu 19 (Lesson 03 – Phân tích sự cố – độ khó 10)

Người dùng gõ tên miền của trang quản lý đơn hàng thì trình duyệt báo không tìm thấy địa chỉ máy chủ. Khi gõ thẳng địa chỉ IP của máy chủ, trang mở bình thường. Thành phần nào đang gặp sự cố?

- A. Phần mềm web server trên máy chủ
- B. Phân giải tên miền qua DNS
- C. Bắt tay TLS giữa hai bên
- D. Dây cáp nối tới máy chủ

**Đáp án: B**

**Giải thích:** Truy cập bằng địa chỉ IP thành công chứng tỏ đường truyền và phần mềm server hoạt động. Lỗi nằm ở bước phân giải tên miền sang địa chỉ IP.

## Câu 20 (Lesson 03 – Phân tích sự cố – độ khó 10)

Tra cứu DNS cho tên miền nội bộ trả về đúng địa chỉ máy chủ, máy chủ vẫn bật, nhưng trình duyệt báo kết nối tới cổng 443 bị từ chối. Nguyên nhân hợp lý nhất là gì?

- A. Bản ghi `A` của tên miền bị sai
- B. Bộ nhớ đệm DNS của máy bị đầy
- C. Trình duyệt chưa gửi HTTP request
- D. Phần mềm web server chưa chạy

**Đáp án: D**

**Giải thích:** DNS chỉ cho biết địa chỉ. Khi không có phần mềm nào nhận kết nối ở cổng 443, máy chủ từ chối kết nối dù máy vẫn bật.

## Câu 21 (Lesson 03 – Phân tích sự cố – độ khó 10)

Một nhân viên báo "website công ty sập rồi". Kỹ thuật viên kiểm tra từ máy khác và nhận kết quả:

```text
> curl -sI https://example.com
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
```

Kết luận nào phù hợp với kết quả này?

- A. Máy chủ web đang trả lời; cần kiểm tra phía máy của nhân viên
- B. Máy chủ web đã dừng; cần khởi động lại phần mềm server
- C. Tên miền chưa có bản ghi DNS; cần tạo bản ghi `A`
- D. Kết nối bị từ chối ở cổng 443; cần mở lại cổng

**Đáp án: A**

**Giải thích:** `200 OK` là HTTP response cho thấy cả phân giải tên miền, kết nối và phần mềm server đều hoạt động từ máy kiểm tra. Vấn đề nằm ở phía máy đã báo lỗi.

## Câu 22 (Lesson 03 – Phân tích sự cố – độ khó 10)

Tài liệu cấu hình cũ của một công ty ghi: "Website dùng HTTPS, bật SSL để bảo vệ kết nối". Khi rà soát, dòng này cần sửa thế nào cho đúng khuyến nghị hiện nay?

- A. Giữ SSL và chuyển website về cổng TCP/80
- B. Bỏ HTTPS, chỉ cần HTTP kèm bản ghi `AAAA`
- C. Dùng TLS 1.2 hoặc TLS 1.3 thay cho SSL
- D. Giữ SSL và bổ sung thêm một máy chủ DNS

**Đáp án: C**

**Giải thích:** TLS 1.2 và TLS 1.3 là các phiên bản phổ biến; SSL cũ không còn được khuyến nghị. HTTPS là HTTP được bảo vệ bằng TLS.

## Câu 23 (Lesson 03 – Phân tích sự cố – độ khó 10)

Một cửa hàng mua máy tính cấu hình cao, cắm vào mạng và thông báo "đã có máy chủ web". Nhân viên gõ địa chỉ của máy thì không mở được trang nào, dù máy bật và cắm dây đúng. Thiếu sót nằm ở đâu?

- A. Máy chưa được nâng cấp thêm bộ nhớ
- B. Máy chưa cài phần mềm phục vụ HTTP và nội dung
- C. Máy chưa được đặt tên bắt đầu bằng SRV
- D. Máy chưa cài hệ điều hành dành cho máy chủ

**Đáp án: B**

**Giải thích:** Một máy tính trở thành web server khi cài phần mềm phục vụ HTTP, triển khai nội dung và cấu hình kết nối phù hợp. Cấu hình phần cứng và tên máy không tạo ra vai trò server.

## Câu 24 (Lesson 04 – Phân tích sự cố – độ khó 10)

Đoạn cáp mạng bằng đồng của một xưởng in chạy sát đường dây điện của máy in công nghiệp. Mỗi khi máy in chạy, kết nối mạng trên đoạn này chập chờn. Nguyên nhân hợp lý nhất là gì?

- A. Cáp đồng chịu ảnh hưởng của nhiễu điện từ
- B. Cáp đồng không truyền được tín hiệu điện
- C. Máy in công nghiệp chiếm hết địa chỉ IP
- D. Xung ánh sáng trong cáp bị suy giảm

**Đáp án: A**

**Giải thích:** Cáp đồng truyền tín hiệu điện nên chịu ảnh hưởng của khoảng cách và nhiễu điện từ từ các nguồn gần nó.

## Câu 25 (Lesson 04 – Phân tích sự cố – độ khó 10)

Cùng một access point, phòng A cách 8 mét bắt sóng tốt, phòng B cũng cách 8 mét nhưng sau hai lớp tường bê tông thì sóng rất yếu. Nhận định nào đúng?

- A. Access point bị hỏng vì Wi-Fi luôn phủ cố định một khoảng cách
- B. Phòng B cần đổi sang Bluetooth vì Bluetooth phủ xa hơn Wi-Fi
- C. Thiết bị ở phòng B dùng sai giao thức HTTP nên sóng yếu
- D. Phạm vi Wi-Fi phụ thuộc vật cản và môi trường, không cố định

**Đáp án: D**

**Giải thích:** Phạm vi Wi-Fi không có một con số cố định: nó phụ thuộc chuẩn, công suất, anten, băng tần, vật cản và môi trường triển khai.

## Câu 26 (Lesson 05 – Phân tích sự cố – độ khó 10)

Một quán net cũ nối tất cả máy vào Hub. Càng nhiều máy cùng truyền dữ liệu, mạng càng chậm và dữ liệu phải gửi lại nhiều lần. Nguyên nhân gốc là gì?

- A. Hub học sai địa chỉ MAC của các máy
- B. Hub không có bảng định tuyến tới Internet
- C. Mọi cổng của Hub chung một collision domain
- D. Mỗi cổng của Hub là một collision domain riêng

**Đáp án: C**

**Giải thích:** Hub là thiết bị lặp tín hiệu lớp vật lý; các cổng chia sẻ cùng một collision domain nên tín hiệu của các máy truyền cùng lúc va chạm nhau.

## Câu 27 (Lesson 05 – Phân tích sự cố – độ khó 10)

Bảng MAC của một switch đang có nội dung:

```text
AA:00:00:00:00:0A   cổng 4
AA:00:00:00:00:0B   cổng 7
AA:00:00:00:00:0C   cổng 9
```

Switch nhận một frame có địa chỉ MAC đích `AA:00:00:00:00:0B`. Frame được chuyển ra cổng nào?

- A. Cổng 4
- B. Cổng 7
- C. Cổng 9
- D. Cả ba cổng 4, 7 và 9

**Đáp án: B**

**Giải thích:** Switch chuyển tiếp frame theo bảng MAC. Địa chỉ `AA:00:00:00:00:0B` đã được ghi ở cổng 7 nên frame chỉ ra cổng 7.

## Câu 28 (Lesson 05 – Phân tích sự cố – độ khó 10)

Một switch vừa khởi động, bảng MAC còn trống. Nó nhận frame đầu tiên đi vào cổng 5, do máy X gửi cho máy Y. Switch ghi thông tin gì vào bảng MAC từ frame này?

- A. Địa chỉ MAC của máy Y gắn với cổng 5
- B. Địa chỉ IP của máy X gắn với cổng 5
- C. Địa chỉ MAC của máy Y gắn với mọi cổng
- D. Địa chỉ MAC của máy X gắn với cổng 5

**Đáp án: D**

**Giải thích:** Switch học địa chỉ MAC nguồn của frame đi vào và cổng mà frame đi vào. Frame đến cổng 5 từ máy X nên switch ghi MAC của X với cổng 5.

## Câu 29 (Lesson 05 – Phân tích sự cố – độ khó 10)

Thiết bị mạng gia đình tích hợp modem, router, switch và Wi-Fi access point. Điện thoại vẫn bắt Wi-Fi, máy tính vẫn in được qua máy in trong nhà, nhưng không thiết bị nào vào được Internet. Chức năng nào cần kiểm tra trước?

- A. Chức năng modem và router nối ra nhà mạng
- B. Chức năng access point phát sóng Wi-Fi
- C. Chức năng switch nối các máy trong nhà
- D. Chức năng bảng MAC của các cổng mạng dây

**Đáp án: A**

**Giải thích:** Wi-Fi và kết nối giữa các máy trong nhà vẫn tốt nên access point và switch hoạt động. Phần nối ra mạng ngoài do modem và router đảm nhận.

## Câu 30 (Lesson 06 – Phân tích sự cố – độ khó 10)

Một bài viết khẳng định: "Internet thuộc sở hữu của một nhà cung cấp lớn; nếu công ty đó ngừng hoạt động thì toàn bộ Internet biến mất". Nhận xét nào chính xác?

- A. Đúng, vì IANA là công ty sở hữu toàn bộ hạ tầng Internet
- B. Đúng, vì mọi mạng WAN đều thuộc về một nhà cung cấp
- C. Sai, vì Internet là liên mạng của nhiều mạng tự trị
- D. Sai, vì Internet chỉ là một mạng LAN có quy mô rất lớn

**Đáp án: C**

**Giải thích:** Internet là hệ thống liên mạng toàn cầu, kết nối nhiều mạng tự trị qua các nhà cung cấp và điểm trao đổi lưu lượng; không do một nhà cung cấp duy nhất sở hữu. IANA điều phối tài nguyên số, không sở hữu hạ tầng.

## Câu 31 (Lesson 07 – Phân tích sự cố – độ khó 10)

Nhật ký của một máy chủ web cho thấy 30 nhân viên của cùng một công ty truy cập trong buổi sáng, nhưng tất cả đều mang một địa chỉ IP nguồn giống nhau. Giải thích hợp lý nhất là gì?

- A. Ba mươi máy của công ty có chung một địa chỉ MAC
- B. Router của công ty dùng NAT ra một địa chỉ công cộng
- C. Máy chủ DNS của công ty trả sai bản ghi `A`
- D. Cả ba mươi nhân viên dùng chung một máy tính

**Đáp án: B**

**Giải thích:** NAT chuyển đổi địa chỉ IP giữa miền địa chỉ nội bộ và miền địa chỉ bên ngoài, nên nhiều máy bên trong xuất hiện với cùng một địa chỉ công cộng.

## Câu 32 (Lesson 07 – Phân tích sự cố – độ khó 10)

Bảng chuyển đổi PAT trên một router đang có hai dòng:

```text
Bên trong          Sau chuyển đổi
10.0.0.5:51000     203.0.113.9:40001
10.0.0.6:51000     203.0.113.9:40002
```

Một gói tin phản hồi từ Internet gửi tới `203.0.113.9:40002`. Router chuyển gói này cho máy nào?

- A. Máy `10.0.0.5`, cổng 40002
- B. Máy `10.0.0.5`, cổng 51000
- C. Máy `10.0.0.6`, cổng 40002
- D. Máy `10.0.0.6`, cổng 51000

**Đáp án: D**

**Giải thích:** PAT phân biệt các phiên bằng cổng. Dòng có cổng sau chuyển đổi 40002 ứng với `10.0.0.6:51000`, nên phản hồi được đổi lại và gửi cho máy đó ở cổng 51000.

## Câu 33 (Lesson 07 – Phân tích sự cố – độ khó 10)

Một thực tập sinh dùng Angry IP Scanner quét dải địa chỉ của công ty bên cạnh "để luyện tập" và bị nhắc nhở. Sai sót của thực tập sinh là gì?

- A. Khảo sát địa chỉ ngoài phạm vi được phép
- B. Dùng công cụ mô phỏng thay vì công cụ thật
- C. Dùng công cụ phân tích gói tin để quét địa chỉ
- D. Quét địa chỉ khi chưa cài đặt proxy

**Đáp án: A**

**Giải thích:** Angry IP Scanner dùng để khảo sát địa chỉ và chỉ được dùng trong phạm vi được phép. Quét mạng của đơn vị khác khi chưa được chấp thuận là vượt phạm vi.

## Câu 34 (Lesson 01 – Thiết kế và tối ưu – độ khó 11)

Một sinh viên chuẩn bị hồ sơ ứng tuyển vị trí kỹ thuật mạng và muốn phần kinh nghiệm thuyết phục nhà tuyển dụng kỹ thuật. Cách trình bày nào hiệu quả nhất?

- A. Liệt kê tên các môn đã học và điểm trung bình từng môn
- B. Nêu dự án, thiết bị đã vận hành, giao thức và cách xử lý sự cố
- C. Nêu danh sách chứng chỉ dự định sẽ thi trong vài năm tới
- D. Liệt kê các phần mềm văn phòng và ngoại ngữ đã sử dụng

**Đáp án: B**

**Giải thích:** Khi tuyển dụng kỹ thuật, ứng viên cần trình bày được dự án đã tham gia, thiết bị đã vận hành, giao thức sử dụng, cách xác định nguyên nhân và khắc phục sự cố.

## Câu 35 (Lesson 02 – Thiết kế và tối ưu – độ khó 11)

Một trung tâm thiết kế khóa học bám đủ sáu nhóm năng lực của CCNA 200-301 và đã có năm nhóm: Network Fundamentals, Network Access, IP Connectivity, IP Services, Security Fundamentals. Nhóm nào còn thiếu?

- A. Database Administration
- B. Cloud Application Development
- C. Automation and Programmability
- D. Information Security Auditing

**Đáp án: C**

**Giải thích:** Sáu nhóm năng lực chính của CCNA 200-301 gồm Network Fundamentals, Network Access, IP Connectivity, IP Services, Security Fundamentals và Automation and Programmability.

## Câu 36 (Lesson 03 – Thiết kế và tối ưu – độ khó 11)

Một công ty muốn khách hàng trên Internet truy cập được website đặt tại máy chủ của công ty. Máy đã cài phần mềm web và nội dung. Danh sách việc còn lại nào đầy đủ nhất?

- A. Tăng bộ nhớ máy chủ và đổi tên máy cho dễ nhớ
- B. Cài thêm trình duyệt và xóa bộ nhớ đệm DNS trên máy chủ
- C. Tắt TLS, chuyển website về cổng TCP/80 và bỏ tên miền
- D. Có địa chỉ công cộng, NAT, mở firewall và tạo bản ghi DNS

**Đáp án: D**

**Giải thích:** Truy cập từ Internet phụ thuộc địa chỉ công cộng, NAT, firewall, DNS và chính sách nhà mạng, ngoài phần mềm phục vụ HTTP và nội dung đã có.

## Câu 37 (Lesson 03 – Thiết kế và tối ưu – độ khó 11)

Một máy chủ chỉ phục vụ một website qua HTTPS. Quản trị viên muốn mở ít cổng nhất mà khách vẫn truy cập được bằng địa chỉ `https://`. Cấu hình nào phù hợp?

- A. Chỉ mở cổng TCP/443 cho dịch vụ web
- B. Chỉ mở cổng TCP/80 cho dịch vụ web
- C. Mở toàn bộ các cổng TCP để tránh lỗi kết nối
- D. Đóng toàn bộ các cổng và chỉ dùng bản ghi DNS

**Đáp án: A**

**Giải thích:** HTTPS thường dùng TCP/443. Mở cổng 80 là dành cho HTTP; mở mọi cổng không cần thiết cho yêu cầu này.

## Câu 38 (Lesson 03 – Thiết kế và tối ưu – độ khó 11)

Nhân viên một công ty mở cùng một trang nội bộ hàng chục lần mỗi ngày. Cơ chế nào giúp máy của họ không phải gửi truy vấn phân giải tên miền ở mỗi lần mở trang?

- A. Bắt tay TLS trước khi gửi request
- B. Bộ nhớ đệm lưu kết quả DNS gần đây
- C. Bảng MAC của switch trong văn phòng
- D. Bảng chuyển đổi PAT trên router

**Đáp án: B**

**Giải thích:** Client chỉ hỏi DNS khi bộ nhớ đệm chưa có kết quả phù hợp; kết quả phân giải gần đây được dùng lại cho các lần truy cập sau.

## Câu 39 (Lesson 04 – Thiết kế và tối ưu – độ khó 11)

Một xưởng sản xuất cần chọn môi trường truyền dẫn cho ba đoạn: (1) máy tính cố định cạnh tủ mạng; (2) liên kết hai khu nhà đi qua vùng nhiễu điện từ mạnh; (3) máy tính bảng của công nhân di chuyển trong xưởng. Phương án nào hợp lý?

- A. (1) vô tuyến; (2) cáp đồng; (3) cáp quang
- B. (1) cáp quang; (2) vô tuyến; (3) cáp đồng
- C. (1) cáp đồng; (2) cáp quang; (3) vô tuyến
- D. (1) cáp đồng; (2) cáp đồng; (3) cáp quang

**Đáp án: C**

**Giải thích:** Cáp đồng phù hợp đoạn ngắn cố định; cáp quang truyền ánh sáng nên hợp với vùng nhiễu điện từ; thiết bị di chuyển cần môi trường vô tuyến.

## Câu 40 (Lesson 05 – Thiết kế và tối ưu – độ khó 11)

Mạng 30 máy của một trung tâm đang dùng Hub và thường xuyên va chạm tín hiệu. Phương án nâng cấp nào loại bỏ được va chạm kiểu Ethernet chia sẻ?

- A. Thêm một Hub thứ hai nối với Hub hiện có
- B. Thay Hub bằng Access Point cho tất cả các máy
- C. Giữ Hub và đặt thêm một Router ở giữa mạng
- D. Thay Hub bằng Switch, dùng kết nối full-duplex

**Đáp án: D**

**Giải thích:** Mỗi cổng switch là một collision domain riêng; kết nối full-duplex hiện đại không phát sinh va chạm kiểu Ethernet chia sẻ.

## Câu 41 (Lesson 05 – Thiết kế và tối ưu – độ khó 11)

Văn phòng mới cần ba việc: nối 10 máy tính bằng dây, cấp Wi-Fi cho khách và kết nối ra Internet. Bộ thiết bị nào đáp ứng đủ ba việc với đúng vai trò của từng thiết bị?

- A. Switch nối dây, Access Point cấp Wi-Fi, Router ra Internet
- B. Hub nối dây, Hub cấp Wi-Fi, Switch ra Internet
- C. Router nối dây, Switch cấp Wi-Fi, Access Point ra Internet
- D. Access Point nối dây, Router cấp Wi-Fi, Hub ra Internet

**Đáp án: A**

**Giải thích:** Switch kết nối các thiết bị trong LAN, Access Point cung cấp kết nối Wi-Fi vào mạng, Router chuyển tiếp gói tin giữa mạng văn phòng và mạng bên ngoài.

## Câu 42 (Lesson 05 – Thiết kế và tối ưu – độ khó 11)

Khi đánh giá một switch cho phòng máy, kỹ sư đọc thấy thiết bị có bộ đệm (buffer) dung lượng lớn. Nhận định nào về bộ đệm là chính xác?

- A. Bộ đệm thay thế bảng MAC khi chuyển tiếp frame
- B. Bộ đệm giúp xử lý lưu lượng khi nghẽn cổng hoặc lệch tốc độ
- C. Bộ đệm bảo đảm mọi cổng luôn bật sẵn flow control
- D. Bộ đệm gộp mọi cổng vào chung một collision domain

**Đáp án: B**

**Giải thích:** Bộ đệm của switch giúp xử lý lưu lượng khi có chênh lệch tốc độ hoặc nghẽn cổng; điều đó không đồng nghĩa mọi cổng luôn có cơ chế flow control được bật.

## Câu 43 (Lesson 06 – Thiết kế và tối ưu – độ khó 11)

Một công ty có ba chi nhánh ở ba tỉnh và muốn nhân viên cả ba nơi dùng chung phần mềm kế toán đặt tại trụ sở. Mô hình kết nối nào mô tả đúng?

- A. Gộp ba chi nhánh thành một LAN duy nhất bằng một Hub
- B. Mỗi chi nhánh một WAN, nối với nhau bằng các LAN
- C. Mỗi chi nhánh một LAN, nối với nhau bằng kết nối WAN
- D. Mỗi chi nhánh một Internet riêng do công ty sở hữu

**Đáp án: C**

**Giải thích:** LAN phục vụ phạm vi giới hạn như một văn phòng; WAN liên kết các mạng ở phạm vi địa lý rộng, ở đây là ba LAN của ba chi nhánh.

## Câu 44 (Lesson 07 – Thiết kế và tối ưu – độ khó 11)

Ban giám đốc yêu cầu mọi truy cập web của nhân viên phải đi qua một điểm trung gian để áp chính sách cho phép, chặn và ghi nhật ký theo từng yêu cầu. Thành phần nào đáp ứng đúng yêu cầu này?

- A. NAT, vì NAT chuyển đổi địa chỉ IP giữa hai miền
- B. Switch, vì Switch chuyển frame theo bảng MAC
- C. DNS, vì DNS ánh xạ tên miền sang địa chỉ IP
- D. Proxy, vì Proxy nhận và chuyển tiếp yêu cầu theo chính sách

**Đáp án: D**

**Giải thích:** Proxy là thành phần trung gian nhận và chuyển tiếp yêu cầu theo một chính sách nhất định. NAT chỉ chuyển đổi địa chỉ; không nên đồng nhất Proxy với NAT.

## Câu 45 (Lesson 07 – Thiết kế và tối ưu – độ khó 11)

Trước khi mua thiết bị, một nhóm sinh viên muốn dựng thử sơ đồ gồm router, switch và máy tính để xem các thiết bị kết nối với nhau thế nào mà không cần phần cứng thật. Công cụ nào phù hợp?

- A. Cisco Packet Tracer
- B. Wireshark
- C. Angry IP Scanner
- D. Apache HTTP Server

**Đáp án: A**

**Giải thích:** Cisco Packet Tracer dùng để mô phỏng topology. Wireshark phân tích gói tin; Angry IP Scanner khảo sát địa chỉ trong phạm vi được phép.
