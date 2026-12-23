import sys, time, importlib.util
from pathlib import Path
spec = importlib.util.spec_from_file_location("a", str(Path(__file__).with_name("aidd_s14.py"))); a = importlib.util.module_from_spec(spec); spec.loader.exec_module(a)
from playwright.sync_api import sync_playwright
dy = int(sys.argv[1]); steps = int(sys.argv[2]) if len(sys.argv) > 2 else 1
with sync_playwright() as p:
    b, pg = a.page(p)
    box = pg.locator(".editor-instance .xterm").first.bounding_box()
    pg.mouse.move(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    a.mark("wheel", dy=dy, steps=steps)
    for _ in range(steps):
        pg.mouse.wheel(0, dy); time.sleep(0.35)
    print(pg.evaluate(a.TERM_TEXT))
