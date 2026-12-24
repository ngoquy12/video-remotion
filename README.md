# Bộ máy dựng video bài học KS26

Dựng video bài học cho Rikkei Education: giọng đọc tiếng Việt tạo bằng VieNeu-TTS, hình dựng bằng Remotion (React). Cả hai chạy trên máy, không cần GPU.

## Cài đặt

Cần Node.js 18 trở lên và Python 3.10 trở lên.

- **Windows:** [HUONG_DAN_WINDOWS.md](HUONG_DAN_WINDOWS.md)
- **Mac:** [HUONG_DAN_CAI_DAT.md](HUONG_DAN_CAI_DAT.md) (Remotion), rồi [HUONG_DAN_TAO_GIONG.md](HUONG_DAN_TAO_GIONG.md) (giọng đọc)

Tóm tắt, chạy trong thư mục dự án:

```
npm ci
python -m venv .venv
```

Kích hoạt `.venv` (Windows: `.\.venv\Scripts\Activate.ps1`, Mac: `source .venv/bin/activate`), rồi:

```
python -m pip install -r requirements.txt
npm run test-render
```

Cài đúng thì có tệp `out/test.mp4` dài 3 giây.

## Dựng video một bài

Mỗi bài có một thư mục `Video`:

```
hoc_lieu/<Môn>/[<Session>/]<Lesson>/Video/
    KICH_BAN_THU_AM.md    lời đọc, cũng là phụ đề
    scenes.tsx            phần hình của từng phân cảnh
```

Bài mẫu đã dựng được: `hoc_lieu/Cau truc du lieu va giai thuat I/Lesson 01 - Gioi thieu mon hoc va vai tro cua thuat toan`.

Các lệnh dưới đây chạy khi đã kích hoạt `.venv`. Thay `<Lesson>` bằng đường dẫn thư mục bài, để trong dấu ngoặc kép.

| Việc | Lệnh |
|---|---|
| Kiểm tra bài trước khi dựng | `python scripts/check_lesson.py "<Lesson>"` |
| Xem trước ảnh từng cảnh | `python scripts/preview_lesson.py "<Lesson>" out/xem_truoc` |
| Dựng lần đầu sau khi clone (tạo lại toàn bộ giọng) | `python scripts/make_video.py "<Lesson>" --voice "Hải Đăng" --revoice` |
| Dựng lại, giữ giọng đang có | `python scripts/make_video.py "<Lesson>"` |
| Tạo lại giọng cảnh 3 và 7 rồi dựng | `python scripts/make_video.py "<Lesson>" --only 3,7` |
| Xem danh sách giọng | `python scripts/tao_giong.py --list` |

`make_video.py` ghi `video.mp4`, `voice/` và `review/` vào thư mục `Video`. Giọng chỉ được tạo lại khi chưa có `voice/timeline.json`, khi kịch bản mới hơn tệp đó, hoặc khi dùng `--revoice` hay `--only`. Git không lưu tệp `.wav`, nên lần đầu sau khi clone phải dùng `--revoice`.

Lưu ý:

- `make_video.py` chép bài đang dựng vào `src/current`, nên Git sẽ báo hai tệp ở đó thay đổi. Muốn trả về như cũ: `git restore src/current`.
- Logo được tải từ mạng khi dựng, nên máy cần có Internet.

## Sửa phát âm

Tạo `phien_am.json` trong thư mục môn học, bài hoặc `Video`. Script dùng tệp gần kịch bản nhất, và phụ đề vẫn giữ chữ gốc:

```json
{
  "do AI": "do ây ai"
}
```

Chỉ thêm cụm mà giọng đọc sai. VieNeu tự đọc đúng phần lớn từ tiếng Anh thông dụng.

## Cấu trúc thư mục

| Thư mục | Nội dung |
|---|---|
| `src/lib` | Bộ thành phần hình dùng chung: khung cảnh, mã nguồn, mô phỏng thuật toán, giao diện web |
| `src/current` | Bài đang được nạp để dựng |
| `scripts` | Tạo giọng, kiểm tra, dựng video, tạo popup, quay màn hình |
| `hoc_lieu` | Học liệu theo môn, session và bài |
| `output_lms` | Nội dung xuất ra để đưa lên LMS |
| `models` | Mô hình giọng đọc, tự tải lần đầu (khoảng 540 MB) |

## Không lưu trong Git

`node_modules`, `.venv`, `models`, `out`, cùng `video.mp4`, `voice/*.wav` và `review/` của từng bài. Giọng tạo lại sẽ hơi khác bản cũ, nên hãy sao lưu riêng video và âm thanh cần giữ.
