"""Quay cảnh 2 (trang hướng dẫn tải ứng dụng) theo giao diện mới của https://app.rikkei.edu.vn (11/2026).

Khác record_app_landing.py (trang chạy thử cũ, hai thẻ tải ở trang đầu): trang đầu nay là trang chọn vai trò
("Tôi là phụ huynh" / "Tôi là sinh viên"), thẻ tải Android/iOS nằm ở trang của từng vai trò.
Mỗi video chỉ cho MỘT nền tảng: bản android chỉ khoanh thẻ Android, không nhắc iPhone (và ngược lại).
Quay bằng CDP screencast của Chrome không giao diện: khung hình chỉ có nội dung trang, không có thanh địa chỉ.
Thao tác canh theo mốc lời đọc trong voice/timeline.json (tạo giọng cảnh 2 trước).

    python scripts/desktop/record_app_guide.py <thư mục video tuyệt đối> [phu-huynh|sinh-vien] [android|ios]
"""
import json
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "figma"))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from figma_lib import Rec, center  # noqa: E402
from record_vscode import Cues, until  # noqa: E402

URL = "https://app.rikkei.edu.vn/"
ROLE = {"phu-huynh": ("parent", "Tôi là phụ huynh"), "sinh-vien": ("student", "Tôi là sinh viên")}
OS_LABEL = {"android": "Android", "ios": "iOS"}


def rect(page, sel):
    r = page.locator(sel).first.bounding_box()
    return [r["x"], r["y"], r["width"], r["height"]]


def card_of(page, sel):
    """Khung thẻ tải về chứa nút `sel`: đi lên tới phần tử đầu tiên cao hơn 150 px (cả thẻ: biểu tượng, tên, hai nút)."""
    return page.evaluate(
        """(sel) => { let e = document.querySelector(sel);
            while (e && e.getBoundingClientRect().height < 150) e = e.parentElement;
            const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }""",
        sel,
    )


def main(lesson: Path, role: str = "phu-huynh", os_: str = "android"):
    vdir = lesson / "voice"
    tl = json.loads((vdir / "timeline.json").read_text(encoding="utf-8"))
    c = Cues(tl, "canh02")
    role_key, role_label = ROLE[role]
    with sync_playwright() as p:
        b = p.chromium.launch(headless=True, channel="chrome")
        ctx = b.new_context(viewport={"width": 1920, "height": 1080}, color_scheme="light", locale="vi-VN")
        page = ctx.new_page()
        page.goto(URL, wait_until="networkidle")
        page.wait_for_timeout(800)
        rec = Rec(page, vdir)
        rec.pos = (1500, 760)
        rec.start("clip02")

        # Trang đầu: giới thiệu, rồi chọn thẻ vai trò.
        until(rec, c.at("Nhà trường có một trang hướng dẫn riêng"))
        rec.focus([400, 120, 1120, 530], label=None)
        until(rec, c.at("chọn thẻ tôi là"))
        role_card = rect(page, f'a.role-card[data-role-link="{role_key}"]')
        rec.focus(role_card, label=role_label)
        rec.move(*center(role_card), dur=0.9)
        until(rec, c.at("dành riêng cho"))  # giữ khung đỏ quanh thẻ tới gần hết câu rồi mới bấm
        rec.unfocus()
        rec.click(*center(role_card), dur=0.4)
        rec.pause()  # bỏ khung trắng lúc chuyển trang
        page.wait_for_load_state("networkidle")
        page.wait_for_timeout(500)
        rec.resume()

        # Trang của vai trò: chỉ thẻ của nền tảng đang làm video.
        btn_main = f'a.btn-main[data-link="{os_}"]'
        btn_qr = f'button.btn-sub[data-qr="{os_}"]'
        until(rec, c.at("Đầu trang hướng dẫn có thẻ tải về"))
        card = card_of(page, btn_main)
        rec.focus(card, label=OS_LABEL[os_])
        rec.move(*center(card), dur=0.8)

        until(rec, c.at("mình bấm nút quét QR", -1.0))
        q = rect(page, btn_qr)
        rec.focus(q, label="Quét QR")
        rec.click(*center(q), dur=0.9)
        rec.unfocus()
        page.wait_for_timeout(400)

        until(rec, c.at("Một mã QR lớn hiện ra"))
        box = rect(page, "#qrDialog")
        rec.focus(box, label=f"Quét mã này bằng điện thoại {OS_LABEL[os_]}")
        rec.move(box[0] + box[2] + 120, box[1] + box[3] / 2, dur=0.8)

        until(rec, c.at("Nếu đang mở trang ngay trên điện thoại", -0.4))
        rec.unfocus()
        rec.click(*center(rect(page, "#qrClose")), dur=0.8)
        page.wait_for_timeout(300)
        main_btn = rect(page, btn_main)
        rec.focus(main_btn, label="Tải về" if os_ == "android" else "Mở TestFlight")
        rec.move(*center(main_btn), dur=0.9)

        until(rec, c.end() - 0.8)
        rec.stop(hold=0.8)
        b.close()


if __name__ == "__main__":
    main(Path(sys.argv[1]), sys.argv[2] if len(sys.argv) > 2 else "phu-huynh", sys.argv[3] if len(sys.argv) > 3 else "android")
