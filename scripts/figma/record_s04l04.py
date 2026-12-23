"""Quay video S04 L04 trực tiếp trên figma.com (tệp IT103 - Demo S04L04), canh theo giọng đọc.

    python scripts/figma/record_s04l04.py "<Lesson 04>/Video_Figma" [--only 05,06] [--export-click]

Cần: Chrome thường đang mở bởi figma_chrome.py và đã đăng nhập; voice/timeline.json đã có (tao_giong.py).
Ra: voice/clipNN.mp4 + clipNN.json cho từng cảnh 02-11 (Remotion vẽ con trỏ, zoom, khoanh vùng từ json).
Mỗi thao tác chờ tới lúc giọng đọc nói cụm từ canh thời điểm (cue) rồi mới làm.
--export-click: bấm thật nút Export ở cảnh 11 (tải một ảnh PNG về máy). Mặc định chỉ đưa chuột tới nút.
"""
import json
import re
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parent))
from figma_lib import Rec, center, connect, el_rect, js, node_rect  # noqa: E402

FILE_KEY = "meobl7T6o0vV0gG8i9bsIf"
FRAME = "Man hinh Dat san"
LEFT = (56, 60, 298, 1080)      # bảng trái (Layers, Assets)
RIGHT = (1680, 40, 1920, 1080)  # bảng Design
TAIL = 1.0


class Cues:
    def __init__(self, tl, key):
        self.s = tl[key]["sentences"]
        self.dur = tl[key]["duration"]

    def at(self, phrase, off=0.0):
        p = phrase.lower()
        for s in self.s:
            i = s["text"].lower().find(p)
            if i >= 0:
                frac = len(s["text"][:i].split()) / max(1, len(s["text"].split()))
                return s["start"] + frac * (s["end"] - s["start"]) + off
        raise KeyError(f"không thấy cụm '{phrase}'")


def until(rec, t):
    d = t - rec.now()
    if d > 0:
        rec.wait(d)


def layer_row(pg, name):
    """Dòng lớp trong Layers: nếu trùng tên, lấy dòng thụt ít nhất (cấp ngoài)."""
    rects = js(pg, """([name, reg]) => [...document.querySelectorAll('span,div')].filter(el => el.children.length === 0 && el.innerText.trim() === name)
        .map(el => el.getBoundingClientRect()).filter(r => r.width > 2 && r.left >= reg[0] && r.top >= reg[1] && r.right <= reg[2] && r.bottom <= reg[3])
        .map(r => [r.left, r.top, r.width, r.height])""", [name, list(LEFT)])
    if not rects:
        raise RuntimeError(f"không thấy dòng lớp {name}")
    rects.sort(key=lambda r: (round(r[0]), r[1]))
    return rects


def type_into(rec, label, value, cue_t=None, region=RIGHT, nth=0):
    r = el_rect(rec.page, label, "input", nth, list(region))
    if not r:
        raise RuntimeError(f"không thấy ô {label}")
    rec.click(*center(r), dur=0.5)
    rec.page.keyboard.press("Control+a")
    rec.type(str(value))
    rec.page.keyboard.press("Enter")
    rec.wait(0.3)


def insert_slow(rec, text, delay=0.08):
    """Gõ tiếng Việt an toàn: chèn từng ký tự (keyboard.type làm rơi chữ khi Figma đang soạn chữ)."""
    # Chèn theo từng từ: chèn từng ký tự nhanh làm Figma rơi chữ (ví dụ "s" sau dấu cách).
    rec.log("type", text=text)
    words = text.split(" ")
    for i, w in enumerate(words):
        rec.page.keyboard.insert_text(w + (" " if i < len(words) - 1 else ""))
        rec.wait(0.3)


