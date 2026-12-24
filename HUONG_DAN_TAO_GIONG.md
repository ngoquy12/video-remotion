# Tạo giọng đọc bằng VieNeu-TTS (làm trong Terminal trên Mac)

Cài một lần (trong thư mục dự án):

    cd ~/Desktop/KS26_video_remotion
    python3 -m venv .venv
    source .venv/bin/activate
    python -m pip install -r requirements.txt

Cần Python 3.10 trở lên (`python3 --version`). Nếu thấp hơn: `brew install python@3.12` rồi dùng `python3.12 -m venv .venv`.
Lần chạy đầu, VieNeu tự tải mô hình (vài trăm MB).

Mỗi lần mở Terminal mới, chạy lại `cd ~/Desktop/KS26_video_remotion` và `source .venv/bin/activate`.

1. Xem các giọng có sẵn:  `python scripts/tao_giong.py --list`
2. Nghe thử và chọn giọng: `python scripts/tao_giong.py KICH_BAN_L01.md --sample`  (tệp nghe thử ở `public/thu_giong/`)
3. Tạo giọng cho cả bài:   `python scripts/tao_giong.py KICH_BAN_L01.md --voice "Tên giọng" --out public/l01`
4. Sửa một câu trong kịch bản rồi tạo lại riêng cảnh đó: thêm `--only 7`.

Muốn dùng giọng của chính anh: thu một đoạn 5-8 giây rõ tiếng (`giong_mau.wav`), rồi thay `--voice "..."` bằng `--clone giong_mau.wav`.
