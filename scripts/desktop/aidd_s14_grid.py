"""Ảnh khung thô có lưới toạ độ (mỗi 50px, nhãn mỗi 100px) để đo vị trí ô nhấn mạnh: python aidd_s14_grid.py OUT [--src s2] T1 [T2 T3 T4]"""
import sys, subprocess
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
here = Path(__file__).parent
args = sys.argv[1:]
src = "s1"
if "--src" in args:
    i = args.index("--src"); src = args[i + 1]; del args[i:i + 2]
out, ts = args[0], args[1:]
g = Image.new("RGB", (1920, 1032 * ((len(ts) + 1) // 2) // 2 * 1), "black") if len(ts) > 1 else None
ims = []
f = ImageFont.truetype("arial.ttf", 22)
for t in ts:
    subprocess.run([sys.executable, "-X", "utf8", str(here / "aidd_s14_cut.py"), "frame", t, str(Path(out + ".tmp.png")), "--src", src], check=True)
    im = Image.open(Path(out + ".tmp.png")).convert("RGB")
    d = ImageDraw.Draw(im)
    for x in range(0, 1920, 50):
        d.line([(x, 0), (x, 1032)], fill=(255, 0, 0) if x % 100 == 0 else (90, 0, 0), width=1)
    for y in range(0, 1032, 50):
        d.line([(0, y), (1920, y)], fill=(0, 200, 255) if y % 100 == 0 else (0, 70, 90), width=1)
    for x in range(0, 1920, 100):
        d.text((x + 2, 2), str(x), fill=(255, 80, 80), font=f)
    for y in range(100, 1032, 100):
        d.text((2, y + 2), str(y), fill=(0, 220, 255), font=f)
    d.text((1700, 990), t, fill=(255, 255, 0), font=f)
    ims.append(im)
if len(ims) == 1:
    ims[0].save(out)
else:
    W = Image.new("RGB", (1920, 1032 * ((len(ims) + 1) // 2)))
    for i, im in enumerate(ims):
        W.paste(im.resize((960, 516)), ((i % 2) * 960, (i // 2) * 516))
    W = W.crop((0, 0, 1920, 516 * ((len(ims) + 1) // 2)))
    W.save(out)
