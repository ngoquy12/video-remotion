# Ghi chú giảng viên – Bài tập về nhà Session 10

Môn không lập trình nên không có `starter/`, `loi_giai/` dạng mã và bộ kiểm tra ẩn. Bài Cơ bản, Nâng cao chấm theo đáp án dưới đây; bài Phân tích, Sáng tạo chấm theo tiêu chí. Thang điểm mỗi bài 100.

Cơ cấu giao mặc định (6 bài): C2, C3, N1, N2, P1, S2. Bộ này phủ cả bốn lesson: Lesson 01 (C2: tên cổng, uplink), Lesson 02 (C2, N1, P1, S2), Lesson 03 (C3, N1, N2, P1), Lesson 04 (C2, N2, S2). Phương án thay thế: C1, C4, N3, N4, P3, S1. P2 dùng khi lớp còn yếu phần thời gian lưu; P4 và S3 dùng cho lớp khá; S4 nên giao sau P3.

Lesson liên quan từng bài: C1 L01 + L03; C2 L01 + L02 + L04; C3 L03; C4 L02; N1 L02 + L03 + L04; N2 L03 + L04; N3 L02 + L04; N4 L03 + L04; P1 L02 + L03; P2 L02 + L03; P3 L02 + L04; P4 L01 + L04; S1 L02 + L03 + L04; S2 L02 + L04; S3 L01 + L04; S4 L02 + L04. Lesson 01 có 4 bài, Lesson 02 có 10, Lesson 03 có 8, Lesson 04 có 11.

Không trùng bài đã giao: Session 01 N2 (học 4 dòng, một switch, không thời gian), Session 03 N2 (bảng đã đủ, chỉ forwarding), Session 04 N4 (đối chiếu ARP và MAC). Session 10 thêm thời gian lưu, hai switch, ba hành vi, cập nhật cổng khi máy đổi chỗ, khởi động lại switch. Không có bài về VLAN, STP, port security; bài làm tự thêm các nội dung này không được cộng điểm.

Thiết bị, MAC, cổng lấy theo bài đọc Lesson 01-04 của session: `PRN-01` là `AA:00:00:00:00:50` ở `Fa0/12`; `SW-02` (switch phòng họp) nối `SW-01` qua `Gi0/1` của cả hai; `PC-09` ở `Fa0/1`, `PC-11` ở `Fa0/3` của `SW-02`. Cổng của `PC-12` (`SW-02` `Fa0/4`) là quy ước riêng của ngân hàng bài này. Bài đọc Lesson 04 đã lấy ví dụ `PC-09` chuyển từ `SW-02` sang `Fa0/15` của `SW-01`; N3 dùng chiều ngược lại (`PC-05` từ `SW-01` vào `SW-02`) và thêm thời gian lưu để không trùng ví dụ.

## Phép tính đã chạy lại

Mọi giờ hết hạn đã tính lại bằng `python -c` (CPython, Windows 11, ngày 2026-11-13):

```text
python -c "import datetime as d;f=lambda s,k=300:(d.datetime.strptime(s,'%H:%M:%S')+d.timedelta(seconds=k)).strftime('%H:%M:%S');print([f(x) for x in ['09:00:10','08:57:40','09:01:55','09:04:30','08:59:05','09:03:00']]);print([f(x) for x in ['09:00:01','09:03:01','09:12:01','09:20:01']],[f(x,900) for x in ['09:00:01','09:03:01','09:12:01','09:20:01']]);print([f(x) for x in ['09:58:20','09:59:50','09:56:50','09:59:00']])"
['09:05:10', '09:02:40', '09:06:55', '09:09:30', '09:04:05', '09:08:00']
['09:05:01', '09:08:01', '09:17:01', '09:25:01'] ['09:15:01', '09:18:01', '09:27:01', '09:35:01']
['10:03:20', '10:04:50', '10:01:50', '10:04:00']
```

Số thiết bị nhận bản sao ở N4 (frame B, D, E) và tổng số lần nhận frame không dành cho mình:

```text
python -c "S1={'Fa0/1':'PC-01','Fa0/2':'PC-02','Fa0/3':'PC-03','Fa0/5':'PC-05','Fa0/6':'PC-06','Fa0/7':'PC-07','Fa0/8':'PC-08','Fa0/10':'SRV-01','Fa0/12':'PRN-01','Fa0/24':'R-01'};S2={'Fa0/1':'PC-09','Fa0/3':'PC-11','Fa0/4':'PC-12'};B=[S1[p] for p in S1 if p!='Fa0/2']+list(S2.values());D=[S1[p] for p in S1 if p!='Fa0/10']+list(S2.values());E=['PC-09','PC-12']+list(S1.values());print(len(B),len(D),len(E),len(B)-1+len(E)-1)"
12 12 12 22
```

