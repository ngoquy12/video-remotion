"""Hàng đợi dựng video: mỗi tệp queue/<tên>.ready chứa đường dẫn một thư mục Lesson đã kiểm đạt.
Lần lượt: make_video.py (tạo giọng + dựng + ảnh soát) -> tao_popup.py (ghi thời điểm, xuất Excel).
Kết quả: queue/<tên>.done hoặc queue/<tên>.fail (kèm log). Dừng khi có queue/STOP và hàng đợi trống.

    python scripts/render_queue.py
"""
import subprocess
import sys
import time
from pathlib import Path

for _s in (sys.stdout, sys.stderr):
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

ENGINE = Path(__file__).resolve().parent.parent
Q = ENGINE / "queue"
Q.mkdir(exist_ok=True)


def main():
    while True:
        ready = sorted(Q.glob("*.ready"), key=lambda p: p.stat().st_mtime)
        if not ready:
            if (Q / "STOP").exists():
                print("Hàng đợi trống, dừng.", flush=True)
                return
            time.sleep(20)
            continue
        job = ready[0]
        lesson = job.read_text(encoding="utf-8").strip()
        name = job.stem
        running = job.with_suffix(".running")
        job.rename(running)
        log = Q / f"{name}.log"
        t0 = time.time()
        print(f"{time.strftime('%H:%M')} BẮT ĐẦU {name}", flush=True)
        with open(log, "w", encoding="utf-8") as lf:
            r1 = subprocess.run([sys.executable, "scripts/make_video.py", lesson], cwd=ENGINE, stdout=lf, stderr=subprocess.STDOUT)
            r2 = subprocess.run([sys.executable, "scripts/tao_popup.py", lesson], cwd=ENGINE, stdout=lf, stderr=subprocess.STDOUT) if r1.returncode == 0 else r1
        ok = r1.returncode == 0 and r2.returncode == 0
        running.rename(Q / f"{name}.{'done' if ok else 'fail'}")
        print(f"{time.strftime('%H:%M')} {'XONG' if ok else 'LỖI'} {name} ({(time.time() - t0) / 60:.1f} phút)", flush=True)


if __name__ == "__main__":
    main()
