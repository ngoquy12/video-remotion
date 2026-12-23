"""S04 bài 6: kéo component từ Assets vào màn hình, sửa chữ Instance, Swap instance."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT06", 0, 5340, 1760, 1000);
H.label(sec, "BT06. Bộ component có sẵn (đừng sửa)", 40, 30);
function comp(name, w, h, fill, text, color, stroke) {
  const c = figma.createComponent(); c.name = name; c.fills = H.fill(fill); if (stroke) { c.strokes = H.fill(stroke); c.strokeWeight = 1; }
  c.cornerRadius = 8; c.layoutMode = "HORIZONTAL"; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER"; c.paddingLeft = c.paddingRight = 12;
  c.resize(w, h); c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "FIXED";
  c.appendChild(H.txt(text, 14, "Semi Bold", color, "Label")); return c;
}
const lib = [
  comp("Badge/Available", 120, 32, "#D1FAE5", "Còn trống", "#065F46"),
  comp("Badge/Full", 120, 32, "#FEE2E2", "Hết chỗ", "#991B1B"),
  comp("Button/Primary", 358, 48, "#B91C1C", "Đặt sân", "#FFFFFF"),
  comp("Button/Secondary", 358, 48, "#FFFFFF", "Xem chi tiết", "#B91C1C", "#B91C1C"),
];
const card = figma.createComponent(); card.name = "Card/Court"; card.fills = H.fill("#FFFFFF"); card.strokes = H.fill("#E5E7EB"); card.strokeWeight = 1; card.cornerRadius = 12;
card.layoutMode = "VERTICAL"; card.itemSpacing = 4; card.paddingTop = card.paddingBottom = card.paddingLeft = card.paddingRight = 16; card.resize(358, 80);
card.primaryAxisSizingMode = "AUTO"; card.counterAxisSizingMode = "FIXED";
card.appendChild(H.txt("Tên sân", 18, "Bold", "#111827", "Name")); card.appendChild(H.txt("Giá mỗi giờ", 14, "Regular", "#6B7280", "Price"));
lib.splice(2, 0, card);
let x = 40; for (const c of lib) { sec.appendChild(c); c.x = x; c.y = 90; x += c.width + 24; }
lib[3].x = 40; lib[3].y = 200; lib[4].x = 422; lib[4].y = 200; lib[2].x = 328; lib[2].y = 90; lib[0].x = 40; lib[1].x = 184;
H.label(sec, "Màn hình bạn ghép (kéo component vào đây)", 40, 290);
const scr = H.frame("Man hinh Dat san", {fill: "#F9FAFB", stroke: "#D1D5DB", layout: "VERTICAL", gap: 16, pad: 16}); sec.appendChild(scr);
scr.resize(390, 600); scr.primaryAxisSizingMode = "FIXED"; scr.x = 40; scr.y = 330;
scr.appendChild(H.txt("Chi tiết sân", 22, "Bold", "#111827", "Header/Title"));
const ci = card.createInstance(); scr.appendChild(ci); ci.name = "Card/Court";
H.label(sec, "(chỗ trống cho bản sao Ctrl + D)", 480, 290, "#9CA3AF", 16);
H.label(sec, "Kết quả mong đợi: Còn trống và Hết chỗ", 920, 290, "#047857", 18);
function mk(nm, badge, btn, name, price, x) { const ok = scr.clone(); ok.name = nm; sec.appendChild(ok); ok.x = x; ok.y = 330;
  const oc = ok.children[1]; oc.findOne(n => n.name === "Name").characters = name; oc.findOne(n => n.name === "Price").characters = price;
  ok.appendChild(badge.createInstance()); ok.appendChild(btn.createInstance()); return ok; }
const k1 = mk("tmp1", lib[0], lib[3], "Sân Hòa Bình", "80.000đ/giờ", 920);
const k2 = mk("tmp2", lib[1], lib[4], "Sân Hòa Bình", "80.000đ/giờ", 1330);
await H.snap(k1, "Ket qua mong doi 1"); await H.snap(k2, "Ket qua mong doi 2");
return lib.map(c => c.name);
"""

if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    bt.focus("BT06", 0.7)
    if mode == "probe":
        bt.pg.mouse.click(28, 80); bt.pg.wait_for_timeout(800); bt.pg.mouse.click(28, 190); bt.pg.wait_for_timeout(1500)
        bt.shot("probe.png", crop=None, width=1920)
        bt.close(); sys.exit()

def nbox(bt, expr):
    """khung màn hình của node tìm bằng biểu thức JS (trả node)."""
    return tuple(bt.js("""(e)=>{const x=eval(e);const b=x.absoluteBoundingBox;const v=figma.viewport.bounds;const z=figma.viewport.zoom;const r=document.querySelector('canvas').getBoundingClientRect();
        return [Math.round(r.x+(b.x-v.x)*z),Math.round(r.y+(b.y-v.y)*z),Math.round(r.x+(b.x+b.width-v.x)*z),Math.round(r.y+(b.y+b.height-v.y)*z)];}""", expr))


SCR = "H.find('Man hinh Dat san')"


def drag(bt, src, dst):
    m = bt.pg.mouse
    m.move(*src); m.down(); bt.pg.wait_for_timeout(300)
    for i in range(1, 21):
        m.move(src[0] + (dst[0] - src[0]) * i / 20, src[1] + (dst[1] - src[1]) * i / 20); bt.pg.wait_for_timeout(30)
    bt.pg.wait_for_timeout(500)


def search_assets(bt, q):
    bt.pg.mouse.click(160, 73); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(q); bt.pg.wait_for_timeout(2000)



