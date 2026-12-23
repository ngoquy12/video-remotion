"""Dò giao diện Figma cho S06: Component properties, Prototype tab, Variables."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT

BUILD = r"""
const sec = H.section(page, "PROBE", 0, -1200, 1400, 900);
const c = figma.createComponent(); c.name = "Card/Probe"; c.fills = H.fill("#FFFFFF"); c.layoutMode = "VERTICAL"; c.paddingLeft = c.paddingRight = c.paddingTop = c.paddingBottom = 16; c.itemSpacing = 8;
c.appendChild(H.txt("Gói 3 tháng", 18, "Bold", "#111827", "Name")); const b = H.frame("Badge", {fill: "#FDE68A", layout: "HORIZONTAL", pad: 4}); b.appendChild(H.txt("Tặng 2 tháng", 12, "Semi Bold", "#92400E", "BadgeText")); c.appendChild(b);
c.primaryAxisSizingMode = "AUTO"; c.counterAxisSizingMode = "AUTO"; sec.appendChild(c); c.x = 40; c.y = 80;
const i = c.createInstance(); sec.appendChild(i); i.x = 300; i.y = 80; i.name = "Inst";
const f1 = H.frame("Screen A", {fill: "#F3F4F6"}); f1.resize(375, 600); sec.appendChild(f1); f1.x = 500; f1.y = 80;
const btn = H.frame("Button/Go", {fill: "#2563EB", layout: "HORIZONTAL", pad: 12}); btn.appendChild(H.txt("Go", 14, "Bold", "#FFFFFF", "t")); f1.appendChild(btn); btn.x = 20; btn.y = 20;
const f2 = H.frame("Screen B", {fill: "#E0E7FF"}); f2.resize(375, 600); sec.appendChild(f2); f2.x = 950; f2.y = 80;
const ov = H.frame("Modal/Confirm", {fill: "#FFFFFF"}); ov.resize(300, 200); sec.appendChild(ov); ov.x = 500; ov.y = 720;
await btn.setReactionsAsync([{trigger: {type: "ON_CLICK"}, actions: [{type: "NODE", destinationId: ov.id, navigation: "OVERLAY", transition: {type: "DISSOLVE", easing: {type: "EASE_OUT"}, duration: 0.2}, overlayRelativePosition: undefined, resetVideoPosition: false}]}]);
ov.overlayPositionType = "CENTER"; ov.overlayBackgroundInteraction = "CLOSE_ON_CLICK_OUTSIDE"; ov.overlayBackground = {type: "SOLID_COLOR", color: {r: 0, g: 0, b: 0, a: 0.4}};
return "ok";
"""

if __name__ == "__main__":
    out = sys.argv[1]; mode = sys.argv[2]
    bt = BT(out, "IT103 BT S06")
    print(bt.build(BUILD))
    bt.focus("PROBE", 0.7)
    def dump(y0=60, y1=940, x0=1600):
        return bt.js(f'''[...document.querySelectorAll('[aria-label],[data-tooltip],button')].filter(d=>{{const b=d.getBoundingClientRect();return b.x>{x0}&&b.width>0&&b.y>{y0}&&b.y<{y1}}}).map(d=>(d.getAttribute('aria-label')||'')+'|'+(d.getAttribute('data-tooltip')||'')+'|'+d.textContent.trim().slice(0,20)+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))''')
    if mode == "comp":
        bt.select("Card/Probe"); print(dump()); bt.shot("comp.png", crop=None, width=1920)
    if mode == "proto":
        bt.select("Button/Go"); t = bt.text_box("Prototype", "right"); bt.click_box(t); bt.pg.wait_for_timeout(1000)
        print(dump()); bt.shot("proto.png", crop=None, width=1920)
    if mode == "proto2":
        bt.select("Button/Go"); t = bt.text_box("Prototype", "right"); bt.click_box(t); bt.pg.wait_for_timeout(1000)
        print(dump()); r = bt.text_box("Modal/Confirm", "right"); bt.click_box(r); bt.pg.wait_for_timeout(1200)
        print(dump(x0=1100)); bt.shot("proto2.png", crop=None, width=1920)
        bt.key("Escape"); d = bt.text_box("Design", "right"); bt.click_box(d)
    if mode == "vars":
        bt.select("Screen A"); bt.key("Escape")
        bt.pg.mouse.click(28, 315); bt.pg.wait_for_timeout(1500)
        print(dump(x0=0)); bt.shot("vars.png", crop=None, width=1920)
    bt.close()
