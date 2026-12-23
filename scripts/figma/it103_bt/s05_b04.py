"""S05 bài 4: so sánh 2 cấu trúc Auto Layout của thẻ khung giờ kho vật tư (A: 1 hàng ngang Fixed, B: dọc nhiều tầng Fill). Thử 343px và tên dài."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s04_b11 import edit_text

PAGE = "IT103 BT S05"
NAME = "Bộ khám tai mũi họng"
LONG = "Bộ dụng cụ khám tai mũi họng dùng một lần, gói 10 chiếc, tiệt trùng"
BUILD = r"""
const sec = H.section(page, "BT04", 0, 3040, 1000, 720);
H.label(sec, "BT04. Cùng một thẻ khung giờ, dựng theo hai cấu trúc (rộng 640px)", 40, 30);
function status() { return [["Thiếu 1 kit", "#FEE2E2", "#B91C1C"]][0]; }
function badge(s) { const [t, f, c] = status(); const b = H.frame("Badge/Status " + s, {fill: f, radius: 999, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [4, 12, 4, 12]}); b.primaryAxisSizingMode = "AUTO"; b.counterAxisSizingMode = "AUTO"; b.appendChild(H.txt(t, 13, "Semi Bold", c, "Text status " + s)); return b; }
function btn(s) { const b = H.frame("Button/Export " + s, {fill: "#E5E7EB", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); b.resize(100, 48); b.primaryAxisSizingMode = "FIXED"; b.counterAxisSizingMode = "FIXED"; b.appendChild(H.txt("Xuất kho", 14, "Bold", "#9CA3AF", "Text btn " + s)); return b; }
H.label(sec, "Cấu trúc A: một hàng ngang, các phần tử Fixed", 40, 80, "#374151", 15);
const A = H.frame("Card/Slot A", {fill: "#FFFFFF", stroke: "#D1D5DB", radius: 12, layout: "HORIZONTAL", align: "CENTER", gap: 16, pad: 16, clip: true}); sec.appendChild(A); A.x = 40; A.y = 110;
A.resize(640, 80); A.primaryAxisSizingMode = "FIXED"; A.counterAxisSizingMode = "AUTO"; A.strokesIncludedInLayout = false;
const ta = H.txt("08:00 - 09:00", 15, "Semi Bold", "#111827", "Text/Time A"); A.appendChild(ta); ta.textAutoResize = "HEIGHT"; ta.layoutSizingHorizontal = "FIXED"; ta.resize(110, ta.height);
const na = H.txt("NAME", 15, "Regular", "#374151", "Text/ItemName A"); A.appendChild(na); na.layoutSizingHorizontal = "FIXED"; na.textAutoResize = "HEIGHT"; na.resize(222, na.height); na.textTruncation = "ENDING"; na.maxLines = 1;
const ba = badge("A"); A.appendChild(ba); const bta = btn("A"); A.appendChild(bta);
H.label(sec, "Cấu trúc B: xếp dọc, hàng trên và tên vật tư Fill", 40, 230, "#374151", 15);
const B = H.frame("Card/Slot B", {fill: "#FFFFFF", stroke: "#D1D5DB", radius: 12, layout: "VERTICAL", gap: 8, pad: 16}); sec.appendChild(B); B.x = 40; B.y = 260;
B.resize(640, 80); B.counterAxisSizingMode = "FIXED"; B.primaryAxisSizingMode = "AUTO"; B.strokesIncludedInLayout = false;
const top = H.frame("Row/Top B", {layout: "HORIZONTAL", justify: "SPACE_BETWEEN", align: "CENTER"}); H.add(B, top, ["FILL", "HUG"]);
top.appendChild(H.txt("08:00 - 09:00", 15, "Semi Bold", "#111827", "Text/Time B")); top.appendChild(badge("B"));
H.add(B, H.txt("NAME", 15, "Regular", "#374151", "Text/ItemName B"), ["FILL", null]);
H.add(B, H.txt("Tồn 4 kit, cần 5 kit. Nhập thêm hoặc chuyển kit từ kho phụ.", 13, "Regular", "#6B7280", "Text/Note B"), ["FILL", null]);
const btb = btn("B"); H.add(B, btb, ["FILL", "FIXED"]);
return [A.width, B.width, B.height];
""".replace("NAME", NAME)

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT04", 1.0)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_hai_cau_truc.png", [bt.canvas_box("Card/Slot A"), bt.canvas_box("Card/Slot B")], crop=CROP)
    # Bước 1: 343
    bt.select("Card/Slot A"); click_layer(bt, "Card/Slot A"); bt.type_into("Width", 343)
    bt.select("Card/Slot B"); click_layer(bt, "Card/Slot B"); bt.type_into("Width", 343)
    bt.focus("BT04", 1.0); bt.select("Card/Slot B")
    bt.shot("hinh2_buoc1_343.png", [bt.layer_box("Card/Slot B"), bt.panel_box("Width"), bt.canvas_box("Card/Slot A"), bt.canvas_box("Card/Slot B")])
    print("b1", bt.js("H.find('Card/Slot A').children.map(n=>n.name+':'+Math.round(n.x)+'+'+Math.round(n.width))"), bt.node("Card/Slot B", ["width", "height"]))
    # Bước 2: tên dài
    edit_text(bt, "Text/ItemName A", LONG); edit_text(bt, "Text/ItemName B", LONG)
    bt.focus("BT04", 1.0)
    bt.shot("hinh3_buoc2_ten_dai.png", [bt.canvas_box("Text/ItemName A"), bt.canvas_box("Text/ItemName B")], crop=CROP)
    print("b2", bt.node("Text/ItemName A", ["characters", "width", "height"]), bt.node("Text/ItemName B", ["width", "height"]), bt.node("Card/Slot B", ["height"]))
    # Bước 3: đếm tầng trong Layers
    bt.js("figma.currentPage.selection=[H.find('Text status A'),H.find('Text status B')]"); bt.pg.wait_for_timeout(800)
    bt.shot("hinh4_buoc3_cay_layer.png", [bt.layer_box("Card/Slot A"), bt.layer_box("Card/Slot B")])
    print("b3 depth", bt.js("['Text status A','Text status B'].map(n=>{let d=0,x=H.find(n).parent;while(x&&x.type!=='SECTION'){d++;x=x.parent}return d})"))
    # Điểm cộng: thử lại 640
    bt.select("Card/Slot A"); bt.type_into("Width", 640)
    print("bonus", bt.node("Text/ItemName A", ["width"]))
    bt.build(BUILD)
    bt.close()
