"""Tìm vị trí dòng tên gói tài khoản ("Claude Max") và dòng hạn mức tuần ("You've used ...") trên mọi khung quay thô
của lab S06 bằng so khớp mẫu, in ra danh sách che (từ, đến, [x, y, w, h]) theo giây thô."""
import json, sys
from pathlib import Path
import cv2, numpy as np
ENGINE = Path(__file__).resolve().parents[2]
RAW = ENGINE / "output" / "AIDD_S06_lab" / "raw" / "s1" / "frames"
EV = ENGINE / "work_aidd" / "events_s06.jsonl"
ev = [json.loads(l) for l in EV.read_text(encoding="utf-8").splitlines()]
t0 = [e for e in ev if e["type"] == "rec_start"][-1]["t"]
ref = cv2.imread(str(ENGINE / "output" / "AIDD_S06_lab" / "f195.png"), cv2.IMREAD_GRAYSCALE)
T = {"goi": (ref[166:190, 430:572], (415, -4, 175, 30)), "han": (ref[866:892, 1012:1180], (1000, -4, 890, 34))}
fr = sorted(RAW.glob("*.jpg"), key=lambda p: int(p.stem))
hits = {k: [] for k in T}
for p in fr:
    t = int(p.stem) / 1000 - t0
    g = cv2.imread(str(p), cv2.IMREAD_GRAYSCALE)
    for k, (tp, (mx, dy, w, h)) in T.items():
        r = cv2.matchTemplate(g, tp, cv2.TM_CCOEFF_NORMED)
        _, v, _, loc = cv2.minMaxLoc(r)
        if v > 0.85:
            hits[k].append((round(t, 2), loc[1] + dy, (mx, w, h)))
out = []
for k, hs in hits.items():
    cur = None
    for t, y, (mx, w, h) in hs:
        if cur and cur["y"] == y and t - cur["b"] < 1.0:
            cur["b"] = t
        else:
            if cur: out.append(cur)
            cur = {"k": k, "a": t, "b": t, "y": y, "x": mx, "w": w, "h": h}
    if cur: out.append(cur)
out.sort(key=lambda c: c["a"])
for c in out:
    print(f'    ({c["a"]-0.2:.2f}, {c["b"]+0.4:.2f}, [{c["x"]}, {c["y"]}, {c["w"]}, {c["h"]}], ""),  # {c["k"]}')
