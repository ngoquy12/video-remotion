"""S06 bài 8: thẻ gói tập Card/PlanPro. Tạo Boolean isHighlighted cho huy hiệu và viền, tắt ở gói 3 và 6 tháng."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer

PAGE = "IT103 BT S06"
BUILD = r"""
const sec = H.section(page, "BT08", 0, 6160, 1300, 640);
H.label(sec, "BT08. Component Card/PlanPro và 3 thẻ gói (bạn thêm thuộc tính isHighlighted)", 40, 30);
const C = figma.createComponent(); C.name = "Card/PlanPro"; C.fills = H.fill("#FFFFFF"); C.cornerRadius = 12; C.layoutMode = "VERTICAL"; C.itemSpacing = 8;
C.paddingLeft = C.paddingRight = C.paddingTop = C.paddingBottom = 16; C.resize(280, 100); C.counterAxisSizingMode = "FIXED"; C.primaryAxisSizingMode = "AUTO";
const bd = H.frame("Badge/Recommend", {fill: "#FF6B00", radius: 999, layout: "HORIZONTAL", pad: [4, 10, 4, 10]}); bd.primaryAxisSizingMode = "AUTO"; bd.counterAxisSizingMode = "AUTO"; C.appendChild(bd);
bd.appendChild(H.txt("Khuyên dùng", 12, "Bold", "#1A1A1E", "Text badge"));
H.add(C, H.txt("Gói 12 tháng", 18, "Bold", "#1A1A1E", "Text/Name"), ["FILL", null]);
H.add(C, H.txt("4.200.000đ", 16, "Semi Bold", "#1A1A1E", "Text/Price"), ["FILL", null]);
H.add(C, H.txt("Tặng 2 tháng, khăn tắm miễn phí", 14, "Regular", "#6B6B73", "Text/Perk"), ["FILL", null]);
const btn = H.frame("Button", {fill: "#FF6B00", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); H.add(C, btn, ["FILL", "FIXED"]); btn.resize(btn.width, 48);
btn.appendChild(H.txt("Đăng ký ngay", 16, "Bold", "#1A1A1E", "Text btn"));
const br = figma.createRectangle(); br.name = "Border/Highlight"; br.fills = []; br.strokes = H.fill("#FF6B00"); br.strokeWeight = 2; br.strokeAlign = "INSIDE"; br.cornerRadius = 12;
C.appendChild(br); br.layoutPositioning = "ABSOLUTE"; br.x = 0; br.y = 0; br.resize(C.width, C.height); br.constraints = {horizontal: "STRETCH", vertical: "STRETCH"};
sec.appendChild(C); C.x = 40; C.y = 120;
H.label(sec, "Component chính", 40, 84, "#6B7280", 14);
H.label(sec, "Màn hình: 3 thẻ gói (chỉ gói 12 tháng được nổi bật)", 380, 84, "#6B7280", 14);
const S = H.frame("Screen/PlanList", {fill: "#F3F4F6", layout: "HORIZONTAL", gap: 16, pad: 16}); sec.appendChild(S); S.x = 380; S.y = 120; S.primaryAxisSizingMode = "AUTO"; S.counterAxisSizingMode = "AUTO";
[["Gói 3 tháng", "1.350.000đ", "Tủ đồ cá nhân"], ["Gói 6 tháng", "2.400.000đ", "Tủ đồ cá nhân"], ["Gói 12 tháng", "4.200.000đ", "Tặng 2 tháng, khăn tắm miễn phí"]].forEach(([n, p, k], i) => {
  const ins = C.createInstance(); ins.name = "Card " + n; S.appendChild(ins);
  ins.findOne(x => x.name === "Text/Name").characters = n; ins.findOne(x => x.name === "Text/Price").characters = p; ins.findOne(x => x.name === "Text/Perk").characters = k; });
return S.children.map(n => n.name);
"""


def dump(bt, x0=1100, y0=60, y1=940):
    return bt.js(f'''[...document.querySelectorAll('[aria-label],[data-tooltip],button,input,[role=switch],[role=checkbox]')].filter(d=>{{const b=d.getBoundingClientRect();return b.x>{x0}&&b.width>0&&b.y>{y0}&&b.y<{y1}}}).map(d=>d.tagName+'|'+(d.getAttribute('role')||'')+'|'+(d.getAttribute('aria-label')||'')+'|'+(d.value||d.textContent.trim().slice(0,22))+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))''')


def sel(bt, expr):
    bt.js("figma.currentPage.selection=[]"); bt.key("Escape"); bt.pg.keyboard.press("Alt+l"); bt.pg.wait_for_timeout(300)
    nm = bt.js("(e)=>{const x=eval(e);figma.currentPage.selection=[x];return x.name}", expr); bt.pg.wait_for_timeout(800)
    click_layer(bt, nm); return nm


if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT08", 0.85)
    if mode == "probe":
        sel(bt, "H.find('Card/PlanPro').findOne(n=>n.name==='Badge/Recommend')")
        print("PANEL", dump(bt, 1600, 60, 700))
        bt.shot("p8.png", crop=None, width=1920)
        bt.close(); sys.exit()
    CROP = (300, 60, 1640, 945)
    COMP = "H.find('Card/PlanPro')"
    bt.shot("hinh1_ba_the_deu_noi_bat.png", [bt.canvas_box("Screen/PlanList")], crop=CROP)
    def vis_icon():
        b = bt.js("""(()=>{const es=[...document.querySelectorAll('[aria-label="Apply variable/property"]')].filter(d=>{const r=d.getBoundingClientRect();return r.width>0&&r.x>1600&&r.y>300});const b=es[0].getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x)+16,Math.round(b.y)+16];})()""")
        return tuple(b)
    # Bước 1: Boolean cho huy hiệu
    sel(bt, COMP + ".findOne(n=>n.name==='Badge/Recommend')")
    vi = vis_icon(); bt.pg.mouse.click(vi[0] + 8, vi[1] + 8); bt.pg.wait_for_timeout(1200)
    nv = bt.panel_box("New variable/property"); nv = (nv[0], nv[1], nv[0] + 16, nv[1] + 16)
    bt.shot("hinh2_buoc1_mo_thuoc_tinh.png", [bt.layer_box("Badge/Recommend"), vi, nv])
    bt.pg.mouse.click(nv[0] + 8, nv[1] + 8); bt.pg.wait_for_timeout(1200)
    bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("isHighlighted"); bt.pg.wait_for_timeout(300)
    nb = tuple(bt.js("""(()=>{const b=document.activeElement.getBoundingClientRect();return [Math.round(b.x)-4,Math.round(b.y)-4,Math.round(b.x+b.width)+4,Math.round(b.y+b.height)+4];})()"""))
    cp = bt.text_box("Create property")
    bt.shot("hinh3_buoc1_dat_ten.png", [nb, cp], crop=(900, 60, 1920, 945), width=1020)
    bt.click_box(cp); bt.pg.wait_for_timeout(1000); bt.key("Escape")
    print("b1", bt.js("JSON.stringify(" + COMP + ".componentPropertyDefinitions)"))
    # Bước 2: gán cho viền
    sel(bt, COMP + ".findOne(n=>n.name==='Border/Highlight')")
    vi = vis_icon(); bt.pg.mouse.click(vi[0] + 8, vi[1] + 8); bt.pg.wait_for_timeout(1200)
    it = bt._box("""(t)=>{const es=[...document.querySelectorAll('div,span')].filter(d=>d.children.length===0&&d.textContent.trim()===t&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x>1300);if(!es.length)return null;const b=es[0].getBoundingClientRect();return [Math.round(b.x)-30,Math.round(b.y)-6,Math.round(b.x)+200,Math.round(b.y+b.height)+6];}""", "isHighlighted")
    bt.shot("hinh4_buoc2_gan_vien.png", [bt.layer_box("Border/Highlight"), vi, it])
    bt.click_box(it); bt.pg.wait_for_timeout(800); bt.key("Escape")
    print("b2", bt.js("JSON.stringify([" + COMP + ".findOne(n=>n.name==='Badge/Recommend').componentPropertyReferences," + COMP + ".findOne(n=>n.name==='Border/Highlight').componentPropertyReferences])"))
    # Bước 3: tắt ở thẻ 3 và 6 tháng
    def toggle_off(n, shot=None):
        sel(bt, "H.find('" + n + "')")
        sw = bt.js("""(()=>{const es=[...document.querySelectorAll('div,span,label')].filter(d=>d.children.length===0&&d.textContent.trim()==='isHighlighted'&&d.getBoundingClientRect().x>1600&&d.getBoundingClientRect().width>0);if(!es.length)return null;const r=es[0].getBoundingClientRect();
            const row=[...document.querySelectorAll('input,[role=switch],[role=checkbox],button')].filter(d=>{const b=d.getBoundingClientRect();return b.width>0&&b.x>r.x+40&&Math.abs((b.y+b.height/2)-(r.y+r.height/2))<14});
            if(!row.length)return [Math.round(r.x),Math.round(r.y),-1,-1];const b=row[0].getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+b.width),Math.round(b.y+b.height)];})()""")
        if not sw or sw[2] < 0:
            print("DUMP", sw, dump(bt, 1600, 60, 300)); bt.shot("probe_sw.png", crop=None, width=1920); raise SystemExit
        sw = tuple(sw); bt.click_box(sw); bt.pg.wait_for_timeout(800)
        if shot:
            bt.shot(shot, [bt.layer_box(n), sw])
    toggle_off("Card Gói 3 tháng", "hinh5_buoc3_tat_noi_bat.png"); toggle_off("Card Gói 6 tháng")
    bt.focus("BT08", 0.85)
    bt.shot("hinh6_ket_qua.png", [bt.canvas_box("Screen/PlanList")], crop=CROP)
    print("kiểm", bt.js("H.find('Screen/PlanList').children.map(n=>n.name+':'+JSON.stringify(n.componentProperties)+':'+n.findOne(x=>x.name==='Badge/Recommend').visible+'/'+n.findOne(x=>x.name==='Border/Highlight').visible)"))
    bt.build(BUILD)
    bt.close()
