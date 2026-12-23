"""S06 bài 10: so sánh cấu hình thẻ lớp học. Cách A: Variant Icon x Full (6 biến thể). Cách C: 1 Component, Instance Swap icon + Boolean isFull."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer

PAGE = "IT103 BT S06"
BUILD = r"""
const sec = H.section(page, "BT10", 0, 8020, 1500, 900);
H.label(sec, "BT10. Thẻ lớp học dựng theo hai cách (bạn so sánh)", 40, 30);
const icons = {};
[["Yoga", "#A855F7"], ["Boxing", "#DC2626"], ["Cardio", "#2563EB"]].forEach(([n, c], i) => { const ic = figma.createComponent(); ic.name = "Icon/" + n; ic.resize(24, 24); ic.cornerRadius = 12; ic.fills = H.fill(c);
  sec.appendChild(ic); ic.x = 1260 + i * 60; ic.y = 140; icons[n] = ic; });
H.label(sec, "Biểu tượng bộ môn", 1260, 104, "#6B7280", 14);
function body(c, sport, full, iconComp) { c.fills = H.fill("#FFFFFF"); c.cornerRadius = 12; c.strokes = H.fill("#E5E7EB"); c.strokeWeight = 1; c.layoutMode = "HORIZONTAL"; c.itemSpacing = 12; c.counterAxisAlignItems = "CENTER";
  c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 12; c.resize(260, 48); c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "AUTO";
  const ii = iconComp.createInstance(); ii.name = "Icon"; c.appendChild(ii);
  const t = H.txt("Lớp " + sport + " 18:00", 15, "Semi Bold", "#111827", "Text/Class"); c.appendChild(t); t.layoutGrow = 1;
  const b = H.frame("Badge/Full", {fill: "#FEE2E2", radius: 999, layout: "HORIZONTAL", pad: [2, 8, 2, 8]}); b.primaryAxisSizingMode = "AUTO"; b.counterAxisSizingMode = "AUTO"; b.appendChild(H.txt("Đầy chỗ", 12, "Semi Bold", "#B91C1C", "Text full")); c.appendChild(b); b.visible = full;
  return [ii, b]; }