Các chuỗi frame của C3, C4, N1, N2, N3, N4, P2 đã chạy lại bằng một chương trình Python ngắn mô phỏng bảng MAC theo đúng quy ước của đề (trước mỗi frame xóa dòng đã đủ 300 giây; học MAC nguồn ở cổng vào; broadcast, multicast, unicast chưa biết thì gửi tràn ra mọi cổng đang hoạt động trừ cổng vào; MAC đích ở chính cổng vào thì lọc). Kết quả trùng từng dòng với đáp án dưới đây.

## Đáp án mức Cơ bản

Quy ước ghi trong đáp án: MAC viết tắt hai chữ số cuối; "trừ `Fa0/5` (10)" nghĩa là 10 cổng đang hoạt động còn lại của `SW-01`: `Fa0/1`, `Fa0/2`, `Fa0/3`, `Fa0/5`, `Fa0/6`, `Fa0/7`, `Fa0/8`, `Fa0/10`, `Fa0/12`, `Fa0/24`, `Gi0/1` bỏ đi cổng vào. Sinh viên viết đúng danh sách hoặc đúng cách viết "trừ cổng vào" kèm số cổng đều được đủ điểm.

### C1 (bảng 10 điểm mỗi dòng; phần 2: 5 điểm mỗi ý)

| Sự việc | Nhóm | Căn cứ |
|---|---|---|
| 1 | Học | MAC nguồn `05`, cổng vào `Fa0/5` |
| 2 | Forwarding | MAC đích `10` có trong bảng, khác cổng vào |
| 3 | Flooding | MAC đích là broadcast |
| 4 | Filtering | MAC đích `09` ở `Gi0/1`, trùng cổng vào |
| 5 | Không phải việc của switch | Router chọn đường theo IP đích |
| 6 | Flooding | MAC đích `50` chưa có trong bảng |
| 7 | Học (cập nhật cổng) | `SW-02` thấy MAC nguồn `05` ở cổng mới |
| 8 | Không phải việc của switch | NAT trên router, làm việc với địa chỉ IP |

Phần 2: 24 cổng FastEthernet, 100 Mbps, 2 cổng uplink, `SW-02` nối `Gi0/1`.

Lỗi hay gặp: xếp sự việc 7 vào "Forwarding"; xếp sự việc 4 vào "Forwarding ra `Gi0/1`".

### C2 (bảng 6 điểm mỗi dòng, 48; câu 2: 4 điểm mỗi máy, 20; câu 3: 16; câu 4: 16)

| Dòng | MAC | Thiết bị | Vị trí |
|---|---|---|---|
| 1 | `AA:00:00:00:00:01` | `PC-01` | Cắm thẳng `Fa0/1` |
| 2 | `AA:00:00:00:00:03` | `PC-03` | Cắm thẳng `Fa0/3` |
| 3 | `AA:00:00:00:00:07` | `PC-07` | Cắm thẳng `Fa0/7` |
| 4 | `AA:00:00:00:00:09` | `PC-09` | Sau `SW-02` |
| 5 | `AA:00:00:00:00:10` | `SRV-01` | Cắm thẳng `Fa0/10` |
| 6 | `AA:00:00:00:00:11` | `PC-11` | Sau `SW-02` |
| 7 | `AA:00:00:00:00:50` | `PRN-01` | Cắm thẳng `Fa0/12` |
| 8 | `AA:00:00:00:00:F1` | `R-01` (cổng LAN) | Cắm thẳng `Fa0/24` |

Câu 2: `PC-02`, `PC-05`, `PC-06`, `PC-08`, `PC-12`.

Câu 3: Flooding vì bảng chưa có `12`; ra trừ `Fa0/1` (10): `Fa0/2`, `Fa0/3`, `Fa0/5`, `Fa0/6`, `Fa0/7`, `Fa0/8`, `Fa0/10`, `Fa0/12`, `Fa0/24`, `Gi0/1`. Bảng làm mới dòng `01`.

Câu 4: bảng chỉ có máy đã gửi frame vào `SW-01` trong 300 giây gần nhất; máy đang bật nhưng không gửi frame nào suốt 300 giây thì dòng đã bị xóa, hoặc máy chưa gửi gì từ khi switch khởi động.

