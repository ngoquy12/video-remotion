"""S04 bài 5: banner ưu đãi bị tràn. Chữ Fill container + Hug, banner Hug contents."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT05", 0, 4740, 960, 400);
H.label(sec, "BT05. Banner ưu đãi rộng 360px bị tràn (bạn sửa cái này)", 40, 30);
function banner(nm) {
  const b = H.frame(nm, {fill: "#FEF3C7", stroke: "#F59E0B", radius: 12, layout: "HORIZONTAL", gap: 12, pad: 16, align: "CENTER", clip: true});
  b.resize(360, 80); b.primaryAxisSizingMode = "FIXED"; b.counterAxisSizingMode = "FIXED";
  const ic = H.frame("Icon/Gift", {fill: "#F59E0B", radius: 20, w: 40, h: 40, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); b.appendChild(ic);
  ic.appendChild(H.txt("%", 18, "Bold", "#FFFFFF", "Text 2"));
  const t = H.txt("Thành viên Vàng giảm 10% cho mọi đơn từ 50.000đ trong hôm nay", 14, "Medium", "#78350F", "Text/Promo");
  b.appendChild(t); t.textAutoResize = "NONE"; t.layoutSizingHorizontal = "FIXED"; t.layoutSizingVertical = "FIXED"; t.resize(200, 40);
  const btn = H.frame("Button/Apply", {fill: "#B91C1C", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); b.appendChild(btn);
  btn.layoutSizingHorizontal = "FIXED"; btn.layoutSizingVertical = "FIXED"; btn.resize(96, 48);
  btn.appendChild(H.txt("Áp dụng", 14, "Bold", "#FFFFFF", "Text 4"));
  return b;
}
const a = banner("Banner/Promo"); sec.appendChild(a); a.x = 40; a.y = 100;
H.label(sec, "Kết quả mong đợi ở 288px", 560, 60, "#047857", 18);
const ok = banner("tmp"); sec.appendChild(ok); ok.x = 560; ok.y = 100;
const t = ok.findOne(n => n.name === "Text/Promo"); t.layoutSizingHorizontal = "FILL"; t.layoutSizingVertical = "HUG";
ok.layoutSizingVertical = "HUG"; ok.resize(288, ok.height); ok.layoutSizingVertical = "HUG";
const okh = ok.height; await H.snap(ok, "Ket qua mong doi");
return [a.width, a.height, okh];
"""

CROP = (330, 200, 1650, 720)

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    bt.focus("BT05", 1.0)
    bt.shot("hinh1_banner_tran.png", [bt.canvas_box("Text/Promo"), bt.canvas_box("Button/Apply")], crop=CROP)
    # Bước 1: chữ Fill container
    bt.select("Text/Promo")
    w = bt.open_dropdown("Width"); opt = bt.menu_box("Fill container")
    bt.shot("hinh2_buoc1_chu_fill.png", [bt.layer_box("Text/Promo"), opt])
    bt.click_box(opt)
    # Bước 2: chữ Hug contents chiều cao
    bt.select("Text/Promo")
    h = bt.open_dropdown("Height"); opt = bt.menu_box("Hug contents")
    bt.shot("hinh3_buoc2_chu_hug.png", [opt])
    bt.click_box(opt)
    # Bước 3: banner Hug contents chiều cao
    bt.select("Banner/Promo")
    h = bt.open_dropdown("Height"); opt = bt.menu_box("Hug contents")
    bt.shot("hinh4_buoc3_banner_hug.png", [bt.layer_box("Banner/Promo"), opt])
    bt.click_box(opt)
    # Bước 4: 288
    bt.select("Banner/Promo")
    bt.type_into("Width", 288)
    bt.focus("BT05", 1.0); bt.select("Banner/Promo")
    bt.shot("hinh5_buoc4_rong_288.png", [bt.panel_box("Width"), bt.canvas_box("Banner/Promo")])
    print("kiểm", bt.node("Banner/Promo", ["width", "height"]), bt.node("Text/Promo", ["width", "height", "layoutSizingHorizontal", "layoutSizingVertical"]))
    bt.build(BUILD)
    bt.close()
