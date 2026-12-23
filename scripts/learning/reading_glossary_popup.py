"""Thay bong bóng giải thích thuật ngữ (gl-term) của bài đọc bằng hộp giải thích dạng thẻ, chữ thuật ngữ màu đỏ.
python glossary.py <reading.html> <terms.json>
terms.json: {"<chữ trong span>": {"cat","en","vi","d","ex","rel"}}"""
import html as H
import json
import re
import sys

p, tp = sys.argv[1], sys.argv[2]
h = open(p, encoding="utf-8").read()
T = json.load(open(tp, encoding="utf-8"))


def span(inner, t):
    a = " ".join(
        f'data-{k}="{H.escape(v, quote=True)}"'
        for k, v in [("cat", t["cat"]), ("en", t["en"]), ("vi", t["vi"]), ("def", t["d"]), ("ex", t["ex"]), ("rel", t["rel"])]
    )
    return f'<span class="gl-term" tabindex="0" role="button" aria-haspopup="dialog" {a}>{inner}</span>'


done = set()


def rep(m):
    inner = re.sub(r"\s+", " ", m.group(2)).strip()
    if inner not in T:
        print("  bỏ đánh dấu:", inner)
        return inner
    done.add(inner)
    return span(inner, T[inner])


h, n = re.subn(r'<span\s+class="gl-term"(.*?)>(.*?)</span\s*>', rep, h, flags=re.S)
print("  đổi thuật ngữ có sẵn:", len(done), "/", n)

# Thuật ngữ mới: đánh dấu lần xuất hiện đầu trong câu văn thường của bài (từ section-1),
# bỏ qua tiêu đề, khối mã, sơ đồ, nút, nhãn câu hỏi, bảng tiêu đề và thuộc tính thẻ.
SKIP = {"script", "style", "pre", "code", "h1", "h2", "h3", "h4", "svg", "button", "a", "label", "title", "textarea", "th", "select", "option", "summary"}
todo = [k for k in T if k not in done]
if todo:
    start = h.find('id="section-1"')
    toks = re.split(r"(<[^>]+>)", h[start:])
    stack = []
    for i, tok in enumerate(toks):
        if tok.startswith("<"):
            m = re.match(r"<\s*(/)?\s*([a-zA-Z0-9]+)", tok)
            if not m:
                continue
            name = m.group(2).lower()
            if tok.endswith("/>") or name in ("br", "img", "input", "hr", "meta", "link"):
                continue
            cls = re.search(r'class="([^"]*)"', tok)
            skipcls = cls and re.search(r"\b(mermaid|gl-term|viz-[a-z-]+|selftest[a-z-]*|code-card)\b", cls.group(1))
            if m.group(1):
                if stack and stack[-1][0] == name:
                    stack.pop()
                else:
                    for j in range(len(stack) - 1, -1, -1):
                        if stack[j][0] == name:
                            del stack[j:]
                            break
            else:
                stack.append((name, name in SKIP or bool(skipcls)))
            continue
        if any(s for _, s in stack) or not tok.strip():
            continue
        # Tìm trên văn bản gốc của đoạn, không chồng lấn, rồi mới chèn span (tránh khớp vào data-* vừa chèn).
        hits = []
        for k in list(todo):
            pat = re.compile(r"(?<![\wÀ-ỹ])" + re.escape(H.escape(k, quote=False)) + r"(?![\wÀ-ỹ])")
            for mm in pat.finditer(tok):
                if all(mm.end() <= a or mm.start() >= b for a, b, _ in hits):
                    hits.append((mm.start(), mm.end(), k))
                    todo.remove(k)
                    done.add(k)
                    break
        for a, b, k in sorted(hits, reverse=True):
            tok = tok[:a] + span(tok[a:b], T[k]) + tok[b:]
        toks[i] = tok
    h = h[:start] + "".join(toks)
    print("  thêm thuật ngữ mới:", len([k for k in T if k in done]) - n + 0 if False else "", "chưa tìm thấy:", todo)
print("  tổng thuật ngữ trong bài:", len(re.findall(r'class="gl-term"', h)))

