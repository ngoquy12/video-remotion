"""Ảnh xem trước từng cảnh của một lesson KHÔNG đụng src/current (để soát song song với hàng đợi dựng).

    python scripts/preview_lesson.py "<thư mục Lesson>" "<thư mục ảnh ra>" [--at 0.9]

Dựng một entry tạm src/_pv_<mã>/ (bản chép Lesson.tsx trỏ vào script/scenes của lesson), timeline giả
(mỗi câu ~ số tiếng / 3.6 giây, như giọng Hải Đăng), rồi render một ảnh ở tỉ lệ --at của mỗi cảnh.
"""
import argparse
import hashlib
import json
import math
import re
import shutil
import subprocess
import sys
import wave
from pathlib import Path

for _s in (sys.stdout, sys.stderr):
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

ENGINE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ENGINE / "scripts"))
from build_script_ts import parse  # noqa: E402

NPX = shutil.which("npx") or "npx"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("lesson")
    ap.add_argument("out")
    ap.add_argument("--at", type=float, default=0.9)
    ap.add_argument("--scenes", default="")
    a = ap.parse_args()
    lesson = Path(a.lesson).resolve()
    out = Path(a.out).resolve()
    out.mkdir(parents=True, exist_ok=True)
    md = (lesson / "Video" / "KICH_BAN_THU_AM.md").read_text(encoding="utf-8")
    tag = "_pv_" + hashlib.sha1(str(lesson).encode()).hexdigest()[:8]
    tmp = ENGINE / "src" / tag
    pub = ENGINE / "out" / tag
    tmp.mkdir(exist_ok=True)
    pub.mkdir(parents=True, exist_ok=True)
    try:
        subprocess.run([sys.executable, "scripts/build_script_ts.py", str(lesson / "Video" / "KICH_BAN_THU_AM.md"), str(tmp / "script.ts")],
                       cwd=ENGINE, check=True, stdout=subprocess.DEVNULL)
        shutil.copyfile(lesson / "Video" / "scenes.tsx", tmp / "scenes.tsx")
        les = (ENGINE / "src" / "lib" / "Lesson.tsx").read_text(encoding="utf-8")
        les = les.replace("'../current/script'", "'./script'").replace("'../current/scenes'", "'./scenes'")
        les = re.sub(r"from '\./(ui|timeline|screen|phone)'", r"from '../lib/\1'", les)
        (tmp / "Lesson.tsx").write_text(les, encoding="utf-8")
        (tmp / "index.ts").write_text(
            "import React from 'react';\nimport {Composition, registerRoot} from 'remotion';\nimport {FPS, Lesson, calcLesson} from './Lesson';\n"
            "const Root: React.FC = () => React.createElement(Composition, {id: 'Lesson', component: Lesson as never, durationInFrames: 300, fps: FPS, width: 1920, height: 1080, defaultProps: {timeline: {}}, calculateMetadata: calcLesson as never});\n"
            "registerRoot(Root);\n", encoding="utf-8")
        _, scenes = parse(md)
        tl = {}
        for sc in scenes:
            t, sents = 0.0, []
            for s in [x for x in re.split(r"(?<=[.?!])\s+", sc["text"]) if x.strip()]:
                d = max(1.0, len(s.split()) / 3.6)
                sents.append({"text": s, "start": round(t, 3), "end": round(t + d, 3)})
                t += d + 0.25
            tl[sc["id"]] = {"duration": round(t, 3), "sentences": sents}
            with wave.open(str(pub / f"{sc['id']}.wav"), "wb") as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(8000); w.writeframes(b"\0\0" * 8000)
        (pub / "timeline.json").write_text(json.dumps(tl, ensure_ascii=False), encoding="utf-8")
        want = {int(x) for x in a.scenes.split(",") if x.strip()}
        start = 0
        for i, sc in enumerate(scenes):
            n = math.ceil((tl[sc["id"]]["duration"] + 1.0) * 30)
            if not want or i + 1 in want:
                f = start + int(n * a.at)
                png = out / f"{sc['id']}.png"
                r = subprocess.run([NPX, "remotion", "still", str(tmp / "index.ts"), "Lesson", str(png), f"--frame={f}",
                                    f"--public-dir={pub}", "--log=error", "--scale=0.5"], cwd=ENGINE)
                print(("OK " if r.returncode == 0 else "LỖI ") + str(png), flush=True)
            start += n
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
        shutil.rmtree(pub, ignore_errors=True)


if __name__ == "__main__":
    main()
