"""S05 bài 1: lắp thẻ đặt lịch bác sĩ từ mảnh rời: 3 lần Shift+A, Fill, chữ dài tự xuống dòng."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import name_xy, click_layer
from s04_b11 import start_edit

PAGE = "IT103 BT S05"
BUILD = r"""
const sec = H.section(page, "BT01", 0, 0, 1240, 720);
H.label(sec, "BT01. Năm mảnh rời của thẻ đặt lịch bác sĩ (bạn lắp lại)", 40, 30);
function pieces(sfx, x0) {
  const av = figma.createEllipse(); av.name = "Avatar/Doctor" + sfx; av.resize(48, 48); av.fills = H.fill("#BFDBFE"); sec.appendChild(av); av.x = x0; av.y = 110;
  const nm = H.txt("BS.CKII Nguyễn Hoàng Minh", 16, "Semi Bold", "#111827", "Text/DoctorName" + sfx); sec.appendChild(nm); nm.x = x0 + 80; nm.y = 104;
  const sp = H.txt("Chuyên khoa Nội Tim mạch", 14, "Regular", "#6B7280", "Text/Specialty" + sfx); sec.appendChild(sp); sp.x = x0 + 84; sp.y = 140;
  const bx = H.frame("Box/AppointmentInfo" + sfx, {fill: "#F3F4F6", radius: 8, layout: "VERTICAL", gap: 8, pad: 16}); sec.appendChild(bx); bx.resize(280, 10); bx.counterAxisSizingMode = "FIXED"; bx.primaryAxisSizingMode = "AUTO";
  for (const [t, s, c] of [["Khung giờ 08:00 - 09:00", "Semi Bold", "#111827"], ["Đã đăng ký 3/5, còn 2 chỗ", "Regular", "#047857"], ["Phí khám 40.000đ (giá gốc 200.000đ, có BHYT)", "Regular", "#374151"]])
    H.add(bx, H.txt(t, 14, s, c, "Text " + t.slice(0, 8) + sfx), ["FILL", null]);
  bx.x = x0 + 10; bx.y = 210;
  const b = H.frame("Button/Book" + sfx, {fill: "#2563EB", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [0, 16, 0, 16]}); b.resize(240, 48); b.primaryAxisSizingMode = "FIXED"; b.counterAxisSizingMode = "FIXED";
  b.appendChild(H.txt("Đặt lịch và lấy số thứ tự", 16, "Bold", "#FFFFFF", "Text book" + sfx)); sec.appendChild(b); b.x = x0 + 30; b.y = 380;
  return [av, nm, sp, bx, b]; }
