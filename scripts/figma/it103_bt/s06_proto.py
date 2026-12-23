"""Hàm dùng chung cho bài Prototype S06: nối tương tác bằng kéo chấm, chọn Action, chỉnh overlay."""
from s06_b04 import proto_tab, design_tab


def dump(bt, x0=1100, y0=60, y1=940):
    return bt.js(f'''[...document.querySelectorAll('[aria-label],[data-tooltip],button,input,[role=option]')].filter(d=>{{const b=d.getBoundingClientRect();return b.x>{x0}&&b.width>0&&b.y>{y0}&&b.y<{y1}}}).map(d=>d.tagName+'|'+(d.getAttribute('aria-label')||'')+'|'+(d.value||d.textContent.trim().slice(0,22))+'@'+Math.round(d.getBoundingClientRect().x)+','+Math.round(d.getBoundingClientRect().y))''')


def dlg_x(bt):
    return bt.js("(()=>{const e=[...document.querySelectorAll('[aria-label=\"Create action\"]')].find(d=>d.getBoundingClientRect().width>0);return e?Math.round(e.getBoundingClientRect().x)-260:1300})()")

def pick(bt, btn_text, option, near_x=None):
    near_x = dlg_x(bt) if near_x is None else near_x
    b = bt._box("""([t,x])=>{let es=[...document.querySelectorAll('button')].filter(d=>d.textContent.trim()===t&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x>x);
        if(!es.length){es=[...document.querySelectorAll('div,span')].filter(d=>d.textContent.trim()===t&&d.getBoundingClientRect().width>0&&d.getBoundingClientRect().x>x).sort((a,c)=>{const p=a.getBoundingClientRect(),q=c.getBoundingClientRect();return q.width*q.height-p.width*p.height});}
        if(!es.length)return null;const b=es[es.length-1].getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+b.width),Math.round(b.y+b.height)];}""", [btn_text, near_x])
    bt.click_box(b); bt.pg.wait_for_timeout(900)
    bt.js("""(t)=>{const e=[...document.querySelectorAll('[role=option]')].find(d=>d.textContent.trim()===t);if(e)e.scrollIntoView({block:'center'});}""", option); bt.pg.wait_for_timeout(500)
    o = bt._box("""(t)=>{const e=[...document.querySelectorAll('[role=option]')].find(d=>d.textContent.trim()===t&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x)+2,Math.round(b.y)+1,Math.round(b.x+b.width)-2,Math.round(b.y+b.height)-1];}""", option)
    return b, o

def add_interaction(bt, sec, layer, action, dest, shot=None, extra=None, drag_shot=None, zoom=0.65):
    bt.focus(sec, zoom); bt.select(layer); proto_tab(bt)
    boxes = []
    if dest:
        src = bt.canvas_box(layer); dst = bt.canvas_box(dest)
        hx, hy = src[2] - 4, (src[1] + src[3]) / 2
        m = bt.pg.mouse; m.move(hx, hy); bt.pg.wait_for_timeout(400); m.down(); bt.pg.wait_for_timeout(200)
        tx, ty = (dst[0] + dst[2]) / 2, (dst[1] + dst[3]) / 2
        for i in range(1, 21):
            m.move(hx + (tx - hx) * i / 20, hy + (ty - hy) * i / 20); bt.pg.wait_for_timeout(25)
        bt.pg.wait_for_timeout(400)
        if drag_shot:
            bt.shot(drag_shot, [(hx - 10, hy - 10, hx + 10, hy + 10), dst], crop=(300, 60, 1640, 945))
        m.up(); bt.pg.wait_for_timeout(1200)
        for _ in range(3):
            if bt.js("!![...document.querySelectorAll('[aria-label=\"Create action\"]')].find(d=>d.getBoundingClientRect().width>0)"):
                break
            bt.key("Escape"); design_tab(bt); bt.select(layer); proto_tab(bt)
            row = tuple(bt.js("""(()=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>/Remove .*interaction/.test(d.getAttribute('aria-label'))&&d.getBoundingClientRect().width>0);const b=e.getBoundingClientRect();return [1696,Math.round(b.y)-2,1880,Math.round(b.y+b.height)+2];})()"""))
            bt.pg.mouse.click(1720, (row[1] + row[3]) / 2); bt.pg.wait_for_timeout(1000)
        if action != "Navigate to":
            ab, ao = pick(bt, "Navigate to", action); bt.click_box(ao); bt.pg.wait_for_timeout(900); boxes.append(ab)
    else:
        ad = bt.panel_box("Add action"); ad = (ad[0], ad[1], ad[0] + 16, ad[1] + 16); bt.pg.mouse.click(ad[0] + 8, ad[1] + 8); bt.pg.wait_for_timeout(1200)
        ab, ao = pick(bt, "None", action); bt.click_box(ao); bt.pg.wait_for_timeout(900); boxes += [ad, ab]
    if extra:
        boxes += extra(bt)
    print(layer, dump(bt, dlg_x(bt), 150, 800))
    if shot:
        bt.shot(shot, [bt.layer_box(layer)] + boxes, crop=(0, 60, 1920, 945), width=1280)
    design_tab(bt)

def overlay_opts(bt, close_outside=False):
    cb = bt._box("""(l)=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>d.getAttribute('aria-label')===l&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+190),Math.round(b.y+b.height)];}""", "Close when clicking outside")
    on = bt.js("(()=>{const e=[...document.querySelectorAll('[aria-label=\"Close when clicking outside\"]')].find(d=>d.getBoundingClientRect().width>0);return e.checked||e.getAttribute('aria-checked')==='true'})()")
    print("close outside đang", on)
    if bool(on) != close_outside:
        bt.pg.mouse.click(cb[0] + 8, (cb[1] + cb[3]) / 2); bt.pg.wait_for_timeout(600)
    bg = bt._box("""(l)=>{const e=[...document.querySelectorAll('[aria-label]')].find(d=>d.getAttribute('aria-label')===l&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+120),Math.round(b.y+b.height)];}""", "Background")
    bt.pg.mouse.click(bg[0] + 8, (bg[1] + bg[3]) / 2); bt.pg.wait_for_timeout(700)
    return [cb, bg]



def set_variant(bt, layer, cur, new, shot=None, crop=None):
    """đổi giá trị Variant trên Instance: nhấp nút ghi giá trị hiện tại ở bảng phải, chọn giá trị mới."""
    from s04_b04 import click_layer
    bt.key("Escape"); design_tab(bt)
    bt.select(layer); click_layer(bt, layer)
    vb = bt._box("""(t)=>{const e=[...document.querySelectorAll('button')].find(d=>d.textContent.trim()===t&&d.getBoundingClientRect().x>1600&&d.getBoundingClientRect().y<400&&d.getBoundingClientRect().width>0);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.x+b.width),Math.round(b.y+b.height)];}""", cur)
    bt.click_box(vb); bt.pg.wait_for_timeout(900)
    ob = bt._box("""(t)=>{const es=[...document.querySelectorAll('[role=option],[role=menuitem],[role=menuitemcheckbox]')].filter(d=>d.textContent.trim()===t&&d.getBoundingClientRect().width>0);if(!es.length)return null;const b=es[0].getBoundingClientRect();return [Math.round(b.x)+2,Math.round(b.y)+1,Math.round(b.x+b.width)-2,Math.round(b.y+b.height)-1];}""", new)
    if shot:
        bt.shot(shot, [bt.layer_box(layer), vb, ob], crop=crop) if crop else bt.shot(shot, [bt.layer_box(layer), vb, ob])
    bt.click_box(ob); bt.pg.wait_for_timeout(800)
    return vb
