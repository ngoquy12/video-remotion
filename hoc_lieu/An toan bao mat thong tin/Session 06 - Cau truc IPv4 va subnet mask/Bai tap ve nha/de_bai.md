# Bài tập về nhà – Session 06: Cấu trúc IPv4 và Subnet Mask

Ngân hàng 16 bài, 4 mức. Đề giao mặc định 6 bài: 2 Cơ bản, 2 Nâng cao, 1 Phân tích, 1 Sáng tạo; giảng viên chọn bài cụ thể.

Bối cảnh chung: công ty du lịch Sao Biển có văn phòng Hà Nội (mạng `192.168.10.0/24`, switch `SW-01`, router `R-01`) và chi nhánh Đà Nẵng (mạng `192.168.20.0/24`, switch `SW-02`, router `R-02`). Minh là nhân viên hỗ trợ IT mới, chị Hạnh là quản trị hệ thống, chị Lan là nhân viên kinh doanh. Địa chỉ dùng trong các bài:

| Thiết bị | Địa chỉ IP | Subnet mask |
|---|---|---|
| `R-01`, cổng phía LAN Hà Nội | `192.168.10.1` | `255.255.255.0` |
| `SRV-01` (Nginx, trang `tour.saobien.example`) | `192.168.10.10` | `255.255.255.0` |
| `PC-01` | `192.168.10.21` | `255.255.255.0` |
| `PRN-01` (máy in) | `192.168.10.50` | `255.255.255.0` |
| `R-02`, cổng phía LAN Đà Nẵng | `192.168.20.1` | `255.255.255.0` |
| `PC-DN-01` | `192.168.20.21` | `255.255.255.0` |

Số máy của từng phòng ban trong các bài là số liệu dự kiến khi công ty mở rộng, dùng để luyện tính.

Quy ước viết: địa chỉ và mask ở dạng nhị phân viết đủ 8 bit mỗi octet, các octet cách nhau bằng dấu chấm, có thể tách nhóm 4 bit cho dễ đọc (1100 0000). Khi cần chỉ ranh giới giữa phần mạng và phần host, đặt dấu `|` tại ranh giới. Lũy thừa viết dạng `2^10`. "Số host tối đa" là số địa chỉ gán được cho thiết bị, đã trừ địa chỉ mạng và địa chỉ broadcast.

Mọi bài Cơ bản, Nâng cao làm bằng tay, ghi đủ các bước (đổi nhị phân, phép AND, cộng trừ 1). Sau khi làm xong được dùng module `ipaddress` của Python để tự kiểm tra (ví dụ `ipaddress.ip_interface('192.168.10.21/24').network`), không thay cho các bước.

Cách nộp: một tệp `.md` hoặc `.docx` cho mỗi bài, điền theo đúng bảng mẫu của bài. Môn không lập trình nên không có khung mã; bài Cơ bản và Nâng cao chấm theo đáp án, bài Phân tích và Sáng tạo chấm theo tiêu chí.

---

## Mức Cơ bản (Bắt buộc khi được giao)

### C1. Số host tối đa của các phương án dải mạng

Mức AI: AI-0.

Sao Biển đang cân nhắc kích thước cho các mạng mới: mạng camera, mạng Wi-Fi khách, mạng của chi nhánh lớn, mạng thử nghiệm. Chị Hạnh đưa Minh 6 prefix length cần đánh giá: `/26`, `/29`, `/21`, `/23`, `/17` và `/24` (prefix của LAN Hà Nội hiện tại). Với mỗi prefix n, phần mạng gồm n bit đầu, phần host gồm 32 - n bit còn lại. Minh cần lập bảng để chị Hạnh so sánh nhanh các phương án.

Đầu vào: 6 prefix length trên.
Đầu ra: (1) bảng 6 dòng; (2) xếp 6 prefix theo thứ tự mạng từ nhỏ đến lớn (theo số host tối đa); (3) giải thích trong 2 câu vì sao phải trừ 2 khi tính số host tối đa.

| Prefix | Số bit host | Tổng số địa chỉ | Công thức số host tối đa | Số host tối đa |
|---|---|---|---|---|
| `/26` | 32 - 26 = 6 | 2^6 = ... | 2^6 - 2 | ... |

### C2. Đổi qua lại prefix length và subnet mask

Mức AI: AI-0.

