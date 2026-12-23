"""Quay 2 video "Quản lý công việc" trên lms-admin thật (Chrome thường cổng 9333, đã đăng nhập), canh theo giọng đọc.

    python scripts/desktop/record_lms_work.py daily output/LMS_Khai_bao_ngay [--only 06,07] [--dry]
    python scripts/desktop/record_lms_work.py team  output/LMS_Bao_cao_phong [--only 05]

daily: màn Khai báo ngày (cảnh 03-13). --dry: tập dượt, KHÔNG lưu nháp / gửi (cảnh 10-12 chỉ mở hộp rồi huỷ).
team:  màn Báo cáo phòng (cảnh 03, 04, 05, 07, 09, 10); tên nhân sự khác bị làm mờ ngay trong trang.
Trang dựng ở 1536x864, tỉ lệ 1,25 → khung 1920x1080 (chữ to hơn). Ra: voice/clipNN.mp4 + clipNN.json.
"""
import json
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent / "figma"))
from figma_lib import Rec  # noqa: E402
from record_vscode import Cues, apply_voice, cue, extend, until  # noqa: E402

for _s in (sys.stdout, sys.stderr):
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

BASE = "https://lms-admin.rikkei.edu.vn"
SCALE = 1.25
VW, VH = 1536, 864
TAIL = 1.0
ME = "Ngọ Văn Quý"
CONTENT1 = "Dựng video hướng dẫn sử dụng hệ thống báo cáo công việc cá nhân và Báo cáo phòng"
CONTENT2 = "Dựng video hướng dẫn sử dụng app phụ huynh trên nền tảng Android"
DRY = "--dry" in sys.argv


# ---------------------------------------------------------------- tiện ích
def box(loc, pad=0):
    loc.first.wait_for(state="visible", timeout=15000)
    b = loc.first.bounding_box()
    return [b["x"] - pad, b["y"] - pad, b["width"] + 2 * pad, b["height"] + 2 * pad]


def mid(r):
    return r[0] + r[2] / 2, r[1] + r[3] / 2


def union(*rs, pad=6):
    x0 = min(r[0] for r in rs) - pad
    y0 = min(r[1] for r in rs) - pad
    x1 = max(r[0] + r[2] for r in rs) + pad
    y1 = max(r[1] + r[3] for r in rs) + pad
    return [x0, y0, x1 - x0, y1 - y0]


def click(rec, loc, dur=0.6):
    loc.first.scroll_into_view_if_needed()
    rec.click(*mid(box(loc)), dur=dur)


def hover(rec, loc, dur=0.6):
    rec.move(*mid(box(loc)), dur=dur)


def focus(rec, loc_or_rect, label=None, zoom=True, pad=6):
    r = loc_or_rect if isinstance(loc_or_rect, list) else box(loc_or_rect, pad)
    rec.focus(r, label, zoom=zoom)


def typein(rec, loc, text, delay=0.035):
    click(rec, loc, dur=0.5)
    rec.type(text, delay=delay)


def clear_drafts(pg):
    # Bản nháp tạm của màn khai báo nằm ở sessionStorage (pm:report-v2-draft:<ngày>); dọn cả hai cho chắc.
    pg.evaluate("() => { for (const s of [localStorage, sessionStorage]) Object.keys(s).filter(k => k.startsWith('pm:report')).forEach(k => s.removeItem(k)); }")


def guard_before_save(pg):
    """Chốt an toàn trước khi lưu/gửi thật: đúng 2 dòng việc thật và 240′."""
    n = pg.locator("textarea[aria-label^='Nội dung dòng']").count()
    meter = aside(pg).locator("xpath=./div[1]").inner_text()
    if n != 2 or "240" not in meter:
        raise SystemExit(f"DỪNG: khai báo không đúng dự kiến ({n} dòng, {meter!r}), không lưu.")


def setup_page(p):
    b = p.chromium.connect_over_cdp("http://127.0.0.1:9333")
    ctx = b.contexts[0]
    pg = next(x for x in ctx.pages if "lms-admin" in x.url)
    pg.bring_to_front()
    cdp = ctx.new_cdp_session(pg)
    cdp.send("Emulation.setDeviceMetricsOverride", {"width": VW, "height": VH, "deviceScaleFactor": SCALE, "mobile": False})
    return pg


