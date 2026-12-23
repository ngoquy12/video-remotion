"""Quay video "Cài đặt Visual Studio Code và tiện ích" (output/VSCode_cai_dat), canh theo giọng đọc.

    python scripts/desktop/record_vscode.py output/VSCode_cai_dat [--only 02,05]

Cảnh 02: trang tải trên Chrome (cổng CDP 9333, mở bởi scripts/figma/figma_chrome.py), quay bằng CDP screencast.
Cảnh 03-04: bộ cài thật (tải sẵn ở thư mục Downloads), quay vùng cửa sổ bộ cài, chuột thật.
Cảnh 05-07: VS Code tách riêng (scripts/desktop/vscode_demo.py, cổng 9334, hồ sơ sạch), CDP screencast.
Cảnh 08: Chrome (trái) và VS Code (phải) đặt cạnh nhau, quay vùng làm việc của màn hình.
Trong lúc quay không chạm chuột/bàn phím. Ra: voice/clipNN.mp4 + clipNN.json.
"""
import json
import os
import subprocess
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent / "figma"))
import winui as W  # noqa: E402
from screen_rec import ScreenRec  # noqa: E402
from figma_lib import Rec  # noqa: E402

for _s in (sys.stdout, sys.stderr):
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

ENGINE = HERE.parents[1]
SETUP_EXE = Path(os.environ["USERPROFILE"]) / "Downloads" / "VSCodeUserSetup-x64-1.146.0.exe"
TAIL = 1.0
VS_SCALE = 1.2  # VS Code window.zoomLevel 1


class Cues:
    """Mốc lời đọc của một cảnh, có đồng bộ thích ứng: khi thao tác trễ hơn câu đang nói (chờ cài đặt, mạng...),
    câu đó được lùi lại bằng một khoảng lặng chèn trước nó (delay[s]); lời đọc luôn đi cùng hình, không nói trước."""
    def __init__(self, tl, key):
        self.s = tl[key]["sentences"]
        self.dur = tl[key]["duration"]
        self.delay = [0.0] * len(self.s)

    def idx(self, phrase):
        p = phrase.lower()
        for k, s in enumerate(self.s):
            if p in s["text"].lower():
                return k
        raise KeyError(f"không thấy cụm '{phrase}'")

    def at(self, phrase, off=0.0):
        k = self.idx(phrase)
        s = self.s[k]
        i = s["text"].lower().find(phrase.lower())
        frac = len(s["text"][:i].split()) / max(1, len(s["text"].split()))
        return s["start"] + frac * (s["end"] - s["start"]) + off + sum(self.delay[:k + 1])

    def end(self):
        return self.dur + sum(self.delay)


def until(rec, t):
    d = t - rec.now()
    if d > 0:
        rec.wait(d)


LATE = 0.35


def cue(rec, c, phrase, off=0.0):
    """Chờ tới lúc giọng nói cụm `phrase`; nếu thao tác đã trễ, lùi câu chứa cụm đó cho khớp hình."""
    t = c.at(phrase, off)
    late = rec.now() - t
    if late > LATE:
        c.delay[c.idx(phrase)] += late
    else:
        until(rec, t)


def js(pg, code, arg=None):
    return pg.evaluate(code, arg)


def wait_for(fn, timeout=60, step=0.3):
    t0 = time.time()
    while time.time() - t0 < timeout:
        v = fn()
        if v:
            return v
        time.sleep(step)
    return None


# ---------------------------------------------------------------- Chrome: tải bộ cài
def chrome_page(p):
    b = p.chromium.connect_over_cdp("http://127.0.0.1:9333")
    return b, b.contexts[0]