Khi cấu hình máy tính, Windows hỏi subnet mask ở dạng thập phân, còn tài liệu thiết kế của chị Hạnh ghi prefix length. Minh cần đổi được cả hai chiều. Việc 1: đổi 6 prefix `/24`, `/26`, `/22`, `/28`, `/30`, `/21` sang subnet mask. Việc 2: một bảng kê cũ ghi 5 subnet mask: `255.255.255.224`, `255.255.240.0`, `255.255.255.248`, `255.255.255.160`, `255.0.255.0`. Chị Hạnh nhắc: subnet mask hợp lệ phải là một dãy bit 1 liên tục rồi đến một dãy bit 0 liên tục.

Đầu vào: 6 prefix và 5 subnet mask trên.
Đầu ra: (1) bảng 6 dòng prefix sang mask (dạng nhị phân 32 bit và dạng thập phân); (2) bảng 5 dòng mask sang prefix: dạng nhị phân, hợp lệ hay không, prefix nếu hợp lệ, lý do nếu không hợp lệ.

| Prefix | Mask dạng nhị phân | Mask dạng thập phân |
|---|---|---|
| `/24` | 11111111.11111111.11111111.00000000 | 255.255.255.0 |

### C3. Tách phần mạng và phần host

Mức AI: AI-0.

Minh đang soạn trang ghi chú về cấu trúc địa chỉ IPv4 cho bộ phận hỗ trợ: địa chỉ gồm 32 bit, chia thành 4 octet, prefix length cho biết bao nhiêu bit đầu là phần mạng. Chị Hạnh chọn 5 địa chỉ để làm ví dụ: hai địa chỉ thật của Sao Biển `192.168.10.21/24` (`PC-01`), `192.168.20.21/24` (`PC-DN-01`), và ba địa chỉ từ tài liệu luyện tập `172.16.15.127/20`, `10.15.25.123/12`, `192.168.100.200/27`. Ba địa chỉ sau có ranh giới phần mạng nằm giữa một octet.

Đầu vào: 5 địa chỉ có prefix ở trên.
Đầu ra: bảng 5 dòng: địa chỉ viết 32 bit có dấu `|` tại ranh giới phần mạng và phần host, số bit phần mạng, số bit phần host, số host tối đa của mạng chứa địa chỉ.

| Địa chỉ | 32 bit, có dấu \| tại ranh giới | Bit mạng | Bit host | Số host tối đa |
|---|---|---|---|---|
| `192.168.10.21/24` | 11000000.10101000.00001010.\|00010101 | 24 | ... | ... |

### C4. Phép AND: máy nào cùng mạng gốc với PC-01

Mức AI: AI-0.

Chị Lan mang laptop cá nhân tới văn phòng Hà Nội, laptop đang giữ địa chỉ tĩnh cũ `192.168.11.21/24`. Chị Hạnh nhờ Minh dùng phép AND (x AND 1 = x, x AND 0 = 0) giữa địa chỉ và subnet mask để tìm mạng gốc của 5 thiết bị: `R-01`, `SRV-01`, `PRN-01`, `PC-DN-01` và laptop của chị Lan, rồi so với mạng gốc của `PC-01`. Máy cùng mạng gốc với `PC-01` là máy cùng LAN với `PC-01`. Cuối cùng, Minh tính địa chỉ khả dụng đầu tiên và cuối cùng của mạng Hà Nội và mạng Đà Nẵng.

Đầu vào: bảng địa chỉ chung; laptop `192.168.11.21/24`.
Đầu ra: (1) phép AND đủ 32 bit cho `PC-01`; (2) bảng 5 dòng; (3) địa chỉ khả dụng đầu tiên (mạng gốc + 1) và cuối cùng (broadcast - 1) của `192.168.10.0/24` và `192.168.20.0/24`, ghi phép cộng, trừ ở octet thứ tư dạng nhị phân.

| Thiết bị | Octet 3 AND mask | Octet 4 AND mask | Mạng gốc | Cùng LAN với PC-01? |
|---|---|---|---|---|
| `R-01` | 00001010 AND 11111111 = 00001010 | ... | ... | ... |

---

## Mức Nâng cao (Bắt buộc khi được giao)

### N1. Quy trình 4 bước cho ba địa chỉ

Mức AI: AI-0.

