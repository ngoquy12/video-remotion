# Bài tập về nhà – Session 05: Hệ đếm và chuyển đổi cơ số

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: công ty du lịch Sao Biển có văn phòng Hà Nội (dải `192.168.10.x`, switch `SW-01`, router `R-01`) và chi nhánh Đà Nẵng (dải `192.168.20.x`, switch `SW-02`, router `R-02`). Minh là nhân viên hỗ trợ IT mới, chị Hạnh là quản trị hệ thống. Địa chỉ dùng trong các bài:

| Thiết bị | Địa chỉ IP | Địa chỉ MAC |
|---|---|---|
| `SRV-01` (Nginx, trang `tour.saobien.example`) | `192.168.10.10` | `AA:00:00:00:00:10` |
| `PC-01` | `192.168.10.21` | `AA:00:00:00:00:01` |
| `PRN-01` (máy in) | `192.168.10.50` | không dùng trong bài |
| `R-01`, cổng phía LAN Hà Nội | `192.168.10.1` | `AA:00:00:00:00:F1` |
| `R-02`, cổng phía LAN Đà Nẵng | `192.168.20.1` | `BB:00:00:00:00:F2` |
| `PC-DN-01` | `192.168.20.21` | `BB:00:00:00:00:21` |

Địa chỉ công cộng của văn phòng Hà Nội: `203.0.113.25`. Số liệu đèn, số đơn, lượt truy cập trong các bài là số liệu minh họa.

Quy ước viết: chỉ số cơ số đặt sau số (1011₂ là số hệ 2, 7B4₁₆ là số hệ 16); số không có chỉ số là số hệ 10. Dãy bit dài được tách nhóm 4 bit tính từ phải để dễ đọc. Mọi bài C, N làm bằng tay, ghi đủ các bước; được dùng `int()`, `bin()`, `hex()` của Python để tự kiểm tra sau khi đã làm xong, không thay cho các bước.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Đọc bảng đèn báo của PRN-01

Mức AI: AI-0.

Máy in `PRN-01` có hàng 8 đèn báo mã trạng thái: sáng là bit 1, tối là bit 0, đèn trái nhất có trọng số lớn nhất. Minh ghi lại 5 lần đọc (S là sáng, T là tối): (1) S T S S T T T S; (2) T T T S S S S T; (3) S S S S S S S S; (4) T S T T T T S S; (5) S T T T T T T T. Chị Hạnh cũng nhờ Minh phân tích số đơn tháng 10 là 4072.

Đầu vào: 5 lần đọc đèn và số 4072.
Đầu ra: (1) số 4072 viết dạng tổng các chữ số nhân lũy thừa của 10; (2) bảng 5 dòng; (3) hàng 8 đèn hiển thị được bao nhiêu mã khác nhau, giá trị nhỏ nhất và lớn nhất là bao nhiêu.

| Lần đọc | Dãy bit | Tổng lũy thừa của 2 | Giá trị thập phân |
|---|---|---|---|
| (1) | 1011 0001₂ | 2⁷ + ... | ... |

### C2. Đổi số ghế tour sang nhị phân bằng chia 2

Mức AI: AI-0.

Phần mềm quản lý xe của Sao Biển lưu số ghế đã bán của ba chuyến tour dưới dạng nhị phân. Hôm nay ba chuyến bán được 45, 118 và 203 ghế. Chị Hạnh yêu cầu Minh đổi cả ba số sang hệ 2 bằng cách chia 2 lấy dư: chia liên tiếp cho 2 tới khi thương bằng 0, ghi số dư của từng lần, rồi đọc các số dư theo thứ tự ngược lại (số dư cuối cùng là bit đầu tiên bên trái).

Đầu vào: ba số 45, 118, 203.
Đầu ra: (1) với mỗi số, bảng các lần chia (số bị chia, thương, số dư); (2) kết quả nhị phân của ba số; (3) tự kiểm tra một số bất kỳ bằng cách cộng lũy thừa của 2, ghi phép cộng.

| Lần chia | Số bị chia | Thương | Số dư |
|---|---|---|---|
| 1 | 45 | 22 | 1 |

### C3. Bảng 0-15 và các byte trong địa chỉ MAC

Mức AI: AI-0.

