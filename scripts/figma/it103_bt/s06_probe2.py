import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from btlib import BT
BUILD = r"""
for (const col of await figma.variables.getLocalVariableCollectionsAsync()) if (col.name.startsWith("Theme") || col.name === "Probe") col.remove();
const L = figma.variables.createVariableCollection("Theme Light"); L.renameMode(L.modes[0].modeId, "Value");
const D = figma.variables.createVariableCollection("Theme Dark"); D.renameMode(D.modes[0].modeId, "Value");
for (const [n, h] of [["color/text/muted", "#6B6B73"], ["color/status/success", "#1B7F3B"]]) { for (const c of [L, D]) { const v = figma.variables.createVariable(n, c, "COLOR"); v.setValueForMode(c.modes[0].modeId, H.C(h)); } }
return "ok";
"""
bt = BT(sys.argv[1], "IT103 BT S06"); print(bt.build(BUILD))
bt.focus("BT01", 0.8); bt.key("Escape")
bt.pg.mouse.click(28, 315); bt.pg.wait_for_timeout(1500)
print(bt.js('''[...document.querySelectorAll('[aria-label],[data-tooltip],button,[role=row],[role=gridcell],input')].filter(d=>{const b=d.getBoundingClientRect();return b.width>0&&b.x>40&&b.x<1600}).map(d=>d.tagName+'|'+(d.getAttribute('aria-label')||'')+'|'+(d.getAttribute('data-tooltip')||'')+'|'+d.textContent.trim().slice(0,24)+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y)).slice(0,80)'''))
bt.click_box(bt.text_box("Theme Dark", "left")); bt.pg.wait_for_timeout(1200)
print(bt.js('''[...document.querySelectorAll('[aria-label],[data-tooltip],button,[role=row],[role=gridcell],input')].filter(d=>{const b=d.getBoundingClientRect();return b.width>0&&b.x>290&&b.x<1600}).map(d=>d.tagName+'|'+(d.getAttribute('aria-label')||'')+'|'+(d.getAttribute('role')||'')+'|'+d.textContent.trim().slice(0,24)+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y)).slice(0,60)'''))
bt.shot("vars2.png", crop=None, width=1920)
bt.close()
