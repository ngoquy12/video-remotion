# Hướng dẫn viết học liệu một lesson (môn An toàn và bảo mật thông tin)

Áp dụng cho Session 03 trở đi. Đọc hết tệp này trước khi viết.

## 0. Đường dẫn

- COURSE: `D:\Rikkei Education\video_remotion\hoc_lieu\An toan bao mat thong tin`
- Đặc tả: `COURSE\course_spec_ATBM_S01.md` (bối cảnh Sao Biển, nhân vật, thiết bị, địa chỉ, thuật ngữ), `COURSE\course_spec_ATBM_S03_S05.md` từ Session 06 thêm `COURSE\course_spec_ATBM_S06_S10.md`, từ Session 12 thêm `COURSE\course_spec_ATBM_S12_S17.md` (phạm vi và phạm vi cấm từng lesson, bối cảnh bổ sung, kết quả lệnh đã chạy thật, các chỗ nguồn chưa chính xác).
- Nguồn đã trích chữ: `C:\Users\Admin\AppData\Local\Temp\claude\25f24c17f105a4f6\7673e343-207a-4b89-a196-0b7688cdc849\scratchpad\docx\sNN.txt`; ảnh của nguồn: `...\scratchpad\docx\xNN\word\media\imageK.png` (thứ tự ảnh theo "Hình K" trong tệp chữ). Mở ảnh liên quan bằng Read để hiểu ý nguồn; không chép ảnh vào học liệu.
- Gói skill (SK): `C:\Users\Admin\AppData\Local\Temp\claude\25f24c17f105a4f6\7673e343-207a-4b89-a196-0b7688cdc849\scratchpad\skills`. Đọc `SK\skills\reading_generator\SKILL.md` (R6, R13-R15, R21, R24-R28), `SK\skills\quiz_generator\SKILL.md`, `SK\skills\reading_questions_generator\SKILL.md`.
- LESSON MẪU ĐÃ DUYỆT, đọc toàn bộ và làm đúng khuôn: `COURSE\Session 01 - Tong quan ve mang may tinh\Lesson 05 - Thiet bi mang va mien xung dot\` (Bai doc: reading.md, sim.html, sim.js, hero.svg, selftest.json; Cau hoi bai doc\reading_questions.md; Quizz lesson\quiz.md).

## 1. Tệp phải tạo trong thư mục lesson

```
Lesson NN - <ten khong dau>/
  Bai doc/          reading.md, hero.svg, sim.html, sim.js, selftest.json  -> dựng ra reading.html
  Cau hoi bai doc/  reading_questions.md
  Quizz lesson/     quiz.md  -> xuất Quizz_SessionSS_LessonNN.xlsx
```

## 2. reading.md

Bộ dựng chỉ hiểu Markdown đơn giản: `#`, `## N. ...`, `### N.M. ...`, đoạn văn một dòng, danh sách `- `, bảng `|`, khối ```text có `<!-- static title="..." -->` phía trước. Không viết HTML thô, không lồng danh sách.

