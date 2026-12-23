"""S04 bài 13: lắp hộp tùy biến món từ 5 mảnh có sẵn (Shift+A, gap/padding, W 520, con Fill, đặt tên)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT13", 0, 11720, 1240, 760);
H.label(sec, "BT13. Năm mảnh rời của hộp chọn món (bạn lắp lại)", 40, 30);
function btn(t, on) { const b = H.frame("Option " + t, {fill: on ? "#B91C1C" : "#F3F4F6", stroke: on ? null : "#E5E7EB", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"});
  b.resize(60, 40); b.appendChild(H.txt(t, 14, "Medium", on ? "#FFFFFF" : "#374151", "Text " + t)); return b; }
function choice(name, label, opts, sel, sfx) {
  const g = H.frame(name + sfx, {layout: "VERTICAL", gap: 8}); g.resize(280, 10); g.counterAxisSizingMode = "FIXED"; g.primaryAxisSizingMode = "AUTO";
  H.add(g, H.txt(label, 14, "Semi Bold", "#111827", "Label " + label + sfx), ["FILL", null]);
  const r = H.frame("Row " + label + sfx, {layout: "HORIZONTAL", gap: 8}); H.add(g, r, ["FILL", "HUG"]);
  opts.forEach((o, i) => { const b = btn(o, i === sel); b.name = "Option " + o + sfx; H.add(r, b, ["FILL", "FIXED"]); });
  return g; }
function topping(sfx) {
  const g = H.frame("Group/Topping" + sfx, {layout: "VERTICAL", gap: 8}); g.resize(280, 10); g.counterAxisSizingMode = "FIXED"; g.primaryAxisSizingMode = "AUTO";
  H.add(g, H.txt("Topping (8.000đ / phần)", 14, "Semi Bold", "#111827", "Label Topping" + sfx), ["FILL", null]);
  [["Trân châu trắng", true], ["Thạch đào", true], ["Kem cheese", false]].forEach(([t, on]) => {
    const r = H.frame("Topping " + t + sfx, {fill: on ? "#FEF3C7" : "#FFFFFF", stroke: "#E5E7EB", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "SPACE_BETWEEN", pad: [0, 12, 0, 12]});
    H.add(g, r, ["FILL", "FIXED"]); r.resize(r.width, 36);
    r.appendChild(H.txt((on ? "✓ " : "+ ") + t, 14, "Medium", "#374151", "Text " + t + sfx)); r.appendChild(H.txt("8.000đ", 14, "Regular", "#6B7280", "Gia " + t + sfx)); });
  return g; }
function pieces(sfx, x0) {
  const t = H.txt("Trà sen vàng: chọn món", 20, "Bold", "#111827", "Text/Title" + sfx); sec.appendChild(t); t.x = x0; t.y = 100;
  const s = choice("Group/Size", "Size", ["S", "M", "L"], 2, sfx); sec.appendChild(s); s.x = x0; s.y = 150;
  const u = choice("Group/Sugar", "Mức đường", ["0%", "50%", "70%", "100%"], 2, sfx); sec.appendChild(u); u.x = x0; u.y = 250;
  const p = topping(sfx); sec.appendChild(p); p.x = x0; p.y = 360;
  const b = H.frame("Button/AddToBill" + sfx, {fill: "#B91C1C", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); b.resize(280, 48);
  b.primaryAxisSizingMode = "FIXED"; b.counterAxisSizingMode = "FIXED"; b.appendChild(H.txt("Thêm vào hóa đơn: 71.000đ", 16, "Bold", "#FFFFFF", "Text add" + sfx)); sec.appendChild(b); b.x = x0; b.y = 560;
  return [t, s, u, p, b]; }
pieces("", 40);
H.label(sec, "Kết quả mong đợi (rộng 520px)", 620, 60, "#047857", 18);
const ps = pieces(" ", 620);
const box = H.frame("Box/CustomDrink ", {fill: "#FFFFFF", stroke: "#D1D5DB", radius: 16, layout: "VERTICAL", gap: 16, pad: 24}); sec.appendChild(box); box.x = 620; box.y = 100;
ps.forEach(n => box.appendChild(n)); box.resize(520, 100); box.counterAxisSizingMode = "FIXED"; box.primaryAxisSizingMode = "AUTO";
ps.forEach(n => n.layoutSizingHorizontal = "FILL");
const r = [box.width, box.height]; await H.snap(box, "Ket qua mong doi"); return r;
"""

