"""Tìm vị trí tên gói tài khoản ("Claude Max") và dòng hạn mức tuần ("You've used ...") trên mọi khung quay thô
của lab S08 bằng so khớp mẫu (chép từ aidd_s06_masks.py), ghi masks.json: [từ, đến, [x, y, w, h], ""] theo giây thô.
    python aidd_s08_masks.py OUT_JSON"""
import json, sys
from pathlib import Path
import cv2
ENGINE = Path(__file__).resolve().parents[2]
RAW = ENGINE / "output" / "AIDD_S08_lab" / "raw" / "s1" / "frames"
EV = ENGINE / "work_aidd" / "events_s08.jsonl"
ev = [json.loads(l) for l in EV.read_text(encoding="utf-8").splitlines()]
t0 = [e for e in ev if e["type"] == "rec_start"][-1]["t"]
ref8 = cv2.imread(str(ENGINE / "output" / "AIDD_S08_lab" / "f104.png"), cv2.IMREAD_GRAYSCALE)
ref6 = cv2.imread(str(ENGINE / "output" / "AIDD_S06_lab" / "f195.png"), cv2.IMREAD_GRAYSCALE)
# mẫu -> (dx, dy, w, h) của hộp che so với góc mẫu
T = {"goi": (ref8[144:168, 457:571], (-24, -6, 145, 34)), "han": (ref6[866:892, 1012:1180], (-14, -6, 890, 36))}
fr = sorted(RAW.glob("*.jpg"), key=lambda p: int(p.stem))
hits = {k: [] for k in T}
for p in fr:
    t = int(p.stem) / 1000 - t0
    if t < 80:
        continue
    g = cv2.imread(str(p), cv2.IMREAD_GRAYSCALE)
    for k, (tp, (dx, dy, w, h)) in T.items():
        r = cv2.matchTemplate(g, tp, cv2.TM_CCOEFF_NORMED)
        _, v, _, loc = cv2.minMaxLoc(r)
        if v > 0.8:
            hits[k].append((round(t, 2), loc[0] + dx, loc[1] + dy, w, h))
out = []
for k, hs in hits.items():
    cur = None
    for t, x, y, w, h in hs:
        if cur and cur["y"] == y and cur["x"] == x and t - cur["b"] < 1.5:
            cur["b"] = t
        else:
            if cur: out.append(cur)
            cur = {"k": k, "a": t, "b": t, "x": x, "y": y, "w": w, "h": h}
    if cur: out.append(cur)
out.sort(key=lambda c: c["a"])
res = []
for c in out:
    print(f'{c["k"]}: {c["a"]:.2f}-{c["b"]:.2f} [{c["x"]}, {c["y"]}, {c["w"]}, {c["h"]}]')
    res.append([round(c["a"] - 0.3, 2), round(c["b"] + 0.5, 2), [c["x"], c["y"], c["w"], c["h"]], ""])
Path(sys.argv[1]).write_text(json.dumps(res), encoding="utf-8")