def go(pg, path):
    pg.goto(BASE + path)
    pg.wait_for_load_state("networkidle")
    pg.wait_for_timeout(1200)


def toast_gone(pg):
    pg.wait_for_timeout(300)


# ---------------------------------------------------------------- Khai báo ngày
def aside(pg):
    return pg.locator("aside", has_text="Chọn ngày khác")


def d03(rec, pg, c):
    cue(rec, c, "bấm mục khai báo ngày")
    click(rec, pg.locator("a[href='/work/daily-reports']:visible"))
    pg.locator("h2", has_text="25/11/2026").wait_for()
    pg.wait_for_timeout(1500)
    rec.move(900, 400)
    cue(rec, c, "Bên trái là ngày đang khai")
    left = union(box(pg.locator("h2", has_text="25/11/2026")), box(pg.locator("section", has_text="Việc đã làm")))
    focus(rec, left, "Ngày đang khai · việc đã làm", zoom=False)
    cue(rec, c, "Bên phải là cột tổng hợp")
    focus(rec, aside(pg), "Tổng hợp phút · lưu và gửi", zoom=False)
    hover(rec, aside(pg).get_by_text("Số giờ làm"))
    cue(rec, c, "Dòng tiêu đề")
    focus(rec, pg.locator("h2", has_text="25/11/2026"), "Thứ tư, 25/11/2026")
    rec.move(*mid(box(pg.locator("h2", has_text="25/11/2026"))))


def d04(rec, pg, c):
    strip = pg.locator("div.rounded-2xl", has=pg.locator("[aria-label='Chọn ngày khai báo']"))
    cue(rec, c, "dải bảy ngày")
    focus(rec, strip, "7 ngày gần nhất", zoom=False)
    hover(rec, pg.locator("button[aria-label^='T6 20/11']"))
    cue(rec, c, "Mỗi ô có một chấm màu")
    focus(rec, pg.locator("ul[aria-label='Chú thích']"), "Đã gửi · Nháp · Thiếu · Nghỉ · Khoá")
    hover(rec, pg.locator("ul[aria-label='Chú thích']"))
    cue(rec, c, "Biểu tượng ổ khoá")
    focus(rec, pg.locator("button[aria-label^='T5 19/11']"), "Hết hạn sửa")
    hover(rec, pg.locator("button[aria-label^='T5 19/11']"))
    cue(rec, c, "Hai mũi tên")
    rec.unfocus()
    hover(rec, pg.locator("button[aria-label='Lùi 7 ngày']"))
    rec.wait(0.8)
    hover(rec, pg.locator("button[aria-label='Tới 7 ngày']"))
    cue(rec, c, "dải cảnh báo màu đỏ")
    focus(rec, pg.locator("[role=status]", has_text="chưa gửi khai báo"), "Ngày chưa gửi")
    hover(rec, pg.locator("[role=status]", has_text="chưa gửi khai báo").locator("button").first)
    cue(rec, c, "Dòng kế tiếp cho biết hạn sửa")
    focus(rec, pg.locator("[role=status]", has_text="Sửa được tới"), "Hạn sửa")
    hover(rec, pg.locator("[role=status]", has_text="Sửa được tới"))


def d05(rec, pg, c):
    a = aside(pg)
    meter = a.locator("xpath=./div[1]")
    cue(rec, c, "Ô trên cùng")
    focus(rec, meter, "Phút / phút chuẩn")
    hover(rec, meter)
    cue(rec, c, "bậc của thầy cô")
    focus(rec, a.get_by_text("Bậc R4"), "Bậc R4 · Senior")
    hover(rec, a.get_by_text("Bậc R4"))
    cue(rec, c, "Ô số giờ làm")
    hrs = a.locator("label", has_text="Số giờ làm")
    focus(rec, hrs, "Số giờ làm · 0 = nghỉ")
    click(rec, hrs.locator("input"))
    cue(rec, c, "Hai dòng tuần này")
    wk = a.locator("div", has_text="Tuần này").filter(has_text="Tháng này").last
    focus(rec, wk, "Cộng dồn tuần · tháng")
    hover(rec, wk)
    cue(rec, c, "chọn ở ô chọn ngày")
    focus(rec, a.locator("label", has_text="Chọn ngày khác"), "Chọn ngày khác")
    hover(rec, a.locator("label", has_text="Chọn ngày khác").locator("input"))


