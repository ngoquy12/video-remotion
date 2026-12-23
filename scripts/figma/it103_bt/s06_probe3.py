import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT
BUILD = r"""
const sec = H.section(page, "PROBE", 0, -1200, 900, 500);
const c = figma.createComponent(); c.name = "Button/Probe"; c.fills = H.fill("#FF6B00"); c.layoutMode = "HORIZONTAL"; c.paddingLeft = c.paddingRight = 24; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER";
c.resize(200, 48); c.primaryAxisSizingMode = "AUTO"; c.counterAxisSizingMode = "FIXED"; c.appendChild(H.txt("Đăng ký", 16, "Bold", "#1A1A1E", "LabelP")); sec.appendChild(c); c.x = 40; c.y = 80;
const i = c.createInstance(); sec.appendChild(i); i.x = 40; i.y = 200; i.name = "InstP";
return "ok";
"""
bt = BT(sys.argv[1], "IT103 BT S06"); print(bt.build(BUILD)); bt.focus("PROBE", 1.0)
bt.js("figma.currentPage.selection=[H.find('LabelP')]"); bt.pg.wait_for_timeout(900)
print(bt.js('''[...document.querySelectorAll('[aria-label],[data-tooltip]')].filter(d=>{const b=d.getBoundingClientRect();return b.x>1600&&b.width>0}).map(d=>(d.getAttribute('aria-label')||'')+'|'+(d.getAttribute('data-tooltip')||'')+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))'''))
bt.pg.mouse.click(1888+8, 151+8); bt.pg.wait_for_timeout(1200)
print(bt.js('''[...document.querySelectorAll('[aria-label],[data-tooltip],button,input,[role=option],[role=menuitem]')].filter(d=>{const b=d.getBoundingClientRect();return b.x>1200&&b.width>0&&b.y<500}).map(d=>d.tagName+'|'+(d.getAttribute('aria-label')||'')+'|'+(d.getAttribute('placeholder')||'')+'|'+d.textContent.trim().slice(0,24)+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))'''))
bt.pg.mouse.click(1876+8, 225+8); bt.pg.wait_for_timeout(1200)
print("SAU+", bt.js('''[...document.querySelectorAll('[aria-label],button,input,[role=option],[role=menuitem],[role=dialog]')].filter(d=>{const b=d.getBoundingClientRect();return b.x>1200&&b.width>0&&b.y>140&&b.y<600}).map(d=>d.tagName+'|'+(d.getAttribute('aria-label')||'')+'|'+(d.getAttribute('placeholder')||'')+'|'+d.textContent.trim().slice(0,24)+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))'''))
bt.shot("p3.png", crop=None, width=1920)
bt.close()
