# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Bảng định tuyến của R-01 có dòng "S 10.20.2.0/25 [1/0] via 10.20.2.226". Phần "via 10.20.2.226" cho R-01 biết điều gì?

- A. Mạng DN-NV có địa chỉ mạng là 10.20.2.226
- B. Gói tới DN-NV được gửi tới next hop 10.20.2.226, tức cổng g0/0 của R-02
- C. Cổng g0/0 của R-01 mang địa chỉ 10.20.2.226
- D. Chỉ máy 10.20.2.226 trong DN-NV mới nhận được gói

**Đáp án: B**

**Giải thích:** Dòng S là tuyến tĩnh; địa chỉ sau "via" là next hop, router kế tiếp trên đường tới mạng đích. Ở đây là cổng g0/0 của R-02 trên mạng WAN.

---

### Câu 2: Giả sử R-02 chỉ có một tuyến tĩnh tới HN-SRV 10.20.2.192/27, thiếu tuyến tới HN-NV. Minh chạy `ping 10.20.2.1 source g0/2` rồi `ping 10.20.2.1 source g0/1` trên R-01. Kết quả hai lần ping là gì?

- A. Cả hai đều `.....`, vì R-02 thiếu một tuyến
- B. Cả hai đều `!!!!!`, vì R-01 đã có tuyến tới DN-NV
- C. Lần đầu `.....`, lần sau `!!!!!`
- D. Lần đầu `!!!!!` (nguồn 10.20.2.193 có tuyến về), lần sau `.....` (nguồn 10.20.0.1 không có tuyến về)

**Đáp án: D**

**Giải thích:** Với source g0/2, gói trả lời tới 10.20.2.193 khớp tuyến 10.20.2.192/27 trên R-02. Với source g0/1, gói trả lời tới 10.20.0.1 không khớp tuyến nào nên R-02 hủy.

---

### Câu 3: R-02 chưa có tuyến về. Minh chạy `ping 10.20.2.1` trên R-01, không ghi source, thấy `!!!!!` và kết luận "máy HN-NV đã tới được DN-NV". Kết luận này sai ở đâu?

- A. Không ghi source, nguồn là 10.20.2.225 thuộc mạng WAN mà R-02 nối trực tiếp, nên ping này không kiểm tra tuyến về HN-NV
- B. Kết quả `!!!!!` nghĩa là năm gói đều hết thời gian chờ
- C. Ping không ghi source luôn đi qua interface loopback, không qua đường WAN
- D. R-02 tự học tuyến về HN-NV khi nhận được gói thử

**Đáp án: A**

**Giải thích:** Gói trả lời tới 10.20.2.225 khớp dòng C 10.20.2.224/30 của R-02 nên về được. Gói trả lời tới máy HN-NV vẫn bị hủy vì R-02 thiếu tuyến tới 10.20.0.0/23.