Minh thấy địa chỉ MAC của các thiết bị Sao Biển đều viết bằng hệ 16, mỗi cặp ký tự là một byte (8 bit). Để đổi nhanh, chị Hạnh yêu cầu Minh tự lập bảng 16 giá trị đầu tiên ở ba hệ, rồi dùng bảng đó đổi 5 byte lấy từ bảng địa chỉ chung: `AA` và `F1` của `R-01`, `BB` và `F2` của `R-02`, `21` của `PC-DN-01`.

Đầu vào: các giá trị 0 đến 15; 5 byte `AA`, `F1`, `BB`, `F2`, `21`.
Đầu ra: (1) bảng 16 dòng: hệ 10, hệ 16, hệ 2 (đủ 4 bit, theo trọng số 8-4-2-1); (2) bảng 5 dòng đổi từng byte sang hệ 2 (đủ 8 bit) và hệ 10.

| Byte (hệ 16) | Hệ 2 (8 bit) | Hệ 10 |
|---|---|---|
| `AA` | 1010 1010 | ... |

### C4. Bốn địa chỉ IPv4 trong tài liệu cấu hình mẫu

Mức AI: AI-0.

Chị Hạnh đưa Minh 4 địa chỉ IPv4 lấy từ tài liệu cấu hình mẫu để luyện đọc địa chỉ trước khi làm việc với mạng của Sao Biển: `10.15.25.123`, `10.0.0.213`, `192.168.100.200`, `172.16.15.127`. Mỗi địa chỉ IPv4 gồm 32 bit, chia thành 4 octet, mỗi octet 8 bit.

Đầu vào: 4 địa chỉ trên.
Đầu ra: (1) bảng 4 dòng, mỗi địa chỉ viết thành 32 bit, đủ 8 bit mỗi octet, các octet cách nhau bằng dấu chấm; (2) cho biết mỗi địa chỉ thuộc dải địa chỉ riêng nào trong ba dải của RFC 1918 (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) hay không thuộc dải nào.

| Địa chỉ | Dạng nhị phân 32 bit | Dải RFC 1918 |
|---|---|---|
| `10.15.25.123` | 00001010.00001111. ... | ... |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Đổi lượt truy cập bằng cách ướm số

Mức AI: AI-0.

Nhật ký Nginx trên `SRV-01` ghi số lượt truy cập trang `tour.saobien.example` trong ba ngày: 1300, 4821 và 13000. Chị Hạnh muốn Minh đổi ba số này sang hệ 2 bằng cách ướm số: ở mỗi bước lấy lũy thừa của 2 lớn nhất không vượt quá số đang xét, trừ đi, tiếp tục với phần còn lại tới khi bằng 0; mỗi lũy thừa dùng tối đa một lần. Sau đó đặt bit 1 vào các vị trí đã dùng, bit 0 vào mọi vị trí còn lại.

Đầu vào: ba số 1300, 4821, 13000; dãy lũy thừa của 2 từ 2⁰ = 1 tới 2¹⁶ = 65536.
Đầu ra: (1) với mỗi số, bảng các bước trừ; (2) danh sách vị trí có bit 1; (3) kết quả nhị phân tách nhóm 4 bit từ phải, kèm số bit của kết quả.

| Bước | Số đang xét | Lũy thừa lớn nhất không vượt quá | Còn lại |
|---|---|---|---|
| 1 | 1300 | 1024 = 2¹⁰ | 276 |

### N2. Mã đơn đặt tour viết bằng hệ 16

Mức AI: AI-0.

Hệ thống đặt tour ghi mã đơn bằng hệ 16 cho ngắn, nhưng sổ kế toán của Sao Biển dùng số thập phân. Minh nhận hai việc: (1) đổi ba mã đơn `2B7`, `1F4A`, `9C0D` sang hệ 10 bằng trọng số lũy thừa của 16 (16⁰ = 1, 16¹ = 16, 16² = 256, 16³ = 4096); (2) đổi hai số đơn 3000 và 45678 từ sổ kế toán sang hệ 16 bằng đường vòng: hệ 10 sang hệ 2 (ướm số), rồi nhóm 4 bit từ phải để ra hệ 16.

Đầu vào: ba mã hệ 16 và hai số hệ 10 ở trên.
Đầu ra: (1) bảng 3 dòng ghi phép tính theo trọng số và kết quả; (2) với mỗi số 3000 và 45678: các bước ướm số, dãy bit, cách nhóm 4 bit, kết quả hệ 16.