Lỗi hay gặp: đọc `aa00.0000.0010` là `PC-10` (đúng là `SRV-01`); nghĩ `PC-09` cắm vào `Gi0/1` của `SW-01`.

### C3 (bảng 12 điểm mỗi dòng: học 4, hành vi 4, cổng ra 4; phần 2: 16)

| Frame | Học | Hành vi | Cổng ra |
|---|---|---|---|
| F1 | Làm mới `01` | Forwarding | `Fa0/10` |
| F2 | Thêm `06` ở `Fa0/6` | Flooding (broadcast) | Trừ `Fa0/6` (10) |
| F3 | Làm mới `02` | Flooding (`50` chưa có) | Trừ `Fa0/2` (10) |
| F4 | Thêm `12` ở `Gi0/1` | Filtering (`09` ở `Gi0/1`) | Không cổng nào |
| F5 | Làm mới `10` | Flooding (multicast) | Trừ `Fa0/10` (10) |
| F6 | Làm mới `F1` | Forwarding | `Gi0/1` |
| F7 | Thêm `07` ở `Fa0/7` | Forwarding (`06` học ở F2) | `Fa0/6` |

Phần 2: 10 dòng; ba dòng mới: `06` ở `Fa0/6`, `12` ở `Gi0/1`, `07` ở `Fa0/7`.

Lỗi hay gặp: F7 ghi flooding vì quên F2 đã cho switch học `06`; F3 ghi "học `50`" (switch không học MAC đích); F4 ghi bảng không đổi (switch vẫn học MAC nguồn khi lọc).

### C4 (bảng 8 điểm mỗi dòng, 48; câu 2: 16; câu 3: 18; câu 4: 18)

| MAC | Giờ hết hạn | Lúc 09:05:00 |
|---|---|---|
| `01` | 09:05:10 | Còn |
| `05` | 09:02:40 | Đã xóa |
| `07` | 09:06:55 | Còn |
| `10` | 09:09:30 | Còn |
| `50` | 09:04:05 | Đã xóa |
| `F1` | 09:08:00 | Còn |

Cột "lần gần nhất làm MAC đích" không ảnh hưởng: chỉ MAC nguồn làm mới dòng.

Câu 2: Flooding vì dòng `50` đã bị xóa lúc 09:04:05; ra trừ `Fa0/3` (10); thêm `03` ở `Fa0/3`, hết hạn 09:10:00.

Câu 3: dòng `01` đã bị xóa lúc 09:05:10. Thêm lại `05` ở `Fa0/5`, hết hạn 09:11:00; `10` còn (hết hạn 09:09:30) nên forwarding ra `Fa0/10`.

Câu 4: còn 4 dòng: `03` `Fa0/3` (09:10:00), `05` `Fa0/5` (09:11:00), `10` `Fa0/10` (09:09:30), `F1` `Fa0/24` (09:08:00). Dòng `07` đã bị xóa lúc 09:06:55.

Lỗi hay gặp: tính giờ hết hạn của `50` từ 09:04:40 (giờ làm MAC đích) nên kết luận dòng còn.

## Đáp án mức Nâng cao

### N1 (bảng 8 điểm mỗi dòng: xóa 2, học 2, hành vi và cổng ra 2, bảng sau frame 2, tổng 72; câu 2: 14; câu 3: 14)

| Frame | Dòng bị xóa trước frame | Học | Hành vi | Cổng ra | Bảng MAC sau frame (MAC – cổng – hết hạn) |
|---|---|---|---|---|---|
| 1 | Không | Thêm `05` | Flooding (`10` chưa có) | Trừ `Fa0/5` (10) | `05` – `Fa0/5` – 08:05:05 |
| 2 | Không | Thêm `10` | Forwarding | `Fa0/5` | `05` – 08:05:05; `10` – `Fa0/10` – 08:05:06 |
| 3 | Không | Thêm `07` | Flooding (broadcast) | Trừ `Fa0/7` (10) | `05` – 08:05:05; `10` – 08:05:06; `07` – `Fa0/7` – 08:05:20 |
| 4 | Không | Làm mới `05` | Forwarding | `Fa0/10` | `05` – 08:06:00; `10` – 08:05:06; `07` – 08:05:20 |
| 5 | Không | Thêm `08` | Forwarding | `Fa0/7` | `05` – 08:06:00; `10` – 08:05:06; `07` – 08:05:20; `08` – `Fa0/8` – 08:08:30 |
| 6 | `10` (08:05:06), `07` (08:05:20) | Thêm `01` | Forwarding (`05` còn tới 08:06:00) | `Fa0/5` | `05` – 08:06:00; `08` – 08:08:30; `01` – `Fa0/1` – 08:10:30 |
| 7 | `05` (08:06:00) | Làm mới `08` | Flooding (`07` đã bị xóa) | Trừ `Fa0/8` (10) | `08` – 08:11:10; `01` – 08:10:30 |
| 8 | Không | Thêm `07` | Forwarding | `Fa0/8` | `08` – 08:11:10; `01` – 08:10:30; `07` – `Fa0/7` – 08:11:12 |
| 9 | Không | Thêm `05` | Flooding (`10` đã bị xóa) | Trừ `Fa0/5` (10) | `08` – 08:11:10; `01` – 08:10:30; `07` – 08:11:12; `05` – `Fa0/5` – 08:12:00 |

