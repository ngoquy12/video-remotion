"""Mở Chrome (hồ sơ riêng figma_profile/) tại tệp Figma của môn để người dùng TỰ đăng nhập một lần.
Phiên đăng nhập được giữ trong figma_profile/ cho các script quay sau. Đóng cửa sổ khi đăng nhập xong.

    python scripts/figma/figma_login.py [url]
"""
import sys
from pathlib import Path

for _s in (sys.stdout, sys.stderr):  # Windows: console mặc định không in được tiếng Việt
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")
from playwright.sync_api import sync_playwright

ENGINE = Path(__file__).resolve().parents[2]
PROFILE = ENGINE / "figma_profile"
URL = sys.argv[1] if len(sys.argv) > 1 else "https://www.figma.com/login"

with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(str(PROFILE), channel="chrome", headless=False,
                                               viewport=None, args=["--start-maximized"])
    page = ctx.pages[0] if ctx.pages else ctx.new_page()
    page.goto(URL)
    print("Đã mở cửa sổ đăng nhập. Đăng nhập Figma rồi đóng cửa sổ.", flush=True)
    try:
        page.wait_for_event("close", timeout=0)
    except Exception:
        pass
    ctx.close()
print("Đã lưu phiên vào", PROFILE)
