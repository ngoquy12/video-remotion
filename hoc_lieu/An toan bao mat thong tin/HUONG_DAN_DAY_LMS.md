# Hướng dẫn đẩy một session lên LMS qua MCP (môn An toàn và bảo mật thông tin)

## 0. Thông tin cố định

- Môn: "An toàn và bảo mật thông tin", mã `RCA_CCNA`, courseId `6af582e848f6d6e391e2768a`.
- Loại buổi "Lý thuyết": typeId `6a9064fbbc483057c127f64a`.
- Công cụ MCP (nạp bằng ToolSearch, query `select:mcp__rikkei__lms_get_course_outline,mcp__rikkei__lms_create_session,mcp__rikkei__lms_create_lesson,mcp__rikkei__lms_set_lesson_reading,mcp__rikkei__lms_add_homework,mcp__rikkei__lms_get_lesson_content`).
- COURSE: `D:\Rikkei Education\video_remotion\hoc_lieu\An toan bao mat thong tin`.

## 1. Chuẩn bị dữ liệu

```
cd "/d/Rikkei Education/video_remotion/hoc_lieu/An toan bao mat thong tin"
python -I make_lms_payload.py "<thư mục Session NN - ...>" "<thư mục tạm>/lms_sNN"
```

Mỗi lesson ra `L<NN>.md` (bài đọc Markdown sạch) và `L<NN>_q.json` (3 câu hỏi bài đọc trắc nghiệm). Script dừng nếu tệp câu hỏi không đúng khuôn: khi đó báo lại, không tự sửa học liệu.

## 2. Tránh tạo trùng

Gọi `lms_get_course_outline` trước. Nếu đã có session cùng số (ví dụ "Session 03: ..."), dùng lại sessionId đó; lesson nào đã có cùng tên thì dùng lại lessonId (`set_lesson_reading` ghi đè, không tạo trùng); bài tập về nhà nào đã có cùng tiêu đề thì bỏ qua, không tạo lại.

## 3. Đẩy

1. `lms_create_session`: courseId như trên, `name` = "Session NN: <tên session có dấu>", `position` = NN, `typeId` lý thuyết, `description` = 1-2 câu mục tiêu buổi (lấy từ đặc tả).
2. Mỗi lesson: `lms_create_lesson` với `name` = "Lesson NN: <tiêu đề nguyên văn>".
3. Mỗi lesson: `lms_set_lesson_reading` với `format` = "markdown", `content` = toàn văn `L<NN>.md` (chép đúng, không tóm tắt, không sửa), `questions` = mảng trong `L<NN>_q.json` (chép đúng).
4. Bài tập về nhà: mỗi bài trong `Bai tap ve nha\de_bai.md` một lần `lms_add_homework`:
   - `title` = "<Mã>. <Tên bài> (<Cơ bản|Nâng cao|Phân tích|Sáng tạo>)".
   - `difficultyLevel`: C = EASY, N = MEDIUM, P = GOOD, S = EXCELLENT. `expectedTime` (phút): C 10, N 15, P 20-25, S 40.
   - `description` = nguyên đề bài của bài đó (Mức AI, bối cảnh, đề, Đầu vào, Đầu ra, bảng mẫu), thêm dòng cuối "**Cách nộp:** một tệp `.md` hoặc `.docx`." nếu đề chưa có. Đề phải tự đứng được: nếu đề dựa vào "bối cảnh chung" ở đầu `de_bai.md` thì chèn 1-2 câu bối cảnh cần thiết.
   - `gradingCriteria` = thang điểm và tiêu chí chấm của bài đó lấy từ `ghi_chu_giang_vien.md`, KHÔNG kèm đáp án, lời giải hay danh sách lỗi cài sẵn (sinh viên có thể thấy trường này).
5. Không đẩy: quiz lesson (MCP không có công cụ), tài liệu giảng viên, bản HTML.

## 4. Kiểm tra

- `lms_get_course_outline`: session đúng vị trí, đủ lesson (`hasReading` = true), đủ 16 bài tập.
- `lms_get_lesson_content` cho mỗi lesson (maxChars 1500): bài đọc bắt đầu đúng Mục 1, `questionCount` = 3.
- Ghi vào cuối `course_spec_ATBM_S03_S05.md` một mục "Trạng thái trên LMS – Session NN" gồm sessionId, lessonId từng lesson, số bài tập, ngày đẩy.

Báo cáo cuối (ngắn): sessionId, bảng lesson (tên, lessonId, độ dài bài đọc, số câu hỏi), số bài tập đã tạo, mọi lỗi gặp phải.