Câu 2: lúc 08:10:40 dòng `01` đã bị xóa (08:10:30); còn `08` `Fa0/8` (08:11:10), `07` `Fa0/7` (08:11:12), `05` `Fa0/5` (08:12:00).

Câu 3: lúc frame 4, `SRV-01` vừa gửi frame 2 nên dòng `10` còn. `SRV-01` không gửi gì sau 08:00:06, dòng `10` bị xóa lúc 08:05:06; các frame gửi tới `SRV-01` không làm mới dòng này vì `10` chỉ là MAC đích.

Lỗi hay gặp: ở frame 6 xóa luôn `05` (còn 30 giây); ở frame 7 cho rằng `07` vẫn còn vì frame 5 gửi tới `PC-07`.

### N2 (bảng 8 điểm mỗi dòng, mỗi switch 4, tổng 56; câu 2: 16; câu 3: 14; câu 4: 14)

| Frame | `SW-01` | `SW-02` |
|---|---|---|
| 1 `PC-01` gửi `PC-11` | Thêm `01` ở `Fa0/1`; flooding; trừ `Fa0/1` (10, có `Gi0/1`) | Thêm `01` ở `Gi0/1`; flooding; `Fa0/1`, `Fa0/3`, `Fa0/4` |
| 2 `PC-11` gửi `PC-01` | Thêm `11` ở `Gi0/1`; forwarding; `Fa0/1` | Thêm `11` ở `Fa0/3`; forwarding; `Gi0/1` |
| 3 `PC-09` gửi `PC-11` | Không nhận | Thêm `09` ở `Fa0/1`; forwarding; `Fa0/3` |
| 4 `PC-12` gửi broadcast | Thêm `12` ở `Gi0/1`; flooding; trừ `Gi0/1` (10) | Thêm `12` ở `Fa0/4`; flooding; `Fa0/1`, `Fa0/3`, `Gi0/1` |
| 5 `SRV-01` gửi `PC-09` | Thêm `10` ở `Fa0/10`; flooding (`09` chưa có); trừ `Fa0/10` (10) | Thêm `10` ở `Gi0/1`; forwarding; `Fa0/1` |
| Khởi động lại `SW-01` | Bảng trống | Không đổi |
| 6 `PC-05` gửi `PC-01` | Thêm `05` ở `Fa0/5`; flooding; trừ `Fa0/5` (10) | Thêm `05` ở `Gi0/1`; filtering (`01` ở `Gi0/1`); không cổng nào |
| 7 `PC-11` gửi `SRV-01` | Thêm `11` ở `Gi0/1`; flooding (`10` mất khi khởi động lại); trừ `Gi0/1` (10) | Làm mới `11`; forwarding; `Gi0/1` |

Bảng MAC sau từng bước (dùng khi chữa bài):

| Sau | `SW-01` | `SW-02` |
|---|---|---|
| 1 | `01` `Fa0/1` | `01` `Gi0/1` |
| 2 | `01` `Fa0/1`; `11` `Gi0/1` | `01` `Gi0/1`; `11` `Fa0/3` |
| 3 | Không đổi | Thêm `09` `Fa0/1` |
| 4 | Thêm `12` `Gi0/1` | Thêm `12` `Fa0/4` |
| 5 | Thêm `10` `Fa0/10` | Thêm `10` `Gi0/1` |
| Khởi động lại | Trống | Không đổi |
| 6 | `05` `Fa0/5` | Thêm `05` `Gi0/1` |
| 7 | `05` `Fa0/5`; `11` `Gi0/1` | Không đổi (làm mới `11`) |

Câu 2: `SW-01`: `05` `Fa0/5`, `11` `Gi0/1`. `SW-02`: `01` `Gi0/1`, `11` `Fa0/3`, `09` `Fa0/1`, `12` `Fa0/4`, `10` `Gi0/1`, `05` `Gi0/1`.