def s02(p, vdir, c):
    b, ctx = chrome_page(p)
    pg = ctx.new_page()
    pg.set_viewport_size({"width": 1920, "height": 1080})
    pg.goto("https://code.visualstudio.com/", wait_until="domcontentloaded")
    pg.wait_for_timeout(2500)
    for t in ("Reject", "Reject all", "Từ chối"):  # banner cookie: chọn từ chối
        loc = pg.get_by_role("button", name=t)
        if loc.count():
            loc.first.click()
            break
    pg.goto("about:blank")
    pg.bring_to_front()
    hwnd = W.find_window("about:blank", 5) or W.find_window("Google Chrome", 5)
    W.user32.ShowWindow(hwnd, 3)  # cửa sổ thu nhỏ thì screencast không có khung hình
    W.topmost(hwnd)
    pg.wait_for_timeout(1000)
    rec = Rec(pg, vdir / "voice")
    rec.start("clip02")
    try:
        cue(rec, c, "gõ địa chỉ trang chủ")
        rec.log("key", combo="code.visualstudio.com")
        rec.wait(1.0)
        pg.goto("https://code.visualstudio.com/", wait_until="domcontentloaded")
        pg.wait_for_timeout(1500)
        btn = js(pg, """() => { const a = [...document.querySelectorAll('a')].find(a => a.offsetWidth && /Download for Windows/i.test(a.innerText));
            if (!a) return null; const r = a.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }""")
        cue(rec, c, "Góc trên bên phải có nút tải")
        rec.move(btn[0] + btn[2] / 2, btn[1] + btn[3] / 2 + 40)
        rec.focus(btn, label="Download for Windows")
        cue(rec, c, "Mình bấm vào nút đó")
        with pg.expect_download(timeout=30000) as d:
            rec.click(btn[0] + btn[2] / 2, btn[1] + btn[3] / 2)
            rec.pause()  # cắt đoạn chờ trang cảm ơn tải
        d.value.cancel()  # bộ cài đã tải sẵn trong Downloads: không tải trùng
        pg.wait_for_load_state("domcontentloaded")
        pg.wait_for_timeout(1200)
        rec.resume()
        rec.unfocus()
        h1 = js(pg, """() => { const h = [...document.querySelectorAll('h1,h2')].find(e => e.offsetWidth); if (!h) return null;
            const r = h.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }""")
        cue(rec, c, "Trang chuyển sang lời cảm ơn")
        if h1:
            rec.focus(h1, label="Thanks for downloading")
        cue(rec, c, "Các em chỉ tải từ trang chủ")
        rec.unfocus()
    finally:
        until(rec, c.end() + TAIL + 0.6)
        rec.stop(hold=0)
        W.topmost(hwnd, False)
        pg.close()


# ---------------------------------------------------------------- Bộ cài
def kill_demo_code():
    subprocess.run(["powershell", "-NoProfile", "-c",
                    "Get-CimInstance Win32_Process -Filter \"name='Code.exe'\" | ? { $_.CommandLine -match 'work_vscode' -and $_.CommandLine -notmatch '--type=' } | % { Stop-Process -Id $_.ProcessId -Force }"])
    time.sleep(3)


def btn(h, text):
    c = W.control(h, text, "TNewButton")
    return c and c["enabled"] and c