def row(pg, n):
    return pg.locator("li", has=pg.locator(f"input[aria-label='Số lượng dòng {n}']"))


def pick(rec, pg, q, option_text):
    combo = pg.locator("input[role=combobox]")
    click(rec, combo)
    pg.wait_for_timeout(400)
    rec.type(q, delay=0.08)
    pg.wait_for_timeout(500)
    click(rec, pg.get_by_role("option").filter(has_text=option_text))
    pg.wait_for_timeout(500)


def d06(rec, pg, c):
    if pg.locator("textarea[aria-label^='Nội dung dòng']").count():
        raise SystemExit("DỪNG: trang đang có sẵn dòng việc (bản nháp cũ?), không quay tiếp.")
    combo = pg.locator("input[role=combobox]")
    cue(rec, c, "Bấm vào ô tìm việc")
    click(rec, combo)
    pg.wait_for_timeout(600)
    cue(rec, c, "mỗi việc có mã")
    focus(rec, pg.get_by_role("listbox"), "Danh sách việc của phòng", zoom=False)
    hover(rec, pg.get_by_role("option").nth(1))
    pg.mouse.wheel(0, 300)
    rec.wait(0.6)
    cue(rec, c, "Gõ vài chữ để lọc")
    rec.unfocus()
    rec.type("tài liệu", delay=0.1)
    pg.wait_for_timeout(500)
    cue(rec, c, "rồi chọn việc viết tài liệu")
    opt = pg.get_by_role("option").filter(has_text="Viết tài liệu kỹ thuật")
    focus(rec, opt, "LMS-VH-TAILIEU · 120′/Tài liệu")
    click(rec, opt)
    rec.unfocus()
    cue(rec, c, "Một dòng mới hiện ra")
    focus(rec, row(pg, 1), "Khai số lượng", zoom=False)
    cue(rec, c, "Nhập số lượng là một")
    typein(rec, pg.locator("input[aria-label='Số lượng dòng 1']"), "1", delay=0.1)
    cue(rec, c, "Hệ thống tính ngay")
    focus(rec, row(pg, 1).locator("p", has_text="×"), "1 Tài liệu × 120′ = 120′")
    cue(rec, c, "ghi rõ đã làm gì")
    rec.unfocus()
    typein(rec, pg.locator("textarea[aria-label='Nội dung dòng 1']"), CONTENT1)


def d07(rec, pg, c):
    cue(rec, c, "Mình chọn lại việc viết tài liệu")
    pick(rec, pg, "tài liệu", "Viết tài liệu kỹ thuật")
    q2 = pg.locator("input[aria-label='Số lượng dòng 2']")
    q2.scroll_into_view_if_needed()
    cue(rec, c, "nhập số lượng một")
    typein(rec, q2, "1", delay=0.1)
    typein(rec, pg.locator("textarea[aria-label='Nội dung dòng 2']"), CONTENT2)
    cue(rec, c, "Ô phút trong ngày bên phải")
    meter = aside(pg).locator("xpath=./div[1]")
    focus(rec, meter, "240′ / 480′ · 50%")
    hover(rec, meter)


def d08(rec, pg, c):
    combo = pg.locator("input[role=combobox]")
    cue(rec, c, "Bấm vào ô tìm")
    click(rec, combo)
    cue(rec, c, "gõ mã việc")
    rec.type("triage", delay=0.1)
    pg.wait_for_timeout(400)
    cue(rec, c, "dùng phím mũi tên")
    rec.key("ArrowDown", "↓")
    rec.key("Enter", "Enter")
    q3 = pg.locator("input[aria-label='Số lượng dòng 3']")
    q3.scroll_into_view_if_needed()
    cue(rec, c, "mười phút cho mỗi ticket")
    focus(rec, row(pg, 3), "10′ / Ticket", zoom=False)
    cue(rec, c, "nhập thử số lượng ba")
    rec.unfocus()
    typein(rec, q3, "3", delay=0.1)
    cue(rec, c, "Bấm dấu nhân")
    x = pg.locator("button[aria-label='Xoá dòng 3']")
    focus(rec, x, "Xoá dòng")
    click(rec, x)
    rec.unfocus()
    cue(rec, c, "hệ thống hỏi lại cho chắc")
    dlg = pg.get_by_role("dialog")
    focus(rec, dlg, None, zoom=False)
    cue(rec, c, "mình chọn xoá dòng")
    click(rec, dlg.get_by_role("button", name="Xoá dòng"))
    rec.unfocus()