- `# <Tiêu đề lesson nguyên văn nguồn>`; 5 mục `## 1.` đến `## 5.` như lesson mẫu.
- Mục 1: dòng `*Hình 1.1: ...*` (chèn hero.svg) + tối đa 3 đoạn ngắn: tình huống ở Sao Biển, hai rủi ro cụ thể, dẫn tới khái niệm của bài.
- Mục 2: 2.1, 2.2, 2.3, mỗi mục thêm đúng một ý (bảng + gạch đầu dòng in đậm thuật ngữ, thuật ngữ tiếng Anh có chú giải lần đầu); `### 2.4. Mô phỏng ...` gồm đúng MỘT đoạn văn.
- Mục 3: ngay dưới tiêu đề có `<!-- layout=cards -->`, một dòng nêu mỗi ví dụ áp dụng ý nào của Mục 2, rồi `### 3.1.`, `### 3.2.`, `### 3.3.`; mỗi mục con mở bằng `Tóm tắt: Áp dụng mục 2.x: ...` (≤ 20 từ) và `Yêu cầu bài toán: ...`; trong ví dụ nhắc lại dữ liệu, không viết "ở mục trên".
- Mục 4: 1-2 lỗi thường gặp, đủ 5 phần **Tình huống:** / **Chạy thử:** (kèm bảng từng dòng) / **Vì sao:** (nối về ý ở Mục 2) / **Cách sửa:**; rồi `### Bảng quyết định`.
- Mục 5: `**Học cùng AI (mức AI-1)**` + đúng 2 gạch đầu dòng (câu lệnh mẫu có ràng buộc không đưa đáp án; kiểm chứng đối chiếu dữ liệu cụ thể trong bài), ≤ 80 từ; đúng 2 câu `**Câu 1.**`/`**Câu 2.**` mỗi câu 4 phương án `- A. ...`; dòng `Tài liệu tham khảo` + danh sách `- Tên: URL` (URL thật, ví dụ Cisco Networking Academy https://www.netacad.com/courses/networking-basics , Cisco CCNA 200-301 Exam Topics https://learningnetwork.cisco.com/s/ccna-exam-topics , RFC trên https://www.rfc-editor.org/rfc/rfcNNNN khi đúng chủ đề); một dòng `Tự học thêm: ...`.
- Khung chạy Python (chỉ Session 05, 06, 07, 12, 13 theo đặc tả): `<!-- sandbox -->` ngay trên khối ```python, ngay sau là khối ```text chứa kết quả đúng y hệt khi chạy CPython. Tối đa 2 khung mỗi lesson. Chạy thật bằng `python -c` trước khi ghi kết quả.
- Độ dài: thời gian đọc ≤ 15 phút và ≤ 1.400 từ theo bộ đếm; mục tiêu 900-1.300 từ.
- selftest.json: `{"q1": {"answer": "B", "explanation": "..."}, "q2": {...}}`.
- hero.svg: SVG inline `viewBox="0 0 800 450"`, phẳng, bảng màu lesson mẫu (#fffdfc, #f7f4f3, #171719, #be111c, #15803d), nhãn tiếng Việt có dấu, không chữ tràn khung, không tiêu đề lớn trong ảnh.
- sim.html, sim.js: chép nguyên sim.html và phần "Bộ máy mô phỏng dùng chung" (từ `var simFrames` trở xuống, gồm `simInit`) trong sim.js của lesson mẫu; chỉ thay SIM_TITLES, SIM_NODES (tối đa 6 ô), SIM_DATA (2-4 tình huống, mỗi tình huống 3-6 bước, mỗi bước có cur/done/fail/ok/rows/msg).

## 3. reading_questions.md (câu hỏi bài đọc)

Đúng 3 câu trắc nghiệm một đáp án, bám dữ liệu riêng của bài đọc (tên thiết bị, địa chỉ, bảng, ví dụ), không trùng 2 câu tự kiểm tra. Câu 1 hỏi cơ chế của một dòng dữ liệu trích từ bài; câu 2 đổi một giá trị trong dữ liệu đó và hỏi kết quả mới; câu 3 là một kết luận sai hay một trường hợp biên, hỏi sai ở đâu. Không ghi nhãn mức độ trong câu hỏi. Khuôn bắt buộc (bộ đẩy LMS đọc đúng khuôn này):

```markdown
# Bộ câu hỏi kiểm tra bài đọc (Reading Comprehension Questions)

Mức AI: AI-0. Ba câu trắc nghiệm, mỗi câu một đáp án đúng.

### Câu 1: <câu hỏi một dòng>

- A. <phương án>
- B. <phương án>
- C. <phương án>
- D. <phương án>

**Đáp án: B**

**Giải thích:** <1-2 câu>

---

### Câu 2: ...
```

Đáp án ba câu không cùng một chữ cái.

## 4. quiz.md (quiz lesson)

Đúng khuôn `Quizz lesson/quiz.md` của lesson mẫu: 5 câu, tiêu đề `## Câu N (<nhãn> – <LOẠI>)` theo thứ tự SYNTAX "Nhận diện thành phần", EXECUTION_FLOW "Luồng hoạt động", CODE_TRACE "Đọc kết quả" (đọc một bảng hoặc đoạn dữ liệu cho sẵn trong câu), COMPARISON "So sánh", TRAP_PREDICTION "Lỗi thường gặp / dự đoán kết quả". Mỗi câu một khái niệm, tình huống cụ thể, 4 phương án dài tương đương, không "tất cả đều đúng/sai", đáp án rải đều A-D; có `**Đáp án: X**`, `**Giải thích:**`, `**Phản hồi khi chọn sai:**` (nêu khái niệm cần ôn; không viết "trong bài đọc", "theo bài học", "mục 2.1"). Câu hỏi đứng độc lập, không viện dẫn tài liệu, không trùng câu hỏi bài đọc và tự kiểm tra.

## 5. Ngôn ngữ

Tiếng Việt có dấu, giữ thuật ngữ tiếng Anh. Giọng kỹ thuật giản dị cho sinh viên trung bình. CẤM: emoji, ký hiệu mũi tên hay dấu tích Unicode, nhãn kiểu [NOTE], chữ in hoa toàn bộ, các từ: nhé, bẫy, thần thánh, bí kíp, tất tần tật, bảo bối, thân mến, thực chiến, gotcha, anti-pattern, khám phá, tuyệt vời, chinh phục, bứt phá, làm chủ, giải mã, hành trình, "hãy cùng", "như vậy chúng ta thấy", "thú vị là". Không bịa số liệu; không vượt cột "Phạm vi cấm thêm"; chỉ viết phát biểu kỹ thuật chắc chắn đúng; sửa các chỗ nguồn chưa chính xác theo mục 6 của đặc tả. Nội dung tấn công chỉ ở mức khái niệm và phòng ngừa, không có bước thực hiện.

## 6. Dựng và kiểm tra (bắt buộc, sửa đến khi đạt)

```
cd "/d/Rikkei Education/video_remotion/hoc_lieu/An toan bao mat thong tin"
export PYTHONIOENCODING=utf-8 KS26_SKILLS="$TEMP/claude/25f24c17f105a4f6/7673e343-207a-4b89-a196-0b7688cdc849/scratchpad/skills"
python build_reading.py "<...>/Bai doc"                 # dựng reading.html + đếm từ; dòng cuối phải là ĐẠT
python check_reading_page.py "<...>/Bai doc" --shot      # phải in ĐẠT (chạy cả khung Python nếu có)
python -I export_quiz_template.py "C:/Download/quiz_import_template (1).xlsx" "<...>/Quizz lesson/quiz.md"
```

Sau `--shot`, mở `Bai doc/_shot_desktop.png` bằng Read, tự xem bố cục và hình hero (chữ đè, tràn khung), sửa nếu cần, rồi XÓA ảnh. Không sửa các script, đặc tả, hướng dẫn này hay thư mục lesson khác. Không cài phần mềm.

## 7. Báo cáo cuối (ngắn)

Mỗi lesson: số từ, số phút, kết quả check, đáp án quiz (5 chữ), đáp án câu hỏi bài đọc (3 chữ), danh sách khái niệm chính đã dạy, và mọi chỗ phải suy diễn ngoài nguồn hoặc chưa làm được.
