# Hướng dẫn viết bài tập về nhà một session (môn An toàn và bảo mật thông tin)

Áp dụng cho Session 03 trở đi. Đọc hết trước khi viết.

## 0. Đầu vào

- `HUONG_DAN_VIET_LESSON.md` mục 0 (đường dẫn) và mục 5 (ngôn ngữ): áp dụng nguyên.
- Đặc tả: `course_spec_ATBM_S01.md` (bối cảnh Sao Biển) và `course_spec_ATBM_S03_S05.md` (phạm vi từng lesson của session).
- Nguồn của session: `...\scratchpad\docx\sNN.txt` (bài tập nguồn giao, nếu có, phải có mặt trong ngân hàng).
- MẪU ĐÃ DUYỆT, làm đúng khuôn: `Session 01 - Tong quan ve mang may tinh\Bai tap ve nha\de_bai.md` và `...\Tai lieu giang vien\ghi_chu_giang_vien.md`.
- Chuẩn: `SK\skills\exercise_generator\SKILL.md` mục 9 và `SK\chuan\KS26_AI_FIRST.md` mục 3.3.4.
- Bài đọc của các lesson trong session nếu đã có (`Lesson NN - ...\Bai doc\reading.md`): dùng lại đúng thuật ngữ, tên thiết bị, số liệu; chưa có thì bám đặc tả.

## 1. Đầu ra

- `Session NN - ...\Bai tap ve nha\de_bai.md`: ngân hàng 16 bài, 4 mức × 4 bài: Cơ bản C1-C4, Nâng cao N1-N4, Phân tích P1-P4, Sáng tạo S1-S4; nhóm theo mức như mẫu. Mỗi bài: tiêu đề `### C1. <tên>`, dòng `Mức AI: ...`, bối cảnh Sao Biển ngắn, đề 100-150 từ, `Đầu vào:`, `Đầu ra:` kèm bảng mẫu một dòng nếu đầu ra là bảng. KHÔNG có đáp án hay gợi ý lời giải trong đề.
- `Session NN - ...\Bai tap ve nha\Tai lieu giang vien\ghi_chu_giang_vien.md`: cơ cấu giao mặc định 6 bài (2 C, 2 N, 1 P, 1 S) và phương án thay thế; đáp án đầy đủ C, N (kèm thang điểm từng dòng, tổng 100); tiêu chí chấm P, S (tổng 100); lỗi hay gặp; mức AI từng bài.

## 2. Quy tắc

- Phạm vi: session này và Session 01 (và session trước đó đã có học liệu); trọng tâm là session này. Mỗi lesson của session có ít nhất 3 bài liên quan trong ngân hàng.
- Môn không lập trình: không starter code. C và N là bài có một đáp án đúng (bảng phân loại, tính, lần theo bản tin...), chấm theo đáp án. P là đọc hiểu, so sánh, phản biện. S là tự thiết kế, chấm theo 4 tiêu chí × 25 điểm.
- Ít nhất 1 bài mức P là bài phản biện câu trả lời "do AI sinh" (mức AI-2): đoạn trả lời có 3-4 lỗi có chủ đích của chủ đề, sinh viên chỉ lỗi kèm bằng chứng và điền bảng nhật ký giữ – sửa – loại bỏ; tài liệu giảng viên liệt kê đủ lỗi và đoạn đúng.
- Mức AI: C, N và bài tính toán ở mức AI-0; bài khảo sát, thiết kế mức AI-1; bài phản biện AI mức AI-2.
- Mọi con số, phép tính, kết quả lệnh trong đề và đáp án phải đúng: tự tính lại bằng `python -c` khi có phép tính; kết quả lệnh chỉ lấy từ đặc tả (mục kết quả ghi lại) hoặc ghi "minh họa".
- Nội dung bảo mật chỉ ở mức khái niệm, nhận biết, phòng ngừa; không có bài yêu cầu thực hiện tấn công.

## 3. Kiểm tra trước khi báo xong

- Đếm đủ 16 bài, đúng mã C1-S4; mỗi bài có "Mức AI", "Đầu vào", "Đầu ra".
- Quét từ cấm và ký hiệu Unicode như mục 5 của hướng dẫn lesson.
- Đối chiếu mọi đáp án C, N với đề (tên thiết bị, số, thứ tự) và chạy lại phép tính.

Báo cáo cuối (ngắn): danh sách 16 bài (mã, tên, lesson liên quan), cơ cấu giao mặc định, các phép tính đã chạy lại, chỗ suy diễn ngoài nguồn.
