"""S06 bài 13: bộ thành phần Check-in: Atom Button -> Molecule Card/PlanMini -> Organism Panel/CheckIn. Gán token, tạo Component, dán Instance, sửa chữ."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer

PAGE = "IT103 BT S06"
BUILD = r"""
for (const col of await figma.variables.getLocalVariableCollectionsAsync()) if (col.name.startsWith("BT13")) col.remove();
const sec = H.section(page, "BT13", 0, 11060, 1500, 760);
H.label(sec, "BT13. Bộ thành phần cho màn hình Check-in (bạn hoàn thiện)", 40, 30);
const T = figma.variables.createVariableCollection("BT13 Tokens"); T.renameMode(T.modes[0].modeId, "Value");
const vb = figma.variables.createVariable("color/brand/primary", T, "COLOR"); vb.setValueForMode(T.modes[0].modeId, H.C("#FF6B00"));
const vc = figma.variables.createVariable("color/surface/card", T, "COLOR"); vc.setValueForMode(T.modes[0].modeId, H.C("#FFFFFF"));
const B = figma.createComponent(); B.name = "Button/Choose"; B.cornerRadius = 8; B.layoutMode = "HORIZONTAL"; B.primaryAxisAlignItems = "CENTER"; B.counterAxisAlignItems = "CENTER"; B.paddingLeft = B.paddingRight = 24;
B.resize(180, 48); B.primaryAxisSizingMode = "FIXED"; B.counterAxisSizingMode = "FIXED"; B.fills = [figma.variables.setBoundVariableForPaint(H.fill("#FF6B00")[0], "color", vb)];
B.appendChild(H.txt("Chọn gói", 16, "Bold", "#1A1A1E", "Label")); sec.appendChild(B); B.x = 40; B.y = 120;
H.label(sec, "Atom: Button/Choose (Component)", 40, 84, "#6B7280", 14);
const C = H.frame("Card/PlanMini", {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 12, layout: "VERTICAL", gap: 8, pad: 16}); C.resize(212, 100); C.counterAxisSizingMode = "FIXED"; C.primaryAxisSizingMode = "AUTO";
H.add(C, H.txt("Gói 3 tháng", 18, "Bold", "#111827", "Text/Name"), ["FILL", null]); H.add(C, H.txt("1.350.000đ", 16, "Regular", "#374151", "Text/Price"), ["FILL", null]);
const bi = B.createInstance(); H.add(C, bi, ["FILL", "FIXED"]); sec.appendChild(C); C.x = 40; C.y = 240;
H.label(sec, "Molecule: Card/PlanMini (đang là Frame thường)", 40, 204, "#6B7280", 14);
const P = H.frame("Panel/CheckIn", {fill: "#F3F4F6", stroke: "#D1D5DB", radius: 16, layout: "VERTICAL", gap: 16, pad: 24}); P.primaryAxisSizingMode = "AUTO"; P.counterAxisSizingMode = "AUTO"; sec.appendChild(P); P.x = 360; P.y = 120;
H.add(P, H.txt("Check-in: Nguyễn Minh An", 22, "Bold", "#111827", "Text/Member"));
H.add(P, H.txt("Thẻ hết hạn từ 20/11. Chọn gói để gia hạn.", 15, "Regular", "#B91C1C", "Text/Status"));
const R = H.frame("Row/Plans", {layout: "HORIZONTAL", gap: 16}); R.resize(700, 10); P.appendChild(R); R.primaryAxisSizingMode = "FIXED"; R.counterAxisSizingMode = "AUTO"; R.layoutSizingVertical = "HUG";
H.label(sec, "Organism: Panel/CheckIn (Row/Plans đang trống)", 360, 84, "#6B7280", 14);
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT13", 0.8)
    if mode == "probe":
        bt.select("Card/PlanMini"); click_layer(bt, "Card/PlanMini"); bt.key("Control+Alt+k")
        print("type", bt.js("H.find('Card/PlanMini').type"))
        bt.key("Control+c"); bt.select("Row/Plans"); click_layer(bt, "Row/Plans"); bt.key("Control+v"); bt.pg.wait_for_timeout(800)
        print("row", bt.js("H.find('Row/Plans').children.map(n=>n.name+':'+n.type)"), bt.js("figma.currentPage.findAll(n=>n.name==='Card/PlanMini').map(n=>n.type+'/'+n.parent.name)"))
        bt.build(BUILD); bt.close(); sys.exit()
    from s06_b01 import edit_canvas
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_bo_thanh_phan.png", [bt.canvas_box("Button/Choose"), bt.canvas_box("Card/PlanMini"), bt.canvas_box("Panel/CheckIn")], crop=CROP)
    # Bước 1: token nền thẻ
    bt.select("Card/PlanMini"); click_layer(bt, "Card/PlanMini")
    fb = bt.panel_box("Fill, Apply styles and variables"); bt.pg.mouse.click(fb[0] + 8, fb[1] + 8); bt.pg.wait_for_timeout(1200)
    srch = bt.js("""(()=>{const e=[...document.querySelectorAll('input[placeholder=Search]')].find(d=>d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [b.x+20,b.y+b.height/2]})()""")
    bt.pg.mouse.click(*srch); bt.pg.keyboard.type("card"); bt.pg.wait_for_timeout(1000)
    it = bt._box("""(t)=>{const es=[...document.querySelectorAll('div,span')].filter(d=>d.children.length===0&&d.textContent.trim()===t&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x>1300);if(!es.length)return null;const b=es[0].getBoundingClientRect();return [Math.round(b.x)-30,Math.round(b.y)-6,Math.round(b.x)+200,Math.round(b.y+b.height)+6];}""", "card")
    bt.shot("hinh2_buoc1_token_nen.png", [bt.layer_box("Card/PlanMini"), fb, it])
    bt.click_box(it); bt.pg.wait_for_timeout(800); bt.key("Escape")
    # Bước 2: tạo Component
    bt.select("Card/PlanMini"); click_layer(bt, "Card/PlanMini"); bt.key("Control+Alt+k")
    bt.shot("hinh3_buoc2_tao_component.png", [bt.layer_box("Card/PlanMini"), bt.canvas_box("Card/PlanMini")])
    # Bước 3: dán 3 Instance
    bt.key("Control+c")
    for _ in range(3):
        bt.select("Row/Plans"); click_layer(bt, "Row/Plans"); bt.key("Control+v"); bt.pg.wait_for_timeout(500)
    print("row", bt.js("H.find('Row/Plans').children.map(n=>n.name+':'+n.type+':'+n.parent.name)"))
    bt.focus("BT13", 0.8)
    bt.shot("hinh4_buoc3_dan_3_the.png", [bt.canvas_box("Row/Plans")], crop=CROP)
    # Bước 4: sửa chữ thẻ 2, 3
    R = "H.find('Row/Plans')"
    for i, (n, p) in [(1, ("Gói 6 tháng", "2.400.000đ")), (2, ("Gói 12 tháng", "4.200.000đ"))]:
        edit_canvas(bt, R + f".children[{i}].findOne(x=>x.name==='Text/Name')", n)
        edit_canvas(bt, R + f".children[{i}].findOne(x=>x.name==='Text/Price')", p)
    # Bước 5: Organism thành Component
    bt.select("Panel/CheckIn"); click_layer(bt, "Panel/CheckIn"); bt.key("Control+Alt+k")
    bt.focus("BT13", 0.8); bt.select("Panel/CheckIn")
    bt.shot("hinh5_buoc5_ket_qua.png", [bt.layer_box("Panel/CheckIn"), bt.canvas_box("Panel/CheckIn")])
    print("kiểm", bt.js("[H.find('Card/PlanMini').type, H.find('Panel/CheckIn').type]"), bt.js(R + ".children.map(n=>n.type+':'+n.findOne(x=>x.name==='Text/Name').characters+':'+n.findOne(x=>x.name==='Text/Price').characters)"),
          bt.js("(async()=>{const f=H.find('Card/PlanMini').fills[0];const id=f.boundVariables&&f.boundVariables.color&&f.boundVariables.color.id;return id?(await figma.variables.getVariableByIdAsync(id)).name:'none'})()"))
    bt.build(BUILD)
    bt.close()
