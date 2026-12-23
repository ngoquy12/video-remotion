"""S07 bài 2: theo dõi phiên sạc. Đổi tên thanh tiến độ cho trùng, nối Smart Animate Đang sạc -> Đã đầy, overlay cảnh báo quá giờ, điền số."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_proto import add_interaction, overlay_opts, pick
from s06_b01 import edit_canvas

PAGE = "IT103 BT S07"
BUILD = r"""
const sec = H.section(page, "BT02", 0, 1100, 1500, 860);
H.label(sec, "BT02. Màn hình theo dõi phiên sạc (cổng DC, pin 40 kWh)", 40, 30);
function scr(name, title, x, pct, rows, btnName, btnLabel, fillName, badge) {
  const f = H.frame(name, {fill: "#F3F4F6", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 16}); f.resize(375, 640); f.primaryAxisSizingMode = "FIXED"; f.counterAxisSizingMode = "FIXED"; sec.appendChild(f); f.x = x; f.y = 100;
  H.add(f, H.txt(title, 20, "Bold", "#111827", "Text/Title " + name), ["FILL", null]);
  const bd = H.frame("Badge/State", {fill: badge[1], radius: 999, layout: "HORIZONTAL", pad: [4, 12, 4, 12]}); bd.primaryAxisSizingMode = "AUTO"; bd.counterAxisSizingMode = "AUTO"; f.appendChild(bd); bd.appendChild(H.txt(badge[0], 13, "Bold", badge[2], "Text badge"));
  const tr = H.frame("Meter/Track", {fill: "#E5E7EB", radius: 999}); H.add(f, tr, ["FILL", "FIXED"]); tr.resize(343, 12);
  const fl = figma.createRectangle(); fl.name = fillName; fl.cornerRadius = 999; fl.fills = H.fill("#0F766E"); fl.resize(Math.round(343 * pct / 100), 12); tr.appendChild(fl); fl.x = 0; fl.y = 0;
  for (const r of rows) H.add(f, H.txt(r, 15, "Regular", "#374151", "Text/Row " + r.slice(0, 6)), ["FILL", null]);
  const b = H.frame(btnName, {fill: "#FFFFFF", stroke: "#0F766E", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(f, b, ["FILL", "FIXED"]); b.resize(b.width, 48); b.appendChild(H.txt(btnLabel, 15, "Bold", "#0F766E", "Text " + btnName));
  return f; }
scr("Screen/SessionCharging", "Phiên sạc cổng 02", 40, 45, ["Pin 45%, đã nạp 18 kWh", "Nhiệt độ cổng 52 độ C", "Chi phí tạm tính: 81.000đ"], "Button/SimFull", "Mô phỏng pin đầy", "Meter/Fill", ["Đang sạc", "#CCFBF1", "#0F766E"]);
scr("Screen/SessionFull", "Phiên sạc cổng 02", 460, 100, ["Pin 100%, đã nạp 40 kWh", "Còn 30 phút đỗ miễn phí", "Tự ngắt khi pin 100% hoặc cổng vượt 70 độ C", "Chi phí: 180.000đ"], "Button/SimOvertime", "Mô phỏng đỗ 42 phút", "Fill", ["Đã đầy", "#DCFCE7", "#166534"]);
const A = H.frame("Alert/Overtime", {fill: "#FFFFFF", radius: 12, layout: "VERTICAL", gap: 12, pad: 24}); A.resize(320, 100); A.counterAxisSizingMode = "FIXED"; A.primaryAxisSizingMode = "AUTO"; sec.appendChild(A); A.x = 880; A.y = 100;
H.add(A, H.txt("Đã quá giờ đỗ miễn phí", 18, "Bold", "#B91C1C", "Text/AT"), ["FILL", null]);
H.add(A, H.txt("Vượt ... phút, phụ phí ...đ", 15, "Regular", "#374151", "Text/Overtime"), ["FILL", null]);
H.add(A, H.txt("Tổng tạm tính: ...đ", 15, "Semi Bold", "#111827", "Text/Total"), ["FILL", null]);
const ok = H.frame("Button/MoveCar", {fill: "#0F766E", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(A, ok, ["FILL", "FIXED"]); ok.resize(ok.width, 48); ok.appendChild(H.txt("Tôi sẽ dời xe", 16, "Bold", "#FFFFFF", "Text ok"));
return "ok";
"""


def smart(b):
    ab = None
    for cur in ["Instant", "Dissolve", "Move in", "Smart animate"]:
        try:
            ab, ao = pick(b, cur, "Smart animate"); b.click_box(ao); b.pg.wait_for_timeout(800); break
        except RuntimeError:
            pass
    du = b._box("""(l)=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>d.getAttribute('aria-label')===l&&d.getBoundingClientRect().width>0);if(!e)return null;const r=e.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.x+r.width),Math.round(r.y+r.height)];}""", "Easing duration")
    b.pg.mouse.dblclick(du[0] + 40, (du[1] + du[3]) / 2); b.pg.keyboard.press("Control+a"); b.pg.keyboard.type("300"); b.pg.keyboard.press("Enter"); b.pg.wait_for_timeout(600)
    return [x for x in [ab, du] if x]


if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT02", 0.6)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_hai_trang_thai.png", [bt.canvas_box("Screen/SessionCharging"), bt.canvas_box("Screen/SessionFull"), bt.canvas_box("Alert/Overtime")], crop=CROP)
    # Bước 1: đổi tên Fill
    bt.select("Fill"); click_layer(bt, "Fill"); bt.js("1")
    bt.shot("hinh2_buoc1_ten_sai.png", [bt.layer_box("Fill")])
    click_layer(bt, "Fill", double=True); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Meter/Fill"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
    print("tên", bt.js("['Screen/SessionCharging','Screen/SessionFull'].map(s=>H.find(s).findOne(n=>n.parent.name==='Meter/Track').name)"))
    # Bước 2: Smart Animate
    add_interaction(bt, "BT02", "Button/SimFull", "Navigate to", "Screen/SessionFull", "hinh3_buoc2_smart.png", smart)
    # Bước 3: overlay quá giờ
    add_interaction(bt, "BT02", "Button/SimOvertime", "Open overlay", "Alert/Overtime", "hinh4_buoc3_canh_bao.png", lambda b: overlay_opts(b, False))
    # Bước 4: điền số
    edit_canvas(bt, "H.find('Text/Overtime')", "Vượt 12 phút, phụ phí 12.000đ")
    edit_canvas(bt, "H.find('Text/Total')", "Tổng tạm tính: 192.000đ")
    print("kiểm", bt.js("['Button/SimFull','Button/SimOvertime'].map(n=>{const a=H.find(n).reactions[0].actions[0];return n+':'+a.navigation+'/'+figma.getNodeById(a.destinationId).name+'/'+(a.transition?a.transition.type+' '+a.transition.duration:'instant')})"),
          bt.js("H.find('Alert/Overtime').overlayBackgroundInteraction"), bt.js("[H.find('Text/Overtime').characters,H.find('Text/Total').characters]"))
    bt.build(BUILD)
    bt.close()
