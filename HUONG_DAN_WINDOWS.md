# Cài đặt trên Windows (làm một lần)

Các lệnh dưới đây chạy trong PowerShell.

## 1. Chuẩn bị

Cài [Node.js](https://nodejs.org) (18 trở lên), [Python](https://www.python.org/downloads/) (3.10 trở lên, đánh dấu "Add python.exe to PATH") và [Git](https://git-scm.com/download/win). Kiểm tra:

```powershell
node -v
python --version
git --version
```

## 2. Đặt dự án ở đường dẫn ngắn

Windows mặc định không mở được tệp có đường dẫn dài quá 260 ký tự, mà thư viện của dự án đã dùng tới khoảng 145. Vì vậy đường dẫn thư mục dự án **không nên quá 100 ký tự**, ví dụ `C:\video-remotion`.

```powershell
git clone https://github.com/ngoquy12/video-remotion C:\video-remotion
cd C:\video-remotion
```

Mọi lệnh sau đây phải chạy trong thư mục này. Mỗi lần mở cửa sổ PowerShell mới, chạy lại lệnh `cd`.

## 3. Cài Remotion và dựng thử

```powershell
npm ci
npm run test-render
```

Lần đầu Remotion tải thêm trình duyệt dựng hình (khoảng 120 MB). Thành công khi có tệp `out\test.mp4` dài 3 giây.

## 4. Cài phần tạo giọng

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python scripts/tao_giong.py --list
```

Lệnh cuối tải mô hình giọng đọc ở lần đầu (khoảng 540 MB), rồi in danh sách giọng. Mỗi lần mở PowerShell mới, chạy lại lệnh `Activate.ps1`.

Chỉ khi dùng các script quay màn hình trong `scripts/desktop` và `scripts/figma` mới cần thêm:

```powershell
python -m playwright install chromium
```

## 5. Dựng một bài

```powershell
python scripts/make_video.py "hoc_lieu/Cau truc du lieu va giai thuat I/Lesson 01 - Gioi thieu mon hoc va vai tro cua thuat toan" --voice "Hải Đăng" --revoice
```

Lần đầu sau khi clone phải có `--revoice`: Git có lưu mốc thời gian nhưng không lưu tệp âm thanh, nên thiếu cờ này script sẽ tưởng đã có giọng. Những lần sau bỏ `--revoice` để giữ nguyên giọng.

Video nằm ở `Video\video.mp4` trong thư mục bài. Một bài 4–5 phút mất khoảng 4 phút để dựng, chưa tính thời gian tạo giọng, và nhanh chậm tùy máy.

## Lỗi thường gặp

| Thông báo | Nguyên nhân và cách xử lý |
|---|---|
| `Could not read package.json` (`ENOENT`, `-4058`) | Đang đứng sai thư mục. Chạy `cd` vào thư mục dự án. |
| `Failed to launch the browser process` … `ENOENT` | Đường dẫn dự án quá dài. Chuyển sang thư mục ngắn hơn rồi chạy lại `npm ci`. |
| `External data path does not exist` | Cũng do đường dẫn quá dài, khi tạo giọng. |
| `'tokenizers.Tokenizer' object has no attribute 'encode'` | Bản `tokenizers` quá mới. Chạy lại `python -m pip install -r requirements.txt`. |
| `running scripts is disabled on this system` | PowerShell chặn script. Không cần kích hoạt `.venv`: thay `python` bằng `.\.venv\Scripts\python.exe`, và `npm` bằng `npm.cmd`. |
| Dựng lỗi vì không tìm thấy `canh01.wav` | Có mốc thời gian nhưng chưa có âm thanh. Chạy lại với `--revoice`. |
| `Kịch bản chưa đạt` | Câu đầu một phân cảnh chưa phải câu nối. Sửa cảnh được nêu trong thông báo. |
| `Error opening output file … sheet.jpg` khi dựng | Không ảnh hưởng tới video. Script tự chuyển sang tạo `review\sheet.html`. |

Các tệp `scripts/chay_*.sh` đang ghi cố định đường dẫn trên Mac nên chưa chạy được trên Windows. Dùng `make_video.py` cho từng bài hoặc từng Session.