def d09(rec, pg, c):
    cue(rec, c, "Bấm nút thêm việc tự do")
    click(rec, pg.get_by_role("button", name="+ Việc tự do"))
    dlg = pg.get_by_role("dialog")
    dlg.wait_for()
    cue(rec, c, "Hộp thoại hỏi tên việc")
    focus(rec, dlg, "Tên việc · Số phút thực tế · Ghi chú", zoom=False)
    hover(rec, dlg.locator("input").first)
    cue(rec, c, "Lưu ý dòng chú thích")
    focus(rec, dlg.get_by_text("Leader duyệt số phút"), "Chờ Leader duyệt")
    hover(rec, dlg.get_by_text("Leader duyệt số phút"))
    cue(rec, c, "nên bấm huỷ")
    rec.unfocus()
    click(rec, dlg.get_by_role("button", name="Huỷ"))


def d10(rec, pg, c):
    a = aside(pg)
    cue(rec, c, "Bấm nút lưu nháp")
    focus(rec, a.get_by_role("button", name="Lưu nháp"), "Lưu nháp")
    hover(rec, a.get_by_role("button", name="Lưu nháp"))
    cue(rec, c, "nhấn tổ hợp phím lưu nhanh")
    rec.unfocus()
    if DRY:
        rec.log("key", combo="Ctrl + S")
    else:
        guard_before_save(pg)
        rec.key("Control+s", "Ctrl + S")
        pg.get_by_text("Đã lưu khai báo").first.wait_for(timeout=15000)
    cue(rec, c, "trạng thái chuyển sang nháp")
    st = a.locator("div", has_text="Trạng thái").last
    focus(rec, st, "Nháp")
    hover(rec, st)
    cue(rec, c, "chấm của hôm nay đổi màu vàng")
    focus(rec, pg.locator("button[aria-label^='T4 25/11']"), "Chấm vàng = nháp")
    hover(rec, pg.locator("button[aria-label^='T4 25/11']"))


def d11(rec, pg, c):
    a = aside(pg)
    cue(rec, c, "bấm nút gửi")
    click(rec, a.get_by_role("button", name="Gửi", exact=True))
    dlg = pg.get_by_role("dialog")
    dlg.wait_for()
    pg.wait_for_timeout(400)
    cue(rec, c, "Hộp xác nhận tóm tắt")
    focus(rec, dlg, "Giờ · số dòng · phút · % đạt")
    cue(rec, c, "Kiểm tra lại rồi bấm gửi")
    btn = dlg.get_by_role("button", name="Gửi", exact=True)
    hover(rec, btn)
    rec.unfocus()
    if DRY:
        click(rec, dlg.get_by_role("button", name="Huỷ"))
    else:
        click(rec, btn)
        pg.get_by_text("Đã gửi khai báo").first.wait_for(timeout=15000)
    cue(rec, c, "trạng thái đổi thành đã gửi")
    st = a.locator("div", has_text="Trạng thái").last
    focus(rec, st, "Đã gửi · giờ gửi")
    hover(rec, st)
    cue(rec, c, "chấm của hôm nay chuyển sang màu xanh")
    focus(rec, pg.locator("button[aria-label^='T4 25/11']"), "Chấm xanh = đã gửi")
    hover(rec, pg.locator("button[aria-label^='T4 25/11']"))


def d12(rec, pg, c):
    a = aside(pg)
    cue(rec, c, "nút lưu thay đổi")
    b = a.get_by_role("button", name="Lưu thay đổi")
    if b.count():
        focus(rec, b, "Lưu thay đổi")
        hover(rec, b)
    cue(rec, c, "Bên dưới xuất hiện khung nhận xét")
    rec.unfocus()
    sec = pg.locator("section[aria-label='Nhận xét']")
    if sec.count():
        rec.move(700, 500)
        for _ in range(6):
            pg.mouse.wheel(0, 120)
            rec.wait(0.08)
        sec.scroll_into_view_if_needed()
        pg.wait_for_timeout(500)
        focus(rec, sec, "Nhận xét")
        hover(rec, sec.locator("textarea"))
        cue(rec, c, "thầy cô trả lời ngay tại đây")
        hover(rec, sec.get_by_role("button", name="Gửi nhận xét"))
    rec.wait(1.0)
    rec.unfocus()
    pg.evaluate("() => window.scrollTo({top: 0, behavior: 'smooth'})")
    for sel in ("main", "[class*='overflow-y-auto']"):
        pass


