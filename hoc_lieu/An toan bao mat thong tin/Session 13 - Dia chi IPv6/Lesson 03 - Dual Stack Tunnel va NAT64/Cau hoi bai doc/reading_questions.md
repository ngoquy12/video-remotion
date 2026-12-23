# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: Kết quả show ipv6 interface brief của R-01 ghi cổng g0/1 có hai địa chỉ FE80::1 và 2001:DB8:10::1. PC-01 trong HN-NV để chế độ tự động sẽ nhận default gateway nào?

- A. FE80::1, vì RA được gửi từ địa chỉ link-local của router
- B. 2001:DB8:10::1, vì gateway phải thuộc prefix của LAN
- C. 10.20.0.1, vì IPv6 dùng chung gateway với IPv4
- D. FF02::2, vì đây là nhóm mọi router

**Đáp án: A**

**Giải thích:** PC lấy địa chỉ nguồn của RA, tức link-local `FE80::1` của R-01, làm default gateway; link-local đủ dùng vì gateway chỉ cần tới được trên cùng một link.

---

### Câu 2: Nhà mạng đổi prefix của HN-NV từ 2001:db8:10::/64 sang 2001:db8:11::/64; chị Hạnh sửa lệnh ipv6 address trên g0/1 thành 2001:db8:11::1/64, giữ nguyên link-local fe80::1. Sau đó PC-01 (MAC AA:00:00:00:00:01) có GUA và gateway nào?

- A. GUA 2001:db8:10:0:a800:ff:fe00:1, gateway fe80::1
- B. GUA 2001:db8:11:0:a800:ff:fe00:1, gateway 2001:db8:11::1
- C. GUA 2001:db8:10:0:a800:ff:fe00:1, gateway 2001:db8:11::1
- D. GUA 2001:db8:11:0:a800:ff:fe00:1, gateway fe80::1

**Đáp án: D**

**Giải thích:** PC ghép prefix mới trong RA với interface ID cũ nên GUA đổi sang `2001:db8:11:...`; gateway là link-local `fe80::1`, không phụ thuộc prefix nên giữ nguyên.

---

### Câu 3: Minh chạy kiểm tra thấy fe80::1 in ip_network('2001:db8:10::/64') trả False, liền kết luận PC-01 không thể đi ra ngoài qua gateway này. Kết luận sai ở đâu?

- A. Phép kiểm tra sai, fe80::1 thật ra thuộc 2001:db8:10::/64
- B. Gateway phải là địa chỉ IPv4 10.20.0.1 nên không cần kiểm tra
- C. Gateway link-local không cần thuộc prefix GUA; chỉ cần là link-local trên cùng link, và is_link_local của fe80::1 là True
- D. PC-01 không cần gateway vì IPv6 tự tìm đường ra ngoài

**Đáp án: C**

**Giải thích:** `fe80::1` nằm ngoài prefix `2001:db8:10::/64` là đúng, nhưng gateway IPv6 thường là link-local của router; mọi cổng IPv6 đều có link-local và PC tới được nó trên cùng link.