| Mã đơn | Phép tính theo trọng số | Hệ 10 |
|---|---|---|
| `2B7` | 2·256 + 11·16 + 7·1 | ... |

### N3. Đọc và kiểm tra địa chỉ của Sao Biển ở dạng nhị phân

Mức AI: AI-0.

Chị Hạnh đang soạn tài liệu bàn giao mạng và nhờ Minh làm ba việc. (1) Viết 3 địa chỉ `192.168.10.21`, `192.168.20.1`, `192.168.10.50` thành 32 bit. (2) Một bản ghi chép cũ chỉ còn hai địa chỉ ở dạng nhị phân: `11000000.10101000.00010100.00010101` và `11000000.10101000.00001010.00001010`; đổi về dạng thập phân và cho biết đó là thiết bị nào trong bảng địa chỉ chung. (3) Một nhân viên khai báo máy mới với địa chỉ `192.168.10.260`.

Đầu vào: 3 địa chỉ thập phân, 2 địa chỉ nhị phân, địa chỉ `192.168.10.260`.
Đầu ra: (1) bảng 3 dòng; (2) bảng 2 dòng gồm địa chỉ thập phân và tên thiết bị; (3) địa chỉ ở việc (3) có hợp lệ không, giải thích bằng số bit của octet thứ tư (không quá 3 câu).

| Địa chỉ | Octet 1 | Octet 2 | Octet 3 | Octet 4 |
|---|---|---|---|---|
| `192.168.10.21` | 11000000 | ... | ... | ... |

### N4. Địa chỉ nào là địa chỉ riêng

Mức AI: AI-0.

Minh xem bảng kết nối gần đây của `R-01` và chép ra 8 địa chỉ: `172.31.200.5`, `172.32.0.1`, `172.15.255.1`, `10.200.3.4`, `192.169.10.21`, `8.8.8.8`, `1.1.1.1`, `203.0.113.25`. Chị Hạnh nhắc: ký hiệu `/12` trong `172.16.0.0/12` nghĩa là 12 bit đầu của địa chỉ cố định, các bit còn lại thay đổi tự do.

Đầu vào: 8 địa chỉ và ba dải RFC 1918.
Đầu ra: (1) bảng 8 dòng ghi dải RFC 1918 chứa địa chỉ, hoặc "không thuộc", kèm ghi chú (địa chỉ nào là DNS công cộng của ai, địa chỉ nào là địa chỉ công cộng của văn phòng); (2) viết octet thứ hai của `172.15`, `172.16`, `172.31`, `172.32` ở dạng 8 bit, chỉ ra 4 bit đầu nào được cố định, từ đó nêu địa chỉ đầu và địa chỉ cuối của dải `172.16.0.0/12`.

| Địa chỉ | Dải RFC 1918 | Ghi chú |
|---|---|---|
| `172.31.200.5` | ... | ... |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện lời giải đổi cơ số do AI sinh

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Minh nhờ một trợ lý AI giải nhanh 5 phép đổi cho tài liệu bàn giao và nhận lời giải sau:

```text
(a) Số đơn 5130 sang hệ 2: 5130 = 4096 + 1024 + 8 + 2, bit 1 ở các vị trí 12, 10, 3, 1, nên 5130 = 1 0100 1010 (hệ 2).
(b) Chuỗi 18 bit 110110100111100101 sang hệ 16: nhóm 4 bit 1101 1010 0111 1001 01, được D A 7 9 1, kết quả DA791.
(c) Mã 7B4 (hệ 16) sang hệ 10: 7·256 + 12·16 + 4 = 1988.
(d) Số 300 sang hệ 16: 300 = 256 + 32 + 8 + 4 = 1 0010 1100 (hệ 2), nhóm 4 bit từ phải được 1 2 C, kết quả 12C.
(e) Dãy 10 đèn 10 0000 0011 (hệ 2) sang hệ 10: đèn đầu tiên ứng với 2 mũ 10, nên giá trị là 1024 + 2 + 1 = 1027.
Tất cả kết quả trên đã được kiểm tra và chính xác.
```

