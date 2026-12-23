"""Thư viện điều khiển Figma (Chrome thường mở bởi figma_chrome.py, cổng 9333) để quay video thao tác.

- Đọc tọa độ thật của lớp qua Plugin API có sẵn trong trang (window.figma): node_rect(tên) -> khung trên màn hình.
- Mọi thao tác chuột đi qua Rec: di chuyển mượt, ghi nhật ký (thời điểm, vị trí, bấm) để Remotion vẽ con trỏ,
  vòng bấm, zoom và khoanh vùng (ảnh screencast của Chrome không có con trỏ chuột).
- Quay bằng CDP Page.startScreencast: mỗi đoạn lưu khung hình JPEG kèm thời điểm, rồi ghép thành mp4 30 fps.
"""
import json
import math
import shutil
import subprocess
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

for _s in (sys.stdout, sys.stderr):
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

W, H = 1920, 1080
ENGINE = Path(__file__).resolve().parents[2]
_FF_EXE = ENGINE / "node_modules" / "@remotion" / "compositor-win32-x64-msvc" / "ffmpeg.exe"
# Gọi thẳng ffmpeg.exe của Remotion khi có (qua npx.cmd thì dấu "=" trong bộ lọc bị cmd làm hỏng).
FFMPEG = [str(_FF_EXE)] if _FF_EXE.exists() else [shutil.which("npx") or "npx", "remotion", "ffmpeg"]  # ffmpeg đầy đủ của Remotion (bản của Playwright thiếu concat, libx264)


def connect(p, file_key: str):
    b = p.chromium.connect_over_cdp("http://127.0.0.1:9333")
    ctx = b.contexts[0]
    page = next(x for x in ctx.pages if file_key in x.url)
    page.bring_to_front()
    page.set_viewport_size({"width": W, "height": H})
    return page


def js(page, code: str, arg=None):
    return page.evaluate(code, arg)


def node_rect(page, name: str, inside: str | None = None):
    """Khung (x, y, w, h) trên màn hình của lớp đầu tiên tên `name` (trong lớp `inside` nếu có)."""
    return js(page, """([name, inside]) => {
      const f = window.figma;
      let scope = f.currentPage;
      if (inside) scope = f.currentPage.findOne(n => n.name === inside) || scope;
      const n = scope.name === name ? scope : scope.findOne(n => n.name === name);
      if (!n) return null;
      const b = n.absoluteBoundingBox; const vb = f.viewport.bounds; const z = f.viewport.zoom;
      const c = document.querySelector('canvas').getBoundingClientRect();
      return [c.left + (b.x - vb.x) * z, c.top + (b.y - vb.y) * z, b.width * z, b.height * z];
    }""", [name, inside])


def el_rect(page, label: str, tag: str = "", nth: int = 0, region=None):
    """Khung (x, y, w, h) của phần tử giao diện theo aria-label hoặc chữ hiển thị (khớp nguyên văn).
    region: (x0, y0, x1, y1) giới hạn vùng tìm (ví dụ bảng Design bên phải)."""
    return js(page, """([label, tag, nth, region]) => {
      const els = [...document.querySelectorAll(tag || 'button,input,label,[role],[aria-label],span,div,h3')].filter(el => {
        const t = (el.getAttribute('aria-label') || '').trim() || (el.tagName === 'INPUT' ? (el.value || '').trim() : '') || ((el.children.length === 0 || el.tagName === 'BUTTON') ? (el.innerText || '').trim() : '');
        if (t !== label) return false;
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) return false;
        if (region && (r.left < region[0] || r.top < region[1] || r.right > region[2] || r.bottom > region[3])) return false;
        return true;
      });
      const el = els[nth]; if (!el) return null;
      const r = el.getBoundingClientRect(); return [r.left, r.top, r.width, r.height];
    }""", [label, tag, nth, region])


def center(r):
    return (r[0] + r[2] / 2, r[1] + r[3] / 2)