def setup(pg):
    """Ngoài khung hình: trang Thuc hanh trống, tab File, khung nhìn 85%."""
    js(pg, """async () => {
      const f = window.figma;
      const p = f.root.children.find(p => p.name === 'Thuc hanh');
      await f.setCurrentPageAsync(p);
      for (const n of [...p.children]) n.remove();
      f.viewport.center = {x: 400, y: 380}; f.viewport.zoom = 0.85;
      p.selection = [];
    }""")
    pg.mouse.click(28, 84)
    pg.wait_for_timeout(800)


# ------------------------------------------------------------------ các cảnh
def s02(rec, c):
    pg = rec.page
    until(rec, c.at("bảng trái", -0.3)); rec.focus((0, 0, 298, 1080), "Bảng trái · Pages và Layers", zoom=False); rec.move(170, 300)
    until(rec, c.at("vùng vẽ", -0.3)); rec.focus((298, 0, 1382, 1000), "Vùng vẽ (Canvas)", zoom=False); rec.move(960, 480)
    until(rec, c.at("thanh nổi ở đáy", -0.3)); rec.focus((700, 1016, 520, 58), "Thanh công cụ (Toolbar)"); rec.move(960, 1044)
    fr = el_rect(pg, "Frame", "button", 0, [700, 1010, 1220, 1080])
    until(rec, c.at("rê chuột lên một nút", 0)); rec.move(*center(fr), dur=0.8)
    until(rec, c.at("bảng thiết kế", -0.3)); rec.focus((1680, 0, 240, 1080), "Bảng thiết kế (Design)", zoom=False); rec.move(1790, 230)
    until(rec, c.at("phím V", -0.2)); rec.unfocus(); rec.key("v", "V")


def s03(rec, c):
    pg = rec.page
    until(rec, c.at("nhấn phím F", 0)); rec.key("f", "F")
    until(rec, c.at("rồi kéo một hình chữ nhật", 0)); rec.drag(760, 160, 1020, 520, dur=1.4)
    until(rec, c.at("gõ chiều rộng", -0.4))
    r = el_rect(pg, "Width", "input", 0, list(RIGHT)); rec.focus((r[0] - 30, r[1] - 12, 230, r[3] + 24), "W · H", zoom=True)
    type_into(rec, "Width", 390)
    until(rec, c.at("chiều cao tám trăm", -0.2)); type_into(rec, "Height", 844)
    rec.unfocus()
    js(pg, "() => { const f=window.figma; const n=f.currentPage.selection[0]; f.viewport.scrollAndZoomIntoView([n]); f.viewport.zoom = Math.min(f.viewport.zoom, 0.95); }")
    until(rec, c.at("nhấp đúp vào tên khung", 0))
    name = js(pg, "() => window.figma.currentPage.selection[0].name")
    row = layer_row(pg, name)[0]
    rec.focus((row[0] - 40, row[1] - 8, 240, row[3] + 16), "Đổi tên lớp", zoom=True)
    rec.click(*center(row), double=True); rec.page.keyboard.press("Control+a")
    insert_slow(rec, FRAME); rec.page.keyboard.press("Enter"); rec.wait(0.4)
    until(rec, c.at("kiểm tra lại", 0)); rec.unfocus()
    fr = node_rect(pg, FRAME); rec.focus((fr[0], fr[1] + fr[3] - 10, fr[2], 60), "390 × 844", zoom=False)
    until(rec, c.at("ctrl và z", 0)); rec.log("hint", combo="Ctrl + Z")