def scroll_top(pg):
    pg.evaluate("() => { window.scrollTo(0,0); document.querySelectorAll('*').forEach(e => { if (e.scrollTop > 0) e.scrollTop = 0; }); }")


def maybe_discard(pg):
    d = pg.get_by_role("dialog")
    if d.count() and d.get_by_role("button", name="Bỏ thay đổi").count():
        d.get_by_role("button", name="Bỏ thay đổi").click()
        pg.wait_for_timeout(600)


def d13(rec, pg, c):
    scroll_top(pg)
    pg.wait_for_timeout(500)
    cue(rec, c, "Bấm ngày hai mươi bốn")
    click(rec, pg.locator("button[aria-label='Mở khai báo ngày 24/11/2026']"))
    maybe_discard(pg)
    pg.locator("h2", has_text="24/11/2026").wait_for()
    cue(rec, c, "vẫn trong hạn sửa")
    focus(rec, pg.locator("[role=status]", has_text="Sửa được tới"), "Còn trong hạn sửa")
    hover(rec, pg.locator("[role=status]", has_text="Sửa được tới"))
    cue(rec, c, "Còn ngày mười chín")
    rec.unfocus()
    click(rec, pg.locator("button[aria-label^='T5 19/11']"))
    pg.locator("h2", has_text="19/11/2026").wait_for()
    pg.wait_for_timeout(500)
    focus(rec, pg.locator("[role=status]", has_text="Đã khoá"), "Đã khoá")
    hover(rec, pg.locator("[role=status]", has_text="Đã khoá"))
    cue(rec, c, "Ngày đã khoá chỉ xem được")
    focus(rec, aside(pg), "Không có nút lưu / gửi", zoom=False)
    hover(rec, aside(pg).get_by_text("Trạng thái"))
    cue(rec, c, "bấm ngày hôm nay")
    rec.unfocus()
    click(rec, pg.locator("button[aria-label^='T4 25/11']"))
    pg.locator("h2", has_text="25/11/2026").wait_for()


DAILY = {"03": d03, "04": d04, "05": d05, "06": d06, "07": d07, "08": d08, "09": d09, "10": d10, "11": d11, "12": d12, "13": d13}


# ---------------------------------------------------------------- Báo cáo phòng
BLUR_JS = """(me) => {
  const run = () => document.querySelectorAll('table tbody td:first-child a').forEach(a => {
    a.style.filter = a.textContent.trim() === me ? '' : 'blur(7px)';
  });
  run();
  if (!window.__blurObs) { window.__blurObs = new MutationObserver(run); window.__blurObs.observe(document.body, {subtree: true, childList: true, characterData: true}); }
}"""


def table(pg):
    return pg.locator("table[aria-label='Phút ghi nhận theo ngày']")


def col(pg, header_text):
    th = table(pg).locator("thead th", has_text=header_text).first
    t = box(table(pg))
    h = box(th)
    return [h[0], h[1], h[2], t[1] + t[3] - h[1]]


def t03(rec, pg, c):
    cue(rec, c, "bấm mục báo cáo phòng")
    click(rec, pg.locator("a[href='/work/team-reports']:visible"))
    table(pg).wait_for()
    pg.evaluate(BLUR_JS, ME)
    pg.wait_for_timeout(1200)
    sel = pg.locator("select").first
    cue(rec, c, "Ô phòng ban")
    focus(rec, pg.locator("label", has_text="Phòng ban"), "Phòng ban")
    hover(rec, sel)
    cue(rec, c, "Mình chọn phòng phát triển hệ thống")
    rec.log("click", x=mid(box(sel))[0], y=mid(box(sel))[1])
    sel.select_option(label="LMS - Phát Triển Hệ Thống")
    pg.wait_for_timeout(1500)
    cue(rec, c, "tên các nhân sự khác")
    rec.unfocus()
    names = table(pg).locator("tbody tr td:first-child")
    focus(rec, union(box(names.first), box(names.nth(names.count() - 2))), "Tên người khác được làm mờ", zoom=False)
    hover(rec, names.nth(1))


