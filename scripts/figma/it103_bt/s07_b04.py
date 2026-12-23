"""S07 bài 4: hai kiến trúc thẻ linh kiện. A: Variant Stock x Layout (6, nhân 3 loại = 18). B: Variant Stock (3) + Text name, price. Dùng B trên danh mục."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer
from s06_proto import set_variant

PAGE = "IT103 BT S07"
BUILD = r"""
const sec = H.section(page, "BT04", 0, 3260, 1700, 900);
H.label(sec, "BT04. Hai kiến trúc Component cho thẻ linh kiện (bạn so sánh và dùng cách B)", 40, 30);
const ST = {InStock: ["Còn hàng", "#DCFCE7", "#166534", true], OutOfStock: ["Hết hàng", "#FEE2E2", "#B91C1C", false], Soon: ["Sắp về 05/12", "#FEF3C7", "#92400E", false]};
function body(c, st, wide) { c.fills = H.fill("#FFFFFF"); c.strokes = H.fill("#E5E7EB"); c.strokeWeight = 1; c.cornerRadius = 12; c.layoutMode = wide ? "HORIZONTAL" : "VERTICAL"; c.itemSpacing = 8;
  c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 12; c.counterAxisAlignItems = wide ? "CENTER" : "MIN"; c.resize(wide ? 340 : 200, 60); c.primaryAxisSizingMode = wide ? "FIXED" : "AUTO"; c.counterAxisSizingMode = wide ? "AUTO" : "FIXED";
  const info = H.frame("Info", {layout: "VERTICAL", gap: 4}); c.appendChild(info); if (wide) info.layoutGrow = 1; else info.layoutAlign = "STRETCH";
  const n = H.txt("Cáp sạc AC Type 2, dài 5m", 14, "Semi Bold", "#111827", "Text/Name"); info.appendChild(n); n.layoutAlign = "STRETCH"; n.textAutoResize = "HEIGHT";
  const p = H.txt("1.450.000đ", 14, "Regular", "#374151", "Text/Price"); info.appendChild(p);
  const [l, f, col, ok] = ST[st]; const bd = H.frame("Badge/Stock", {fill: f, radius: 999, layout: "HORIZONTAL", pad: [2, 8, 2, 8]}); bd.primaryAxisSizingMode = "AUTO"; bd.counterAxisSizingMode = "AUTO"; info.appendChild(bd); bd.appendChild(H.txt(l, 11, "Semi Bold", col, "Text stock"));
  const b = H.frame("Button/Buy", {fill: ok ? "#0F766E" : "#E5E7EB", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER", pad: [0, 12, 0, 12]}); c.appendChild(b); b.resize(96, 40); b.primaryAxisSizingMode = wide ? "FIXED" : "FIXED"; b.counterAxisSizingMode = "FIXED"; if (!wide) b.layoutAlign = "STRETCH";
  b.appendChild(H.txt(ok ? "Mua" : "Tạm khóa", 13, "Bold", ok ? "#FFFFFF" : "#6B7280", "Text buy")); return [n, p]; }
const va = []; for (const st of Object.keys(ST)) for (const w of [false, true]) { const c = figma.createComponent(); c.name = "Stock=" + st + ", Layout=" + (w ? "Wide" : "Compact"); body(c, st, w); sec.appendChild(c); va.push(c); }
const A = figma.combineAsVariants(va, sec); A.name = "Card/PartA"; A.x = 40; A.y = 124; A.layoutMode = "HORIZONTAL"; A.layoutWrap = "WRAP"; A.itemSpacing = 12; A.counterAxisSpacing = 12; A.paddingLeft = A.paddingRight = A.paddingTop = A.paddingBottom = 16; A.resize(600, 100); A.primaryAxisSizingMode = "FIXED"; A.counterAxisSizingMode = "AUTO"; A.strokes = H.fill("#9747FF"); A.dashPattern = [6, 4];
H.label(sec, "Cách A: Stock và Layout đều là Variant (đây mới là loại Cáp)", 40, 70, "#6B7280", 14);
const vb = []; const refs = []; for (const st of Object.keys(ST)) { const c = figma.createComponent(); c.name = "Stock=" + st; refs.push(body(c, st, false)); sec.appendChild(c); vb.push(c); }
const B = figma.combineAsVariants(vb, sec); B.name = "Card/PartB"; B.x = 700; B.y = 124; B.layoutMode = "VERTICAL"; B.itemSpacing = 12; B.paddingLeft = B.paddingRight = B.paddingTop = B.paddingBottom = 16; B.primaryAxisSizingMode = "AUTO"; B.counterAxisSizingMode = "AUTO"; B.strokes = H.fill("#9747FF"); B.dashPattern = [6, 4];
const kN = B.addComponentProperty("name", "TEXT", "Cáp sạc AC Type 2, dài 5m"); const kP = B.addComponentProperty("price", "TEXT", "1.450.000đ");
for (const [n, p] of refs) { n.componentPropertyReferences = {characters: kN}; p.componentPropertyReferences = {characters: kP}; }
H.label(sec, "Cách B: chỉ Stock là Variant; name, price là Text", 700, 70, "#6B7280", 14);
const S = H.frame("Screen/Catalog", {fill: "#F3F4F6", stroke: "#D1D5DB", layout: "VERTICAL", gap: 12, pad: 16}); S.resize(375, 100); S.counterAxisSizingMode = "FIXED"; S.primaryAxisSizingMode = "AUTO"; sec.appendChild(S); S.x = 1000; S.y = 124;
H.add(S, H.txt("Linh kiện trạm sạc", 20, "Bold", "#111827", "Text/Title"), ["FILL", null]);
for (const i of [1, 2, 3, 4]) { const ins = vb[0].createInstance(); ins.name = "Part " + i; H.add(S, ins, ["FILL", null]); }
const S3 = S.children[3], S4 = S.children[4];
S3.setProperties({[kN]: "Bộ chuyển đổi CCS2 sang Type 2", [kP]: "3.200.000đ"}); S4.setProperties({[kN]: "Đầu cắm treo tường 11 kW", [kP]: "4.950.000đ"});
H.label(sec, "Màn hình danh mục (dùng cách B)", 1000, 70, "#6B7280", 14);
return Object.keys(B.componentPropertyDefinitions);
"""


def set_text_prop(bt, layer, cur, new, shot=None):
    bt.select(layer); click_layer(bt, layer)
    box = bt._box("""(v)=>{const es=[...document.querySelectorAll('input,textarea,[contenteditable=true]')].filter(d=>{const b=d.getBoundingClientRect();return b.x>1600&&b.width>40&&b.y<400&&(d.value===v||d.textContent.trim()===v)});if(!es.length)return null;const b=es[0].getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+b.width),Math.round(b.y+b.height)];}""", cur)
    bt.click_box(box, double=True); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(new); bt.pg.wait_for_timeout(300)
    if shot:
        bt.shot(shot, [bt.layer_box(layer), box])
    bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)


if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT04", 0.62)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_hai_kien_truc.png", [bt.canvas_box("Card/PartA"), bt.canvas_box("Card/PartB"), bt.canvas_box("Screen/Catalog")], crop=CROP)
    set_variant(bt, "Part 3", "InStock", "OutOfStock", "hinh2_buoc1_het_hang.png")
    set_variant(bt, "Part 4", "InStock", "Soon")
    set_text_prop(bt, "Part 2", "Cáp sạc AC Type 2, dài 5m", "Cáp sạc AC Type 2, dài 7m", "hinh3_buoc2_ten.png")
    set_text_prop(bt, "Part 2", "1.450.000đ", "1.790.000đ")
    bt.focus("BT04", 0.62)
    bt.shot("hinh4_ket_qua.png", [bt.canvas_box("Screen/Catalog")], crop=CROP)
    print("kiểm", bt.js("H.find('Screen/Catalog').children.slice(1).map(n=>n.name+':'+n.variantProperties.Stock+':'+n.findOne(x=>x.name==='Text/Name').characters+':'+n.findOne(x=>x.name==='Text/Price').characters)"))
    bt.build(BUILD)
    bt.close()
