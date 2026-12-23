"""S04 bài 12: đổi tên hàng loạt bằng Ctrl+R (Rename layers) cho 12 layer tên mặc định."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "BT12", 0, 10880, 1000, 640);
H.label(sec, "BT12. Hộp chọn món có 12 layer tên mặc định (bạn đổi tên)", 40, 30);
const P = H.frame("Popup/Customize", {fill: "#FFFFFF", stroke: "#D1D5DB", radius: 12, layout: "VERTICAL", gap: 12, pad: 16}); P.counterAxisSizingMode = "AUTO"; P.primaryAxisSizingMode = "AUTO"; P.strokesIncludedInLayout = false;
sec.appendChild(P); P.x = 40; P.y = 90;
function group(nm, title, dir, items, start, w, h) {
  P.appendChild(H.txt(title, 14, "Semi Bold", "#111827", "Label " + nm));
  const g = H.frame(nm, {layout: dir, gap: 8}); P.appendChild(g); g.counterAxisSizingMode = "AUTO"; g.primaryAxisSizingMode = "AUTO";
  items.forEach((t, i) => { const b = H.frame("Frame " + (start + i), {fill: dir === "VERTICAL" ? "#FEF3C7" : "#F3F4F6", stroke: "#E5E7EB", radius: 8, layout: "HORIZONTAL", align: "CENTER", justify: dir === "VERTICAL" ? "MIN" : "CENTER", pad: [0, 12, 0, 12]});
    b.resize(w, h); b.primaryAxisSizingMode = "FIXED"; b.counterAxisSizingMode = "FIXED"; g.appendChild(b); b.appendChild(H.txt(t, 14, "Medium", "#374151", "Text " + (start + i))); });
}
group("Toppings", "Topping", "VERTICAL", ["Trân châu trắng", "Thạch đào", "Kem cheese", "Thạch cà phê", "Hạt sen"], 21, 288, 36);
group("Sizes", "Size", "HORIZONTAL", ["S", "M", "L"], 31, 88, 40);
group("Sugar", "Mức đường", "HORIZONTAL", ["0%", "30%", "50%", "100%"], 41, 64, 40);
return P.height;
"""

if __name__ == "__main__":
    out = sys.argv[1]
    mode = sys.argv[2] if len(sys.argv) > 2 else "all"
    bt = BT(out, "IT103 BT S04")
    print("build", bt.build(BUILD))
    bt.key("Escape"); bt.focus("BT12", 0.9)
    if mode == "probe":
        bt.select("Frame 21"); bt.click_box(bt.layer_box("Frame 21")); bt.key("Control+a"); bt.key("Control+r"); bt.pg.wait_for_timeout(1200)
        print(bt.js("figma.currentPage.selection.map(n=>n.name)"))
        print(bt.js('''[...document.querySelectorAll('input,button,[role=button],label')].filter(d=>{const b=d.getBoundingClientRect();return b.width>0&&b.x>300&&b.x<1600}).map(d=>d.tagName+'|'+(d.getAttribute('aria-label')||'')+'|'+(d.placeholder||'')+'|'+d.textContent.trim().slice(0,30)+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))'''))
        bt.shot("probe.png", crop=None, width=1920); bt.close(); sys.exit()

    def aria(label):
        return bt._box("""(l)=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>d.getAttribute('aria-label')===l&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+b.width),Math.round(b.y+b.height)];}""", label)

    def dialog_box():
        a = aria("Rename to"); return (a[0] - 170, a[1] - 100, a[2] + 20, a[3] + 200)

    def rename(first, base, shot_open=None, shot_dialog=None):
        bt.select(first); bt.click_box(bt.layer_box(first)); bt.key("Control+a")
        if shot_open:
            n = bt.js("figma.currentPage.selection.length")
            bt.shot(shot_open, [bt.layer_box(first), bt.canvas_box(bt.js("figma.currentPage.selection[0].parent.name"))])
        bt.key("Control+r"); bt.pg.wait_for_timeout(800)
        rt = aria("Rename to"); bt.click_box(rt); bt.pg.keyboard.type(base); bt.pg.wait_for_timeout(300)
        num = bt.text_box("Number ↑"); bt.click_box(num); bt.pg.wait_for_timeout(600)
        if shot_dialog:
            a = aria("Rename to"); prev = (a[0] - 150, a[1] - 44, a[0] - 20, a[1] + 110)
            bt.shot(shot_dialog, [aria("Rename to"), num, tuple(prev), bt.text_box("Rename")], crop=None)
        bt.click_box(bt.text_box("Rename")); bt.pg.wait_for_timeout(800)

    rename("Frame 21", "ToppingOption/", "hinh2_buoc1_chon_5_topping.png", "hinh3_buoc1_hop_rename.png")
    print("toppings", bt.js("H.find('Toppings').children.map(n=>n.name)"))
    rename("Frame 31", "SizeOption/")
    rename("Frame 41", "SugarOption/", None, "hinh4_buoc2_sugar.png")
    print("sizes", bt.js("H.find('Sizes').children.map(n=>n.name)"), bt.js("H.find('Sugar').children.map(n=>n.name)"))
    bt.focus("BT12", 0.9); bt.select("Popup/Customize"); bt.key("Alt+l")
    bt.js("figma.currentPage.selection=[H.find('ToppingOption/01'),H.find('SizeOption/01'),H.find('SugarOption/01')]"); bt.pg.wait_for_timeout(800)
    bt.shot("hinh5_buoc3_ket_qua.png", [bt.layer_box("ToppingOption/01"), bt.layer_box("SizeOption/01"), bt.layer_box("SugarOption/01")])
    # Điểm cộng: Ctrl+D topping 05 rồi đổi tên
    bt.select("ToppingOption/05"); bt.key("Control+d")
    print("bonus", bt.js("H.find('Toppings').children.map(n=>n.name)"))
    rename("ToppingOption/01", "ToppingOption/")
    print("bonus2", bt.js("H.find('Toppings').children.map(n=>n.name+':'+n.children[0].characters)"))
    bt.build(BUILD)
    bt.close()
