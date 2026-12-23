"""Kiểm tra tương đương cho reading.html khi không có kho mã Learning-Material (KS26_AI_FIRST.md mục 5).
    python check_reading_page.py "<.../Bai doc>" [--shot]
Quét reading.md + reading.html: từ cấm, emoji/ký hiệu, nhãn ngoặc vuông, href="#", lớp dark:, 5 mục, 3 ví dụ.
Mở trang bằng Playwright: lỗi console, bấm hết mô phỏng, mở mọi hộp thoại, chấm tự kiểm tra, cuộn ngang ở 390 px."""
import json, re, sys
from pathlib import Path
sys.stdout.reconfigure(encoding="utf-8")
folder = Path(sys.argv[1]).resolve()
md = (folder / "reading.md").read_text(encoding="utf-8")
html = (folder / "reading.html").read_text(encoding="utf-8")
errs = []
BANNED = ["nhé", "bẫy lập trình", "bẫy cú pháp", "bẫy lỗi", "thần thánh", "bí kíp", "tất tần tật", "bảo bối", "thân mến", "thực chiến",
          "gotcha", "anti-pattern", "khám phá", "tuyệt vời", "chinh phục", "bứt phá", "làm chủ", "giải mã", "hành trình",
          "hãy cùng", "như vậy chúng ta thấy", "thú vị là"]
sim_src = "".join((folder / f).read_text(encoding="utf-8") for f in ("sim.html", "sim.js", "hero.svg", "selftest.json") if (folder / f).exists())
text = (md + "\n" + sim_src).lower()
for w in BANNED:
    if re.search(r"(?<![\wÀ-ỹ])" + re.escape(w) + r"(?![\wÀ-ỹ])", text):
        errs.append(f"từ cấm: {w}")
sym = re.findall(r"[←-⇿⌀-⏿①-➿⬀-⯿\U0001F000-\U0001FAFF]", md + sim_src)
if sym: errs.append(f"emoji/ký hiệu Unicode: {sorted(set(sym))}")
if re.search(r"\[(NOTE|TIP|WARNING|LƯU Ý|CHÚ Ý)\]", md, re.I): errs.append("nhãn ngoặc vuông")
if 'href="#"' in html: errs.append('href="#"')
if re.search(r'class="[^"]*\bdark:', html): errs.append("lớp dark:")
has_sb = "<!-- sandbox" in md
if not has_sb and "pyodide" in html.split("<body")[0]: errs.append("còn nạp Pyodide dù không có khung chạy")
if len(re.findall(r"<!--\s*sandbox", md)) > 3: errs.append("quá 3 khung chạy")
for n in range(1, 6):
    if f'id="section-{n}"' not in html: errs.append(f"thiếu section-{n}")
for s in ("3.1.", "3.2.", "3.3."):
    if not re.search(r"^### " + re.escape(s), md, re.M): errs.append(f"thiếu ví dụ {s}")
if "**Học cùng AI" not in md: errs.append("thiếu khối Học cùng AI")
nq = len(re.findall(r"^\*\*Câu \d+\.\*\*", md, re.M))
if nq != 2: errs.append(f"tự kiểm tra có {nq} câu, cần 2")
for h in re.findall(r"^#{1,3} (.+)$", md, re.M):
    letters = re.sub(r"[^A-Za-zÀ-ỹ]", "", h)
    if len(letters) > 6 and letters.upper() == letters: errs.append(f"tiêu đề in hoa toàn bộ: {h}")
if re.search(r"<button(?![^>]*type=)", html): errs.append("button thiếu type")
if "{{" in html: errs.append("còn {{...}}")