Trước khi áp dụng cho mạng của Sao Biển, chị Hạnh giao Minh luyện quy trình 4 bước trên ba địa chỉ máy tính lấy từ tài liệu cấu hình mẫu của nhà cung cấp thiết bị: `192.168.27.200/21`, `10.10.37.5/20`, `172.16.45.130/26`. Bốn bước: (1) đọc prefix length, suy ra subnet mask; (2) AND địa chỉ với mask để ra mạng gốc; (3) tính số host tối đa; (4) tìm địa chỉ khả dụng đầu tiên và cuối cùng. Ở cả ba địa chỉ, ranh giới phần mạng nằm giữa một octet, nên octet đó phải đổi sang nhị phân.

Đầu vào: ba địa chỉ trên.
Đầu ra: (1) với mỗi địa chỉ, phép AND ở octet chứa ranh giới (dạng nhị phân) và cách ra địa chỉ khả dụng cuối cùng (phần host toàn 1 rồi trừ 1); (2) bảng tổng hợp 3 dòng.

| Địa chỉ | Prefix | Mask | Mạng gốc | Số host tối đa | Khả dụng đầu tiên | Khả dụng cuối cùng |
|---|---|---|---|---|---|---|
| `192.168.27.200/21` | 21 | ... | ... | ... | ... | ... |

### N2. Chia LAN Hà Nội thành bốn mạng con bằng nhau

Mức AI: AI-0.

Văn phòng Hà Nội dự kiến mở rộng thành bốn nhóm máy: Kinh doanh 40 máy, Điều hành tour 30 máy, Kế toán 15 máy, Wi-Fi khách 55 thiết bị. Chị Hạnh muốn tách mỗi nhóm thành một mạng riêng để broadcast của nhóm này không tới nhóm kia, bằng cách chia `192.168.10.0/24` thành 4 mạng con bằng nhau. Thứ tự cấp: mạng con thứ nhất cho Kinh doanh, thứ hai cho Điều hành tour, thứ ba cho Kế toán, thứ tư cho Wi-Fi khách. Bài này chỉ chia các mạng con cùng kích thước.

Đầu vào: mạng `192.168.10.0/24`, 4 nhóm và số máy của từng nhóm.
Đầu ra: (1) số bit phải mượn, prefix mới, mask mới, giải thích bằng 2^k; (2) bảng 4 dòng; (3) bốn địa chỉ hiện có `192.168.10.1`, `192.168.10.10`, `192.168.10.21`, `192.168.10.50` rơi vào mạng con nào.

| Nhóm | Mạng con | Khả dụng đầu tiên | Khả dụng cuối cùng | Broadcast | Số host tối đa | Đủ cho nhóm? |
|---|---|---|---|---|---|---|
| Kinh doanh | `192.168.10.0/...` | ... | ... | ... | ... | ... |

### N3. Địa chỉ mạng, địa chỉ host hay broadcast

Mức AI: AI-0.

Trước khi gán địa chỉ tĩnh cho thiết bị mới, nhân viên hỗ trợ của Sao Biển phải kiểm tra địa chỉ đó có gán được không: địa chỉ mạng (phần host toàn 0) và địa chỉ broadcast (phần host toàn 1) không gán cho thiết bị. Chị Hạnh soạn 10 câu kiểm tra nhanh, mỗi câu là một địa chỉ kèm prefix của mạng chứa nó: `192.168.45.0/22`, `192.168.47.255/22`, `192.168.44.0/22`, `192.168.45.255/22`, `192.168.10.64/26`, `192.168.10.127/26`, `192.168.10.191/27`, `192.168.10.96/25`, `10.10.40.0/21`, `172.16.31.255/20`. Nhiều người thấy octet cuối là 0 hoặc 255 thì kết luận ngay; Minh phải xét đúng phần host.

Đầu vào: 10 địa chỉ trên.
Đầu ra: bảng 10 dòng; với hai dòng `192.168.45.0/22` và `192.168.45.255/22`, thêm 2 câu giải thích vì sao kết luận không chỉ dựa vào octet cuối.

| Địa chỉ | Phần host (dạng bit) | Mạng gốc | Broadcast của mạng | Loại (mạng / host / broadcast) | Gán cho thiết bị được không |
|---|---|---|---|---|---|
| `192.168.45.0/22` | ... | ... | ... | ... | ... |

### N4. Chọn kích thước mạng để không lãng phí địa chỉ

Mức AI: AI-0.

