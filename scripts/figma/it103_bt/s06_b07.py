"""S06 bài 7: Component set Button/Action: thêm Variant Pressed, gán token màu nền, chữ trắng, sửa giá trị token cho đạt tương phản."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer

PAGE = "IT103 BT S06"
BUILD = r"""
for (const col of await figma.variables.getLocalVariableCollectionsAsync()) if (col.name.startsWith("BT07")) col.remove();
const sec = H.section(page, "BT07", 0, 5400, 1000, 560);
H.label(sec, "BT07. Component set Button/CTA mới có State=Default (bạn thêm Pressed)", 40, 30);
const col = figma.variables.createVariableCollection("BT07 Light"); col.renameMode(col.modes[0].modeId, "Value");
const vd = figma.variables.createVariable("color/button/default", col, "COLOR"); vd.setValueForMode(col.modes[0].modeId, H.C("#FF6B00"));
const vp = figma.variables.createVariable("color/button/pressed", col, "COLOR"); vp.setValueForMode(col.modes[0].modeId, H.C("#CC5500"));
const c = figma.createComponent(); c.name = "State=Default"; c.cornerRadius = 8; c.layoutMode = "HORIZONTAL"; c.paddingLeft = c.paddingRight = 24; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER";
c.resize(180, 48); c.primaryAxisSizingMode = "AUTO"; c.counterAxisSizingMode = "FIXED";
c.fills = [figma.variables.setBoundVariableForPaint(H.fill("#FF6B00")[0], "color", vd)];
c.appendChild(H.txt("Đăng ký ngay", 16, "Bold", "#1A1A1E", "Label"));
sec.appendChild(c); c.x = 60; c.y = 140;
const set = figma.combineAsVariants([c], sec); set.name = "Button/CTA"; set.x = 40; set.y = 100;
set.layoutMode = "VERTICAL"; set.itemSpacing = 24; set.paddingLeft = set.paddingRight = set.paddingTop = set.paddingBottom = 20; set.primaryAxisSizingMode = "AUTO"; set.counterAxisSizingMode = "AUTO";
set.strokes = H.fill("#9747FF"); set.dashPattern = [6, 4];
return [set.name, set.children.map(n => n.name)];
"""


def dump(bt, x0=1600, y0=60, y1=400):
    return bt.js(f'''[...document.querySelectorAll('[aria-label],[data-tooltip],button,input')].filter(d=>{{const b=d.getBoundingClientRect();return b.x>{x0}&&b.width>0&&b.y>{y0}&&b.y<{y1}}}).map(d=>d.tagName+'|'+(d.getAttribute('aria-label')||'')+'|'+(d.getAttribute('data-tooltip')||'')+'|'+(d.value||d.textContent.trim().slice(0,20))+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))''')


if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT07", 1.0)
    if mode == "probe":
        bt.select("Button/CTA"); print("SET", dump(bt))
        av = bt.panel_box("Add variant"); bt.pg.mouse.click(av[0] + 8, av[1] + 8); bt.pg.wait_for_timeout(1200)
        print("after", bt.js("figma.currentPage.selection.map(n=>n.name)"), bt.js("H.find('Button/CTA').children.map(n=>n.name)"))
        print("VAR", dump(bt))
        bt.shot("probe7.png", crop=None, width=1920); bt.build(BUILD); bt.close(); sys.exit()
    CROP = (300, 60, 1640, 945)
    SET = "H.find('Button/CTA')"
    def sel(expr):
        bt.js("figma.currentPage.selection=[]"); bt.key("Escape"); bt.pg.keyboard.press("Alt+l"); bt.pg.wait_for_timeout(300)
        nm = bt.js("(e)=>{const x=eval(e);figma.currentPage.selection=[x];return x.name}", expr); bt.pg.wait_for_timeout(800)
        try:
            click_layer(bt, nm)
        except Exception:
            nm = nm.split("=")[-1]; click_layer(bt, nm)
        return nm
    bt.shot("hinh1_component_set.png", [bt.canvas_box("Button/CTA")], crop=CROP)
    # Bước 1: thêm Variant
    sel(SET); av = bt.panel_box("Add variant"); av = (av[0], av[1], av[0] + 16, av[1] + 16)
    bt.shot("hinh2_buoc1_add_variant.png", [bt.layer_box("Button/CTA"), av])
    bt.pg.mouse.click(av[0] + 8, av[1] + 8); bt.pg.wait_for_timeout(1200)
    # Bước 2: đổi giá trị State
    vi = bt.panel_box("Edit property value for State")
    bt.pg.mouse.dblclick(vi[0] + 30, (vi[1] + vi[3]) / 2); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Pressed"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(800)
    print("b2", bt.js(SET + ".children.map(n=>n.name)"), bt.js("figma.currentPage.selection.map(n=>n.name)"))
    print("layers", bt.js("""[...document.querySelectorAll('div,span')].filter(d=>{const b=d.getBoundingClientRect();return b.x<300&&b.y>250&&b.width>0&&d.children.length===0&&/Press|State/.test(d.textContent)}).map(d=>d.textContent)"""))
    bt.shot("hinh3_buoc2_ten_pressed.png", [bt.panel_box("Edit property value for State")])
    # Bước 3: gán token pressed cho Fill
    PR = SET + ".children.find(n=>n.name==='State=Pressed')"
    sel(PR)
    fb = bt.panel_box("Fill, Apply styles and variables"); bt.pg.mouse.click(fb[0] + 8, fb[1] + 8); bt.pg.wait_for_timeout(1200)
    srch = bt.js("""(()=>{const e=[...document.querySelectorAll('input[placeholder=Search]')].find(d=>d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [b.x+20,b.y+b.height/2]})()""")
    if srch:
        bt.pg.mouse.click(*srch); bt.pg.keyboard.type("pressed"); bt.pg.wait_for_timeout(1000)
    it = bt._box("""(t)=>{const es=[...document.querySelectorAll('div,span')].filter(d=>d.children.length===0&&d.textContent.trim()===t&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x>1300);if(!es.length)return null;const b=es[0].getBoundingClientRect();return [Math.round(b.x)-30,Math.round(b.y)-6,Math.round(b.x)+200,Math.round(b.y+b.height)+6];}""", "pressed")
    bt.shot("hinh4_buoc3_gan_token.png", [fb, it], crop=(900, 60, 1920, 945), width=1020)
    bt.click_box(it); bt.pg.wait_for_timeout(800); bt.key("Escape")
    print("b3", bt.js("(async()=>{const x=" + PR + ";const id=x.fills[0].boundVariables&&x.fills[0].boundVariables.color&&x.fills[0].boundVariables.color.id;return id?(await figma.variables.getVariableByIdAsync(id)).name:'none'})()"))
    # Bước 4: chữ trắng
    sel(PR + ".findOne(n=>n.name==='Label')")
    hx = tuple(bt.js("""(()=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>(d.getAttribute('aria-label')||'').startsWith('Solid color hex')&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x>1600);const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+70),Math.round(b.y+b.height)];})()"""))
    bt.click_box(hx); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("FFFFFF"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(700)
    bt.shot("hinh5_buoc4_chu_trang.png", [bt.layer_box("Label"), hx])
    # Bước 5: sửa token
    bt.key("Escape"); bt.pg.mouse.click(28, 315); bt.pg.wait_for_timeout(1500)
    lt = tuple(bt.js("""(()=>{const e=[...document.querySelectorAll('div,span')].find(d=>d.children.length===0&&d.textContent.trim()==='BT07 Light'&&d.getBoundingClientRect().x<300&&d.getBoundingClientRect().width>0);const b=e.getBoundingClientRect();return [60,Math.round(b.y)-8,290,Math.round(b.y+b.height)+8];})()"""))
    bt.click_box(lt); bt.pg.wait_for_timeout(1200)
    cells = bt.js("""[...document.querySelectorAll('[aria-label]')].filter(d=>(d.getAttribute('aria-label')||'').startsWith('Solid color hex')&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x<1600).map(d=>{const b=d.getBoundingClientRect();return [d.getAttribute('aria-label'),Math.round(b.x),Math.round(b.y),Math.round(b.height)]})""")
    print("cells", cells)
    c = [x for x in cells if x[0].endswith("CC5500")][0]
    cb = (c[1], c[2] - 4, c[1] + 90, c[2] + c[3] + 4)
    bt.pg.mouse.click(c[1] + 40, c[2] + c[3] / 2); bt.pg.wait_for_timeout(500)
    bt.shot("hinh6_buoc5_sua_token.png", [lt, cb], crop=(0, 0, 1100, 500), width=1100)
    bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("A34400"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
    bt.focus("BT07", 1.0)
    bt.shot("hinh7_ket_qua.png", [bt.canvas_box("Button/CTA")], crop=CROP)
    print("kiểm", bt.js("(async()=>{const s=" + SET + ";const r=[];for(const n of s.children){const f=n.fills[0];const id=f.boundVariables&&f.boundVariables.color&&f.boundVariables.color.id;const v=id?await figma.variables.getVariableByIdAsync(id):null;const val=v?Object.values(v.valuesByMode)[0]:null;const t=n.findOne(x=>x.name==='Label').fills[0].color;r.push(n.name+':'+(v?v.name:'-')+':'+(val?[val.r,val.g,val.b].map(q=>Math.round(q*255).toString(16).padStart(2,'0')).join(''):'')+':text '+[t.r,t.g,t.b].map(q=>Math.round(q*255).toString(16).padStart(2,'0')).join(''))}return r})()"))
    bt.build(BUILD)
    bt.close()
