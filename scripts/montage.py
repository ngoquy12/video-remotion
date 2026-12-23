"""Ghép review/canhNN.jpg của một lesson thành một ảnh để soát nhanh: python scripts/montage.py <Lesson> <out.jpg>"""
import sys, math
from pathlib import Path
from PIL import Image, ImageDraw
imgs = sorted((Path(sys.argv[1]) / "Video" / "review").glob("canh*.jpg"))
w, h = 640, 360
cols = 3
rows = math.ceil(len(imgs) / cols)
sheet = Image.new("RGB", (cols * w, rows * h), "white")
for i, f in enumerate(imgs):
    im = Image.open(f).convert("RGB").resize((w, h))
    ImageDraw.Draw(im).text((8, 8), f.stem, fill="red")
    sheet.paste(im, ((i % cols) * w, (i // cols) * h))
sheet.save(sys.argv[2], quality=85)
print(sys.argv[2], len(imgs))
