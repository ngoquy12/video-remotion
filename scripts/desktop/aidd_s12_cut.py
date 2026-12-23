"""Cắt đoạn quay thô của lab Session 12 (AIDD) thành clipNN.mp4 + clipNN.json canh theo giọng đọc.

    python aidd_s06_cut.py sheet T1 T2 [BƯỚC]      # ảnh ghép khung hình (giây tính từ lúc bắt đầu quay) để soát
    python aidd_s06_cut.py frame T out.png          # một khung
    python aidd_s06_cut.py build VOICE_DIR [--only 03,05]

Mỗi cảnh khai báo trong CUTS: đoạn thô [từ, đến] và các mốc neo (cụm từ trong lời đọc -> giây thô).
Giữa hai mốc, đoạn thô được co giãn cho vừa khoảng lời đọc: dài hơn thì tua nhanh đều, ngắn hơn thì chạy
tốc độ thật rồi giữ khung cuối. Nhờ vậy hình luôn khớp câu đang đọc. Vùng có thông tin riêng (đường dẫn hồ sơ
máy, tên người dùng Windows) bị phủ kín trên từng khung (MASKS).
"""
import json
import shutil
import subprocess
import sys
from bisect import bisect_right
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

for _s in (sys.stdout, sys.stderr):
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

ENGINE = Path(__file__).resolve().parents[2]
RAWROOT = ENGINE / "output" / "AIDD_S12_lab" / "raw"
EVENTS = ENGINE / "work_aidd" / "events_s12.jsonl"
FFMPEG = str(ENGINE / "node_modules" / "@remotion" / "compositor-win32-x64-msvc" / "ffmpeg.exe")
FPS = 30
TAIL = 1.0


_RAWS = {}


def load(src):
    """Đoạn quay thô src (s1, s2): thời điểm khung tính từ rec_start của đoạn đó."""
    if src not in _RAWS:
        raw = RAWROOT / src
        ev = [json.loads(l) for l in EVENTS.read_text(encoding="utf-8").splitlines()]
        t0 = [e for e in ev if e["type"] == "rec_start" and Path(e["out"]).name == src][-1]["t"]
        fr = sorted(int(f.stem) for f in (raw / "frames").glob("*.jpg"))
        _RAWS[src] = (raw, fr, [f / 1000 - t0 for f in fr])
    return _RAWS[src]


SRC = ["s1"]


def path_at(t, src=None):
    raw, fr, ts = load(src or SRC[0])
    i = max(0, bisect_right(ts, t) - 1)
    return raw / "frames" / f"{fr[i]}.jpg"