def t04(rec, pg, c):
    cue(rec, c, "Tiếp theo là kỳ xem")
    focus(rec, pg.get_by_role("tablist"), "Tuần · Tháng · Khoảng ngày")
    hover(rec, pg.get_by_role("tab", name="Tuần"))
    cue(rec, c, "nhãn bên cạnh")
    lab = pg.get_by_text("Tuần 23/11/2026")
    focus(rec, lab, "Kỳ đang xem")
    hover(rec, lab)
    cue(rec, c, "Nút trước lùi về tuần trước")
    rec.unfocus()
    click(rec, pg.get_by_role("button", name="Trước"))
    pg.wait_for_timeout(1500)
    cue(rec, c, "nút sau tiến tới tuần sau")
    click(rec, pg.get_by_role("button", name="Sau"))
    pg.wait_for_timeout(1200)
    click(rec, pg.get_by_role("button", name="Sau"))
    pg.wait_for_timeout(1200)
    cue(rec, c, "Nút hôm nay")
    click(rec, pg.get_by_role("button", name="Hôm nay"))
    pg.wait_for_timeout(1200)


def t05(rec, pg, c):
    rows = table(pg).locator("tbody tr")
    cue(rec, c, "Mỗi hàng là một nhân sự")
    focus(rec, col(pg, "Nhân sự"), "Nhân sự · bậc", zoom=False)
    hover(rec, table(pg).get_by_role("link", name=ME))
    cue(rec, c, "Mỗi cột là một ngày")
    focus(rec, box(table(pg).locator("thead tr")), "Các ngày trong kỳ", zoom=False)
    hover(rec, table(pg).locator("thead th", has_text="28/11"))
    cue(rec, c, "Ô ngày hai mươi lăm")
    cell = pg.locator(f"button[aria-label^='{ME}, 25/11']")
    focus(rec, cell, "240′/480′ · 50%")
    hover(rec, cell)
    cue(rec, c, "Cột cả kỳ")
    focus(rec, col(pg, "Cả kỳ"), "Cả kỳ: phút / chuẩn · %", zoom=False)
    tds = rows.first.locator("td")
    hover(rec, tds.nth(tds.count() - 2))
    cue(rec, c, "Cột ngày thiếu")
    focus(rec, col(pg, "Ngày thiếu"), "Số ngày chưa gửi", zoom=False)
    hover(rec, rows.first.locator("td").last)
    cue(rec, c, "Hàng tổng phòng")
    focus(rec, box(rows.last), "Tổng phòng", zoom=False)
    hover(rec, rows.last.locator("td").first)


def t07(rec, pg, c):
    cell = pg.locator(f"button[aria-label^='{ME}, 25/11']")
    cue(rec, c, "Bấm vào ô ngày đó")
    click(rec, cell)
    dlg = pg.get_by_role("dialog")
    dlg.locator("table").first.wait_for(timeout=15000)
    pg.wait_for_timeout(600)
    cue(rec, c, "tiêu đề ghi tên và ngày")
    focus(rec, dlg.get_by_role("heading"), "Người khai · ngày")
    hover(rec, dlg.get_by_role("heading"))
    cue(rec, c, "Bảng bên trong liệt kê từng việc")
    focus(rec, dlg.locator("table").first, "Việc · phút · nội dung", zoom=False)
    hover(rec, dlg.locator("table tbody tr").first)
    cue(rec, c, "Bên dưới là khung nhận xét")
    sec = dlg.locator("section[aria-label='Nhận xét']")
    focus(rec, sec, "Góp ý cho người khai")
    hover(rec, sec.locator("textarea"))
    cue(rec, c, "Bấm dấu nhân hoặc phím thoát")
    rec.unfocus()
    hover(rec, dlg.get_by_role("button", name="Đóng"))
    rec.key("Escape", "Esc")
    pg.wait_for_timeout(600)