Câu 3: 3 MAC (`01`, `10`, `05`). Mọi máy phía `SW-01` gửi frame tới `SW-02` đều đi vào qua `Gi0/1`, nên `SW-02` học tất cả ở cổng đó; một cổng chứa được nhiều MAC, mỗi MAC chỉ ở một cổng.

Câu 4: không. `SW-01` gửi tràn một bản sang `Gi0/1`, nhưng `SW-02` thấy `01` ở `Gi0/1`, trùng cổng vào, nên lọc. `PC-01` vẫn nhận frame vì `SW-01` gửi tràn ra cả `Fa0/1`.

Lỗi hay gặp: frame 3 ghi `SW-01` học `09`; frame 6 ghi `SW-01` forwarding ra `Fa0/1` (bảng đã mất khi khởi động lại); frame 7 ghi `SW-01` forwarding ra `Fa0/10`.

### N3 (bảng 12 điểm mỗi dòng, 60; câu 2: 20; câu 3: 20)

Bảng của `SW-02`:

| Frame | Dòng bị xóa trước frame | Học | Hành vi | Cổng ra | Bảng MAC sau frame (MAC – cổng – hết hạn) |
|---|---|---|---|---|---|
| F1 10:01:00 | Không | Làm mới `11` | Forwarding (`05` vẫn ghi ở `Gi0/1`) | `Gi0/1` | `05` `Gi0/1` 10:03:20; `11` `Fa0/3` 10:06:00; `10` `Gi0/1` 10:01:50; `09` `Fa0/1` 10:04:00 |
| F2 10:01:30 | Không | Cập nhật `05` từ `Gi0/1` sang `Fa0/2` | Forwarding | `Fa0/3` | `05` `Fa0/2` 10:06:30; `11` 10:06:00; `10` 10:01:50; `09` 10:04:00 |
| F3 10:01:31 | Không | Làm mới `11` | Forwarding | `Fa0/2` | `05` `Fa0/2` 10:06:30; `11` 10:06:31; `10` 10:01:50; `09` 10:04:00 |
| F4 10:02:00 | `10` (10:01:50) | Thêm `12` ở `Fa0/4` | Flooding (`10` đã bị xóa) | Trừ `Fa0/4`: `Fa0/1`, `Fa0/2`, `Fa0/3`, `Gi0/1` | `05` 10:06:30; `11` 10:06:31; `09` 10:04:00; `12` `Fa0/4` 10:07:00 |
| F5 10:04:30 | `09` (10:04:00) | Làm mới `11` | Flooding (`09` đã bị xóa) | Trừ `Fa0/3`: `Fa0/1`, `Fa0/2`, `Fa0/4`, `Gi0/1` | `05` 10:06:30; `11` 10:09:30; `12` 10:07:00 |

Câu 2: F1 không tới `PC-05`. `SW-02` gửi ra `Gi0/1` theo dòng cũ. `SW-01` học `11` ở `Gi0/1`, không còn dòng `05` (đã xóa khi `Fa0/5` mất kết nối) nên gửi tràn ra mọi cổng trừ `Gi0/1`: 9 cổng `Fa0/1`, `Fa0/2`, `Fa0/3`, `Fa0/6`, `Fa0/7`, `Fa0/8`, `Fa0/10`, `Fa0/12`, `Fa0/24` (`Fa0/5` không còn hoạt động). Các máy nhận rồi bỏ; frame không quay lại `Gi0/1` nên không tới `PC-05`.

Câu 3: không có F2 thì dòng `05` ở `Gi0/1` không được làm mới (F1, F3 chỉ mang `05` làm MAC đích), bị xóa lúc 10:03:20. Từ 10:03:20, `SW-02` gửi tràn frame `PC-11` gửi `PC-05`, có `Fa0/2`, nên tới được `PC-05`. Ý khuyến khích (không bắt buộc): trước 10:03:20, frame từ phía `SW-01` gửi `PC-05` đi vào `Gi0/1` của `SW-02` và bị lọc vì `05` đang ghi ở chính `Gi0/1`. Chấp nhận thêm ý: thực tế máy thường tự gửi frame ngay khi cắm lại nên bảng được cập nhật sớm hơn.

