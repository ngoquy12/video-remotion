"""S04 bài 10: so sánh 3 cách dựng danh sách topping (tự do / AL cao cố định / AL Hug) bằng cách hiện topping thứ 3."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT10", 0, 9480, 1000, 480);
H.label(sec, "BT10. Ba thẻ món, mỗi thẻ dựng danh sách topping một cách", 40, 30);
const tops = [["+ Trân châu trắng", "8.000đ"], ["+ Thạch đào", "8.000đ"], ["+ Kem cheese", "8.000đ"]];
function row(nm, h, a, b, st, col) { const r = H.frame(nm, {layout: "HORIZONTAL", justify: "SPACE_BETWEEN", align: "CENTER"}); r.resize(208, h);
  r.primaryAxisSizingMode = "FIXED"; r.counterAxisSizingMode = "FIXED";
  r.appendChild(H.txt(a, st[0], st[1], col || "#111827", nm + " chữ")); if (b) r.appendChild(H.txt(b, st[0], "Regular", col || "#111827", nm + " giá")); return r; }
function parts(s) { return [row("Title " + s, 24, "Trà sen vàng", "45.000đ", [16, "Semi Bold"]), row("Size " + s, 20, "Size M", "", [13, "Regular"], "#6B7280")]; }
function topRows(s) { return tops.map((t, i) => { const r = row("Topping " + (i + 1) + " " + s, 20, t[0], t[1], [13, "Regular"], "#92400E"); if (i === 2) r.visible = false; return r; }); }
function total(s) { return row("Total " + s, 24, "Tổng", "61.000đ", [16, "Bold"], "#B91C1C"); }
const X = [40, 340, 640], L = ["Cách A: đặt tự do", "Cách B: Auto Layout, cao cố định", "Cách C: Auto Layout, Hug contents"];
L.forEach((t, i) => H.label(sec, t, X[i], 80, "#374151", 15));
// Cách A
const A = H.frame("Card A", {fill: "#FFFFFF", stroke: "#D1D5DB", radius: 12}); A.resize(240, 168); sec.appendChild(A); A.x = X[0]; A.y = 120;
const [ta, sa] = parts("A"); A.appendChild(ta); ta.x = 16; ta.y = 16; A.appendChild(sa); sa.x = 16; sa.y = 48;
const LA = H.frame("Toppings A"); LA.resize(208, 44); A.appendChild(LA); LA.x = 16; LA.y = 76;
topRows("A").forEach((r, i) => { LA.appendChild(r); r.x = 0; r.y = i * 24; });
const tA = total("A"); A.appendChild(tA); tA.x = 16; tA.y = 128;
// Cách B, C
function alCard(s, fixed) { const c = H.frame("Card " + s, {fill: "#FFFFFF", stroke: "#D1D5DB", radius: 12, layout: "VERTICAL", gap: 8, pad: 16}); c.counterAxisSizingMode = "AUTO"; c.primaryAxisSizingMode = "AUTO"; c.strokesIncludedInLayout = false;
  parts(s).forEach(p => c.appendChild(p));
  const l = H.frame("Toppings " + s, {layout: "VERTICAL", gap: 4, clip: fixed}); c.appendChild(l); topRows(s).forEach(r => l.appendChild(r));
  l.layoutSizingHorizontal = "HUG"; if (fixed) { l.resize(208, 44); l.layoutSizingVertical = "FIXED"; } else l.layoutSizingVertical = "HUG";
  c.appendChild(total(s)); return c; }
const B = alCard("B", true); sec.appendChild(B); B.x = X[1]; B.y = 120;
const C = alCard("C", false); sec.appendChild(C); C.x = X[2]; C.y = 120;
return [A.height, B.height, C.height];
"""

CROP = (330, 60, 1650, 945)

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    bt.focus("BT10", 1.2)
    bt.shot("hinh1_ba_the.png", [bt.canvas_box("Toppings A"), bt.canvas_box("Toppings B"), bt.canvas_box("Toppings C")], crop=CROP)
    # Bước 1: hiện topping 3 ở cả 3 thẻ bằng Ctrl+Shift+H
    bt.select("Topping 3 A")
    bt.shot("hinh2_buoc1_chon_topping3.png", [bt.layer_box("Topping 3 A")])
    for s in "ABC":
        bt.select("Topping 3 " + s); bt.key("Control+Shift+h")
    print("visible", [bt.node("Topping 3 " + s, ["visible"]) for s in "ABC"])
    bt.focus("BT10", 1.2)
    bt.shot("hinh3_buoc1_ket_qua.png", [bt.canvas_box("Total A"), bt.canvas_box("Toppings B"), bt.canvas_box("Card C")], crop=CROP)
    # Bước 2: đọc chiều cao
    bt.select("Card C")
    bt.shot("hinh4_buoc2_doc_H.png", [bt.layer_box("Card C"), bt.panel_box("Height")])
    print("H", [bt.node("Card " + s, ["height"]) for s in "ABC"])
    # Bước 3: sửa cách B
    bt.select("Toppings B")
    bt.open_dropdown("Height"); opt = bt.menu_box("Hug contents")
    bt.shot("hinh5_buoc3_hug_B.png", [bt.layer_box("Toppings B"), opt])
    bt.click_box(opt)
    bt.focus("BT10", 1.2)
    bt.shot("hinh6_buoc3_xong.png", [bt.canvas_box("Card B"), bt.canvas_box("Card C")], crop=CROP)
    print("sau B", bt.node("Card B", ["height"]), bt.node("Toppings B", ["height", "layoutSizingVertical"]))
    # Điểm cộng: Ctrl+D topping 3 C
    bt.select("Topping 3 C"); bt.key("Control+d")
    print("bonus", bt.node("Card C", ["height"]), bt.js("H.find('Toppings C').children.map(c=>c.name)"))
    bt.focus("BT10", 1.2)
    bt.shot("bonus_check.png", [bt.canvas_box("Card C")], crop=CROP)
    bt.build(BUILD)
    bt.close()