def s04(rec, c):
    pg = rec.page
    js(pg, f"() => {{ const f=window.figma; f.currentPage.selection=[f.currentPage.findOne(n=>n.name==='{FRAME}')]; }}")
    until(rec, c.at("bố cục tự động", -0.3))
    v = el_rect(pg, "VERTICAL", "input", 0, list(RIGHT)); rec.focus((1686, v[1] - 40, 228, 90), "Auto layout · Flow", zoom=True)
    until(rec, c.at("xếp dọc", 0)); rec.click(*center(v))
    rec.wait(0.6)
    until(rec, c.at("khoảng cách giữa các mảnh", -0.2))
    g = el_rect(pg, "Vertical gap between objects", "input", 0, list(RIGHT)); rec.focus((1686, g[1] - 50, 228, 100), "Gap", zoom=True)
    type_into(rec, "Vertical gap between objects", 16)
    until(rec, c.at("lề trong khung", -0.2))
    labs = ["Horizontal padding", "Vertical padding"]
    if not el_rect(pg, labs[0], "input", 0, list(RIGHT)):
        labs = ["Left padding", "Right padding", "Top padding", "Bottom padding"]
    lp = el_rect(pg, labs[0], "input", 0, list(RIGHT)); rec.focus((1686, lp[1] - 30, 228, 90), "Padding", zoom=True)
    for lab in labs:
        type_into(rec, lab, 16)
    until(rec, c.at("cách đều nhau mười sáu", 0)); rec.unfocus()
    fr = node_rect(pg, FRAME); rec.focus(fr, "Khung tự xếp dọc", zoom=False)


def s05(rec, c):
    pg = rec.page
    until(rec, c.at("bấm kho thành phần", 0)); rec.unfocus(); rec.click(28, 196)
    rec.wait(0.8)
    back = el_rect(pg, "Back", "button", 0, list(LEFT))
    if back:  # đang ở trong thư viện: quay ra danh sách thư viện (ngoài lời đọc, rất nhanh)
        rec.click(*center(back), dur=0.3); rec.wait(0.6)
    until(rec, c.at("thẻ tạo trong tệp này", 0))
    card = el_rect(pg, "Created in this file", "h3", 0, list(LEFT))
    rec.click(card[0] + card[2] / 2, card[1] - 60); rec.wait(0.8)
    until(rec, c.at("Các em thấy năm ô", 0)); rec.focus((60, 110, 236, 420), "5 component", zoom=True)
    order = [("ô tìm kiếm", "Search"), ("thẻ sân", "Court"), ("nhãn còn trống", "Available"), ("nút phụ", "Secondary"), ("nút chính", "Primary")]
    for cue, tile in order:
        until(rec, c.at(cue, -0.4))
        rec.unfocus()
        t = el_rect(pg, tile, "button", 0, list(LEFT))
        fr = node_rect(pg, FRAME)
        rec.drag(*center(t), fr[0] + fr[2] / 2, fr[1] + fr[3] - 60, dur=0.8)
    until(rec, c.at("quay lại tab tệp", 0)); rec.click(28, 84); rec.wait(0.6)
    rows = layer_row(pg, FRAME)[0]
    rec.focus((60, rows[1] - 6, 236, 200), "5 Instance trong Frame", zoom=True)
    until(rec, c.at("trang riêng", 0)); rec.unfocus()


def s06(rec, c):
    pg = rec.page
    pg.keyboard.press("Escape")  # trả tiêu điểm bàn phím về vùng vẽ (phím tắt không lọt vào ô nhập)
    until(rec, c.at("Shift và số một", 0)); rec.key("Shift+1", "Shift + 1")
    until(rec, c.at("Chọn khung rồi nhấn", 0))
    row = layer_row(pg, FRAME)[0]; rec.click(*center(row))
    until(rec, c.at("Shift và số hai", 0)); rec.key("Shift+2", "Shift + 2")
    until(rec, c.at("Shift và số không", 0)); rec.key("Shift+0", "Shift + 0")
    z = el_rect(pg, "100%, zoom and view options", "button", 0, list(RIGHT))
    if z:
        rec.focus((z[0] - 20, z[1] - 10, z[2] + 40, z[3] + 20), "Zoom 100%", zoom=True)
    until(rec, c.at("phím thoát", 0)); rec.unfocus(); rec.key("Escape", "Esc"); rec.page.keyboard.press("Escape")
    until(rec, c.at("vài lần", 0)); rec.key("Escape", "Esc")
    # đưa nút chính vào giữa khung nhìn cho cảnh sau (vẫn 100%)
    js(pg, f"() => {{ const f=window.figma; const fr=f.currentPage.findOne(n=>n.name==='{FRAME}'); f.viewport.center={{x: fr.x + fr.width/2, y: fr.y + 330}}; }}")


