"""Quay cảnh 2 của video "Cài đặt và sử dụng ứng dụng Rikkei Education": trang hướng dẫn tải ứng dụng.

Trang chạy thử trên máy (rikkei-app-landing, chưa triển khai): python -m http.server 4173 trong thư mục đó.
Quay bằng CDP screencast của một Chromium không giao diện: khung hình chỉ có nội dung trang, không có thanh địa chỉ.
Thao tác canh theo mốc lời đọc trong voice/timeline.json (đã tạo giọng trước).

    python scripts/desktop/record_app_landing.py <thư mục video tuyệt đối> [android|ios]
"""
import json
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "figma"))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figma_lib import Rec, center  # noqa: E402
from record_vscode import Cues, until  # noqa: E402

URL = "http://127.0.0.1:4173/"


def rect(page, sel):
    r = page.locator(sel).first.bounding_box()
    return [r["x"], r["y"], r["width"], r["height"]]


def main(lesson: Path, mode: str = "android"):
    vdir = lesson / "voice"
    tl = json.loads((vdir / "timeline.json").read_text(encoding="utf-8"))
    c = Cues(tl, "canh02")
    with sync_playwright() as p:
        b = p.chromium.launch(headless=True, channel="chrome")
        ctx = b.new_context(viewport={"width": 1920, "height": 1080}, color_scheme="light", locale="vi-VN")
        page = ctx.new_page()
        page.goto(URL, wait_until="networkidle")
        page.wait_for_timeout(800)
        rec = Rec(page, vdir)
        rec.pos = (1500, 700)
        rec.start("clip02")
        if mode == "ios":
            hero = page.locator("main").first.bounding_box()
            until(rec, c.at("mở trang hướng dẫn của nhà trường"))
            rec.focus([hero["x"], hero["y"], hero["width"], 620], label=None)
            until(rec, c.at("Đầu trang có hai thẻ"))
            cards = page.locator(".get-card")
            a = cards.nth(0).bounding_box()
            i = cards.nth(1).bounding_box()
            both = [a["x"], a["y"], i["x"] + i["width"] - a["x"], max(a["height"], i["height"])]
            rec.focus(both, label="Hai thẻ tải về")
            until(rec, c.at("thẻ bên phải dành cho iPhone"))
            rec.focus([i["x"], i["y"], i["width"], i["height"]], label="iPhone / iPad")
            rec.move(*center([i["x"], i["y"], i["width"], i["height"]]), dur=0.8)
            until(rec, c.at("Mình bấm nút quét QR", -0.8))
            q = rect(page, 'button[data-qr="ios"]')
            rec.focus(q, label="Quét QR")
            rec.click(*center(q), dur=0.9)
            rec.unfocus()
            page.wait_for_timeout(400)
            until(rec, c.at("Một mã QR lớn hiện ra"))
            box = rect(page, "#qrDialog")
            rec.focus(box, label="Quét mã này bằng iPhone")
            rec.move(box[0] + box[2] + 120, box[1] + box[3] / 2, dur=0.8)
            until(rec, c.at("Nếu đang mở trang ngay trên iPhone", -0.4))
            rec.unfocus()
            rec.click(*center(rect(page, "#qrClose")), dur=0.8)
            page.wait_for_timeout(300)
            btn = rect(page, 'a[data-link="ios"]')
            rec.focus(btn, label="Mở TestFlight")
            rec.move(*center(btn), dur=0.9)
        else:
            hero = page.locator("main").first.bounding_box()
            until(rec, c.at("Nhà trường có một trang hướng dẫn riêng"))
            rec.focus([hero["x"], hero["y"], hero["width"], 620], label=None)

            until(rec, c.at("Đầu trang có hai thẻ"))
            cards = page.locator(".get-card")
            a = cards.nth(0).bounding_box()
            i = cards.nth(1).bounding_box()
            both = [a["x"], a["y"], i["x"] + i["width"] - a["x"], max(a["height"], i["height"])]
            rec.focus(both, label="Hai thẻ tải về")
            until(rec, c.at("thẻ bên trái cho điện thoại Android"))
            rec.focus([a["x"], a["y"], a["width"], a["height"]], label="Android")
            rec.move(*center([a["x"], a["y"], a["width"], a["height"]]), dur=0.8)
            until(rec, c.at("thẻ bên phải cho iPhone"))
            rec.focus([i["x"], i["y"], i["width"], i["height"]], label="iPhone / iPad")
            rec.move(*center([i["x"], i["y"], i["width"], i["height"]]), dur=0.8)

            until(rec, c.at("mình bấm nút quét QR", -1.0))
            q = rect(page, 'button[data-qr="android"]')
            rec.focus(q, label="Quét QR")
            rec.click(*center(q), dur=0.9)
            rec.unfocus()
            page.wait_for_timeout(400)

            until(rec, c.at("Một mã QR lớn hiện ra"))
            box = rect(page, "#qrDialog")
            rec.focus(box, label="Quét mã này bằng điện thoại")
            rec.move(box[0] + box[2] + 120, box[1] + box[3] / 2, dur=0.8)

            until(rec, c.at("Với iPhone", -0.6))
            rec.unfocus()
            rec.click(*center(rect(page, "#qrClose")), dur=0.8)
            page.wait_for_timeout(300)
            ios = rect(page, 'a[data-link="ios"]')
            rec.focus(ios, label="Cài qua TestFlight")
            rec.move(*center(ios), dur=0.9)

        until(rec, c.end() - 0.8)
        rec.stop(hold=0.8)
        b.close()


if __name__ == "__main__":
    main(Path(sys.argv[1]), sys.argv[2] if len(sys.argv) > 2 else "android")
