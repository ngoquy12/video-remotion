"""S06 bài 5: Smart Animate không ghép được layer. Sửa tên, cấp cha, ẩn->Opacity 0, chép biểu tượng bị xóa."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from btlib import BT
from s04_b04 import click_layer

PAGE = "IT103 BT S06"
BUILD = r"""
const sec = H.section(page, "BT05", 0, 3540, 1000, 560);
H.label(sec, "BT05. Thẻ gói 12 tháng: thu gọn và mở rộng (Smart Animate chưa chạy)", 40, 30);
function frame(name, x, h) { const f = H.frame(name, {fill: "#F9FAFB", stroke: "#D1D5DB"}); f.resize(375, 320); sec.appendChild(f); f.x = x; f.y = 100;
  const c = H.frame("Card/Plan", {fill: "#FFFFFF", stroke: "#E5E7EB", radius: 12}); c.resize(335, h); f.appendChild(c); c.x = 20; c.y = 20;
  const n = H.txt("Gói 12 tháng", 18, "Bold", "#111827", "Text/Name"); c.appendChild(n); n.x = 16; n.y = 16;
  const p = H.txt("4.200.000đ", 16, "Regular", "#374151", "Text/Price"); c.appendChild(p); p.x = 16; p.y = 44;
  return [f, c]; }
function icon() { const r = figma.createEllipse(); r.name = "Icon/Perk"; r.resize(20, 20); r.fills = H.fill("#2563EB"); return r; }
function badge(name, w, op) { const b = H.frame(name, {fill: "#FDE68A", radius: 999, layout: "HORIZONTAL", align: "CENTER", justify: "CENTER"}); b.resize(w, 24);
  b.primaryAxisSizingMode = "FIXED"; b.counterAxisSizingMode = "FIXED"; b.appendChild(H.txt("Tặng 2 tháng", 12, "Semi Bold", "#92400E", "Text badge")); b.opacity = op; return b; }
const [A, ca] = frame("Plan collapsed", 40, 100);
const ia = icon(); ca.appendChild(ia); ia.x = 299; ia.y = 16;
const ba = badge("Badge/Bonus", 80, 1); ca.appendChild(ba); ba.x = 16; ba.y = 70; ba.visible = false;
const [B, cb] = frame("Plan expanded", 480, 140);
const bb = badge("Badge/Bonus Active", 96, 1); cb.appendChild(bb); bb.x = 16; bb.y = 100;
const g = figma.group([bb], cb); g.name = "Group 5";
const nav = {type: "NODE", destinationId: B.id, navigation: "NAVIGATE", transition: {type: "SMART_ANIMATE", easing: {type: "LINEAR"}, duration: 0.3}, preserveScrollPosition: false, resetVideoPosition: false};
await ca.setReactionsAsync([{trigger: {type: "ON_CLICK"}, actions: [nav]}]);
return [A.children[0].children.map(n => n.name), B.children[0].children.map(n => n.name)];
"""


def card(side):
    return f"H.find('Plan {side}').children[0]"


def sel(bt, expr):
    bt.js("figma.currentPage.selection=[]"); bt.key("Escape"); bt.pg.keyboard.press("Alt+l"); bt.pg.wait_for_timeout(300)
    nm = bt.js("(e)=>{const x=eval(e);figma.currentPage.selection=[x];return x.name}", expr); bt.pg.wait_for_timeout(800)
    click_layer(bt, nm); return nm


if __name__ == "__main__":
    out = sys.argv[1]
    bt = BT(out, PAGE)
    print("build", bt.build(BUILD))
    bt.focus("BT05", 1.0)
    CROP = (300, 60, 1640, 945)
    bt.js(f"figma.currentPage.selection=[]"); bt.pg.keyboard.press("Alt+l")
    bt.js("figma.currentPage.selection=[" + card("collapsed") + ".findOne(n=>n.name==='Badge/Bonus')," + card("expanded") + ".findOne(n=>n.name==='Group 5')]"); bt.pg.wait_for_timeout(900)
    bt.shot("hinh1_cay_layer_hai_frame.png", [bt.layer_box("Badge/Bonus"), bt.layer_box("Group 5"), bt.layer_box("Badge/Bonus Active")])
    # Bước 1: gỡ Group 5
    sel(bt, card("expanded") + ".findOne(n=>n.name==='Group 5')"); bt.key("Control+Shift+g")
    # Bước 2: đổi tên
    sel(bt, card("expanded") + ".findOne(n=>n.name==='Badge/Bonus Active')")
    click_layer(bt, "Badge/Bonus Active", double=True); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("Badge/Bonus"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
    sel(bt, card("expanded") + ".findOne(n=>n.name==='Badge/Bonus')")
    bt.shot("hinh2_buoc1_2_go_nhom_doi_ten.png", [bt.layer_box("Badge/Bonus")])
    print("b12", bt.js(card("expanded") + ".children.map(n=>n.name+':'+n.type)"))
    # Bước 3: hiện + opacity 0 ở collapsed
    sel(bt, card("collapsed") + ".findOne(n=>n.name==='Badge/Bonus')"); bt.key("Control+Shift+h")
    op = bt.panel_box("Opacity"); bt.pg.mouse.dblclick(op[0] + 20, (op[1] + op[3]) / 2); bt.pg.keyboard.press("Control+a"); bt.pg.keyboard.type("0"); bt.pg.keyboard.press("Enter"); bt.pg.wait_for_timeout(600)
    bt.shot("hinh3_buoc3_opacity_0.png", [bt.layer_box("Badge/Bonus"), op])
    print("b3", bt.js(card("collapsed") + ".findOne(n=>n.name==='Badge/Bonus')") and bt.js("(()=>{const x=" + card("collapsed") + ".findOne(n=>n.name==='Badge/Bonus');return [x.visible,x.opacity]})()"))
    # Bước 4: chép Icon/Perk sang expanded
    sel(bt, card("collapsed") + ".findOne(n=>n.name==='Icon/Perk')"); bt.key("Control+c")
    sel(bt, card("expanded")); bt.key("Control+v"); bt.pg.wait_for_timeout(600)
    print("b4", bt.js("(()=>{const c=" + card("expanded") + ";return c.children.map(n=>n.name+'@'+Math.round(n.x)+','+Math.round(n.y))})()"))
    bt.focus("BT05", 1.0)
    bt.js("figma.currentPage.selection=[]"); bt.pg.keyboard.press("Alt+l")
    bt.js("figma.currentPage.selection=[" + card("expanded") + ".findOne(n=>n.name==='Icon/Perk')]"); bt.pg.wait_for_timeout(900)
    bt.shot("hinh4_buoc4_chep_icon.png", [bt.layer_box("Icon/Perk"), bt.canvas_box("Plan expanded")])
    print("kiểm", bt.js("['collapsed','expanded'].map(s=>{const c=H.find('Plan '+s).children[0];return s+':'+c.children.map(n=>n.name+'/'+n.parent.name+'/'+n.visible+'/'+n.opacity).join(' | ')})"))
    bt.build(BUILD)
    bt.close()
