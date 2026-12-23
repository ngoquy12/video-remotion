# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Bảng định tuyến của R-01 có dòng "C 10.20.2.192/27 is directly connected, GigabitEthernet0/2". Dòng này cho R-01 biết điều gì?

- A. Mạng HN-SRV gắn với cổng g0/2 đang bật; gói có IP đích từ 10.20.2.192 đến 10.20.2.223 được chuyển ra g0/2
- B. Địa chỉ 10.20.2.192 là địa chỉ của cổng g0/2, gói tới địa chỉ này là gửi cho router
- C. Mạng HN-SRV nằm ở Đà Nẵng, gói tới mạng này phải đi qua R-02
- D. Cổng g0/2 chỉ nhận gói có IP đích đúng bằng 10.20.2.192

**Đáp án: A**

**Giải thích:** Dòng C là mạng gắn với một cổng đang bật của router. Gói có IP đích nằm trong dải của 10.20.2.192/27 được chuyển ra cổng ghi trên dòng, ở đây là g0/2.

---

### Câu 2: Giả sử Minh gõ nhầm mask 255.255.255.240 cho cổng g0/2 (địa chỉ 10.20.2.193), nên dòng C thành 10.20.2.192/28. Gói tới máy chủ 10.20.2.215 sẽ ra sao?

- A. Vẫn ra cổng g0/2, vì 10.20.2.215 cùng ba octet đầu với tuyến
- B. Ra cổng g0/0, vì 10.20.2.215 gần tuyến 10.20.2.224/30 hơn
- C. Ra cổng g0/1, vì tuyến 10.20.0.0/23 là tuyến lớn nhất
- D. Bị hủy, vì dải của 10.20.2.192/28 chỉ tới 10.20.2.207 và không tuyến nào khác chứa 10.20.2.215

**Đáp án: D**

**Giải thích:** Với /28, dải chỉ còn 10.20.2.192 đến 10.20.2.207. Hai tuyến còn lại cũng không chứa 10.20.2.215, nên R-01 hủy gói.

---

### Câu 3: Đọc dòng "L 10.20.0.1/32 is directly connected, GigabitEthernet0/1", Minh kết luận "mạng HN-NV chỉ có một máy". Kết luận này sai ở đâu?

- A. Dòng L ghi mạng từ xa, nên không nói gì về HN-NV
- B. Dòng L là tuyến tới Đà Nẵng, HN-NV nằm ở dòng khác
- C. Dòng L chỉ ghi chính địa chỉ của cổng g0/1 nên có /32; mạng HN-NV là dòng C 10.20.0.0/23
- D. Dòng L chỉ xuất hiện khi cổng đang tắt, nên không đáng tin

**Đáp án: C**

**Giải thích:** Dòng L (local) là địa chỉ của chính cổng router, ghi /32 vì chỉ một địa chỉ. Dải của mạng HN-NV nằm ở dòng C 10.20.0.0/23.