from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel="msedge")
    pg = b.new_page(viewport={"width": 1366, "height": 800})
    logs = []
    pg.on("console", lambda m: logs.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: logs.append("pageerror: " + str(e)))
    pg.goto((folder / "reading.html").as_uri(), wait_until="networkidle")
    pg.wait_for_timeout(800)
    # mô phỏng
    opts = pg.eval_on_selector_all("#sim-op option", "els => els.map(e => e.value)")
    if not opts: errs.append("mô phỏng không có tình huống")
    for o in opts:
        pg.select_option("#sim-op", o)
        n = pg.evaluate("simFrames.length")
        for _ in range(n - 1): pg.evaluate("simStep(1)")
        badge = pg.inner_text("#sim-badge")
        if badge != f"Bước {n-1}/{n-1}": errs.append(f"mô phỏng {o}: {badge}")
        if not pg.inner_text("#sim-console").strip(): errs.append(f"mô phỏng {o}: console rỗng")
    pg.evaluate("simReset()")
    # khung chạy Python: bấm chạy từng khung, so với "Kết quả mong đợi" (cần mạng để tải Pyodide)
    nsb = pg.evaluate("document.querySelectorAll('[id^=code-sb-]').length")
    for k in range(1, nsb + 1):
        pg.evaluate("document.querySelectorAll('dialog.ks-modal').forEach(d=>{d.open=true})")
        pg.evaluate(f"runPythonCode('code-sb-{k}','output-sb-{k}','container-sb-{k}')")
        try:
            pg.wait_for_function(f"(()=>{{const o=document.getElementById('output-sb-{k}').innerText;return o && !o.startsWith('Đang khởi tạo');}})()", timeout=120000)
        except Exception:
            errs.append(f"khung chạy {k}: không chạy xong (Pyodide không tải được?)"); continue
        out = pg.inner_text(f"#output-sb-{k}")
        if out.startswith("Lỗi") or out.startswith("Không tải"): errs.append(f"khung chạy {k}: {out[:120]}")
        elif pg.evaluate(f"!!document.getElementById('expected-sb-{k}')") and "Khớp" not in pg.inner_text(f"#match-sb-{k}"):
            errs.append(f"khung chạy {k}: kết quả chưa khớp mong đợi: {out[:120]!r}")
        pg.evaluate("document.querySelectorAll('dialog.ks-modal').forEach(d=>{d.open=false})")
    # hộp thoại
    mids = pg.eval_on_selector_all("dialog.ks-modal", "els => els.map(e => e.id)")
    for m in mids:
        pg.evaluate(f"openModal('{m}')")
        if not pg.evaluate(f"document.getElementById('{m}').open"): errs.append(f"không mở được {m}")
        pg.evaluate(f"closeModal('{m}')")
    # tự kiểm tra: chọn đúng đáp án
    keys = json.loads((folder / "selftest.json").read_text(encoding="utf-8"))
    for k, v in keys.items():
        pg.check(f'input[name="{k}"][value="{v["answer"]}"]')
    pg.click("#btn-check-answers")
    res = pg.inner_text("#selftest-result")
    if f"{len(keys)}/{len(keys)}" not in res: errs.append(f"tự kiểm tra: {res!r}")
    if "--shot" in sys.argv:
        pg.screenshot(path=str(folder / "_shot_desktop.png"), full_page=True)
    # 390 px
    pg.set_viewport_size({"width": 390, "height": 800})
    pg.wait_for_timeout(300)
    sw = pg.evaluate("document.documentElement.scrollWidth")
    if sw > 392: errs.append(f"cuộn ngang ở 390 px: scrollWidth={sw}")
    ext = [l for l in logs if not re.search(r"ERR_INTERNET|net::|Failed to load resource|cdn\.tailwindcss", l)]
    if ext: errs.append(f"lỗi console: {ext[:3]}")
    b.close()
print(f"{len(opts)} tình huống mô phỏng, {len(mids)} hộp thoại, {len(keys)} câu tự kiểm tra, {nsb} khung chạy")
if errs:
    print("LỖI:"); [print(" -", e) for e in errs]; sys.exit(1)
print("ĐẠT")
