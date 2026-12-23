"""Mở Chrome THƯỜNG (không cờ tự động hóa, nên Google cho đăng nhập) với hồ sơ riêng và cổng gỡ lỗi 9333.
Người dùng tự đăng nhập Figma trong cửa sổ này và để cửa sổ mở; các script quay kết nối vào qua
playwright.connect_over_cdp("http://127.0.0.1:9333").

    python scripts/figma/figma_chrome.py [url]
"""
import subprocess
import sys
from pathlib import Path

ENGINE = Path(__file__).resolve().parents[2]
PROFILE = ENGINE / "figma_profile_cdp"
PORT = 9333
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
URL = sys.argv[1] if len(sys.argv) > 1 else "https://www.figma.com/login"

PROFILE.mkdir(exist_ok=True)
subprocess.Popen([CHROME, f"--remote-debugging-port={PORT}", f"--user-data-dir={PROFILE}", "--no-first-run",
                  "--no-default-browser-check", "--start-maximized", URL],
                 creationflags=getattr(subprocess, "DETACHED_PROCESS", 0) | getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0))
print(f"Chrome đã mở (cổng {PORT}, hồ sơ {PROFILE.name}). Đăng nhập Figma rồi ĐỂ CỬA SỔ MỞ.".encode("utf-8").decode("utf-8", "replace"))
