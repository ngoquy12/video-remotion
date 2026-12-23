# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Khi hai máy phòng họp cùng gửi hết tốc độ (mỗi máy 100 Mbps), đường nối cắm vào Fa0/20 bị thiếu 100 Mbps. Vì sao?

- A. Vì cổng Fa0/20 bị lỗi phần cứng nên chỉ chạy một nửa tốc độ
- B. Vì hai máy cần 200 Mbps mà cổng FastEthernet Fa0/20 chỉ có 100 Mbps
- C. Vì switch phải học MAC của hai máy nên mất một nửa tốc độ
- D. Vì frame của hai máy phải đi qua R-01 trước khi tới SW-01

**Đáp án: B**

**Giải thích:** Hai máy cùng gửi 100 Mbps cần 200 Mbps trên đường nối, còn cổng FastEthernet chỉ có 100 Mbps nên thiếu 100 Mbps.

---

### Câu 2: Vẫn đường nối đó, nếu ba máy phòng họp cùng gửi hết tốc độ thì kết quả qua Fa0/20 và qua Gi0/1 là gì?

- A. Qua Fa0/20 đủ, qua Gi0/1 thiếu 200 Mbps
- B. Qua Fa0/20 thiếu 100 Mbps, qua Gi0/1 đủ
- C. Cả hai cổng đều thiếu 200 Mbps
- D. Qua Fa0/20 thiếu 200 Mbps, qua Gi0/1 đủ

**Đáp án: D**

**Giải thích:** Ba máy cần 300 Mbps. Fa0/20 có 100 Mbps nên thiếu 200 Mbps; Gi0/1 có 1000 Mbps nên đủ.

---

### Câu 3: Minh kết luận: "PC-06 in tài liệu ở PRN-01 thì frame phải đi qua R-01, vì R-01 là đường ra của văn phòng". Kết luận này sai ở đâu?

- A. PC-06 và PRN-01 cùng LAN nên frame chỉ đi qua SW-01, vào Fa0/6 và ra Fa0/12
- B. Frame phải đi qua cổng uplink Gi0/1 trước rồi mới tới PRN-01
- C. Frame đi ra mọi cổng của SW-01, trong đó có Fa0/24 của R-01
- D. Máy in không nhận frame Ethernet nên lệnh in phải đi qua router

**Đáp án: A**

**Giải thích:** Frame giữa hai thiết bị trong văn phòng chỉ đi qua SW-01. Chỉ dữ liệu ra mạng ngoài mới đi tới R-01 ở Fa0/24.