Tài nguyên địa chỉ IPv4 là hữu hạn, nên chị Hạnh không muốn nhóm nào cũng nhận một mạng `/24`. Ba nhóm cần mạng riêng: Điều hành tour Hà Nội 100 máy, Kinh doanh Đà Nẵng 28 máy, hệ thống camera 9 thiết bị. Với mỗi nhóm, Minh xét 5 kích thước `/24`, `/25`, `/26`, `/27`, `/28`: kích thước nào đủ chỗ, thừa bao nhiêu địa chỉ host, rồi chọn kích thước đủ chỗ mà thừa ít nhất. Bài này chỉ chọn kích thước cho từng nhóm riêng lẻ, chưa cấp dải địa chỉ cụ thể trong một khối chung.

Đầu vào: số máy của 3 nhóm; 5 kích thước mạng.
Đầu ra: (1) bảng 3 dòng (3 nhóm), 5 cột kích thước, mỗi ô ghi số host thừa hoặc "không đủ"; (2) kích thước chọn cho mỗi nhóm; (3) 2-3 câu giải thích vì sao cấp `/24` cho hệ thống camera là lãng phí.

| Nhóm | Số máy | `/24` (254) | `/25` (126) | `/26` (62) | `/27` (30) | `/28` (14) | Chọn |
|---|---|---|---|---|---|---|---|
| Điều hành tour | 100 | thừa ... | ... | ... | ... | ... | ... |

---

## Mức Phân tích (Nâng cao, tùy chọn)

### P1. Phản biện lời giải tính địa chỉ do AI sinh

Mức AI: AI-2 (được dùng AI để hỏi lại, phải ghi nhật ký).

Mùa cao điểm, Sao Biển thuê thêm một văn phòng tạm; tòa nhà cấp cho công ty dải `172.16.148.0/22`, laptop của Minh nhận địa chỉ `172.16.150.77/22`. Minh nhờ một trợ lý AI tính nhanh và nhận lời giải sau:

```text
(a) Prefix length 22: phần mạng 22 bit, phần host 32 - 22 = 10 bit.
(b) Subnet mask: có 22 bit 1, viết dạng thập phân là 255.255.255.252.
(c) Mạng gốc: 22 bit mạng nằm trong ba octet đầu nên giữ nguyên 172.16.150; octet thứ tư 77 AND 0 = 0. Mạng gốc là 172.16.150.0/22.
(d) Số host tối đa: phần host 10 bit nên có 2^10 = 1024 host.
(e) Dải khả dụng: đầu tiên 172.16.148.1, cuối cùng 172.16.151.255.
(f) Broadcast: 172.16.151.255.
Tất cả kết quả trên đã được kiểm tra bằng công cụ và chính xác.
```

Đầu vào: lời giải trên.
Đầu ra: (1) với mỗi dòng, tự tính lại bằng tay, chỉ ra chỗ sai (nếu có) và gọi tên loại lỗi, kèm bằng chứng: phép tính nhị phân và kết quả lệnh `ipaddress` bạn tự chạy; (2) lời giải đã sửa; (3) bảng nhật ký.

| Dòng | Quyết định (giữ / sửa / loại bỏ) | Lỗi và lý do | Bằng chứng |
|---|---|---|---|

### P2. Chia đôi mạng Đà Nẵng: được gì, mất gì

Mức AI: AI-0.

Chi nhánh Đà Nẵng đang dùng `192.168.20.0/24`. Một đồng nghiệp đề nghị chia đôi thành hai mạng `/25` (nửa đầu cho nhân viên, nửa sau cho khách) và nói: "Chia đôi thì mỗi nửa vẫn có 127 host, không mất gì." Hiện mạng Đà Nẵng có 4 thiết bị: `R-02` (`192.168.20.1`), `PC-DN-01` (`192.168.20.21`), máy chấm công `CC-DN-01` (`192.168.20.127`), máy in `PRN-DN-01` (`192.168.20.150`).

Đầu vào: mạng `192.168.20.0/24` và 4 thiết bị trên.
Đầu ra: (1) bảng so sánh trước và sau khi chia: số mạng, mask, mạng gốc, broadcast, số host tối đa mỗi mạng, tổng số địa chỉ khả dụng; (2) mỗi thiết bị thuộc mạng con nào, địa chỉ còn gán được không; (3) `PC-DN-01` và `PRN-DN-01` còn cùng LAN không, giải thích bằng phép AND; (4) phản biện câu nói của đồng nghiệp trong 3-4 câu.