CSS = """<style id="gl-term-style">
      .gl-term { color: #be111c; border-bottom: 1.5px dotted #be111c; cursor: pointer; font-weight: 600; }
      .gl-term:hover { background: #fef2f2; }
      .gl-term:focus { outline: 2px solid #fca5a5; outline-offset: 2px; border-radius: 2px; }
      #glOverlay { position: fixed; inset: 0; z-index: 60; display: none; align-items: center; justify-content: center; padding: 16px; background: rgba(15, 23, 42, 0.55); }
      #glOverlay.open { display: flex; }
      #glCard { width: 100%; max-width: 600px; max-height: calc(100vh - 32px); overflow-y: auto; background: #fff; border-radius: 20px; box-shadow: 0 24px 64px rgba(15, 23, 42, 0.25); color: #0f172a; font-family: Inter, system-ui, sans-serif; text-align: left; }
      #glCard .gl-head { position: relative; padding: 22px 64px 18px 24px; border-bottom: 1px solid #e2e8f0; }
      #glCard .gl-badge { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 999px; background: #fef2f2; border: 1px solid #fecaca; color: #be111c; font-size: 12px; font-weight: 700; }
      #glCard .gl-en { margin: 10px 0 0; font-family: Montserrat, Inter, sans-serif; font-size: 24px; font-weight: 800; line-height: 1.25; color: #0f172a; }
      #glCard .gl-vi { margin: 4px 0 0; font-size: 14px; font-weight: 600; color: #475569; }
      #glCard .gl-close { position: absolute; top: 18px; right: 18px; width: 36px; height: 36px; border: 0; border-radius: 999px; background: #f1f5f9; color: #475569; font-size: 18px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
      #glCard .gl-close:hover { background: #e2e8f0; color: #0f172a; }
      #glCard .gl-body { padding: 18px 24px 22px; }
      #glCard .gl-label { margin: 0 0 6px; font-size: 12px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #0f172a; }
      #glCard .gl-def { margin: 0 0 16px; font-size: 15px; line-height: 1.6; color: #334155; }
      #glCard .gl-ex { margin: 0 0 16px; padding: 12px 14px; border: 1px solid #e2e8f0; border-radius: 12px; background: #f8fafc; }
      #glCard .gl-ex .gl-label { margin: 0 0 4px; display: flex; align-items: center; gap: 6px; }
      #glCard .gl-ex p:not(.gl-label) { margin: 0; font-size: 14px; line-height: 1.55; color: #334155; }
      #glCard .gl-tags { display: flex; flex-wrap: wrap; gap: 6px; }
      #glCard .gl-tags span { padding: 3px 10px; border-radius: 999px; background: #f1f5f9; border: 1px solid #e2e8f0; color: #334155; font-size: 12px; font-weight: 600; }
    </style>"""

JS = """<script id="gl-term-script">
        (function () {
          var ov = document.createElement("div");
          ov.id = "glOverlay";
          ov.innerHTML =
            '<div id="glCard" role="dialog" aria-modal="true" aria-labelledby="glEn">' +
            '<div class="gl-head"><span class="gl-badge"><i class="ph-bold ph-book-open"></i><span id="glCat"></span></span>' +
            '<h3 class="gl-en" id="glEn"></h3><p class="gl-vi" id="glVi"></p>' +
            '<button type="button" class="gl-close" id="glClose" aria-label="Đóng"><i class="ph-bold ph-x"></i></button></div>' +
            '<div class="gl-body"><p class="gl-label">Định nghĩa</p><p class="gl-def" id="glDef"></p>' +
            '<div class="gl-ex" id="glExBox"><p class="gl-label"><i class="ph-bold ph-lightbulb"></i>Ví dụ thực tế</p><p id="glEx"></p></div>' +
            '<div id="glRelBox"><p class="gl-label">Từ khóa liên quan</p><div class="gl-tags" id="glRel"></div></div></div></div>';
          (document.querySelector("main") || document.body).appendChild(ov);
          var last = null;
          function byId(id) { return document.getElementById(id); }
          function open(el) {
            last = el;
            byId("glCat").textContent = el.getAttribute("data-cat") || "Thuật ngữ";
            byId("glEn").textContent = el.getAttribute("data-en") || el.textContent;
            byId("glVi").textContent = el.getAttribute("data-vi") || "";
            byId("glDef").textContent = el.getAttribute("data-def") || "";
            var ex = el.getAttribute("data-ex") || "";
            byId("glEx").textContent = ex;
            byId("glExBox").style.display = ex ? "" : "none";
            var rel = (el.getAttribute("data-rel") || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
            var box = byId("glRel");
            box.innerHTML = "";
            rel.forEach(function (r) { var s = document.createElement("span"); s.textContent = r; box.appendChild(s); });
            byId("glRelBox").style.display = rel.length ? "" : "none";
            ov.classList.add("open");
            byId("glClose").focus();
          }
          function close() {
            ov.classList.remove("open");
            if (last) last.focus();
          }
          document.addEventListener("click", function (e) {
            var el = e.target.closest ? e.target.closest(".gl-term") : null;
            if (el) { e.preventDefault(); open(el); return; }
            if (e.target === ov || (e.target.closest && e.target.closest("#glClose"))) close();
          });
          document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && ov.classList.contains("open")) close();
            if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("gl-term")) {
              e.preventDefault();
              open(e.target);
            }
          });
        })();
      </script>"""

h, n1 = re.subn(r'<style id="gl-term-style">.*?</style>', lambda m: CSS, h, flags=re.S)
h, n2 = re.subn(r'<script id="gl-term-script">.*?</script>', lambda m: JS, h, flags=re.S)
if n1 == 0:
    i = h.find("</head>")
    h = h[:i] + "    " + CSS + "\n  " + h[i:]
if n2 == 0:
    i = h.rfind("</main>")
    h = h[:i] + "  " + JS + "\n    " + h[i:]
print("  css", "thay" if n1 else "chèn mới", "| js", "thay" if n2 else "chèn mới")
open(p, "w", encoding="utf-8").write(h)
