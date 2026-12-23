"""S04 bài 8: cột hóa đơn Auto Layout dọc. Danh sách Fill container + Clip content, phần cuối luôn dưới đáy."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT08", 0, 7180, 1000, 860);
H.label(sec, "BT08. Cột hóa đơn cao 720px (bạn sửa cái này)", 40, 30);
function col(nm, sfx) {
  const c = H.frame(nm, {fill: "#FFFFFF", stroke: "#D1D5DB", layout: "VERTICAL", gap: 0}); c.resize(360, 720); c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "FIXED";
  const hd = H.frame("Header" + sfx, {fill: "#F3F4F6", layout: "HORIZONTAL", align: "CENTER", pad: [0, 16, 0, 16]}); c.appendChild(hd);
  hd.layoutSizingHorizontal = "FILL"; hd.resize(360, 56); hd.layoutSizingVertical = "FIXED"; hd.appendChild(H.txt("Hóa đơn #A102", 18, "Bold", "#111827", "Text 1" + sfx));
  const ls = H.frame("List/Items" + sfx, {layout: "VERTICAL", gap: 8, pad: 16}); c.appendChild(ls); ls.layoutSizingHorizontal = "FILL"; ls.resize(360, 400); ls.layoutSizingVertical = "FIXED";
  const items = ["Trà sen vàng", "Phin sữa đá", "Bạc xỉu", "Freeze trà xanh", "Trà thạch đào", "Cold brew", "Cà phê muối", "Trà đào cam sả"];
  items.forEach((t, i) => { const r = H.frame("Item " + (i + 1) + sfx, {fill: "#FEF3C7", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "SPACE_BETWEEN", pad: [0, 12, 0, 12]}); ls.appendChild(r);
    r.layoutSizingHorizontal = "FILL"; r.resize(328, 56); r.layoutSizingVertical = "FIXED";
    r.appendChild(H.txt((i + 1) + ". " + t, 14, "Medium", "#78350F", "Name " + (i + 1) + sfx)); r.appendChild(H.txt("16.250đ", 14, "Regular", "#78350F", "Price " + (i + 1) + sfx)); });
  const ft = H.frame("Footer" + sfx, {fill: "#FFFFFF", stroke: "#E5E7EB", layout: "VERTICAL", gap: 8, pad: 16}); c.appendChild(ft); ft.layoutSizingHorizontal = "FILL"; ft.layoutSizingVertical = "HUG";
  for (const [a, b, s] of [["Tạm tính", "130.000đ", 14], ["Giảm giá", "0đ", 14], ["Tổng cộng", "130.000đ", 18]]) {
    const r = H.frame("Row " + a + sfx, {layout: "HORIZONTAL", justify: "SPACE_BETWEEN"}); ft.appendChild(r); r.layoutSizingHorizontal = "FILL"; r.layoutSizingVertical = "HUG";
    r.appendChild(H.txt(a, s, s > 14 ? "Bold" : "Regular", "#374151", "L " + a + sfx)); r.appendChild(H.txt(b, s, s > 14 ? "Bold" : "Regular", "#111827", "V " + a + sfx)); }
  const btn = H.frame("Button/Pay" + sfx, {fill: "#B91C1C", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); ft.appendChild(btn); btn.layoutSizingHorizontal = "FILL"; btn.resize(328, 48); btn.layoutSizingVertical = "FIXED";
  btn.appendChild(H.txt("Thanh toán", 16, "Bold", "#FFFFFF", "Text pay" + sfx));
  return c;
}
const a = col("Receipt", ""); sec.appendChild(a); a.x = 40; a.y = 100;
H.label(sec, "Kết quả mong đợi (cao 720px)", 560, 60, "#047857", 18);
const ok = col("tmp", " "); sec.appendChild(ok); ok.x = 560; ok.y = 100;
const l = ok.findOne(n => n.name === "List/Items "); l.layoutSizingVertical = "FILL"; l.clipsContent = true;
await H.snap(ok, "Ket qua mong doi");
return [a.height, a.findOne(n => n.name === "Footer").y];
"""

CROP = (0, 60, 1920, 945)

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    bt.focus("BT08", 0.85)
    bt.shot("hinh1_cot_hoa_don_loi.png", [bt.canvas_box("Item 7"), (lambda b: (b[0], b[3] + 8, b[2], bt.canvas_box("Receipt")[3]))(bt.canvas_box("Footer"))], crop=(330, 60, 1650, 945))
    # Bước 1: danh sách Fill container
    bt.select("List/Items")
    bt.open_dropdown("Height"); opt = bt.menu_box("Fill container")
    bt.shot("hinh2_buoc1_list_fill.png", [bt.layer_box("List/Items"), opt])
    bt.click_box(opt)
    bt.focus("BT08", 0.85); bt.select("List/Items")
    bt.shot("hinh3_buoc1_xong.png", [bt.canvas_box("Footer"), bt.canvas_box("Item 8")], crop=(330, 60, 1650, 945))
    # Bước 2: Clip content
    cc = bt.text_box("Clip content", "right"); box = (cc[0] - 28, cc[1] - 4, cc[2] + 4, cc[3] + 4)
    bt.pg.mouse.click(cc[0] - 4, (cc[1] + cc[3]) / 2); bt.pg.wait_for_timeout(800)
    print("clip", bt.node("List/Items", ["clipsContent"]))
    bt.shot("hinh4_buoc2_clip.png", [box, bt.canvas_box("List/Items")])
    # Bước 3: thử 560
    bt.select("Receipt"); bt.type_into("Height", 560)
    bt.focus("BT08", 0.85); bt.select("Receipt")
    bt.shot("hinh5_buoc3_cao_560.png", [bt.panel_box("Height"), bt.canvas_box("Footer")])
    print("kiểm", bt.node("Receipt", ["height"]), bt.node("List/Items", ["height", "layoutSizingVertical", "clipsContent"]), bt.node("Footer", ["y", "height"]))
    bt.build(BUILD)
    bt.close()