Ghi chú cho giảng viên: dòng cũ trên `SW-02` còn lại được là vì `Gi0/1` không mất kết nối. Khi một cổng mất kết nối, switch Cisco xóa ngay các dòng học ở cổng đó (như `SW-01` xóa `05`); vì vậy tình huống đổi cổng sát thực tế nhất là đổi giữa hai switch. Bài đọc Lesson 02 có ví dụ máy đổi giữa hai cổng của cùng một switch và ghi "cập nhật": cách viết đó đúng với cơ chế học MAC nguồn, chỉ khác ở chỗ trên thiết bị thật dòng cũ đã bị xóa từ lúc rút cáp. Không trừ điểm sinh viên trình bày theo ví dụ đó.

Lỗi hay gặp: F1 ghi làm mới `05`; F2 ghi "thêm" thay vì "cập nhật cổng"; F4 quên xóa `10`; F5 cho forwarding ra `Fa0/1`.

### N4 (bảng 15 điểm mỗi dòng: cổng `SW-01` 4, cổng `SW-02` 4, thiết bị nhận 4, thiết bị xử lý 3, tổng 75; câu 2: 10; câu 3: 15)

| Frame | Cổng ra trên `SW-01` | Cổng ra trên `SW-02` | Thiết bị nhận bản sao | Thiết bị xử lý |
|---|---|---|---|---|
| A | `Fa0/10` | Không nhận | `SRV-01` | `SRV-01` |
| B | Trừ `Fa0/2` (10, có `Gi0/1`) | `Fa0/1`, `Fa0/3`, `Fa0/4` (`SW-02` học thêm `02` ở `Gi0/1`) | 12 thiết bị: `PC-01`, `PC-03`, `PC-05` đến `PC-08`, `SRV-01`, `PRN-01`, `R-01`, `PC-09`, `PC-11`, `PC-12` | `PRN-01` |
| C | `Fa0/1` | `Gi0/1` | `PC-01` | `PC-01` |
| D | Trừ `Fa0/10` (10) | `Fa0/1`, `Fa0/3`, `Fa0/4` | 12 thiết bị: `PC-01`, `PC-02`, `PC-03`, `PC-05` đến `PC-08`, `PRN-01`, `R-01`, `PC-09`, `PC-11`, `PC-12` | Cả 12 (broadcast) |
| E | Trừ `Gi0/1` (10) (`SW-01` học thêm `11` ở `Gi0/1`) | `Fa0/1`, `Fa0/4`, `Gi0/1` | 12 thiết bị: `PC-09`, `PC-12`, `PC-01`, `PC-02`, `PC-03`, `PC-05` đến `PC-08`, `SRV-01`, `PRN-01`, `R-01` | `PC-12` |

Câu 2: 22 lần (B: 11, E: 11). Frame D không tính vì broadcast dành cho mọi máy.

Câu 3: frame gửi tràn tới card mạng của máy khác; phần mềm bắt gói ở chế độ nhận mọi frame vẫn ghi được nội dung, nên không thể giả định chỉ máy đích thấy dữ liệu. Mã hóa (ví dụ HTTPS, TLS) giữ nội dung kín ngay cả khi frame tới nhầm máy. Chỉ chấm ở mức nhận biết, không yêu cầu cách bắt gói.

Lỗi hay gặp: ở E cho `SW-02` forwarding ra `Fa0/4` (bảng `SW-02` chưa có `12`); tính `SW-02` là thiết bị nhận.

## Tiêu chí mức Phân tích

### P1 – bài phản biện AI (AI-2)

Câu trả lời "do AI sinh" được cài 4 lỗi có chủ đích:

| Lỗi | Dòng | Sửa thành | Cách kiểm chứng |
|---|---|---|---|
| Học MAC đích | 1 | Switch ghi MAC nguồn cùng cổng vào | Session 10 N1 frame 1: sau frame `PC-05` gửi `SRV-01`, bảng chỉ có `05`, chưa có `10`; Packet Tracer cho cùng kết quả |
| Broadcast chỉ ra một cổng | 4 | Broadcast được gửi tràn ra mọi cổng đang hoạt động trừ cổng vào | Frame broadcast của `PC-07` tới cả `PC-08`, `SRV-01`, `PRN-01`; ở chế độ Simulation thấy bản sao trên mọi đường nối |
| Gửi tràn cả cổng vào | 5 | Mọi cổng đang hoạt động trừ cổng vào | Frame không quay lại máy gửi; Packet Tracer không vẽ bản sao trên dây của máy gửi |
| Thời gian lưu làm đổi cổng | 7 | Hết 300 giây không thấy MAC nguồn thì dòng bị xóa; dòng đổi cổng khi switch thấy MAC nguồn ở cổng khác, không phụ thuộc thời gian lưu | Session 10 N3: dòng `05` trên `SW-02` đổi sang `Fa0/2` lúc 10:01:30 khi `PC-05` gửi F2; dòng `09` hết hạn lúc 10:04:00 thì bị xóa, không chuyển đi đâu |

