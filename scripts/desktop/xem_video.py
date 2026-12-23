"""Ảnh soát: rút khung mỗi BƯỚC giây từ video, ghép lưới 4 cột: python xem_video.py VIDEO OUT [BƯỚC]"""
import os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont
FF = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffmpeg.exe"))
v, out = sys.argv[1], sys.argv[2]
step = float(sys.argv[3]) if len(sys.argv) > 3 else 8
dur = float(subprocess.run([FF.replace("ffmpeg.exe", "ffprobe.exe"), "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v], capture_output=True, text=True).stdout.strip())
tmp = tempfile.mkdtemp()
ims, t = [], 1.0
f = ImageFont.truetype("arial.ttf", 24)
while t < dur:
    o = os.path.join(tmp, f"{t:07.1f}.jpg")
    subprocess.run([FF, "-y", "-loglevel", "error", "-ss", str(t), "-i", v, "-frames:v", "1", o], check=True)
    im = Image.open(o).resize((480, 270)); ImageDraw.Draw(im).text((6, 4), f"{t:.0f}", fill=(255, 60, 60), font=f); ims.append(im)
    t += step
per = 24
for k in range(0, len(ims), per):
    sub = ims[k:k + per]
    g = Image.new("RGB", (480 * 4, 270 * ((len(sub) + 3) // 4)), "white")
    for i, im in enumerate(sub):
        g.paste(im, ((i % 4) * 480, (i // 4) * 270))
    g.save(out.replace(".jpg", f"_{k // per}.jpg"), quality=82)
    print(out.replace(".jpg", f"_{k // per}.jpg"))
