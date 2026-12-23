"""S05 bài 2: thẻ tiếp nhận nhiều tầng. Thẻ Fill trong Frame/Desktop, swap nút khóa, nhân bản thành Frame/Tablet 768."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import name_xy, click_layer

PAGE = "IT103 BT S05"
BUILD = r"""
const sec = H.section(page, "BT02", 0, 920, 2240, 900);
H.label(sec, "BT02. Hai thẻ tiếp nhận trong Frame/Desktop 1200px (bạn sửa cái này)", 40, 30);
function comp(name, fill, text, color, stroke) { const c = figma.createComponent(); c.name = name; c.fills = H.fill(fill); if (stroke) { c.strokes = H.fill(stroke); c.strokeWeight = 1; }
  c.cornerRadius = 8; c.layoutMode = "HORIZONTAL"; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER"; c.resize(200, 48); c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "FIXED";
  c.appendChild(H.txt(text, 16, "Bold", color, "Label")); return c; }
H.label(sec, "Component có sẵn (đừng sửa):", 40, 84, "#6B7280", 14).y = 104;
const cA = comp("Button/Accept", "#2563EB", "Tiếp nhận", "#FFFFFF"); sec.appendChild(cA); cA.x = 260; cA.y = 90;
const cF = comp("Button/Full", "#E5E7EB", "Khung giờ đã đầy", "#6B7280", "#D1D5DB"); sec.appendChild(cF); cF.x = 490; cF.y = 90;
function badge(t, f, c) { const b = H.frame("Badge/" + t, {fill: f, radius: 999, layout: "HORIZONTAL", align: "CENTER", pad: [4, 12, 4, 12]}); b.primaryAxisSizingMode = "AUTO"; b.counterAxisSizingMode = "AUTO"; b.appendChild(H.txt(t, 13, "Semi Bold", c, "Text " + t)); return b; }
function row(name, o) { const r = H.frame(name, Object.assign({layout: "HORIZONTAL", gap: 16}, o)); return r; }
function card(sfx, d) {
  const C = H.frame("Card/Appointment " + sfx, {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 12, layout: "VERTICAL", gap: 16, pad: 24});
  C.resize(600, 100); C.counterAxisSizingMode = "FIXED"; C.primaryAxisSizingMode = "AUTO";
  const h = row("Row/Header " + sfx, {justify: "SPACE_BETWEEN", align: "CENTER"}); H.add(C, h, ["FILL", "HUG"]);
  h.appendChild(H.txt(d.num, 18, "Bold", "#111827", "Text/Number " + sfx));
  if (d.badges.length) { const bs = row("Row/Badges " + sfx, {gap: 8}); h.appendChild(bs); bs.primaryAxisSizingMode = "AUTO"; bs.counterAxisSizingMode = "AUTO";
  d.badges.forEach(([t, f, c]) => bs.appendChild(badge(t, f, c))); }
  const b = row("Row/Body " + sfx, {align: "CENTER"}); H.add(C, b, ["FILL", "HUG"]);
  const av = figma.createEllipse(); av.name = "Avatar/Patient " + sfx; av.resize(48, 48); av.fills = H.fill("#DBEAFE"); b.appendChild(av);
  const pi = H.frame("Column/PatientInfo " + sfx, {layout: "VERTICAL", gap: 4}); H.add(b, pi, ["FILL", "HUG"]);
  H.add(pi, H.txt(d.name, 16, "Semi Bold", "#111827", "Text/Name " + sfx), ["FILL", null]); H.add(pi, H.txt(d.info, 14, "Regular", "#6B7280", "Text/Info " + sfx), ["FILL", null]);
  const f = row("Row/Footer " + sfx, {justify: "SPACE_BETWEEN", align: "MAX", pad: [16, 0, 0, 0]}); H.add(C, f, ["FILL", "HUG"]); f.strokes = H.fill("#F3F4F6"); f.strokeTopWeight = 1; f.strokeBottomWeight = 0; f.strokeLeftWeight = 0; f.strokeRightWeight = 0;
  const fee = H.frame("Column/Fee " + sfx, {layout: "VERTICAL", gap: 4}); H.add(f, fee, ["FILL", "HUG"]);
  d.fee.forEach(([t, s, c], i) => H.add(fee, H.txt(t, s, s > 14 ? "Bold" : "Regular", c, "Text/Fee " + (i + 1) + " " + sfx), ["FILL", null]));
  if (d.hint) { const t = H.txt("Vui lòng chọn khung giờ khác", 13, "Medium", "#B91C1C", "Text/Hint " + sfx); H.add(fee, t, ["FILL", null]); t.visible = false; }
  const bt = cA.createInstance(); bt.name = "Button " + sfx; f.appendChild(bt);
  return C; }