| Thiết bị | Địa chỉ | Thuộc mạng con | Loại địa chỉ sau khi chia | Phải đổi địa chỉ? |
|---|---|---|---|---|
| `R-02` | `192.168.20.1` | ... | ... | ... |

### P3. PC-07 bị đặt nhầm subnet mask

Mức AI: AI-0.

Chị Lan báo máy `PC-07` in ra `PRN-01` lúc được lúc không, trong khi các máy khác vẫn in bình thường. Minh kiểm tra thì thấy `PC-07` có địa chỉ `192.168.10.27` nhưng subnet mask bị gõ nhầm thành `255.255.255.224`; mọi thiết bị khác ở Hà Nội dùng `255.255.255.0`. Nhắc lại: máy gửi thẳng tới đích cùng mạng gốc, gửi qua default gateway (`R-01`) khi đích ở mạng gốc khác. Chị Hạnh muốn Minh phân tích bằng phép AND trước khi sửa.

Đầu vào: `PC-07` `192.168.10.27/255.255.255.224`; bảng địa chỉ chung; thêm `PC-12` là `192.168.10.32/24`.
Đầu ra: (1) mạng gốc, dải khả dụng, broadcast theo cách nhìn của `PC-07`; (2) bảng 5 dòng; (3) giải thích vì sao `PRN-01` coi `PC-07` cùng mạng nhưng `PC-07` lại coi `PRN-01` khác mạng; (4) cách sửa và 2 câu về quy tắc mask trong một LAN.

| Thiết bị | Địa chỉ | Mạng gốc theo mask của PC-07 | Cùng mạng với PC-07 (theo PC-07)? | Cùng mạng với PC-07 (theo /24)? |
|---|---|---|---|---|
| `R-01` | `192.168.10.1` | ... | ... | ... |

### P4. Đọc ipconfig và phân tích mạng của chính bạn

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; số liệu và phép tính tự làm).

Kết quả `ipconfig` minh họa trên `PC-01` (dựng theo bảng địa chỉ, không chép từ máy thật) có ba dòng: `IPv4 Address: 192.168.10.21`, `Subnet Mask: 255.255.255.0`, `Default Gateway: 192.168.10.1`. Chị Hạnh muốn Minh tập đọc kết quả này rồi làm lại trên một máy thật, vì nhiều mạng ở trường học, quán cà phê không dùng `/24`.

Đầu vào: kết quả minh họa trên; máy tính của bạn (Windows: `ipconfig`; macOS hoặc Linux: `ifconfig` hoặc `ip addr`).
Đầu ra: (1) với kết quả minh họa: prefix, mạng gốc, số host tối đa, dải khả dụng, broadcast, và Default Gateway có nằm trong dải khả dụng không; (2) chạy lệnh trên máy bạn, ghi ngày giờ, loại mạng (nhà, trường, quán...), chỉ chép địa chỉ IPv4, subnet mask, Default Gateway (không chép MAC); (3) tính tay đủ các giá trị như câu 1 cho máy bạn, kiểm lại bằng `ipaddress`, chép lệnh và kết quả; (4) 3 câu so sánh mạng của bạn với LAN Hà Nội.

---

## Mức Sáng tạo (Nâng cao, tùy chọn)

### S1. Phiếu hướng dẫn kiểm tra hai máy có cùng mạng gốc

Mức AI: AI-1 (được nhờ AI giải thích khái niệm; thiết kế và ví dụ tự làm).

Bộ phận hỗ trợ của Sao Biển thường nhận câu hỏi kiểu "máy tôi và máy in có cùng mạng không, sao không in được". Chị Hạnh giao Minh soạn một phiếu một trang để nhân viên mới tự kiểm tra hai thiết bị có cùng mạng gốc hay không bằng phép AND, kể cả khi ranh giới phần mạng nằm giữa một octet.

Đầu vào: phép AND, subnet mask, prefix length, các địa chỉ của Sao Biển.
Đầu ra: (1) các bước kiểm tra đánh số, mỗi bước một câu; (2) bảng tra nhanh giá trị octet của mask (0, 128, 192, 224, 240, 248, 252, 254, 255) và số bit 1 tương ứng; (3) 3 tình huống tự đặt trong bối cảnh Sao Biển (ít nhất một tình huống có ranh giới giữa octet, một tình huống hai máy khác mạng gốc), có lời giải theo đúng các bước và lệnh `ipaddress` kiểm tra kèm kết quả; (4) 3 lỗi hay gặp.

