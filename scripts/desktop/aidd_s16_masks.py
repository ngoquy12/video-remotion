"""Tìm vị trí tên gói tài khoản ("Claude Max") trên mọi khung quay thô của lab S16 bằng so khớp mẫu
(chép từ aidd_s12_masks.py; mẫu lấy từ chính khung 700 giây của S16), ghi masks.json:
{"s1": [[từ, đến, [x, y, w, h], ""], ...]} theo giây thô.
    python aidd_s16_masks.py OUT_JSON"""
import json, sys
from pathlib import Path
import cv2
ENGINE = Path(__file__).resolve().parents[2]
RAWROOT = ENGINE / "output" / "AIDD_S16_lab" / "raw"
EV = ENGINE / "work_aidd" / "events_s16.jsonl"
ev = [json.loads(l) for l in EV.read_text(encoding="utf-8").splitlines()]
ref = cv2.imread(str(ENGINE / "output" / "AIDD_S16_lab" / "f700.png"), cv2.IMREAD_GRAYSCALE)
T = {"goi": (ref[145:167, 660:776], (-6, -6, 128, 34)), "phu": (ref[515:535, 98:196], (-30, -4, 140, 28))}
res = {}
for src in ("s1",):
    t0 = [e for e in ev if e["type"] == "rec_start" and Path(e["out"]).name == src][-1]["t"]
    fr = sorted((RAWROOT / src / "frames").glob("*.jpg"), key=lambda p: int(p.stem))
    hits = {k: [] for k in T}
    for p in fr:
        t = int(p.stem) / 1000 - t0
        g = cv2.imread(str(p), cv2.IMREAD_GRAYSCALE)
        if g.shape != (1032, 1920):
            g = cv2.resize(g, (1920, 1032))
        for k, (tp, (dx, dy, w, h)) in T.items():
            r = cv2.matchTemplate(g, tp, cv2.TM_CCOEFF_NORMED)
            _, v, _, loc = cv2.minMaxLoc(r)
            if v > 0.75:
                hits[k].append((round(t, 2), loc[0] + dx, loc[1] + dy, w, h))
    out = []
    for k, hs in hits.items():
        cur = None
        for t, x, y, w, h in hs:
            if cur and abs(cur["y"] - y) <= 3 and abs(cur["x"] - x) <= 3 and t - cur["b"] < 16:
                cur["b"] = t
            else:
                if cur: out.append(cur)
                cur = {"k": k, "a": t, "b": t, "x": x, "y": y, "w": w, "h": h, "n": 0}
            cur["n"] += 1
        if cur: out.append(cur)
    out.sort(key=lambda c: c["a"])
    res[src] = []
    for c in out:
        print(f'{src} {c["k"]}: {c["a"]:.2f}-{c["b"]:.2f} [{c["x"]}, {c["y"]}, {c["w"]}, {c["h"]}] n={c["n"]}')
        res[src].append([round(c["a"] - 0.3, 2), round(c["b"] + 0.5, 2), [c["x"], c["y"], c["w"], c["h"]], ""])
Path(sys.argv[1]).write_text(json.dumps(res), encoding="utf-8")
