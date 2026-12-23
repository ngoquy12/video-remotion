# Quiz Lesson 02 – Broadcast Domain và phân đoạn mạng

Mức AI: AI-0. Thời gian: 30 giây mỗi câu.

## Câu 1 (Nhận diện thành phần – SYNTAX)

Một kỹ thuật viên mô tả: "Phát một frame có MAC đích FF:FF:FF:FF:FF:FF, frame này lan tới những thiết bị nào thì tập thiết bị đó là một miền." Khái niệm được mô tả là gì?

- A. Collision domain, vùng mà tín hiệu gửi cùng lúc bị va chạm
- B. Broadcast domain, vùng mà một bản tin broadcast tới được
- C. Bảng MAC, danh sách địa chỉ MAC switch đã học theo cổng
- D. Bảng định tuyến, danh sách mạng mà router biết đường tới

**Đáp án: B**

**Giải thích:** Broadcast domain là vùng mạng mà một bản tin broadcast tới được; giới hạn của nó là nơi broadcast dừng lại, thường là cổng router.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại định nghĩa broadcast domain và phân biệt với collision domain: một miền xét va chạm tín hiệu, miền kia xét phạm vi lan của broadcast.

## Câu 2 (Luồng hoạt động – EXECUTION_FLOW)

Máy A nối switch S1; S1 nối switch S2; S2 nối cổng 1 của router R. Cổng 2 của R nối switch S3 có máy B. Máy A phát một broadcast. Bản tin đi theo trình tự nào?

- A. S1 gửi thẳng tới máy B, sau đó mới gửi tràn ra S2
- B. S1 gửi tràn, S2 gửi tràn, R chuyển tiếp sang cổng 2, S3 gửi tới B
- C. S1 hủy bản tin vì chưa biết máy đích nằm ở cổng nào
- D. S1 gửi tràn, S2 gửi tràn, R nhận ở cổng 1 và không chuyển sang cổng 2

**Đáp án: D**

**Giải thích:** Hai switch đều gửi tràn broadcast ra mọi cổng trừ cổng vào nên bản tin tới cổng 1 của R. Router mặc định không chuyển tiếp broadcast sang cổng khác, nên S3 và máy B không nhận.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách switch xử lý broadcast (gửi tràn) và vai trò của router (không chuyển tiếp broadcast giữa các cổng).

## Câu 3 (Đọc kết quả – CODE_TRACE)

Sơ đồ một văn phòng:

```text
Router R
  cổng 1 -- Switch SW-A -- 6 máy tính
  cổng 2 -- Hub H       -- 4 máy tính
  cổng 3 -- Router R2 (đường nối riêng giữa hai router)
```

Không có cấu hình đặc biệt nào khác. Sơ đồ này có bao nhiêu broadcast domain tính từ các cổng của R?

- A. 3 broadcast domain, mỗi cổng router một miền
- B. 1 broadcast domain, vì cả văn phòng chung một router
- C. 10 broadcast domain, mỗi máy tính một miền
- D. 7 broadcast domain, gồm 6 cổng switch và 1 hub

**Đáp án: A**

**Giải thích:** Mỗi cổng router nối một mạng là một broadcast domain: cổng 1, cổng 2 và đường nối sang R2. Switch và hub không làm tăng số broadcast domain.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại cách đếm broadcast domain: đếm số mạng mà router nối tới, switch và hub không chia miền quảng bá.

## Câu 4 (So sánh – COMPARISON)

So sánh switch và router về cách chia hai loại miền, phát biểu nào đúng?

- A. Switch chia cả collision domain và broadcast domain theo cổng; router không chia gì
- B. Switch không chia miền nào; router chỉ chia collision domain theo cổng
- C. Switch chia collision domain theo cổng nhưng không chia broadcast domain; router chia cả hai
- D. Switch chia broadcast domain theo cổng; router chia collision domain theo cổng

**Đáp án: C**

**Giải thích:** Mỗi cổng switch là một collision domain, nhưng switch gửi tràn broadcast nên mọi cổng chung một broadcast domain. Mỗi cổng router vừa là một collision domain vừa là một broadcast domain.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại bảng so sánh hub, switch, router theo hai loại miền: chỉ thiết bị tầng 3 mới chia broadcast domain.

## Câu 5 (Lỗi thường gặp / dự đoán kết quả – TRAP_PREDICTION)

Phòng có 30 máy nối vào một hub, mạng chậm vì nhiều broadcast. Kỹ thuật viên thay hub bằng một switch 48 cổng, không cấu hình gì thêm, và tin rằng broadcast sẽ chỉ tới máy đích. Kết quả thực tế ra sao?

- A. Broadcast chỉ tới máy đích vì switch tra bảng MAC cho mọi frame
- B. Broadcast không còn phát sinh vì switch chặn mọi bản tin broadcast
- C. Va chạm tăng lên vì switch có nhiều cổng hơn hub
- D. Va chạm giảm, nhưng mỗi broadcast vẫn tới cả 29 máy còn lại

**Đáp án: D**

**Giải thích:** Switch tách mỗi cổng thành một collision domain nên va chạm giảm. Nhưng switch gửi tràn broadcast ra mọi cổng trừ cổng vào, nên 30 máy vẫn chung một broadcast domain.

**Phản hồi khi chọn sai:** Chưa chính xác. Ôn lại khác biệt giữa collision domain và broadcast domain: muốn giảm phạm vi broadcast phải phân đoạn mạng bằng router, thay hub bằng switch là chưa đủ.
