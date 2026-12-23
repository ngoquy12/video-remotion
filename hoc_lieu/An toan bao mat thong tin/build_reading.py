"""Dựng reading.html cho một lesson và đo thời lượng đọc.
    python build_reading.py "<.../Bai doc>" [--first]
Dùng bộ dựng md_to_reading_html.py của gói skill KS26 (biến môi trường KS26_SKILLS trỏ tới thư mục gói).
Bài không có khung chạy (<!-- sandbox -->): gỡ thẻ nạp Pyodide khỏi trang (R11 của reading_generator)."""
import os, re, subprocess, sys
from pathlib import Path
sys.stdout.reconfigure(encoding="utf-8")
skills = Path(os.environ["KS26_SKILLS"]) / "skills" / "reading_generator" / "scripts"
folder = Path(sys.argv[1])
env = dict(os.environ, PYTHONIOENCODING="utf-8")
subprocess.run([sys.executable, str(skills / "md_to_reading_html.py"), str(folder)], check=True, env=env)
page = folder / "reading.html"
t = page.read_text(encoding="utf-8")
if "<!-- sandbox" not in (folder / "reading.md").read_text(encoding="utf-8"):
    t = re.sub(r'<script src="https://cdn\.jsdelivr\.net/pyodide/[^"]+"></script>\n?', "", t)
else:
    t = t.replace("xem chi tiết.", "xem chi tiết và chạy mã.")
t = t.replace("xem chi tiết và chạy mã.", "xem chi tiết.")
page.write_text(t, encoding="utf-8")
args = [sys.executable, str(skills / "dem_thoi_luong.py"), str(folder / "reading.md")] + [a for a in sys.argv[2:] if a == "--first"]
sys.exit(subprocess.run(args, env=env).returncode)
