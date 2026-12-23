"""Tạo dữ liệu đẩy LMS cho một session: mỗi lesson một tệp L<NN>.md (bài đọc Markdown sạch)
và L<NN>_q.json (3 câu hỏi bài đọc trắc nghiệm, lấy từ Cau hoi bai doc/reading_questions.md).

    python -I make_lms_payload.py "<thư mục Session>" "<thư mục đầu ra>"

Bài đọc LMS: bỏ mục 2.4 (mô phỏng chỉ có ở bản HTML), bỏ hình, đổi chú thích dựng trang thành Markdown,
bỏ 2 câu tự kiểm tra (đã có trong bản HTML), Mục 5 đổi tên "Học cùng AI và tài liệu tham khảo".
Khung chạy Python (<!-- sandbox -->) giữ dạng khối mã kèm kết quả mong đợi.
"""
import glob, json, os, re, sys
sys.stdout.reconfigure(encoding="utf-8")
root, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)


def reading(md):
    md = re.sub(r"^### 2\.4\..*?(?=^## )", "", md, flags=re.M | re.S)
    lines, res, i = md.split("\n"), [], 0
    while i < len(lines):
        ln = lines[i]
        m = re.match(r'<!--\s*static title="([^"]+)"', ln)
        if m:
            res += [f"**{m.group(1)}**", ""]; i += 1; continue
        if ln.startswith("<!-- sandbox"):
            res += ["**Mã chạy thử (Python)**", ""]; i += 1; continue
        if ln.startswith("<!--") or ln.startswith("*Hình"):
            i += 1; continue
        if ln.startswith("```") and res and res[-1] == "" and len(res) > 1 and res[-2].startswith("```"):
            pass
        if ln.startswith("Tóm tắt:"):
            res += ["*" + ln.split(":", 1)[1].strip() + "*", ""]; i += 1; continue
        if ln.startswith("Yêu cầu bài toán:"):
            res.append("**Yêu cầu bài toán:** " + ln.split(":", 1)[1].strip()); i += 1; continue
        if re.match(r"^## 5\.", ln):
            res.append("## 5. Học cùng AI và tài liệu tham khảo"); i += 1; continue
        if re.match(r"\*\*Câu \d+\.\*\*", ln):
            i += 1
            while i < len(lines) and lines[i].startswith("- "):
                i += 1
            continue
        if ln.startswith("**Học cùng AI"):
            res += [ln, ""]; i += 1; continue
        if ln.startswith("Tài liệu tham khảo"):
            res += ["**Tài liệu tham khảo**", ""]; i += 1
            while i < len(lines) and lines[i].startswith("- "):
                name, url = lines[i][2:].rsplit(": ", 1)
                res.append(f"- [{name}]({url})"); i += 1
            continue
        res.append(ln); i += 1
    text = "\n".join(res)
    text = re.sub(r"(\*\*[^\n]+\*\*)\n(```)", r"\1\n\n\2", text)
    text = re.sub(r"(```python\n.*?```)\n+```text", r"\1\n\n**Kết quả khi chạy:**\n\n```text", text, flags=re.S)
    text = re.sub(r"\n{3,}", "\n\n", text).strip() + "\n"
    return re.sub(r"^# .+\n+", "", text)


def questions(rq):
    qs = []
    for b in re.split(r"^### Câu \d+: ", rq, flags=re.M)[1:]:
        title = b.split("\n", 1)[0].strip()
        opts = re.findall(r"^- ([ABCD])\. (.+)$", b, re.M)
        ans = re.search(r"\*\*Đáp án: ([ABCD])\*\*", b).group(1)
        qs.append({"content": title.replace("`", ""), "type": "SINGLE_CHOICE", "points": 1,
                   "options": [{"content": f"{L}. {o.replace('`', '')}", "isCorrect": L == ans} for L, o in opts]})
    assert len(qs) == 3 and all(len(q["options"]) == 4 for q in qs), "cần đúng 3 câu, mỗi câu 4 phương án"
    return qs


for lesson in sorted(glob.glob(os.path.join(root, "Lesson *"))):
    n = re.search(r"Lesson (\d+)", lesson).group(1)
    text = reading(open(os.path.join(lesson, "Bai doc", "reading.md"), encoding="utf-8").read())
    qs = questions(open(os.path.join(lesson, "Cau hoi bai doc", "reading_questions.md"), encoding="utf-8").read())
    open(os.path.join(out, f"L{n}.md"), "w", encoding="utf-8").write(text)
    json.dump(qs, open(os.path.join(out, f"L{n}_q.json"), "w", encoding="utf-8"), ensure_ascii=False)
    left = re.findall(r"<!--|Mô phỏng cơ chế|\*\*Câu \d\.\*\*", text)
    print(f"Lesson {n}: {len(text)} ký tự, 3 câu hỏi, đáp án {''.join(o['content'][0] for q in qs for o in q['options'] if o['isCorrect'])}, sót: {left}")
