"""S06 bài 2: bộ Variables Dark chép nguyên giá trị Light nên chữ mờ trên nền tối. Sửa 3 giá trị trong bộ "BT02 Dark"."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT

PAGE = "IT103 BT S06"
TOK = [["color/text/muted", "#6B6B73", "Giá mỗi tháng: 450.000đ", 14, "Regular"],
       ["color/status/success", "#1B7F3B", "Còn hiệu lực", 14, "Semi Bold"],
       ["color/status/alert", "#D32F2F", "Hết hạn sau 3 ngày", 14, "Semi Bold"]]
FIX = {"color/text/muted": "A0A0AB", "color/status/success": "5FD08A", "color/status/alert": "FF6659"}
BUILD = r"""
for (const col of await figma.variables.getLocalVariableCollectionsAsync()) if (col.name.startsWith("BT02") || col.name === "Probe" || col.name.startsWith("Theme")) col.remove();
const sec = H.section(page, "BT02", 0, 960, 900, 520);
H.label(sec, "BT02. Thẻ gói tập ở nền sáng và nền tối (bạn sửa bộ Variables BT02 Dark)", 40, 30);
const TOK = __TOK__;
const cols = {};
for (const nm of ["BT02 Light", "BT02 Dark"]) { const c = figma.variables.createVariableCollection(nm); c.renameMode(c.modes[0].modeId, "Value"); cols[nm] = {c, v: {}};
  for (const [n, h] of TOK) { const v = figma.variables.createVariable(n, c, "COLOR"); v.setValueForMode(c.modes[0].modeId, H.C(h)); cols[nm].v[n] = v; } }
function card(sfx, bg, title, colName, x) {
  const C = H.frame("Card/Plan " + sfx, {fill: bg, radius: 12, layout: "VERTICAL", gap: 8, pad: 20}); C.resize(320, 100); C.counterAxisSizingMode = "FIXED"; C.primaryAxisSizingMode = "AUTO";
  sec.appendChild(C); C.x = x; C.y = 130;
  H.add(C, H.txt("Gói 3 tháng", 20, "Bold", title, "Text/Title " + sfx), ["FILL", null]);
  for (const [n, h, t, s, st] of TOK) { const tx = H.txt(t, s, st, h, "Text " + n.split("/").pop() + " " + sfx); H.add(C, tx, ["FILL", null]);
    tx.fills = [figma.variables.setBoundVariableForPaint(tx.fills[0], "color", cols[colName].v[n])]; }
  return C; }
H.label(sec, "Nền sáng (dùng bộ BT02 Light)", 40, 90, "#6B7280", 14); card("Light", "#FFFFFF", "#1A1A1E", "BT02 Light", 40);
H.label(sec, "Nền tối (dùng bộ BT02 Dark)", 420, 90, "#6B7280", 14); card("Dark", "#24242C", "#F5F5F7", "BT02 Dark", 420);
return Object.keys(cols);
""".replace("__TOK__", repr([t[:5] for t in TOK]).replace("'", '"'))

if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT02", 1.0)
    CROP = (300, 60, 1640, 945)
    bt.shot("hinh1_the_toi_bi_mo.png", [bt.canvas_box("Card/Plan Dark")], crop=CROP)
    # Bước 1: mở Variables, chọn bộ BT02 Dark
    bt.key("Escape"); bt.pg.mouse.click(28, 315); bt.pg.wait_for_timeout(1500)
    dk = tuple(bt.js("""(()=>{const e=[...document.querySelectorAll('div,span')].find(d=>d.children.length===0&&d.textContent.trim()==='BT02 Dark'&&d.getBoundingClientRect().x<300&&d.getBoundingClientRect().width>0);const b=e.getBoundingClientRect();return [60,Math.round(b.y)-8,290,Math.round(b.y+b.height)+8];})()"""))
    bt.click_box(dk); bt.pg.wait_for_timeout(1200)
    bt.shot("hinh2_buoc1_mo_variables.png", [(8, 296, 48, 352), dk], crop=(0, 0, 1100, 500), width=1100)
    # Bước 2: sửa 3 giá trị
    def cell(n):
        return tuple(bt.js("""(i)=>{const es=[...document.querySelectorAll('[aria-label]')].filter(d=>(d.getAttribute('aria-label')||'').startsWith('Solid color hex')&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x<1600);
            const b=es[i].getBoundingClientRect();return [Math.round(b.x),Math.round(b.y)-4,Math.round(b.x+90),Math.round(b.y+b.height)+4];}""", n))
    for i, (n, *_) in enumerate(TOK):
        c = cell(i); bt.pg.mouse.click(c[0] + 40, (c[1] + c[3]) / 2); bt.pg.wait_for_timeout(500)
        if i == 0:
            bt.shot("hinh3_buoc2_sua_gia_tri.png", [cell(0)], crop=(0, 0, 1100, 500), width=1100)
        bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(FIX[n]); bt.pg.wait_for_timeout(300)
        bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(500)
    print("vals", bt.js("""(async()=>{const r=[];for(const c of await figma.variables.getLocalVariableCollectionsAsync()){if(!c.name.startsWith('BT02'))continue;for(const id of c.variableIds){const v=await figma.variables.getVariableByIdAsync(id);const x=v.valuesByMode[c.modes[0].modeId];r.push(c.name+':'+v.name+':'+[x.r,x.g,x.b].map(t=>Math.round(t*255).toString(16).padStart(2,'0')).join(''))}}return r})()"""))
    # Bước 3: quay lại File xem thẻ
    bt.focus("BT02", 1.0)
    bt.shot("hinh5_buoc3_the_toi_ro.png", [bt.canvas_box("Card/Plan Dark")], crop=CROP)
    bt.build(BUILD)
    bt.close()
