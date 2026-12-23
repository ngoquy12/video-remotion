# Cấu trúc địa chỉ MAC

## 1. Bài toán: danh sách địa chỉ MAC chép sai

*Hình 1.1: Địa chỉ MAC 48 bit gồm hai nửa; bốn văn phòng nối kiểu full mesh cần 6 đường*

Minh lập danh sách địa chỉ MAC các máy ở Hà Nội để đối chiếu với bảng MAC của `SW-01` khi nghi có thiết bị lạ. Công ty cũng tính nối Hà Nội với Đà Nẵng, Hải Phòng, Cần Thơ.

Bản nháp có hai rủi ro: địa chỉ `SRV-01` chép thiếu một chữ số nên máy chủ thật bị báo là thiết bị lạ; thấy nhiều máy có 6 chữ số đầu giống nhau, Minh ghi "trùng địa chỉ" và định rút cáp chúng.

Minh cần biết địa chỉ MAC gồm những phần nào, và các kiểu nối mạng khác nhau ra sao.

## 2. Khái niệm và cơ chế

### 2.1. Địa chỉ MAC: 48 bit, 12 chữ số hệ 16

Địa chỉ MAC (media access control address), còn gọi là địa chỉ vật lý (physical address), gắn với card mạng (NIC, network interface card) từ khi sản xuất. Địa chỉ dài 48 bit, viết thành 12 chữ số hệ 16, mỗi chữ số 4 bit.

| Cách viết | Ví dụ (`SRV-01`) |
|---|---|
| Dấu hai chấm | `AA:00:00:00:00:10` |
| Dấu gạch ngang, như `ipconfig /all` trên Windows | `AA-00-00-00-00-10` |

- **6 cặp chữ số là 6 byte**: 6 · 8 = 48 bit; chữ hoa hay thường như nhau.
- **Xem MAC trên Windows**: bấm Windows + R, gõ `cmd`, chạy `ipconfig /all`, đọc dòng Physical Address. Kết quả dưới là minh họa dựng theo `PC-01`.

<!-- static title="Kết quả ipconfig /all trên PC-01 (minh họa, đã rút gọn)" -->
```text
Ethernet adapter Ethernet:
   Physical Address. . . . . . . . . : AA-00-00-00-00-01
   IPv4 Address. . . . . . . . . . . : 192.168.10.21(Preferred)
```

- **Các địa chỉ `AA:00:...`** của Sao Biển dựng cho tài liệu, không ứng với hãng nào.

### 2.2. Hai nửa của địa chỉ MAC: OUI và phần hãng gán

| Phần | Vị trí | Ai quyết định |
|---|---|---|
| OUI (organizationally unique identifier, mã định danh tổ chức) | 24 bit đầu, 6 chữ số đầu | Tổ chức IEEE cấp cho hãng sản xuất card |
| Phần hãng gán (vendor assigned) | 24 bit sau, 6 chữ số sau | Hãng tự đánh số cho từng card |

- **Ví dụ thật**: `00:00:0C` là một OUI của Cisco.
- **Một OUI** cho hãng 2^24 = 16 777 216 số ở phần hãng gán.
- **Tính duy nhất**: OUI không trùng giữa các hãng, hãng không gán trùng phần sau, nên về lý thuyết mỗi card có một địa chỉ riêng.
- **"Về lý thuyết"** vì hệ điều hành có thể dùng địa chỉ khác, ví dụ địa chỉ ngẫu nhiên khi vào Wi-Fi; danh sách MAC không phải bằng chứng tuyệt đối.

### 2.3. Mô hình mạng (topology)

Topology (mô hình mạng) là cách các thiết bị hay các điểm mạng nối với nhau.

| Trong LAN | Cách nối | Ở Sao Biển |
|---|---|---|
| Star (hình sao) | Mọi máy nối về một switch | Các máy nối về `SW-01` |
| Extended star (sao mở rộng) | Nhiều switch nối về một switch trung tâm | Switch tầng mới (nếu có) nối về `SW-01` |

- **Bus, ring** (dạng tuyến, dạng vòng) là kiểu LAN cũ, nay hầu như không dùng.

| Trong WAN | Cách nối | Ưu điểm | Nhược điểm |
|---|---|---|---|
| Point-to-point (điểm nối điểm) | Một đường riêng giữa hai điểm | Chi phí thấp, băng thông riêng, dễ kiểm soát | Chỉ hai điểm, không mở rộng |
| Hub and spoke (trung tâm và nan hoa) | Trung tâm nối tới từng chi nhánh | Thêm chi nhánh chỉ cần một đường | Trung tâm hỏng thì chi nhánh mất liên lạc với nhau |
| Full mesh (lưới đầy đủ) | Mọi điểm nối với mọi điểm | Sẵn sàng rất cao | Nhiều đường, chi phí cao, khó mở rộng |

- **Full mesh n điểm** cần n(n - 1)/2 đường: mỗi điểm nối n - 1 điểm, mỗi đường đếm hai lần.
- **Chữ "hub" ở đây** là điểm trung tâm của WAN, không phải thiết bị Hub lặp tín hiệu.

### 2.4. Mô phỏng tách một địa chỉ MAC

Chọn tình huống, bấm Tiếp theo để xem địa chỉ MAC tách thành 6 byte, nửa OUI, nửa hãng gán, và hậu quả khi chép thiếu một chữ số.

