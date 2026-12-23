"""S04 bài 9: lưới thẻ món dùng Auto Layout ngang + Wrap, thử 2 bề rộng."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT09", 0, 8240, 1920, 1040);
H.label(sec, "BT09. Thực đơn rộng 672px, 6 thẻ món nằm một hàng (bạn sửa cái này)", 40, 30);
function grid(nm, sfx) {
  const g = H.frame(nm, {fill: "#F3F4F6", stroke: "#D1D5DB", layout: "HORIZONTAL", gap: 16, pad: 16, clip: true}); g.resize(672, 248);
  g.primaryAxisSizingMode = "FIXED"; g.counterAxisSizingMode = "FIXED";
  const names = ["Trà sen vàng", "Phin sữa đá", "Bạc xỉu", "Freeze trà xanh", "Trà thạch đào", "Cold brew"];
  names.forEach((t, i) => { const c = H.frame("Card " + (i + 1) + sfx, {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 12, layout: "VERTICAL", gap: 8, pad: 12}); g.appendChild(c);
    c.layoutSizingHorizontal = "FIXED"; c.layoutSizingVertical = "FIXED"; c.resize(192, 216);
    const im = figma.createRectangle(); im.name = "Image " + (i + 1) + sfx; im.resize(168, 120); im.cornerRadius = 8; im.fills = H.fill("#FDE68A"); c.appendChild(im);
    c.appendChild(H.txt(t, 16, "Semi Bold", "#111827", "Name " + (i + 1) + sfx)); c.appendChild(H.txt("45.000đ", 14, "Regular", "#6B7280", "Price " + (i + 1) + sfx)); });
  return g;
}
const a = grid("Menu/Grid", ""); sec.appendChild(a); a.x = 40; a.y = 100;
H.label(sec, "Kết quả mong đợi: 672px được 3 cột, 880px được 4 cột", 1000, 60, "#047857", 18);
const ok = grid("tmp", " "); sec.appendChild(ok); ok.x = 1000; ok.y = 100;
ok.layoutWrap = "WRAP"; ok.counterAxisSpacing = 16; ok.counterAxisSizingMode = "AUTO";
const ok2 = grid("tmp2", "  "); sec.appendChild(ok2); ok2.layoutWrap = "WRAP"; ok2.counterAxisSpacing = 16; ok2.counterAxisSizingMode = "AUTO"; ok2.resize(880, ok2.height); ok2.counterAxisSizingMode = "AUTO";
ok2.x = 1000; ok2.y = 100 + ok.height + 24;
const r = [ok.height, ok2.height]; await H.snap(ok, "Ket qua mong doi 672"); await H.snap(ok2, "Ket qua mong doi 880");
const im2 = H.find("Ket qua mong doi 880"); im2.rescale(0.8);
return r;
"""

if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    bt.focus("BT09", 0.55)
    bt.select("Menu/Grid")
    if mode == "probe":
        wr = bt.panel_box("Wrap"); bt.click_box(wr)
        print(bt.node("Menu/Grid", ["layoutWrap"]))
        print(bt.js('''[...document.querySelectorAll('[aria-label],[data-tooltip]')].filter(d=>{const b=d.getBoundingClientRect();return b.x>1600&&b.width>0&&b.y>300&&b.y<700}).map(d=>(d.getAttribute('aria-label')||'')+'|'+(d.getAttribute('data-tooltip')||'')+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))'''))
        bt.shot("probe.png", crop=None, width=1920); bt.close(); sys.exit()
    bt.key("Escape")
    C1 = (330, 60, 1650, 945)
    bt.shot("hinh1_mot_hang_tran.png", [bt.canvas_box("Menu/Grid")], crop=C1)
    # Bước 1: Wrap
    bt.select("Menu/Grid")
    wr = bt.panel_box("Wrap")
    bt.shot("hinh2_buoc1_bat_wrap.png", [bt.layer_box("Menu/Grid"), wr])
    bt.click_box(wr)
    # Bước 2: khoảng cách hàng 16
    print("gap hàng trước", bt.node("Menu/Grid", ["counterAxisSpacing"]))
    g = bt.type_into("Vertical gap between rows", 16)
    # Bước 3: Hug chiều cao
    bt.open_dropdown("Height"); opt = bt.menu_box("Hug contents")
    bt.shot("hinh3_buoc2_gap_va_hug.png", [opt])
    bt.click_box(opt)
    bt.focus("BT09", 0.55); bt.select("Menu/Grid")
    bt.shot("hinh4_buoc3_ba_cot.png", [bt.canvas_box("Menu/Grid")], crop=C1)
    # Bước 4: 880
    bt.type_into("Width", 880)
    bt.focus("BT09", 0.55); bt.select("Menu/Grid")
    bt.shot("hinh5_buoc4_rong_880.png", [bt.panel_box("Width"), bt.canvas_box("Menu/Grid")])
    print("kiểm", bt.node("Menu/Grid", ["width", "height", "layoutWrap", "counterAxisSpacing", "counterAxisSizingMode"]), bt.node("Card 5", ["x", "y"]))
    bt.build(BUILD)
    bt.close()