Dòng 2, 3, 6, 8 đúng, quyết định đúng là "giữ". Chấm: mỗi lỗi tìm đúng kèm bằng chứng 15 điểm (60); bản sửa đúng cả 8 dòng 15; nhật ký đủ 4 cột, bằng chứng tự làm (bảng lần theo frame hoặc ảnh Packet Tracer có giờ chụp) 25. Sinh viên đánh dấu dòng 6 hoặc 8 là sai: trừ 5 điểm mỗi dòng. Bài thường chỉ tìm được dòng 4 và 5; lỗi dòng 7 hay bị bỏ sót vì câu viết nghe hợp lý.

### P2 (câu 1: 25; câu 2: 25; câu 3: 30; câu 4: 20)

| Lần in | Giờ | Thời gian lưu 300 giây | Thời gian lưu 900 giây |
|---|---|---|---|
| 1 | 09:00:00 | Không có dòng; flooding | Không có dòng; flooding |
| 2 | 09:03:00 | Còn (hết 09:05:01); forwarding | Còn (hết 09:15:01); forwarding |
| 3 | 09:12:00 | Không (hết 09:08:01); flooding | Còn (hết 09:18:01); forwarding |
| 4 | 09:20:00 | Không (hết 09:17:01); flooding | Còn (hết 09:27:01); forwarding |
| 5 | 09:24:00 | Còn (hết 09:25:01); forwarding | Còn (hết 09:35:01); forwarding |

Câu 3: lợi ích của 900 giây: 3 lần gửi tràn còn 1. Bất lợi: dòng cũ tồn tại lâu hơn; ví dụ `PC-05` chuyển vào phòng họp mà chưa gửi frame, `SW-02` có thể gửi nhầm frame tới nó sang `Gi0/1` tới 15 phút thay vì 5 phút (dẫn N3). Ví dụ đổi giữa hai cổng của cùng một switch vẫn chấp nhận, kèm nhận xét rằng trên switch Cisco thật cổng cũ mất kết nối thì dòng bị xóa ngay. Chấp nhận thêm ý bảng giữ nhiều dòng cũ hơn.

Câu 4: mỗi lần gửi tràn, nội dung lệnh in tới card mạng của mọi máy khác trong LAN, kể cả `PC-09`, `PC-11`, `PC-12` qua `Gi0/1` khi `SW-02` cũng chưa có dòng `50`; nếu không mã hóa, máy có phần mềm bắt gói xem được. Không yêu cầu nêu cách đổi thời gian lưu trên thiết bị.

### P3 (câu 1: 15; câu 2: 30; câu 3: 20; câu 4: 20; câu 5: 15)

1. `SW-01` nhận frame có MAC nguồn `AA:00:00:00:00:03` đi vào `Fa0/22` nên cập nhật dòng `03` sang cổng này; một MAC chỉ nằm ở một cổng.
2. Giả thuyết chấp nhận: (a) `PC-03` bị mang sang phòng khách chờ, nhưng mâu thuẫn với việc người dùng `PC-03` vẫn ngồi chỗ cũ báo lỗi; kiểm chứng bằng cách đến bàn `PC-03`, xem cáp và đèn cổng `Fa0/3` ở tủ mạng; (b) một thiết bị lạ ở phòng khách chờ dùng MAC trùng `PC-03` (giả mạo MAC); kiểm chứng bằng cách kiểm tra phòng khách chờ, chạy lại lệnh vài lần trong 2 phút xem dòng `03` có nhảy qua lại giữa `Fa0/3` và `Fa0/22` mỗi khi `PC-03` gửi frame; (c) cáp bị cắm nhầm ở tủ mạng khi bảo trì; kiểm chứng bằng nhãn cáp. Mỗi giả thuyết đủ 4 cột 15 điểm, tối đa 30.
3. Frame `SRV-01` trả lời `PC-03` được forwarding ra `Fa0/22` theo dòng mới, không tới `Fa0/3`; khi `PC-03` gửi frame, dòng quay về `Fa0/3` trong chốc lát nên kết nối chập chờn.
4. Ví dụ: lưu lại hai kết quả lệnh kèm giờ; báo chị Hạnh ngay; kiểm tra vật lý phòng khách chờ theo chỉ đạo. Trừ điểm nếu đề xuất tự can thiệp vào thiết bị lạ, tự thu thập dữ liệu của nó, hay cấu hình tính năng chưa học.
5. Bình thường: `PC-09`, `PC-11`, `PC-12` nằm sau `SW-02` nối `Gi0/1`.