CROP = (0, 60, 1920, 945)

if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    bt.focus("BT13", 0.8)
    from s04_b04 import name_xy, click_layer
    def shift_click(name):
        x, y = name_xy(bt, name); bt.pg.keyboard.down("Shift"); bt.pg.mouse.click(x, y); bt.pg.keyboard.up("Shift"); bt.pg.wait_for_timeout(700)
    bt.shot("hinh1_nam_manh.png", [bt.canvas_box(n) for n in ["Text/Title", "Group/Size", "Group/Sugar", "Group/Topping", "Button/AddToBill"]], crop=(300, 60, 1640, 945))
    if mode == "probe":
        bt.close(); sys.exit()
    # Bước 1: chọn 5 mảnh, Shift+A
    bt.select("Text/Title"); bt.key("Escape")
    click_layer(bt, "Button/AddToBill"); shift_click("Text/Title")
    print("chọn", bt.js("figma.currentPage.selection.map(n=>n.name)"))
    bt.shot("hinh2_buoc1_chon_5.png", [bt.layer_box("Button/AddToBill"), bt.layer_box("Text/Title")])
    bt.key("Shift+a")
    box = bt.js("figma.currentPage.selection[0].name"); print("khung", box, bt.js("figma.currentPage.selection[0].layoutMode"), bt.js("figma.currentPage.selection[0].children.map(n=>n.name)"))
    # Bước 2: tên, gap, padding, W
    click_layer(bt, box, double=True); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Box/CustomDrink"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
    bt.select("Box/CustomDrink")
    g = bt.type_into("Vertical gap between objects", 16)
    ph = bt.type_into("Horizontal padding", 24); pv = bt.type_into("Vertical padding", 24)
    w = bt.type_into("Width", 520)
    bt.select("Box/CustomDrink")
    bt.shot("hinh3_buoc2_ten_gap_rong.png", [bt.layer_box("Box/CustomDrink"), bt.panel_box("Width"), bt.panel_box("Vertical gap between objects"), bt.panel_box("Horizontal padding"), bt.panel_box("Vertical padding")])
    # Bước 3: con Fill
    bt.select("Group/Size"); click_layer(bt, "Group/Size"); bt.key("Control+a")
    print("chọn con", bt.js("figma.currentPage.selection.map(n=>n.name)"))
    bt.open_dropdown("Width"); opt = bt.menu_box("Fill container")
    bt.shot("hinh4_buoc3_con_fill.png", [bt.layer_box("Group/Size"), opt])
    bt.click_box(opt)
    bt.focus("BT13", 0.8); bt.select("Box/CustomDrink")
    bt.shot("hinh5_buoc3_xong.png", [bt.canvas_box("Box/CustomDrink")], crop=(300, 60, 1640, 945))
    print("kiểm", bt.node("Box/CustomDrink", ["width", "height", "itemSpacing", "paddingLeft", "paddingTop", "counterAxisSizingMode", "primaryAxisSizingMode"]),
          bt.js("H.find('Box/CustomDrink').children.map(n=>n.name+':'+n.layoutSizingHorizontal+':'+Math.round(n.width))"), bt.node("Option S", ["width"]))
    # Điểm cộng: Ctrl+D Group/Sugar -> Group/Ice
    bt.select("Group/Sugar"); click_layer(bt, "Group/Sugar"); bt.key("Control+d")
    print("bonus", bt.js("H.find('Box/CustomDrink').children.map(n=>n.name)"), bt.node("Box/CustomDrink", ["height"]))
    bt.build(BUILD)
    bt.close()
