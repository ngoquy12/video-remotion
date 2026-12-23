"""S04 bài 14: màn hình hồ sơ thành viên trên điện thoại. Khối con Fill, nút cao 48, thử 375 -> 414."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT14", 0, 12680, 1100, 1040);
H.label(sec, "BT14. Màn hình Hồ sơ thành viên 375 x 812 (bạn sửa cái này)", 40, 30);
function screen(nm, sfx) {
  const S = H.frame(nm, {fill: "#F9FAFB", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 16, clip: true}); S.resize(375, 812); S.primaryAxisSizingMode = "FIXED"; S.counterAxisSizingMode = "FIXED"; S.strokesIncludedInLayout = false;
  function blk(name, o) { const f = H.frame(name + sfx, o); S.appendChild(f); f.resize(280, 40); f.layoutSizingHorizontal = "FIXED"; f.layoutSizingVertical = "HUG"; return f; }
  const c = blk("Card/Tier", {fill: "#475569", radius: 12, layout: "VERTICAL", gap: 4, pad: 16});
  H.add(c, H.txt("Hạng Bạc", 14, "Medium", "#E2E8F0", "Text tier" + sfx)); H.add(c, H.txt("Nguyễn Minh An", 20, "Bold", "#FFFFFF", "Text member" + sfx));
  const p = blk("Row/Points", {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 8, layout: "HORIZONTAL", justify: "SPACE_BETWEEN", align: "CENTER", pad: 12});
  H.add(p, H.txt("Điểm hiện có", 14, "Regular", "#374151", "Text points label" + sfx)); H.add(p, H.txt("430 điểm", 16, "Bold", "#111827", "Text points" + sfx));
  const g = blk("Row/Progress", {fill: "#FEF3C7", radius: 8, layout: "VERTICAL", pad: 12});
  H.add(g, H.txt("Còn thiếu 70 điểm để lên hạng Vàng", 14, "Medium", "#92400E", "Text progress" + sfx), ["FILL", null]);
  const l = blk("List/RecentOrder", {layout: "VERTICAL", gap: 8});
  H.add(l, H.txt("3 đơn gần nhất", 14, "Semi Bold", "#111827", "Text list" + sfx));
  [["Trà sen vàng L, 2 topping", "71.000đ"], ["Cà phê muối M", "41.000đ"], ["Trà đào cam sả L, 3 topping", "99.000đ"]].forEach(([a, b], i) => {
    const r = H.frame("Order " + (i + 1) + sfx, {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 8, layout: "HORIZONTAL", justify: "SPACE_BETWEEN", align: "CENTER", pad: [0, 12, 0, 12]});
    H.add(l, r, ["FILL", "FIXED"]); r.resize(r.width, 44); H.add(r, H.txt(a, 14, "Regular", "#374151", "Text order " + (i + 1) + sfx)); H.add(r, H.txt(b, 14, "Semi Bold", "#111827", "Text price " + (i + 1) + sfx)); });
  const bt = H.frame("Button/ViewOffer" + sfx, {fill: "#B91C1C", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); S.appendChild(bt);
  bt.resize(280, 40); bt.layoutSizingHorizontal = "FIXED"; bt.layoutSizingVertical = "FIXED"; H.add(bt, H.txt("Xem ưu đãi", 16, "Bold", "#FFFFFF", "Text offer" + sfx));
  return S; }
const S = screen("Screen/MemberProfile", ""); sec.appendChild(S); S.x = 40; S.y = 100;
H.label(sec, "Kết quả mong đợi ở 414 x 896", 560, 60, "#047857", 18);
const ok = screen("tmp", " "); sec.appendChild(ok); ok.x = 560; ok.y = 100;
ok.children.forEach(n => n.layoutSizingHorizontal = "FILL"); const b = ok.children[ok.children.length - 1]; b.resize(b.width, 48); ok.resize(414, 896);
const r = [ok.children[0].width, b.height]; await H.snap(ok, "Ket qua mong doi"); return r;
"""

CROP = (300, 60, 1640, 945)

if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    bt.focus("BT14", 0.75)
    from s04_b04 import click_layer
    bt.shot("hinh1_man_hinh_hep.png", [bt.canvas_box("Card/Tier"), bt.canvas_box("Button/ViewOffer")], crop=CROP)
    if mode == "probe":
        bt.close(); sys.exit()
    # Bước 1: 5 khối Fill
    bt.select("Card/Tier"); click_layer(bt, "Card/Tier"); bt.key("Control+a")
    print("chọn", bt.js("figma.currentPage.selection.map(n=>n.name)"))
    bt.open_dropdown("Width"); opt = bt.menu_box("Fill container")
    bt.shot("hinh2_buoc1_fill.png", [bt.layer_box("Card/Tier"), opt])
    bt.click_box(opt)
    # Bước 2: nút cao 48
    bt.select("Button/ViewOffer"); h = bt.type_into("Height", 48)
    bt.focus("BT14", 0.75); bt.select("Button/ViewOffer")
    bt.shot("hinh3_buoc2_nut_48.png", [bt.layer_box("Button/ViewOffer"), bt.panel_box("Height"), bt.canvas_box("Button/ViewOffer")])
    # Bước 3: 414 x 896
    bt.select("Screen/MemberProfile"); bt.type_into("Width", 414); bt.type_into("Height", 896)
    bt.focus("BT14", 0.75); bt.select("Card/Tier")
    bt.shot("hinh4_buoc3_414.png", [bt.panel_box("Width"), bt.canvas_box("Screen/MemberProfile")])
    print("kiểm", bt.node("Screen/MemberProfile", ["width", "height"]), bt.js("H.find('Screen/MemberProfile').children.map(n=>n.name+':'+n.layoutSizingHorizontal+':'+Math.round(n.width)+'x'+Math.round(n.height))"))
    # Điểm cộng: Ctrl+D đơn 3
    bt.select("Order 3"); click_layer(bt, "Order 3"); bt.key("Control+d")
    print("bonus", bt.js("H.find('List/RecentOrder').children.map(n=>n.name)"), bt.node("Button/ViewOffer", ["y"]))
    bt.build(BUILD)
    bt.close()