def tiles(bt, label):
    return bt.js("""(t)=>[...document.querySelectorAll('div,span')].filter(d=>{const b=d.getBoundingClientRect();return b.x<300&&b.y>90&&b.y<930&&b.width>0&&d.children.length===0&&d.textContent.trim()===t})
        .map(d=>{const b=d.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y)]})""", label)


def drag_comp(bt, query, label, comp, dst, shot=None, extra=()):
    """kéo đúng component (thuộc BT06) từ Assets vào dst. Thử từng ô cùng tên."""
    search_assets(bt, query)
    for tx, ty in tiles(bt, label):
        src = (tx + 46, ty - 50)
        drag(bt, src, dst)
        if shot:
            bt.shot(shot, [(tx - 2, ty - 110, tx + 96, ty - 8)] + list(extra), crop=(0, 0, 1650, 945))
        bt.pg.mouse.up(); bt.pg.wait_for_timeout(1000)
        ok = bt.js("""(c)=>{const k=H.find('Man hinh Dat san').children;const x=k[k.length-1];return x.type==='INSTANCE'&&x.mainComponent.name===c&&x.mainComponent.parent.name==='BT06'}""", comp)
        if ok:
            return True
        bt.key("Control+z")
    raise RuntimeError("không kéo được " + comp)


if mode == "all":
    bt.pg.mouse.click(28, 80); bt.pg.wait_for_timeout(600); bt.pg.mouse.click(28, 190); bt.pg.wait_for_timeout(1200)
    bt.shot("hinh1_mo_assets.png", [(8, 170, 48, 222), (73, 61, 253, 85)], crop=(0, 0, 1650, 945))
    sb = nbox(bt, SCR); d = ((sb[0] + sb[2]) // 2, sb[1] + 160)
    drag_comp(bt, "Badge", "Available", "Badge/Available", d, "hinh2_buoc1_keo_badge.png", [nbox(bt, SCR)])
    sb = nbox(bt, SCR); d = ((sb[0] + sb[2]) // 2, sb[1] + 210)
    drag_comp(bt, "Button", "Primary", "Button/Primary", d, "hinh3_buoc2_keo_nut.png", [nbox(bt, SCR)])
    print("sau kéo", bt.js(SCR + ".children.map(n=>n.type+':'+n.name)"))
    # Bước 3: sửa chữ trong Instance
    bt.key("Escape"); bt.key("Escape")
    def edit(expr, txt):
        b = nbox(bt, expr); c = ((b[0] + b[2]) / 2, (b[1] + b[3]) / 2)
        for _ in range(4):
            bt.pg.mouse.dblclick(*c); bt.pg.wait_for_timeout(700)
            if bt.js("!!document.activeElement && (document.activeElement.isContentEditable || document.activeElement.tagName==='TEXTAREA')"):
                break
        bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type(txt); bt.pg.wait_for_timeout(400)
        return nbox(bt, expr)
    NAME = SCR + ".children[1].findOne(n=>n.name==='Name')"; PRICE = SCR + ".children[1].findOne(n=>n.name==='Price')"
    b = edit(NAME, "Sân Hòa Bình")
    bt.shot("hinh4_buoc3_sua_chu.png", [b], crop=(0, 0, 1650, 945))
    bt.key("Escape"); bt.key("Escape"); bt.key("Escape")
    edit(PRICE, "80.000đ/giờ"); bt.key("Escape"); bt.key("Escape"); bt.key("Escape")
    print("chữ", bt.js(NAME + ".characters"), bt.js(PRICE + ".characters"))
    # Bước 4: nhân bản, swap
    bt.select("Man hinh Dat san"); bt.key("Control+d"); bt.pg.wait_for_timeout(800)
    print("bản sao", bt.js("figma.currentPage.selection.map(n=>[n.name,n.x,n.y,n.parent.name])"))
    bt.js("(()=>{const c=figma.currentPage.selection[0]; c.name='Man hinh Het cho'; })()")
    bt.js("(()=>{const c=H.find('Man hinh Het cho'); figma.currentPage.selection=[c.children[2]];})()"); bt.pg.wait_for_timeout(800)
    sw = bt.text_box("Available", "right")
    bt.click_box(sw); bt.pg.wait_for_timeout(1200)
    full = bt.text_box("Full", "right"); full = (full[0] - 52, full[1] - 16, full[2] + 120, full[3] + 16)
    bt.shot("hinh5_buoc4_swap_badge.png", [nbox(bt, "H.find('Man hinh Het cho').children[2]"), sw, full], crop=(300, 0, 1920, 945))
    bt.click_box(full); bt.key("Escape")
    bt.js("(()=>{const c=H.find('Man hinh Het cho'); figma.currentPage.selection=[c.children[3]];})()"); bt.pg.wait_for_timeout(800)
    sw = bt.text_box("Primary", "right"); bt.click_box(sw); bt.pg.wait_for_timeout(1200)
    sec = bt.text_box("Secondary", "right"); sec = (sec[0] - 52, sec[1] - 16, sec[2] + 100, sec[3] + 16)
    bt.click_box(sec); bt.key("Escape"); bt.key("Escape")
    bt.shot("hinh6_buoc4_xong.png", [nbox(bt, "H.find('Man hinh Het cho')")], crop=(300, 60, 1650, 860))
    print("kiểm", bt.js("['Man hinh Dat san','Man hinh Het cho'].map(n=>H.find(n).children.map(x=>x.type==='INSTANCE'?x.mainComponent.name:x.name))"))
    bt.build(BUILD)
    bt.close()