const D1 = {num: "Số P-02", badges: [["Ưu tiên", "#FEF3C7", "#92400E"], ["BHYT", "#D1FAE5", "#065F46"]], name: "Bà Trần Thị Lan, 73 tuổi", info: "Khám Tim mạch 08:30, sĩ số 3/5",
  fee: [["Giá gốc 200.000đ", 13, "#9CA3AF"], ["BHYT chi trả 80%", 13, "#047857"], ["Thực thu 40.000đ", 18, "#111827"]]};
const D2 = {num: "Chưa cấp số", badges: [], name: "Anh Lê Quốc Bảo, 32 tuổi", info: "Khám Tai Mũi Họng 08:30, sĩ số 5/5",
  fee: [["Không có BHYT", 13, "#9CA3AF"], ["Thực thu 200.000đ", 18, "#111827"]], hint: true};
const F = H.frame("Frame/Desktop", {fill: "#F9FAFB", stroke: "#D1D5DB", layout: "VERTICAL", gap: 24, pad: 32}); sec.appendChild(F); F.x = 40; F.y = 190;
F.resize(1200, 100); F.counterAxisSizingMode = "FIXED"; F.primaryAxisSizingMode = "AUTO"; F.strokesIncludedInLayout = false;
F.appendChild(card("1", D1)); F.appendChild(card("2", D2));
return [F.width, F.height];
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("Frame/Desktop", 0.7)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_hai_the_hep.png", [bt.canvas_box("Card/Appointment 1"), bt.canvas_box("Button 2")], crop=CROP)
    # Bước 1: hai thẻ Fill
    bt.select("Card/Appointment 1"); click_layer(bt, "Card/Appointment 1"); bt.key("Control+a")
    print("chọn", bt.js("figma.currentPage.selection.map(n=>n.name)"))
    bt.open_dropdown("Width"); opt = bt.menu_box("Fill container")
    bt.shot("hinh2_buoc1_fill.png", [bt.layer_box("Card/Appointment 1"), opt])
    bt.click_box(opt)
    print("b1", bt.node("Card/Appointment 1", ["width"]), bt.node("Card/Appointment 2", ["width"]))
    # Bước 2: swap nút thẻ 2
    bt.focus("Frame/Desktop", 0.7); bt.select("Button 2"); click_layer(bt, "Button 2")
    sw = bt.text_box("Accept", "right"); bt.click_box(sw); bt.pg.wait_for_timeout(1200)
    full = bt.text_box("Full", "right"); fb = (full[0] - 52, full[1] - 16, full[2] + 120, full[3] + 16)
    bt.shot("hinh3_buoc2_swap.png", [bt.layer_box("Button 2"), sw, fb], crop=(0, 0, 1920, 945))
    bt.click_box(fb); bt.key("Escape")
    print("b2", bt.js("H.find('Button 2').mainComponent.name"))
    bt.focus("Frame/Desktop", 0.7); bt.select("Frame/Desktop")
    bt.shot("hinh4_buoc2_desktop_xong.png", [bt.canvas_box("Card/Appointment 1"), bt.canvas_box("Button 2")], crop=CROP)
    # Bước 3: nhân bản thành Tablet
    bt.select("Frame/Desktop"); click_layer(bt, "Frame/Desktop"); bt.key("Control+d")
    print("copy", bt.js("figma.currentPage.selection.map(n=>[n.name,n.x,n.y])"))
    click_layer(bt, "Frame/Desktop", double=True); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Frame/Tablet"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
    print("tablet", bt.js("figma.currentPage.findAll(n=>n.name.startsWith('Frame/')).map(n=>[n.name,n.x])"))
    bt.select("Frame/Tablet"); bt.type_into("Width", 768)
    bt.focus("Frame/Tablet", 0.85); bt.select("Frame/Tablet")
    bt.shot("hinh5_buoc3_tablet.png", [bt.layer_box("Frame/Tablet"), bt.panel_box("Width"), bt.canvas_box("Frame/Tablet")])
    print("kiểm", bt.js("H.find('Frame/Tablet').children.map(c=>c.name+':'+Math.round(c.width)+':'+c.layoutSizingHorizontal)"), bt.js("H.find('Frame/Desktop').children.map(c=>Math.round(c.width))"))
    # Điểm cộng: hiện dòng hướng dẫn trong Desktop
    bt.select("Text/Hint 2"); click_layer(bt, "Text/Hint 2"); bt.key("Control+Shift+h")
    print("bonus", bt.js("figma.currentPage.findAll(n=>n.name==='Text/Hint 2').map(n=>n.visible)"))
    bt.build(BUILD)
    bt.close()