def t09(rec, pg, c):
    cue(rec, c, "Thử chuyển sang xem theo tháng")
    click(rec, pg.get_by_role("tab", name="Tháng"))
    pg.wait_for_timeout(2000)
    cue(rec, c, "cuộn ngang")
    wrap = pg.locator("div.overflow-x-auto", has=table(pg))
    hover(rec, table(pg).locator("tbody tr").first.locator("td").nth(12))
    wrap.evaluate("e => e.scrollBy({left: 900, behavior: 'smooth'})")
    rec.wait(1.6)
    cue(rec, c, "cột tên nhân sự luôn giữ cố định")
    focus(rec, col(pg, "Nhân sự"), "Cột tên cố định", zoom=False)
    rec.wait(1.2)
    wrap.evaluate("e => e.scrollTo({left: 0, behavior: 'smooth'})")
    cue(rec, c, "chọn khoảng ngày")
    rec.unfocus()
    click(rec, pg.get_by_role("tab", name="Khoảng ngày"))
    pg.wait_for_timeout(800)
    frm = pg.locator("label", has_text="Từ").locator("input[type=date]")
    to = pg.locator("label", has_text="Đến").locator("input[type=date]")
    cue(rec, c, "ví dụ từ mười sáu")
    click(rec, frm)
    frm.fill("2026-11-16")
    rec.log("type", text="16/11/2026")
    pg.wait_for_timeout(500)
    click(rec, to)
    to.fill("2026-11-25")
    rec.log("type", text="25/11/2026")
    pg.wait_for_timeout(1500)
    cue(rec, c, "Nếu ngày từ nằm sau ngày đến")
    click(rec, to)
    to.fill("2026-11-10")
    pg.wait_for_timeout(600)
    err = pg.get_by_text("Ngày Từ phải trước")
    focus(rec, union(box(to), box(err)), "Báo lỗi khoảng ngày")
    cue(rec, c, "sửa lại là bảng hiện ra")
    rec.unfocus()
    click(rec, to)
    to.fill("2026-11-25")
    pg.wait_for_timeout(1500)
    cue(rec, c, "tối đa sáu mươi hai ngày")
    focus(rec, union(box(frm), box(to)), "Tối đa 62 ngày")
    hover(rec, to)


def t10(rec, pg, c):
    btn = pg.get_by_role("button", name="Xuất Excel")
    cue(rec, c, "bấm nút xuất Excel")
    focus(rec, btn, "Xuất Excel")
    click(rec, btn)
    rec.unfocus()
    pg.wait_for_timeout(2500)
    cue(rec, c, "quay về xem theo tuần")
    click(rec, pg.get_by_role("tab", name="Tuần"))
    pg.wait_for_timeout(1200)


TEAM = {"03": t03, "04": t04, "05": t05, "07": t07, "09": t09, "10": t10}


# ---------------------------------------------------------------- chạy
def main():
    kind, vdir = sys.argv[1], Path(sys.argv[2]).resolve()
    only = set()
    if "--only" in sys.argv:
        only = {x.strip() for x in sys.argv[sys.argv.index("--only") + 1].split(",")}
    scenes = DAILY if kind == "daily" else TEAM
    tl = json.loads((vdir / "voice" / "orig" / "timeline.json").read_text(encoding="utf-8"))
    with sync_playwright() as p:
        pg = setup_page(p)
        if kind == "daily":
            clear_drafts(pg)
            go(pg, "/work/items" if not only or "03" in only else "/work/daily-reports")
        else:
            go(pg, "/work/daily-reports")
            pg.evaluate(BLUR_JS, ME)
            if only and "03" not in only:
                go(pg, "/work/team-reports")
                pg.evaluate(BLUR_JS, ME)
                pg.locator("select").first.select_option(label="LMS - Phát Triển Hệ Thống")
                pg.wait_for_timeout(1500)
        rec = Rec(pg, vdir / "voice", scale=1.0, meta={})  # khung screencast = điểm ảnh CSS (1536x864), Remotion tự phóng
        rec.pos = (760, 430)
        for n, fn in scenes.items():
            if only and n not in only:
                continue
            c = Cues(tl, f"canh{n}")
            rec.start(f"clip{n}")
            try:
                fn(rec, pg, c)
            except Exception as e:
                import traceback
                traceback.print_exc()
                rec.log("error", text=str(e))
                print(f"LỖI cảnh {n}: {e}", flush=True)
            until(rec, c.end() + TAIL + 0.4)
            rec.stop(hold=0)
            apply_voice(vdir, n, c)
            extend(vdir, n)


if __name__ == "__main__":
    main()
