"""S04 bài 15: màn hình đóng ca máy tính bảng. Hàng nút neo đáy bằng Constraints (Left+Right, Bottom), nút Fill, thử 1280x800."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT15", 0, 13920, 2060, 960);
H.label(sec, "BT15. Màn hình Đóng ca 1024 x 768 (bạn sửa cái này)", 40, 30);
function screen(nm, sfx) {
  const S = H.frame(nm, {fill: "#F9FAFB", stroke: "#D1D5DB", clip: true}); S.resize(1024, 768);
  const hd = H.frame("Header" + sfx, {fill: "#B91C1C", layout: "HORIZONTAL", align: "CENTER", pad: [0, 24, 0, 24]}); S.appendChild(hd); hd.resize(1024, 64); hd.primaryAxisSizingMode = "FIXED"; hd.counterAxisSizingMode = "FIXED";
  hd.appendChild(H.txt("Đóng ca: Ca sáng 26/11", 20, "Bold", "#FFFFFF", "Text header" + sfx)); hd.x = 0; hd.y = 0; hd.constraints = {horizontal: "STRETCH", vertical: "MIN"};
  const t = H.frame("Table/Payment" + sfx, {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 12, layout: "VERTICAL", gap: 0, pad: [8, 16, 8, 16]}); S.appendChild(t); t.resize(420, 10); t.counterAxisSizingMode = "FIXED"; t.primaryAxisSizingMode = "AUTO"; t.x = 24; t.y = 88;
  [["Tiền mặt", "1.450.000đ"], ["Chuyển khoản", "2.180.000đ"], ["Ví điện tử", "870.000đ"]].forEach(([a, b], i) => { const r = H.frame("Row " + (i + 1) + sfx, {layout: "HORIZONTAL", justify: "SPACE_BETWEEN", align: "CENTER"}); H.add(t, r, ["FILL", "FIXED"]); r.resize(r.width, 44);
    r.appendChild(H.txt(a, 16, "Regular", "#374151", "Text pay " + (i + 1) + sfx)); r.appendChild(H.txt(b, 16, "Semi Bold", "#111827", "Text amount " + (i + 1) + sfx)); });
  const d = H.frame("Row/Difference" + sfx, {fill: "#FEE2E2", radius: 8, layout: "HORIZONTAL", align: "CENTER", pad: [12, 16, 12, 16]}); S.appendChild(d); d.x = 24; d.y = 260; d.primaryAxisSizingMode = "AUTO"; d.counterAxisSizingMode = "AUTO";
  d.appendChild(H.txt("Chênh lệch tiền mặt: thiếu 20.000đ", 16, "Bold", "#B91C1C", "Text diff" + sfx));
  const a = H.frame("Row/Actions" + sfx, {layout: "HORIZONTAL", gap: 16}); S.appendChild(a); a.resize(976, 48); a.primaryAxisSizingMode = "FIXED"; a.counterAxisSizingMode = "FIXED"; a.x = 24; a.y = 768 - 24 - 48;
  [["Button/Print", "In báo cáo", "#FFFFFF", "#374151"], ["Button/Confirm", "Xác nhận đóng ca", "#B91C1C", "#FFFFFF"]].forEach(([n, t2, f, c]) => { const b = H.frame(n + sfx, {fill: f, stroke: "#D1D5DB", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); a.appendChild(b);
    b.resize(200, 48); b.layoutSizingHorizontal = "FIXED"; b.layoutSizingVertical = "FIXED"; b.appendChild(H.txt(t2, 16, "Bold", c, "Text " + n + sfx)); });
  a.constraints = {horizontal: "MIN", vertical: "MIN"};
  return S; }
const S = screen("Screen/ShiftClose", ""); sec.appendChild(S); S.x = 40; S.y = 100;
H.label(sec, "Kết quả mong đợi ở 1280 x 800 (thu nhỏ một nửa)", 1360, 60, "#047857", 18);
const ok = screen("tmp", " "); sec.appendChild(ok); ok.x = 1360; ok.y = 100;
const ra = ok.findOne(n => n.name === "Row/Actions "); ra.constraints = {horizontal: "STRETCH", vertical: "MAX"}; ra.children.forEach(b => b.layoutSizingHorizontal = "FILL");
ok.resize(1280, 800); const r = [ra.x, ra.y, ra.width]; const im = await H.snap(ok, "Ket qua mong doi"); im.rescale(0.5); return r;
"""

CROP = (300, 60, 1640, 945)

if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    from s04_b04 import click_layer
    # Hình 1: lỗi khi đổi 1280x800 (minh họa rồi trả lại)
    bt.js("(()=>{H.find('Screen/ShiftClose').resize(1280,800)})()"); bt.pg.wait_for_timeout(500)
    bt.focus("Screen/ShiftClose", 0.62)
    bt.shot("hinh1_loi_o_1280.png", [bt.canvas_box("Row/Actions"), (lambda s, a: (a[0], a[3] + 6, s[2] - 8, s[3] - 4))(bt.canvas_box("Screen/ShiftClose"), bt.canvas_box("Row/Actions"))], crop=CROP)
    bt.js("(()=>{H.find('Screen/ShiftClose').resize(1024,768)})()")
    bt.focus("Screen/ShiftClose", 0.75)
    if mode == "probe":
        bt.close(); sys.exit()
    # Bước 1: constraints
    bt.select("Row/Actions"); click_layer(bt, "Row/Actions")
    cbtn = None
    try:
        cbtn = bt.panel_box("Constraints")
        if not bt.js("!!document.querySelector('[aria-label=\"Constraints\"][aria-expanded=\"true\"]')"):
            bt.click_box(cbtn)
    except RuntimeError:
        pass
    dd = bt.text_box("Left", "right"); bt.click_box(dd)
    opt = bt.menu_box("Left + Right")
    bt.shot("hinh2_buoc1_left_right.png", [bt.layer_box("Row/Actions"), opt])
    bt.click_box(opt)
    dd = bt.text_box("Top", "right"); bt.click_box(dd)
    opt = bt.menu_box("Bottom")
    bt.shot("hinh3_buoc1_bottom.png", [dd, opt])
    bt.click_box(opt)
    print("constraints", bt.node("Row/Actions", ["constraints"]))
    # Bước 2: nút Fill
    bt.select("Button/Print"); click_layer(bt, "Button/Print"); bt.key("Control+a")
    print("chọn", bt.js("figma.currentPage.selection.map(n=>n.name)"))
    bt.open_dropdown("Width"); opt = bt.menu_box("Fill container")
    bt.shot("hinh4_buoc2_nut_fill.png", [bt.layer_box("Button/Print"), opt])
    bt.click_box(opt)
    # Bước 3: 1280x800
    bt.select("Screen/ShiftClose"); bt.type_into("Width", 1280); bt.type_into("Height", 800)
    bt.focus("Screen/ShiftClose", 0.62); bt.select("Screen/ShiftClose")
    bt.shot("hinh5_buoc3_1280.png", [bt.panel_box("Width"), bt.panel_box("Height"), bt.canvas_box("Row/Actions")])
    print("kiểm", bt.node("Screen/ShiftClose", ["width", "height"]), bt.node("Row/Actions", ["x", "y", "width"]), bt.node("Button/Print", ["width", "layoutSizingHorizontal"]))
    # Điểm cộng: Ctrl+D Row 3
    bt.select("Row 3"); click_layer(bt, "Row 3"); bt.key("Control+d")
    print("bonus", bt.js("H.find('Table/Payment').children.map(n=>n.name)"), bt.node("Table/Payment", ["height"]))
    bt.build(BUILD)
    bt.close()