## 3. Ví dụ thực tế
<!-- layout=cards -->

Ba ví dụ áp dụng lần lượt: kiểm tra cách viết (2.1), tách OUI (2.2), chọn topology nối bốn văn phòng (2.3).

### 3.1. Kiểm tra các dòng trong danh sách MAC
Tóm tắt: Áp dụng mục 2.1: địa chỉ hợp lệ có đúng 12 chữ số hệ 16, tức 48 bit.

Yêu cầu bài toán: Danh sách của Minh có ba dòng chép cho `SRV-01` (`AA:00:00:00:00:10`). Dòng nào hợp lệ?

| Dòng chép | Số chữ số | Hợp lệ? |
|---|---|---|
| `AA-00-00-00-00-10` | 12, tức 48 bit | Có |
| `AA:00:00:00:0:10` | 11, tức 44 bit | Không, byte 5 thiếu một chữ số |
| `AA:00:00:00:00:1O` | 12 | Không, chữ O không phải chữ số hệ 16 |

### 3.2. Tách OUI của hai card mạng
Tóm tắt: Áp dụng mục 2.2: 6 chữ số đầu là OUI, 6 chữ số sau do hãng gán.

Yêu cầu bài toán: Tách hai nửa của card Cisco `00:00:0C:12:34:56` (ví dụ) và của `R-01` `AA:00:00:00:00:F1`.

| Địa chỉ | OUI | Phần hãng gán |
|---|---|---|
| `00:00:0C:12:34:56` | `00:00:0C`, OUI của Cisco | `12:34:56` |
| `AA:00:00:00:00:F1` | `AA:00:00`, dựng cho tài liệu | `00:00:F1` |

### 3.3. Chọn kiểu nối bốn văn phòng
Tóm tắt: Áp dụng mục 2.3: so số đường và điều xảy ra khi Hà Nội gặp sự cố.

Yêu cầu bài toán: Nối Hà Nội, Đà Nẵng, Hải Phòng, Cần Thơ (n = 4). So sánh hub and spoke (trung tâm Hà Nội) và full mesh.

| Tiêu chí | Hub and spoke | Full mesh |
|---|---|---|
| Số đường | 3 | 4 · 3 / 2 = 6 |
| Hà Nội gặp sự cố | Ba chi nhánh mất liên lạc với nhau | Ba chi nhánh vẫn nối trực tiếp |
| Thêm văn phòng thứ 5 | Thêm 1 đường | Thêm 4 đường, tổng 10 |

Ưu tiên chi phí: hub and spoke; cần luôn liên lạc được: full mesh.

## 4. Lỗi thường gặp và bảng quyết định

### Lỗi thường gặp: thấy 6 chữ số đầu giống nhau thì kết luận trùng MAC

**Tình huống:** Minh thấy `PC-01` và `PC-02` cùng bắt đầu bằng `AA:00:00` nên ghi "trùng địa chỉ MAC".

**Chạy thử:** so từng byte của hai địa chỉ.

| Byte | `PC-01` | `PC-02` | Giống? |
|---|---|---|---|
| 1 đến 5 | `AA:00:00:00:00` | `AA:00:00:00:00` | Giống |
| 6 | `01` | `02` | Khác: hai địa chỉ khác nhau |

**Vì sao:** theo mục 2.2, OUI chỉ cho biết hãng; card cùng hãng có chung OUI. Tính duy nhất nằm ở cả 48 bit.

**Cách sửa:** so đủ 12 chữ số; chỉ khi cả 12 giống nhau mới là trùng.

### Bảng quyết định

| Câu hỏi | Cách làm |
|---|---|
| Card do hãng nào làm? | Tra 6 chữ số đầu trong danh sách OUI của IEEE |
| Hai địa chỉ có trùng không? | So đủ 12 chữ số |
| Nối nhiều điểm qua WAN? | Ưu tiên chi phí: hub and spoke; ưu tiên sẵn sàng: full mesh |

## 5. Tự kiểm tra

**Học cùng AI (mức AI-1)**
- Câu lệnh mẫu: "Cho tôi 4 địa chỉ MAC để tôi tự tách OUI và phần hãng gán. Chỉ chấm sau khi tôi trả lời, không đưa đáp án trước."
- Kiểm chứng: nếu AI nói full mesh bốn văn phòng cần 4 đường, đối chiếu ví dụ 3.3: 4 · 3 / 2 = 6 đường.

**Câu 1.** Địa chỉ MAC `AA-00-00-00-00-10` gồm bao nhiêu chữ số hệ 16 và dài bao nhiêu bit?
- A. 6 chữ số, 24 bit
- B. 12 chữ số, 48 bit
- C. 12 chữ số, 32 bit
- D. 6 chữ số, 48 bit

**Câu 2.** Công ty nối 5 văn phòng theo kiểu full mesh. Cần bao nhiêu đường kết nối?
- A. 4 đường
- B. 5 đường
- C. 10 đường
- D. 20 đường

Tài liệu tham khảo
- Cisco Networking Academy, Networking Basics: https://www.netacad.com/courses/networking-basics
- Cisco CCNA 200-301 Exam Topics: https://learningnetwork.cisco.com/s/ccna-exam-topics
- IEEE Registration Authority (cấp OUI): https://standards.ieee.org/products-programs/regauth/

Tự học thêm: chạy `ipconfig /all` trên máy mình, chép địa chỉ MAC rồi tách OUI và phần hãng gán.
