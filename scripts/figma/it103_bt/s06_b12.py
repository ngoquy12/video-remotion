"""S06 bài 12: ba cách tổ chức màu thương hiệu: A gõ hex, B gán primitive, C gán semantic (alias). Đổi brand-500 sang xanh lá, sửa tay cách A."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer, name_xy

PAGE = "IT103 BT S06"
BUILD = r"""
for (const col of await figma.variables.getLocalVariableCollectionsAsync()) if (col.name.startsWith("BT12")) col.remove();
const sec = H.section(page, "BT12", 0, 10220, 1500, 640);
H.label(sec, "BT12. Ba màn hình dùng màu thương hiệu theo ba cách", 40, 30);
const P = figma.variables.createVariableCollection("BT12 Primitive"); P.renameMode(P.modes[0].modeId, "Value");
const b500 = figma.variables.createVariable("brand-500", P, "COLOR"); b500.setValueForMode(P.modes[0].modeId, H.C("#FF6B00"));
const b400 = figma.variables.createVariable("brand-400", P, "COLOR"); b400.setValueForMode(P.modes[0].modeId, H.C("#FF8533"));
const S = figma.variables.createVariableCollection("BT12 Semantic"); S.renameMode(S.modes[0].modeId, "Light");
const pr = figma.variables.createVariable("color/brand/primary", S, "COLOR"); pr.setValueForMode(S.modes[0].modeId, figma.variables.createVariableAlias(b500));
function scr(tag, title, x, bind) { const f = H.frame("Screen/" + tag, {fill: "#F9FAFB", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 24}); f.resize(320, 100); f.counterAxisSizingMode = "FIXED"; f.primaryAxisSizingMode = "AUTO";
  sec.appendChild(f); f.x = x; f.y = 120; H.add(f, H.txt(title, 18, "Bold", "#111827", "Text/Title " + tag), ["FILL", null]);
  const bd = H.frame("Badge " + tag, {fill: "#FF6B00", radius: 999, layout: "HORIZONTAL", pad: [4, 12, 4, 12]}); bd.primaryAxisSizingMode = "AUTO"; bd.counterAxisSizingMode = "AUTO"; f.appendChild(bd);
  bd.appendChild(H.txt("Khuyên dùng", 12, "Bold", "#1A1A1E", "Text badge " + tag));
  const b = H.frame("Button " + tag, {fill: "#FF6B00", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(f, b, ["FILL", "FIXED"]); b.resize(b.width, 48);
  b.appendChild(H.txt("Đăng ký ngay", 16, "Bold", "#1A1A1E", "Text btn " + tag));
  if (bind) for (const n of [bd, b]) n.fills = [figma.variables.setBoundVariableForPaint(H.fill("#FF6B00")[0], "color", bind)];
  return f; }
scr("A", "Cách A: gõ mã màu", 40, null); scr("B", "Cách B: gán brand-500", 400, b500); scr("C", "Cách C: gán color/brand/primary", 760, pr);
H.label(sec, "BT12 Semantic: color/brand/primary trỏ tới brand-500", 1120, 120, "#6B7280", 13);
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT12", 0.85)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_ba_cach.png", [bt.canvas_box("Screen/A"), bt.canvas_box("Screen/B"), bt.canvas_box("Screen/C")], crop=CROP)
    # Bước 1: đọc Fill của nút B và C
    bt.select("Button C"); click_layer(bt, "Button C")
    fc = tuple(bt.js("""(()=>{const es=[...document.querySelectorAll('div,span')].filter(d=>d.children.length===0&&d.textContent.trim()==='color/brand/primary'&&d.getBoundingClientRect().x>1600&&d.getBoundingClientRect().width>0).sort((a,b)=>a.getBoundingClientRect().y-b.getBoundingClientRect().y);const b=es[0].getBoundingClientRect();return [Math.round(b.x)-26,Math.round(b.y)-4,Math.round(b.x+b.width)+6,Math.round(b.y+b.height)+4];})()"""))
    bt.shot("hinh2_buoc1_fill_c.png", [bt.layer_box("Button C"), fc])
    # Bước 2: đổi brand-500 trong Variables
    bt.key("Escape"); bt.pg.mouse.click(28, 315); bt.pg.wait_for_timeout(1500)
    pc = tuple(bt.js("""(()=>{const e=[...document.querySelectorAll('div,span')].find(d=>d.children.length===0&&d.textContent.trim()==='BT12 Primitive'&&d.getBoundingClientRect().x<300&&d.getBoundingClientRect().width>0);const b=e.getBoundingClientRect();return [60,Math.round(b.y)-8,290,Math.round(b.y+b.height)+8];})()"""))
    bt.click_box(pc); bt.pg.wait_for_timeout(1200)
    cells = bt.js("""[...document.querySelectorAll('[aria-label]')].filter(d=>(d.getAttribute('aria-label')||'').startsWith('Solid color hex')&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x<1600).map(d=>{const b=d.getBoundingClientRect();return [d.getAttribute('aria-label'),Math.round(b.x),Math.round(b.y),Math.round(b.height)]})""")
    c = [x for x in cells if x[0].endswith("FF6B00")][0]; cb = (c[1], c[2] - 4, c[1] + 90, c[2] + c[3] + 4)
    bt.pg.mouse.click(c[1] + 40, c[2] + c[3] / 2); bt.pg.wait_for_timeout(500)
    bt.shot("hinh3_buoc2_sua_brand500.png", [pc, cb], crop=(0, 0, 1100, 500), width=1100)
    bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("00B86B"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(700)
    bt.focus("BT12", 0.85)
    bt.shot("hinh4_buoc2_a_chua_doi.png", [bt.canvas_box("Screen/A")], crop=CROP)
    # Bước 3: sửa tay cách A (chọn 2 layer)
    bt.select("Badge A"); bt.key("Escape"); click_layer(bt, "Badge A")
    x, y = name_xy(bt, "Button A"); bt.pg.keyboard.down("Shift"); bt.pg.mouse.click(x, y); bt.pg.keyboard.up("Shift"); bt.pg.wait_for_timeout(700)
    print("chọn", bt.js("figma.currentPage.selection.map(n=>n.name)"))
    hx = tuple(bt.js("""(()=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>(d.getAttribute('aria-label')||'').startsWith('Solid color hex')&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x>1600);const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+70),Math.round(b.y+b.height)];})()"""))
    bt.click_box(hx); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("00B86B"); bt.pg.wait_for_timeout(300)
    bt.shot("hinh5_buoc3_sua_tay_a.png", [bt.layer_box("Badge A"), bt.layer_box("Button A"), hx])
    bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(700)
    bt.focus("BT12", 0.85)
    bt.shot("hinh6_ket_qua.png", [bt.canvas_box("BT12")], crop=CROP)
    print("kiểm", bt.js("['A','B','C'].map(t=>['Badge ','Button '].map(p=>{const n=H.find(p+t);const c=n.fills[0].color;return p+t+':'+[c.r,c.g,c.b].map(q=>Math.round(q*255).toString(16).padStart(2,'0')).join('')+(n.fills[0].boundVariables&&n.fills[0].boundVariables.color?'(var)':'')}).join(' '))"))
    bt.build(BUILD)
    bt.close()