def sheet(t1, t2, step=2.0, out=None):
    out = out or RAWROOT.parent / f"sheet_{SRC[0]}_{int(t1)}_{int(t2)}.jpg"
    ims, t = [], t1
    while t <= t2:
        im = Image.open(path_at(t)).convert("RGB").resize((640, 344))
        ImageDraw.Draw(im).text((8, 6), f"{t:.1f}", fill=(255, 80, 80), font=ImageFont.truetype("arial.ttf", 26))
        ims.append(im)
        t += step
    cols = 4
    rows = (len(ims) + cols - 1) // cols
    sh = Image.new("RGB", (640 * cols, 344 * rows), "white")
    for k, im in enumerate(ims):
        sh.paste(im, ((k % cols) * 640, (k // cols) * 344))
    sh.save(out, quality=85)
    print(out)


# ------------------------------------------------------------------ dựng clip
def mapping(parts, anchors, sents, vdur):
    """Trả danh sách đoạn (c0, c1, r0, r1, kind): thời điểm clip c -> giây thô.
    anchors: [(cụm, giây thô)], đã sắp; điểm đầu (0 -> raw0) và cuối (vdur+TAIL -> raw1)."""
    raw0, raw1 = parts
    pts = [(0.0, raw0)]
    for ph, r in anchors:
        c = phrase_time(sents, ph)
        pts.append((c, r))
    pts.append((vdur + TAIL, raw1))
    segs = []
    for (ca, ra), (cb, rb) in zip(pts, pts[1:]):
        if cb <= ca:
            raise SystemExit(f"mốc neo lùi thời gian: {ca:.2f} -> {cb:.2f} (thô {ra} -> {rb})")
        segs.append((ca, cb, ra, rb))
    return segs


def phrase_time(sents, ph):
    p = ph.lower()
    for s in sents:
        i = s["text"].lower().find(p)
        if i >= 0:
            frac = len(s["text"][:i].split()) / max(1, len(s["text"].split()))
            return s["start"] + frac * (s["end"] - s["start"])
    raise SystemExit(f"không thấy cụm '{ph}' trong lời đọc")


def raw_time(segs, c):
    for ca, cb, ra, rb in segs:
        if c < cb or (ca, cb, ra, rb) == segs[-1]:
            span_c, span_r = cb - ca, rb - ra
            if span_r <= span_c:  # đoạn thô ngắn hơn lời: chạy tốc độ thật rồi giữ khung cuối
                return min(rb, ra + (c - ca))
            return ra + (c - ca) * span_r / span_c
    return segs[-1][3]


def masked(path, masks, t, cache):
    act = [m for m in masks if m[0] <= t <= m[1]]
    if not act:
        if path.name not in cache.setdefault("_ok", {}):
            cache["_ok"][path.name] = Image.open(path).size == (1920, 1032)
        if cache["_ok"][path.name]:
            return path
    key = (path.name, tuple(tuple(m[2]) for m in act))
    if key in cache:
        return cache[key]
    im = Image.open(path).convert("RGB")
    if im.size != (1920, 1032):  # khung lẻ cỡ khác (lúc VS Code đổi kích thước): đưa về cỡ chuẩn
        im = im.resize((1920, 1032))
    d = ImageDraw.Draw(im)
    for m in act:
        x, y, w, h = m[2]
        d.rectangle([x, y, x + w, y + h], fill=(31, 31, 31))
        if len(m) > 3 and m[3]:
            d.text((x + 8, y + 2), m[3], fill=(150, 150, 150), font=ImageFont.truetype("consola.ttf", 22))
    cache["_n"] = cache.get("_n", 0) + 1
    out = cache["_dir"] / f"m{cache['_n']:05d}.jpg"
    im.save(out, quality=93)
    cache[key] = out
    return out


class Parts:
    """Nhiều đoạn thô nối liền thành một trục "ảo" (bỏ qua phần giữa các đoạn)."""
    def __init__(self, parts):
        self.p = [tuple(x) for x in parts]

    def total(self):
        return sum(b - a for a, b in self.p)

    def to_v(self, r):
        acc = 0.0
        for a, b in self.p:
            if a <= r <= b:
                return acc + r - a
            acc += b - a
        raise SystemExit(f"giây thô {r} không nằm trong đoạn nào {self.p}")

    def to_r(self, v):
        acc = 0.0
        for a, b in self.p:
            if v <= acc + (b - a):
                return a + v - acc
            acc += b - a
        return self.p[-1][1]


def build_clip(name, spec, tl, vdir):
    SRC[0] = spec.get("src", "s1")
    sents, vdur = tl["sentences"], tl["duration"]
    P = Parts(spec.get("parts") or [spec["raw"]])
    anchors = [(ph, P.to_v(r)) for ph, r in spec.get("anchors", [])]
    segs = mapping((0.0, P.total()), anchors, sents, vdur)
    total = vdur + TAIL
    n = int(round(total * FPS))
    tmp = vdir / f"_{name}"
    shutil.rmtree(tmp, ignore_errors=True)
    tmp.mkdir()
    cache = {"_dir": tmp}
    masks = spec.get("masks", [])
    seq = []
    for k in range(n):
        r = P.to_r(raw_time(segs, k / FPS))
        seq.append(masked(path_at(r), masks, r, cache))
    lines, k = [], 0
    while k < n:
        j = k
        while j + 1 < n and seq[j + 1] == seq[k]:
            j += 1
        lines.append(f"file '{seq[k].as_posix()}'\nduration {(j - k + 1) / FPS:.5f}")
        k = j + 1
    lines.append(f"file '{seq[-1].as_posix()}'")
    (tmp / "list.txt").write_text("\n".join(lines), encoding="utf-8")
    mp4 = vdir / f"{name}.mp4"
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(tmp / "list.txt"),
                    "-fps_mode", "cfr", "-r", str(FPS), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "17", str(mp4)], check=True)
    shutil.rmtree(tmp)

    # sự kiện (giây thô hoặc cụm lời đọc) -> giây clip
    def ct(v):
        if isinstance(v, str):
            return phrase_time(sents, v)
        v = P.to_v(v)
        for ca, cb, ra, rb in segs:
            if ra <= v <= rb:
                span_c, span_r = cb - ca, rb - ra
                return ca + ((v - ra) if span_r <= span_c else (v - ra) * span_c / span_r)
        return 0.0
    events = []
    for e in spec.get("events", []):
        e = dict(e)
        e["t"] = round(ct(e["t"]), 3)
        events.append(e)
    events.sort(key=lambda e: e["t"])
    (vdir / f"{name}.json").write_text(json.dumps({"duration": round(total, 3), "width": 1920, "height": 1032, "noCursor": True,
                                                   "bg": "#1f1f1f", "events": events}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{name}: {total:.1f} giây, thô {P.p} -> {mp4.name}")
    for ca, cb, ra, rb in segs:
        sp = (rb - ra) / (cb - ca)
        if sp > 6:
            print(f"   tua {sp:.1f}x ở clip {ca:.1f}-{cb:.1f}")


if __name__ == "__main__":
    if "--src" in sys.argv:
        i = sys.argv.index("--src")
        SRC[0] = sys.argv[i + 1]
        del sys.argv[i:i + 2]
    c = sys.argv[1]
    if c == "sheet":
        sheet(float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]) if len(sys.argv) > 4 else 2.0)
    elif c == "frame":
        Image.open(path_at(float(sys.argv[2]))).save(sys.argv[3])
    elif c == "build":
        vdir = Path(sys.argv[2])
        only = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else None
        sys.path.insert(0, str(vdir))
        from cuts import CUTS  # noqa: E402  (voice/cuts.py: cấu hình cắt của video này)
        tl = json.loads((vdir / "timeline.json").read_text(encoding="utf-8"))
        for key, spec in CUTS.items():
            num = key.replace("clip", "")
            if only and num not in only:
                continue
            build_clip(key, spec, tl[f"canh{num}"], vdir)