def s07(rec, c):
    pg = rec.page
    b = node_rect(pg, "Button/Primary", FRAME)
    until(rec, c.at("Nhấp vào nút", 0)); rec.click(*center(b))
    until(rec, c.at("đầu bảng thiết kế", -0.2)); rec.focus((1686, 86, 228, 56), "Primary · From this file", zoom=True)
    until(rec, c.at("Nhấp đúp lần một", 0)); rec.unfocus(); rec.click(*center(b), double=True)
    until(rec, c.at("lần hai", 0)); rec.click(*center(b), double=True); rec.page.keyboard.press("Control+a")
    until(rec, c.at("gõ đặt sân ngay", 0)); insert_slow(rec, "Đặt sân ngay")
    until(rec, c.at("nhấn phím thoát", 0)); rec.key("Escape", "Esc"); rec.page.keyboard.press("Escape")
    until(rec, c.at("tên lớp chữ", 0))
    rows = layer_row(pg, FRAME)[0]
    rec.focus((60, rows[1] - 6, 236, 260), "Lớp chữ trong Instance", zoom=True)


def s08(rec, c):
    pg = rec.page
    js(pg, "() => { window.figma.currentPage.selection = [] }")
    b = node_rect(pg, "Button/Secondary", FRAME)
    until(rec, c.at("Nhấp nút phụ", 0)); rec.click(*center(b))
    until(rec, c.at("tên nút phụ", 0))
    s = el_rect(pg, "Secondary", "button", 0, [1680, 80, 1920, 130]); rec.focus((1686, 86, 228, 56), "Tên component", zoom=False)
    rec.click(*center(s)); rec.wait(0.8)
    until(rec, c.at("Chọn nút chính", 0))
    pr = el_rect(pg, "Primary", "button", 0, [1600, 150, 1920, 600]); rec.unfocus(); rec.click(*center(pr)); rec.wait(0.5)
    rec.page.keyboard.press("Escape")
    until(rec, c.at("kiểm tra lại", 0)); rec.focus((1686, 86, 228, 56), "Secondary → Primary", zoom=True)
    until(rec, c.at("nhanh hơn nhiều", 0)); rec.unfocus()


def s09_setup(pg):
    js(pg, f"""async () => {{
      const f = window.figma;
      const comps = f.root.children.find(p => p.name === 'Components').children;
      const fr = f.currentPage.findOne(n => n.name === '{FRAME}');
      const pick = ['Input/Search', 'Button/Secondary', 'Button/Primary'], dx = [0, 37, 18];
      let y = fr.y + 40;
      for (let i = 0; i < 3; i++) {{
        const inst = comps.find(c => c.name === pick[i]).createInstance();
        f.currentPage.appendChild(inst); inst.x = fr.x + fr.width + 140 + dx[i]; inst.y = y; y += inst.height + 40;
      }}
      f.currentPage.selection = [];
      const all = f.currentPage.children;
      f.viewport.scrollAndZoomIntoView(all); f.viewport.zoom = f.viewport.zoom * 0.95;
    }}""")
    pg.wait_for_timeout(800)


