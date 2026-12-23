"""S06 bài 4: rà 3 tương tác Prototype sai (While hovering trên điện thoại, cảnh báo đóng khi chạm ngoài, 600ms) và sửa trong tab Prototype."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT

PAGE = "IT103 BT S06"
BUILD = r"""
const sec = H.section(page, "BT04", 0, 2520, 1700, 820);
H.label(sec, "BT04. Bản mẫu Prototype có 3 tương tác cần rà (mở tab Prototype)", 40, 30);
function scr(name, title, x, fill) { const f = H.frame(name, {fill: fill || "#F9FAFB", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 24}); f.resize(375, 640);
  f.primaryAxisSizingMode = "FIXED"; f.counterAxisSizingMode = "FIXED"; sec.appendChild(f); f.x = x; f.y = 100; H.add(f, H.txt(title, 22, "Bold", "#111827", "Text/Title " + name), ["FILL", null]); return f; }
function btn(parent, name, label, fill, color) { const b = H.frame(name, {fill, radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(parent, b, ["FILL", "FIXED"]); b.resize(b.width, 48);
  b.appendChild(H.txt(label, 16, "Bold", color || "#1A1A1E", "Text " + name)); return b; }
const A = scr("Screen/MyPlan", "Gói của tôi", 40);
const b1 = btn(A, "Button/Register", "Đăng ký huấn luyện viên", "#FF6B00");
const b2 = btn(A, "Button/Checkin", "Check-in", "#2563EB", "#FFFFFF");
const b3 = btn(A, "Button/Scan", "Mô phỏng quét thẻ hết hạn", "#FFFFFF");
b3.strokes = H.fill("#D1D5DB"); b3.strokeWeight = 1;
const B = scr("Screen/Trainer", "Chọn huấn luyện viên", 460);
const C = scr("Screen/CheckinDone", "Check-in thành công", 880, "#ECFDF5");
const O = H.frame("Alert/Expired", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 12, pad: 24}); O.resize(320, 100); O.counterAxisSizingMode = "FIXED"; O.primaryAxisSizingMode = "AUTO";
sec.appendChild(O); O.x = 1300; O.y = 100;
H.add(O, H.txt("Thẻ hội viên đã hết hạn", 18, "Bold", "#B91C1C", "Text/AlertTitle"), ["FILL", null]);
H.add(O, H.txt("Vui lòng gia hạn để tiếp tục check-in.", 14, "Regular", "#374151", "Text/AlertBody"), ["FILL", null]);
btn(O, "Button/Renew", "Gia hạn", "#FF6B00");
const nav = (dest, ms) => ({type: "NODE", destinationId: dest.id, navigation: "NAVIGATE", transition: {type: "DISSOLVE", easing: {type: "EASE_OUT"}, duration: ms / 1000}, preserveScrollPosition: false, resetVideoPosition: false});
await b1.setReactionsAsync([{trigger: {type: "ON_CLICK"}, actions: [nav(B, 600)]}]);
await b2.setReactionsAsync([{trigger: {type: "ON_HOVER"}, actions: [nav(C, 200)]}]);
await b3.setReactionsAsync([{trigger: {type: "ON_CLICK"}, actions: [Object.assign(nav(O, 200), {navigation: "OVERLAY"})]}]);
return "ok";
"""


def proto_tab(bt):
    t = bt.text_box("Prototype", "right"); bt.click_box(t); bt.pg.wait_for_timeout(900)


def design_tab(bt):
    bt.key("Escape"); t = bt.text_box("Design", "right"); bt.click_box(t); bt.pg.wait_for_timeout(700)


def open_interaction(bt, layer):
    bt.select(layer); proto_tab(bt)
    row = tuple(bt.js("""(()=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>/Remove .*interaction/.test(d.getAttribute('aria-label'))&&d.getBoundingClientRect().width>0);const b=e.getBoundingClientRect();return [1696,Math.round(b.y)-2,1880,Math.round(b.y+b.height)+2];})()"""))
    bt.click_box(row); bt.pg.wait_for_timeout(1000)
    return row


def close_outside_box(bt):
    return bt._box("""(l)=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>d.getAttribute('aria-label')===l&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+190),Math.round(b.y+b.height)];}""", "Close when clicking outside")


def seed_bug(bt):
    """bật 'Close when clicking outside' cho tương tác của Button/Scan (API không đặt được)."""
    open_interaction(bt, "Button/Scan")
    cb = close_outside_box(bt)
    if not bt.js("(()=>{const e=[...document.querySelectorAll('[aria-label=\"Close when clicking outside\"]')].find(d=>d.getBoundingClientRect().width>0);return e.checked||e.getAttribute('aria-checked')==='true'})()"):
        bt.pg.mouse.click(cb[0] + 8, (cb[1] + cb[3]) / 2); bt.pg.wait_for_timeout(600)
    design_tab(bt)


def probe(bt):
    open_interaction(bt, "Button/Checkin")
    tb = bt.text_box("While hovering", "any"); bt.click_box(tb); bt.pg.wait_for_timeout(900)
    print(bt.js("""[...document.querySelectorAll('[role=option],[role=menuitem],[role=menuitemcheckbox],li')].filter(d=>d.getBoundingClientRect().width>0).map(d=>d.textContent.trim()+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))"""))
    bt.shot("probe_trigger.png", crop=None, width=1920)


if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD)); bt.focus("BT04", 0.6); seed_bug(bt)
    print("overlay", bt.js("H.find('Alert/Expired').overlayBackgroundInteraction"))
    if mode == "probe":
        probe(bt); bt.close(); sys.exit()
    CR = (660, 60, 1920, 945)
    bt.focus("BT04", 0.6)
    bt.shot("hinh1_ban_mau.png", [bt.canvas_box("Button/Register"), bt.canvas_box("Button/Checkin"), bt.canvas_box("Button/Scan")], crop=(300, 60, 1640, 945))
    # Bước 1: Check-in While hovering -> On click
    row = open_interaction(bt, "Button/Checkin")
    tb = bt.text_box("While hovering", "any"); bt.click_box(tb); bt.pg.wait_for_timeout(900)
    opt = bt.menu_box("On click")
    bt.shot("hinh2_buoc1_trigger.png", [row, tb, opt], crop=CR, width=1260)
    bt.click_box(opt); design_tab(bt)
    # Bước 2: bỏ Close when clicking outside
    row = open_interaction(bt, "Button/Scan")
    cb = close_outside_box(bt)
    bt.pg.mouse.click(cb[0] + 8, (cb[1] + cb[3]) / 2); bt.pg.wait_for_timeout(600)
    bt.shot("hinh3_buoc2_bo_dong_ngoai.png", [row, cb], crop=CR, width=1260)
    design_tab(bt)
    # Bước 3: 600ms -> 300ms
    row = open_interaction(bt, "Button/Register")
    du = bt._box("""(l)=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>d.getAttribute('aria-label')===l&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+b.width),Math.round(b.y+b.height)];}""", "Easing duration")
    bt.pg.mouse.dblclick(du[0] + 40, (du[1] + du[3]) / 2); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("300"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
    bt.shot("hinh4_buoc3_thoi_luong.png", [row, du], crop=CR, width=1260)
    design_tab(bt)
    print("kiểm", bt.js("[H.find('Button/Checkin').reactions[0].trigger.type, H.find('Alert/Expired').overlayBackgroundInteraction, H.find('Button/Register').reactions[0].actions[0].transition.duration, H.find('Button/Scan').reactions[0].actions[0].navigation]"))
    bt.build(BUILD); bt.focus("BT04", 0.6); seed_bug(bt)
    print("reset", bt.js("[H.find('Button/Checkin').reactions[0].trigger.type, H.find('Alert/Expired').overlayBackgroundInteraction]"))
    bt.close()
