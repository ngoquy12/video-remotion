"""S04 bài 11: so sánh thanh tiêu đề dựng bằng Constraints (A) và Auto Layout Fill (B) khi đổi bề rộng và tên thu ngân dài hơn."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT11", 0, 10160, 1200, 520);
H.label(sec, "BT11. Hai thanh tiêu đề rộng 768px, dựng theo hai cách", 40, 30);
function logo(s) { const l = H.frame("Logo " + s, {fill: "#B91C1C", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); l.resize(40, 40); l.primaryAxisSizingMode = "FIXED"; l.counterAxisSizingMode = "FIXED";
  l.appendChild(H.txt("H", 20, "Bold", "#FFFFFF", "Logo chữ " + s)); return l; }
function store(s) { const t = H.txt("Highlands Coffee - Chi nhánh Hồ Gươm, số 1 Đinh Tiên Hoàng, quận Hoàn Kiếm, thành phố Hà Nội", 18, "Semi Bold", "#111827", "Store name " + s); t.textAutoResize = "HEIGHT"; t.textTruncation = "ENDING"; t.maxLines = 1; return t; }
function cashier(s) { const t = H.txt("Thu ngân: Lan", 14, "Medium", "#374151", "Cashier " + s); t.textAlignHorizontal = "RIGHT"; t.textAutoResize = "WIDTH_AND_HEIGHT"; return t; }
H.label(sec, "Cách A: Constraints (Logo Left, tên quán Left + Right, thu ngân Right)", 40, 80, "#374151", 15);
const A = H.frame("TopBar A", {fill: "#FFFFFF", stroke: "#D1D5DB"}); A.resize(768, 64); sec.appendChild(A); A.x = 40; A.y = 110;
const la = logo("A"); A.appendChild(la); la.x = 16; la.y = 12; la.constraints = {horizontal: "MIN", vertical: "CENTER"};
const ca = cashier("A"); A.appendChild(ca); ca.x = 768 - 16 - ca.width; ca.y = 32 - ca.height / 2; ca.constraints = {horizontal: "MAX", vertical: "CENTER"};
const sa = store("A"); A.appendChild(sa); sa.x = 72; sa.resize(768 - 72 - 16 - ca.width - 16, sa.height); sa.y = 32 - sa.height / 2; sa.constraints = {horizontal: "STRETCH", vertical: "CENTER"};
H.label(sec, "Cách B: Auto Layout ngang, tên quán Fill container", 40, 220, "#374151", 15);
const B = H.frame("TopBar B", {fill: "#FFFFFF", stroke: "#D1D5DB", layout: "HORIZONTAL", align: "CENTER", gap: 16, pad: [0, 16, 0, 16]}); B.resize(768, 64);
B.primaryAxisSizingMode = "FIXED"; B.counterAxisSizingMode = "FIXED"; B.strokesIncludedInLayout = false; sec.appendChild(B); B.x = 40; B.y = 250;
B.appendChild(logo("B")); const sb = store("B"); B.appendChild(sb); sb.layoutSizingHorizontal = "FILL"; B.appendChild(cashier("B"));
return [sa.width, sb.width, ca.width];
"""

CROP = (300, 60, 1600, 945)
LONG = "Thu ngân: Nguyễn Thị Lan Anh"


def start_edit(bt, name):
    bt.select(name)
    for _ in range(3):
        bt.click_box(bt.layer_box(name)); bt.key("Enter")
        if bt.js("!!document.activeElement && (document.activeElement.isContentEditable || document.activeElement.tagName==='TEXTAREA')"):
            return
        bt.key("Escape")
    raise RuntimeError("không vào sửa chữ được " + name)


def edit_text(bt, name, txt):
    start_edit(bt, name); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(txt); bt.pg.wait_for_timeout(500)
    bt.key("Escape"); bt.key("Escape")


if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    bt.focus("BT11", 1.0)
    bt.shot("hinh1_hai_thanh.png", [bt.canvas_box("TopBar A"), bt.canvas_box("TopBar B")], crop=CROP)
    # Bước 1: W 1024 cho cả hai thanh
    bt.select("TopBar A"); bt.type_into("Width", 1024)
    bt.select("TopBar B"); w = bt.type_into("Width", 1024)
    bt.focus("BT11", 0.9); bt.select("TopBar B")
    bt.shot("hinh2_buoc1_rong_1024.png", [bt.layer_box("TopBar B"), bt.panel_box("Width"), bt.canvas_box("TopBar A"), bt.canvas_box("TopBar B")])
    print("1024", bt.node("Store name A", ["width"]), bt.node("Store name B", ["width"]))
    # Bước 2: tên thu ngân dài
    start_edit(bt, "Cashier A"); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(LONG); bt.pg.wait_for_timeout(500)
    bt.shot("hinh3_buoc2_go_ten.png", [bt.layer_box("Cashier A"), bt.canvas_box("Cashier A")])
    bt.key("Escape"); bt.key("Escape")
    edit_text(bt, "Cashier B", LONG)
    print("chữ", bt.node("Cashier A", ["characters", "x", "width"]), bt.node("Cashier B", ["characters", "width"]))
    bt.focus("BT11", 0.9)
    bt.shot("hinh4_buoc2_ket_qua.png", [bt.canvas_box("Cashier A"), bt.canvas_box("TopBar B")], crop=CROP)
    # Bước 3: đọc W tên quán B
    bt.select("Store name B")
    bt.shot("hinh5_buoc3_doc_W.png", [bt.layer_box("Store name B"), bt.panel_box("Width")])
    print("kiểm", bt.node("Store name A", ["x", "width"]), bt.node("Store name B", ["width", "layoutSizingHorizontal"]))
    # Điểm cộng: B về 768
    bt.select("TopBar B"); bt.type_into("Width", 768)
    print("bonus 768", bt.node("Store name B", ["width"]))
    bt.build(BUILD)
    bt.close()
