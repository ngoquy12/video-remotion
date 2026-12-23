"""Tìm tên gói tài khoản ("Claude Max"), dòng hạn mức tuần và dòng quảng cáo /passes trên mọi khung quay thô
của lab S18 bằng so khớp mẫu (như aidd_s16_masks.py), ghi masks.json {"s1": [[từ, đến, [x, y, w, h], ""], ...], "s3": ...}.
Mẫu cắt từ khung của chính đoạn s3 (giây 75, 2728, 2990).
    python aidd_s18_masks.py OUT_JSON"""
import json, sys
from bisect import bisect_right
from pathlib import Path
import cv2
ENGINE = Path(__file__).resolve().parents[2]
LAB = ENGINE / "output" / "AIDD_S18_lab"
RAWROOT = LAB / "raw"
EV = ENGINE / "work_aidd" / "events_s18.jsonl"
ev = [json.loads(l) for l in EV.read_text(encoding="utf-8").splitlines()]


def frames(src):
    t0 = [e for e in ev if e["type"] == "rec_start" and Path(e["out"]).name == src][-1]["t"]
    fr = sorted((RAWROOT / src / "frames").glob("*.jpg"), key=lambda p: int(p.stem))
    return [(int(p.stem) / 1000 - t0, p) for p in fr]


def gray(p):
    g = cv2.imread(str(p), cv2.IMREAD_GRAYSCALE)
    return g if g.shape == (1032, 1920) else cv2.resize(g, (1920, 1032))


s3 = frames("s3")
ts = [t for t, _ in s3]


def at(t):
    return gray(s3[bisect_right(ts, t) - 1][1])


def find(g, tp):
    r = cv2.matchTemplate(g, tp, cv2.TM_CCOEFF_NORMED)
    _, v, _, loc = cv2.minMaxLoc(r)
    return v, loc


# mẫu: (ảnh, (dx, dy, rộng, cao) của ô che tính từ góc mẫu)
goi = at(75)[171:191, 834:945]
han = at(2728)[870:891, 1195:1420]
T = {"goi": (goi, (-6, -5, 124, 30)), "han": (han, (1015 - 1195, -4, 868, 29))}
g = at(2990.0)
# dòng "/passes": tìm vùng chữ cam của mẹo ở nửa dưới terminal rồi cắt mẫu
c = cv2.imread(str(s3[bisect_right(ts, 2990.0) - 1][1]))
b, gr, r = c[:, :, 0].astype(int), c[:, :, 1].astype(int), c[:, :, 2].astype(int)
hit = (r > 150) & (r - b > 60) & (gr > 80) & (gr < 190)
hit[:, :1000] = False
ys, xs = hit.nonzero()
row = max(set(ys.tolist()), key=ys.tolist().count)
sel = (abs(ys - row) < 14)
x0, x1, y0, y1 = xs[sel].min(), xs[sel].max(), ys[sel].min(), ys[sel].max()
print("mẫu /passes:", x0, y0, x1, y1)
T["moi"] = (g[y0 - 2:y1 + 3, x0 - 2:x1 + 3], (-520, -4, (x1 - x0) + 540, (y1 - y0) + 12))

res = {}
for src in ("s1", "s3"):
    hits = {k: [] for k in T}
    for t, p in frames(src):
        img = gray(p)
        for k, (tp, (dx, dy, w, h)) in T.items():
            v, loc = find(img, tp)
            if v > 0.75:
                hits[k].append((round(t, 2), max(0, int(loc[0] + dx)), max(0, int(loc[1] + dy)), int(w), int(h)))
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
