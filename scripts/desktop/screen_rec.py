"""Quay một vùng màn hình Windows (PIL ImageGrab, 30 khung/giây) kèm nhật ký con trỏ cho Remotion.

Dùng cho cửa sổ gốc (bộ cài Inno Setup) và cảnh hai cửa sổ đặt cạnh nhau. Ảnh chụp màn hình không có con trỏ:
mọi thao tác chuột ghi vào nhật ký (toạ độ tính theo vùng quay) để ScreenClip vẽ lại con trỏ, vòng bấm, khoanh vùng.
Khung hình ghi theo đồng hồ thật: chụp chậm thì nhân bản khung trước, nên mốc nhật ký luôn khớp video.
pause()/resume(): bỏ qua đoạn chờ dài (thanh tiến trình); now() không tính phần tạm dừng.
freeze(): giữ khung cuối (ví dụ khi cửa sổ sắp đóng, tránh lộ màn hình phía sau).
"""
import io
import json
import shutil
import subprocess
import threading
import time
from pathlib import Path

from PIL import ImageGrab

import winui as W

ENGINE = Path(__file__).resolve().parents[2]
FFMPEG = str(ENGINE / "node_modules" / "@remotion" / "compositor-win32-x64-msvc" / "ffmpeg.exe")
FPS = 30


class ScreenRec:
    def __init__(self, out_dir: Path, meta: dict | None = None):
        self.out = Path(out_dir)
        self.out.mkdir(parents=True, exist_ok=True)
        self.meta = meta or {}
        self.t0 = None
        self.box = (0, 0, 2, 2)

    # ---------- quay ----------
    def start(self, seg, box):
        x, y, w, h = [int(v) for v in box]
        w -= w % 2
        h -= h % 2
        self.box = (x, y, w, h)
        self.seg, self.events, self.n = seg, [], 0
        self.paused, self.pause_at, self.frozen, self.last = 0.0, None, None, None
        self.mp4 = self.out / f"{seg}.mp4"
        # ffmpeg của Remotion không có bộ đọc rawvideo: ghi từng khung JPEG rồi ghép (bộ đọc image2) khi dừng
        self.fdir = self.out / f"_{seg}_frames"
        shutil.rmtree(self.fdir, ignore_errors=True)
        self.fdir.mkdir()
        self.run = True
        self.t0 = time.time()
        self.th = threading.Thread(target=self._loop, daemon=True)
        self.th.start()
        cx, cy = W.cursor()
        self.log("cursor", x=cx, y=cy, screen=True)
        self.wait(0.5)

    def _grab(self):
        x, y, w, h = self.box
        return ImageGrab.grab(bbox=(x, y, x + w, y + h)).convert("RGB")

    def _loop(self):
        while self.run:
            if self.pause_at is not None:
                time.sleep(0.01)
                continue
            target = int(self.now() * FPS) + 1
            if self.n < target:
                img = self.frozen or self._grab()
                self.last = img
                buf = io.BytesIO()
                img.save(buf, "JPEG", quality=93)
                data = buf.getvalue()
                while self.n < target:
                    (self.fdir / f"f{self.n:05d}.jpg").write_bytes(data)
                    self.n += 1
            time.sleep(0.004)

    def now(self):
        if self.t0 is None:
            return 0.0
        p = self.paused + ((time.time() - self.pause_at) if self.pause_at else 0)
        return time.time() - self.t0 - p

    def pause(self):
        self.pause_at = time.time()

    def resume(self):
        self.paused += time.time() - self.pause_at
        self.pause_at = None

    def freeze(self):
        self.frozen = self.last

    def stop(self):
        self.run = False
        self.th.join()
        subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", str(self.fdir / "f%05d.jpg"),
                        "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", str(self.mp4)], check=True)
        shutil.rmtree(self.fdir, ignore_errors=True)
        x, y, w, h = self.box
        dur = self.n / FPS
        (self.out / f"{self.seg}.json").write_text(json.dumps({"duration": round(dur, 3), "width": w, "height": h, **self.meta,
                                                               "events": self.events}, ensure_ascii=False, indent=1), encoding="utf-8")
        self.t0 = None
        print(f"Đoạn {self.seg}: {dur:.1f} giây ({w}x{h}) -> {self.mp4.name}", flush=True)

    # ---------- nhật ký (toạ độ màn hình -> toạ độ vùng quay) ----------
    def log(self, kind, screen=True, **kw):
        bx, by = self.box[0], self.box[1]
        if "x" in kw:
            kw["x"] = round(kw["x"] - bx, 1)
        if "y" in kw:
            kw["y"] = round(kw["y"] - by, 1)
        if kw.get("rect"):
            r = kw["rect"]
            kw["rect"] = [round(r[0] - bx, 1), round(r[1] - by, 1), round(r[2], 1), round(r[3], 1)]
        self.events.append({"t": round(self.now(), 3), "type": kind, **kw})

    def wait(self, s):
        time.sleep(max(0, s))

    # ---------- chuột thật (cửa sổ gốc) ----------
    def move(self, x, y, dur=0.6):
        x0, y0 = W.cursor()
        n = max(2, int(dur * 40))
        for i in range(1, n + 1):
            k = i / n
            e = 1 - (1 - k) ** 3
            cx, cy = x0 + (x - x0) * e, y0 + (y - y0) * e
            W.user32.SetCursorPos(int(cx), int(cy))
            if i % 2 == 0 or i == n:
                self.log("cursor", x=cx, y=cy)
            time.sleep(dur / n)

    def click(self, x, y, dur=0.6):
        self.move(x, y, dur)
        self.log("click", x=x, y=y)
        W.user32.mouse_event(W.MOUSEEVENTF_LEFTDOWN, 0, 0, 0, 0)
        time.sleep(0.06)
        W.user32.mouse_event(W.MOUSEEVENTF_LEFTUP, 0, 0, 0, 0)
        self.wait(0.3)

    # ---------- con trỏ vẽ lại (thao tác qua CDP, chuột thật không đi) ----------
    def vmove(self, x0, y0, x, y, dur=0.6):
        n = max(2, int(dur * 20))
        for i in range(1, n + 1):
            k = i / n
            e = 1 - (1 - k) ** 3
            self.log("cursor", x=x0 + (x - x0) * e, y=y0 + (y - y0) * e)
            time.sleep(dur / n)

    def key(self, label):
        self.log("key", combo=label)

    def focus(self, rect, label=None, zoom=True):
        self.log("focus", rect=list(rect), label=label, zoom=zoom)

    def unfocus(self):
        self.log("unfocus")
