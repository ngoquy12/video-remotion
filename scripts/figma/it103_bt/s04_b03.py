"""S04 bài 3: hàng nút mức đường / mức đá, Fixed -> Fill container."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT03", 0, 3300, 1500, 480);
H.label(sec, "BT03. Hộp chọn mức đường, mức đá rộng 288px (bạn sửa cái này)", 40, 30);
function box(nm, sfx) {
  const b = H.frame(nm, {fill: "#FFFFFF", stroke: "#D1D5DB", radius: 12, layout: "VERTICAL", gap: 12, pad: 16, clip: true});
  b.resize(288, 100); b.primaryAxisSizingMode = "AUTO"; b.counterAxisSizingMode = "FIXED";
  const rows = [["Mức đường", "Row/SugarLevel", "Sugar", ["0%", "50%", "70%", "100%"], 1], ["Mức đá", "Row/IceLevel", "Ice", ["0%", "30%", "50%", "70%", "100%"], 2]];
  for (const [title, rn, pre, vals, on] of rows) {
    b.appendChild(H.txt(title, 14, "Semi Bold", "#374151", "Text/" + pre + "Title" + sfx));
    const r = H.frame(rn + sfx, {layout: "HORIZONTAL", gap: 8});
    b.appendChild(r); r.layoutSizingHorizontal = "FIXED"; r.resize(256, 40); r.layoutSizingVertical = "HUG";
    vals.forEach((v, i) => {
      const sel = i === on;
      const k = H.frame(pre + "/" + v + sfx, {fill: sel ? "#B91C1C" : "#FFFFFF", stroke: sel ? "#B91C1C" : "#D1D5DB", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"});
      r.appendChild(k); k.layoutSizingHorizontal = "FIXED"; k.layoutSizingVertical = "FIXED"; k.resize(64, 40);
      const t = H.txt(v, 14, "Medium", sel ? "#FFFFFF" : "#374151", "Text " + v + " " + pre + sfx); k.appendChild(t);
    });
  }
  return b;
}
const a = box("Popup/Customize", ""); sec.appendChild(a); a.x = 40; a.y = 100;
H.label(sec, "Kết quả mong đợi khi kéo rộng 360px", 640, 60, "#047857", 18);
const ok = box("Ket qua mong doi", " "); sec.appendChild(ok); ok.x = 640; ok.y = 100;
for (const r of ok.children.filter(n => n.type === "FRAME")) { r.layoutSizingHorizontal = "FILL";
  for (const k of r.children) { k.layoutSizingHorizontal = "FILL"; k.resize(k.width, 48); } }
ok.resize(360, ok.height); const okh = ok.height; await H.snap(ok, "Ket qua mong doi");
return [a.width, a.height, okh];
"""

SUGAR = ["Sugar/0%", "Sugar/50%", "Sugar/70%", "Sugar/100%"]
ICE = ["Ice/0%", "Ice/30%", "Ice/50%", "Ice/70%", "Ice/100%"]

if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    bt.focus("BT03", 0.85)
    if mode == "probe":
        bt.select("Row/SugarLevel", "Row/IceLevel")
        bt.open_dropdown("Width")
        bt.shot("probe.png", crop=None, width=1920)
        bt.close(); sys.exit()
    # Hình 1: lỗi
    bt.shot("hinh1_hang_nut_tran.png", [bt.canvas_box("Sugar/100%"), bt.canvas_box("Ice/70%")], crop=(340, 110, 1640, 560))
    # Bước 1: hai hàng Fill container
    bt.select("Row/SugarLevel", "Row/IceLevel")
    w = bt.open_dropdown("Width")
    opt = bt.menu_box("Fill container")
    bt.shot("hinh2_buoc1_hang_fill.png", [bt.layer_box("Row/SugarLevel"), opt])
    bt.click_box(opt)
    # Bước 2: 4 nút đường Fill container, cao 48
    bt.select(*SUGAR)
    w = bt.open_dropdown("Width")
    opt = bt.menu_box("Fill container")
    bt.shot("hinh3_buoc2_nut_duong_fill.png", [bt.layer_box("Sugar/0%"), opt])
    bt.click_box(opt)
    h = bt.type_into("Height", 48)
    bt.shot("hinh4_buoc2_cao_48.png", [h])
    # Bước 3: 5 nút đá
    bt.select(*ICE)
    w = bt.open_dropdown("Width"); opt = bt.menu_box("Fill container"); bt.click_box(opt)
    bt.type_into("Height", 48)
    bt.focus("BT03", 0.85)
    bt.shot("hinh5_buoc3_nut_da_xong.png", [bt.canvas_box("Row/IceLevel")], crop=(340, 110, 1640, 560))
    # Bước 4: hộp 360
    bt.select("Popup/Customize")
    wb = bt.type_into("Width", 360)
    bt.focus("BT03", 0.85); bt.select("Popup/Customize")
    bt.shot("hinh6_buoc4_rong_360.png", [bt.panel_box("Width"), bt.canvas_box("Popup/Customize")])
    print("kiểm", bt.node("Popup/Customize", ["width", "height"]), bt.node("Sugar/0%", ["width", "height", "layoutSizingHorizontal"]),
          bt.node("Ice/0%", ["width", "height"]), bt.node("Row/IceLevel", ["width", "layoutSizingHorizontal"]))
    bt.build(BUILD)
    bt.close()