def s09(rec, c):
    pg = rec.page
    until(rec, c.at("ba mảnh đứng tự do", 0))
    free = js(pg, f"""() => {{ const f=window.figma; return f.currentPage.children.filter(n=>n.type==='INSTANCE').map(n=>n.name) }}""")
    u = js(pg, """() => { const f=window.figma; const ns=f.currentPage.children.filter(n=>n.type==='INSTANCE');
        const b=ns.map(n=>n.absoluteBoundingBox); const vb=f.viewport.bounds, z=f.viewport.zoom; const c=document.querySelector('canvas').getBoundingClientRect();
        const x0=Math.min(...b.map(r=>r.x)), y0=Math.min(...b.map(r=>r.y)), x1=Math.max(...b.map(r=>r.x+r.width)), y1=Math.max(...b.map(r=>r.y+r.height));
        return [c.left+(x0-vb.x)*z, c.top+(y0-vb.y)*z, (x1-x0)*z, (y1-y0)*z] }""")
    rec.focus(u, "Cạnh trái lệch nhau", zoom=True)
    until(rec, c.at("nhấp mảnh đầu", 0)); rec.unfocus()
    top = [r for r in layer_row(pg, "Button/Primary")][0]
    bottom = [r for r in layer_row(pg, "Input/Search")][0]
    rec.click(*center(top))
    until(rec, c.at("giữ Shift", 0)); rec.log("key", combo="Shift")
    pg.keyboard.down("Shift"); rec.click(*center(bottom)); pg.keyboard.up("Shift")
    until(rec, c.at("ba mảnh được chọn", -0.2)); rec.focus((1686, 86, 228, 40), "3 selected", zoom=True)
    until(rec, c.at("bấm canh trái", 0)); rec.unfocus()
    al = el_rect(pg, "Align left", "button", 0, list(RIGHT)); rec.click(*center(al))
    until(rec, c.at("thẳng một đường", -0.3))
    u = js(pg, """() => { const f=window.figma; const ns=f.currentPage.children.filter(n=>n.type==='INSTANCE');
        const b=ns.map(n=>n.absoluteBoundingBox); const vb=f.viewport.bounds, z=f.viewport.zoom; const c=document.querySelector('canvas').getBoundingClientRect();
        const x0=Math.min(...b.map(r=>r.x)), y0=Math.min(...b.map(r=>r.y)), x1=Math.max(...b.map(r=>r.x+r.width)), y1=Math.max(...b.map(r=>r.y+r.height));
        return [c.left+(x0-vb.x)*z, c.top+(y0-vb.y)*z, (x1-x0)*z, (y1-y0)*z] }""")
    rec.focus(u, "Align left", zoom=True)
    until(rec, c.at("nút gộp thành biến thể", 0))
    cv = el_rect(pg, "Combine as variants", None, 0, list(RIGHT))
    if cv:
        rec.focus((cv[0] - 10, cv[1] - 8, cv[2] + 20, cv[3] + 16), "Đừng nhấn", zoom=True)


def s10_setup(pg):
    js(pg, f"""() => {{ const f=window.figma; for (const n of f.currentPage.children.filter(n=>n.type==='INSTANCE')) n.remove();
        const fr=f.currentPage.findOne(n=>n.name==='{FRAME}'); f.currentPage.selection=[]; f.viewport.scrollAndZoomIntoView([fr]); }}""")
    pg.wait_for_timeout(800)


def width_input(pg):
    return el_rect(pg, "Width", "input", 0, list(RIGHT)) or el_rect(pg, "Horizontal resizing", "input", 0, list(RIGHT))


def s10(rec, c):
    pg = rec.page
    card = node_rect(pg, "Card/Court", FRAME)
    until(rec, c.at("Nhấp thẻ sân trong khung", 0)); rec.click(*center(card))
    until(rec, c.at("mở danh sách chế độ co giãn", 0))
    w = width_input(pg); rec.focus((w[0] - 30, w[1] - 12, 230, w[3] + 24), "Resizing", zoom=True)
    rec.click(w[0] + w[2] + 14, w[1] + w[3] / 2); rec.wait(0.8)
    until(rec, c.at("lấp đầy khung chứa", 0))
    opt = el_rect(pg, "Fill container", None, 0, [1500, 300, 1920, 900])
    rec.unfocus(); rec.click(*center(opt)); rec.wait(0.6)
    until(rec, c.at("ba trăm năm mươi tám", -0.3))
    card = node_rect(pg, "Card/Court", FRAME); rec.focus(card, "W 358 = 390 − 16 − 16", zoom=True)
    until(rec, c.at("Hai chế độ còn lại", 0)); rec.unfocus()
    w = width_input(pg); rec.click(w[0] + w[2] + 14, w[1] + w[3] / 2); rec.wait(0.6)
    rec.focus((1560, w[1] - 10, 360, 110), "Fixed · Hug · Fill", zoom=True)
    until(rec, c.at("ôm vừa nội dung", 1.5)); pg.keyboard.press("Escape"); rec.unfocus()


