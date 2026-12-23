# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Trong kế hoạch của Sao Biển, dòng "10.20.2.192/26 chia đôi, HN-SRV nhận 10.20.2.192/27" được cấp theo cơ chế nào?

- A. Chia đôi /26 thành hai /27, nửa đầu cấp cho HN-SRV, nửa sau 10.20.2.224/27 để chia tiếp
- B. Chia /26 thành bốn /28, HN-SRV nhận hai mạng /28 đầu tiên ghép lại
- C. Lấy địa chỉ trống bất kỳ trong khối rồi gắn prefix /27 cho HN-SRV
- D. Cấp nửa sau 10.20.2.224/27 cho HN-SRV, nửa đầu giữ làm dự phòng

**Đáp án: A**

**Giải thích:** Mỗi lần chia, mạng /n tách thành hai /(n+1); nửa đầu cấp cho mạng lớn nhất còn chờ, nửa sau tiếp tục chia. Nửa sau 10.20.2.224/27 về sau được chia tới /30 cho WAN.

---

### Câu 2: Giả sử HN-SRV cần 40 host thay vì 20, nên cần /26; các mạng HN-NV, DN-NV, DN-WIFI giữ như kế hoạch. HN-SRV nhận mạng nào?

- A. 10.20.2.192/27, như kế hoạch cũ
- B. 10.20.2.160/26, ngay sau broadcast của DN-WIFI
- C. 10.20.2.192/26, cả nửa sau còn lại của 10.20.2.128/25
- D. 10.20.3.0/26, vì 10.20.2.x đã hết chỗ

**Đáp án: C**

**Giải thích:** Sau khi DN-WIFI nhận 10.20.2.128/26, phần trống kế tiếp là 10.20.2.192/26, đúng kích thước /26 nên cấp trọn cho HN-SRV. 10.20.2.160 không phải bội của 64 nên không thể là địa chỉ đầu của một mạng /26.

---

### Câu 3: Minh viết phần dự phòng của ví dụ 192.168.0.0/22 chỉ gồm 192.168.3.164/30 và 192.168.3.192/26. Kết luận này sai ở đâu?

- A. 192.168.3.164/30 đã cấp cho L5 nên không thể là dự phòng
- B. Thiếu 192.168.3.168/29 và 192.168.3.176/28, tức 24 địa chỉ từ .168 đến .191 bị bỏ quên
- C. 192.168.3.192/26 chồng lên L4 192.168.3.128/27
- D. Phải ghi thêm 192.168.3.0/24 vì L3 chỉ dùng 100 host

**Đáp án: B**

**Giải thích:** Năm mạng đã cấp có 932 địa chỉ, cộng dự phòng phải đủ 1024. Hai mạng Minh ghi chỉ có 68 địa chỉ; thêm /29 (8) và /28 (16) mới đủ 92.