pieces("", 40);
H.label(sec, "Kết quả mong đợi (rộng 360px)", 680, 60, "#047857", 18);
const [av, nm, sp, bx, b] = pieces(" ", 680);
const col = H.frame("Column/DoctorMeta ", {layout: "VERTICAL", gap: 8}); sec.appendChild(col); col.appendChild(nm); col.appendChild(sp);
const row = H.frame("Row/DoctorProfile ", {layout: "HORIZONTAL", gap: 16}); sec.appendChild(row); row.appendChild(av); row.appendChild(col);
const card = H.frame("Card/DoctorBooking ", {fill: "#FFFFFF", stroke: "#D1D5DB", radius: 8, layout: "VERTICAL", gap: 16, pad: 16}); sec.appendChild(card); card.x = 680; card.y = 100;
[row, bx, b].forEach(n => card.appendChild(n)); card.resize(360, 100); card.counterAxisSizingMode = "FIXED"; card.primaryAxisSizingMode = "AUTO";
[row, bx, b].forEach(n => n.layoutSizingHorizontal = "FILL"); row.layoutSizingVertical = "HUG"; col.layoutSizingHorizontal = "FILL"; col.layoutSizingVertical = "HUG"; nm.layoutSizingHorizontal = "FILL"; sp.layoutSizingHorizontal = "FILL";
const r = [card.width, card.height]; await H.snap(card, "Ket qua mong doi"); return r;
"""

LONG = "Thạc sĩ, Bác sĩ chuyên khoa II Nguyễn Hoàng Minh Quân"

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT01", 0.95)
    CROP = (300, 60, 1640, 945)

    def shift_click(name):
        x, y = name_xy(bt, name); bt.pg.keyboard.down("Shift"); bt.pg.mouse.click(x, y); bt.pg.keyboard.up("Shift"); bt.pg.wait_for_timeout(700)

    def wrap(first, last, newname, gap_label, gap):
        bt.select(first); bt.key("Escape"); click_layer(bt, first); shift_click(last)
        sel = bt.js("figma.currentPage.selection.map(n=>n.name)")
        boxes = [bt.layer_box(first), bt.layer_box(last)]
        bt.key("Shift+a")
        nm = bt.js("figma.currentPage.selection[0].name")
        click_layer(bt, nm, double=True); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(newname); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
        bt.select(newname); g = bt.type_into(gap_label, gap)
        return sel, boxes, g

    bt.shot("hinh1_nam_manh.png", [bt.canvas_box(n) for n in ["Avatar/Doctor", "Text/DoctorName", "Text/Specialty", "Box/AppointmentInfo", "Button/Book"]], crop=CROP)
    # Bước 1
    bt.select("Text/DoctorName"); bt.key("Escape"); click_layer(bt, "Text/DoctorName"); shift_click("Text/Specialty")
    bt.shot("hinh2_buoc1_chon_2_chu.png", [bt.layer_box("Text/DoctorName"), bt.layer_box("Text/Specialty")])
    bt.key("Shift+a"); nm = bt.js("figma.currentPage.selection[0].name"); print("b1", nm, bt.js("figma.currentPage.selection[0].layoutMode"))
    click_layer(bt, nm, double=True); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Column/DoctorMeta"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
    bt.select("Column/DoctorMeta"); g = bt.type_into("Vertical gap between objects", 8)
    bt.shot("hinh3_buoc1_column.png", [bt.layer_box("Column/DoctorMeta"), g])
    # Bước 2
    sel, boxes, g = wrap("Avatar/Doctor", "Column/DoctorMeta", "Row/DoctorProfile", "Horizontal gap between objects", 16)
    print("b2", sel, bt.node("Row/DoctorProfile", ["layoutMode", "itemSpacing"]))
    bt.shot("hinh4_buoc2_row.png", [bt.layer_box("Row/DoctorProfile"), g])
    # Bước 3
    sel, boxes, g = wrap("Button/Book", "Row/DoctorProfile", "Card/DoctorBooking", "Vertical gap between objects", 16)
    print("b3", sel, bt.node("Card/DoctorBooking", ["layoutMode"]), bt.js("H.find('Card/DoctorBooking').children.map(n=>n.name)"))
    ph = bt.type_into("Horizontal padding", 16); pv = bt.type_into("Vertical padding", 16); w = bt.type_into("Width", 360)
    bt.select("Card/DoctorBooking")
    bt.shot("hinh5_buoc3_card.png", [bt.layer_box("Card/DoctorBooking"), bt.panel_box("Width"), bt.panel_box("Vertical gap between objects"), bt.panel_box("Horizontal padding"), bt.panel_box("Vertical padding")])
    # Bước 4: Fill
    bt.select("Row/DoctorProfile"); click_layer(bt, "Row/DoctorProfile"); bt.key("Control+a")
    print("b4 chọn", bt.js("figma.currentPage.selection.map(n=>n.name)"))
    bt.open_dropdown("Width"); opt = bt.menu_box("Fill container")
    bt.shot("hinh6_buoc4_fill_3.png", [bt.layer_box("Row/DoctorProfile"), opt])
    bt.click_box(opt)
    bt.select("Column/DoctorMeta"); click_layer(bt, "Column/DoctorMeta")
    bt.open_dropdown("Width"); bt.click_box(bt.menu_box("Fill container"))
    bt.select("Text/DoctorName"); click_layer(bt, "Text/DoctorName"); bt.key("Control+a")
    bt.open_dropdown("Width"); opt = bt.menu_box("Fill container")
    bt.shot("hinh7_buoc4_fill_chu.png", [bt.layer_box("Text/DoctorName"), opt])
    bt.click_box(opt)
    print("b4", bt.js("['Row/DoctorProfile','Box/AppointmentInfo','Button/Book','Column/DoctorMeta','Text/DoctorName','Text/Specialty'].map(n=>n+':'+H.find(n).layoutSizingHorizontal+':'+Math.round(H.find(n).width))"))
    # Bước 5: tên dài
    start_edit(bt, "Text/DoctorName"); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(LONG); bt.pg.wait_for_timeout(500); bt.key("Escape"); bt.key("Escape")
    bt.focus("BT01", 0.95); bt.select("Card/DoctorBooking")
    bt.shot("hinh8_buoc5_ten_dai.png", [bt.canvas_box("Text/DoctorName"), bt.canvas_box("Card/DoctorBooking")], crop=CROP)
    print("b5", bt.node("Card/DoctorBooking", ["width", "height"]), bt.node("Text/DoctorName", ["height", "characters"]))
    # Điểm cộng: W 480
    bt.select("Card/DoctorBooking"); bt.type_into("Width", 480)
    print("bonus", bt.node("Card/DoctorBooking", ["width", "height"]), bt.node("Text/DoctorName", ["height"]))
    bt.build(BUILD)
    bt.close()
