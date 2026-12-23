"""Kiểm tra một lesson (kịch bản, cụm canh thời điểm, TypeScript, popup) mà KHÔNG đụng src/current,
để nhiều người/tác tử kiểm song song. Không tạo giọng, không dựng.

    python scripts/check_lesson.py "<thư mục Lesson>"              bài Lý thuyết: ≤ 1.200 tiếng (≈ 5 phút)
    python scripts/check_lesson.py "<thư mục Lesson>" --practice   bài Thực hành: 1.650-1.850 tiếng (≈ 7 phút)

Các bước: tao_giong --check (câu nối) -> độ dài/câu dài/từ cấm/tiếng Anh -> cụm canh thời điểm
(mốc giả theo câu của kịch bản) -> tsc trên bản chép tạm src/_chk_<mã>/ -> tao_popup --check.
"""
import hashlib
import re
import shutil
import subprocess
import sys
from pathlib import Path

for _s in (sys.stdout, sys.stderr):
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

ENGINE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ENGINE / "scripts"))
import phat_am  # noqa: E402
from build_script_ts import parse  # noqa: E402
from make_video import check_cues  # noqa: E402

BANNED = ["nhé", "hãy cùng", "khám phá", "tuyệt vời", "thú vị là"]
OK_EN = {"python", "byte", "mili", "nano", "figma", "web"}


def main():
    lesson = Path(sys.argv[1]).resolve()
    vdir = lesson / "Video"
    md_f, sc_f = vdir / "KICH_BAN_THU_AM.md", vdir / "scenes.tsx"
    for f in (md_f, sc_f):
        if not f.exists():
            sys.exit(f"Thiếu {f}")
    py = sys.executable
    ok = True
    r = subprocess.run([py, "scripts/tao_giong.py", str(md_f), "--check"], cwd=ENGINE)
    ok &= r.returncode == 0

    md = md_f.read_text(encoding="utf-8")
    total = 0
    for n, _, text in phat_am.scenes_of(md):
        total += len(text.split())
        for s in phat_am.sentences(text):
            if len(s.split()) > 35:
                print(f"LỖI cảnh {n}: câu dài {len(s.split())} tiếng: {s[:60]}...")
                ok = False
        low = text.lower()
        for b in BANNED:
            if re.search(r"\b" + b + r"\b", low):
                print(f"LỖI cảnh {n}: từ cấm \"{b}\"")
                ok = False
        en = {w for w in re.findall(r"\b[A-Za-z]{3,}\b", text) if not re.search(r"[^\x00-\x7f]", w)}
        vi_like = set(re.findall(r"\b[a-zA-Z]+\b", "".join(ch for ch in text)))
        susp = sorted(w for w in en if w.lower() not in OK_EN and not re.fullmatch(r"[a-z]+", w.lower()) is None
                      and w.lower() in {x.lower() for x in vi_like} and _looks_english(w))
        if susp:
            print(f"Lưu ý cảnh {n}: có thể là tiếng Anh: {', '.join(susp)}")
    print(f"Tổng {total} tiếng ≈ {total / 250:.1f} phút")
    practice = "--practice" in sys.argv
    lo, hi = (1550, 1950) if practice else (0, 1250)
    if total > hi:
        print(f"LỖI: quá ngân sách ({'bài Thực hành ≤ 1.900' if practice else 'lesson thường ≤ 1.200'} tiếng)")
        ok = False
    if total < lo:
        print("LỖI: bài Thực hành cần khoảng 1.650-1.850 tiếng (≈ 7 phút)")
        ok = False

    _, scs = parse(md)
    timeline = {sc["id"]: {"duration": 1.0, "sentences": [{"text": t, "start": 0, "end": 1}
                for t in re.split(r"(?<=[.?!])\s+", sc["text"]) if t.strip()]} for sc in scs}
    try:
        check_cues(sc_f, timeline)
    except SystemExit as e:
        print(e)
        ok = False
    # Cụm trong mảng chuỗi (['Một là', 'Hai là'].map(at)) không được check_cues bắt: kiểm thêm mọi chuỗi '...'
    # nằm trong mảng ngay trước .map((c) => at(c)).
    src = sc_f.read_text(encoding="utf-8")
    blocks = re.split(r"\nexport const (S\d\d)\b", src)
    for i in range(1, len(blocks), 2):
        key = f"canh{int(blocks[i][1:]):02d}"
        sents = [s["text"].lower() for s in timeline.get(key, {}).get("sentences", [])]
        for arr in re.findall(r"\[([^\[\]]+)\]\.map\(\(?\w+\)?\s*=>\s*at\(", blocks[i + 1]):
            for ph in re.findall(r"'([^']+)'", arr):
                if not any(ph.lower() in s for s in sents):
                    print(f"LỖI {key}: không thấy cụm \"{ph}\" trong lời đọc")
                    ok = False

    tag = "_chk_" + hashlib.sha1(str(lesson).encode()).hexdigest()[:8]
    tmp = ENGINE / "src" / tag
    tmp.mkdir(exist_ok=True)
    try:
        subprocess.run([py, "scripts/build_script_ts.py", str(md_f), str(tmp / "script.ts")], cwd=ENGINE, check=True,
                       stdout=subprocess.DEVNULL)
        shutil.copyfile(sc_f, tmp / "scenes.tsx")
        r = subprocess.run(["node", "node_modules/typescript/bin/tsc", "--noEmit", "-p", "."], cwd=ENGINE,
                           capture_output=True, text=True, encoding="utf-8", errors="replace")
        errs = [l for l in r.stdout.splitlines() if tag in l]
        if errs:
            print("LỖI TypeScript:\n  " + "\n  ".join(errs[:30]))
            ok = False
        else:
            print("TypeScript: không lỗi.")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    if (vdir / "popup.md").exists():
        r = subprocess.run([py, "scripts/tao_popup.py", str(lesson), "--check"], cwd=ENGINE)
        ok &= r.returncode == 0
    else:
        print("LỖI: thiếu Video/popup.md")
        ok = False
    print("ĐẠT" if ok else "CHƯA ĐẠT")
    sys.exit(0 if ok else 1)


def _looks_english(w):
    return not re.search(r"[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]", w.lower()) and \
        bool(re.search(r"(th|sh|ck|w|f|j|z|ou|ee|oo|ing|tion|[bcdfgklmprstv]{2}$)", w.lower())) and \
        w.lower() not in {"thi", "theo", "thay", "thanh", "thao", "thu", "thuc", "khi", "nhanh", "nhau", "trong", "trang", "chi", "phi"}


if __name__ == "__main__":
    main()