### P4 (câu 1: 30; câu 2: 15; câu 3: 25; câu 4: 15; câu 5: 15)

| MAC | Cắm trực tiếp vào | Cổng |
|---|---|---|
| `01`, `10`, `F1` | `SW-01` | `Fa0/1`, `Fa0/10`, `Fa0/24` |
| `09`, `11`, `12` | `SW-02` | `Fa0/1`, `Fa0/3`, `Fa0/4` |
| `41`, `42` | `SW-02` | `Fa0/5`, `Fa0/6` |
| `61`, `62` | `SW-01`, qua một thiết bị chưa biết | `Fa0/20` |

Quy tắc suy luận: một MAC nằm ở cổng thường của switch nào thì cắm phía cổng đó; ở switch còn lại nó nằm ở `Gi0/1`. `61`, `62` ở `Fa0/20` của `SW-01` và ở `Gi0/1` của `SW-02`, nên nằm phía `Fa0/20`.

Câu 3: `Gi0/1` nối switch khác nên mang MAC của mọi máy phía sau. `Fa0/20` là cổng cho một thiết bị đầu cuối; 2 MAC cho thấy phía sau có thiết bị trung gian lạ (switch nhỏ, hub, access point tự mang tới) hoặc một máy có nhiều card mạng hay máy ảo; cần kiểm tra và báo cáo. Câu 4: frame của máy đi qua uplink nên switch bên kia học MAC nguồn ở cổng uplink. Câu 5: bảng chỉ có máy đã gửi frame trong 300 giây gần nhất.

## Tiêu chí mức Sáng tạo

Mỗi bài chấm theo 4 tiêu chí ghi trong đề, 25 điểm mỗi tiêu chí. Lưu ý riêng:

- S1: giảng viên tự lần theo 3 frame bất kỳ trong kịch bản của sinh viên để kiểm đáp án. Sự kiện "cập nhật cổng" nên là tình huống cổng cũ vẫn hoạt động (đổi giữa hai switch, như N3); nếu sinh viên cho máy đổi giữa hai cổng của cùng một switch như ví dụ bài đọc Lesson 02 thì vẫn chấp nhận, kèm nhận xét về việc switch thật xóa dòng khi cổng mất kết nối. Mốc giờ rơi đúng lúc hết hạn: trừ ở tiêu chí mốc giờ.
- S2: thứ tự mong đợi: cáp và đèn cổng, máy đã cắm vào switch nào cổng nào, máy có gửi được frame không (ví dụ ping tới `R-01`), bảng MAC của switch mới có dòng ở cổng mới chưa, bảng MAC của switch cũ còn dòng ở cổng uplink không và còn bao lâu nữa hết hạn. Kết quả lệnh trong phiếu phải ghi "minh họa". Phải có 2 lần thử phiếu.
- S3: dùng cổng uplink `Gi0/1` hoặc `Gi0/2` cho đường nối; số MAC đúng với kế hoạch: nếu mọi thiết bị đã gửi frame, cổng nối trên `SW-02` mang MAC của mọi thiết bị phía `SW-01`, cổng nối trên `SW-01` mang MAC của mọi thiết bị phía `SW-02` (8 máy tính, 1 máy in, tối đa 4 laptop, tổng tối đa 13). Câu 4: frame giữa hai máy ở `SW-02` chỉ sang `SW-01` khi `SW-02` gửi tràn (MAC đích chưa biết, broadcast, multicast), và `SW-01` lọc hoặc gửi tràn tiếp tùy bảng của nó. Trừ điểm nếu nối hai switch bằng hai sợi cáp hoặc dựa vào VLAN, STP.
- S4: bảng chuẩn phải khớp bảng chung; dấu hiệu tối thiểu: MAC không có trong bảng chuẩn, MAC xuất hiện ở cổng khác cổng được phép, nhiều MAC trên một cổng của máy đơn, dòng của một MAC nhảy qua lại giữa hai cổng. Trừ điểm nếu đề xuất cấu hình port security hay tính năng khác chưa học.

## Mức AI

C1-C4, N1-N4, P2: AI-0 (bài lần theo bảng và tính thời gian). P3, P4, S1-S4: AI-1 (chỉ nhờ giải thích khái niệm; lập luận, kịch bản, phiếu tự làm). P1: AI-2, bắt buộc có bảng nhật ký giữ – sửa – loại bỏ kèm bằng chứng tự làm.
