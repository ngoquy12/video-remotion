"""python apply.py S01.json [S02.json ...] : áp hộp thuật ngữ cho từng bài theo khóa '<session>-<lesson>'."""
import glob, json, os, subprocess, sys

ROOT = r"D:/Rikkei Education/Elearning_Agent/Learning-Material/output/pms/PM_IT103_UI_UX_Design_Standard"
HERE = os.path.dirname(os.path.abspath(__file__))
GL = os.path.join(os.path.dirname(HERE), "reading_glossary_popup.py")
for jf in sys.argv[1:]:
    data = json.load(open(jf, encoding="utf-8"))
    for tag, v in data.items():
        s, l = tag.split("-")
        f = glob.glob(f"{ROOT}/Session {s}*/Lesson {l}*/Bài đọc/reading.html")[0]
        tmp = os.path.join(HERE, f"terms_{tag}.json")
        json.dump(v["terms"], open(tmp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print(f"== {tag}: {len(v['terms'])} thuật ngữ, bỏ {v.get('drop', [])}")
        r = subprocess.run([sys.executable, GL, f, tmp], capture_output=True, text=True, encoding="utf-8", env={**os.environ, "PYTHONIOENCODING": "utf-8"})
        print(r.stdout.rstrip(), r.stderr.rstrip())
