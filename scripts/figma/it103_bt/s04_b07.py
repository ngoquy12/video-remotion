"""S04 bài 7: gom layer rời thành thẻ món bằng Shift + A (Auto Layout lồng nhau)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT07", 0, 6540, 1000, 440);
H.label(sec, "BT07. Các mảnh rời của thẻ món (bạn gom lại)", 40, 30);
function pieces(sfx, x0) {
  const img = figma.createRectangle(); img.name = "Image/Drink" + sfx; img.resize(64, 64); img.cornerRadius = 8; img.fills = H.fill("#F59E0B"); sec.appendChild(img); img.x = x0; img.y = 120;
  const nm = H.txt("Trà sen vàng", 16, "Semi Bold", "#111827", "Text/Name" + sfx); sec.appendChild(nm); nm.x = x0 + 90; nm.y = 118;
  const pr = H.txt("45.000đ", 14, "Regular", "#6B7280", "Text/Price" + sfx); sec.appendChild(pr); pr.x = x0 + 92; pr.y = 152;
  const b = H.frame("Button/Add" + sfx, {fill: "#B91C1C", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [0, 16, 0, 16]}); sec.appendChild(b);
  b.resize(72, 40); b.appendChild(H.txt("Thêm", 14, "Bold", "#FFFFFF", "Text 1" + sfx)); b.x = x0 + 250; b.y = 132;
  return [img, nm, pr, b];
}
pieces("", 40);
H.label(sec, "Kết quả mong đợi", 520, 80, "#047857", 18);
const [i, n, p, b] = pieces(" ", 520);
const info = figma.createAutoLayout ? null : null;
const st = H.frame("Frame 2", {layout: "VERTICAL", gap: 4}); sec.appendChild(st); st.appendChild(n); st.appendChild(p);
st.primaryAxisSizingMode = "AUTO"; st.counterAxisSizingMode = "AUTO";
const card = H.frame("Card/Drink", {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 12, layout: "HORIZONTAL", gap: 12, pad: 16, align: "CENTER"}); sec.appendChild(card);
card.appendChild(i); card.appendChild(st); card.appendChild(b); card.primaryAxisSizingMode = "AUTO"; card.counterAxisSizingMode = "AUTO"; card.x = 520; card.y = 120;
const w = card.width, h = card.height; await H.snap(card, "Ket qua mong doi");
return [w, h];
"""

if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    bt.focus("BT07", 1.0)
    from s04_b04 import name_xy, click_layer
    def shift_click(name):
        x, y = name_xy(bt, name); bt.pg.keyboard.down("Shift"); bt.pg.mouse.click(x, y); bt.pg.keyboard.up("Shift"); bt.pg.wait_for_timeout(700)
    CROP = (0, 180, 1920, 760)
    bt.select("Text/Name"); bt.key("Escape")
    bt.shot("hinh1_manh_roi.png", [bt.canvas_box("Image/Drink"), bt.canvas_box("Text/Name"), bt.canvas_box("Button/Add")], crop=(300, 120, 1640, 560))
    # Bước 1
    click_layer(bt, "Text/Name"); shift_click("Text/Price")
    print("chọn 1", bt.js("figma.currentPage.selection.map(n=>n.name)"))
    bt.shot("hinh2_buoc1_chon_2_chu.png", [bt.layer_box("Text/Name"), bt.layer_box("Text/Price")], crop=CROP)
    bt.key("Shift+a")
    info = bt.js("figma.currentPage.selection[0].name"); print("khung 1", info, bt.js("figma.currentPage.selection[0].layoutMode"))
    g = bt.type_into("Vertical gap between objects", 4)
    bt.shot("hinh3_buoc1_gap_4.png", [bt.layer_box(info), g], crop=CROP)
    # Bước 2
    bt.key("Escape"); bt.key("Escape")
    click_layer(bt, "Image/Drink"); shift_click("Button/Add")
    print("chọn 2", bt.js("figma.currentPage.selection.map(n=>n.name)"))
    bt.shot("hinh4_buoc2_chon_3.png", [bt.layer_box("Button/Add"), bt.layer_box("Image/Drink")], crop=CROP)
    bt.key("Shift+a")
    card = bt.js("figma.currentPage.selection[0].name"); print("khung 2", card, bt.js("figma.currentPage.selection[0].layoutMode"), bt.js("figma.currentPage.selection[0].children.map(n=>n.name)"))
    # Bước 3
    g = bt.type_into("Horizontal gap between objects", 12)
    ph = bt.type_into("Horizontal padding", 16); pv = bt.type_into("Vertical padding", 16)
    bt.shot("hinh5_buoc3_gap_padding.png", [g, ph, pv], crop=CROP)
    # Bước 4: đổi tên
    click_layer(bt, card, double=True); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Card/Drink"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
    bt.select("Card/Drink")
    bt.shot("hinh6_buoc4_xong.png", [bt.layer_box("Card/Drink"), bt.canvas_box("Card/Drink")], crop=CROP)
    print("kiểm", bt.node("Card/Drink", ["layoutMode", "itemSpacing", "paddingLeft", "paddingTop", "width", "height"]), bt.js("H.find('Card/Drink').children.map(n=>n.name+':'+(n.layoutMode||''))"))
    bt.build(BUILD)
    bt.close()