class Rec:
    """Điều khiển chuột/phím có ghi nhật ký; quay từng đoạn bằng CDP screencast."""

    def __init__(self, page, out_dir: Path, scale: float = 1.0, meta: dict | None = None):
        # scale: hệ số đổi toạ độ trang (CSS px) sang điểm ảnh khung hình (ví dụ VS Code zoom 1,2 -> 1.2).
        # meta: trường thêm vào tệp json của đoạn (maxScale, bg...).
        self.scale = scale
        self.meta = meta or {}
        self.page = page
        self.out = out_dir
        self.out.mkdir(parents=True, exist_ok=True)
        self.cdp = page.context.new_cdp_session(page)
        self.paused, self.pause_at = 0.0, None
        self.pos = (W / 2, H / 2)
        self.t0 = None
        self.events = []
        self.frames = []
        self.cdp.on("Page.screencastFrame", self._frame)

    # ---------- quay ----------
    def _frame(self, ev):
        if self.t0 is not None and self.pause_at is None:
            self.frames.append((ev["metadata"]["timestamp"] - self.paused, ev["data"]))
        try:
            self.cdp.send("Page.screencastFrameAck", {"sessionId": ev["sessionId"]})
        except Exception:
            pass

    def now(self):
        if not self.t0:
            return 0.0
        return time.time() - self.t0 - self.paused - ((time.time() - self.pause_at) if self.pause_at else 0)

    def pause(self):
        """Bỏ qua đoạn chờ (tải mạng, cài đặt): không ghi khung, now() không tính phần này (video cắt qua)."""
        if self.pause_at is None:
            self.pause_at = time.time()

    def resume(self):
        if self.pause_at is not None:
            self.paused += time.time() - self.pause_at
            self.pause_at = None

    def start(self, seg: str):
        self.seg, self.events, self.frames = seg, [], []
        self.paused, self.pause_at = 0.0, None
        self.t0 = time.time()
        self.cdp.send("Page.startScreencast", {"format": "jpeg", "quality": 92, "maxWidth": W, "maxHeight": H, "everyNthFrame": 1})
        self.log("cursor", x=self.pos[0], y=self.pos[1])
        self.wait(0.6)

    def stop(self, hold=0.8):
        self.wait(hold)
        self.resume()
        end = time.time() - self.paused
        self.cdp.send("Page.stopScreencast")
        self.page.wait_for_timeout(300)
        t0 = self.t0
        self.t0 = None
        d = self.out / self.seg
        if d.exists():
            shutil.rmtree(d)
        d.mkdir()
        import base64
        lst = []
        frames = sorted(self.frames)
        for i, (ts, data) in enumerate(frames):
            f = d / f"f{i:05d}.jpg"
            f.write_bytes(base64.b64decode(data))
            lst.append((f, max(0.0, ts - t0)))
        # Danh sách ghép cho ffmpeg: xếp mỗi khung vào ô 1/30 giây theo đúng thời điểm chụp (khung dồn cùng ô thì giữ khung sau),
        # thời lượng = khoảng tới ô kế tiếp. Không ép tối thiểu 1/30 giây cho từng khung (làm video dài dần, lệch giọng).
        total = end - t0
        slots = {}
        for f, t in lst:
            slots[int(round(t * 30))] = f
        if 0 not in slots:  # khung đầu phủ từ 0
            slots[0] = slots[min(slots)]
        keys = sorted(slots)
        last = max(keys[-1] + 1, int(round(total * 30)))
        lines = []
        for i, k in enumerate(keys):
            nk = keys[i + 1] if i + 1 < len(keys) else last
            lines.append(f"file '{slots[k].as_posix()}'\nduration {(nk - k) / 30:.5f}")
        lines.append(f"file '{slots[keys[-1]].as_posix()}'")
        (d / "list.txt").write_text("\n".join(lines), encoding="utf-8")
        mp4 = self.out / f"{self.seg}.mp4"
        subprocess.run([*FFMPEG, "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(d / "list.txt"),
                        "-fps_mode", "cfr", "-r", "30", "-vf", "crop=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "16", str(mp4)],
                       cwd=ENGINE, check=True)
        from PIL import Image
        fw, fh = Image.open(lst[0][0]).size
        (self.out / f"{self.seg}.json").write_text(json.dumps({"duration": round(total, 3), "width": fw, "height": fh, **self.meta, "events": self.events},
                                                              ensure_ascii=False, indent=1), encoding="utf-8")
        shutil.rmtree(d)
        print(f"Đoạn {self.seg}: {total:.1f} giây, {len(lst)} khung -> {mp4.name}", flush=True)

    def log(self, kind, **kw):
        sc = self.scale
        for k in ("x", "y"):
            if isinstance(kw.get(k), (int, float)) and not isinstance(kw.get(k), bool):
                kw[k] = kw[k] * sc
        if isinstance(kw.get("rect"), (list, tuple)):
            kw["rect"] = [v * sc for v in kw["rect"]]
        self.events.append({"t": round(self.now(), 3), "type": kind, **{k: (round(v, 1) if isinstance(v, float) else v) for k, v in kw.items()}})

    # ---------- thao tác ----------
    def wait(self, s):
        self.page.wait_for_timeout(int(s * 1000))

    def move(self, x, y, dur=0.7):
        x0, y0 = self.pos
        n = max(2, int(dur * 15))
        for i in range(1, n + 1):
            k = i / n
            e = 1 - (1 - k) ** 3
            cx, cy = x0 + (x - x0) * e, y0 + (y - y0) * e
            self.page.mouse.move(cx, cy)
            if i % 2 == 0 or i == n:
                self.log("cursor", x=cx, y=cy)
            self.page.wait_for_timeout(int(dur * 1000 / n))
        self.pos = (x, y)

    def click(self, x, y, dur=0.7, double=False):
        self.move(x, y, dur)
        self.log("click", x=x, y=y, double=double)
        if double:
            self.page.mouse.dblclick(x, y)
        else:
            self.page.mouse.click(x, y)
        self.wait(0.35)

    def drag(self, x1, y1, x2, y2, dur=1.2):
        self.move(x1, y1)
        self.log("down", x=x1, y=y1)
        self.page.mouse.down()
        self.wait(0.2)
        x0, y0 = x1, y1
        n = max(2, int(dur * 18))  # Figma cần đủ bước di chuyển để nhận khung đích; Remotion nội suy con trỏ
        for i in range(1, n + 1):
            k = i / n
            e = 0.5 - math.cos(math.pi * k) / 2
            cx, cy = x0 + (x2 - x0) * e, y0 + (y2 - y0) * e
            self.page.mouse.move(cx, cy)
            self.log("cursor", x=cx, y=cy)
            self.page.wait_for_timeout(int(dur * 1000 / n))
        self.page.mouse.move(x2 + 2, y2 + 2)  # rê nhẹ trên đích rồi dừng để Figma tô viền khung đích
        self.wait(0.35)
        self.page.mouse.up()
        self.log("up", x=x2, y=y2)
        self.pos = (x2, y2)
        self.wait(0.4)

    def key(self, combo, label=None):
        self.log("key", combo=label or combo)
        self.page.keyboard.press(combo)
        self.wait(0.5)

    def type(self, text, delay=0.09):
        self.log("type", text=text)
        self.page.keyboard.type(text, delay=int(delay * 1000))
        self.wait(0.3)

    def focus(self, rect, label=None, zoom=True, hold=None):
        """Đánh dấu vùng cần chú ý (Remotion zoom vào và khoanh vùng). rect: (x, y, w, h) trên màn hình."""
        self.log("focus", rect=[round(v, 1) for v in rect], label=label, zoom=zoom)
        if hold:
            self.wait(hold)

    def unfocus(self):
        self.log("unfocus")
