"""S06 bài 1: thẻ gói tập dựng sai Component. Đổi tên component, đổi màu nút trong component chính, thay thẻ bị tách (detach) bằng Instance."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer

PAGE = "IT103 BT S06"
BUILD = r"""
const old = page.children.find(n => n.name === "PROBE"); if (old) old.remove();
const sec = H.section(page, "BT01", 0, 0, 1100, 760);
H.label(sec, "BT01. Component thẻ gói tập và màn hình Danh sách gói (bạn sửa cái này)", 40, 30);
const C = figma.createComponent(); C.name = "Card plan final"; C.fills = H.fill("#FFFFFF"); C.strokes = H.fill("#E5E7EB"); C.strokeWeight = 1; C.cornerRadius = 12;
C.layoutMode = "VERTICAL"; C.itemSpacing = 8; C.paddingLeft = C.paddingRight = C.paddingTop = C.paddingBottom = 16; C.resize(300, 100); C.counterAxisSizingMode = "FIXED"; C.primaryAxisSizingMode = "AUTO";
H.add(C, H.txt("Gói 3 tháng", 18, "Bold", "#111827", "Name"), ["FILL", null]); H.add(C, H.txt("1.350.000đ", 16, "Regular", "#374151", "Price"), ["FILL", null]);
const B = H.frame("Button", {fill: "#FF6B00", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(C, B, ["FILL", "FIXED"]); B.resize(B.width, 48); B.appendChild(H.txt("Đăng ký ngay", 16, "Bold", "#1A1A1E", "Label"));
sec.appendChild(C); C.x = 40; C.y = 120;
H.label(sec, "Component chính", 40, 84, "#6B7280", 14);
const S = H.frame("Screen/Plans", {fill: "#F9FAFB", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 16}); sec.appendChild(S); S.x = 420; S.y = 120;
S.resize(375, 100); S.counterAxisSizingMode = "FIXED"; S.primaryAxisSizingMode = "AUTO";
H.add(S, H.txt("Chọn gói tập", 22, "Bold", "#111827", "Text/Title"));
const data = [["Gói 3 tháng", "1.350.000đ"], ["Gói 6 tháng", "2.400.000đ"], ["Gói 12 tháng", "4.200.000đ"]];
data.forEach(([n, p], i) => { const inst = C.createInstance(); S.appendChild(inst); inst.layoutSizingHorizontal = "FILL"; inst.name = "Card " + (i + 1);
  inst.findOne(x => x.name === "Name").characters = n; inst.findOne(x => x.name === "Price").characters = p;
  if (i === 1) { const f = inst.detachInstance(); f.name = "Card 2"; } });
H.label(sec, "Màn hình Danh sách gói", 420, 84, "#6B7280", 14);
return S.children.map(n => n.name + ":" + n.type);
"""


def hex_box(bt):
    return bt._box("""()=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>(d.getAttribute('aria-label')||'').startsWith('Solid color hex')&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x>1600);
        if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+70),Math.round(b.y+b.height)];}""", None) if False else tuple(bt.js("""(()=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>(d.getAttribute('aria-label')||'').startsWith('Solid color hex')&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x>1600);
        const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+70),Math.round(b.y+b.height)];})()"""))


def nbox(bt, expr):
    return tuple(bt.js("""(e)=>{const x=eval(e);const b=x.absoluteBoundingBox;const v=figma.viewport.bounds;const z=figma.viewport.zoom;const r=document.querySelector('canvas').getBoundingClientRect();
        return [Math.round(r.x+(b.x-v.x)*z),Math.round(r.y+(b.y-v.y)*z),Math.round(r.x+(b.x+b.width-v.x)*z),Math.round(r.y+(b.y+b.height-v.y)*z)];}""", expr))


def edit_canvas(bt, expr, txt):
    """chọn layer chữ (tên trùng) qua API sau khi thu gọn Layers, nhấp thật vào dòng của nó, Enter, gõ."""
    bt.js("figma.currentPage.selection=[]"); bt.key("Escape"); bt.pg.keyboard.press("Alt+l"); bt.pg.wait_for_timeout(300)
    nm = bt.js("(e)=>{const x=eval(e);figma.currentPage.selection=[x];return x.name}", expr); bt.pg.wait_for_timeout(800)
    for _ in range(3):
        click_layer(bt, nm); bt.key("Enter")
        if bt.js("!!document.activeElement && (document.activeElement.isContentEditable || document.activeElement.tagName==='TEXTAREA')"):
            break
        bt.key("Escape")
    else:
        raise RuntimeError("edit_canvas: không vào được chế độ gõ chữ cho " + nm)
    bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(txt); bt.pg.wait_for_timeout(400)
    bt.key("Escape"); bt.key("Escape")

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT01", 0.85)
    CROP = (300, 60, 1640, 945)
    bt.select("Card 1"); bt.key("Escape"); bt.pg.keyboard.press("Alt+l")
    bt.js("figma.currentPage.selection=[H.find('Screen/Plans')]"); bt.pg.wait_for_timeout(800)
    bt.shot("hinh1_component_va_man_hinh.png", [bt.layer_box("Card plan final"), bt.layer_box("Card 2"), bt.canvas_box("Card plan final")])
    # Bước 1: đổi tên
    bt.select("Card plan final"); click_layer(bt, "Card plan final", double=True)
    bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Card/Plan"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
    print("b1", bt.js("H.find('Card/Plan').type"), bt.js("H.find('Screen/Plans').children.map(n=>n.type==='INSTANCE'?n.mainComponent.name:n.type)"))
    bt.select("Card 1")
    bt.shot("hinh2_buoc1_doi_ten.png", [bt.layer_box("Card/Plan"), bt.text_box("Plan", "right")])
    # Bước 2: đổi màu nút trong component chính
    bt.js("figma.currentPage.selection=[H.find('Card/Plan').findOne(n=>n.name==='Button')]"); bt.pg.wait_for_timeout(800)
    hb = hex_box(bt); bt.click_box(hb); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("00B86B"); bt.pg.wait_for_timeout(300)
    lb = tuple(bt.js("""(()=>{const es=[...document.querySelectorAll('div,span')].filter(d=>{const b=d.getBoundingClientRect();return b.x<300&&b.y>250&&b.y<940&&b.width>0&&d.children.length===0&&d.textContent==='Button'});const b=es[es.length-1].getBoundingClientRect();return [66,Math.round(b.y-6),296,Math.round(b.y+b.height+6)];})()"""))
    bt.shot("hinh3_buoc2_doi_mau.png", [lb, hb])
    bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(700)
    bt.focus("BT01", 0.85)
    bt.shot("hinh4_buoc2_the_2_khong_doi.png", [nbox(bt, "H.find('Card 2')")], crop=CROP)
    print("b2", bt.js("H.find('Screen/Plans').children.slice(1).map(n=>n.name+':'+JSON.stringify(n.findOne(x=>x.name==='Button').fills[0].color))"))
    # Bước 3: xóa thẻ 2, nhân bản thẻ 1, sửa chữ
    bt.select("Card 2"); click_layer(bt, "Card 2"); bt.key("Delete")
    bt.select("Card 1"); click_layer(bt, "Card 1"); bt.key("Control+d")
    print("b3 copy", bt.js("H.find('Screen/Plans').children.map(n=>n.name+':'+n.type)"))
    bt.focus("BT01", 0.85)
    edit_canvas(bt, "H.find('Screen/Plans').children[2].findOne(x=>x.name==='Name')", "Gói 6 tháng")
    edit_canvas(bt, "H.find('Screen/Plans').children[2].findOne(x=>x.name==='Price')", "2.400.000đ")
    bt.focus("BT01", 0.85); bt.js("figma.currentPage.selection=[H.find('Screen/Plans').children[2]]"); bt.pg.wait_for_timeout(800)
    bt.shot("hinh5_buoc3_xong.png", [nbox(bt, "H.find('Screen/Plans').children[2]")], crop=CROP)
    print("kiểm", bt.js("H.find('Screen/Plans').children.slice(1).map(n=>n.name+':'+n.type+':'+n.findOne(x=>x.name==='Name').characters+':'+n.findOne(x=>x.name==='Price').characters+':'+n.findOne(x=>x.name==='Button').fills[0].color.g.toFixed(2))"))
    bt.build(BUILD)
    bt.close()