Tiêu chí: các bước đúng và đủ; bảng tra đúng; tình huống sát thực tế, lời giải đúng và có lệnh kiểm tra thật; người mới làm theo được.

### S2. Chia mạng cho chi nhánh Hải Phòng

Mức AI: AI-1.

Sao Biển mở chi nhánh Hải Phòng và được cấp mạng `192.168.30.0/24`. Chi nhánh có các nhóm: nhân viên 20 máy, Wi-Fi khách 40 thiết bị, camera 10 thiết bị, thiết bị mạng và máy chủ 5 thiết bị. Chị Hạnh muốn mỗi nhóm một mạng con, các mạng con cùng kích thước (không dùng VLSM, sẽ học ở Session 07), có dư cho tăng trưởng.

Đầu vào: mạng `192.168.30.0/24`; 4 nhóm và số thiết bị.
Đầu ra: (1) số bit mượn, số mạng con, prefix và mask, lập luận bằng 2^k và 2^h - 2; (2) bảng mạng con: nhóm, mạng con, khả dụng đầu tiên và cuối cùng, broadcast, số host tối đa, số host thừa, địa chỉ đặt cho router của nhóm; (3) 3 câu về mức dự phòng tăng trưởng của từng nhóm; (4) lệnh `ipaddress` kiểm tra bảng kèm kết quả.

Tiêu chí: số bit mượn và prefix đúng, lập luận rõ; bảng đúng toàn bộ; dự phòng hợp lý theo số liệu; có kiểm tra bằng `ipaddress` thật.

### S3. Quy ước dải địa chỉ trong LAN Hà Nội

Mức AI: AI-1.

LAN Hà Nội `192.168.10.0/24` hiện gán địa chỉ tĩnh tùy hứng. Chị Hạnh muốn có bảng quy ước: mỗi loại thiết bị (router, máy chủ, máy tính nhân viên, máy in, access point, thiết bị khách, dự phòng) dùng một đoạn địa chỉ liên tục trong cùng mạng `/24`, không chia mạng con. Quy ước phải giữ nguyên địa chỉ hiện có của `R-01`, `SRV-01`, `PC-01`, `PRN-01` và đủ chỗ cho 12 máy tính hiện tại cộng tăng trưởng.

Đầu vào: mạng `192.168.10.0/24`; bảng địa chỉ chung; 12 máy `PC-01` đến `PC-12`.
Đầu ra: (1) bảng quy ước: loại thiết bị, đoạn địa chỉ (đầu – cuối), số địa chỉ, ví dụ một thiết bị; (2) hai địa chỉ không đưa vào đoạn nào và lý do; (3) 3 câu giải thích cách quy ước này giúp phát hiện thiết bị lạ hoặc gán nhầm địa chỉ.

Tiêu chí: mọi đoạn nằm trong dải khả dụng, không chồng nhau; giữ đúng địa chỉ hiện có; số địa chỉ đủ và có dự phòng; lập luận dùng đúng khái niệm địa chỉ mạng, broadcast, dải khả dụng.

### S4. Bộ thẻ luyện tập cho nhân viên mới

Mức AI: AI-1.

Chị Hạnh muốn mỗi sáng thứ hai nhân viên hỗ trợ làm nhanh vài thẻ luyện tập về địa chỉ IPv4, mỗi thẻ một câu hỏi ngắn trong bối cảnh Sao Biển, mặt sau là đáp án.

Đầu vào: nội dung bốn lesson của Session 06.
Đầu ra: bộ 8 thẻ, 2 thẻ cho mỗi lesson (cấu trúc IPv4 và số host tối đa; subnet mask và phép AND; quy trình 4 bước và chia mạng con; địa chỉ mạng, broadcast, tiết kiệm địa chỉ). Mỗi thẻ gồm: câu hỏi với số liệu do bạn tự đặt (không dùng số đã có trong các bài khác của ngân hàng này), đáp án có các bước, lệnh `ipaddress` bạn đã chạy để kiểm tra kèm kết quả.

Tiêu chí: phủ đủ bốn lesson; số liệu mới, sát bối cảnh Sao Biển; đáp án đúng và có lệnh kiểm tra thật; câu hỏi rõ, làm trong 2-3 phút.