Đầu vào: lời giải trên.
Đầu ra: (1) với mỗi dòng, tính lại bằng tay và chỉ ra chỗ sai (nếu có), kèm bằng chứng: phép tính lại của bạn và kết quả lệnh Python `int()`, `bin()` hoặc `hex()` bạn tự chạy; (2) lời giải đã sửa; (3) bảng nhật ký.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lỗi và lý do | Bằng chứng |
|---|---|---|---|

### P2. Chia 2 hay ướm số: cách nào ít bước hơn

Mức AI: AI-0.

Minh quen chia 2 lấy dư, còn chị Hạnh hay dùng ướm số. Hai người thống nhất cách đếm bước: với chia 2, mỗi phép chia là một bước (dừng khi thương bằng 0); với ướm số, mỗi lần chọn một lũy thừa của 2 rồi trừ là một bước (dừng khi còn lại 0). Họ thử với ba số lượt truy cập: 4100, 255, 1000.

Đầu vào: ba số 4100, 255, 1000.
Đầu ra: (1) đổi mỗi số bằng cả hai cách, ghi đủ các bước; (2) bảng so sánh số bước; (3) không cần làm đủ các bước, dự đoán số bước của hai cách cho 65536 và 65535 và giải thích; (4) kết luận trong 3 câu: số bước của mỗi cách phụ thuộc vào đặc điểm nào của dãy bit kết quả, khi nào nên chọn cách nào.

| Số | Kết quả hệ 2 | Số bước chia 2 | Số bước ướm số |
|---|---|---|---|
| 4100 | ... | ... | ... |

### P3. Vì sao MAC viết hệ 16, IPv4 viết hệ 10

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; số liệu và lập luận tự làm).

Minh thắc mắc: cùng là dãy bit, sao MAC `AA:00:00:00:00:F1` của `R-01` viết bằng hệ 16, còn `192.168.10.21` của `PC-01` viết bằng 4 số thập phân. Chị Hạnh kể thêm cách đổi hệ 10 sang hệ 16 "đi đường vòng" qua hệ 2, như chuyến bay quá cảnh: đường dài hơn nhưng tới sớm hơn.

Đầu vào: hai địa chỉ trên; bảng 0-15 ở ba hệ.
Đầu ra: (1) bảng số ký tự khi viết MAC ở hệ 2 và hệ 16 (không tính dấu phân cách), và IPv4 ở dạng thập phân có dấu chấm và dạng 32 bit có dấu chấm; (2) 4 câu giải thích vì sao 1 chữ số hệ 16 ứng với đúng 4 bit, điều đó giúp gì khi đọc MAC; (3) đổi 3000 sang hệ 16 bằng chia 16 lấy dư và bằng đường vòng qua hệ 2, nêu ưu, nhược của mỗi đường trong 3 câu.

### P4. Chạy lại nslookup và đọc kết quả

Mức AI: AI-1.

Ngày 2026-11-13, lệnh `nslookup 8.8.8.8 1.1.1.1` chạy trên Windows 11 trả về `Server: one.one.one.one`, `Address: 1.1.1.1`, `Name: dns.google`, `Address: 8.8.8.8`. Một đồng nghiệp đề nghị: "Đặt luôn địa chỉ `8.8.8.8` cho `SRV-01` cho dễ nhớ, đằng nào cũng là mạng nội bộ."

Đầu vào: máy tính của bạn có kết nối Internet; kết quả ngày 2026-11-13 ở trên.
Đầu ra: (1) chép nguyên kết quả `nslookup 8.8.8.8 1.1.1.1` và `nslookup 1.1.1.1 1.1.1.1` khi bạn chạy, ghi ngày giờ; (2) giải thích từng dòng của kết quả thứ nhất; (3) viết `8.8.8.8` và `1.1.1.1` ở dạng 32 bit, cho biết hai địa chỉ có thuộc dải RFC 1918 không; (4) phản biện đề nghị của đồng nghiệp trong 3-4 câu, đề xuất địa chỉ đúng cho `SRV-01`.

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Thiết kế bảng đèn trạng thái cho tủ rack

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; thiết kế và lý do tự làm).

Chị Hạnh muốn gắn một hàng đèn ở cửa tủ rack Hà Nội để ai đi qua cũng biết tình trạng của `SRV-01`, `SW-01`, `R-01`. Mỗi tổ hợp đèn sáng, tối ứng với một mã trạng thái. Cần ít đèn nhất có thể nhưng phải phân biệt được mọi trạng thái bạn đưa ra.