def s11(rec, c, export_click):
    pg = rec.page
    until(rec, c.at("Nhấp tên khung", 0))
    row = layer_row(pg, FRAME)[0]; rec.click(*center(row))
    until(rec, c.at("Cuộn bảng thiết kế", 0)); rec.move(1800, 700)
    for _ in range(6):
        pg.mouse.wheel(0, 320); rec.wait(0.15)
    until(rec, c.at("dấu cộng", -0.3))
    add = el_rect(pg, "Add export settings", "button", 0, list(RIGHT)); rec.click(*center(add)); rec.wait(0.6)
    pg.mouse.wheel(0, 400); rec.wait(0.5)
    until(rec, c.at("hai lần", -0.3))
    sc = js(pg, """() => { const el=[...document.querySelectorAll('input[role=spinbutton]')].find(e=>/Export/.test(e.getAttribute('aria-label')||'')); if(!el) return null; const r=el.getBoundingClientRect(); return [r.left,r.top,r.width,r.height] }""")
    rec.focus((1686, sc[1] - 20, 228, 110), "Export · 2x · PNG", zoom=True)
    rec.click(*center(sc)); pg.keyboard.press("Control+a"); rec.type("2x"); pg.keyboard.press("Enter"); rec.wait(0.4)
    until(rec, c.at("bấm nút xuất", -0.2))
    ex = js(pg, """() => { const el=[...document.querySelectorAll('button')].find(b=>/^Export\\s/.test((b.innerText||'').trim())); if(!el) return null; const r=el.getBoundingClientRect(); return [r.left,r.top,r.width,r.height] }""")
    if ex:
        rec.unfocus(); rec.focus((ex[0] - 8, ex[1] - 8, ex[2] + 16, ex[3] + 16), "Export Man hinh Dat san", zoom=True)
        if export_click:
            # Playwright giữ tệp tải về trong thư mục tạm và xóa khi kết thúc: bắt sự kiện tải và lưu vào Downloads.
            import os
            with pg.expect_download(timeout=30000) as dl:
                rec.click(*center(ex))
            d = dl.value
            dst = Path(os.environ["USERPROFILE"]) / "Downloads" / d.suggested_filename
            d.save_as(str(dst))
            print(f"Đã lưu ảnh xuất: {dst}", flush=True)
        else:
            rec.move(*center(ex))
    until(rec, c.at("Mở ảnh ra kiểm tra", 0)); rec.unfocus()
    fr = node_rect(pg, FRAME)
    rec.focus(fr, "Đủ 5 mảnh trong khung", zoom=False)


SCENES = {"02": s02, "03": s03, "04": s04, "05": s05, "06": s06, "07": s07, "08": s08, "09": s09, "10": s10, "11": s11}
def s04_setup(pg):
    """Khung về trạng thái chưa có Auto layout (để quay lại cảnh 4 nhiều lần)."""
    js(pg, f"""() => {{ const f=window.figma; const fr=f.currentPage.findOne(n=>n.name==='{FRAME}'); fr.layoutMode='NONE'; fr.itemSpacing=0;
        fr.paddingLeft=fr.paddingRight=fr.paddingTop=fr.paddingBottom=0; fr.resize(390,844); for (const c of [...fr.children]) c.remove();
        f.currentPage.selection=[fr]; f.viewport.scrollAndZoomIntoView([fr]); f.viewport.zoom=Math.min(f.viewport.zoom,0.95); }}""")
    pg.wait_for_timeout(800)