const vs = [];
for (const sp of ["Yoga", "Boxing", "Cardio"]) for (const f of [false, true]) { const c = figma.createComponent(); c.name = "Icon=" + sp + ", Full=" + (f ? "Yes" : "No"); body(c, sp, f, icons[sp]); sec.appendChild(c); vs.push(c); }
const setA = figma.combineAsVariants(vs, sec); setA.name = "Card/ClassA"; setA.x = 40; setA.y = 120;
setA.layoutMode = "HORIZONTAL"; setA.layoutWrap = "WRAP"; setA.itemSpacing = 16; setA.counterAxisSpacing = 16; setA.paddingLeft = setA.paddingRight = setA.paddingTop = setA.paddingBottom = 20; setA.resize(600, 100); setA.primaryAxisSizingMode = "FIXED"; setA.counterAxisSizingMode = "AUTO";
setA.strokes = H.fill("#9747FF"); setA.dashPattern = [6, 4];
H.label(sec, "Cách A: Icon và Full đều là Variant", 40, 84, "#6B7280", 14);
const C = figma.createComponent(); C.name = "Card/ClassC"; const [ii, bb] = body(C, "Yoga", false, icons["Yoga"]); sec.appendChild(C); C.x = 720; C.y = 140;
C.findOne(n => n.name === "Text/Class").characters = "Lớp 18:00";
const kI = C.addComponentProperty("icon", "INSTANCE_SWAP", icons["Yoga"].id, {preferredValues: Object.values(icons).map(x => ({type: "COMPONENT", key: x.key}))});
ii.componentPropertyReferences = {mainComponent: kI};
const kF = C.addComponentProperty("isFull", "BOOLEAN", false); bb.componentPropertyReferences = {visible: kF};
H.label(sec, "Cách C: 1 Component, icon là Instance Swap, isFull là Boolean", 720, 84, "#6B7280", 14);
H.label(sec, "Màn hình Lịch lớp (dùng cách C)", 720, 260, "#6B7280", 14);
const S = H.frame("Screen/ClassSchedule", {fill: "#F3F4F6", layout: "VERTICAL", gap: 12, pad: 16}); sec.appendChild(S); S.x = 720; S.y = 296; S.primaryAxisSizingMode = "AUTO"; S.counterAxisSizingMode = "AUTO";
["Class 1", "Class 2"].forEach(n => { const i = C.createInstance(); i.name = n; S.appendChild(i); });
return [setA.children.length, Object.keys(C.componentPropertyDefinitions)];
"""


def dump(bt, x0=1600, y0=60, y1=400):
    return bt.js(f'''[...document.querySelectorAll('[aria-label],button,input,[role=switch],[role=combobox]')].filter(d=>{{const b=d.getBoundingClientRect();return b.x>{x0}&&b.width>0&&b.y>{y0}&&b.y<{y1}}}).map(d=>d.tagName+'|'+(d.getAttribute('aria-label')||'')+'|'+(d.value||d.textContent.trim().slice(0,22))+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))''')


if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT10", 0.8)
    if mode == "probe":
        bt.select("Class 2"); click_layer(bt, "Class 2"); print("INST", dump(bt)); bt.shot("p10.png", crop=None, width=1920)
        bt.close(); sys.exit()
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_hai_cach.png", [bt.canvas_box("Card/ClassA"), bt.canvas_box("Card/ClassC")], crop=CROP)
    # Bước 1: xem cách A
    bt.select("Card/ClassA"); click_layer(bt, "Card/ClassA")
    pa = bt.text_box("Properties", "right"); pa = (pa[0], pa[1], 1912, pa[3] + 60)
    bt.shot("hinh2_buoc1_cach_a.png", [bt.layer_box("Card/ClassA"), pa])
    # Bước 2: xem cách C
    bt.select("Card/ClassC"); click_layer(bt, "Card/ClassC")
    pc = bt.text_box("Properties", "right"); pc = (pc[0], pc[1], 1912, pc[3] + 60)
    bt.shot("hinh3_buoc2_cach_c.png", [bt.layer_box("Card/ClassC"), pc])
    # Bước 3: trên Instance Class 2: icon Boxing, isFull bật
    bt.select("Class 2"); click_layer(bt, "Class 2")
    yb = bt._box("""(t)=>{const e=[...document.querySelectorAll('button')].find(d=>d.textContent.trim()===t&&d.getBoundingClientRect().x>1600&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+b.width),Math.round(b.y+b.height)];}""", "Yoga")
    bt.click_box(yb); bt.pg.wait_for_timeout(1200)
    print("menu", bt.js("""[...document.querySelectorAll('[role=option],[role=menuitem],div,span')].filter(d=>d.children.length===0&&/Boxing|Cardio/.test(d.textContent)&&d.getBoundingClientRect().width>0).map(d=>(d.getAttribute('role')||d.tagName)+'|'+d.textContent.trim()+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))"""))
    bx = bt._box("""(t)=>{const es=[...document.querySelectorAll('div,span')].filter(d=>d.children.length===0&&d.textContent.trim()===t&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x>1600);if(!es.length)return null;const b=es[0].getBoundingClientRect();return [Math.round(b.x)-30,Math.round(b.y)-8,Math.round(b.x+b.width)+60,Math.round(b.y+b.height)+8];}""", "Icon/Boxing")
    bt.shot("hinh4_buoc3_doi_icon.png", [bt.layer_box("Class 2"), yb, bx])
    bt.click_box(bx); bt.pg.wait_for_timeout(900); bt.key("Escape")
    bt.select("Class 2"); click_layer(bt, "Class 2")
    sw = bt._box("""()=>{const es=[...document.querySelectorAll('input')].filter(d=>{const b=d.getBoundingClientRect();return b.x>1700&&b.x<1850&&b.y>160&&b.y<220&&b.width>0});if(!es.length)return null;const b=es[0].getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+Math.max(b.width,28)),Math.round(b.y+Math.max(b.height,16))];}""", None) if False else tuple(bt.js("""(()=>{const es=[...document.querySelectorAll('input')].filter(d=>{const b=d.getBoundingClientRect();return b.x>1700&&b.x<1850&&b.y>160&&b.y<220&&b.width>0});const b=es[0].getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+Math.max(b.width,28)),Math.round(b.y+Math.max(b.height,16))];})()"""))
    bt.click_box(sw); bt.pg.wait_for_timeout(900)
    bt.shot("hinh5_buoc3_bat_isfull.png", [bt.layer_box("Class 2"), sw, bt.canvas_box("Class 2")])
    print("kiểm", bt.js("JSON.stringify(H.find('Class 2').componentProperties)"), bt.js("H.find('Class 2').findOne(n=>n.name==='Icon').mainComponent.name"), bt.js("H.find('Class 2').findOne(n=>n.name==='Badge/Full').visible"))
    bt.build(BUILD)
    bt.close()
