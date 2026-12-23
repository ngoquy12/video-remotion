"""Xuất quiz.md (quiz lesson) sang tệp nhập theo template "Template Import Quiz".

    python -I export_quiz_template.py <template.xlsx> <quiz.md> [<quiz.md> ...]

Template: một dòng một câu, các cột
    question_content | type | points | answer_1..answer_6 | right_1..right_6 | isCorrect
Với câu SINGLE_CHOICE: điền answer_1..answer_4, để trống answer_5..6 và right_1..6,
isCorrect là số thứ tự (bắt đầu từ 1) của phương án đúng, ghi dạng chuỗi như mẫu ("2").
Tệp xuất là bản sao của template (giữ nguyên tên sheet, tiêu đề, độ rộng cột), xóa các dòng ví dụ.
Đầu ra: Quizz_SessionSS_LessonLL.xlsx cạnh quiz.md (số lấy từ tên thư mục Session/Lesson).
"""
import re
import sys
from pathlib import Path

import openpyxl

sys.stdout.reconfigure(encoding="utf-8")
POINTS = 1  # theo dòng mẫu SINGLE_CHOICE của template


def plain(t: str) -> str:
    return t.replace("`", "").strip()


def parse(md: str):
    blocks = re.split(r"^## Câu \d+.*$", md, flags=re.M)[1:]
    out = []
    for b in blocks:
        stem_part = b.split("\n- A. ", 1)[0]
        stem = re.sub(r"```[^\n]*\n(.*?)```", lambda m: m.group(1).rstrip(), stem_part, flags=re.S)
        stem = re.sub(r"\n{3,}", "\n\n", stem).strip()
        opts = [re.search(rf"^- {L}\. (.+)$", b, re.M).group(1) for L in "ABCD"]
        ans = re.search(r"\*\*Đáp án: ([ABCD])\*\*", b).group(1)
        out.append({"q": plain(stem), "opts": [plain(o) for o in opts], "ans": "ABCD".index(ans) + 1})
    return out


def main():
    template = Path(sys.argv[1])
    for qmd in map(Path, sys.argv[2:]):
        qs = parse(qmd.read_text(encoding="utf-8"))
        if len(qs) != 5:
            sys.exit(f"{qmd}: có {len(qs)} câu, cần 5")
        wb = openpyxl.load_workbook(template)
        ws = wb.worksheets[0]
        header = [c.value for c in ws[1]]
        col = {h: i + 1 for i, h in enumerate(header)}
        ws.delete_rows(2, ws.max_row)
        for r, q in enumerate(qs, start=2):
            ws.cell(r, col["question_content"], q["q"])
            ws.cell(r, col["type"], "SINGLE_CHOICE")
            ws.cell(r, col["points"], POINTS)
            for k, o in enumerate(q["opts"], start=1):
                ws.cell(r, col[f"answer_{k}"], o)
            ws.cell(r, col["isCorrect"], str(q["ans"]))
        s = re.search(r"Session (\d+)", str(qmd)).group(1)
        l = re.search(r"Lesson (\d+)", str(qmd)).group(1)
        out = qmd.parent / f"Quizz_Session{int(s):02d}_Lesson{int(l):02d}.xlsx"
        wb.save(out)
        print(f"{out.name}: 5 câu, isCorrect = {','.join(str(q['ans']) for q in qs)}")


if __name__ == "__main__":
    main()