def reset_assets(pg):
    """Panel Assets về danh sách thư viện gốc: xóa chữ tìm kiếm, bỏ bộ lọc, ra khỏi thư viện đang mở."""
    pg.mouse.click(28, 196); pg.wait_for_timeout(800)
    for _ in range(3):
        for lab in ["Clear search", "Back"]:
            r = el_rect(pg, lab, "button", 0, list(LEFT))
            if r:
                pg.mouse.click(*center(r)); pg.wait_for_timeout(500)
        chip = js(pg, """() => { const el=[...document.querySelectorAll('button')].find(b=>{const r=b.getBoundingClientRect(); return r.left<300 && r.top<140 && b.closest('[class*=chip],[class*=Chip],[class*=pill],[class*=filter]')}); if(!el) return null; const r=el.getBoundingClientRect(); return [r.left,r.top,r.width,r.height] }""")
        if chip:
            pg.mouse.click(*center(chip)); pg.wait_for_timeout(500)
    pg.keyboard.press("Escape")
    pg.mouse.click(28, 84); pg.wait_for_timeout(600)


def s05_setup(pg):
    js(pg, f"() => {{ const f=window.figma; const fr=f.currentPage.findOne(n=>n.name==='{FRAME}'); for (const c of [...fr.children]) c.remove(); f.currentPage.selection=[]; }}")
    reset_assets(pg)


def s11_setup(pg):
    """Xóa thiết lập xuất cũ (mỗi lần quay lại cảnh 11 sẽ thêm một dòng), cuộn bảng Design về đầu."""
    js(pg, f"() => {{ const f=window.figma; const fr=f.currentPage.findOne(n=>n.name==='{FRAME}'); fr.exportSettings=[]; f.currentPage.selection=[]; }}")
    pg.mouse.move(1800, 300)
    for _ in range(8):
        pg.mouse.wheel(0, -400)
    pg.wait_for_timeout(600)


SETUP_BEFORE = {"04": s04_setup, "05": s05_setup, "09": s09_setup, "10": s10_setup, "11": s11_setup}


def main():
    vdir = Path(sys.argv[1]).resolve()
    only = set()
    if "--only" in sys.argv:
        only = {x.strip() for x in sys.argv[sys.argv.index("--only") + 1].split(",")}
    export_click = "--export-click" in sys.argv
    tl = json.loads((vdir / "voice" / "timeline.json").read_text(encoding="utf-8"))
    with sync_playwright() as p:
        pg = connect(p, FILE_KEY)
        rec = Rec(pg, vdir / "voice")
        if not only or "02" in only:
            setup(pg)
        for n, fn in SCENES.items():
            if only and n not in only:
                continue
            key = f"canh{n}"
            c = Cues(tl, key)
            if n in SETUP_BEFORE:
                SETUP_BEFORE[n](pg)
            rec.start(f"clip{n}")
            try:
                fn(rec, c, export_click) if n == "11" else fn(rec, c)
            except Exception as e:
                import traceback; traceback.print_exc(); print(f"LỖI cảnh {n}: {e}", flush=True)
                rec.log("error", text=str(e))
            until(rec, c.dur + TAIL + 0.6)
            rec.stop(hold=0)
            # thao tác dài hơn lời đọc: kéo dài cảnh theo đoạn quay (phần dư là thao tác không lời)
            clip_dur = json.loads((vdir / "voice" / f"clip{n}.json").read_text(encoding="utf-8"))["duration"]
            tl_f = vdir / "voice" / "timeline.json"
            tl2 = json.loads(tl_f.read_text(encoding="utf-8"))
            voice = tl2[key].get("voice_duration", tl2[key]["duration"])
            tl2[key]["voice_duration"] = voice
            tl2[key]["duration"] = round(max(voice, clip_dur - TAIL - 0.3), 3)
            tl_f.write_text(json.dumps(tl2, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