def s03_s04(vdir, c3, c4):
    kill_demo_code()
    out = subprocess.run(["tasklist"], capture_output=True, text=True).stdout
    if "Code.exe" in out:
        sys.exit("Còn Visual Studio Code đang chạy: hãy đóng trước khi quay cảnh bộ cài.")
    subprocess.Popen([str(SETUP_EXE), "/MERGETASKS=!desktopicon,!addcontextmenufiles,!addcontextmenufolders"])
    h = wait_for(lambda: next((hh for hh, t, _ in W.windows() if t.startswith("Setup - Microsoft Visual Studio Code")), None), 90)
    W.topmost(h)
    wait_for(lambda: W.control(h, "I accept", "TNewRadioButton"), 30)
    time.sleep(1.0)
    fx, fy, fw, fh = W.frame(h)
    box = (fx, fy, fw, fh)
    W.user32.SetCursorPos(fx + fw // 2, fy + fh + 120)
    rec = ScreenRec(vdir / "voice", meta={"maxScale": 1.75})

    # --- cảnh 03: điều khoản
    rec.start("clip03", box)
    c = c3
    acc = W.control(h, "I accept", "TNewRadioButton")
    cue(rec, c, "Các em chọn dòng đồng ý")
    r = acc["rect"]
    rec.focus((r[0] - 6, r[1] - 4, 200, r[3] + 8), label="I accept the agreement")
    rec.click(r[0] + 8, r[1] + r[3] // 2)
    cue(rec, c, "nút đi tiếp ở góc dưới")
    nx = W.control(h, "Next", "TNewButton")["rect"]
    rec.focus((nx[0] - 4, nx[1] - 4, nx[2] + 8, nx[3] + 8), label="Next")
    cue(rec, c, "mình bấm vào nút đó")
    rec.unfocus()
    rec.click(*W.center(nx))
    wait_for(lambda: W.control(h, None, "TNewCheckListBox"), 15)
    until(rec, c.end() + TAIL + 0.4)
    rec.stop()

    # --- cảnh 04: tác vụ thêm, cài, hoàn tất
    rec.start("clip04", box)
    c = c4
    lb = W.control(h, None, "TNewCheckListBox")
    items = dict(W.list_items(lb["h"]))
    def it(prefix):
        return next(r for t, r in items.items() if t.replace("&", "").startswith(prefix))
    cue(rec, c, "các tác vụ thêm")
    rec.focus(lb["rect"], label="Select Additional Tasks")
    cue(rec, c, "Mình tích ô tạo biểu tượng")
    rec.unfocus()
    r = it("Create a desktop icon")
    rec.click(r[0] + 60, r[1] + r[3] // 2)
    cue(rec, c, "Tích thêm hai ô")
    r1 = it('Add "Open with Code" action to Windows Explorer file')
    r2 = it('Add "Open with Code" action to Windows Explorer directory')
    rec.focus((r1[0], r1[1] - 4, r1[2], r1[3] * 2 + 8), label='Open with Code', zoom=True)
    cue(rec, c, "một cho tệp")
    rec.click(r1[0] + 60, r1[1] + r1[3] // 2)
    cue(rec, c, "một cho thư mục")
    rec.click(r2[0] + 60, r2[1] + r2[3] // 2)
    cue(rec, c, "Ô thêm vào biến đường dẫn")
    r = it("Add to PATH")
    rec.focus((r[0], r[1] - 4, r[2], r[3] + 8), label="Add to PATH")
    cue(rec, c, "Bấm đi tiếp")
    rec.unfocus()
    rec.click(*W.center(W.control(h, "Next", "TNewButton")["rect"]))
    wait_for(lambda: W.control(h, "Don't add", "TNewRadioButton"), 15)
    cue(rec, c, "các em cứ giữ lựa chọn mặc định")
    rr = W.control(h, "when I first run", "TNewRadioButton")["rect"]
    rec.focus((rr[0] - 6, rr[1] - 4, rr[2] + 12, 50), label="GitHub Copilot CLI")
    cue(rec, c, "và đi tiếp", )
    rec.unfocus()
    rec.click(*W.center(W.control(h, "Next", "TNewButton")["rect"]))
    wait_for(lambda: btn(h, "Install"), 15)
    cue(rec, c, "Xem lại phần tóm tắt")
    memo = W.control(h, None, "TNewMemo")
    if memo:
        rec.focus(memo["rect"], label="Ready to Install", zoom=False)
    cue(rec, c, "rồi bấm nút cài đặt")
    rec.unfocus()
    rec.click(*W.center(btn(h, "Install")["rect"]))
    def after_install():
        if btn(h, "Finish"):
            return True
        if W.control(h, "Automatically close", "TNewRadioButton") and btn(h, "Next"):
            # "Preparing to Install": một ứng dụng (ví dụ COM Surrogate) đang giữ tệp; giữ mặc định tự đóng, bấm Next
            W.click(*W.center(btn(h, "Next")["rect"]), dur=0.2)
        return False
    cue(rec, c, "các em chờ đến khi chạy hết", 1.8)
    if not after_install():
        rec.pause()  # bỏ đoạn chờ dài của thanh tiến trình (video cắt sang trang hoàn tất)
        wait_for(after_install, 600, 1.0)
        time.sleep(0.8)
        rec.resume()

    cue(rec, c, "Khi hiện trang hoàn tất")
    launch = W.control(h, None, "TNewCheckListBox")
    if launch:
        its = W.list_items(launch["h"])
        lr = its[0][1] if its else launch["rect"]
        rec.focus((lr[0] - 4, lr[1] - 4, min(lr[2], 300) + 8, lr[3] + 8), label="Launch Visual Studio Code")
    cue(rec, c, "bấm nút kết thúc")
    rec.unfocus()
    fin = btn(h, "Finish")["rect"]
    rec.move(*W.center(fin))
    rec.freeze()  # cửa sổ bộ cài sắp đóng: giữ khung cuối, không lộ màn hình phía sau
    rec.click(*W.center(fin), dur=0.05)
    until(rec, c.end() + TAIL + 0.4)
    rec.stop()
    # đóng cửa sổ VS Code bộ cài vừa mở (hồ sơ thường của máy), giữ nguyên dữ liệu
    time.sleep(6)
    for hh, t, cls in W.windows():
        if cls == "Chrome_WidgetWin_1" and t.endswith("Visual Studio Code"):
            W.user32.PostMessageW(hh, 0x0010, 0, 0)
    time.sleep(4)


# ---------------------------------------------------------------- VS Code tách riêng
def vs_start(p):
    kill_demo_code()
    subprocess.run([sys.executable, str(HERE / "vscode_demo.py"), "reset"])
    subprocess.run([sys.executable, str(HERE / "vscode_demo.py"), "start"])
    b = wait_for(lambda: _try_connect(p, 9334), 60, 1)
    pg = wait_for(lambda: next((x for cx in b.contexts for x in cx.pages if "workbench" in x.url), None), 60, 1)
    pg.wait_for_timeout(5000)
    h = W.find_window("my-web - Visual Studio Code", 30)
    return b, pg, h


def _try_connect(p, port):
    try:
        return p.chromium.connect_over_cdp(f"http://127.0.0.1:{port}")
    except Exception:
        return None


def aria(pg, label, exact=False):
    return js(pg, """([l, ex]) => { const a = [...document.querySelectorAll('[aria-label]')].find(a => a.offsetWidth &&
        (ex ? a.getAttribute('aria-label') === l : a.getAttribute('aria-label').startsWith(l)));
        if (!a) return null; const r = a.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }""", [label, exact])


def ext_item(pg, name, pub):
    return js(pg, """([n, p]) => { const e = [...document.querySelectorAll('.extension-list-item')].find(e => e.querySelector('.name')?.innerText === n &&
        (e.querySelector('.publisher-name, .author')?.innerText || '').includes(p)); if (!e) return null;
        const r = e.getBoundingClientRect(); const a = [...e.querySelectorAll('.action-label')].find(a => a.offsetWidth && a.innerText === 'Install');
        const q = a && a.getBoundingClientRect();
        return {rect: [r.x, r.y, r.width, r.height], install: q ? [q.x + q.width / 2, q.y + q.height / 2] : null, text: e.innerText}; }""", [name, pub])


def dlg_btn(pg, text):
    return js(pg, """(t) => { const a = [...document.querySelectorAll('.monaco-dialog-box .monaco-button')].find(a => a.offsetWidth && a.innerText.trim() === t);
        if (!a) return null; const r = a.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }""", text)


def rwait(rec, fn, timeout=60, step=0.3):
    """Chờ điều kiện; nếu phải chờ thì tạm dừng ghi hình (cắt đoạn chờ mạng/cài đặt, không để im lặng dài)."""
    v = fn()
    if v:
        return v
    rec.pause()
    try:
        v = wait_for(fn, timeout, step)
        time.sleep(0.4)
        return v
    finally:
        rec.resume()


def mid(r):
    return r[0] + r[2] / 2, r[1] + r[3] / 2


SEARCH = (200, 85)


def search(rec, pg, text):
    rec.click(*SEARCH)
    rec.key("Control+A", label="Ctrl + A")
    pg.keyboard.press("Backspace")
    if text:
        rec.type(text, delay=0.05)


def installed(rec, pg, name, pub):
    def ok():
        it = ext_item(pg, name, pub)
        return it and "Installing" not in it["text"] and not it["install"]
    return rwait(rec, ok, 90, 0.5)


def install(rec, pg, c, name, pub, cue_click, cue_trust=None):
    it = rwait(rec, lambda: ext_item(pg, name, pub), 30, 0.5)
    rec.focus(it["rect"], label=f"{name} · {pub}")
    cue(rec, c, cue_click)
    it = ext_item(pg, name, pub)  # danh sách có thể vừa sắp xếp lại: lấy lại toạ độ ngay trước khi bấm
    rec.unfocus()
    rec.click(*it["install"])
    if cue_trust:
        b = rwait(rec, lambda: dlg_btn(pg, "Trust Publisher & Install"), 15, 0.3)
        rec.wait(0.6)
        rec.focus(b, label="Trust Publisher & Install", zoom=False)
        cue(rec, c, cue_trust)
        rec.unfocus()
        rec.click(*mid(b))


def s05(rec, pg, c):
    ext = aria(pg, "Extensions (Ctrl+Shift+X)", True)
    cue(rec, c, "Thanh dọc bên trái có biểu tượng")
    rec.move(*mid(ext))
    rec.focus((ext[0] - 4, ext[1] - 4, ext[2] + 8, ext[3] + 8), label="Extensions")
    cue(rec, c, "Mình bấm vào đó")
    rec.unfocus()
    rec.click(*mid(ext))
    cue(rec, c, "tổ hợp phím hiện trên màn hình")
    rec.log("key", combo="Ctrl + Shift + X")
    cue(rec, c, "gõ tên tiện ích máy chủ trực tiếp")
    rec.click(*SEARCH)
    rec.type("Live Server", delay=0.08)
    rwait(rec, lambda: (pg.wait_for_timeout(2500), ext_item(pg, "Live Server", "Ritwick Dey"))[1], 30, 0.5)
    cue(rec, c, "Chọn đúng kết quả")
    install(rec, pg, c, "Live Server", "Ritwick Dey", "rồi bấm nút cài đặt màu xanh", "chọn nút tin tưởng và cài")
    installed(rec, pg, "Live Server", "Ritwick Dey")
    cue(rec, c, "hiện biểu tượng bánh răng")
    it = ext_item(pg, "Live Server", "Ritwick Dey")
    rec.focus(it["rect"], label="Đã cài Live Server")
    cue(rec, c, "Tiện ích này dựng một máy chủ")
    rec.unfocus()


def s06(rec, pg, c):
    cue(rec, c, "Mình xóa ô tìm kiếm")
    search(rec, pg, "Auto Rename Tag")
    cue(rec, c, "chọn đúng tác giả")
    install(rec, pg, c, "Auto Rename Tag", "Jun Han", "rồi bấm cài đặt", "nhớ chọn tin tưởng")
    installed(rec, pg, "Auto Rename Tag", "Jun Han")
    cue(rec, c, "Làm tương tự")
    search(rec, pg, "Auto Close Tag")
    pg.wait_for_timeout(1500)
    install(rec, pg, c, "Auto Close Tag", "Jun Han", "cũng của cùng một tác giả")
    installed(rec, pg, "Auto Close Tag", "Jun Han")
    cue(rec, c, "mình xóa trống ô tìm kiếm")
    search(rec, pg, "")
    rec.pause()
    pg.wait_for_timeout(1500)
    rec.resume()
    for name in ("Popular", "Recommended"):  # thu gọn hai nhóm dưới để nhóm Installed hiện đủ
        r = js(pg, """(n) => { const e = [...document.querySelectorAll('.pane-header')].find(e => e.offsetWidth && e.innerText.trim().startsWith(n) && e.getAttribute('aria-expanded') === 'true');
            if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }""", name)
        if r:
            rec.pause()  # thu gọn nhóm phụ: thao tác dọn khung, cắt khỏi video
            pg.mouse.click(r[0] + 60, r[1] + r[3] / 2)
            pg.wait_for_timeout(600)
            rec.resume()
    pg.wait_for_timeout(300)
    cue(rec, c, "Nhóm đã cài đặt")
    sec = js(pg, """() => { const h = [...document.querySelectorAll('.pane-header')].find(e => e.offsetWidth && e.innerText.trim().startsWith('Installed'));
        const items = [...h.parentElement.querySelectorAll('.extension-list-item')].filter(e => e.offsetWidth);
        const a = h.getBoundingClientRect(); const z = items.length ? items[items.length - 1].getBoundingClientRect() : a;
        return [a.x, a.y, a.width, z.bottom - a.y]; }""")
    rec.focus(sec, label="Installed: 3 tiện ích")
    cue(rec, c, "Thiếu cái nào")


def lines(pg):
    return js(pg, """() => [...document.querySelectorAll('.view-line')].sort((a, b) => parseFloat(a.style.top) - parseFloat(b.style.top))
        .map(l => { const r = l.getBoundingClientRect(); return {t: l.innerText, r: [r.x, r.y, r.width, r.height]}; })""")


def token(pg, line_idx, text, nth=0):
    return js(pg, """([i, t, n]) => { const l = [...document.querySelectorAll('.view-line')].sort((a, b) => parseFloat(a.style.top) - parseFloat(b.style.top))[i];
        const sp = [...l.querySelectorAll('span span')].filter(s => s.innerText === t)[n]; if (!sp) return null;
        const r = sp.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }""", [line_idx, text, nth])


def s07(rec, pg, c):
    cue(rec, c, "Mình mở bảng thư mục dự án")
    exp = aria(pg, "Explorer (Ctrl+Shift+E)", True)
    rec.click(*mid(exp))
    cue(rec, c, "tạo một tệp mới")
    rec.move(150, 82, 0.5)
    pg.wait_for_timeout(400)
    nf = aria(pg, "New File")
    rec.focus((nf[0] - 4, nf[1] - 4, nf[2] + 8, nf[3] + 8), label="New File...", zoom=False)
    rec.click(*mid(nf))
    rec.unfocus()
    cue(rec, c, "đặt tên như trên màn hình")
    rec.type("index.html", delay=0.09)
    rec.key("Enter")
    pg.wait_for_timeout(1200)
    cue(rec, c, "gõ dấu chấm than")
    rec.type("!", delay=0.1)
    cue(rec, c, "rồi nhấn phím hiện trên màn hình")
    rec.key("Tab")
    pg.wait_for_timeout(600)
    pg.keyboard.press("Escape")
    cue(rec, c, "sinh sẵn cả khung trang")
    ls = lines(pg)
    a, z = ls[0]["r"], ls[10]["r"]
    rec.focus((a[0] - 6, a[1] - 4, 1000, z[1] + z[3] - a[1] + 8), label="Khung trang HTML", zoom=False)
    cue(rec, c, "Ở phần thân trang")
    rec.unfocus()
    l9 = lines(pg)[8]["r"]
    rec.click(l9[0] + 300, l9[1] + l9[3] / 2)
    pg.keyboard.press("End")
    cue(rec, c, "gõ thẻ mở của một dòng tiêu đề")
    rec.type("<h1>", delay=0.18)
    cue(rec, c, "Thẻ đóng tự xuất hiện")
    l9 = lines(pg)[8]["r"]
    rec.focus((l9[0] - 6, l9[1] - 6, 420, l9[3] + 12), label="Auto Close Tag")
    rec.wait(1.2)
    rec.type("Xin chào", delay=0.1)
    pg.keyboard.press("Escape")  # đóng hộp gợi ý
    cue(rec, c, "Bây giờ đổi tên thẻ mở")
    rec.unfocus()
    tk = token(pg, 8, "h1", 0)
    rec.click(*mid(tk), double=True)
    cue(rec, c, "thành h hai")
    rec.type("h2", delay=0.25)
    cue(rec, c, "Thẻ đóng đổi theo")
    l9 = lines(pg)[8]["r"]
    rec.focus((l9[0] - 6, l9[1] - 6, 420, l9[3] + 12), label="Auto Rename Tag")
    cue(rec, c, "nhấn tổ hợp phím lưu tệp")
    rec.unfocus()
    rec.key("Control+S", label="Ctrl + S")


def s08(p, vs_pg, vs_h, vdir, c):
    """Chrome (trái) và VS Code (phải): hai luồng CDP screencast riêng, ghép cạnh nhau trong Remotion (cảnh S08).
    Không chụp màn hình desktop: chỉ ghi nội dung trang của hai cửa sổ, nên không lẫn cửa sổ khác."""
    def port_item():
        return js(vs_pg, """() => { const e = [...document.querySelectorAll('.statusbar-item')].find(e => e.offsetWidth && e.innerText.includes('Port') && e.innerText.includes('5500'));
            if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }""")
    pi = port_item()
    if pi:  # máy chủ còn chạy từ lần trước: tắt để quay lại từ nút Go Live
        vs_pg.mouse.click(*mid(pi))
        vs_pg.wait_for_timeout(2500)
    if js(vs_pg, "() => !!document.querySelector('.part.sidebar') && document.querySelector('.part.sidebar').offsetWidth > 0"):
        vs_pg.keyboard.press("Control+B")  # ẩn thanh bên cho gọn nửa màn hình
    W.move_window(vs_h, 953, 0, 974, 1039)
    W.topmost(vs_h)
    b, ctx = chrome_page(p)
    cpg = ctx.new_page()
    cpg.set_viewport_size({"width": 800, "height": 860})
    cpg.bring_to_front()
    ch = W.find_window("about:blank", 5)
    if ch:
        W.user32.ShowWindow(ch, 9)
        W.topmost(ch)
    vs_pg.wait_for_timeout(2000)
    vrec = Rec(vs_pg, vdir / "voice", scale=VS_SCALE, meta={})
    crec = Rec(cpg, vdir / "voice", meta={"noCursor": True})
    vrec.pos = (500, 420)
    vrec.start("clip08")
    crec.start("clip08b")
    offset = crec.t0 - vrec.t0
    def h2_rect():
        return js(cpg, """() => { const h = document.querySelector('h2'); if (!h) return null; const r = h.getBoundingClientRect();
            return [r.x, r.y, Math.min(r.width, 760), r.height]; }""")
    try:
        cue(vrec, c, "Nhìn xuống thanh trạng thái")
        gl = aria(vs_pg, "broadcast")
        vrec.move(gl[0] + gl[2] / 2, gl[1] - 60)
        vrec.focus((gl[0] - 4, gl[1] - 3, gl[2] + 8, gl[3] + 6), label="Go Live")
        cue(vrec, c, "Mình bấm vào")
        vrec.unfocus()
        vrec.click(*mid(gl))
        port = wait_for(port_item, 20, 0.3)
        cue(vrec, c, "nút đổi thành số cổng")
        if port:
            vrec.focus((port[0] - 4, port[1] - 3, port[2] + 8, port[3] + 6), label="Port : 5500")
        cue(vrec, c, "Mở trình duyệt với địa chỉ")
        vrec.unfocus()
        crec.log("key", combo="127.0.0.1:5500/index.html")
        cpg.goto("http://127.0.0.1:5500/index.html")
        cue(vrec, c, "trang hiện đúng dòng tiêu đề")
        r = h2_rect()
        if r:
            crec.focus((r[0] - 8, r[1] - 8, r[2] + 16, r[3] + 16), label="Trang chạy ở cổng 5500", zoom=False)
        cue(vrec, c, "Giờ mình sửa chữ trong tiêu đề")
        crec.unfocus()
        ln = next(l for l in lines(vs_pg) if "Xin" in l["t"].replace("\u00a0", " ") and "h2" in l["t"])
        lr = ln["r"]
        vrec.click(lr[0] + 520, lr[1] + lr[3] / 2)
        vs_pg.keyboard.press("End")
        for _ in range(5):  # lùi qua thẻ đóng </h2>
            vs_pg.keyboard.press("ArrowLeft")
        vrec.type(", đây là trang web đầu tiên", delay=0.07)
        vs_pg.keyboard.press("Escape")
        cue(vrec, c, "rồi lưu tệp")
        vrec.key("Control+S", label="Ctrl + S")
        cue(vrec, c, "Các em nhìn sang trình duyệt")
        cpg.wait_for_timeout(300)
        r = h2_rect()
        if r:
            crec.focus((r[0] - 8, r[1] - 8, r[2] + 16, r[3] + 16), label="Tự tải lại", zoom=False)
        cue(vrec, c, "Đây là cách các em")
        crec.unfocus()
    finally:
        until(vrec, c.end() + TAIL + 0.6)
        vrec.stop(hold=0)  # đoạn chính dừng trước (canh lời đọc); đoạn trình duyệt dư phần cuối tĩnh, không sao
        crec.stop(hold=0)
        jf = vdir / "voice" / "clip08b.json"
        j = json.loads(jf.read_text(encoding="utf-8"))
        j["offset"] = round(offset, 3)
        jf.write_text(json.dumps(j, ensure_ascii=False, indent=1), encoding="utf-8")
        W.topmost(vs_h, False)
        if ch:
            W.topmost(ch, False)
        cpg.close()


def apply_voice(vdir, n, c):
    """Dựng lại giọng cảnh n từ bản gốc (voice/orig): chèn khoảng lặng c.delay[s] trước câu s, dời mốc câu trong timeline.
    Ghi delays vào clipNN.json để biết cảnh đã được đồng bộ ra sao."""
    import wave
    key = f"canh{n}"
    orig = vdir / "voice" / "orig"
    tl0 = json.loads((orig / "timeline.json").read_text(encoding="utf-8"))[key]
    with wave.open(str(orig / f"{key}.wav")) as w:
        prm, rate, data = w.getparams(), w.getframerate(), w.readframes(w.getnframes())
    bpf = prm.sampwidth * prm.nchannels
    out, pos, shift, sents = bytearray(), 0, 0.0, []
    for k, snt in enumerate(tl0["sentences"]):
        d = c.delay[k]
        if d > 0:
            prev_end = tl0["sentences"][k - 1]["end"] if k else 0.0
            cut = int(((prev_end + snt["start"]) / 2) * rate) * bpf
            out += data[pos:cut]
            out += bytes(1) * (int(d * rate) * bpf)
            pos = cut
            shift += d
        sents.append({**snt, "start": round(snt["start"] + shift, 3), "end": round(snt["end"] + shift, 3)})
    out += data[pos:]
    with wave.open(str(vdir / "voice" / f"{key}.wav"), "wb") as w:
        w.setparams(prm)
        w.writeframes(bytes(out))
    tl_f = vdir / "voice" / "timeline.json"
    tl = json.loads(tl_f.read_text(encoding="utf-8"))
    dur = round(tl0["duration"] + shift, 3)
    tl[key] = {**tl0, "sentences": sents, "duration": dur, "voice_duration": dur}
    tl_f.write_text(json.dumps(tl, ensure_ascii=False, indent=2), encoding="utf-8")
    for seg in (f"clip{n}", f"clip{n}b"):
        jf = vdir / "voice" / f"{seg}.json"
        if jf.exists():
            j = json.loads(jf.read_text(encoding="utf-8"))
            j["delays"] = [round(x, 2) for x in c.delay]
            jf.write_text(json.dumps(j, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Giọng {key}: chèn {shift:.1f} giây lặng ({', '.join(f'câu {k + 1}: {x:.1f}' for k, x in enumerate(c.delay) if x)})", flush=True)


def extend(vdir, n):
    """Thao tác dài hơn lời đọc: kéo dài cảnh theo đoạn quay (phần dư là thao tác không lời)."""
    key = f"canh{n}"
    clip_dur = json.loads((vdir / "voice" / f"clip{n}.json").read_text(encoding="utf-8"))["duration"]
    tl_f = vdir / "voice" / "timeline.json"
    tl = json.loads(tl_f.read_text(encoding="utf-8"))
    voice = tl[key].get("voice_duration", tl[key]["duration"])
    tl[key]["voice_duration"] = voice
    tl[key]["duration"] = round(max(voice, clip_dur - TAIL - 0.3), 3)
    tl_f.write_text(json.dumps(tl, ensure_ascii=False, indent=2), encoding="utf-8")


def main():
    vdir = Path(sys.argv[1]).resolve()
    only = set()
    if "--only" in sys.argv:
        only = {x.strip() for x in sys.argv[sys.argv.index("--only") + 1].split(",")}
    want = lambda n: not only or n in only  # noqa: E731
    tl = json.loads((vdir / "voice" / "orig" / "timeline.json").read_text(encoding="utf-8"))  # mốc giọng gốc
    C = lambda n: Cues(tl, f"canh{n}")  # noqa: E731
    with sync_playwright() as p:
        if want("02"):
            c2 = C("02")
            s02(p, vdir, c2)
            apply_voice(vdir, "02", c2)
            extend(vdir, "02")
        if want("03") or want("04"):
            c3, c4 = C("03"), C("04")
            s03_s04(vdir, c3, c4)
            for n, cc in (("03", c3), ("04", c4)):
                apply_voice(vdir, n, cc)
                extend(vdir, n)
        if any(want(n) for n in ("05", "06", "07")):
            b, pg, h = vs_start(p)
            W.topmost(h)
            rec = Rec(pg, vdir / "voice", scale=VS_SCALE, meta={})
            rec.pos = (800, 430)
            for n, fn in (("05", s05), ("06", s06), ("07", s07)):
                c = C(n)
                rec.start(f"clip{n}")
                try:
                    fn(rec, pg, c)
                except Exception as e:
                    import traceback
                    traceback.print_exc()
                    rec.log("error", text=str(e))
                until(rec, c.end() + TAIL + 0.6)
                rec.stop(hold=0)
                apply_voice(vdir, n, c)
                extend(vdir, n)
            W.topmost(h, False)
        if want("08"):
            if not any(want(n) for n in ("05", "06", "07")):  # chỉ quay lại cảnh 8: dùng VS Code demo đang mở
                b = p.chromium.connect_over_cdp("http://127.0.0.1:9334")
                pg = next(x for cx in b.contexts for x in cx.pages if "workbench" in x.url)
                h = W.find_window("my-web - Visual Studio Code", 10)
            c8 = C("08")
            s08(p, pg, h, vdir, c8)
            apply_voice(vdir, "08", c8)
            extend(vdir, "08")


if __name__ == "__main__":
    main()