Đầu vào: ba thiết bị trên và các sự cố đã học (mất điện switch, Nginx dừng, mất kết nối Internet...).
Đầu ra: (1) danh sách tối thiểu 6 trạng thái cần báo, có trạng thái "bình thường"; (2) số đèn cần dùng, giải thích bằng lũy thừa của 2; (3) bảng mã: trạng thái, dãy bit, giá trị thập phân, việc cần làm; (4) thử bảng với 2 lần đọc đèn tự đặt.

Tiêu chí: trạng thái sát thực tế Sao Biển; số đèn tối thiểu và lập luận đúng; bảng mã không trùng, đổi đúng; người không chuyên đọc được.

### S2. Phiếu hướng dẫn đổi cơ số một trang

Mức AI: AI-1.

Bộ phận hỗ trợ của Sao Biển sắp nhận thêm hai nhân viên mới. Chị Hạnh giao Minh soạn một phiếu một trang để họ đổi đúng số giữa hệ 10, hệ 2, hệ 16 khi đọc địa chỉ IP, địa chỉ MAC, đèn báo.

Đầu vào: các cách đổi đã học (cộng lũy thừa, chia 2 lấy dư, ướm số, nhóm 4 bit từ phải, trọng số lũy thừa của 16).
Đầu ra: phiếu dạng bảng, mỗi dòng gồm: hướng đổi, cách làm từng bước, một ví dụ dùng số của Sao Biển do bạn tự chọn (không dùng số đã có trong các bài khác), lỗi hay gặp, cách tự kiểm tra bằng Python. Tối thiểu 5 dòng. Thêm phần "chọn cách nào" khi đổi hệ 10 sang hệ 2.

Tiêu chí: đủ các hướng đổi và đúng thứ tự bước; ví dụ đúng, có lệnh Python kiểm tra; lỗi hay gặp sát thực tế; người mới làm theo được.

### S3. Bảng địa chỉ cho chi nhánh Hải Phòng

Mức AI: AI-1.

Sao Biển mở chi nhánh Hải Phòng gồm 5 máy tính, 1 máy in, 1 router, 1 access point. Chị Hạnh giao Minh chọn địa chỉ IPv4 riêng cho chi nhánh, không trùng dải của Hà Nội (`192.168.10.x`) và Đà Nẵng (`192.168.20.x`).

Đầu vào: ba dải RFC 1918 và quy ước đặt tên thiết bị của Sao Biển.
Đầu ra: (1) dải bạn chọn và 3 lý do (thuộc RFC 1918, không trùng, dễ nhận biết); (2) bảng thiết bị: tên, địa chỉ, octet thứ ba và thứ tư viết ở dạng 8 bit; (3) 3 câu giải thích vì sao không dùng một địa chỉ công cộng như `8.8.8.8` hay `1.1.1.1` cho thiết bị trong chi nhánh.

Không dùng subnet mask hay chia mạng con trong bài này.

Tiêu chí: dải chọn đúng RFC 1918 và không trùng; đặt tên thiết bị nhất quán với Sao Biển; mọi octet đổi đúng 8 bit; lập luận dùng đúng khái niệm đã học.

### S4. Bộ thẻ luyện tập cho nhân viên mới

Mức AI: AI-1.

Chị Hạnh muốn mỗi sáng thứ hai nhân viên hỗ trợ làm nhanh vài thẻ luyện tập, mỗi thẻ một câu hỏi ngắn trong bối cảnh Sao Biển, mặt sau là đáp án.

Đầu vào: nội dung bốn lesson của Session 05.
Đầu ra: bộ 8 thẻ, 2 thẻ cho mỗi lesson (hệ 2 và cộng lũy thừa; chia 2 và ướm số; hệ 16; địa chỉ IPv4 và RFC 1918). Mỗi thẻ gồm: câu hỏi dùng số liệu của Sao Biển do bạn tự đặt, đáp án có các bước, lệnh Python bạn đã chạy để kiểm tra đáp án (`int()`, `bin()`, `hex()`, `format()`, hoặc module `ipaddress`) kèm kết quả.

Tiêu chí: phủ đủ bốn lesson; số liệu mới, sát bối cảnh; đáp án đúng và có lệnh kiểm tra thật; câu hỏi rõ, làm trong 2-3 phút.
