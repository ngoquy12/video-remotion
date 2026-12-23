"""Dò giao diện Figma bằng phiên đã đăng nhập (figma_profile/): mở URL, chạy một chuỗi bước nhỏ, chụp màn hình
và liệt kê các phần tử có nhãn (nút, ô, tab) để viết script quay.

    python scripts/figma/figma_probe.py <url> <out_dir> [steps.json]

steps.json: danh sách bước, mỗi bước một trong:
    {"wait": 2}                                   chờ giây
    {"click": "text=Duplicate"} / {"click": [x, y]} bấm theo bộ chọn Playwright hoặc tọa độ
    {"dblclick": [x, y]}, {"key": "Shift+1"}, {"type": "Đặt sân"}
    {"drag": [[x1, y1], [x2, y2]]}
    {"shot": "ten_anh"}                           chụp màn hình
    {"goto": "url"}
Mọi tọa độ theo khung nhìn 1920x1080.
"""
import json
import sys
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

for _s in (sys.stdout, sys.stderr):
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

ENGINE = Path(__file__).resolve().parents[2]
PROFILE = ENGINE / "figma_profile"


def dump(page, out: Path, name: str):
    page.screenshot(path=str(out / f"{name}.png"))
    items = page.evaluate("""() => {
      const out = [];
      for (const el of document.querySelectorAll('button,[role=button],[role=tab],[role=menuitem],input,[aria-label],[data-testid]')) {
        const r = el.getBoundingClientRect();
        if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > innerHeight) continue;
        const label = (el.getAttribute('aria-label') || el.innerText || el.value || el.getAttribute('data-testid') || '').trim().replace(/\\s+/g,' ').slice(0,60);
        if (!label) continue;
        out.push([Math.round(r.x+r.width/2), Math.round(r.y+r.height/2), el.tagName.toLowerCase(), el.getAttribute('role')||'', label]);
      }
      return out;
    }""")
    (out / f"{name}.txt").write_text("\n".join(f"{x:5d},{y:5d} {t:6s} {r:9s} {l}" for x, y, t, r, l in items), encoding="utf-8")
    print(f"chụp {name}: {len(items)} phần tử", flush=True)


def main():
    url, out = sys.argv[1], Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    steps = json.loads(Path(sys.argv[3]).read_text(encoding="utf-8")) if len(sys.argv) > 3 else []
    with sync_playwright() as p:
        # Kết nối vào Chrome thường do figma_chrome.py mở (Google chặn đăng nhập trong Chrome do Playwright tự mở).
        browser = p.chromium.connect_over_cdp("http://127.0.0.1:9333")
        ctx = browser.contexts[0]
        page = next((pg for pg in ctx.pages if "figma.com" in pg.url), None) or ctx.new_page()
        page.bring_to_front()
        page.set_viewport_size({"width": 1920, "height": 1080})
        if url != "-":
            page.goto(url)
            page.wait_for_load_state("load", timeout=60000)
            time.sleep(10)
        dump(page, out, "00_open")
        for i, s in enumerate(steps, 1):
            if "wait" in s:
                time.sleep(s["wait"])
            elif "goto" in s:
                page.goto(s["goto"]); page.wait_for_load_state("load", timeout=60000); time.sleep(3)
            elif "click" in s:
                c = s["click"]
                page.mouse.click(*c) if isinstance(c, list) else page.click(c, timeout=10000)
            elif "dblclick" in s:
                page.mouse.dblclick(*s["dblclick"])
            elif "key" in s:
                page.keyboard.press(s["key"])
            elif "type" in s:
                page.keyboard.type(s["type"], delay=60)
            elif "drag" in s:
                (x1, y1), (x2, y2) = s["drag"]
                page.mouse.move(x1, y1); page.mouse.down(); page.mouse.move(x2, y2, steps=25); page.mouse.up()
            if "shot" in s:
                time.sleep(1)
                dump(page, out, f"{i:02d}_{s['shot']}")
        print("URL cuối:", page.url, flush=True)
        # Không đóng trình duyệt: chỉ ngắt kết nối, cửa sổ và phiên đăng nhập giữ nguyên.


if __name__ == "__main__":
    main()
